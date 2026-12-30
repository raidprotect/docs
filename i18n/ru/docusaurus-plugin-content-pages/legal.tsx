import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Правовая информация"
      lastUpdated="Последнее обновление: 1 февраля 2025 г."
      description="Правовая информация о Discord-боте RaidProtect (RP), издателе сайта raidprotect.bot. Общие сведения и правовые рамки использования.">
      <section>
        <p>
          Сайт <strong>RaidProtect</strong>, доступный по адресам «raidprotect.bot» и
          «docs.raidprotect.bot» (далее «Сайт»), и приложение RaidProtect, доступное в Discord
          под идентификатором «466578580449525760» (далее «Приложение»), издаются компанией{' '}
          <strong>SAS French Community Agency</strong>. Сведения, размещённые на Сайте, носят
          ознакомительный и общий характер и ни в коей мере не претендуют на полноту. Несмотря на
          всю заботу и тщательность, с которыми создавался и регулярно обновляется Сайт, в
          представленной информации могут встречаться ошибки. Поэтому пользователи Сайта сами
          проводят все необходимые проверки и несут единоличную ответственность за использование
          доступной им информации.
        </p>
        <p>Ответственный за публикацию: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Компания</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Сокращённое название: FCA</strong>
          <br />
          <strong>Уставный капитал: 10 000 €</strong>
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
          НДС (TVA):{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Торговая марка: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Хостинг</h2>
        <p>
          Хостинг-провайдер Сайта: компания Hetzner (Hetzner Online GmbH), головной офис которой
          находится по адресу Industriestr. 25 - 91710 Gunzenhausen - Germany, эл. почта:
          info@hetzner.com, тел.: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
