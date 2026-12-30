import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Oikeudelliset tiedot"
      lastUpdated="Viimeksi päivitetty: 1. helmikuuta 2025"
      description="Discord-botti RaidProtectin (RP) ja raidprotect.bot-sivuston julkaisijan oikeudelliset tiedot. Yleistiedot ja käytön oikeudellinen kehys.">
      <section>
        <p>
          Osoitteista ”raidprotect.bot” ja ”docs.raidprotect.bot” saavutettavan <strong>RaidProtect</strong>
          -verkkosivuston (jäljempänä ”Sivusto”) sekä Discordista tunnuksella ”466578580449525760” saavutettavan
          RaidProtect-sovelluksen (jäljempänä ”Sovellus”) julkaisija on{' '}<strong>SAS French Community
          Agency</strong>. Sivustolla annetut tiedot ovat suuntaa-antavia ja yleisluonteisia, eikä niiden ole
          tarkoitus olla tyhjentäviä. Sivuston laatimisessa ja säännöllisessä päivittämisessä on noudatettu kaikkea
          huolellisuutta ja tarkkuutta, mutta esitettyihin tietoihin on voinut jäädä virheitä. Sivuston käyttäjät
          tekevät siksi kaikki tarpeelliset tarkistukset itse ja vastaavat yksin siitä, miten he käyttävät saatavilla
          olevia tietoja.
        </p>
        <p>Julkaisusta vastaava: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Yritys</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Lyhenne: FCA</strong>
          <br />
          <strong>Osakepääoma 10 000 €</strong>
          <br />
          <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
            16 Esplanade du Champ de Mars, 35000 Rennes
          </a>
        </p>
        <p>
          +33 (0)9 72 14 95 51
          <br />
          <a href="mailto:hello@fca.gg">hello@fca.gg</a>
        </p>
        <p>
          SIRET:{' '}
          <a
            href="https://annuaire-entreprises.data.gouv.fr/etablissement/98385625300023"
            target="_blank"
            rel="noopener noreferrer">
            983 856 253 00023
          </a>
          <br />
          ALV-tunnus:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Kauppanimi: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Verkkoisännöinti</h2>
        <p>
          Sivuston palveluntarjoaja on Hetzner (Hetzner Online GmbH), jonka kotipaikka on Industriestr. 25 - 91710
          Gunzenhausen - Germany, sähköposti: info@hetzner.com ja puhelin: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
