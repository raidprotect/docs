import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Termeni și condiții generale de utilizare"
      lastUpdated="Ultima actualizare: 1 februarie 2025"
      description="Consultă termenii noștri de utilizare pentru a înțelege drepturile de proprietate intelectuală, linkurile hipertext, gestionarea datelor cu caracter personal și răspunderea noastră privind site-ul și botul RaidProtect.">
      <section>
        <p>
          Prin adăugarea RaidProtect pe serverul tău Discord, recunoști că ai citit și ai acceptat
          Termenii de utilizare. Dacă nu accepți unul dintre acești termeni, trebuie să încetezi
          să folosești serviciile noastre.
        </p>
      </section>
      <section>
        <h2>1. Proprietate intelectuală</h2>
        <p>
          Prezentul site web, structura sa generală, marca comercială RaidProtect, precum și
          textele, imaginile, animațiile, logourile și orice alt element care îl compune sunt
          proprietatea exclusivă a SAS French Community Agency sau a partenerilor săi și sunt
          protejate de legile franceze și internaționale privind proprietatea intelectuală. Orice
          reproducere, reprezentare, utilizare sau adaptare, sub orice formă, a tuturor sau a unei
          părți din aceste elemente, inclusiv a software-ului, fără autorizarea scrisă prealabilă a
          SAS French Community Agency, este strict interzisă și ar constitui o contrafacere.
        </p>
        <p>
          Aceleași dispoziții se aplică funcționalităților și codului sursă al Aplicației, care
          sunt de asemenea protejate de drepturile de proprietate intelectuală. Orice încercare de
          reproducere, modificare sau utilizare neautorizată a funcționalităților Aplicației este
          interzisă și poate atrage urmăriri judiciare.
        </p>
      </section>
      <section>
        <h2>2. Linkuri hipertext</h2>
        <p>
          Orice link către Site trebuie să facă obiectul unei autorizări scrise și prealabile din
          partea <strong>SAS French Community Agency</strong>. În orice caz,{' '}
          <strong>SAS French Community Agency</strong> își rezervă dreptul de a retrage această
          autorizare în orice moment, dacă i se pare că linkul stabilit către Site este de natură
          să aducă atingere intereselor acestuia.
        </p>
        <p>
          De asemenea, se precizează că site-urile care prezintă un link hipertext către prezentul
          Site (linkuri hipertext care vizează Site-ul sau sunt stabilite pornind de la el) nu se
          află sub controlul <strong>SAS French Community Agency</strong>,{' '}
          <strong>RaidProtect</strong> și al societăților sale afiliate, care resping orice
          răspundere pentru conținutul lor.
        </p>
      </section>
      <section>
        <h2>3. Utilizarea serviciului</h2>
        <p>
          Serviciile noastre, inclusiv Aplicația, pot fi folosite liber, în scop personal sau
          comercial. Ne rezervăm dreptul de a interzice utilizarea serviciilor noastre în cazul
          unei utilizări pe care o considerăm necorespunzătoare sau care poate dăuna celorlalți
          Utilizatori.
        </p>
      </section>
      <section>
        <h2>4. Răspundere</h2>
        <h3>4.1. Site-ul web</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> și societățile
          sale afiliate nu pot fi trase la răspundere pentru niciun prejudiciu direct sau indirect
          rezultat din utilizarea Site-ului web sau a informațiilor pe care le conține.{' '}
          <strong>SAS French Community Agency</strong> nu garantează exactitatea sau caracterul
          exhaustiv al informațiilor prezentate pe Site și își rezervă dreptul de a le modifica sau
          de a le șterge în orice moment, fără preaviz.
        </p>
        <h3>4.2. Aplicația</h3>
        <p>
          Aplicația <strong>RaidProtect</strong> este furnizată în starea în care se află, fără
          garanție de niciun fel, expresă sau implicită.{' '}
          <strong>SAS French Community Agency</strong> nu poate fi trasă la răspundere pentru
          consecințele unei utilizări incorecte sau abuzive a Aplicației, nici pentru eventualele
          prejudicii rezultate dintr-o defecțiune temporară sau permanentă.
        </p>
        <p>
          Administratorii serverelor Discord care folosesc <strong>RaidProtect</strong> sunt
          singurii responsabili pentru configurările efectuate și pentru deciziile luate în urma
          acțiunilor automatizate ale Aplicației (de exemplu, interzicerea accesului sau ștergerea
          mesajelor). În caz de încălcare a condițiilor de utilizare ale Discord sau a legilor în
          vigoare, administratorii serverului în cauză poartă întreaga răspundere.
        </p>
      </section>
      <section>
        <h2>5. Modificarea Termenilor</h2>
        <p>
          Prezenții Termeni și condiții generale de utilizare pot fi modificați în orice moment
          pentru a reflecta schimbări ale serviciilor sau ale reglementărilor aplicabile. Orice
          modificare va fi publicată pe site-ul web și, dacă este necesar, comunicată prin
          Aplicație. Dacă continuă să folosească serviciile după actualizarea Termenilor,
          utilizatorii acceptă modificările aduse.
        </p>
      </section>
      <section>
        <h2>6. Legea aplicabilă și jurisdicția</h2>
        <p>
          Prezenții Termeni sunt guvernați de dreptul francez. În caz de litigiu, și după o
          încercare de soluționare pe cale amiabilă, competența este atribuită instanțelor
          competente din circumscripția Parisului, cu excepția unei dispoziții legale contrare.
        </p>
      </section>
    </LegalLayout>
  );
}
