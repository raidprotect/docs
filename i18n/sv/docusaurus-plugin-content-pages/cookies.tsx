import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Policy för användning av cookies"
      lastUpdated="Senast uppdaterad: 1 februari 2025"
      description="Läs hur RaidProtect skyddar din integritet genom att inte använda cookies, för en säker och privat surfupplevelse. Läs vår policy.">
      <section>
        <p>
          På RaidProtect är vi måna om att skydda våra användares integritet och uppgifter. Som en
          del av det åtagandet informerar vi dig om vår policy för användning av cookies på vår
          webbplats.
        </p>
      </section>
      <section>
        <h2>1. Användning av cookies</h2>
        <p>
          Vi vill vara öppna med vilken teknik vi använder. Därför informerar vi dig om att vår
          webbplats <strong>inte använder cookies</strong>. Cookies är små textfiler som webbplatser
          kan använda för att göra användarupplevelsen mer effektiv. För att skydda våra användares
          sekretess så långt det går har vi dock valt att inte använda dem på vår plattform.
        </p>
      </section>
      <section>
        <h2>2. Vad betyder det för dig?</h2>
        <p>
          Att vi inte använder cookies innebär att du kan surfa på vår webbplats utan att någon
          information om ditt besök sparas eller analyseras. Syftet är att ge alla våra användare en
          privat och säker surfupplevelse.
        </p>
      </section>
      <section>
        <h2>3. Hur skyddar vi din integritet?</h2>
        <p>
          Utöver vår policy att inte använda cookies vidtar vi andra åtgärder för att skydda din
          integritet och dina personuppgifter. Vi följer strikt gällande lagar och regler om
          dataskydd och tillämpar ledande metoder för informationssäkerhet för att förhindra obehörig
          åtkomst till, ändring, röjande eller förstörelse av dina personuppgifter.
        </p>
      </section>
      <section>
        <h2>4. Ändringar i policyn för användning av cookies</h2>
        <p>
          Vi förbehåller oss rätten att när som helst ändra denna policy för användning av cookies.
          Ändringar träder i kraft omedelbart när de har publicerats på vår webbplats. Vi
          rekommenderar att du tittar på den här sidan regelbundet för att hålla dig uppdaterad om
          vår cookiepolicy.
        </p>
      </section>
      <section>
        <h2>5. Kontakt</h2>
        <p>
          Om du har frågor eller funderingar om vår policy för användning av cookies eller om hur vi
          skyddar dina personuppgifter är du välkommen att kontakta oss på{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
