import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Alminnelige vilkår for bruk"
      lastUpdated="Sist oppdatert: 1. februar 2025"
      description="Les vilkårene for bruk for å forstå rettighetene til immaterielle eiendeler, hyperlenker, behandling av personopplysninger og vårt ansvar for nettstedet og boten RaidProtect.">
      <section>
        <p>
          Ved å legge til RaidProtect på Discord-serveren din bekrefter du at du har lest og
          godtatt vilkårene for bruk. Hvis du ikke godtar ett av disse vilkårene, må du slutte å
          bruke tjenestene våre.
        </p>
      </section>
      <section>
        <h2>1. Immaterielle rettigheter</h2>
        <p>
          Dette nettstedet, dets generelle struktur, varemerket RaidProtect samt tekstene, bildene,
          animasjonene, logoene og alle andre elementer det består av, er eksklusiv eiendom tilhørende
          SAS French Community Agency eller dets partnere og er beskyttet av franske og
          internasjonale lover om immaterielle rettigheter. All gjengivelse, fremføring, bruk eller
          tilpasning, i enhver form, av hele eller deler av disse elementene, inkludert programvare,
          uten forutgående skriftlig tillatelse fra SAS French Community Agency er strengt forbudt og
          vil utgjøre en krenkelse av opphavsretten (contrefaçon).
        </p>
        <p>
          De samme bestemmelsene gjelder for funksjonene og kildekoden til Applikasjonen, som
          også er beskyttet av immaterielle rettigheter. Ethvert forsøk på uautorisert gjengivelse,
          endring eller bruk av Applikasjonens funksjoner er forbudt og kan føre til rettslig
          forfølgelse.
        </p>
      </section>
      <section>
        <h2>2. Hyperlenker</h2>
        <p>
          Enhver lenke til Nettstedet krever forutgående skriftlig tillatelse fra{' '}
          <strong>SAS French Community Agency</strong>. Under alle omstendigheter forbeholder{' '}
          <strong>SAS French Community Agency</strong> seg retten til å trekke tilbake denne
          tillatelsen når som helst hvis det virker som om lenken til Nettstedet kan skade dets
          interesser.
        </p>
        <p>
          Det presiseres for øvrig at nettsteder som har en hyperlenke til dette Nettstedet
          (hyperlenker som peker til Nettstedet eller som er opprettet fra det) ikke er under
          kontroll av <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> og
          deres tilknyttede selskaper, som fraskriver seg ethvert ansvar for innholdet deres.
        </p>
      </section>
      <section>
        <h2>3. Bruk av tjenesten</h2>
        <p>
          Tjenestene våre, inkludert Applikasjonen, kan brukes fritt til personlige eller
          kommersielle formål. Vi forbeholder oss retten til å forby bruk av tjenestene våre ved
          bruk som vi anser som upassende eller som kan skade andre brukere.
        </p>
      </section>
      <section>
        <h2>4. Ansvar</h2>
        <h3>4.1. Nettstedet</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> og deres
          tilknyttede selskaper kan ikke holdes ansvarlige for direkte eller indirekte skade som
          følger av bruken av Nettstedet eller opplysningene det inneholder.{' '}
          <strong>SAS French Community Agency</strong> garanterer ikke at opplysningene på
          Nettstedet er nøyaktige eller fullstendige, og forbeholder seg retten til å endre eller
          fjerne dem når som helst, uten varsel.
        </p>
        <h3>4.2. Applikasjonen</h3>
        <p>
          Applikasjonen <strong>RaidProtect</strong> leveres «som den er», uten noen form for
          garanti, verken uttrykkelig eller underforstått. <strong>SAS French Community Agency</strong>{' '}
          kan ikke holdes ansvarlig for konsekvensene av feil eller misbruk av Applikasjonen, eller
          for eventuell skade som følger av midlertidig eller permanent funksjonsfeil.
        </p>
        <p>
          Administratorene av Discord-servere som bruker <strong>RaidProtect</strong> er alene
          ansvarlige for konfigurasjonene de har gjort og for avgjørelsene som tas som følge av
          Applikasjonens automatiserte handlinger (for eksempel utestengelser eller sletting av
          meldinger). Ved brudd på Discords vilkår for bruk eller på gjeldende lover bærer
          administratorene av den aktuelle serveren hele ansvaret.
        </p>
      </section>
      <section>
        <h2>5. Endring av vilkårene</h2>
        <p>
          Disse alminnelige vilkårene for bruk kan endres når som helst for å gjenspeile endringer
          i tjenestene eller i gjeldende regelverk. Enhver endring blir publisert på nettstedet og,
          om nødvendig, meddelt via Applikasjonen. Ved å fortsette å bruke tjenestene etter at
          vilkårene er oppdatert, godtar brukerne endringene som er gjort.
        </p>
      </section>
      <section>
        <h2>6. Gjeldende lov og verneting</h2>
        <p>
          Disse vilkårene er underlagt fransk rett. Ved tvist, og etter et forsøk på minnelig
          løsning, er de kompetente domstolene i Paris-distriktet verneting, med mindre annet følger
          av lov.
        </p>
      </section>
    </LegalLayout>
  );
}
