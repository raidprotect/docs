/* Ajoute la source (`?from=site` ou `?from=docs`) aux liens d'invitation écrits dans les pages et les articles. */

const INVITE = /^https:\/\/raidprotect\.bot(\/[\w-]+)?\/invite$/;

function visit(node, from) {
  if ((node.type === 'link' || node.type === 'definition') && INVITE.test(node.url)) node.url += `?from=${from}`;
  node.children?.forEach((child) => visit(child, from));
}

export default function remarkInviteSource({from}) {
  return (tree) => visit(tree, from);
}
