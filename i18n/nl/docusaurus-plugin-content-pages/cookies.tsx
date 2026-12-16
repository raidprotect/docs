import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Cookiebeleid"
      lastUpdated="Laatst bijgewerkt: 1 februari 2025"
      description="Lees hoe RaidProtect je privacy beschermt door geen cookies te gebruiken, voor veilig en privé surfen. Bekijk ons beleid.">
      <section>
        <p>
          Bij RaidProtect zetten we ons in voor de bescherming van de privacy en de gegevens van
          onze gebruikers. In het kader van deze inzet informeren we je over ons beleid inzake het
          gebruik van cookies op onze website.
        </p>
      </section>
      <section>
        <h2>1. Gebruik van cookies</h2>
        <p>
          We willen transparant zijn over de technologieën die we gebruiken. Daarom laten we je
          weten dat onze website <strong>geen cookies gebruikt</strong>. Cookies zijn kleine
          tekstbestanden die websites kunnen gebruiken om de gebruikerservaring efficiënter te
          maken. Om de privacy van onze gebruikers zo goed mogelijk te waarborgen, hebben we er
          echter voor gekozen ze niet op ons platform te gebruiken.
        </p>
      </section>
      <section>
        <h2>2. Wat betekent dit voor jou?</h2>
        <p>
          Doordat we geen cookies gebruiken, kun je onze website bezoeken zonder dat er informatie
          over je bezoek wordt opgeslagen of geanalyseerd. Hiermee willen we alle gebruikers een
          privé en veilige surfervaring bieden.
        </p>
      </section>
      <section>
        <h2>3. Hoe beschermen we je privacy?</h2>
        <p>
          Naast ons beleid om geen cookies te gebruiken nemen we andere maatregelen om je privacy
          en je persoonsgegevens te beschermen. We houden ons strikt aan de geldende wet- en
          regelgeving inzake gegevensbescherming en passen de modernste
          informatiebeveiligingspraktijken toe om ongeoorloofde toegang tot, wijziging,
          openbaarmaking of vernietiging van je persoonsgegevens te voorkomen.
        </p>
      </section>
      <section>
        <h2>4. Wijzigingen in het cookiebeleid</h2>
        <p>
          We behouden ons het recht voor om dit cookiebeleid op elk moment te wijzigen. Elke
          wijziging gaat direct in na publicatie op onze website. We raden je aan deze pagina
          regelmatig te raadplegen om op de hoogte te blijven van ons cookiebeleid.
        </p>
      </section>
      <section>
        <h2>5. Contact</h2>
        <p>
          Als je vragen of zorgen hebt over ons cookiebeleid of over de manier waarop we je
          persoonsgegevens beschermen, neem dan gerust contact met ons op via{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
