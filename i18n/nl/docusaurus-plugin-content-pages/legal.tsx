import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Juridische vermeldingen"
      lastUpdated="Laatst bijgewerkt: 1 februari 2025"
      description="Hier vind je de juridische vermeldingen van de Discord-bot RaidProtect (RP), uitgever van de site raidprotect.bot. Algemene informatie en wettelijk kader van het gebruik.">
      <section>
        <p>
          De site <strong>RaidProtect</strong>, bereikbaar op de adressen “raidprotect.bot” en
          “docs.raidprotect.bot” (hierna “Site” genoemd), en de applicatie RaidProtect, bereikbaar
          via Discord onder “466578580449525760” (hierna “Applicatie” genoemd), worden uitgegeven
          door <strong>SAS French Community Agency</strong>. De informatie op de Site wordt louter
          ter indicatie en in algemene zin verstrekt en maakt op geen enkele wijze aanspraak op
          volledigheid. Ondanks alle zorg en nauwgezetheid bij het maken van de Site en het
          regelmatig bijwerken ervan kunnen er fouten in de gepresenteerde informatie zijn
          geslopen. Gebruikers van de Site voeren daarom alle nuttige controles uit en zijn zelf
          als enige verantwoordelijk voor het gebruik dat zij van de beschikbare informatie maken.
        </p>
        <p>Verantwoordelijke voor de publicatie: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Bedrijf</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Afkorting: FCA</strong>
          <br />
          <strong>Met een maatschappelijk kapitaal van € 10.000</strong>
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
          btw-nummer:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Handelsmerk: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Hosting</h2>
        <p>
          De hostingpartij van de Site is het bedrijf Hetzner (Hetzner Online GmbH), met
          statutaire zetel aan de Industriestr. 25 - 91710 Gunzenhausen - Duitsland, e-mail:
          info@hetzner.com en tel.: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
