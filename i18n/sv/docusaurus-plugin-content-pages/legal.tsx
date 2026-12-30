import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Juridisk information"
      lastUpdated="Senast uppdaterad: 1 februari 2025"
      description="Här hittar du den juridiska informationen om Discord-boten RaidProtect (RP), utgivare av webbplatsen raidprotect.bot. Allmän information och rättslig ram för användningen.">
      <section>
        <p>
          Webbplatsen <strong>RaidProtect</strong>, som nås på adresserna ”raidprotect.bot” och
          ”docs.raidprotect.bot” (nedan ”Webbplatsen”), och applikationen RaidProtect, som nås via
          Discord ”466578580449525760” (nedan ”Applikationen”), ges ut av{' '}
          <strong>SAS French Community Agency</strong>. Informationen på Webbplatsen lämnas som
          allmän vägledning och gör inte anspråk på att vara fullständig. Trots all omsorg och
          noggrannhet vid utformningen av Webbplatsen och dess regelbundna uppdatering kan fel ha
          smugit sig in i den information som presenteras. Webbplatsens användare ska därför göra
          alla nödvändiga kontroller och är ensamt ansvariga för hur de använder den information
          som är tillgänglig.
        </p>
        <p>Ansvarig utgivare: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Företag</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Förkortning: FCA</strong>
          <br />
          <strong>Aktiekapital: 10 000 €</strong>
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
          Momsregistreringsnummer:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Varumärke: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Webbhotell</h2>
        <p>
          Webbplatsen hostas av företaget Hetzner (Hetzner Online GmbH), vars säte ligger på
          Industriestr. 25 - 91710 Gunzenhausen - Germany, e-post: info@hetzner.com, telefon:
          +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
