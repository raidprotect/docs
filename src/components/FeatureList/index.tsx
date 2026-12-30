import React, {type ReactNode} from 'react';
import Translate from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import LinkCard, {LinkCards} from '@site/src/components/LinkCard';
import {featureUrl, useFeatureCategories} from './catalog';
import styles from './styles.module.css';

/** Toutes les fonctionnalités par catégorie, pour `/docs/features`. */
export default function FeatureList(): ReactNode {
  const categories = useFeatureCategories();
  return (
    <>
      <p className={styles.intro}>
        <Translate id="features.intro">
          Tout ce que RaidProtect fait pour votre serveur Discord, classé par besoin. Chaque fonctionnalité a sa page, avec ses réglages et les questions fréquentes.
        </Translate>
      </p>
      {categories.map((category) => (
        <section key={category.id}>
          <Heading as="h2" id={category.id} className={styles.title}>{category.title}</Heading>
          <p className={styles.text}>{category.text}</p>
          <LinkCards>
            {category.features.map((feature) => (
              <LinkCard key={feature.id} to={featureUrl(feature.id)} icon={feature.icon} title={feature.label} badge={feature.badge}>
                {feature.description}
              </LinkCard>
            ))}
          </LinkCards>
        </section>
      ))}
      <section>
        <Heading as="h2" id="more" className={styles.title}>
          <Translate id="features.more">Pour aller plus loin</Translate>
        </Heading>
        <LinkCards>
          <LinkCard to="/commands" icon="SupportsCommand" title={<Translate id="nav.commands">Toutes les commandes</Translate>}>
            <Translate id="features.more.commands">Cherchez une commande par nom ou par module, avec ses options et la permission demandée.</Translate>
          </LinkCard>
          <LinkCard to="/premium#compare" icon="Premium" title={<Translate id="nav.compare">Comparer gratuit et Premium</Translate>}>
            <Translate id="features.more.compare">Ce que la version gratuite comprend déjà, et les limites que le Premium étend.</Translate>
          </LinkCard>
        </LinkCards>
      </section>
    </>
  );
}
