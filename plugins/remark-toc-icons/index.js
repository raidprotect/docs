/* Reprend dans le sommaire l'icône de chaque titre (`## <BotIcon name="Time" />…`) et en donne une au titre de la FAQ. */

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const icons = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../static/img/icons');
const FAQ_ICON = 'Support';

const attribute = (node, name) => node.attributes?.find((attr) => attr.name === name)?.value;
const headingId = (node) => node.data?.hProperties?.id ?? node.data?.id;

function iconUrl(heading) {
  for (const child of heading.children) {
    if (child.name === 'Icon') return attribute(child, 'src');
    const name = child.name === 'BotIcon' && attribute(child, 'name');
    if (name) return fs.existsSync(path.join(icons, `icon${name}.svg`)) ? `/img/icons/icon${name}.svg` : `/img/icons/bot/icon${name}.png`;
  }
  return null;
}

export default function remarkTocIcons() {
  return (tree) => {
    const urls = new Map();
    for (const node of tree.children) {
      if (node.type !== 'heading') continue;
      const id = headingId(node);
      if (id === 'faq' && !iconUrl(node)) {
        node.children.unshift({type: 'mdxJsxTextElement', name: 'BotIcon', attributes: [{type: 'mdxJsxAttribute', name: 'name', value: FAQ_ICON}], children: []});
      }
      const url = iconUrl(node);
      if (id && url) urls.set(id, url);
    }

    for (const node of tree.children) {
      if (node.type !== 'mdxjsEsm') continue;
      for (const statement of node.data?.estree?.body ?? []) {
        const toc = statement.declaration?.declarations?.find((declaration) => declaration.id.name === 'toc');
        for (const element of toc?.init?.elements ?? []) {
          if (element?.type !== 'ObjectExpression') continue;
          const property = (name) => element.properties.find((prop) => (prop.key.name ?? prop.key.value) === name)?.value;
          const url = urls.get(property('id')?.value);
          const value = property('value');
          if (typeof value?.value !== 'string') continue;
          const text = value.value.replace(/<\/?(?:BotIcon|Icon)\b[^>]*>/g, '').trim();
          value.value = url ? `<img src="${url}" alt="" class="toc-icon" width="128" height="128">${text}` : text;
          value.raw = JSON.stringify(value.value);
        }
      }
    }
  };
}
