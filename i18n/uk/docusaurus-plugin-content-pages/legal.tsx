import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Правова інформація"
      lastUpdated="Останнє оновлення: 1 лютого 2025 року"
      description="Правова інформація про Discord-бота RaidProtect (RP), видавця сайту raidprotect.bot. Загальні відомості та правові рамки використання.">
      <section>
        <p>
          Сайт <strong>RaidProtect</strong>, доступний за адресами «raidprotect.bot» і
          «docs.raidprotect.bot» (далі «Сайт»), та застосунок RaidProtect, доступний у Discord за
          ідентифікатором «466578580449525760» (далі «Застосунок»), видає{' '}
          <strong>SAS French Community Agency</strong>. Відомості, розміщені на Сайті, подано
          довідково й загалом, і вони жодним чином не претендують на вичерпність. Попри всю
          ретельність і сумлінність, з якими створено Сайт і регулярно оновлюється його вміст, у
          поданій інформації можуть траплятися помилки. Тому користувачі Сайту самостійно виконують
          усі необхідні перевірки та несуть одноосібну відповідальність за те, як вони використовують
          доступну інформацію.
        </p>
        <p>Відповідальний за публікацію: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Компанія</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Скорочена назва: FCA</strong>
          <br />
          <strong>Статутний капітал: 10 000 €</strong>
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
            983 856 253 00023
          </a>
          <br />
          ПДВ:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Торговельна марка: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Хостинг</h2>
        <p>
          Хостинг-провайдером Сайту є компанія Hetzner (Hetzner Online GmbH), юридична адреса якої:
          Industriestr. 25 - 91710 Gunzenhausen - Germany, ел. пошта: info@hetzner.com, тел.: +49
          (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
