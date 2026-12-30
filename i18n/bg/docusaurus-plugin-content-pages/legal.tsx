import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Правна информация"
      lastUpdated="Последна актуализация: 1 февруари 2025 г."
      description="Правна информация за Discord бота RaidProtect (RP), издател на сайта raidprotect.bot. Обща информация и правна рамка на използването.">
      <section>
        <p>
          Сайтът <strong>RaidProtect</strong>, достъпен на адресите „raidprotect.bot“ и
          „docs.raidprotect.bot“ (наричан по-долу „Сайтът“), и приложението RaidProtect, достъпно
          от Discord под „466578580449525760“ (наричано по-долу „Приложението“), се издават от{' '}
          <strong>SAS French Community Agency</strong>. Информацията на Сайта е с ориентировъчен и
          общ характер и не претендира за изчерпателност. Въпреки цялата грижа и прецизност при
          създаването на Сайта и редовното му актуализиране, в представената информация може да са
          се прокраднали грешки. Затова потребителите на Сайта извършват всички необходими
          проверки и носят изцяло отговорност за начина, по който използват достъпната информация.
        </p>
        <p>Отговорник за публикациите: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Дружество</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Съкращение: FCA</strong>
          <br />
          <strong>Със записан капитал 10 000 €</strong>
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
          ДДС номер:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Търговска марка: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Хостинг</h2>
        <p>
          Хостинг доставчик на Сайта е дружеството Hetzner (Hetzner Online GmbH), със седалище на
          адрес Industriestr. 25 - 91710 Gunzenhausen - Germany, имейл: info@hetzner.com и
          телефон: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
