import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="Informasi hukum"
      lastUpdated="Terakhir diperbarui: 1 Februari 2025"
      description="Temukan informasi hukum bot Discord RaidProtect (RP), penerbit situs raidprotect.bot. Informasi umum dan kerangka hukum penggunaan.">
      <section>
        <p>
          Situs <strong>RaidProtect</strong> yang dapat diakses di alamat "raidprotect.bot" dan
          "docs.raidprotect.bot" (selanjutnya disebut "Situs") dan aplikasi RaidProtect yang dapat
          diakses dari Discord "466578580449525760" (selanjutnya disebut "Aplikasi") diterbitkan
          oleh <strong>SAS French Community Agency</strong>. Informasi yang disampaikan di Situs
          bersifat indikatif dan umum, dan sama sekali tidak mengklaim kelengkapan. Meskipun telah
          dilakukan segala upaya dengan cermat dan teliti dalam pembuatan Situs dan pembaruannya
          secara berkala, kesalahan mungkin saja terdapat pada informasi yang disajikan. Karena
          itu, pengguna Situs wajib melakukan semua pemeriksaan yang diperlukan dan bertanggung
          jawab sepenuhnya atas penggunaan informasi yang mereka akses.
        </p>
        <p>Penanggung jawab publikasi: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>Perusahaan</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>Singkatan: FCA</strong>
          <br />
          <strong>Dengan modal dasar 10.000 €</strong>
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
          PPN (TVA):{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation"
            target="_blank"
            rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          Merek dagang: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>Hosting</h2>
        <p>
          Penyedia hosting Situs adalah perusahaan Hetzner (Hetzner Online GmbH), yang kantor
          pusatnya berlokasi di Industriestr. 25 - 91710 Gunzenhausen - Germany, dengan email:
          info@hetzner.com dan telepon: +49 (0)9831 505-0.
        </p>
      </section>
    </LegalLayout>
  );
}
