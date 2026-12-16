import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Polityka plików cookie"
      lastUpdated="Ostatnia aktualizacja: 1 lutego 2025"
      description="Dowiedz się, jak RaidProtect chroni Twoją prywatność, nie używając plików cookie, dzięki czemu przeglądanie jest bezpieczne i prywatne. Zapoznaj się z naszą polityką.">
      <section>
        <p>
          W RaidProtect zobowiązujemy się chronić prywatność i dane naszych użytkowników. W ramach
          tego zobowiązania informujemy Cię o naszej polityce dotyczącej używania plików cookie na
          naszej stronie internetowej.
        </p>
      </section>
      <section>
        <h2>1. Używanie plików cookie</h2>
        <p>
          Zależy nam na przejrzystości w kwestii technologii, z których korzystamy. Dlatego
          informujemy, że nasza strona internetowa <strong>nie używa plików cookie</strong>. Pliki
          cookie to małe pliki tekstowe, które strony internetowe mogą wykorzystywać, aby
          zwiększyć wygodę korzystania z nich. Chcąc jednak jak najlepiej chronić poufność naszych
          użytkowników, postanowiliśmy nie stosować ich na naszej platformie.
        </p>
      </section>
      <section>
        <h2>2. Co to dla Ciebie oznacza?</h2>
        <p>
          Brak plików cookie oznacza, że możesz przeglądać naszą stronę internetową bez
          zapisywania i analizowania jakichkolwiek informacji o Twojej wizycie. Dzięki temu
          wszyscy nasi użytkownicy mogą przeglądać stronę prywatnie i bezpiecznie.
        </p>
      </section>
      <section>
        <h2>3. Jak chronimy Twoją prywatność?</h2>
        <p>
          Oprócz tego, że nie używamy plików cookie, podejmujemy inne środki, aby chronić Twoją
          prywatność i Twoje dane osobowe. Ściśle przestrzegamy obowiązujących przepisów
          o ochronie danych i stosujemy najnowocześniejsze praktyki w zakresie bezpieczeństwa
          informacji, aby zapobiegać nieuprawnionemu dostępowi do Twoich danych osobowych, ich
          zmianie, ujawnieniu lub zniszczeniu.
        </p>
      </section>
      <section>
        <h2>4. Zmiany w polityce plików cookie</h2>
        <p>
          Zastrzegamy sobie prawo do zmiany niniejszej polityki plików cookie w dowolnym momencie.
          Każda zmiana wchodzi w życie natychmiast po opublikowaniu jej na naszej stronie
          internetowej. Zachęcamy do regularnego zaglądania na tę stronę, aby być na bieżąco
          z naszą polityką dotyczącą plików cookie.
        </p>
      </section>
      <section>
        <h2>5. Kontakt</h2>
        <p>
          Jeśli masz pytania lub wątpliwości dotyczące naszej polityki plików cookie albo sposobu,
          w jaki chronimy Twoje dane osobowe, napisz do nas pod adresem{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
