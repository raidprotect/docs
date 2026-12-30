import React, {useState, type ReactNode} from 'react';
import clsx from 'clsx';
import {useHistory, useLocation} from '@docusaurus/router';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Translate, {translate} from '@docusaurus/Translate';
import MDXContent from '@theme/MDXContent';
import BotIcon from '@site/src/components/BotIcon';
import shared from '@site/src/components/landing/styles/shared.module.css';
import styles from './styles.module.css';

interface Command {
  name: string;
  to: string;
  syntax: string;
  description: string;
  permission?: string;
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

function CommandList({commands}: {commands: Command[]}): ReactNode {
  return (
    <ul className={styles.list}>
      {commands.map(({name, to, syntax, description, permission}) => {
        const options = syntax.startsWith(name) ? syntax.slice(name.length).trim() : '';
        return (
          <li key={name} className={styles.command}>
            <div className={styles.head}>
              <h3 className={styles.name}>
                <Link to={to}>{name}</Link>
              </h3>
              {options && <code className={styles.options}>{options}</code>}
              <CopyButton name={name} />
            </div>
            <p className={styles.description}>{description}</p>
            {permission && (
              <p className={styles.permission}>
                <BotIcon name="Key" />
                {translate({id: 'command.permission', message: 'Permission demandée :'})} <strong>{permission}</strong>
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Page /commands : la route et les données viennent de `plugins/remark-commands`. */
export default function CommandsPage({groups, guides: Guides}: Props): ReactNode {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<string>();
  const history = useHistory();
  const {pathname, hash} = useLocation();
  const brokenLinks = useBrokenLinks();
  groups.forEach((group) => brokenLinks.collectAnchor(group.id));

  const words = normalize(query).replace(/^\s*\//, '').split(/\s+/).filter(Boolean);
  const matches = (command: Command, group: Group) => {
    const text = normalize([command.name, command.syntax, command.description, command.permission, group.label].join(' '));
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

  const select = (id?: string) => {
    setActive(id);
    // L'ancre d'un autre module ne vaut plus une fois la liste filtrée.
    if (hash) history.replace(pathname);
  };

  const filter = (id: string | undefined, label: string) => (
    <button key={id ?? 'all'} type="button" className={styles.filter} aria-pressed={active === id} onClick={() => select(id)}>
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
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.intro}>
              <Translate id="commands.page.intro" values={{count: groups.reduce((sum, group) => sum + group.commands.length, 0)}}>
                {'Les {count} commandes de RaidProtect, avec leurs options et la permission qu’elles demandent. Cliquez sur une commande pour lire sa documentation.'}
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
          </header>

          <div className={styles.layout}>
            <div className={styles.filters} role="group" aria-label={translate({id: 'commands.filters', message: 'Filtrer par module'})}>
              {filter(undefined, translate({id: 'commands.all', message: 'Toutes'}))}
              {groups.map((group) => filter(group.id, group.label))}
            </div>

            <div className={styles.results}>
              <p className={styles.status} role="status">
                {total === 0 && (
                  <>
                    <Translate id="commands.none">Aucune commande ne correspond.</Translate>{' '}
                    <button type="button" className={styles.reset} onClick={() => { setQuery(''); select(undefined); }}>
                      <Translate id="commands.reset">Afficher toutes les commandes</Translate>
                    </button>
                  </>
                )}
              </p>
              {shown.map((group) => (
                <section key={group.id} className={styles.group}>
                  <h2 id={group.id} className={styles.groupTitle}>{group.label}</h2>
                  <CommandList commands={group.commands} />
                </section>
              ))}
            </div>
          </div>

          <div className={clsx('markdown', styles.guides)}>
            <MDXContent><Guides /></MDXContent>
          </div>
        </div>
      </main>
    </Layout>
  );
}
