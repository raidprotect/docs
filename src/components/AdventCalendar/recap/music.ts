import mixes from './mixes.json';

/*
 * Musique du récap. Toutes les pistes jouent la même grille en boucle (100 BPM) et chaque chapitre règle leur volume :
 * le thème reste, l'habillage change. La vitesse x2/x4 n'y touche pas.
 */
export type Scene = Exclude<keyof typeof mixes, 'outro'> | 'finale';
type Mix = Record<string, number>;

const BASE = '/audio/recap/';
const BEAT = 0.6;
/* Les boucles ont 0,1 s de marge de chaque côté, pour absorber le décalage ajouté par le MP3. */
const PRE = 0.1;
const LENGTH: Record<string, number> = {beat: 9.6, hats: 9.6, break: 9.6};
/* La chute tombe quand le dashboard prend sa place dans la fresque (voir TIMELINE dans Finale.tsx). */
const DROP = 7.2;
/* D'un chapitre à l'autre, les instruments se fondent sur environ une seconde. */
const FADE = 0.4;
/* Ce qui reste un instant sous l'arrivée du dashboard, pendant que le rythme laisse la place. */
const SUSTAINED = ['sub', 'pad', 'bells', 'arp', 'lead', 'keys'];
const VOLUME = 0.18;
const FIRST = ['start', 'sub', 'beat', 'bass', 'pad', 'bells'];
/* Dans l'ordre où le récap en a besoin. */
const REST = ['keys', 'hats', 'arp', 'lead', 'break', 'finale', 'deep', 'join', 'read'];
const INTRO = ['pulse', 'tick'];
/* Durée des sons joués quand on quitte le récap. */
const EXIT = 3.4;

interface Voice {
  source: AudioBufferSourceNode;
  gain: GainNode;
}

export class RecapMusic {
  private ctx: AudioContext;
  private master: GainNode;
  private filter: BiquadFilterNode;
  private bus: GainNode;
  private exitEnd = 0;
  private buffers = new Map<string, AudioBuffer>();
  private voices = new Map<string, Voice>();
  private shot: Voice | null = null;
  private scene: Scene | null = null;
  /* Début de la grille, et du morceau de bascule. */
  private epoch = 0;
  private shotAt = 0;
  private closed = false;
  private first: Promise<void>;
  private asked = new Set<string>();

  constructor(private onState: (playing: boolean) => void) {
    this.ctx = new AudioContext();
    this.filter = new BiquadFilterNode(this.ctx, {type: 'lowpass', frequency: 20000, Q: 0.4});
    this.master = new GainNode(this.ctx, {gain: VOLUME});
    const limiter = new DynamicsCompressorNode(this.ctx, {threshold: -5, ratio: 12, attack: 0.003, release: 0.15});
    this.bus = new GainNode(this.ctx);
    this.filter.connect(this.bus).connect(this.master).connect(limiter).connect(this.ctx.destination);
    this.ctx.onstatechange = () => this.onState(this.ctx.state === 'running');
    this.epoch = this.ctx.currentTime + 0.1;
    this.onState(this.ctx.state === 'running');
    this.first = this.load(FIRST);
  }

  /** À appeler depuis un geste : les navigateurs refusent le son avant. */
  resume() {
    if (!this.closed) void this.ctx.resume().catch(() => {});
  }

  suspend() {
    if (!this.closed && this.exitLeft() <= 0) void this.ctx.suspend().catch(() => {});
  }

  play(scene: Scene) {
    if (scene === this.scene) return;
    const from = this.scene;
    this.scene = scene;
    void this.loadRest(scene);
    const now = this.ctx.currentTime;
    if (scene === 'finale') {
      this.voices.forEach((voice, name) => this.release(voice, SUSTAINED.includes(name) ? 2.4 : 0.5));
      this.voices.clear();
      this.shotAt = now + 0.03;
      this.epoch = this.shotAt + DROP;
      this.playShot('finale');
    } else if (from === 'finale' || from === null || (from === 'intro' && scene !== 'intro')) {
      this.stopLoops(from === 'finale' ? 0.5 : 0.06);
      this.stopShot(0.4);
      this.epoch = now + 0.05;
      if (from !== 'finale' && scene !== 'intro') {
        this.shotAt = now + 0.03;
        this.playShot('start');
      }
    }
    this.mix();
  }

  /** La bascule a été passée : on arrive tout de suite sur la musique de fin. */
  skipToOutro() {
    const now = this.ctx.currentTime;
    if (this.scene !== 'finale' || now >= this.epoch - 0.2) return;
    this.stopLoops(0.05);
    this.stopShot(0.25);
    this.epoch = now + 0.05;
    this.mix();
  }

  /** En pause ou pendant une lecture, la musique passe derrière une porte. */
  muffle(on: boolean) {
    this.filter.frequency.setTargetAtTime(on ? 480 : 20000, this.ctx.currentTime, on ? 0.12 : 0.25);
  }

  /** Un bouton de fin : la musique s'éteint sous un dernier son, différent pour chacun. */
  leave(sound: 'join' | 'read') {
    const buffer = this.buffers.get(sound);
    if (!buffer || this.closed || this.exitLeft() > 0) return;
    const now = this.ctx.currentTime;
    this.exitEnd = now + EXIT;
    const source = new AudioBufferSourceNode(this.ctx, {buffer});
    source.connect(this.master);
    source.start(now);
    this.bus.gain.setTargetAtTime(0, now, 0.45);
    window.setTimeout(() => {
      if (this.closed) return;
      /* La bêta s'ouvre dans un nouvel onglet : la musique revient quand on retrouve celui-ci. */
      this.bus.gain.setTargetAtTime(1, this.ctx.currentTime, 0.6);
      if (document.hidden) this.suspend();
    }, EXIT * 1000 + 50);
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    this.ctx.onstatechange = null;
    const left = this.exitLeft();
    if (left <= 0) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.12);
    window.setTimeout(() => void this.ctx.close(), Math.max(600, left * 1000));
  }

  private exitLeft() {
    return this.exitEnd - this.ctx.currentTime;
  }

  /* Une piste à la fois : tout charger d'un coup fait ramer les téléphones au lancement. */
  private async loadRest(scene: Scene) {
    await this.first;
    const names = (scene === 'intro' ? [...INTRO, ...REST] : REST).filter((n) => !this.asked.has(n));
    names.forEach((n) => this.asked.add(n));
    for (const name of names) {
      if (this.closed) return;
      await this.load([name]);
    }
  }

  private async load(names: string[]) {
    await Promise.all(names.map(async (name) => {
      try {
        const file = await fetch(`${BASE}${name}.mp3`);
        if (!file.ok || this.closed) return;
        this.buffers.set(name, await this.ctx.decodeAudioData(await file.arrayBuffer()));
        if (this.closed) return;
        if (name === 'finale' && this.scene === 'finale' && !this.shot && this.ctx.currentTime < this.epoch) this.playShot('finale');
        this.mix();
      } catch {
        /* Sans cette piste, le récap continue. */
      }
    }));
  }

  private mix() {
    if (!this.scene || this.closed) return;
    const target: Mix = mixes[this.scene === 'finale' ? 'outro' : this.scene];
    const now = this.ctx.currentTime;
    /* Le changement tombe sur le temps : tout de suite s'il vient de passer, sinon au suivant. */
    const beats = (now - this.epoch) / BEAT;
    const at = now < this.epoch ? this.epoch : beats % 1 < 0.3 ? now : this.epoch + Math.ceil(beats) * BEAT;
    this.voices.forEach(({gain}, name) => {
      if (!(name in target)) gain.gain.setTargetAtTime(0, at, FADE);
    });
    Object.entries(target).forEach(([name, level]) => {
      const voice = this.voices.get(name) ?? this.startLoop(name, at);
      voice?.gain.gain.setTargetAtTime(level, at, now < this.epoch ? 0.004 : FADE);
    });
  }

  private startLoop(name: string, at: number): Voice | undefined {
    const buffer = this.buffers.get(name);
    if (!buffer) return undefined;
    const length = LENGTH[name] ?? 19.2;
    const source = new AudioBufferSourceNode(this.ctx, {buffer, loop: true, loopStart: PRE, loopEnd: PRE + length});
    const gain = new GainNode(this.ctx, {gain: 0});
    source.connect(gain).connect(this.filter);
    source.start(at, PRE + ((at - this.epoch) % length));
    const voice = {source, gain};
    this.voices.set(name, voice);
    return voice;
  }

  private stopLoops(fade: number) {
    this.voices.forEach((voice) => this.release(voice, fade));
    this.voices.clear();
  }

  private playShot(name: string) {
    this.stopShot(0.05);
    const buffer = this.buffers.get(name);
    const late = Math.max(0, this.ctx.currentTime - this.shotAt);
    if (!buffer || late > buffer.duration - 0.5) return;
    const source = new AudioBufferSourceNode(this.ctx, {buffer});
    const gain = new GainNode(this.ctx, {gain: 1});
    source.connect(gain).connect(this.filter);
    source.start(Math.max(this.shotAt, this.ctx.currentTime), late);
    this.shot = {source, gain};
  }

  private stopShot(fade: number) {
    if (this.shot) this.release(this.shot, fade);
    this.shot = null;
  }

  private release({source, gain}: Voice, fade: number) {
    const now = this.ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0, now, fade / 3);
    source.stop(now + fade * 2);
  }
}
