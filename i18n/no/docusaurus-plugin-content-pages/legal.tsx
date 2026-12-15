import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Juridisk informasjon"
      lastUpdated="Sist oppdatert: 1. februar 2025"
      description="Finn juridisk informasjon om Discord-boten RaidProtect (RP), utgiveren av nettstedet raidprotect.bot. Generell informasjon og juridisk rammeverk for bruken.">
      <section>
        <p>
          Nettstedet <strong>RaidProtect</strong>, tilgjengelig på adressene «raidprotect.bot» og
          «docs.raidprotect.bot» (heretter «Nettstedet»), og applikasjonen RaidProtect, tilgjengelig
          fra Discord som «466578580449525760» (heretter «Applikasjonen»), utgis av{' '}
          <strong>SAS French Community Agency</strong>. Opplysningene på Nettstedet er veiledende og
          generelle og gjør ikke krav på å være uttømmende. Til tross for all omhu og nøyaktighet i
          utformingen av Nettstedet og den jevnlige oppdateringen av det, kan det ha sneket seg inn
          feil i opplysningene. Brukerne av Nettstedet foretar derfor alle nødvendige kontroller og
          er alene ansvarlige for bruken av opplysningene de får tilgang til.
        </p>
        <p>Ansvarlig utgiver: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Selskap</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Forkortelse: FCA</strong>
          <br />
          <strong>Aksjekapital: 10 000 €</strong>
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
          MVA-nummer:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Varemerke: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Hosting</h2>
        <p>
          Nettstedet driftes av Hetzner (Hetzner Online GmbH), med hovedkontor på Industriestr. 25 -
          91710 Gunzenhausen - Tyskland, e-post: info@hetzner.com, telefon: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
