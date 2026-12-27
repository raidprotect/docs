import React from 'react';
import Link from '@docusaurus/Link';

/* Mini-markdown des cases : [lien](/url), **gras**, `code`. */
export default function Rich({text}: {text: string}) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) return <Link key={i} to={link[2]}><Rich text={link[1]} /></Link>;
        if (p.startsWith('**')) return <strong key={i}><Rich text={p.slice(2, -2)} /></strong>;
        if (p.startsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
        return <React.Fragment key={i}>{p}</React.Fragment>;
      })}
    </>
  );
}
