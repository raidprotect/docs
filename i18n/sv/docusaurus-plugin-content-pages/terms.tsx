import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Allmänna användarvillkor"
      lastUpdated="Senast uppdaterad: 1 februari 2025"
      description="Läs våra användarvillkor för att förstå vad som gäller för immateriella rättigheter, hyperlänkar, hantering av personuppgifter och vårt ansvar för webbplatsen och boten RaidProtect.">
      <section>
        <p>
          Genom att lägga till RaidProtect på din Discord-server intygar du att du har läst och
          godtagit Användarvillkoren. Om du inte godtar något av dessa villkor måste du sluta
          använda våra tjänster.
        </p>
      </section>
      <section>
        <h2>1. Immateriella rättigheter</h2>
        <p>
          Denna webbplats, dess allmänna struktur, varumärket RaidProtect samt texter, bilder,
          animationer, logotyper och alla andra delar som ingår i den tillhör uteslutande SAS
          French Community Agency eller dess partner och skyddas av fransk och internationell
          lagstiftning om immateriella rättigheter. All reproduktion, framställning, användning
          eller bearbetning, i vilken form som helst, av hela eller delar av dessa delar,
          programvara inbegripen, utan föregående skriftligt tillstånd från SAS French Community
          Agency är strängt förbjuden och utgör intrång.
        </p>
        <p>
          Samma bestämmelser gäller för Applikationens funktioner och källkod, som också skyddas av
          immateriella rättigheter. Varje försök till otillåten reproduktion, ändring eller
          användning av Applikationens funktioner är förbjudet och kan leda till rättsliga åtgärder.
        </p>
      </section>
      <section>
        <h2>2. Hyperlänkar</h2>
        <p>
          All länkning till Webbplatsen kräver ett skriftligt och förhandsgivet tillstånd från{' '}
          <strong>SAS French Community Agency</strong>. <strong>SAS French Community Agency</strong>{' '}
          förbehåller sig under alla omständigheter rätten att när som helst återkalla detta
          tillstånd om den upprättade länken enligt bolaget kan skada Webbplatsens intressen.
        </p>
        <p>
          Det förtydligas dessutom att webbplatser som har en hyperlänk till denna Webbplats
          (hyperlänkar som pekar mot Webbplatsen eller som utgår från den) inte står under kontroll
          av <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> och deras
          närstående bolag, som avsäger sig allt ansvar för deras innehåll.
        </p>
      </section>
      <section>
        <h2>3. Användning av tjänsten</h2>
        <p>
          Våra tjänster, Applikationen inbegripen, är fria att använda för personligt eller
          kommersiellt bruk. Vi förbehåller oss rätten att förbjuda användningen av våra tjänster
          vid användning som vi bedömer vara olämplig eller som kan skada andra Användare.
        </p>
      </section>
      <section>
        <h2>4. Ansvar</h2>
        <h3>4.1. Webbplats</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> och deras
          närstående bolag kan inte hållas ansvariga för direkta eller indirekta skador som följer
          av användningen av Webbplatsen eller den information den innehåller.{' '}
          <strong>SAS French Community Agency</strong> garanterar inte att informationen på
          Webbplatsen är korrekt eller fullständig och förbehåller sig rätten att när som helst,
          utan förvarning, ändra eller ta bort den.
        </p>
        <h3>4.2. Applikation</h3>
        <p>
          Applikationen <strong>RaidProtect</strong> tillhandahålls i befintligt skick, utan någon
          form av garanti, vare sig uttrycklig eller underförstådd.{' '}
          <strong>SAS French Community Agency</strong> kan inte hållas ansvarigt för följderna av
          felaktig eller missbrukande användning av Applikationen, och inte heller för eventuella
          skador som beror på en tillfällig eller permanent funktionsstörning.
        </p>
        <p>
          Administratörerna av de Discord-servrar som använder <strong>RaidProtect</strong> är
          ensamt ansvariga för de inställningar de gör och för de beslut de fattar till följd av
          Applikationens automatiska åtgärder (till exempel bannlysningar eller borttagning av
          meddelanden). Vid brott mot Discords användarvillkor eller gällande lagar bär
          administratörerna för den berörda servern det fulla ansvaret.
        </p>
      </section>
      <section>
        <h2>5. Ändring av användarvillkoren</h2>
        <p>
          Dessa Allmänna användarvillkor kan ändras när som helst för att spegla förändringar i
          tjänsterna eller i tillämpliga regler. Alla ändringar publiceras på webbplatsen och
          meddelas vid behov via Applikationen. Genom att fortsätta använda tjänsterna efter att
          användarvillkoren har uppdaterats godtar användarna de ändringar som gjorts.
        </p>
      </section>
      <section>
        <h2>6. Tillämplig lag och domstol</h2>
        <p>
          Dessa användarvillkor regleras av fransk lag. Vid tvist, och efter ett försök till
          samförståndslösning, ska de behöriga domstolarna i Paris vara behöriga, om inte annat
          följer av tvingande lag.
        </p>
      </section>
    </LegalLayout>
  );
}
