import React, {useEffect, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import {useLocation} from '@docusaurus/router';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Translate, {translate} from '@docusaurus/Translate';
import MDXContent from '@theme/MDXContent';
import BotIcon from '@site/src/components/BotIcon';
import shared from '@site/src/components/landing/styles/shared.module.css';
import styles from './styles.module.css';

type OptionType = 'user' | 'channel' | 'role' | 'duration' | 'number' | 'boolean' | 'choice' | 'text';

interface Option {
  name: string;
  type: OptionType;
  required?: boolean;
  text: string;
}

interface Command {
  name: string;
  to: string;
  description: string;
  permission?: string;
  options?: Option[];
}

interface Group {
  id: string;
  label: string;
  commands: Command[];
}

interface Props {
  groups: Group[];
  guides: React.ComponentType;
}

const normalize = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const commandId = (name: string) => name.slice(1).replace(/ /g, '-');

/* `#ban`, `#/ban` ou `#sanctions search` : la même commande. */
function targetId(hash: string): string {
  try {
    return decodeURIComponent(hash.slice(1)).replace(/^\//, '').trim().replace(/\s+/g, '-').toLowerCase();
  } catch {
    return '';
  }
}

function CopyButton({name}: {name: string}): ReactNode {
  const [copied, setCopied] = useState(false);
  const label = translate({id: 'commands.copy.label', message: 'Copier la commande'});

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(name);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // Presse-papiers indisponible.
    }
  };

  return (
    <button type="button" className={styles.copy} onClick={copy} aria-label={`${label} : ${name}`} title={label}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {copied ? <path d="M20 6 9 17l-5-5" /> : <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>}
      </svg>
    </button>
  );
}

const TYPES: Record<OptionType, () => string> = {
  user: () => translate({id: 'commands.type.user', message: 'Utilisateur'}),
  channel: () => translate({id: 'commands.type.channel', message: 'Salon'}),
  role: () => translate({id: 'commands.type.role', message: 'Rôle'}),
  duration: () => translate({id: 'commands.type.duration', message: 'Durée'}),
  number: () => translate({id: 'commands.type.number', message: 'Nombre'}),
  boolean: () => translate({id: 'commands.type.boolean', message: 'Oui ou non'}),
  choice: () => translate({id: 'commands.type.choice', message: 'Liste de choix'}),
  text: () => translate({id: 'commands.type.text', message: 'Texte'}),
};

const withCode = (text: string) => text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

function OptionList({options}: {options: Option[]}): ReactNode {
  return (
    <ul className={styles.options}>
      {options.map(({name, type, required, text}) => (
        <li key={name} className={styles.option}>
          <code className={styles.optionName}>{name}</code>
          <span className={styles.optionType}>
            {TYPES[type]()}
            <span className={clsx(required && styles.required)}>
              {required ? translate({id: 'commands.required', message: 'Obligatoire'}) : translate({id: 'commands.optional', message: 'Facultatif'})}
            </span>
          </span>
          <span className={styles.optionText}>{withCode(text)}</span>
        </li>
      ))}
    </ul>
  );
}

/* Une seule commande ouverte à la fois. */
function closeOthers(command: Element) {
  document.querySelectorAll<HTMLDetailsElement>(`.${styles.command}[open]`).forEach((other) => {
    if (other !== command) other.open = false;
  });
}

/* La commande cliquée reste à sa place, même quand celle du dessus se replie. */
function onSummaryClick(event: React.MouseEvent<HTMLElement>) {
  const summary = event.currentTarget;
  const {top} = summary.getBoundingClientRect();
  closeOthers(summary.parentElement!);
  window.scrollBy({top: summary.getBoundingClientRect().top - top, behavior: 'instant'});
}

function CommandItem({command: {name, to, description, permission, options}}: {command: Command}): ReactNode {
  const id = commandId(name);

  // L'adresse suit la commande dépliée, pour pouvoir la partager.
  const onToggle = (event: React.ToggleEvent<HTMLDetailsElement>) => {
    const current = targetId(window.location.hash);
    const {open} = event.currentTarget;
    if (open === (current === id)) return;
    if (open || current === id) window.history.replaceState(window.history.state, '', open ? `#${id}` : window.location.pathname + window.location.search);
  };

  return (
    <li>
      <details id={id} className={styles.command} onToggle={onToggle}>
        <summary className={styles.summary} onClick={onSummaryClick}>
          <h3 className={styles.name}>{name}</h3>
          <span className={styles.description}>{description}</span>
          <svg className={styles.chevron} viewBox="0 0 12 8" width="14" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m1.5 1.5 4.5 4.5 4.5-4.5" /></svg>
        </summary>
        <div className={styles.details}>
          <h4 className={styles.partTitle}><Translate id="commands.options">Options</Translate></h4>
          {options ? <OptionList options={options} /> : (
            <p className={styles.noOption}><Translate id="commands.noOption">Cette commande n’a pas d’option : tapez-la telle quelle.</Translate></p>
          )}
          {permission && (
            <>
              <h4 className={styles.partTitle}><Translate id="commands.permission">Permission demandée</Translate></h4>
              <p className={styles.permission}><BotIcon name="Key" mono />{permission}</p>
            </>
          )}
          <div className={styles.foot}>
            <Link className={styles.doc} to={to}><Translate id="commands.doc" values={{name}}>{'Lire la documentation de {name}'}</Translate></Link>
            <CopyButton name={name} />
          </div>
        </div>
      </details>
    </li>
  );
}

/** Page /commands : la route et les données viennent de `plugins/remark-commands`. */
export default function CommandsPage({groups, guides: Guides}: Props): ReactNode {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<string>();
  const location = useLocation();
  const [target, setTarget] = useState<{id: string}>();
  const brokenLinks = useBrokenLinks();
  const ids = new Set(groups.flatMap((group) => group.commands.map(({name}) => commandId(name))));
  ids.forEach((id) => brokenLinks.collectAnchor(id));

  // /commands#ban : la commande s'ouvre et vient sous les yeux, même si un filtre la cachait.
  useEffect(() => {
    const id = targetId(location.hash);
    if (!ids.has(id)) return;
    setQuery('');
    setActive(undefined);
    setTarget({id});
    // `ids` ne dépend que des données de la page.
  }, [location]);

  useEffect(() => {
    const element = target && document.getElementById(target.id);
    if (!(element instanceof HTMLDetailsElement)) return;
    closeOthers(element);
    element.open = true;
    element.scrollIntoView({block: 'start'});
  }, [target]);

  const words = normalize(query).replace(/^\s*\//, '').split(/\s+/).filter(Boolean);
  const matches = (command: Command, group: Group) => {
    const text = normalize([command.name, command.description, command.permission, group.label, ...(command.options ?? []).flatMap(({name, text}) => [name, text])].join(' '));
    return words.every((word) => text.includes(word));
  };
  // Une commande dont le nom correspond passe avant celles qui en parlent dans leur description.
  const rank = ({name}: Command) => (words.some((word) => normalize(name).includes(word)) ? 0 : 1);
  const found = groups
    .map((group) => ({...group, commands: group.commands.filter((command) => matches(command, group)).sort((a, b) => rank(a) - rank(b))}))
    .filter((group) => group.commands.length);
  if (words.length) found.sort((a, b) => rank(a.commands[0]) - rank(b.commands[0]));
  const shown = active ? found.filter((group) => group.id === active) : found;
  const total = shown.reduce((sum, group) => sum + group.commands.length, 0);
  const count = (id?: string) => found.reduce((sum, group) => sum + (!id || group.id === id ? group.commands.length : 0), 0);

  const searchLabel = translate({id: 'commands.search', message: 'Rechercher une commande'});
  const title = translate({id: 'commands.page.title', message: 'Toutes les commandes du bot Discord'});

  const filter = (id: string | undefined, label: string) => (
    <button key={id ?? 'all'} type="button" className={styles.filter} aria-pressed={active === id} onClick={() => setActive(id)}>
      <span>{label}</span>
      <span className={styles.count}>{count(id)}</span>
    </button>
  );

  return (
    <Layout
      title={title}
      description={translate({
        id: 'commands.page.description',
        message: 'Toutes les commandes RaidProtect, regroupées par catégorie : modération, anti-raid, captcha, logs, sauvegardes et plus encore.',
      })}>
      <main className={clsx(shared.landing, styles.page)}>
        <div className={shared.container}>
          <header className={styles.header}>
            <h1 className={styles.title}><Translate id="commands.page.heading">Toutes les commandes</Translate></h1>
            <p className={styles.intro}>
              <Translate id="commands.page.intro" values={{count: groups.reduce((sum, group) => sum + group.commands.length, 0)}}>
                {'Les {count} commandes de RaidProtect. Cliquez sur une commande pour voir ses options et la permission qu’elle demande.'}
              </Translate>
            </p>
            <div className={styles.search} role="search">
              <img src="/img/icons/iconSearch.svg" alt="" width={20} height={20} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={searchLabel}
                aria-label={searchLabel}
                autoComplete="off"
              />
            </div>
            <div className={styles.filters} role="group" aria-label={translate({id: 'commands.filters', message: 'Filtrer par module'})}>
              {filter(undefined, translate({id: 'commands.all', message: 'Toutes'}))}
              {groups.map((group) => filter(group.id, group.label))}
            </div>
          </header>

          <div className={styles.results}>
            <p className={styles.status} role="status">
              {total === 0 && (
                <>
                  <Translate id="commands.none">Aucune commande ne correspond.</Translate>{' '}
                  <button type="button" className={styles.reset} onClick={() => { setQuery(''); setActive(undefined); }}>
                    <Translate id="commands.reset">Afficher toutes les commandes</Translate>
                  </button>
                </>
              )}
            </p>
            {shown.map((group) => (
              <section key={group.id} className={styles.group}>
                <h2 className={styles.groupTitle}>{group.label}</h2>
                <ul className={styles.list}>
                  {group.commands.map((command) => <CommandItem key={command.name} command={command} />)}
                </ul>
              </section>
            ))}
          </div>

          <div className={clsx('markdown', styles.guides)}>
            <MDXContent><Guides /></MDXContent>
          </div>
        </div>
      </main>
    </Layout>
  );
}
