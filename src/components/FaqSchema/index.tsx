import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';

/** JSON-LD FAQPage, posé par `plugins/remark-faq-schema` à partir de la FAQ visible de la page. */
export default function FaqSchema({faq}: {faq: string}): ReactNode {
  const mainEntity = (JSON.parse(faq) as Array<[string, string]>).map(([name, text]) => ({
    '@type': 'Question',
    name,
    acceptedAnswer: {'@type': 'Answer', text},
  }));
  const ld = JSON.stringify({'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity}).replace(/</g, '\\u003c');

  return (
    <Head>
      <script type="application/ld+json">{ld}</script>
    </Head>
  );
}
