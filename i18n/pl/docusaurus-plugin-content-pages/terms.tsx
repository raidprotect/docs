import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Ogólne warunki korzystania"
      lastUpdated="Ostatnia aktualizacja: 1 lutego 2025"
      description="Zapoznaj się z naszymi warunkami korzystania, aby poznać prawa własności intelektualnej, zasady dotyczące hiperłączy, zarządzanie danymi osobowymi oraz naszą odpowiedzialność w związku ze stroną i botem RaidProtect.">
      <section>
        <p>
          Dodając RaidProtect na swój serwer Discord, potwierdzasz, że zapoznałeś się z Warunkami
          korzystania i je akceptujesz. Jeśli nie akceptujesz któregokolwiek z tych warunków,
          musisz zaprzestać korzystania z naszych usług.
        </p>
      </section>
      <section>
        <h2>1. Własność intelektualna</h2>
        <p>
          Niniejsza strona internetowa, jej ogólna struktura, znak towarowy RaidProtect, a także
          teksty, obrazy, animacje, logotypy i wszelkie inne elementy, z których się składa,
          stanowią wyłączną własność SAS French Community Agency lub jej partnerów i są chronione
          francuskimi i międzynarodowymi przepisami o własności intelektualnej. Wszelkie
          powielanie, publiczne odtwarzanie, wykorzystywanie lub adaptowanie tych elementów
          w całości lub w części, w jakiejkolwiek formie, w tym oprogramowania, bez uprzedniej
          pisemnej zgody SAS French Community Agency jest surowo zabronione i stanowiłoby
          naruszenie praw autorskich.
        </p>
        <p>
          Te same postanowienia dotyczą funkcji i kodu źródłowego Aplikacji, które również są
          chronione prawami własności intelektualnej. Wszelkie próby powielania, modyfikowania lub
          nieuprawnionego wykorzystywania funkcji Aplikacji są zabronione i mogą skutkować
          postępowaniem sądowym.
        </p>
      </section>
      <section>
        <h2>2. Hiperłącza</h2>
        <p>
          Każde łącze do Strony wymaga uprzedniej pisemnej zgody{' '}
          <strong>SAS French Community Agency</strong>. W każdym przypadku{' '}
          <strong>SAS French Community Agency</strong> zastrzega sobie prawo do cofnięcia tej
          zgody w dowolnym momencie, jeśli uzna, że utworzone łącze do Strony może naruszać jej
          interesy.
        </p>
        <p>
          Należy ponadto zaznaczyć, że strony zawierające hiperłącze do niniejszej Strony (łącza
          prowadzące do Strony lub tworzone z niej) nie podlegają kontroli{' '}
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> i jej spółek
          powiązanych, które nie ponoszą żadnej odpowiedzialności za ich treść.
        </p>
      </section>
      <section>
        <h2>3. Korzystanie z usługi</h2>
        <p>
          Z naszych usług, w tym z Aplikacji, można korzystać swobodnie, zarówno w celach
          osobistych, jak i komercyjnych. Zastrzegamy sobie prawo do zakazania korzystania
          z naszych usług w przypadku użycia, które uznamy za niewłaściwe lub mogące zaszkodzić
          innym Użytkownikom.
        </p>
      </section>
      <section>
        <h2>4. Odpowiedzialność</h2>
        <h3>4.1. Strona internetowa</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> i jej spółki
          powiązane nie ponoszą odpowiedzialności za żadne szkody bezpośrednie ani pośrednie
          wynikające z korzystania ze Strony internetowej lub zawartych na niej informacji.{' '}
          <strong>SAS French Community Agency</strong> nie gwarantuje dokładności ani kompletności
          informacji prezentowanych na Stronie i zastrzega sobie prawo do ich zmiany lub usunięcia
          w dowolnym momencie, bez uprzedzenia.
        </p>
        <h3>4.2. Aplikacja</h3>
        <p>
          Aplikacja <strong>RaidProtect</strong> jest udostępniana w stanie, w jakim jest, bez
          jakiejkolwiek gwarancji, wyraźnej lub dorozumianej.{' '}
          <strong>SAS French Community Agency</strong> nie ponosi odpowiedzialności za skutki
          nieprawidłowego lub nadmiernego korzystania z Aplikacji ani za ewentualne szkody
          wynikające z jej czasowej lub trwałej awarii.
        </p>
        <p>
          Administratorzy serwerów Discord korzystających z <strong>RaidProtect</strong> ponoszą
          wyłączną odpowiedzialność za wprowadzone konfiguracje i decyzje podjęte w następstwie
          zautomatyzowanych działań Aplikacji (na przykład banów lub usuwania wiadomości). W razie
          naruszenia warunków korzystania z Discorda lub obowiązujących przepisów pełną
          odpowiedzialność za to ponoszą administratorzy danego serwera.
        </p>
      </section>
      <section>
        <h2>5. Zmiana OWK</h2>
        <p>
          Niniejsze Ogólne Warunki Korzystania mogą być zmieniane w dowolnym momencie, aby
          odzwierciedlać zmiany w usługach lub w obowiązujących przepisach. Każda zmiana zostanie
          opublikowana na stronie internetowej i, w razie potrzeby, zakomunikowana za pośrednictwem
          Aplikacji. Kontynuując korzystanie z usług po aktualizacji OWK, użytkownicy akceptują
          wprowadzone zmiany.
        </p>
      </section>
      <section>
        <h2>6. Prawo właściwe i jurysdykcja</h2>
        <p>
          Niniejsze OWK podlegają prawu francuskiemu. W razie sporu, po próbie polubownego
          rozwiązania, właściwość przysługuje sądom właściwym dla okręgu Paryża, chyba że
          przepisy prawa stanowią inaczej.
        </p>
      </section>
    </LegalLayout>
  );
}
