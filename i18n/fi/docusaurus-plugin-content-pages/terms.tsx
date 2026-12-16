import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Käyttöehdot"
      lastUpdated="Viimeksi päivitetty: 1. helmikuuta 2025"
      description="Tutustu käyttöehtoihimme ja selvitä, miten ne koskevat immateriaalioikeuksia, hyperlinkkejä, henkilötietojen käsittelyä sekä vastuutamme RaidProtect-sivustosta ja -botista.">
      <section>
        <p>
          Lisäämällä RaidProtectin Discord-palvelimellesi vahvistat lukeneesi käyttöehdot ja hyväksyväsi ne. Jos et hyväksy jotakin näistä ehdoista,
          sinun on lopetettava palveluidemme käyttö.
        </p>
      </section>
      <section>
        <h2>1. Immateriaalioikeudet</h2>
        <p>
          Tämä verkkosivusto, sen yleinen rakenne, RaidProtect-tavaramerkki sekä sen sisältämät tekstit, kuvat, animaatiot, logot ja kaikki muut osat
          ovat SAS French Community Agencyn tai sen kumppanien yksinomaista omaisuutta, ja niitä suojaavat immateriaalioikeuksia koskevat Ranskan ja
          kansainväliset lait. Näiden osien, ohjelmistot mukaan lukien, kopioiminen, esittäminen, käyttö tai muokkaaminen kokonaan tai osittain missä
          tahansa muodossa ilman SAS French Community Agencyn etukäteen antamaa kirjallista lupaa on ehdottomasti kielletty ja muodostaisi
          loukkauksen.
        </p>
        <p>
          Samat määräykset koskevat Sovelluksen toimintoja ja lähdekoodia, joita suojaavat myös immateriaalioikeudet. Sovelluksen toimintojen luvaton
          kopiointi, muokkaaminen tai käyttö on kiellettyä, ja siitä voi seurata oikeudellisia toimenpiteitä.
        </p>
      </section>
      <section>
        <h2>2. Hyperlinkit</h2>
        <p>
          Jokaiseen Sivustolle johtavaan linkkiin on saatava <strong>SAS French Community Agencyn</strong>{' '}etukäteen antama kirjallinen lupa.
          <strong>SAS French Community Agency</strong> pidättää joka tapauksessa oikeuden perua tämän luvan milloin tahansa, jos sille näyttää siltä,
          että Sivustolle luotu linkki voi vahingoittaa Sivuston etuja.
        </p>
        <p>
          Lisäksi täsmennetään, että sivustot, joilla on hyperlinkki tähän Sivustoon (Sivustolle johtavat tai siltä alkavat hyperlinkit), eivät ole
          <strong>SAS French Community Agencyn</strong>, <strong>RaidProtectin</strong> eikä sen sidosyritysten valvonnassa, ja ne torjuvat kaiken
          vastuun näiden sivustojen sisällöstä.
        </p>
      </section>
      <section>
        <h2>3. Palvelun käyttö</h2>
        <p>
          Palveluidemme, Sovellus mukaan lukien, käyttö on vapaata henkilökohtaiseen tai kaupalliseen tarkoitukseen. Pidätämme oikeuden kieltää
          palveluidemme käytön, jos käyttö on mielestämme sopimatonta tai voi vahingoittaa muita Käyttäjiä.
        </p>
      </section>
      <section>
        <h2>4. Vastuu</h2>
        <h3>4.1. Verkkosivusto</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> ja sen sidosyritykset eivät vastaa mistään suorista tai
          välillisistä vahingoista, jotka johtuvat verkkosivuston tai sen sisältämien tietojen käytöstä.{' '}<strong>SAS French Community
          Agency</strong> ei takaa Sivustolla esitettyjen tietojen oikeellisuutta tai kattavuutta ja pidättää oikeuden muuttaa tai poistaa ne milloin
          tahansa ilman ennakkoilmoitusta.
        </p>
        <h3>4.2. Sovellus</h3>
        <p>
          <strong>RaidProtect</strong>-sovellus tarjotaan sellaisenaan ilman minkäänlaista nimenomaista tai oletettua takuuta. <strong>SAS French
          Community Agency</strong> ei vastaa Sovelluksen virheellisen tai väärinkäyttävän käytön seurauksista eikä tilapäisestä tai pysyvästä
          toimintahäiriöstä mahdollisesti aiheutuvista vahingoista.
        </p>
        <p>
          <strong>RaidProtectia</strong> käyttävien Discord-palvelinten ylläpitäjät vastaavat yksin tekemistään asetuksista ja päätöksistä, jotka he
          tekevät Sovelluksen automaattisten toimintojen (esimerkiksi porttikieltojen tai viestien poistojen) perusteella. Jos Discordin käyttöehtoja
          tai voimassa olevia lakeja rikotaan, kyseisen palvelimen ylläpitäjät kantavat siitä täyden vastuun.
        </p>
      </section>
      <section>
        <h2>5. Käyttöehtojen muuttaminen</h2>
        <p>
          Näitä käyttöehtoja voidaan muuttaa milloin tahansa, jotta ne vastaavat palveluiden tai sovellettavan sääntelyn muutoksia. Kaikki muutokset
          julkaistaan verkkosivustolla ja tarvittaessa ilmoitetaan Sovelluksen kautta. Jatkamalla palveluiden käyttöä käyttöehtojen päivittämisen
          jälkeen käyttäjät hyväksyvät tehdyt muutokset.
        </p>
      </section>
      <section>
        <h2>6. Sovellettava laki ja toimivaltainen tuomioistuin</h2>
        <p>
          Näihin käyttöehtoihin sovelletaan Ranskan lakia. Riitatilanteessa ja sovintoratkaisun yrittämisen jälkeen toimivalta on Pariisin alueen
          toimivaltaisilla tuomioistuimilla, jollei laista muuta johdu.
        </p>
      </section>
    </LegalLayout>
  );
}
