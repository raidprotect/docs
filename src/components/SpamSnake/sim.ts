/* Règles du Serpent, reprises de l'accueil des Activities (activity-home). */

export const COLS = 18;
export const ROWS = 14;
const START_MS = 140;
const MIN_MS = 66;
const SPEEDUP_MS = 3;

export type Cell = {x: number; y: number};
/** Haut, droite, bas, gauche. */
export const DIRECTIONS: Cell[] = [{x: 0, y: -1}, {x: 1, y: 0}, {x: 0, y: 1}, {x: -1, y: 0}];

export class SnakeSim {
  body: Cell[] = [{x: 6, y: 7}, {x: 5, y: 7}, {x: 4, y: 7}];
  direction = 1;
  food: Cell = this.spawn();
  score = 0;
  dead = false;

  get interval(): number {
    return Math.max(MIN_MS, START_MS - this.score * SPEEDUP_MS);
  }

  spawn(): Cell {
    const free: Cell[] = [];
    for (let x = 0; x < COLS; x++) {
      for (let y = 0; y < ROWS; y++) {
        if (!this.body.some((p) => p.x === x && p.y === y)) free.push({x, y});
      }
    }
    return free[Math.floor(Math.random() * free.length)];
  }

  step(turn?: number): void {
    if (this.dead) return;
    if (turn !== undefined && (turn + 2) % 4 !== this.direction) this.direction = turn;
    const move = DIRECTIONS[this.direction];
    const head = {x: this.body[0].x + move.x, y: this.body[0].y + move.y};
    const wall = head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= ROWS;
    const grows = head.x === this.food.x && head.y === this.food.y;
    const rest = grows ? this.body : this.body.slice(0, -1);
    if (wall || rest.some((p) => p.x === head.x && p.y === head.y)) {
      this.dead = true;
      return;
    }
    this.body = [head, ...rest];
    if (grows) {
      this.score++;
      // Plateau plein : partie gagnée, donc terminée.
      if (this.body.length === COLS * ROWS) this.dead = true;
      else this.food = this.spawn();
    }
  }
}
