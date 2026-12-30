/* Bruitages du Serpent, synthétisés comme dans l'accueil des Activities : rien à télécharger. */

export type Sound = 'turn' | 'eat' | 'over' | 'record';

type Tone = {type: OscillatorType; from: number; to?: number; at?: number; length: number; volume: number; cutoff?: number};

const note = (semitones: number) => 440 * 2 ** (semitones / 12);

const SOUNDS: Record<Sound, Tone[]> = {
  turn: [{type: 'sine', from: 900, to: 620, length: 0.05, volume: 0.07}],
  eat: [{type: 'square', from: 990, to: 1320, length: 0.09, volume: 0.06, cutoff: 3000}],
  over: [3, 0, -4].map((step, i) => ({type: 'triangle', from: note(step), at: i * 0.13, length: i === 2 ? 0.4 : 0.16, volume: 0.08})),
  record: [0, 4, 7, 12, 16].map((step, i) => ({type: 'triangle', from: note(step + 3), at: i * 0.09, length: i === 4 ? 0.5 : 0.16, volume: 0.09})),
};

let ctx: AudioContext | undefined;

/** À appeler pendant un clic : sans geste, le navigateur bloque le son. */
export function unlockSound(): void {
  try {
    ctx ??= new AudioContext();
    if (ctx.state !== 'running') void ctx.resume();
  } catch {
    // Pas de Web Audio : le jeu reste muet.
  }
}

export function playSound(name: Sound): void {
  const audio = ctx;
  if (!audio || audio.state !== 'running') return;
  for (const {type, from, to, at = 0, length, volume, cutoff = 12000} of SOUNDS[name]) {
    const start = audio.currentTime + at;
    const osc = audio.createOscillator();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, start + length);
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(filter).connect(gain).connect(audio.destination);
    osc.onended = () => gain.disconnect();
    osc.start(start);
    osc.stop(start + length + 0.02);
  }
}
