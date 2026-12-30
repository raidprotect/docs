import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import TierBadge from '@site/src/components/TierBadge';
import {compareRows, type CompareRow} from '@site/src/data/premiumRows';
import {localizedAppointmentUrl, localizedRedirectUrl} from '@site/src/utils/links';
import styles from './styles.module.css';

type Feature = Extract<CompareRow, {type: 'feature'}>;
type Value = Feature['values'][number];
type OfferId = 'basic' | 'founder' | 'business';

interface Offer {
  id: OfferId;
  name: string;
  tagline: string;
  price: string;
  strike?: string;
  unit?: string;
  lead?: string;
  points: string[];
  cta: string;
  to: string;
  /** Bouton rappelé entre le tableau court et le détail. */
  action: {label: string; to: string};
}

function useOffers(): Offer[] {
  const {siteConfig: {url}, i18n: {currentLocale, defaultLocale}} = useDocusaurusContext();
  return [
    {
      id: 'basic',
      name: translate({id: 'premium.tier.free.name', message: 'Basic'}),
      tagline: translate({id: 'premium.tier.free.tagline', message: 'La sécurité essentielle, gratuite pour toujours.'}),
      price: translate({id: 'premium.tier.free.price', message: 'Gratuit'}),
      points: [
        translate({id: 'premium.compare.row.antiraid', message: 'Anti-raid automatique'}),
        translate({id: 'premium.compare.row.antispam', message: 'Anti-spam adaptatif'}),
        translate({id: 'premium.compare.row.captcha', message: 'Captcha & vérification'}),
        translate({id: 'premium.compare.row.antiscam', message: 'Anti-Scam & ScamLens'}),
        translate({id: 'premium.compare.row.moderation', message: 'Modération complète (ban, kick, mute, jail…)'}),
      ],
      cta: translate({id: 'premium.tier.free.cta', message: 'Ajouter à Discord'}),
      to: localizedRedirectUrl(url, currentLocale, defaultLocale, '/invite'),
      action: {
        label: translate({id: 'premium.action.basic', message: 'Ajouter'}),
        to: localizedRedirectUrl(url, currentLocale, defaultLocale, '/invite'),
      },
    },
    {
      id: 'founder',
      name: translate({id: 'premium.tier.founder.name', message: 'Founder'}),
      tagline: translate({id: 'premium.tier.founder.tagline', message: 'Offre de lancement réservée aux premiers abonnés.'}),
      price: translate({id: 'premium.tier.founder.price', message: '2,99 $'}),
      strike: translate({id: 'premium.tier.founder.priceStrike', message: '5,99 $'}),
      unit: translate({id: 'premium.tier.founder.priceUnit', message: '/ mois HT'}),
      lead: translate({id: 'premium.offer.founder.lead', message: 'Tout Basic, et en plus :'}),
      points: [
        translate({id: 'premium.compare.row.botIdentity', message: 'Pseudo, avatar et bannière du bot'}),
        translate({id: 'premium.compare.row.preventiveSlowmode', message: 'Slowmode préventif (jusqu\'à 6 salons)'}),
        translate({id: 'premium.offer.founder.limits', message: 'Des limites plus hautes dans chaque module'}),
        translate({id: 'premium.compare.row.customSanctions', message: 'Noms de sanctions personnalisés'}),
        translate({id: 'premium.compare.row.betaAccess', message: 'Accès aux fonctionnalités en bêta publique'}),
      ],
      cta: translate({id: 'premium.tier.founder.cta', message: 'S\'abonner via Discord'}),
      to: 'https://raidprotect.bot/founder',
      action: {label: translate({id: 'premium.action.founder', message: 'S\'abonner'}), to: 'https://raidprotect.bot/founder'},
    },
    {
      id: 'business',
      name: translate({id: 'premium.tier.business.name', message: 'Business'}),
      tagline: translate({id: 'premium.tier.business.tagline', message: 'Pour les projets aux exigences de sécurité élevées.'}),
      price: translate({id: 'premium.tier.business.price', message: 'Sur demande'}),
      lead: translate({id: 'premium.offer.business.lead', message: 'Tout Founder, et en plus :'}),
      points: [
        translate({id: 'premium.compare.row.dedicatedInstance', message: 'Instance dédiée et isolée'}),
        translate({id: 'premium.compare.row.audit', message: 'Audit initial du serveur'}),
        translate({id: 'premium.compare.row.customIntegration', message: 'Intégration sur mesure'}),
        translate({id: 'premium.compare.row.prioritySupport', message: 'Support prioritaire'}),
        translate({id: 'premium.compare.row.expertFollowup', message: 'Suivi régulier avec un expert'}),
      ],
      cta: translate({id: 'premium.tier.business.cta', message: 'En savoir plus'}),
      to: '/business',
      action: {label: translate({id: 'business.cta.call', message: 'Réserver un appel'}), to: localizedAppointmentUrl(url, currentLocale, defaultLocale)},
    },
  ];
}

const Check = () => <svg className={styles.check} viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 8.5 3.4 3.4L13 5" /></svg>;

const OfferName = ({id, name}: {id: OfferId; name: string}) => (
  <span className={styles.name}>
    {id !== 'basic' && <TierBadge tier={id} className={styles.badge} />}
    {name}
  </span>
);

function Cell({value, className}: {value: Value; className: string}): ReactNode {
  return (
    <td className={className}>
      {value === true && <><Check /><span className={styles.srOnly}>{translate({id: 'premium.compare.included', message: 'Inclus'})}</span></>}
      {value === false && <><span className={styles.dash} aria-hidden="true" /><span className={styles.srOnly}>{translate({id: 'premium.compare.notIncluded', message: 'Non inclus'})}</span></>}
      {typeof value === 'string' && value}
    </td>
  );
}

/** Offres de /premium : trois cartes, un tableau court, puis le détail replié par module. */
export default function Offers(): ReactNode {
  const offers = useOffers();
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  // Sur téléphone, Basic est comparé à une seule offre à la fois.
  const [against, setAgainst] = useState<OfferId>('founder');

  // Une colonne est alors masquée : les lignes de titre couvrent une case de moins.
  const [columns, setColumns] = useState(4);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 860px)');
    const update = () => setColumns(query.matches ? 3 : 4);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // L'en-tête ne prend un fond qu'une fois collé sous la navbar.
  const sentinel = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    if (!sentinel.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 60),
      {rootMargin: '-54px 0px 0px'},
    );
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  const column = (id: OfferId) => clsx(styles[id], id !== 'basic' && id !== against && styles.other);
  const renderRow = ({label, values}: Feature) => (
    <tr key={label}>
      <th scope="row">{label}</th>
      {offers.map(({id}, index) => <Cell key={id} value={values[index]} className={column(id)} />)}
    </tr>
  );

  const groups: {label: string; rows: Feature[]}[] = [];
  for (const row of compareRows()) {
    if (row.type === 'category') groups.push({label: row.label, rows: []});
    else groups[groups.length - 1].rows.push(row);
  }
  const main: Feature[] = [
    {type: 'feature', label: translate({id: 'premium.compare.essentials', message: 'Anti-raid, anti-spam, captcha et modération'}), values: [true, true, true]},
    ...groups.flatMap(({rows}) => rows).filter(({key}) => key).sort((a, b) => a.key! - b.key!),
  ];
  const allOpen = open.size === groups.length;
  const toggle = (index: number) => setOpen((current) => {
    const next = new Set(current);
    if (!next.delete(index)) next.add(index);
    return next;
  });

  return (
    <>
      <div className={styles.cards}>
        {offers.map((offer) => (
          <div key={offer.id} className={clsx(styles.card, styles[`${offer.id}Card`])}>
            <h3 className={styles.cardName}><OfferName {...offer} /></h3>
            <p className={styles.tagline}>{offer.tagline}</p>
            <p className={styles.price}>
              {offer.strike && <s>{offer.strike}</s>}
              <strong>{offer.price}</strong>
              {offer.unit && <span>{offer.unit}</span>}
            </p>
            <Link to={offer.to} className={clsx(styles.cta, offer.id === 'founder' && styles.primary)}>{offer.cta}</Link>
            <div className={styles.points}>
              {offer.lead && <p>{offer.lead}</p>}
              <ul>
                {offer.points.map((point) => <li key={point}><Check />{point}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.against} role="group" aria-label={translate({id: 'premium.compare.against', message: 'Comparer Basic à'})}>
        <span aria-hidden="true"><Translate id="premium.compare.against">Comparer Basic à</Translate></span>
        {offers.slice(1).map(({id, name}) => (
          <button key={id} type="button" aria-pressed={against === id} onClick={() => setAgainst(id)}>{name}</button>
        ))}
      </div>

      <div ref={sentinel} className={styles.sentinel} />
      <table className={styles.table}>
        <thead className={clsx(stuck && styles.stuck)}>
          <tr>
            <td />
            {offers.map((offer) => (
              <th key={offer.id} scope="col" className={column(offer.id)}>
                <OfferName {...offer} />
                <span className={styles.headPrice}>{offer.price}{offer.unit && ` ${offer.unit}`}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {main.map(renderRow)}
          <tr>
            <td colSpan={columns} className={styles.actions}>
              <div>
                {offers.map(({id, action}) => (
                  <span key={id} className={column(id)}>
                    <Link to={action.to} className={clsx(styles.cta, id === 'founder' && styles.primary)}>{action.label}</Link>
                  </span>
                ))}
              </div>
            </td>
          </tr>
        </tbody>
        <tbody className={styles.detail}>
          <tr>
            <th colSpan={columns} scope="colgroup">
              <div>
                <span><Translate id="premium.compare.detail">Le détail, module par module</Translate></span>
                <button type="button" onClick={() => setOpen(new Set(allOpen ? [] : groups.keys()))}>
                  {allOpen
                    ? translate({id: 'premium.compare.closeAll', message: 'Tout replier'})
                    : translate({id: 'premium.compare.openAll', message: 'Tout déplier'})}
                </button>
              </div>
            </th>
          </tr>
        </tbody>
        {groups.map(({label, rows}, index) => (
          <React.Fragment key={label}>
            <tbody className={styles.group}>
              <tr>
                <th colSpan={columns} scope="colgroup">
                  <button type="button" aria-expanded={open.has(index)} aria-controls={`offers-${index}`} onClick={() => toggle(index)}>
                    {label}
                    <span className={styles.count}>{rows.length}</span>
                    <svg viewBox="0 0 12 8" width="13" height="9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m1.5 1.5 4.5 4.5 4.5-4.5" /></svg>
                  </button>
                </th>
              </tr>
            </tbody>
            {/* Toujours dans la page, même repliées : les lignes restent lisibles par les moteurs de recherche. */}
            <tbody id={`offers-${index}`} hidden={!open.has(index)}>
              {rows.map(renderRow)}
            </tbody>
          </React.Fragment>
        ))}
      </table>
    </>
  );
}
