import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Opći uvjeti korištenja"
      lastUpdated="Zadnje ažuriranje: 1. veljače 2025."
      description="Pročitajte naše uvjete korištenja kako biste razumjeli prava intelektualnog vlasništva, hiperveze, upravljanje osobnim podacima i našu odgovornost za web-stranicu i bota RaidProtect.">
      <section>
        <p>
          Dodavanjem RaidProtecta na svoj Discord poslužitelj potvrđujete da ste pročitali i
          prihvatili Uvjete korištenja. Ako ne prihvaćate neki od tih uvjeta, morate prestati
          koristiti naše usluge.
        </p>
      </section>
      <section>
        <h2>1. Intelektualno vlasništvo</h2>
        <p>
          Ova web-stranica, njezina opća struktura, robna marka RaidProtect te tekstovi, slike,
          animacije, logotipi i svi drugi elementi koji je čine isključivo su vlasništvo društva
          SAS French Community Agency ili njegovih partnera i zaštićeni su francuskim i
          međunarodnim propisima o intelektualnom vlasništvu. Svako reproduciranje, prikazivanje,
          korištenje ili prilagođavanje, u bilo kojem obliku, svih ili dijela tih elemenata,
          uključujući softver, bez prethodnog pisanog odobrenja društva SAS French Community
          Agency strogo je zabranjeno i predstavljalo bi povredu prava.
        </p>
        <p>
          Ista se pravila primjenjuju na funkcionalnosti i izvorni kod Aplikacije, koji su
          također zaštićeni pravima intelektualnog vlasništva. Svaki pokušaj reproduciranja,
          izmjene ili neovlaštenog korištenja funkcionalnosti Aplikacije zabranjen je i može
          dovesti do sudskog progona.
        </p>
      </section>
      <section>
        <h2>2. Hiperveze</h2>
        <p>
          Svaka veza prema Stranici mora imati prethodno pisano odobrenje društva{' '}
          <strong>SAS French Community Agency</strong>. U svakom slučaju,{' '}
          <strong>SAS French Community Agency</strong> zadržava pravo povući to odobrenje u bilo
          kojem trenutku ako ocijeni da bi uspostavljena veza prema Stranici mogla naštetiti
          njezinim interesima.
        </p>
        <p>
          Nadalje se pojašnjava da web-stranice koje su hipervezom povezane s ovom Stranicom
          (hiperveze koje vode na Stranicu ili su s nje uspostavljene) nisu pod nadzorom društva{' '}
          <strong>SAS French Community Agency</strong>, <strong>RaidProtecta</strong> i njegovih
          povezanih društava, koji ne preuzimaju nikakvu odgovornost za njihov sadržaj.
        </p>
      </section>
      <section>
        <h2>3. Korištenje usluge</h2>
        <p>
          Naše usluge, uključujući Aplikaciju, slobodne su za korištenje u osobne ili komercijalne
          svrhe. Zadržavamo pravo zabraniti korištenje naših usluga u slučaju uporabe koju
          smatramo neprimjerenom ili koja može našteti drugim Korisnicima.
        </p>
      </section>
      <section>
        <h2>4. Odgovornost</h2>
        <h3>4.1. Web-stranica</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> i njegova
          povezana društva ne mogu se smatrati odgovornima za bilo kakvu izravnu ili neizravnu
          štetu koja proizlazi iz korištenja web-stranice ili informacija koje ona sadrži.{' '}
          <strong>SAS French Community Agency</strong> ne jamči točnost ni potpunost informacija
          objavljenih na Stranici te zadržava pravo izmijeniti ih ili ukloniti u bilo kojem
          trenutku, bez prethodne obavijesti.
        </p>
        <h3>4.2. Aplikacija</h3>
        <p>
          Aplikacija <strong>RaidProtect</strong> pruža se u postojećem stanju, bez ikakvog jamstva,
          izričitog ili prešutnog. <strong>SAS French Community Agency</strong> ne može se smatrati
          odgovornom za posljedice nepravilnog ili zlonamjernog korištenja Aplikacije niti za
          eventualnu štetu nastalu zbog privremenog ili trajnog kvara.
        </p>
        <p>
          Administratori Discord poslužitelja koji koriste <strong>RaidProtect</strong> jedini su
          odgovorni za provedene konfiguracije i odluke donesene nakon automatiziranih radnji
          Aplikacije (na primjer, banovi ili brisanje poruka). U slučaju kršenja Discordovih
          uvjeta korištenja ili važećih zakona, administratori dotičnog poslužitelja snose punu
          odgovornost.
        </p>
      </section>
      <section>
        <h2>5. Izmjena OUK-a</h2>
        <p>
          Ovi Opći uvjeti korištenja mogu se izmijeniti u bilo kojem trenutku kako bi odražavali
          promjene u uslugama ili u važećim propisima. Svaka će se izmjena objaviti na
          web-stranici i, prema potrebi, priopćiti putem Aplikacije. Nastavkom korištenja usluga
          nakon ažuriranja OUK-a korisnici prihvaćaju provedene izmjene.
        </p>
      </section>
      <section>
        <h2>6. Mjerodavno pravo i nadležnost</h2>
        <p>
          Na ove OUK primjenjuje se francusko pravo. U slučaju spora, nakon pokušaja mirnog
          rješenja, nadležnost se dodjeljuje nadležnim sudovima na području Pariza, osim ako
          zakonom nije drukčije propisano.
        </p>
      </section>
    </LegalLayout>
  );
}
