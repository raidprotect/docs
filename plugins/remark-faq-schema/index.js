/* Section `{#faq}` d'une page de doc : chaque question devient un bloc dépliable (la première est ouverte), et les mêmes questions et réponses sont ajoutées en JSON-LD. */

const BLOCKS = new Set(['paragraph', 'list', 'listItem', 'heading']);

function toText(node) {
  if (node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') {
    if (node.name === 'PremiumTag' && !node.children.length) return 'Premium';
  }
  if (typeof node.value === 'string' && (node.type === 'text' || node.type === 'inlineCode')) return node.value;
  if (!node.children) return '';
  return node.children.map(toText).join(node.children.some((child) => BLOCKS.has(child.type)) ? ' ' : '');
}

const clean = (text) => text.replace(/\s+/g, ' ').trim();
const headingId = (node) => node.data?.hProperties?.id ?? node.data?.id ?? /\{#([\w-]+)\}/.exec(toText(node))?.[1];

export default function remarkFaqSchema() {
  return (tree) => {
    const start = tree.children.findIndex((node) => node.type === 'heading' && node.depth === 2 && headingId(node) === 'faq');
    if (start < 0) return;

    let end = tree.children.findIndex((node, i) => i > start && node.type === 'heading' && node.depth <= 2);
    if (end < 0) end = tree.children.length;

    const faq = [];
    const blocks = [];
    for (const node of tree.children.slice(start + 1, end)) {
      if (node.type === 'heading' && node.depth === 3) {
        faq.push([clean(toText(node).replace(/\{#[\w-]+\}/, '')), '']);
        blocks.push({type: 'mdxJsxFlowElement', name: 'FaqItem', attributes: faq.length === 1 ? [{type: 'mdxJsxAttribute', name: 'open', value: null}] : [], children: [node]});
      } else if (faq.length) {
        faq.at(-1)[1] = clean(`${faq.at(-1)[1]} ${toText(node)}`);
        blocks.at(-1).children.push(node);
      } else {
        blocks.push(node);
      }
    }
    if (!faq.length) return;
    tree.children.splice(start, end - start, {type: 'mdxJsxFlowElement', name: 'FaqSection', attributes: [], children: [tree.children[start], ...blocks]});

    const complete = faq.filter(([question, answer]) => question && answer);
    if (!complete.length) return;
    tree.children.push({
      type: 'mdxJsxFlowElement',
      name: 'FaqSchema',
      attributes: [{type: 'mdxJsxAttribute', name: 'faq', value: JSON.stringify(complete)}],
      children: [],
    });
  };
}
