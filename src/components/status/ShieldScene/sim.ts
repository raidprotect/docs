/** Rayons, en fraction de la demi-largeur de la scène. */
const CORE = 0.36;
const WIDE = {ring: 0.52, arc: 0.66, spawn: 0.97};
/** En partie, l'anneau se serre contre le logo et le spam part de plus loin. */
const TIGHT = {ring: 0.425, arc: 0.55, spawn: 1.2};
/** Le spam touche le bouclier et l'anneau un peu avant leur centre. */
const REACH = 0.08;
/** Demi-ouverture du bouclier, en radians. */
const ARC_HALF = 0.52;
const ARC_HALF_WIDE = 0.9;
/** Durée d'un bonus de bouclier, en secondes. */
const BOOST = 9;
const TURN = Math.PI * 2;
/** Vitesse des deux boucliers de la démonstration, en radians par seconde. */
const SPIN = 1;

export const GLYPHS = ['@', '!', '$'];

/** Un bonus se gagne en le laissant passer ; le bouclier le détruit. */
export type Bonus = 'repair' | 'wide' | 'double';
export type Spam = {angle: number; r: number; from: number; speed: number; glyph: number; bonus?: Bonus; passed: boolean};
export type Burst = {angle: number; r: number; age: number; kind: 'block' | 'break' | 'bonus'};
export type Hit = 'block' | 'break' | 'over' | 'lost' | Bonus;

/** Écart signé le plus court entre deux angles. */
export function gap(a: number, b: number): number {
    return ((((a - b + Math.PI) % TURN) + TURN) % TURN) - Math.PI;
}

/** En partie, un bouclier que l'on tourne ; en démonstration, deux boucliers opposés qui tournent seuls. */
export class ShieldSim {
    angle = -Math.PI / 2;
    spams: Spam[] = [];
    bursts: Burst[] = [];
    broken = new Set<number>();
    score = 0;
    over = false;
    /** 0 : anneau au large, 1 : anneau contre le logo. */
    squeeze = 0;
    /** Demi-ouverture actuelle du bouclier. */
    half = ARC_HALF;
    /** Secondes restantes pour chaque bonus de bouclier. */
    boost = {wide: 0, double: 0};
    private pull = 0;
    private bonusWait = 6;
    private wait: number;
    private last = Math.random() * TURN;

    constructor(
        readonly demo: boolean,
        readonly segments: number,
    ) {
        this.wait = demo ? 0.4 : 0.8;
    }

    get ring(): number {
        return WIDE.ring + (TIGHT.ring - WIDE.ring) * this.squeeze;
    }

    get arc(): number {
        return WIDE.arc + (TIGHT.arc - WIDE.arc) * this.squeeze;
    }

    /** Direction de chaque bouclier. */
    get shields(): number[] {
        return this.demo || this.boost.double > 0 ? [this.angle, this.angle + Math.PI] : [this.angle];
    }

    segmentAt(angle: number): number {
        const turn = (((angle + Math.PI / 2) % TURN) + TURN) % TURN;
        return Math.floor((turn / TURN) * this.segments) % this.segments;
    }

    private spawn(): void {
        // Jamais à l'opposé du précédent : la partie reste jouable au clavier.
        const level = Math.min(this.score / 45, 1);
        const from = this.demo ? WIDE.spawn : TIGHT.spawn;
        // Chaque spam a sa vitesse, du simple au double.
        const speed = (this.demo ? 0.11 : 0.24 + level * 0.24) * (1 + Math.random());
        this.last += (Math.random() * 2 - 1) * 2.1;
        if (this.demo) {
            // Direction choisie pour qu'un des deux boucliers passe là au moment de l'impact.
            const arrival = this.angle + (SPIN * (from - WIDE.arc - REACH)) / speed;
            this.last = arrival + (Math.random() < 0.5 ? 0 : Math.PI) + (Math.random() - 0.5) * ARC_HALF * 1.3;
        }
        this.spams.push({angle: this.last, r: from, from, speed, glyph: Math.floor(Math.random() * GLYPHS.length), passed: false});
        this.wait = this.demo ? 1.1 : 1.15 - level * 0.72;
    }

    private spawnBonus(): void {
        const kinds: Bonus[] = ['wide', 'double'];
        // Réparer ne sert que si l'anneau est abîmé, et devient alors le plus fréquent.
        if (this.broken.size > 0) kinds.push('repair', 'repair');
        const bonus = kinds[Math.floor(Math.random() * kinds.length)];
        // Loin du dernier spam : on peut bloquer l'un et laisser passer l'autre.
        const angle = this.last + Math.PI + (Math.random() - 0.5) * 2;
        this.spams.push({angle, r: TIGHT.spawn, from: TIGHT.spawn, speed: 0.3, glyph: 0, bonus, passed: false});
        this.bonusWait = 7 + Math.random() * 4;
    }

    private collect(bonus: Bonus): void {
        if (bonus === 'repair') this.broken.clear();
        else this.boost[bonus] = BOOST;
    }

    step(dt: number, spawning = true): Hit[] {
        const hits: Hit[] = [];
        this.bursts = this.bursts.filter((b) => (b.age += dt) < 0.6);
        // Ressort : l'anneau se replie avec un léger rebond.
        this.pull += ((this.demo ? 0 : 1) - this.squeeze) * 150 * dt - this.pull * 15 * dt;
        this.squeeze += this.pull * dt;
        if (this.over) return hits;
        this.wait -= dt;
        if (spawning && this.wait <= 0) this.spawn();

        if (this.demo) this.angle += SPIN * dt;
        else {
            this.bonusWait -= dt;
            if (this.bonusWait <= 0) this.spawnBonus();
            this.boost.wide = Math.max(0, this.boost.wide - dt);
            this.boost.double = Math.max(0, this.boost.double - dt);
            this.half += ((this.boost.wide > 0 ? ARC_HALF_WIDE : ARC_HALF) - this.half) * Math.min(1, dt * 10);
        }

        this.spams = this.spams.filter((s) => {
            const before = s.r;
            s.r -= s.speed * dt;
            const edge = this.arc + REACH;
            if (before > edge && s.r <= edge && (this.demo || this.shields.some((a) => Math.abs(gap(s.angle, a)) < this.half + 0.08))) {
                if (!s.bonus) this.score++;
                this.bursts.push({angle: s.angle, r: this.arc + 0.04, age: 0, kind: 'block'});
                hits.push(s.bonus ? 'lost' : 'block');
                return false;
            }
            if (s.bonus && s.r <= this.ring + REACH) {
                this.collect(s.bonus);
                this.bursts.push({angle: s.angle, r: this.ring, age: 0, kind: 'bonus'});
                hits.push(s.bonus);
                return false;
            }
            if (!s.passed && s.r <= this.ring + REACH) {
                const at = this.segmentAt(s.angle);
                if (this.broken.has(at)) {
                    s.passed = true;
                    return true;
                }
                for (let i = -2; i <= 2; i++) this.broken.add((at + i + this.segments) % this.segments);
                this.bursts.push({angle: s.angle, r: this.ring, age: 0, kind: 'break'});
                hits.push('break');
                return false;
            }
            if (s.r <= CORE) {
                this.over = true;
                this.bursts.push({angle: s.angle, r: CORE, age: 0, kind: 'break'});
                hits.push('over');
                return false;
            }
            return true;
        });
        return hits;
    }
}
