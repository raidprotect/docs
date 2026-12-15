import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="कानूनी सूचना"
      lastUpdated="अंतिम अपडेट: 1 फ़रवरी 2025"
      description="Discord बॉट RaidProtect (RP) और वेबसाइट raidprotect.bot के प्रकाशक की कानूनी सूचना। सामान्य जानकारी और इस्तेमाल का कानूनी ढाँचा यहाँ देखें।">
      <section>
        <p>
          «raidprotect.bot» और «docs.raidprotect.bot» पतों पर उपलब्ध <strong>RaidProtect</strong>{' '}
          वेबसाइट (आगे «साइट») और Discord पर «466578580449525760» से उपलब्ध RaidProtect एप्लिकेशन
          (आगे «एप्लिकेशन») का प्रकाशन <strong>SAS French Community Agency</strong> करती है। साइट पर दी
          गई जानकारी सांकेतिक और सामान्य है, और उसके संपूर्ण होने का कोई दावा नहीं किया जाता। साइट के
          निर्माण और उसे नियमित रूप से अपडेट करने में पूरी सावधानी और सख़्ती बरतने के बावजूद, प्रस्तुत
          जानकारी में गलतियाँ रह सकती हैं। इसलिए साइट के यूज़र सभी ज़रूरी जाँच खुद करेंगे और उपलब्ध
          जानकारी के अपने इस्तेमाल के लिए अकेले ज़िम्मेदार होंगे।
        </p>
        <p>प्रकाशन के ज़िम्मेदार: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>कंपनी</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>संक्षिप्त नाम: FCA</strong>
          <br />
          <strong>शेयर पूँजी: 10 000 €</strong>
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
          VAT:{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          व्यावसायिक ब्रांड: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>होस्टिंग</h2>
        <p>
          साइट की होस्टिंग कंपनी Hetzner (Hetzner Online GmbH) है, जिसका मुख्यालय Industriestr. 25 -
          91710 Gunzenhausen - Germany में है। ईमेल: info@hetzner.com, फ़ोन: +49 (0)9831 505-0।
        </p>
      </section>
    </LegalLayout>
  );
}
