import React from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import CommandMention, {type CommandInfo} from '@site/src/components/CommandMention';

/* Mini-markdown : [lien](/url), **gras**, `code`. Une commande connue (`/setup`) devient une mention. */
export default function Rich({text, inLink}: {text: string; inLink?: boolean}) {
  const commands = usePluginData('commands') as Record<string, CommandInfo>;
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) return <Link key={i} to={link[2]}><Rich text={link[1]} inLink /></Link>;
        if (p.startsWith('**')) return <strong key={i}><Rich text={p.slice(2, -2)} inLink={inLink} /></strong>;
        const command = p.startsWith('`') && commands[p.slice(1, -1)];
        if (command) return <CommandMention key={i} info={JSON.stringify(command)} inLink={inLink} />;
        if (p.startsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
        return <React.Fragment key={i}>{p}</React.Fragment>;
      })}
    </>
  );
}
