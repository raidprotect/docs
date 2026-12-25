---
title: "Instalacja bota RaidProtect na serwerze Discord"
sidebar_label: Instalacja
description: "Zainstaluj RaidProtect na serwerze Discord w kilka minut: kreator /setup włącza zalecane zabezpieczenia, a /settings pozwala ustawić resztę."
keywords: ["instalacja", "zaprosić bota", "dodać bota", "konfiguracja", "jak zacząć", "pierwsze uruchomienie"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Instalacja RaidProtect na serwerze Discord","description":"Zainstaluj i skonfiguruj bota ochronnego RaidProtect za pomocą komend /setup i /settings.","step":[{"@type":"HowToStep","position":1,"name":"Uruchom /setup","text":"Wpisz /setup na kanale, na którym bot jest aktywny, aby otworzyć kreator instalacji."},{"@type":"HowToStep","position":2,"name":"Wybierz zabezpieczenia","text":"Przejdź przez sekcje Ogólne, Dołączenia, Ochrona i Moderacja. Zabezpieczenia zalecane dla Twojego serwera są już zaznaczone: dostosuj je."},{"@type":"HowToStep","position":3,"name":"Zatwierdź podsumowanie","text":"Bot pokazuje podsumowanie tego, co utworzy, zmieni i ustawi. Kliknij „Zainstaluj”, aby to zastosować."},{"@type":"HowToStep","position":4,"name":"Dostosuj w /settings","text":"Używaj /settings w dowolnej chwili: panel grupuje ustawienia w pięciu zakładkach: Ogólne, Dołączenia, Ochrona, Moderacja i Narzędzia."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Właśnie dodałeś RaidProtect na swój serwer Discord? Do konfiguracji wystarczą dwie komendy: [`/setup`](#install) za jednym razem instaluje zalecane zabezpieczenia, a [`/settings`](#settings) pozwala potem ustawić wszystko, kiedy zechcesz. Bota nie ma jeszcze na serwerze? Najpierw [zaproś go](https://raidprotect.bot/invite).

## <BotIcon name="Info" />Od czego zacząć {#etapes}

Dla serwera, który zaczyna od zera, trzymaj się tej kolejności:

1. **Sprawdź miejsce bota.** RaidProtect potrzebuje uprawnienia **Administrator** i roli na poziomie administratorów: nie może karać członków [umieszczonych nad nim](#hierarchy).
2. **Uruchom [`/setup`](#install)** i wybierz zabezpieczenia do zainstalowania. RaidProtect tworzy kanał logów oraz potrzebne kanały i role, po pokazaniu Ci podsumowania.
3. **Ustaw dołączenia** w zakładce „**Dołączenia**” w [`/settings`](#settings): [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) i [powitanie nowych członków](./features/onboarding.md).
4. **Ustaw kary** w zakładce „**Moderacja**”: [role jail i mute](./features/sanctions.mdx). [Kanał logów](./features/moderation.mdx#logs) RaidProtect sprawdzisz w zakładce „**Narzędzia**”.
5. **Ustaw [anti-spam](./features/anti-spam.mdx)** w zakładce „**Ochrona**”: na początek wystarczy gotowy zestaw ustawień.

:::info Społeczność Discord
Tylko kilka ustawień wymaga [trybu Społeczność](./guides/community.md) na Discordzie, jak blokowanie zaproszeń w Auto RaidMode i [blokada wiadomości prywatnych](./features/dm-lock.mdx). Captcha działa bez niego.
:::

## <BotIcon name="Succeed" />Instalacja zabezpieczeń komendą /setup {#install}

<Command name="/setup" />

Kreator prowadzi Cię sekcja po sekcji. Nic nie jest tworzone ani zmieniane przed końcowym podsumowaniem, poza językiem, który obowiązuje od razu po wyborze.

### Kroki kreatora {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Wpisz komendę `/setup`. Jeśli RaidProtect brakuje uprawnień albo role są umieszczone nad jego rolą, kreator Cię o tym poinformuje. Gdy pojawi się przycisk „**Sprawdź ponownie**”, napraw problem i kliknij go.
2. Przejdź przez sekcje **Ogólne**, **Dołączenia**, **Ochrona** i **Moderacja** przyciskiem „**Dalej**”. W każdej zaznacz wybrane zabezpieczenia. Aby zobaczyć wszystko na jednym ekranie, kliknij „**Widok skrócony**”.
3. Kliknij „**Kontynuuj**”, aby zobaczyć podsumowanie tego, co zostanie utworzone, zmienione lub ustawione.
4. Kliknij „**Zainstaluj**”, aby to zastosować.

Kreator zaznacza już zabezpieczenia zalecane dla Twojego serwera, zależnie od jego rozmiaru, tego, czy jest publiczny, czy ma społeczność albo tag, i mówi Ci dlaczego. Oto, co proponuje każda sekcja i z jakim ustawieniem startowym:

| Sekcja | Zabezpieczenie | Ustawienie startowe |
|---|---|---|
| **Ogólne** | [Język](./language.md) serwera | Język Twojego serwera Discord |
| | [Komendy wiadomościowe](./guides/prefix.md) | Prefiks `?` |
| **Dołączenia** | [Auto RaidMode](./features/raid-mode.md) | 10 członków w 10 sekund |
| | [Captcha](./features/captcha.md) | Kanał `#weryfikacja` i rola `@Niezweryfikowany` |
| | [Minimalny wiek konta](./features/onboarding.md#minage) | 6 godzin |
| | [Wiadomość powitalna](./features/onboarding.md#welcome-message) | Na wybranym kanale |
| **Ochrona** | [Anti-spam](./features/anti-spam.mdx) | Włączony |
| | [Inne serwery](./features/automod.md#servers) | Usuwa zaproszenia na inne serwery |
| | [HoneyPot](./features/honeypot.md) | Jeden kanał-pułapka |
| | [Prewencyjny slowmode](./features/slowmode.md) <PremiumTag /> | Na wybranym kanale |
| | [Blokada wiadomości prywatnych](./features/dm-lock.mdx) | Włączona |
| **Moderacja** | [Zgłoszenia](./features/reports.md) | Włączone |
| | [Rola tagu](./features/tag-role.md) | Rola `@Tag` |

[DISCON](./features/discon.md) jest też opisany w kreatorze: działa zawsze, nie ma nic do instalowania. [Ról automatycznych](./features/onboarding.md#autorole) tam nie ma: ustaw je w zakładce „**Dołączenia**” w `/settings`.

### Co RaidProtect zmienia na Twoim serwerze {#changes}

Oprócz wybranych zabezpieczeń instalacja:

- **tworzy kanał `#raidprotect-logs`**, jeśli nie istnieje, widoczny dla administratorów i osoby, która dodała bota;
- **odbiera `@everyone` niebezpieczne uprawnienia**: Administrator, Banowanie, Wyrzucanie, Zarządzanie serwerem, kanałami, rolami, wiadomościami, webhookami i wątkami, Wzmiankowanie `@everyone`, Wyciszanie członków.

Na końcu podgląd [audytu bezpieczeństwa](./features/audit.md) pokazuje, co jeszcze można poprawić. Skróty pozwalają przetestować captchę, dostosować wiadomość powitalną albo otworzyć wszystkie ustawienia.

### Ponowne uruchomienie /setup {#rerun}

Możesz uruchomić `/setup` ponownie na już skonfigurowanym serwerze albo aby dokończyć nieudany krok. Aktywne zabezpieczenia są już zaznaczone i nie są robione od nowa: istniejący panel captchy i już włączona blokada wiadomości prywatnych zostają zachowane.

:::warning Wyłączanie zabezpieczenia
Odznaczenie zabezpieczenia w `/setup` go nie wyłącza. Aby je wyłączyć, przejdź do [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Zmiana konfiguracji komendą /settings {#settings}

<Command name="/settings" />

Ta komenda otwiera panel RaidProtect w tymczasowej wiadomości widocznej tylko dla Ciebie.

### Panel ustawień {#menu}

Poniżej możesz go przejrzeć, przyciski są klikalne:

<Settings start="home:arrivals" />

Każdy wiersz pokazuje bieżącą wartość ustawienia i przycisk: „**Konfiguruj**” otwiera osobny ekran, „**Edytuj**” otwiera okno do wpisania wartości. Każda zmiana działa od razu.

| Zakładka | Co tam ustawiasz |
|---|---|
| **Ogólne** | [Język](./language.md), [komendy wiadomościowe](./guides/prefix.md), [uprawnienia](./guides/prefix.md#permissions), [strefa czasowa](#timezone) serwera i [hierarchia ról](#hierarchy) |
| **Dołączenia** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimalny wiek konta](./features/onboarding.md#minage), [role automatyczne](./features/onboarding.md#autorole) i [wiadomość powitalna](./features/onboarding.md#welcome-message) |
| **Ochrona** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtr obrazów](./features/scam-images.md), [linki](./features/automod.md#links), [inne serwery](./features/automod.md#servers) i [rozszerzenia plików](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [prewencyjny slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) i [blokada wiadomości prywatnych](./features/dm-lock.mdx) |
| **Moderacja** | [Kary](./features/sanctions.mdx), [polityki moderacji](./features/sanctions.mdx#escalation), [podwójne konta](./features/alt-accounts.md) (Identity Update, eksperyment dostępny tylko na serwerach Premium), [logi serwera](./features/logs.md), [zgłoszenia](./features/reports.md) i [przejrzystość](./features/transparency.md) |
| **Narzędzia** | [Kopie zapasowe](./features/backup.md), [rola tagu](./features/tag-role.md), [blokada kanału](./features/channel-lock.md), [rola na służbie](./features/moderation.mdx#onduty), [logi RaidProtect](./features/moderation.mdx#logs) i pamięć podręczna wiadomości |

Ekrany zarezerwowane dla [Premium](/premium) można przeglądać. Po aktualizacji plakietka **Nowe** przez dwa tygodnie oznacza świeżo dodane ustawienia, a także ich zakładkę, dopóki jej nie otworzysz.

<details>
<summary>Przycisk jest wyszarzony albo akcja została odrzucona</summary>

`/settings` otwiera się nawet wtedy, gdy RaidProtect nie ma uprawnień **Zarządzanie kanałami** lub **Zarządzanie rolami**. Każda akcja, która ich potrzebuje („**Utwórz dla mnie**”, włączenie captchy lub wybór jej kanału, kanał HoneyPota, jaila, zgłoszeń), odmawia wtedy i wymienia brakujące uprawnienia.

Na ekranie captchy selektor kanału oraz przyciski „**Utwórz**” i „**Włącz**” są wyszarzone, dopóki RaidProtect nie ma uprawnień **Wyrzucanie członków** i **Zarządzanie rolami**.

</details>

### Hierarchia ról {#hierarchy}

Discord pozwala botowi zarządzać tylko rolami umieszczonymi poniżej jego najwyższej roli. Jeśli rola jest powyżej RaidProtect, bot nie może jej ani nadać, ani odebrać, ani ukarać członka, który ją ma. Ekran „**Hierarchia**” pokazuje, których ról to dotyczy:

<SettingsPath to={['Ogólne', 'Hierarchia']} />

Kliknij „**Sprawdź**”.

<Settings start="hierarchy" />

Ekran podaje pozycję najwyższej roli RaidProtect, a potem:

- **Ustawienia, które nie mogą działać**: role powyżej RaidProtect, które mimo to musi nadawać lub odbierać, jak rola jail albo rola automatyczna, wraz z ustawieniem, które z nich korzysta.
- **Role powyżej RaidProtect**: każda z liczbą członków. RaidProtect nie może karać tych członków.
- **Role zarządzane przez integrację**: roli bota, boostów lub subskrypcji. Nikt nie nadaje ich ręcznie; powyżej RaidProtect jedynie uniemożliwiają mu karanie członków, którzy je mają.

**Aby to naprawić**, otwórz Ustawienia serwera > Role i przeciągnij rolę RaidProtect nad role, którymi ma zarządzać. Potem kliknij „**Sprawdź ponownie**”. „**Jak podnieść RaidProtect**” przypomina te kroki.

:::info
Rolę możesz przenieść tylko poniżej swojej najwyższej roli, chyba że jesteś właścicielem serwera.
:::

### Strefa czasowa {#timezone}

<SettingsPath to={['Ogólne', 'Strefa czasowa']} />

Służy do wszystkiego, co RaidProtect publikuje o stałej godzinie, jak [podsumowania przejrzystości](./features/transparency.md#recaps). Kliknij „**Edytuj**”, a potem wybierz swoje przesunięcie UTC albo wpisz identyfikator strefy, na przykład `Europe/Paris`, aby czas letni był obsługiwany automatycznie. Bez ustawienia serwer działa w UTC.

### Resetowanie ustawienia {#reset}

Otwórz ustawienie w `/settings`, a potem kliknij „**Zresetuj**”. Zostanie zresetowane od razu, bez potwierdzenia. Tylko akcje destrukcyjne, jak usunięcie captchy, proszą o potwierdzenie.

### Dostosowanie bota <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Przycisk „**Personalizuj**” na dole panelu zmienia wygląd RaidProtect na Twoim serwerze: pseudonim, awatar, baner, czcionkę, efekt i kolory pseudonimu.

Obrazy mogą być w formacie PNG, JPEG, GIF lub WebP, do 10 MB. Gdy Premium się kończy, awatar, baner i styl pseudonimu wracają do tych z RaidProtect, a pseudonim zostaje zachowany.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Jaka konfiguracja dla Twojego serwera? {#quelle-config}

Kreator `/setup` obejmuje już to, co najważniejsze. Aby pójść dalej albo przygotować instalację z pomocą AI, zacznij od tego, co Cię niepokoi:

| Twój problem | Co ustawić |
|---|---|
| [Rajdy](/learn/discord-raid): fale kont, które wchodzą naraz | [Auto RaidMode](./features/raid-mode.md) blokuje lub filtruje dołączenia na czas ataku. [DISCON](./features/discon.md) pozwala jednym kliknięciem wzmocnić cały serwer. |
| [Spam](/learn/spam-discord), reklamy, linki do oszustw | [Anti-spam](./features/anti-spam.mdx) karze automatycznie. [HoneyPot](./features/honeypot.md) łapie konta spamujące w pułapkę. |
| [Boty](/learn/self-bot) dołączające masowo | [Captcha](./features/captcha.md) wymaga od każdego nowego członka udowodnienia, że jest człowiekiem. [Minimalny wiek konta](./features/onboarding.md#minage) odsiewa konta założone dzień wcześniej. |
| Oszustwa w obrazkach (fałszywe giveaway'e, phishing) | [Filtr obrazów](./features/scam-images.md) wykrywa je i usuwa. |
| Ryzyko [nuke](/learn/discord-nuke) albo przejęte konta zespołu | Stosuj [zasadę najmniejszych uprawnień](/learn/least-privilege) i użyj [Authentication Managera](./features/authentication-manager.mdx). |
| Społeczność, która może pomóc w moderacji | Włącz [zgłoszenia](./features/reports.md). |

Potem dostosuj [kary](./features/sanctions.mdx) (wyrzucenie, timeout, ban, jail) do swojego serwera.

Problem z konfiguracją? Zajrzyj do [awarii i usterek](./guides/malfunctions.md) albo dołącz do naszego [serwera wsparcia](https://raidprotect.bot/discord).

## Najczęstsze pytania {#faq}

### Jak dodać RaidProtect na serwer Discord?

[Zaproś RaidProtect](https://raidprotect.bot/invite) z naszej oficjalnej strony, nadaj mu uprawnienie Administrator, a potem uruchom `/setup`. Kopie bota krążą pod tą samą nazwą: nie korzystaj z innego linku.

### Kto może używać /setup i /settings?

Obie komendy są zarezerwowane dla administratorów serwera.

### Dlaczego RaidProtect potrzebuje uprawnienia Administrator?

Pozwala mu automatycznie moderować wszystkie Twoje kanały. Umieść też jego rolę na poziomie administratorów: Discord nie pozwala mu karać członka, którego rola jest wyżej niż jego.

### Jak wyłączyć funkcję RaidProtect?

Otwórz `/settings`, przejdź do zakładki funkcji i ją wyłącz. Ponowne uruchomienie `/setup` i odznaczenie zabezpieczenia nie wystarcza.
