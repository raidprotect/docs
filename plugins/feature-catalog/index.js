/* Liste des fonctionnalités par catégorie (menu du haut, /docs/features, /facts).
 * L'ordre et les icônes viennent de `src/data/features.json`, le nom et la description de la page de doc de la langue. */
const fs = require('fs');
const path = require('path');

function readFrontMatter(siteDir, locale, id) {
  for (const dir of [`i18n/${locale}/docusaurus-plugin-content-docs/current`, 'docs']) {
    for (const ext of ['md', 'mdx']) {
      const file = path.join(siteDir, dir, `features/${id}.${ext}`);
      if (!fs.existsSync(file)) continue;
      const head = fs.readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '';
      const field = (name) => {
        const value = new RegExp(`^${name}:\\s*(.+)$`, 'm').exec(head)?.[1].trim() ?? '';
        if (value.startsWith('"')) return JSON.parse(value);
        return value.startsWith("'") ? value.slice(1, -1).replace(/''/g, "'") : value;
      };
      return {label: field('sidebar_label') || field('title'), description: field('description')};
    }
  }
  throw new Error(`[feature-catalog] page introuvable : docs/features/${id}`);
}

module.exports = function featureCatalogPlugin({siteDir, i18n}) {
  const source = path.join(siteDir, 'src/data/features.json');
  return {
    name: 'feature-catalog',
    getPathsToWatch: () => [source],
    loadContent() {
      const categories = JSON.parse(fs.readFileSync(source, 'utf8'));
      const known = new Set(categories.flatMap((category) => category.features.map((feature) => feature.id)));
      const missing = fs.readdirSync(path.join(siteDir, 'docs/features'))
        .map((file) => file.replace(/\.mdx?$/, ''))
        .filter((id) => id !== 'index' && !known.has(id));
      if (missing.length) throw new Error(`[feature-catalog] à classer dans src/data/features.json : ${missing.join(', ')}`);
      return categories.map((category) => ({
        ...category,
        features: category.features.map((feature) => ({...feature, ...readFrontMatter(siteDir, i18n.currentLocale, feature.id)})),
      }));
    },
    contentLoaded({content, actions}) {
      actions.setGlobalData({categories: content});
    },
  };
};
