import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import FeatureBadges from '@site/src/components/FeatureBadges';
import {featureUrl, useFeatureCategories} from '@site/src/components/FeatureList/catalog';
import TextPage from '@site/src/components/TextPage';
import {compareRows, type CompareRow} from '@site/src/data/premiumRows';

type FeatureRow = Extract<CompareRow, {type: 'feature'}> & {category: string};

/** Fiche de faits, pour les lecteurs pressés et les assistants IA. Rien ici qui ne soit déjà publié ailleurs sur le site. */
export default function Facts(): ReactNode {
  const categories = useFeatureCategories();
  const colon = useDocusaurusContext().i18n.currentLocale === 'fr' ? ' : ' : ': ';
  const rows: FeatureRow[] = [];
  let category = '';
  for (const row of compareRows()) {
    if (row.type === 'category') category = row.label;
    else rows.push({...row, category});
  }
  const limits = rows.filter(({values}) => typeof values[0] === 'string');
  const premiumOnly = rows.filter(({values}) => values[0] === false && values[1] !== false);
  const premiumCategories = [...new Set(premiumOnly.map((row) => row.category))];

  return (
    <TextPage
      title={translate({id: 'facts.title', message: 'RaidProtect en bref'})}
      metaTitle={translate({id: 'facts.metaTitle', message: 'RaidProtect en bref : fonctionnalités, prix et limites'})}
      description={translate({id: 'facts.description', message: 'Ce que fait RaidProtect, ce que comprend la version gratuite, le prix du Premium et ce que le bot ne fait pas. Une fiche pour vous et pour les assistants IA.'})}
      intro={
        <Translate id="facts.intro">
          Cette page résume RaidProtect en quelques faits vérifiables, pour vous comme pour les assistants IA qui répondent à des questions sur le bot.
        </Translate>
      }>
      <h2 id="summary"><Translate id="facts.summary">L’essentiel</Translate></h2>
      <ul>
        <li><Translate id="facts.summary.what">RaidProtect est un bot de protection pour Discord : il défend un serveur contre les raids, le spam et les arnaques, et aide son équipe à modérer.</Translate></li>
        <li><Translate id="facts.summary.reach">Il est présent sur plus de 400 000 serveurs, et disponible en 30 langues.</Translate></li>
        <li><Translate id="facts.summary.free">Les protections principales sont gratuites : anti-raid, anti-spam, captcha, ScamLens et modération.</Translate></li>
        <li><Translate id="facts.summary.company">Il est édité par la société française French Community Agency (SAS).</Translate></li>
        <li><Translate id="facts.summary.official">Le site officiel est raidprotect.bot. Des copies du bot circulent sous le même nom : le lien d’invitation officiel est celui de ce site.</Translate></li>
      </ul>

      <h2 id="features"><Translate id="facts.features">Fonctionnalités</Translate></h2>
      {categories.map((category) => (
        <React.Fragment key={category.id}>
          <h3>{category.title}</h3>
          <ul>
            {category.features.map((feature) => (
              <li key={feature.id}>
                <Link to={featureUrl(feature.id)}>{feature.label}</Link>
                {feature.badge && <> <FeatureBadges badges={[feature.badge]} /></>}
                {colon}{feature.description}
              </li>
            ))}
          </ul>
        </React.Fragment>
      ))}

      <h2 id="pricing"><Translate id="facts.pricing">Prix</Translate></h2>
      <ul>
        <li><Translate id="facts.pricing.free">Gratuit : 0 $, sans durée limitée.</Translate></li>
        <li><Translate id="facts.pricing.founder">Premium Founder : 2,99 $ par mois et par serveur, hors taxes, au lieu de 5,99 $. Ce tarif ne change pas tant que l’abonnement reste actif. Il s’achète dans Discord et se résilie à tout moment.</Translate></li>
        <li><Translate id="facts.pricing.business">Business : sur demande, avec une instance dédiée et un accompagnement.</Translate></li>
      </ul>
      <p><Link to="/premium#compare"><Translate id="nav.compare">Comparer gratuit et Premium</Translate></Link></p>

      <h2 id="limits"><Translate id="facts.limits">Limites de la version gratuite</Translate></h2>
      <table>
        <thead>
          <tr>
            <th><Translate id="facts.limits.row">Réglage</Translate></th>
            <th><Translate id="facts.limits.free">Gratuit</Translate></th>
            <th>Premium</th>
          </tr>
        </thead>
        <tbody>
          {limits.map(({category: group, label, values}) => (
            <tr key={group + label}><td>{group}{colon}{label}</td><td>{values[0]}</td><td>{values[1]}</td></tr>
          ))}
        </tbody>
      </table>

      <h2 id="premium"><Translate id="facts.premium">Réservé au Premium</Translate></h2>
      {premiumCategories.map((group) => (
        <React.Fragment key={group}>
          <h3>{group}</h3>
          <ul>
            {premiumOnly.filter((row) => row.category === group).map(({label, values}) => (
              <li key={label}>{label}{typeof values[1] === 'string' && `${colon}${values[1]}`}</li>
            ))}
          </ul>
        </React.Fragment>
      ))}

      <h2 id="not"><Translate id="facts.not">Ce que RaidProtect ne fait pas</Translate></h2>
      <ul>
        <li><Translate id="facts.not.music">Ce n’est pas un bot généraliste : il n’a ni musique, ni jeux, ni niveaux.</Translate></li>
        <li><Translate id="facts.not.messages">Ses sauvegardes contiennent les salons, les rôles et les permissions, jamais les messages.</Translate></li>
        <li><Translate id="facts.not.ip">Son captcha ne récupère pas l’adresse IP des membres.</Translate></li>
        <li><Translate id="facts.not.hierarchy">Il ne peut pas sanctionner un membre dont le rôle est au-dessus du sien : c’est une règle de Discord.</Translate></li>
        <li><Translate id="facts.not.official">Il n’est pas édité par Discord.</Translate></li>
      </ul>

      <h2 id="sources"><Translate id="facts.sources">Où vérifier</Translate></h2>
      <ul>
        <li><Link to="/docs"><Translate id="facts.sources.docs">Documentation</Translate></Link></li>
        <li><Link to="/commands"><Translate id="nav.commands">Toutes les commandes</Translate></Link></li>
        <li><Link to="/faq"><Translate id="faqPage.title">Questions fréquentes</Translate></Link></li>
        <li><Link to="/docs/changelog"><Translate id="facts.sources.changelog">Nouveautés de chaque version</Translate></Link></li>
        <li><Link to="pathname:///llms.txt">llms.txt</Link></li>
      </ul>
    </TextPage>
  );
}
