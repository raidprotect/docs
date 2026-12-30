import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Evästekäytäntö"
      lastUpdated="Viimeksi päivitetty: 1. helmikuuta 2025"
      description="Lue, miten RaidProtect suojaa yksityisyyttäsi käyttämättä evästeitä, jotta selaaminen on turvallista ja yksityistä. Tutustu käytäntöömme.">
      <section>
        <p>
          RaidProtect sitoutuu suojaamaan käyttäjiensä yksityisyyttä ja tietoja. Tähän sitoumukseen kuuluen kerromme sinulle käytännöstämme, joka
          koskee evästeiden käyttöä verkkosivustollamme.
        </p>
      </section>
      <section>
        <h2>1. Evästeiden käyttö</h2>
        <p>
          Haluamme olla avoimia käyttämistämme teknologioista. Siksi kerromme, että verkkosivustomme{' '}<strong>ei käytä evästeitä</strong>.
          Evästeet ovat pieniä tekstitiedostoja, joita verkkosivustot voivat käyttää käyttökokemuksen tehostamiseen. Halusimme kuitenkin suojata
          käyttäjiemme yksityisyyttä mahdollisimman hyvin, joten päätimme olla käyttämättä niitä alustallamme.
        </p>
      </section>
      <section>
        <h2>2. Mitä tämä tarkoittaa sinulle?</h2>
        <p>
          Koska emme käytä evästeitä, voit selata verkkosivustoamme niin, ettei vierailustasi tallenneta tai analysoida mitään tietoa. Tavoitteena on
          tarjota kaikille käyttäjillemme yksityinen ja turvallinen selauskokemus.
        </p>
      </section>
      <section>
        <h2>3. Miten suojaamme yksityisyyttäsi?</h2>
        <p>
          Evästeiden käyttämättä jättämisen lisäksi toteutamme muita toimenpiteitä yksityisyytesi ja henkilötietojesi suojaamiseksi. Noudatamme
          tiukasti voimassa olevia tietosuojalakeja ja -säännöksiä ja sovellamme huippuluokan tietoturvakäytäntöjä, joilla estämme henkilötietojesi
          luvattoman käsittelyn, muuttamisen, paljastamisen ja tuhoamisen.
        </p>
      </section>
      <section>
        <h2>4. Evästekäytännön muutokset</h2>
        <p>
          Pidätämme oikeuden muuttaa tätä evästekäytäntöä milloin tahansa. Muutokset tulevat voimaan heti, kun ne on julkaistu verkkosivustollamme.
          Suosittelemme tarkistamaan tämän sivun säännöllisesti, jotta pysyt ajan tasalla evästekäytännöstämme.
        </p>
      </section>
      <section>
        <h2>5. Yhteystiedot</h2>
        <p>
          Jos sinulla on kysyttävää tai huolenaiheita evästekäytännöstämme tai siitä, miten suojaamme
          henkilötietojasi, ota rohkeasti yhteyttä osoitteeseen{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
