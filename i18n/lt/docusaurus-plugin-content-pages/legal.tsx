import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Teisinė informacija"
      lastUpdated="Paskutinį kartą atnaujinta: 2025 m. vasario 1 d."
      description="Teisinė informacija apie Discord botą RaidProtect (RP), svetainės raidprotect.bot leidėją. Bendra informacija ir teisinė naudojimo sistema.">
      <section>
        <p>
          Svetainę <strong>RaidProtect</strong>, pasiekiamą adresais „raidprotect.bot“ ir
          „docs.raidprotect.bot“ (toliau – „Svetainė“), ir programėlę RaidProtect, pasiekiamą
          per Discord kodu „466578580449525760“ (toliau – „Programėlė“), leidžia{' '}
          <strong>SAS French Community Agency</strong>. Svetainėje pateikiama informacija yra
          orientacinė ir bendro pobūdžio, ji jokiu būdu nepretenduoja į išsamumą. Nepaisant
          visos kruopštumo ir rūpesčio kuriant Svetainę ir ją reguliariai atnaujinant, pateiktoje
          informacijoje gali pasitaikyti klaidų. Todėl Svetainės naudotojai patys atlieka visus
          reikalingus patikrinimus ir yra vieninteliai atsakingi už tai, kaip naudoja prieinamą
          informaciją.
        </p>
        <p>Už leidinį atsakingas asmuo: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Bendrovė</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Santrumpa: FCA</strong>
          <br />
          <strong>Įstatinis kapitalas: 10 000 €</strong>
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
          PVM kodas:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Prekių ženklas: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Talpinimas</h2>
        <p>
          Svetainės talpintojas yra bendrovė Hetzner (Hetzner Online GmbH), kurios buveinė yra
          adresu Industriestr. 25 - 91710 Gunzenhausen - Germany, el. paštas: info@hetzner.com,
          tel.: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
