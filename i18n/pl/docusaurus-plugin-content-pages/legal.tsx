import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Nota prawna"
      lastUpdated="Ostatnia aktualizacja: 1 lutego 2025"
      description="Nota prawna bota Discord RaidProtect (RP), wydawcy strony raidprotect.bot. Informacje ogólne i ramy prawne korzystania.">
      <section>
        <p>
          Strona <strong>RaidProtect</strong> dostępna pod adresami „raidprotect.bot”
          i „docs.raidprotect.bot” (zwana dalej „Stroną”) oraz aplikacja RaidProtect dostępna na
          Discordzie pod numerem „466578580449525760” (zwana dalej „Aplikacją”) są wydawane przez{' '}
          <strong>SAS French Community Agency</strong>. Informacje zamieszczone na Stronie mają
          charakter orientacyjny i ogólny i w żadnym wypadku nie pretendują do kompletności.
          Mimo dołożenia wszelkiej staranności przy tworzeniu Strony i jej regularnej
          aktualizacji w prezentowanych informacjach mogły pojawić się błędy. Użytkownicy Strony
          dokonają zatem wszelkich niezbędnych weryfikacji i ponoszą wyłączną odpowiedzialność za
          sposób, w jaki korzystają z dostępnych informacji.
        </p>
        <p>Redaktor odpowiedzialny: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Spółka</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Skrót: FCA</strong>
          <br />
          <strong>Kapitał zakładowy: 10 000 €</strong>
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
            983 856 253 00023
          </a>
          <br />
          VAT:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Marka handlowa: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Hosting</h2>
        <p>
          Hostingodawcą Strony jest spółka Hetzner (Hetzner Online GmbH), z siedzibą pod adresem
          Industriestr. 25 - 91710 Gunzenhausen - Germany, e-mail: info@hetzner.com, tel.: +49
          (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
