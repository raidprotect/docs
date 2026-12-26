---
title: "Zgłaszanie na Discordzie: pozwól członkom alarmować"
heading: "Zgłoszenia: pozwól członkom Cię alarmować"
sidebar_label: Zgłoszenia
description: "Pozwól członkom zgłaszać wiadomość lub profil na Twoim serwerze Discord. Moderatorzy dostają alert i rozpatrują go z jednego kanału."
keywords: ["skarga", "zgłosić użytkownika", "zgłosić wiadomość", "powiadomić moderatorów", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Moderatorzy nie mogą cały czas czytać wszystkich kanałów Twojego serwera Discord, ale Twoi członkowie widzą, co się dzieje. Dzięki **zgłoszeniom** RaidProtect alarmują zespół o podejrzanej wiadomości lub członku: prawym przyciskiem myszy, przyciskiem albo komendą `/report`. Każdy alert trafia na kanał, na którym moderatorzy mogą go rozpatrzyć i ukarać.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Do czego służy:** do zbierania w jednym miejscu wszystkiego, co członkowie uznają za podejrzane.
- <BotIcon name="ChannelText" />**Domyślnie:** alerty trafiają na ogólny kanał logów i wspominają `@here`.
- <BotIcon name="Settings" />**Gdzie ustawić:** <SettingsPath to={['Moderacja', 'Zgłoszenia']} />

</InBrief>

## <BotIcon name="Report" />Jak zgłosić wiadomość lub członka? {#working}

Gdy zgłoszenia są [włączone](#config), członkowie mają 4 sposoby. Po kliknięciu prawym przyciskiem albo użyciu komendy otwiera się okno, w którym podają powód.

1. **Prawy przycisk na wiadomości:** wybierz „**Aplikacje**”, a potem „**Zgłoś wiadomość**”.
2. **Prawy przycisk na profilu:** wybierz „**Aplikacje**”, a potem „**Zgłoś użytkownika**”.
3. **Przycisk panelu informacyjnego:** jeśli funkcja „Zgłoszenia” jest włączona na [panelu `/display public`](./display.mdx), bezpośrednio pod panelem pojawia się przycisk „**Zgłoś członka**”.
4. **Komenda `/report`:** działa na dowolnym kanale serwera.

<Command name="/report (member)" />

Zastąp `(member)` wybranym użytkownikiem.

### Co członek może zgłosić {#content}

W przypadku członka, zgłaszanego prawym przyciskiem na jego profilu lub komendą `/report`, okno pyta też, co jest problemem: zdjęcie profilowe, nazwa użytkownika, bio, aktywność na kanale głosowym lub aktywność w wiadomościach prywatnych.

Proponuje też „**Wiadomości na serwerze**”. Wątek zgłoszenia zawiera wtedy ostatnie wiadomości z kanału, **łącznie z usuniętymi**: są oznaczone jako usunięte, a zgłoszony członek jest pogrubiony. RaidProtect sięga tak daleko, jak [wiadomości w pamięci](./logs.md#cache): 30 minut albo 24 godziny na serwerze <PremiumTag />.

:::info
Włączenie zgłoszeń włącza też [buforowanie wiadomości](./moderation.mdx#snipe): dzięki niemu zgłaszana treść może zostać dołączona do alertu.
:::

## <BotIcon name="Settings" />Konfiguracja zgłoszeń {#config}

1. Uruchom [komendę `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Konfiguruj**” obok „**Zgłoszenia**”.
4. Kliknij „**Włącz**” po prawej stronie tytułu ekranu, aby uruchomić system zgłoszeń.

Wszystkie poniższe ustawienia znajdują się na tym ekranie.

<Settings start="reports" />

### Konfiguracja kanału {#config-channel}

<SettingsPath to={['Moderacja', 'Zgłoszenia', 'Odbiór zgłoszeń']} />

Kliknij „**Edytuj**”, a potem wybierz kanał (_np. #zgloszenia lub #reports_). Możesz też zaznaczyć „**Utwórz kanał za mnie**”, żeby RaidProtect utworzył prywatny kanał `zgloszenia`.

Jeśli nie wybierzesz żadnego kanału albo wybierzesz kanał logów, zgłoszenia trafiają na Twój ogólny kanał logów.

<SettingsModal name="reportChannel" />

:::warning
Kanał powinien być zarezerwowany dla moderatorów i administratorów, aby zapewnić prawidłowe zarządzanie zgłoszeniami.
:::

### Konfiguracja roli powiadomień {#config-role}

<SettingsPath to={['Moderacja', 'Zgłoszenia', 'Rola powiadomień']} />

Kliknij „**Edytuj**”, a potem wybierz rolę do wspomnienia (_np. @Moderator lub @Powiadomienia reports_) albo zaznacz „**Inna wzmianka**”: `@everyone`, `@here` lub „**Utwórz rolę za mnie**” (RaidProtect tworzy rolę `Nowe zgłoszenie`).

Bez skonfigurowanej roli wzmiankowane jest `@here`.

<SettingsModal name="reportRole" />

### Grupowanie zgłoszeń {#group}

<SettingsPath to={['Moderacja', 'Zgłoszenia', 'Grupowanie']} />

Gdy kilka zgłoszeń dotyczy tego samego członka, możesz dostawać je razem albo osobno. Kliknij „**Włącz**” lub „**Wyłącz**”:

- **Włączone** *(domyślnie)*: są łączone w jeden alert. Kolejne zgłoszenia dodają się do niego, na przykład „**3 wiadomości i 1 profil zgłoszone przez 2 użytkowników**”.
- **Wyłączone**: każde zgłoszenie tworzy własny alert.

<a id="config-notify"></a>

### Powiadomienie zgłaszającego {#notify}

<SettingsPath to={['Moderacja', 'Zgłoszenia', 'Powiadomienie zgłaszającego']} />

Kliknij „**Edytuj**”, aby wybrać, co członek, który wysłał zgłoszenie, dostanie w wiadomości prywatnej po jego rozpatrzeniu:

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

<SettingsPath to={['Moderacja', 'Zgłoszenia', 'Rola zaufana']} />

<PremiumCard only compact>

„**Rola zaufana**” pozwala najbardziej wiarygodnym członkom działać natychmiast w nagłych przypadkach. Gdy członek z tą rolą wysyła zgłoszenie, może zaznaczyć „**Działanie prewencyjne**”: zgłoszony użytkownik dostaje **prewencyjny timeout na 24 godziny**, do czasu aż moderator rozpatrzy zgłoszenie.

Kliknij „**Edytuj**”, a potem wybierz rolę albo zaznacz „**Utwórz rolę za mnie**” (RaidProtect tworzy rolę `Zaufany zgłaszający`). Zostaw pole puste, aby wyłączyć rolę zaufaną.

Jak działa prewencyjny timeout:

- Jest **cichy**: zgłoszony użytkownik nie dostaje wiadomości prywatnej, dopóki moderator nie potwierdzi kary.
- Jego powód to „**Kara prewencyjna:**” z powodem zgłoszenia.
- Jeśli zgłoszenie dotyczy wiadomości, zostaje ona usunięta.
- Alert jest oznaczony jako pilny: wzmianka jest poprzedzona „**🛑 Pilne zgłoszenie**”.
- Kara jest powiązana ze zgłoszeniem: moderator, który je rozpatruje, może ją potwierdzić lub anulować.

</PremiumCard>

### Reputacja zgłaszających {#bad-reporters}

<SettingsPath to={['Moderacja', 'Zgłoszenia', 'Fałszywi zgłaszający']} />

Niektórzy członkowie zgłaszają bezzasadnie, raz za razem. Kliknij „**Edytuj**”, aby otworzyć okno „**Reputacja zgłaszających**” i zdecydować, co zrobić, gdy zbyt wiele ich zgłoszeń zostanie odrzuconych:

| Ustawienie | Rola | Wartości | Domyślnie |
|---|---|---|---|
| **Próg** | Liczba odrzuconych zgłoszeń przed działaniem | 3, 5, 6, 10 lub 15 | „**Wyłączone**” |
| **Okno** | Okres obliczania | 7, 14, 30, 60 lub 90 dni | 30 dni |
| **Działanie** | Co się dzieje po osiągnięciu progu | Patrz niżej | „**Powiadom moderatorów**” |
| **Kara** | Kara nakładana na fałszywego zgłaszającego | Ostrzeżenie, Timeout, Wyrzucenie lub Ban | Ostrzeżenie |

Możliwe działania:

- „**Powiadom moderatorów**”: wysyłany jest alert z przyciskiem „**Zablokuj zgłoszenia**” i przyciskiem kary (np. „**Ostrzeż zgłaszającego**”).
- „**Blokuj automatycznie**”: członek nie może już wysyłać zgłoszeń.
- „**Karz automatycznie**”: stosowana jest skonfigurowana kara.
- „**Blokuj i karz**”: łączy oba poprzednie działania.

<SettingsModal name="reportBad" />

Możesz też w każdej chwili samodzielnie zablokować członkowi zgłoszenia [komendą `/block`](./utilities.mdx#block).

:::info
Jeśli Twój serwer ma [rolę Mute](./sanctions.mdx#mute), timeout dłuższy niż Twój [próg mute](./sanctions.mdx#mute-threshold) przechodzi przez tę rolę.
:::

## <BotIcon name="Sanctions" />Rozpatrywanie zgłoszeń {#manage}

Każde zgłoszenie trafia na skonfigurowany kanał jako alert z kilkoma akcjami:

- „**Przejmij**” informuje innych moderatorów, że zajmujesz się tym zgłoszeniem. Przycisk zmienia się wtedy na „**Przejęte**”.
- „**Ukarz tego członka…**” to menu, dostępne po przejęciu zgłoszenia. Od razu nakłada karę na zgłoszonego użytkownika, bez opuszczania kanału zgłoszeń.
- „**Rozwiązane**” oznacza zgłoszenie jako zaakceptowane, bez karania zgłoszonego użytkownika. Użyj go, gdy zgłoszenie jest zasadne, ale sytuacja jest już załatwiona: upomnienie, wiadomość usunięta przez autora…
- „**Odrzuć**” odrzuca zgłoszenie, które nie jest zasadne. Odrzucenia wpływają na [reputację zgłaszających](#bad-reporters).

:::note
Upewnij się, że moderatorzy umieją korzystać z tych akcji, i zachęcaj aktywnych członków do odpowiedzialnego zgłaszania.
:::

## Często zadawane pytania {#faq}

### Jak zgłosić członka lub wiadomość?

Członek może kliknąć prawym przyciskiem wiadomość lub profil, wybrać „**Aplikacje**”, a potem „**Zgłoś wiadomość**” lub „**Zgłoś użytkownika**”. Może też użyć przycisku na panelu informacyjnym albo komendy `/report (member)` na dowolnym kanale: powód wpisuje się potem w oknie.

### Jak dodać przycisk zgłaszania na serwerze Discord?

Utwórz [panel informacyjny](./display.mdx) komendą `/display public` i włącz funkcję „Zgłoszenia”. Przycisk „**Zgłoś członka**” pojawi się pod panelem, na wybranym kanale.

### Gdzie trafiają zgłoszenia?

Są wysyłane na skonfigurowany przez Ciebie kanał zgłoszeń, a w razie jego braku na Twój ogólny kanał logów. Ten kanał powinien być zarezerwowany dla moderatorów i administratorów, aby zgłoszenia były rozpatrywane prawidłowo.

### Jaka rola jest wspominana przy każdym zgłoszeniu?

Skonfigurowana przez Ciebie rola powiadomień albo `@everyone`. Bez ustawienia RaidProtect wzmiankuje `@here`.

### Czy zgłaszający dowiaduje się, co dalej?

Tak, domyślnie: dostaje wiadomość prywatną, gdy jego zgłoszenie zostanie rozpatrzone. Możesz też podać mu wynik i nazwę moderatora albo nic nie wysyłać, ustawieniem [Powiadomienie zgłaszającego](#notify).

### Czy można zobaczyć usunięte wiadomości zgłoszonego członka?

Tak, jeśli zgłoszenie dotyczy „**Wiadomości na serwerze**”: wątek zawiera ostatnie wiadomości z kanału, także usunięte, w limicie 30 minut (24 godzin na serwerze [Premium](/premium)).

### Jak ograniczyć fałszywe zgłoszenia?

Ustawienie „**Fałszywi zgłaszający**” działa na członków, których zgłoszenia są regularnie odrzucane. Ustalasz próg i okno obliczania, a potem działanie: powiadomienie moderatorów, blokada zgłoszeń, kara albo obie. Możesz też zablokować członka ręcznie [komendą `/block`](./utilities.mdx#block).

### Czy zgłoszenia RaidProtect są darmowe?

Tak. Tylko [rola zaufana](#trusted-role) i pamięć wiadomości wydłużona do 24 godzin są zarezerwowane dla serwerów [Premium](/premium).
