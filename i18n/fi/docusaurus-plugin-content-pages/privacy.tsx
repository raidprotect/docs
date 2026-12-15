import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Privacy(): ReactNode {
  return (
    <LegalLayout
      title="Tietosuojakäytäntö"
      lastUpdated="Viimeksi päivitetty: 18. lokakuuta 2026"
      description="Lue, miten RaidProtect suojaa henkilötietojasi ja varmistaa yksityisyytesi turvallisuuden palveluidemme käytön aikana. Yksityiskohtainen tietosuojakäytäntö.">
      <section>
        <p>
          Tässä tietosuojakäytännössä kuvataan, miten henkilötietoja kerätään, käytetään ja suojataan Discord-sovelluksen <strong>RaidProtect</strong>
          ja siihen liittyvän verkkosivuston tarjoamissa palveluissa.
        </p>
        <p>
          Käyttämällä näitä palveluita hyväksyt tässä tietosuojakäytännössä kuvatut käytännöt.{' '}<strong>SAS French Community Agency</strong>,
          <strong>RaidProtect</strong>, sitoutuu kunnioittamaan ja suojaamaan yksityisyyttäsi voimassa olevan lainsäädännön mukaisesti, erityisesti
          yleisen tietosuoja-asetuksen (GDPR) ja Ranskan{' '}<strong>tietojenkäsittelyä ja vapauksia koskevan lain (loi informatique et
          libertés)</strong> mukaisesti.
        </p>
      </section>
      <section>
        <h2>1. Kerättävät tiedot</h2>
        <p>
          Tarjottujen palveluiden toiminnan varmistamiseksi Discord-sovellus{' '}<strong>RaidProtect</strong> ja verkkosivusto keräävät ja
          käsittelevät seuraavia tietoluokkia:
        </p>
        <h3>1.1. Discord-sovelluksen keräämät tiedot</h3>
        <ul>
          <li>
            <strong>Discord-palvelinten asetukset</strong>: tiedot niiden palvelinten asetuksista, joilla käytetään <strong>RaidProtectia</strong>
            (esim. roolit, oikeudet, määritetyt kanavat).
          </li>
          <li>
            <strong>Tekstiviestit</strong>: käyttäjän lähettämä viesti voidaan kerätä väliaikaisesti moderointipalveluiden yhteydessä.
          </li>
          <li>
            <strong>Discord-tapahtumat</strong>: Discordin välittämät tapahtumat, kuten uusien jäsenten liittyminen tai poistuminen, roolien muutokset
            tai viestien poistot.
          </li>
        </ul>
        <h3>1.2. Verkkosivuston keräämät tiedot</h3>
        <ul>
          <li>
            <strong>Tunnistetiedot</strong>: käyttäjien rekisteröitymisen tai verkkopalveluiden käytön yhteydessä antamat tiedot (esim.
            sähköpostiosoite, Discord-tunnukset).
          </li>
          <li>
            <strong>Selaustiedot</strong>: tiedot vuorovaikutuksesta verkkosivuston kanssa, kuten IP-osoite, selaintyyppi tai evästeet.
          </li>
        </ul>
        <h3>1.3. Verkkosovelluksen keräämät tiedot</h3>
        <ul>
          <li>
            <strong>Laitetiedot</strong>: tiedot verkkopalveluihin pääsyyn käytetystä laitteesta (esim. käyttöjärjestelmä, selain).
          </li>
          <li>
            <strong>Käyttäjätiedot</strong>: tiedot käyttäjästä, kuten kieliasetukset, käytetty Discord-tili ja vuorovaikutus verkkosovelluksen
            kanssa.
          </li>
        </ul>
      </section>
      <section>
        <h2>2. Käsittelyn tarkoitukset</h2>
        <p>Kerättyjä tietoja käytetään yksinomaan seuraaviin tarkoituksiin:</p>
        <ol>
          <li>
            Tarjottujen palveluiden moitteettoman toiminnan varmistaminen (esimerkiksi Discord- palvelinten moderointi, yhteisöön liittyvien
            tapahtumien analysointi).
          </li>
          <li>Parhaan mahdollisen ja yksilöidyn käyttökokemuksen takaaminen.</li>
          <li>Discord-palvelinten suojaaminen ylläpitäjien määrittämien sääntöjen avulla.</li>
          <li>Palveluiden ylläpito ja parantaminen käyttöä analysoimalla.</li>
          <li>Käyttäjien suojaaminen sekä väärinkäytösten, spämmin ja haitallisen toiminnan estäminen.</li>
        </ol>
        <p>Tietoja ei käytetä kaupallisiin tai mainontatarkoituksiin.</p>
      </section>
      <section>
        <h2>3. Tietojen säilytys</h2>
        <p>
          Kerättyjä henkilötietoja säilytetään vain niin kauan kuin edellä määriteltyjen tarkoitusten toteuttaminen edellyttää. Tämän ajan kuluttua ne
          poistetaan tai anonymisoidaan.
        </p>
        <ul>
          <li>
            <strong>Tekstiviestit</strong>: säilytetään väliaikaisesti käsittelyä varten ja poistetaan sen jälkeen lopullisesti.
          </li>
          <li>
            <strong>Palvelinten asetustiedot</strong>: säilytetään niin kauan kuin palvelin käyttää{' '}<strong>RaidProtectin</strong> palveluita.
          </li>
          <li>
            <strong>Selaustiedot</strong>: säilytetään sovellettavien lakisääteisten säännösten mukaisesti.
          </li>
          <li>
            <strong>Laite- ja käyttäjätiedot</strong>: säilytetään 365 päivää viimeisestä vuorovaikutuksesta verkkosovelluksen kanssa tai siihen asti,
            kunnes käyttäjä peruuttaa suostumuksensa.
          </li>
        </ul>
      </section>
      <section>
        <h2>4. Tietojen jakaminen</h2>
        <p>
          Kerättyjä tietoja <strong>ei koskaan jaeta kolmansille osapuolille</strong>, paitsi seuraavissa tapauksissa:
        </p>
        <ol>
          <li>
            <strong>Tekniset kumppanit</strong>: palveluiden tarjoamiseen tarvittavat kumppanit (esimerkiksi verkkoisännöinti- tai
            pilvipalveluntarjoajat).
          </li>
          <li>
            <strong>Lakisääteiset velvoitteet</strong>: jos laki, oikeusviranomainen tai sääntelyviranomainen edellyttää tietojen luovuttamista.
          </li>
        </ol>
      </section>
      <section>
        <h2>5. Tietoturva</h2>
        <p>
          <strong>RaidProtect</strong> toteuttaa kaikki tarvittavat tekniset ja organisatoriset toimenpiteet suojatakseen henkilötietoja luvattomalta
          pääsyltä, häviämiseltä, tuhoutumiselta ja muuttamiselta. Tärkeimpiä toimenpiteitä ovat:
        </p>
        <ul>
          <li>Arkaluonteisten tietojen salaus.</li>
          <li>Tietojen tiukka pääsynhallinta (todennus ja lokitus).</li>
          <li>Turvallisilla palvelimilla isännöity infrastruktuuri.</li>
        </ul>
      </section>
      <section>
        <h2>6. Käyttäjien oikeudet</h2>
        <p>
          GDPR:n mukaisesti käyttäjillä on seuraavat oikeudet henkilötietoihinsa:
        </p>
        <ul>
          <li>
            <strong>Oikeus tutustua tietoihin</strong>: saada jäljennös käsiteltävistä henkilötiedoista.
          </li>
          <li>
            <strong>Oikeus tietojen oikaisemiseen</strong>: korjata virheelliset tai puutteelliset tiedot.
          </li>
          <li>
            <strong>Oikeus tietojen poistamiseen</strong>: pyytää tietojen poistamista tietyin edellytyksin.
          </li>
          <li>
            <strong>Oikeus käsittelyn rajoittamiseen</strong>: rajoittaa tietojensa käsittelyä.
          </li>
          <li>
            <strong>Vastustamisoikeus</strong>: kieltää tietojensa käsittely perustellusta syystä.
          </li>
          <li>
            <strong>Oikeus siirtää tiedot järjestelmästä toiseen</strong>: saada henkilötiedot jäsennellyssä muodossa.
          </li>
        </ul>
        <p>
          Käyttääkseen näitä oikeuksia tai esittääkseen kysymyksiä tietojen käsittelystä käyttäjät
          voivat ottaa yhteyttä tietosuojavastaavaan (DPO) osoitteessa{' '}
          <a href="mailto:dpo@raidprotect.bot">
            <strong>dpo@raidprotect.bot</strong>
          </a>
          .
        </p>
      </section>
      <section>
        <h2>7. Tietosuojakäytännön muuttaminen</h2>
        <p>
          Tätä tietosuojakäytäntöä voidaan päivittää milloin tahansa, jotta se vastaa palveluiden tai sovellettavan sääntelyn muutoksia. Kaikki
          muutokset julkaistaan verkkosivustolla ja tarvittaessa ilmoitetaan Sovelluksen kautta. Jatkamalla palveluiden käyttöä käytännön
          päivittämisen jälkeen käyttäjät hyväksyvät tehdyt muutokset.
        </p>
      </section>
      <section>
        <h2>8. Yhteystiedot</h2>
        <p>
          Jos sinulla on kysyttävää tai huolenaiheita tietosuojakäytännöstämme tai siitä, miten
          suojaamme henkilötietojasi, ota rohkeasti yhteyttä osoitteeseen{' '}
          <a href="mailto:dpo@raidprotect.bot">
            <strong>dpo@raidprotect.bot</strong>
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
