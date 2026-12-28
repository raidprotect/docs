/* Donne le style d'une commande Discord aux commandes citées dans la doc (`/ban`) et leur ajoute une fiche au survol.
 * Tout vient de la page « Liste des commandes » de la langue, et la permission par défaut de `permissions.json` (relevé dans le bot). */

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const permissions = JSON.parse(fs.readFileSync(path.join(here, 'permissions.json'), 'utf8'));
const registries = new Map();

const plain = (markdown) => markdown.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '').trim();

function toUrl(href) {
  const [file, anchor] = href.split('#');
  const page = file.replace(/^\.\//, '').replace(/\.mdx?$/, '').replace(/(^|\/)(index|readme)$/, '');
  return `/docs${page ? `/${page}` : ''}${anchor ? `#${anchor}` : ''}`;
}

function readRegistry(locale) {
  if (registries.has(locale)) return registries.get(locale);
  const translated = path.join(root, `i18n/${locale}/docusaurus-plugin-content-docs/current/commands.mdx`);
  const source = fs.readFileSync(fs.existsSync(translated) ? translated : path.join(root, 'docs/commands.mdx'), 'utf8');
  const registry = new Map();
  let category = '';

  for (const line of source.split('\n')) {
    const heading = /^##+ (.+?)(?:\s*\{#[\w-]+\})?$/.exec(line);
    if (heading) category = plain(heading[1]);
    const row = /^\| \[`(\/[^`]+)`\]\(([^)]+)\) \| `[^`]*` \| (.+?) \|$/.exec(line);
    if (!row) continue;
    const [, name, href, description] = row;
    // Une sous-commande peut demander autre chose que sa commande (`null` : pas une permission Discord).
    const key = name.slice(1);
    const permission = key in permissions.commands ? permissions.commands[key] : permissions.commands[key.split(' ')[0]];
    registry.set(name, {
      to: toUrl(href),
      category,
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
    if (!registry.has(group)) registry.set(group, {...subs[0], name: undefined, to: subs[0].to.split('#')[0], description: subs.map((sub) => sub.name).join(', ')});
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
    if (words.length >= count && registry.has(name)) return {...registry.get(name), name, args: words.slice(count).join(' ')};
  }
  return null;
}

const attribute = (name, value) => ({type: 'mdxJsxAttribute', name, value});

export default function remarkCommands() {
  return (tree, file) => {
    const source = file.path ?? '';
    if (/[\\/]commands\.mdx$/.test(source)) return;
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

export function commandsPlugin({i18n}) {
  return {
    name: 'commands',
    contentLoaded({actions}) {
      const registry = readRegistry(i18n.currentLocale);
      actions.setGlobalData(Object.fromEntries(PAGE_COMMANDS.map((name) => [name, {...registry.get(name), name, args: ''}])));
    },
  };
}
