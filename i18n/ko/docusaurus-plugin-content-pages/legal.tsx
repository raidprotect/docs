import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="법적 고지"
      lastUpdated="최종 업데이트: 2025년 2월 1일"
      description="Discord 봇 RaidProtect(RP)와 raidprotect.bot 사이트 운영자의 법적 고지입니다. 일반 정보와 이용에 관한 법적 근거를 확인하세요.">
      <section>
        <p>
          “raidprotect.bot” 및 “docs.raidprotect.bot” 주소로 접속할 수 있는{' '}
          <strong>RaidProtect</strong> 사이트(이하 “사이트”)와, Discord에서 “466578580449525760”으로
          접근할 수 있는 RaidProtect 애플리케이션(이하 “애플리케이션”)은{' '}
          <strong>SAS French Community Agency</strong>가 운영하고 발행합니다. 사이트에 게재된
          정보는 일반적인 참고용으로 제공되는 것이며, 어떠한 경우에도 완전성을 주장하지 않습니다.
          사이트를 제작하고 정기적으로 갱신하는 데 모든 주의와 정성을 기울이고 있으나, 게재된
          정보에 오류가 포함되어 있을 수 있습니다. 따라서 사이트 이용자는 필요한 모든 확인을 직접
          수행해야 하며, 접근한 정보를 이용한 데 대한 책임은 전적으로 이용자에게 있습니다.
        </p>
        <p>발행 책임자: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>회사 정보</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>약칭: FCA</strong>
          <br />
          <strong>자본금: 10,000유로</strong>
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
          부가가치세 번호:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          상표: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>호스팅</h2>
        <p>
          사이트의 호스팅 업체는 Hetzner(Hetzner Online GmbH)입니다. 본사 소재지는 Industriestr. 25
          - 91710 Gunzenhausen - Germany이며, 이메일은 info@hetzner.com, 전화번호는 +49 (0)9831
          505-0입니다.
        </p>
      </section>
    </LegalLayout>
  );
}
