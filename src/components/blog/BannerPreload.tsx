import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';

/** Charge en premier la bannière d'un article, visible dès l'arrivée sur la page. */
export default function BannerPreload({image}: {image?: string}): ReactNode {
  if (!image) return null;
  return (
    <Head>
      <link rel="preload" as="image" href={image} fetchPriority="high" />
    </Head>
  );
}
