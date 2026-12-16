import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Politik for brug af cookies"
      lastUpdated="Senest opdateret: 1. februar 2025"
      description="Se, hvordan RaidProtect beskytter dit privatliv ved ikke at bruge cookies, så du kan surfe sikkert og privat. Læs vores politik.">
      <section>
        <p>
          Hos RaidProtect er vi forpligtet til at beskytte vores brugeres privatliv og data. Som
          en del af dette tilsagn informerer vi dig om vores politik for brug af cookies på vores
          websted.
        </p>
      </section>
      <section>
        <h2>1. Brug af cookies</h2>
        <p>
          Vi vil gerne være åbne om de teknologier, vi bruger. Derfor oplyser vi, at vores websted{' '}
          <strong>ikke bruger cookies</strong>. Cookies er små tekstfiler, som websteder kan bruge
          til at gøre brugeroplevelsen mere effektiv. For at beskytte vores brugeres fortrolighed
          så meget som muligt har vi dog valgt ikke at bruge dem på vores platform.
        </p>
      </section>
      <section>
        <h2>2. Hvad betyder det for dig?</h2>
        <p>
          Når vi ikke bruger cookies, kan du besøge vores websted uden, at der registreres eller
          analyseres nogen oplysninger om dit besøg. Formålet er at sikre en privat og sikker
          browseroplevelse for alle vores brugere.
        </p>
      </section>
      <section>
        <h2>3. Hvordan beskytter vi dit privatliv?</h2>
        <p>
          Ud over vores politik om ikke at bruge cookies træffer vi andre foranstaltninger for at
          beskytte dit privatliv og dine personoplysninger. Vi overholder nøje den gældende
          lovgivning om databeskyttelse og anvender førsteklasses informationssikkerhedspraksis
          for at forhindre uautoriseret adgang til, ændring, videregivelse eller ødelæggelse af
          dine personoplysninger.
        </p>
      </section>
      <section>
        <h2>4. Ændringer af politikken for brug af cookies</h2>
        <p>
          Vi forbeholder os retten til at ændre denne politik for brug af cookies når som helst.
          Enhver ændring træder i kraft umiddelbart efter offentliggørelsen på vores websted. Vi
          opfordrer dig til at besøge denne side jævnligt, så du holder dig opdateret om vores
          cookiepolitik.
        </p>
      </section>
      <section>
        <h2>5. Kontakt</h2>
        <p>
          Hvis du har spørgsmål eller bekymringer om vores politik for brug af cookies, eller om
          hvordan vi beskytter dine personoplysninger, er du velkommen til at kontakte os på{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
