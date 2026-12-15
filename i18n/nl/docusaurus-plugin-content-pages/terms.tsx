import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Algemene gebruiksvoorwaarden"
      lastUpdated="Laatst bijgewerkt: 1 februari 2025"
      description="Lees onze gebruiksvoorwaarden om te begrijpen hoe het zit met intellectuele eigendomsrechten, hyperlinks, het beheer van persoonsgegevens en onze aansprakelijkheid voor de site en de bot RaidProtect.">
      <section>
        <p>
          Door RaidProtect aan je Discord-server toe te voegen, erken je dat je de
          Gebruiksvoorwaarden hebt gelezen en aanvaard. Als je een van deze voorwaarden niet
          aanvaardt, moet je stoppen met het gebruik van onze diensten.
        </p>
      </section>
      <section>
        <h2>1. Intellectuele eigendom</h2>
        <p>
          Deze website, de algemene structuur ervan, het handelsmerk RaidProtect en de teksten,
          afbeeldingen, animaties, logo's en alle andere onderdelen ervan zijn het exclusieve
          eigendom van SAS French Community Agency of van haar partners en worden beschermd door de
          Franse en internationale wetgeving inzake intellectuele eigendom. Elke reproductie,
          weergave, gebruik of bewerking, in welke vorm dan ook, van het geheel of een deel van
          deze onderdelen, software inbegrepen, zonder voorafgaande schriftelijke toestemming van
          SAS French Community Agency is strikt verboden en vormt een inbreuk.
        </p>
        <p>
          Dezelfde bepalingen zijn van toepassing op de functies en de broncode van de
          Applicatie, die eveneens door intellectuele-eigendomsrechten worden beschermd. Elke
          poging tot reproductie, wijziging of niet-toegestaan gebruik van de functies van de
          Applicatie is verboden en kan juridische vervolging tot gevolg hebben.
        </p>
      </section>
      <section>
        <h2>2. Hyperlinks</h2>
        <p>
          Elke link naar de Site vereist de voorafgaande schriftelijke toestemming van{' '}
          <strong>SAS French Community Agency</strong>. In elk geval behoudt{' '}
          <strong>SAS French Community Agency</strong> zich het recht voor deze toestemming op elk
          moment in te trekken als de link naar de Site haar belangen lijkt te kunnen schaden.
        </p>
        <p>
          Daarnaast wordt gepreciseerd dat de sites met een hyperlink naar deze Site (hyperlinks
          naar de Site of vanaf de Site) niet onder het toezicht staan van{' '}
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> en haar
          gelieerde ondernemingen, die elke aansprakelijkheid voor de inhoud ervan afwijzen.
        </p>
      </section>
      <section>
        <h2>3. Gebruik van de dienst</h2>
        <p>
          Onze diensten, de Applicatie inbegrepen, mogen vrij worden gebruikt voor persoonlijke of
          commerciële doeleinden. We behouden ons het recht voor het gebruik van onze diensten te
          verbieden bij gebruik dat wij ongepast achten of dat andere Gebruikers kan schaden.
        </p>
      </section>
      <section>
        <h2>4. Aansprakelijkheid</h2>
        <h3>4.1. Website</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> en haar
          gelieerde ondernemingen kunnen niet aansprakelijk worden gesteld voor directe of
          indirecte schade die voortvloeit uit het gebruik van de website of de informatie die
          erop staat. <strong>SAS French Community Agency</strong> garandeert niet dat de
          informatie op de Site juist of volledig is en behoudt zich het recht voor deze op elk
          moment en zonder voorafgaande kennisgeving te wijzigen of te verwijderen.
        </p>
        <h3>4.2. Applicatie</h3>
        <p>
          De Applicatie <strong>RaidProtect</strong> wordt geleverd in de huidige staat, zonder
          enige uitdrukkelijke of stilzwijgende garantie. <strong>SAS French Community Agency</strong>{' '}
          kan niet aansprakelijk worden gesteld voor de gevolgen van onjuist of oneigenlijk gebruik
          van de Applicatie, noch voor eventuele schade als gevolg van een tijdelijke of blijvende
          storing.
        </p>
        <p>
          De beheerders van Discord-servers die <strong>RaidProtect</strong> gebruiken, zijn als
          enige verantwoordelijk voor de uitgevoerde configuraties en voor de beslissingen die
          volgen op de geautomatiseerde acties van de Applicatie (bijvoorbeeld bans of het
          verwijderen van berichten). Bij schending van de gebruiksvoorwaarden van Discord of van
          de geldende wetgeving dragen de beheerders van de betrokken server hiervoor de volledige
          verantwoordelijkheid.
        </p>
      </section>
      <section>
        <h2>5. Wijziging van de AGV</h2>
        <p>
          Deze Algemene Gebruiksvoorwaarden kunnen op elk moment worden gewijzigd om wijzigingen
          in de diensten of in de toepasselijke regelgeving weer te geven. Elke wijziging wordt op
          de website gepubliceerd en indien nodig via de Applicatie bekendgemaakt. Door de diensten
          te blijven gebruiken na de bijwerking van de AGV aanvaarden de gebruikers de aangebrachte
          wijzigingen.
        </p>
      </section>
      <section>
        <h2>6. Toepasselijk recht en bevoegde rechter</h2>
        <p>
          Op deze AGV is het Franse recht van toepassing. Bij een geschil, en na een poging tot
          minnelijke oplossing, zijn de bevoegde rechtbanken in het ressort Parijs bevoegd, tenzij
          de wet anders bepaalt.
        </p>
      </section>
    </LegalLayout>
  );
}
