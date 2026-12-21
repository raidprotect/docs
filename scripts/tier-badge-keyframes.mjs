// Génère les keyframes de src/components/TierBadge/styles.module.css (bloc entre les marqueurs).
// node scripts/tier-badge-keyframes.mjs
import {readFileSync, writeFileSync} from 'node:fs';

const FILE = new URL('../src/components/TierBadge/styles.module.css', import.meta.url);
// Badge Premium des titres, du sommaire et de la sidebar de la doc (CSS global).
const DOC_FILE = new URL('../src/css/custom.css', import.meta.url);
const f = (n) => +n.toFixed(2);
const ease = (t) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));

// Pression puis rebond amorti, comme un ressort : rien de mécanique.
function wobble(t) {
  const press = 0.085 * (t / 0.16) * Math.exp(1 - t / 0.16);
  const spring = Math.exp(-t / 0.32) * Math.sin((2 * Math.PI * t) / 0.5);
  const sx = 1 - press + 0.018 * spring;
  const sy = 1 - press * 0.6 + 0.03 * Math.exp(-t / 0.3) * Math.sin((2 * Math.PI * (t - 0.06)) / 0.5);
  return `rotate(${f(9 * spring)}deg) scale(${f(sx)},${f(sy)})`;
}
// Petite étincelle : s'éteint, revient avec un léger dépassement.
function twinkle(t) {
  const dip = 0.55 * (t / 0.14) * Math.exp(1 - t / 0.14);
  const back = 0.05 * Math.exp(-(t - 0.3) / 0.18) * Math.sin((2 * Math.PI * Math.max(0, t - 0.3)) / 0.36);
  return `rotate(${f(-25 * (t / 0.2) * Math.exp(1 - t / 0.2))}deg) scale(${f(Math.max(0.3, 1 - dip + back))})`;
}
// Reflet : un aller, puis un retour (comme l'icône premium du bot).
function shine(t) {
  const x = t < 0.85 ? -150 + 300 * ease(t / 0.6) : 150 - 300 * ease((t - 0.85) / 0.6);
  return `translateX(${f(x)}px)`;
}

// Même reflet, en pourcentage de la largeur du badge de la doc.
function docShine(t) {
  return shine(t).replace(/translateX\((-?[\d.]+)px\)/, (_, x) => `translateX(${f(x * 0.8)}%)`);
}

function keyframes(name, fn, duration, steps = 48) {
  let out = `@keyframes ${name} {`;
  for (let i = 0; i <= steps; i++) out += ` ${f((i / steps) * 100)}% { transform: ${fn((i / steps) * duration)}; }`;
  return `${out} }`;
}

export const DURATIONS = {wobble: 1.6, twinkle: 1.2, shine: 1.45};
const block = [
  keyframes('wobble', wobble, DURATIONS.wobble),
  keyframes('twinkle', twinkle, DURATIONS.twinkle),
  keyframes('shine', shine, DURATIONS.shine, 36),
].join('\n');

const docBlock = [
  keyframes('rp-badge-wobble', wobble, DURATIONS.wobble),
  keyframes('rp-badge-shine', docShine, DURATIONS.shine, 36),
].join('\n');

const start = '/* keyframes:start */', end = '/* keyframes:end */';
function inject(file, content) {
  const css = readFileSync(file, 'utf8');
  const a = css.indexOf(start), b = css.indexOf(end);
  writeFileSync(file, `${css.slice(0, a + start.length)}\n${content}\n${css.slice(b)}`);
}
inject(FILE, block);
inject(DOC_FILE, docBlock);
console.log('ok');
