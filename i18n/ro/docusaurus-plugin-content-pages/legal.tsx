import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Mențiuni legale"
      lastUpdated="Ultima actualizare: 1 februarie 2025"
      description="Găsește mențiunile legale ale botului Discord RaidProtect (RP), editorul site-ului raidprotect.bot. Informații generale și cadrul legal de utilizare.">
      <section>
        <p>
          Site-ul <strong>RaidProtect</strong>, accesibil la adresele „raidprotect.bot” și
          „docs.raidprotect.bot” (denumit în continuare „Site”), și aplicația RaidProtect,
          accesibilă din Discord prin „466578580449525760” (denumită în continuare „Aplicația”),
          sunt editate de <strong>SAS French Community Agency</strong>. Informațiile comunicate pe
          Site sunt prezentate cu titlu orientativ și general și nu pretind în niciun fel să fie
          exhaustive. În ciuda tuturor grijii și rigorii depuse la realizarea Site-ului și la
          actualizarea lui regulată, în informațiile prezentate s-au putut strecura erori.
          Utilizatorii Site-ului vor efectua, așadar, toate verificările utile și sunt singurii
          responsabili pentru utilizarea pe care o dau informațiilor accesibile.
        </p>
        <p>Responsabil de publicare: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Societatea</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Sigla: FCA</strong>
          <br />
          <strong>Capital social: 10.000 €</strong>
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
          TVA:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Marcă comercială: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Găzduire</h2>
        <p>
          Furnizorul de găzduire al Site-ului este societatea Hetzner (Hetzner Online GmbH), al
          cărei sediu social se află la Industriestr. 25 - 91710 Gunzenhausen - Germany, e-mail:
          info@hetzner.com, tel.: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
