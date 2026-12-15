import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Politica de utilizare a cookie-urilor"
      lastUpdated="Ultima actualizare: 1 februarie 2025"
      description="Află cum îți protejează RaidProtect viața privată prin faptul că nu folosește cookie-uri, pentru o navigare sigură și privată. Consultă politica noastră.">
      <section>
        <p>
          La RaidProtect ne angajăm să protejăm viața privată și datele utilizatorilor noștri. În
          cadrul acestui angajament, te informăm despre politica noastră privind utilizarea
          cookie-urilor pe site-ul nostru web.
        </p>
      </section>
      <section>
        <h2>1. Utilizarea cookie-urilor</h2>
        <p>
          Ținem să fim transparenți cu privire la tehnologiile pe care le folosim. Din acest motiv,
          te informăm că site-ul nostru web <strong>nu folosește cookie-uri</strong>. Cookie-urile
          sunt fișiere text mici pe care site-urile web le pot folosi pentru a face experiența
          utilizatorului mai eficientă. Totuși, pentru a păstra pe cât posibil confidențialitatea
          utilizatorilor noștri, am ales să nu le folosim pe platforma noastră.
        </p>
      </section>
      <section>
        <h2>2. Ce înseamnă acest lucru pentru tine?</h2>
        <p>
          Faptul că nu folosim cookie-uri înseamnă că poți naviga pe site-ul nostru web fără ca
          vreo informație despre vizita ta să fie înregistrată sau analizată. Această abordare
          urmărește să asigure o experiență de navigare privată și sigură pentru toți utilizatorii
          noștri.
        </p>
      </section>
      <section>
        <h2>3. Cum îți protejăm viața privată?</h2>
        <p>
          Pe lângă politica noastră de a nu folosi cookie-uri, luăm și alte măsuri pentru a-ți
          proteja viața privată și datele cu caracter personal. Respectăm cu strictețe legile și
          reglementările în vigoare privind protecția datelor și aplicăm practici de securitate a
          informațiilor de ultimă generație pentru a preveni orice acces neautorizat, orice
          modificare, divulgare sau distrugere a informațiilor tale personale.
        </p>
      </section>
      <section>
        <h2>4. Modificarea politicii de utilizare a cookie-urilor</h2>
        <p>
          Ne rezervăm dreptul de a modifica această politică de utilizare a cookie-urilor în orice
          moment. Orice modificare intră în vigoare imediat după publicarea ei pe site-ul nostru
          web. Te încurajăm să consulți periodic această pagină pentru a rămâne la curent cu
          politica noastră privind cookie-urile.
        </p>
      </section>
      <section>
        <h2>5. Contact</h2>
        <p>
          Dacă ai întrebări sau nelămuriri cu privire la politica noastră de utilizare a
          cookie-urilor sau la modul în care îți protejăm datele cu caracter personal, nu ezita să
          ne contactezi la{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
