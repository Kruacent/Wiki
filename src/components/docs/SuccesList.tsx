import React from 'react';
import Link from '@docusaurus/Link';
import { succes } from '@site/src/data/succes';
import styles from './RoleAbilityCards.module.css';
import local from './SuccesList.module.css';

const numero = (i: number) => String(i + 1).padStart(2, '0');

/**
 * Registre des succès, dans le même style que les index des rôles et des capacités
 * (RoleAbilityCards) : cadre sombre, liseré de couleur, lignes numérotées, métrique à droite.
 * Les données viennent de src/data/succes.ts.
 */
export default function SuccesList() {
  return (
    <section className={styles.registre} aria-label="Succès">
      <div className={styles.registreTitre}>
        <span className={styles.registreNom}>Succès</span>
        <span className={styles.registreCompte}>{succes.length} succès</span>
      </div>
      <ul className={styles.lignes}>
        {succes.map((s, i) => (
          <li key={s.nom}>
            <div className={`${styles.ligne} ${local.ligne}`}>
              <span className={styles.numero}>{numero(i)}</span>
              <span className={styles.corps}>
                <span className={styles.titre}>
                  <span className={styles.nom}>{s.nom}</span>
                </span>
                <span className={styles.desc}>{s.objectif}</span>
                {s.astuce && <span className={styles.liens}>{s.astuce}</span>}
                {s.liens && s.liens.length > 0 && (
                  <span className={styles.liens}>
                    <strong>Voir :</strong>{' '}
                    {s.liens.map((l, j) => (
                      <React.Fragment key={l.to}>
                        {j > 0 && ', '}
                        <Link to={l.to}>{l.texte}</Link>
                      </React.Fragment>
                    ))}
                  </span>
                )}
              </span>
              {s.compteur ? (
                <span className={styles.metrique}>
                  <span className={styles.metriqueLibelle}>Objectif</span>
                  <span className={styles.metriqueValeur}>{s.compteur}</span>
                </span>
              ) : (
                <span />
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
