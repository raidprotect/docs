import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Generelle vilkår for brug"
      lastUpdated="Senest opdateret: 1. februar 2025"
      description="Læs vores vilkår for brug for at forstå rettighederne til intellektuel ejendomsret, hyperlinks, håndtering af personoplysninger og vores ansvar på webstedet og for botten RaidProtect.">
      <section>
        <p>
          Når du tilføjer RaidProtect til din Discord-server, anerkender du at have læst og
          accepteret vilkårene for brug. Hvis du ikke accepterer et af disse vilkår, skal du
          holde op med at bruge vores tjenester.
        </p>
      </section>
      <section>
        <h2>1. Intellektuel ejendomsret</h2>
        <p>
          Dette websted, dets generelle struktur, varemærket RaidProtect samt tekster, billeder,
          animationer, logoer og alle andre elementer, der indgår i det, tilhører udelukkende SAS
          French Community Agency eller dets partnere og er beskyttet af fransk og international
          lovgivning om intellektuel ejendomsret. Enhver gengivelse, fremvisning, brug eller
          tilpasning, uanset form, af alle eller dele af disse elementer, herunder software, uden
          forudgående skriftlig tilladelse fra SAS French Community Agency er strengt forbudt og
          udgør en krænkelse af ophavsretten (contrefaçon).
        </p>
        <p>
          De samme bestemmelser gælder for Applikationens funktioner og kildekode, som også er
          beskyttet af intellektuelle ejendomsrettigheder. Ethvert forsøg på uautoriseret
          gengivelse, ændring eller brug af Applikationens funktioner er forbudt og kan føre til
          retsforfølgelse.
        </p>
      </section>
      <section>
        <h2>2. Hyperlinks</h2>
        <p>
          Ethvert link til Webstedet kræver forudgående skriftlig tilladelse fra{' '}
          <strong>SAS French Community Agency</strong>. <strong>SAS French Community Agency</strong>{' '}
          forbeholder sig under alle omstændigheder retten til at trække denne tilladelse tilbage
          når som helst, hvis det skønnes, at det oprettede link til Webstedet kan skade
          Webstedets interesser.
        </p>
        <p>
          Det præciseres desuden, at websteder med et hyperlink til dette websted (hyperlinks, der
          peger på Webstedet eller oprettes fra det) ikke er under kontrol af{' '}
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> og dets
          associerede selskaber, som afviser ethvert ansvar for deres indhold.
        </p>
      </section>
      <section>
        <h2>3. Brug af tjenesten</h2>
        <p>
          Vores tjenester, herunder Applikationen, kan frit bruges til personlige eller
          kommercielle formål. Vi forbeholder os retten til at forbyde brugen af vores tjenester,
          hvis vi vurderer, at brugen er upassende eller kan skade andre brugere.
        </p>
      </section>
      <section>
        <h2>4. Ansvar</h2>
        <h3>4.1. Websted</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> og dets
          associerede selskaber kan ikke holdes ansvarlige for direkte eller indirekte skader som
          følge af brugen af webstedet eller de oplysninger, det indeholder.{' '}
          <strong>SAS French Community Agency</strong> garanterer ikke, at oplysningerne på
          Webstedet er nøjagtige eller fuldstændige, og forbeholder sig retten til at ændre eller
          fjerne dem når som helst og uden varsel.
        </p>
        <h3>4.2. Applikation</h3>
        <p>
          Applikationen <strong>RaidProtect</strong> leveres i den foreliggende stand uden nogen
          form for garanti, hverken udtrykkelig eller stiltiende.{' '}
          <strong>SAS French Community Agency</strong> kan ikke holdes ansvarlig for følgerne af en
          forkert eller misbrugende brug af Applikationen eller for eventuelle skader som følge af
          en midlertidig eller permanent funktionsfejl.
        </p>
        <p>
          Administratorer af Discord-servere, der bruger <strong>RaidProtect</strong>, er alene
          ansvarlige for de konfigurationer, de foretager, og de beslutninger, der træffes som
          følge af Applikationens automatiserede handlinger (f.eks. udelukkelser eller sletning af
          beskeder). Hvis Discords vilkår for brug eller gældende lovgivning overtrædes, bærer
          administratorerne af den pågældende server det fulde ansvar.
        </p>
      </section>
      <section>
        <h2>5. Ændring af vilkårene</h2>
        <p>
          Disse generelle vilkår for brug kan ændres når som helst for at afspejle ændringer i
          tjenesterne eller i den gældende lovgivning. Enhver ændring offentliggøres på webstedet
          og meddeles om nødvendigt via Applikationen. Ved fortsat at bruge tjenesterne efter
          opdateringen af vilkårene accepterer brugerne de foretagne ændringer.
        </p>
      </section>
      <section>
        <h2>6. Gældende lov og værneting</h2>
        <p>
          Disse vilkår er underlagt fransk ret. I tilfælde af en tvist, og efter et forsøg på at
          løse den i mindelighed, har domstolene i Paris' retskreds kompetence, medmindre andet
          følger af loven.
        </p>
      </section>
    </LegalLayout>
  );
}
