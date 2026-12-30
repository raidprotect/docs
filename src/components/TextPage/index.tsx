import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import shared from '@site/src/components/landing/styles/shared.module.css';
import styles from './styles.module.css';

interface Props {
  title: string;
  metaTitle?: string;
  description: string;
  intro: ReactNode;
  children: ReactNode;
}

/** Page de texte sur une colonne : /faq et /facts. */
export default function TextPage({title, metaTitle = title, description, intro, children}: Props): ReactNode {
  return (
    <Layout title={metaTitle} description={description}>
      <main className={clsx(shared.landing, styles.page)}>
        <div className={clsx('markdown', styles.column)}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.intro}>{intro}</p>
          {children}
        </div>
      </main>
    </Layout>
  );
}
