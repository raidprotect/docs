/* Dessine les images Open Graph sur plusieurs cœurs à la fois. Les threads sont
 * gardés d'une langue à l'autre : les relancer coûterait autant que le rendu. */

const fs = require('fs');
const os = require('os');
const path = require('path');
const {Worker, isMainThread, parentPort} = require('worker_threads');

const MAX_WORKERS = 12;
const pool = [];

function createWorker() {
  const worker = new Worker(__filename);
  let pending = null;
  const settle = (error) => {
    const job = pending;
    pending = null;
    if (!job) return;
    if (error) job.reject(new Error(`[social-preview] ${error}`));
    else job.resolve();
  };
  worker.on('message', ({error}) => settle(error));
  worker.on('error', (e) => settle(e.stack || String(e)));
  worker.on('exit', (code) => settle(`thread arrêté (code ${code})`));
  return {
    worker,
    run: (job) => new Promise((resolve, reject) => {
      pending = {resolve, reject};
      worker.postMessage(job);
    }),
  };
}

/** @param {Map<string, object>} cards fichier à écrire → arbre Satori */
module.exports = async function renderCards(cards) {
  const jobs = [...cards].map(([file, tree]) => ({file, tree}));
  const size = Math.min(jobs.length, MAX_WORKERS, Math.max(1, os.availableParallelism() - 1));
  while (pool.length < size) pool.push(createWorker());
  const workers = pool.slice(0, size);
  workers.forEach(({worker}) => worker.ref());
  try {
    await Promise.all(workers.map(async ({run}) => {
      for (let job = jobs.shift(); job; job = jobs.shift()) await run(job);
    }));
  } finally {
    // Au repos, ils n'empêchent pas le build de se terminer.
    workers.forEach(({worker}) => worker.unref());
  }
};

if (!isMainThread && parentPort) {
  const {Resvg} = require('@resvg/resvg-js');
  const sharp = require('sharp');
  sharp.concurrency(1);
  const font = (name, file, weight) => ({name, data: fs.readFileSync(path.join(__dirname, 'fonts', file)), weight, style: 'normal'});
  const fonts = [font('Nohemi', 'nohemi-700.ttf', 700), font('Objectivity', 'objectivity-regular.otf', 400)];

  parentPort.on('message', async ({file, tree}) => {
    try {
      const satori = (await import('satori')).default;
      const svg = await satori(tree, {width: 1200, height: 630, fonts});
      const png = await sharp(new Resvg(svg).render().asPng()).png({palette: true, compressionLevel: 9, effort: 8}).toBuffer();
      // Renommé une fois complet : un build interrompu ne laisse pas d'image tronquée dans le cache.
      fs.writeFileSync(`${file}.tmp`, png);
      fs.renameSync(`${file}.tmp`, file);
      parentPort.postMessage({});
    } catch (e) {
      parentPort.postMessage({error: e.stack || String(e)});
    }
  });
}
