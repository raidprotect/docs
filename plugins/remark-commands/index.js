/* Donne le style d'une commande Discord aux commandes citées dans la doc (`/ban`) et leur ajoute une fiche au survol.
 * Tout vient des tableaux de `_commands.mdx` dans la langue, et la permission par défaut de `permissions.json` (relevé dans le bot).
 * Les options de chaque commande, avec les noms que Discord affiche, viennent de `options.json` (relevé dans le bot).
 * Les mêmes données forment la page /commands (`src/components/CommandsPage`), qui reprend aussi les autres sections du fichier. */

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const permissions = JSON.parse(fs.readFileSync(path.join(here, 'permissions.json'), 'utf8'));
const options = JSON.parse(fs.readFileSync(path.join(here, 'options.json'), 'utf8'));
const registries = new Map();

const plain = (markdown) => markdown.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '').trim();

function toUrl(href) {
  const [file, anchor] = href.split('#');
  const page = file.replace(/^\.\//, '').replace(/\.mdx?$/, '').replace(/(^|\/)(index|readme)$/, '');
  return `/docs${page ? `/${page}` : ''}${anchor ? `#${anchor}` : ''}`;
}

function readRegistry(locale) {
  if (registries.has(locale)) return registries.get(locale);
  const translated = path.join(root, `i18n/${locale}/docusaurus-plugin-content-docs/current/_commands.mdx`);
  const source = fs.readFileSync(fs.existsSync(translated) ? translated : path.join(root, 'docs/_commands.mdx'), 'utf8');
  const registry = new Map();
  let category = '';
  let section = '';
  let parent = '';
  let parts = 0;

  for (const line of source.split('\n')) {
    const heading = /^(##+) (.+?)(?:\s*\{#([\w-]+)\})?$/.exec(line);
    if (heading) {
      const [, level, title, id] = heading;
      category = plain(title);
      // Les sous-parties n'ont pas d'ancre : la première garde celle de sa section (`moderation`, `moderation-2`…).
      if (level === '##') [parent, parts] = [id, 0];
      section = level === '##' || !parts++ ? parent : `${parent}-${parts}`;
    }
    const row = /^\| \[`(\/[^`]+)`\]\(([^)]+)\) \| `([^`]*)` \| (.+?) \|$/.exec(line);
    if (!row) continue;
    const [, name, href, syntax, description] = row;
    // Une sous-commande peut demander autre chose que sa commande (`null` : pas une permission Discord).
    const key = name.slice(1);
    const permission = key in permissions.commands ? permissions.commands[key] : permissions.commands[key.split(' ')[0]];
    registry.set(name, {
      to: toUrl(href),
      category,
      section,
      syntax,
      description: plain(description),
      permission: permission && (permissions.labels[locale] ?? permissions.labels.en)[permission],
    });
  }
  // `/sanctions` seul : la fiche liste ses sous-commandes.
  const groups = new Map();
  for (const [name, info] of registry) {
    const [group, sub] = name.split(' ');
    if (sub) groups.set(group, [...(groups.get(group) ?? []), {...info, name}]);
  }
  for (const [group, subs] of groups) {
    if (!registry.has(group)) registry.set(group, {...subs[0], name: undefined, syntax: undefined, to: subs[0].to.split('#')[0], description: subs.map((sub) => sub.name).join(', ')});
  }
  registries.set(locale, registry);
  return registry;
}

/* « /bypass raid [utilisateur] » : la commande la plus longue connue, puis ses options. */
function match(registry, text) {
  // « ?ban » : la fiche de /ban, avec le nom tel qu'on le tape. Les autres noms (`?timeout`) restent du code.
  const prefixed = /^\?([a-z]+)$/.exec(text.trim());
  if (prefixed) {
    const info = registry.get(`/${prefixed[1]}`);
    return info ? {...info, name: prefixed[0], args: ''} : null;
  }
  if (!text.startsWith('/')) return null;
  const words = text.trim().split(/\s+/);
  for (const count of [2, 1]) {
    const name = words.slice(0, count).join(' ');
    if (words.length >= count && registry.has(name)) {
      const {section, syntax, ...info} = registry.get(name);
      return {...info, name, args: words.slice(count).join(' ')};
    }
  }
  return null;
}

/* Le bas de la page /commands : `_commands.mdx` sans ses tableaux de commandes, ni la légende des prototypes qu'ils contiennent. */
function keepGuides(tree) {
  const sections = [];
  for (const node of tree.children) {
    if (node.type === 'heading' && node.depth === 2) sections.push([node]);
    else if (node.type !== 'thematicBreak') sections.at(-1)?.push(node);
  }
  // La première section est la légende des prototypes.
  tree.children = sections.slice(1).filter((nodes) => !nodes.some((node) => node.type === 'table')).flat();
}

const attribute = (name, value) => ({type: 'mdxJsxAttribute', name, value});

export default function remarkCommands() {
  return (tree, file) => {
    const source = file.path ?? '';
    if (/[\\/]_commands\.mdx$/.test(source)) keepGuides(tree);
    const registry = readRegistry(/[\\/]i18n[\\/]([^\\/]+)[\\/]/.exec(source)?.[1] ?? 'fr');

    const walk = (node, inLink) => {
      node.children?.forEach((child, index) => {
        if (child.type === 'heading') return;
        if (child.type === 'inlineCode') {
          const command = match(registry, child.value);
          if (!command) return;
          node.children[index] = {
            type: 'mdxJsxTextElement',
            name: 'CommandMention',
            attributes: [attribute('info', JSON.stringify(command)), ...(inLink ? [attribute('inLink', null)] : [])],
            children: [],
          };
          return;
        }
        if (child.name === 'Command' || child.name === 'SettingsPath') {
          const name = child.name === 'Command' ? child.attributes.find((attr) => attr.name === 'name')?.value : '/settings';
          const command = match(registry, name ?? '');
          if (command) child.attributes.push(attribute('info', JSON.stringify(command)));
          return;
        }
        walk(child, inLink || child.type === 'link');
      });
    };
    walk(tree, false);
  };
}

/* Mêmes fiches pour les pages React (`Rich`) : seulement les commandes qu'elles citent. */
const PAGE_COMMANDS = ['/audit', '/backup', '/report', '/setup', '/unjail'];

export function commandsPlugin({i18n, baseUrl}) {
  const locale = i18n.currentLocale;
  const translated = `i18n/${locale}/docusaurus-plugin-content-docs/current/_commands.mdx`;
  const source = fs.existsSync(path.join(root, translated)) ? translated : 'docs/_commands.mdx';

  return {
    name: 'commands',
    getPathsToWatch: () => [path.join(root, source)],
    loadContent() {
      registries.clear();
      return readRegistry(locale);
    },
    async contentLoaded({content: registry, actions}) {
      actions.setGlobalData(Object.fromEntries(PAGE_COMMANDS.map((name) => [name, {...registry.get(name), name, args: ''}])));

      const groups = new Map();
      for (const [name, {section, category, ...info}] of registry) {
        if (!info.syntax) continue;
        const group = groups.get(section) ?? {id: section, label: category, commands: []};
        const texts = options.texts[locale] ?? options.texts.en;
        group.commands.push({
          name,
          ...info,
          options: options.commands[name]?.map((option) => ({...option, text: texts[option.text]})),
        });
        groups.set(section, group);
      }
      const data = await actions.createData('commands.json', JSON.stringify([...groups.values()]));
      actions.addRoute({
        path: `${baseUrl}commands`,
        component: '@site/src/components/CommandsPage',
        modules: {groups: data, guides: `@site/${source}`},
        metadata: {sourceFilePath: source},
        exact: true,
      });
    },
  };
}
