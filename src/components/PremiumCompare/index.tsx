import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

type Cell = string | boolean;

/* Comparatif gratuit / Premium d'un article : true affiche l'icône Premium, false un tiret. */
export default function PremiumCompare({free, premium, rows}: {free: string; premium: string; rows: Array<[string, Cell, Cell]>}) {
  const icon = useBaseUrl('/img/icons/iconPremium.svg');
  const cell = (value: Cell, isPremium: boolean) => {
    if (value === true) return <img src={icon} alt="✓" className={styles.check} width={20} height={20} />;
    if (value === false) return <span className={styles.none}>—</span>;
    return isPremium ? <strong>{value}</strong> : value;
  };
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th aria-hidden />
            <th>{free}</th>
            <th className={styles.premium}>
              <img src={icon} alt="" className={styles.headIcon} width={20} height={20} />
              {premium}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, f, p]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{cell(f, false)}</td>
              <td className={styles.premium}>{cell(p, true)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
