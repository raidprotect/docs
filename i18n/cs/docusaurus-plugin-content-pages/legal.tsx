import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Právní upozornění"
      lastUpdated="Poslední aktualizace: 1. února 2025"
      description="Právní upozornění k discordovému botovi RaidProtect (RP), vydavateli webu raidprotect.bot. Obecné informace a právní rámec používání.">
      <section>
        <p>
          Web <strong>RaidProtect</strong> dostupný na adresách „raidprotect.bot“ a
          „docs.raidprotect.bot“ (dále jen „Web“) a aplikaci RaidProtect dostupnou na Discordu pod
          identifikátorem „466578580449525760“ (dále jen „Aplikace“) vydává společnost{' '}
          <strong>SAS French Community Agency</strong>. Informace zveřejněné na Webu mají pouze
          orientační a obecný charakter a nemají žádný nárok na úplnost. Přestože jsme při tvorbě
          Webu a jeho pravidelné aktualizaci vynaložili veškerou péči a pečlivost, mohly se do
          uvedených informací vloudit chyby. Uživatelé Webu proto provedou všechna potřebná ověření
          a nesou výhradní odpovědnost za to, jak s dostupnými informacemi naloží.
        </p>
        <p>Odpovědná osoba za vydání: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Společnost</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Zkratka: FCA</strong>
          <br />
          <strong>Základní kapitál 10 000 €</strong>
          <br />
          <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
            16 Esplanade du Champ de Mars, 35000 Rennes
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
          DPH:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Obchodní značka: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Hosting</h2>
        <p>
          Poskytovatelem hostingu Webu je společnost Hetzner (Hetzner Online GmbH) se sídlem na
          adrese Industriestr. 25 - 91710 Gunzenhausen - Germany, e-mail: info@hetzner.com, tel.:
          +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
