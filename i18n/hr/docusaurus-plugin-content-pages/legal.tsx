import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Pravne napomene"
      lastUpdated="Zadnje ažuriranje: 1. veljače 2025."
      description="Pronađite pravne napomene Discord bota RaidProtect (RP), izdavača web-stranice raidprotect.bot. Opće informacije i pravni okvir korištenja.">
      <section>
        <p>
          Web-stranicu <strong>RaidProtect</strong> dostupnu na adresama „raidprotect.bot“ i
          „docs.raidprotect.bot“ (u daljnjem tekstu: „Stranica“) te aplikaciju RaidProtect dostupnu
          putem Discorda pod oznakom „466578580449525760“ (u daljnjem tekstu: „Aplikacija“) izdaje
          društvo <strong>SAS French Community Agency</strong>. Informacije objavljene na Stranici
          informativne su i opće naravi te ni u kojem slučaju ne tvrde da su potpune. Unatoč svoj
          pažnji i temeljitosti uloženoj u izradu Stranice i njezino redovito ažuriranje, u
          objavljene su se informacije mogle potkrasti pogreške. Korisnici Stranice stoga će sami
          provesti sve potrebne provjere i jedini su odgovorni za način na koji koriste dostupne
          informacije.
        </p>
        <p>Odgovorna osoba za objavu: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Društvo</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Kratica: FCA</strong>
          <br />
          <strong>Temeljni kapital: 10.000 €</strong>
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
          PDV ID:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Robna marka: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Smještaj</h2>
        <p>
          Pružatelj smještaja (hostinga) Stranice je društvo Hetzner (Hetzner Online GmbH) sa
          sjedištem na adresi Industriestr. 25 - 91710 Gunzenhausen - Germany, e-pošta:
          info@hetzner.com, tel.: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
