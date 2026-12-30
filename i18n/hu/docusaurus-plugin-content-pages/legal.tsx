import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Jogi nyilatkozat"
      lastUpdated="Utolsó frissítés: 2025. február 1."
      description="A RaidProtect (RP) Discord-bot és a raidprotect.bot oldal kiadójának jogi nyilatkozata. Általános információk és a használat jogi keretei.">
      <section>
        <p>
          A „raidprotect.bot” és a „docs.raidprotect.bot” címen elérhető <strong>RaidProtect</strong>{' '}
          weboldalt (a továbbiakban: „Oldal”) és a Discordról a „466578580449525760” azonosítóval
          elérhető RaidProtect alkalmazást (a továbbiakban: „Alkalmazás”) a{' '}
          <strong>SAS French Community Agency</strong> adja ki. Az Oldalon közölt információk
          tájékoztató és általános jellegűek, és nem tartanak igényt a teljességre. Az Oldal
          elkészítésekor és rendszeres frissítésekor minden gondosságot és szigort alkalmaztunk,
          mégis előfordulhat, hogy hibák csúsztak a közölt információk közé. Az Oldal
          felhasználói ezért maguk végzik el a szükséges ellenőrzéseket, és kizárólag ők felelnek az
          elérhető információk felhasználásáért.
        </p>
        <p>Kiadásért felelős: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Társaság</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Rövidítés: FCA</strong>
          <br />
          <strong>Jegyzett tőke: 10 000 €</strong>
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
          Közösségi adószám:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Védjegy: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Tárhelyszolgáltatás</h2>
        <p>
          Az Oldal tárhelyszolgáltatója a Hetzner (Hetzner Online GmbH), amelynek székhelye:
          Industriestr. 25 - 91710 Gunzenhausen - Germany, e-mail-címe: info@hetzner.com,
          telefonszáma: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
