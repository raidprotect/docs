import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Politika korištenja kolačića"
      lastUpdated="Zadnje ažuriranje: 1. veljače 2025."
      description="Saznajte kako RaidProtect štiti vašu privatnost tako što ne koristi kolačiće, radi sigurnog i privatnog pregledavanja. Pročitajte našu politiku.">
      <section>
        <p>
          U RaidProtectu se obvezujemo štititi privatnost i podatke naših korisnika. U okviru te
          obveze obavještavamo vas o našoj politici korištenja kolačića na našoj web-stranici.
        </p>
      </section>
      <section>
        <h2>1. Korištenje kolačića</h2>
        <p>
          Želimo biti transparentni u pogledu tehnologija koje koristimo. U tu vas svrhu
          obavještavamo da naša web-stranica <strong>ne koristi kolačiće</strong>. Kolačići su
          male tekstualne datoteke koje web-stranice mogu koristiti kako bi korisničko iskustvo
          učinile učinkovitijim. Međutim, kako bismo u najvećoj mogućoj mjeri očuvali privatnost
          naših korisnika, odlučili smo ih ne koristiti na našoj platformi.
        </p>
      </section>
      <section>
        <h2>2. Što to znači za vas?</h2>
        <p>
          Nekorištenje kolačića znači da našu web-stranicu možete pregledavati bez da se ikakvi
          podaci o vašem posjetu bilježe ili analiziraju. Cilj je tog pristupa osigurati privatno i
          sigurno pregledavanje za sve naše korisnike.
        </p>
      </section>
      <section>
        <h2>3. Kako štitimo vašu privatnost?</h2>
        <p>
          Uz politiku nekorištenja kolačića poduzimamo i druge mjere za zaštitu vaše privatnosti i
          vaših osobnih podataka. Strogo se pridržavamo važećih zakona i propisa o zaštiti podataka
          te primjenjujemo najsuvremenije prakse informacijske sigurnosti kako bismo spriječili
          svaki neovlašteni pristup, izmjenu, otkrivanje ili uništenje vaših osobnih podataka.
        </p>
      </section>
      <section>
        <h2>4. Izmjene politike korištenja kolačića</h2>
        <p>
          Zadržavamo pravo izmijeniti ovu politiku korištenja kolačića u bilo kojem trenutku.
          Svaka izmjena stupa na snagu odmah nakon objave na našoj web-stranici. Potičemo vas da
          redovito pregledavate ovu stranicu kako biste bili informirani o našoj politici u pogledu
          kolačića.
        </p>
      </section>
      <section>
        <h2>5. Kontakt</h2>
        <p>
          Ako imate pitanja ili nedoumica u vezi s našom politikom korištenja kolačića ili načinom
          na koji štitimo vaše osobne podatke, slobodno nas kontaktirajte na{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
