---
title: Zgłoszenia
description: "System zgłoszeń RaidProtect pozwala Twojej społeczności zgłaszać podejrzane treści i członków, a Twoim moderatorom daje przejrzyste zarządzanie."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

System zgłoszeń RaidProtect pozwala Twojej społeczności w kilka kliknięć zgłosić moderatorom każdą podejrzaną wiadomość lub członka: prawym przyciskiem myszy, dedykowanym przyciskiem albo komendą `/report`. Można go skonfigurować tak, aby Twój zespół sprawniej rozpatrywał zgłoszenia.

## ❓ Jak działają zgłoszenia? {#working}
Członkowie mogą zgłosić treść na 4 podstawowe sposoby.

1. **Kliknięcie prawym przyciskiem myszy na wiadomość**
Członek może kliknąć prawym przyciskiem myszy wiadomość, która jego zdaniem łamie regulamin, wybrać **`Aplikacje`**, a potem kliknąć **`Zgłoś wiadomość`**. Otwiera się okno, w którym podaje powód zgłoszenia.

2. **Kliknięcie prawym przyciskiem myszy na profil**
Podobnie członek może kliknąć prawym przyciskiem myszy profil, który uważa za problematyczny, wybrać **`Aplikacje`**, a potem kliknąć **`Zgłoś użytkownika`**. Otwiera się wtedy okno, w którym określa, co zgłasza (zdjęcie profilowe, nazwę użytkownika, bio, aktywność na czacie głosowym, aktywność w wiadomościach prywatnych), oraz podaje powód. Okno proponuje też „**Wiadomości na serwerze**”: wątek zgłoszenia zawiera wtedy ostatnie wiadomości z kanału, **łącznie z usuniętymi** (oznaczonymi jako usunięte, zgłoszony członek pogrubiony), w oknie [wiadomości w pamięci](./logs.md#cache) (30 minut, 24 godziny w Premium).

3. **Przycisk na panelu informacyjnym**
Jeśli funkcja „Zgłoszenia” jest włączona na [panelu informacyjnym (`/display public`)](./display.mdx), bezpośrednio pod panelem jest dostępny przycisk „**Zgłoś członka**”, który pozwala członkom szybko zgłosić użytkownika.

4. **Komenda slash**
Członkowie mogą też zgłosić użytkownika komendą **`/report`** na dowolnym kanale serwera.

Użyj komendy: ```/report (member)```

Zastąp `(member)` wybranym użytkownikiem. Powód wpisuje się potem w oknie, tak jak przy kliknięciu prawym przyciskiem myszy na profil.

:::info
Włączenie zgłoszeń włącza też [buforowanie wiadomości](./moderation.mdx#snipe): RaidProtect przechowuje wiadomości w pamięci przez 30 minut (24 godziny w [Premium](/pl/premium)), aby dołączyć zgłoszoną treść do alertu.
:::

## 🚩 Konfiguracja zgłoszeń {#config}

Zgłoszenia trafiają na **kanał zgłoszeń**. Jeśli żadnego nie wybierzesz, są wysyłane na Twój ogólny kanał logów. Wszystkie ustawienia są na jednym ekranie:

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Zgłoszenia**”.
4. Kliknij „**Włącz**” po prawej stronie tytułu ekranu, aby uruchomić system zgłoszeń.

<Settings start="reports" />

### Konfiguracja kanału {#config-channel}

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Zgłoszenia**”.
4. Kliknij „**Edytuj**” obok „**Odbiór zgłoszeń**”.
5. W oknie wybierz kanał (_np. #zgłoszenia lub #reports_) albo zaznacz „**Utwórz kanał za mnie**”, aby RaidProtect utworzył prywatny kanał `zgloszenia`.

Jeśli nie wybierzesz żadnego kanału albo wybierzesz kanał logów, zgłoszenia trafiają na Twój ogólny kanał logów.

<SettingsModal name="reportChannel" />

### Konfiguracja roli powiadomień {#config-role}

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Zgłoszenia**”.
4. Kliknij „**Edytuj**” obok „**Rola powiadomień**”.
5. W oknie wybierz rolę (_np. @Moderator lub @Powiadomienia zgłoszeń_) albo zaznacz „**Inna wzmianka**”: `@everyone`, `@here` lub „**Utwórz rolę za mnie**” (RaidProtect tworzy rolę `Nowe zgłoszenie`).

Bez skonfigurowanej roli wzmiankowane jest `@here`.

<SettingsModal name="reportRole" />

:::warning
Kanał powinien być zarezerwowany dla moderatorów i administratorów, aby zapewnić prawidłowe zarządzanie zgłoszeniami.
:::

### Grupowanie zgłoszeń {#group}

Przełącznik „**Grupowanie**” określa, jak są przedstawiane kilka zgłoszeń dotyczących tego samego członka:

- **Włączone** *(domyślnie)*: zgłoszenia dotyczące tego samego członka są grupowane w jednym alercie.
- **Wyłączone**: każde zgłoszenie tworzy własny, osobny alert.

Kliknij „**Włącz**” lub „**Wyłącz**” obok „**Grupowanie**” na ekranie Zgłoszenia.

<a id="config-notify"></a>

### Powiadomienie zgłaszającego {#notify}

Przycisk „**Edytuj**” obok „**Powiadomienie zgłaszającego**” otwiera okno, w którym wybierasz, co członek, który zgłosił, dostaje w wiadomości prywatnej po rozpatrzeniu zgłoszenia:

| Poziom | Efekt |
|---|---|
| **Wyłączone** | Zgłaszający nie otrzymują żadnego powiadomienia. |
| **Tylko rozpatrzenie** *(domyślnie)* | Zgłaszający dowiaduje się, że jego zgłoszenie zostało rozpatrzone. |
| **Z wynikiem** | Zgłaszający dowiaduje się, czy zgłoszenie zaakceptowano, czy odrzucono. |
| **Z moderatorem** | Zgłaszający dowiaduje się też, który moderator rozpatrzył zgłoszenie. |

Zgłaszający dostaje tylko jedną wiadomość na zgłoszenie, nawet jeśli zostało zgrupowane z innymi.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Rola zaufana <span className="badge-premium">Premium</span> {#trusted-role}

„**Rola zaufana**” pozwala Twoim najbardziej wiarygodnym członkom działać natychmiast w nagłych przypadkach: gdy członek z tą rolą wysyła zgłoszenie, może zaznaczyć opcję „**Działanie prewencyjne**”, aby nałożyć na zgłoszonego użytkownika **prewencyjny timeout na 24 godziny**, do czasu aż moderator rozpatrzy zgłoszenie.

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Zgłoszenia**”.
4. Kliknij „**Edytuj**” obok „**Rola zaufana**”.
5. W oknie wybierz rolę albo zaznacz „**Utwórz rolę za mnie**” (RaidProtect tworzy rolę `Zaufany zgłaszający`). Zostaw pole puste, aby wyłączyć rolę zaufaną.

Jak działa prewencyjny timeout:

- Prewencyjny timeout jest **cichy**: zgłoszony użytkownik nie dostaje wiadomości prywatnej, dopóki moderator nie potwierdzi kary.
- Jego powód to „**Kara prewencyjna:**” z powodem zgłoszenia.
- Jeśli zgłoszenie dotyczy wiadomości, zostaje ona usunięta.
- Alert jest oznaczony jako pilny: wzmianka jest poprzedzona „**🛑 Pilne zgłoszenie**”.
- Kara jest powiązana ze zgłoszeniem: moderator, który je rozpatruje, może ją potwierdzić lub anulować.

:::info
Ta funkcja jest zarezerwowana dla serwerów [**Premium**](/pl/premium).
:::

### Reputacja zgłaszających {#bad-reporters}

Przycisk „**Edytuj**” obok „**Fałszywi zgłaszający**” otwiera okno „**Reputacja zgłaszających**”, które pozwala działać wobec członków, których zgłoszenia są regularnie odrzucane:

- **Próg**: liczba odrzuconych zgłoszeń przed akcją (3, 5, 6, 10 lub 15; domyślnie „**Wyłączone**”).
- **Okno**: okres liczenia (7, 14, 30, 60 lub 90 dni; domyślnie 30 dni).
- **Akcja** po osiągnięciu progu:
  - „**Powiadom moderatorów**” *(domyślnie)*: wysyłany jest alert z przyciskiem „**Zablokuj zgłoszenia**” i przyciskiem kary (np. „**Ostrzeż zgłaszającego**”).
  - „**Blokuj automatycznie**”: członek nie może już wysyłać zgłoszeń.
  - „**Karz automatycznie**”: stosowana jest skonfigurowana kara.
  - „**Blokuj i karz**”: łączy oba poprzednie działania.
- **Kara**: kara nakładana na fałszywego zgłaszającego (domyślnie Ostrzeżenie, Timeout, Wyciszenie, Wyrzucenie lub Ban).

<SettingsModal name="reportBad" />

:::info
Bez skonfigurowanej [roli mute](./sanctions.mdx#mute) kara Wyciszenie zamienia się w timeout.
:::

:::tip
Możesz też w dowolnej chwili ręcznie zablokować członkowi możliwość zgłaszania [komendą `/block`](./utilities.mdx#block).
:::

## Zarządzanie zgłoszeniami {#manage}

Każde zgłoszenie trafia na skonfigurowany kanał jako alert z kilkoma akcjami:

- **🙋 Przejmij:** Kliknij „**Przejmij**”, aby dać znać innym moderatorom, że zajmujesz się tym zgłoszeniem. Przycisk zmienia się wtedy w „**Przejęte**”.

- **✅ Rozwiązane:** Jeśli zgłoszenie jest zasadne, ale kara nie jest potrzebna (sprawa załatwiona inaczej: upomnienie, wiadomość usunięta przez autora...), kliknij „**Rozwiązane**”. Zgłoszenie zostaje oznaczone jako zaakceptowane, bez karania zgłoszonego użytkownika. Aby ukarać, użyj raczej menu „**Ukarz tego członka…**” poniżej.

- **❌ Odrzuć:** Jeśli zgłoszenie nie jest zasadne, kliknij „**Odrzuć**”. Odrzucenia są liczone do [reputacji zgłaszających](#bad-reporters).

- **⚖️ Ukaranie:** Menu „**Ukarz tego członka…**”, dostępne po przejęciu zgłoszenia, pozwala od razu nałożyć karę na zgłoszonego użytkownika, bez opuszczania kanału zgłoszeń.

Gdy [grupowanie](#group) jest włączone, kolejne zgłoszenia dotyczące tego samego członka są dodawane do istniejącego alertu (na przykład „**3 wiadomości i 1 profil zgłoszone przez 2 użytkowników**”), zamiast tworzyć nowy.

:::note
Upewnij się, że Twoi moderatorzy są dobrze przeszkoleni w korzystaniu z tej funkcji, i zachęcaj aktywnych członków, aby używali jej odpowiedzialnie!
:::

## Często zadawane pytania {#faq}

### Jak zgłosić członka lub wiadomość?

Członek może kliknąć prawym przyciskiem myszy wiadomość lub profil, wybrać „Aplikacje”, a potem „Zgłoś wiadomość” lub „Zgłoś użytkownika”. Może też użyć przycisku na panelu informacyjnym albo komendy `/report (member)` na dowolnym kanale: powód wpisuje się potem w oknie.

### Gdzie trafiają zgłoszenia?

Są wysyłane na skonfigurowany przez Ciebie kanał zgłoszeń, a w razie jego braku na Twój ogólny kanał logów. Ten kanał powinien być zarezerwowany dla moderatorów i administratorów, aby zgłoszenia były rozpatrywane prawidłowo.

### Jaka rola jest wzmiankowana przy każdym zgłoszeniu?

Skonfigurowana przez Ciebie rola powiadomień albo `@everyone`. Bez ustawienia RaidProtect wzmiankuje `@here`.

### Jak ograniczyć fałszywe zgłoszenia?

Ustawienie „Fałszywi zgłaszający” działa wobec członków, których zgłoszenia są regularnie odrzucane. Określasz próg i okno liczenia, a potem akcję: powiadomić moderatorów, zablokować zgłoszenia, ukarać albo jedno i drugie. Możesz też ręcznie zablokować członka [komendą `/block`](./utilities.mdx#block).
