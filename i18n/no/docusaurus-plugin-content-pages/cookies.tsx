import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Retningslinjer for bruk av informasjonskapsler"
      lastUpdated="Sist oppdatert: 1. februar 2025"
      description="Se hvordan RaidProtect beskytter personvernet ditt ved å la være å bruke informasjonskapsler, for trygg og privat surfing. Les retningslinjene våre.">
      <section>
        <p>
          Hos RaidProtect er vi opptatt av å beskytte brukernes personvern og data. Som en del av
          denne forpliktelsen informerer vi deg om retningslinjene våre for bruk av
          informasjonskapsler (cookies) på nettstedet vårt.
        </p>
      </section>
      <section>
        <h2>1. Bruk av informasjonskapsler</h2>
        <p>
          Vi vil være åpne om teknologiene vi bruker. Derfor informerer vi deg om at nettstedet vårt{' '}
          <strong>ikke bruker informasjonskapsler</strong>. Informasjonskapsler er små tekstfiler
          som nettsteder kan bruke for å gjøre brukeropplevelsen mer effektiv. For å ta best mulig
          vare på brukernes personvern har vi imidlertid valgt å ikke bruke dem på plattformen
          vår.
        </p>
      </section>
      <section>
        <h2>2. Hva betyr dette for deg?</h2>
        <p>
          At vi ikke bruker informasjonskapsler, betyr at du kan surfe på nettstedet vårt uten at
          noen opplysninger om besøket ditt blir registrert eller analysert. Målet er å gi alle
          brukerne våre en privat og trygg surfeopplevelse.
        </p>
      </section>
      <section>
        <h2>3. Hvordan beskytter vi personvernet ditt?</h2>
        <p>
          I tillegg til at vi ikke bruker informasjonskapsler, tar vi andre tiltak for å beskytte
          personvernet og personopplysningene dine. Vi følger strengt gjeldende lover og forskrifter
          om personvern og bruker moderne informasjonssikkerhetspraksis for å forhindre uautorisert
          tilgang til, endring, utlevering eller sletting av personopplysningene dine.
        </p>
      </section>
      <section>
        <h2>4. Endringer i retningslinjene for bruk av informasjonskapsler</h2>
        <p>
          Vi forbeholder oss retten til å endre disse retningslinjene for bruk av
          informasjonskapsler når som helst. Enhver endring trer i kraft umiddelbart etter at den
          er publisert på nettstedet vårt. Vi oppfordrer deg til å lese denne siden jevnlig for å
          holde deg oppdatert på retningslinjene våre for informasjonskapsler.
        </p>
      </section>
      <section>
        <h2>5. Kontakt</h2>
        <p>
          Hvis du har spørsmål eller bekymringer om retningslinjene våre for bruk av
          informasjonskapsler eller om hvordan vi beskytter personopplysningene dine, er du
          velkommen til å kontakte oss på{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
