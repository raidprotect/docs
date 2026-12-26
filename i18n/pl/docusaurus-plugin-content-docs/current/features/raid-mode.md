---
title: "Anti-raid Discord: ochrona serwera przed rajdami"
heading: "Anti-raid: blokuj masowe dołączenia"
sidebar_label: Anti-raid
description: "Anti-raid RaidProtect wykrywa fale kont na Twoim serwerze Discord i automatycznie je blokuje. Ustawienia, komendy i najczęstsze pytania."
keywords: ["atak", "rajd", "raid", "masowe dołączanie", "atak na serwer", "ochrona przed rajdami"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

[Rajd na Discordzie](/learn/discord-raid) to fala kont, które w kilka sekund wchodzą na Twój serwer, żeby go zaspamować albo nękać członków. **Anti-raid** RaidProtect wykrywa taką falę i zatrzymuje ją sam, nawet gdy żaden moderator nie jest online. Ty wybierasz, co bot robi z nowo przybyłymi: blokuje zaproszenia, wyrzuca ich albo wysyła do [captchy](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Do czego służy:** zatrzymuje masowe dołączanie kont, a po przejściu fali znów otwiera serwer.
- <BotIcon name="Time" />**Domyślnie:** uruchamia się przy 10 dołączeniach w 10 sekund i trwa 5 minut.
- <BotIcon name="Settings" />**Gdzie to ustawić:** <SettingsPath to={['Dołączenia', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Jak działa anti-raid? {#raid-mode}

<Anchor id="working" />Podczas rajdu konta wchodzą szybciej, niż moderatorzy zdążą je banować. RaidProtect nie zajmuje się więc nimi po kolei: przełącza serwer w **tryb rajdu**, który działa na wszystkie dołączenia naraz.

1. **Wykrywa falę.** **Auto RaidMode** liczy dołączenia w ciągu 10 sekund. Po przekroczeniu Twojego progu włącza tryb rajdu.
2. **Blokuje nowo przybyłych.** Domyślnie Discord zamyka zaproszenia. Możesz wybrać [inną akcję](#action).
3. **Obsługuje falę.** Konta, które już weszły, są wyrzucane albo odsyłane za captchę, jeśli wybrano akcję captchy.
4. **Otwiera serwer.** Tryb rajdu wyłącza się po [wybranym czasie](#duration), maksymalnie po 24 godzinach.

Wiadomość na kanale logów informuje o każdym włączeniu i wyłączeniu. [Wiadomość powitalna](./onboarding.md#welcome-message) jest w tym czasie wstrzymana, żeby nie zapychać kanału powitalnego.

## <BotIcon name="Settings" />Konfiguracja automatycznego anti-raidu {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Auto RaidMode**”.
4. Włącz go przełącznikiem w prawym górnym rogu.

Wszystkie poniższe ustawienia są na tym ekranie. RaidProtect potrzebuje uprawnienia **Zarządzanie serwerem**.

<Settings start="antiraid" />

### Liczba dołączeń {#threshold}

<SettingsPath to={['Dołączenia', 'Auto RaidMode', 'Liczba członków / 10 sekund']} />

Wybierz 10, 15, 20 lub 30 członków w 10 sekund albo „**Wartość niestandardowa**”. Od 10 do 20 pasuje do większości serwerów. Jeśli u Ciebie często wielu członków dołącza naraz, zwiększ tę liczbę: inaczej zwykłe ogłoszenie czy partnerstwo może włączyć tryb rajdu bez rajdu (fałszywy alarm).

### Czas trwania {#duration}

<SettingsPath to={['Dołączenia', 'Auto RaidMode', 'Czas do wyłączenia']} />

Wybierz 1, 2, 5 lub 10 minut albo „**Wartość niestandardowa**” od 10 sekund do 24 godzin (na przykład `5m 30s`). Domyślnie tryb rajdu trwa 5 minut.

### Akcja w trakcie rajdu {#action}

<SettingsPath to={['Dołączenia', 'Auto RaidMode', 'Akcja w trakcie rajdu']} />

| Akcja | Co się dzieje z nowymi kontami | Dostępność |
|---|---|---|
| „**Zablokuj zaproszenia**” (domyślnie) | Discord zamyka zaproszenia na serwer, nikt nie wchodzi. | Za darmo, wymaga społeczności |
| „**Wyrzucaj dołączających**” | Każdy dołączający jest wyrzucany, z wiadomością prywatną z prośbą o powrót po rajdzie. | <PremiumTag /> |
| „**Wyślij do captchy**” | Dołączający muszą przejść captchę, żeby wejść. | Za darmo, wymaga aktywnej captchy |
| „**Captcha wstrzymana na czas rajdu**” | Dołączający czekają na koniec fali, zanim przejdą captchę. | Za darmo, wymaga aktywnej captchy |

:::warning
„**Zablokuj zaproszenia**” wymaga funkcji społecznościowych Discorda. [Sprawdź, czy społeczność jest włączona na Twoim serwerze.](../guides/community.md) Pozostałe akcje działają bez niej.

Jeśli wybierzesz akcję captchy, a captcha nie nadaje się do użycia, RaidProtect wyrzuca falę, a potem blokuje zaproszenia.
:::

:::tip
Przy akcji captchy ustaw [wyzwalanie captchy](./captcha.md#trigger) na **Automatyczne**: nowi członkowie przechodzą ją wtedy tylko podczas rajdu.
:::

#### Wyrzucanie dołączających <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Akcja „**Wyrzucaj dołączających**” działa bez społeczności Discorda. Zastępuje dawny przełącznik „**Tryb wyrzucania**”. Jeśli Premium wygaśnie, akcja wraca do „**Zablokuj zaproszenia**”.

</PremiumCard>

### Zamykanie wiadomości prywatnych w czasie rajdu {#close-dm}

<SettingsPath to={['Dołączenia', 'Auto RaidMode', 'Zamknij wiadomości prywatne']} />

Rajderzy często wykorzystują swoją obecność, by wysyłać członkom [oszustwa](/learn/token-grabber) i phishing w wiadomościach prywatnych. Z tą opcją wiadomości prywatne między członkami serwera zamykają się, gdy tylko włączy się Auto RaidMode, a po jego końcu wracają do poprzedniego ustawienia.

Działa tylko z akcją „**Zablokuj zaproszenia**”. Aby zamknąć wiadomości prywatne na stałe, użyj [blokady wiadomości prywatnych](./dm-lock.mdx).

## <BotIcon name="Alert" />Ręczne włączanie i zatrzymywanie trybu rajdu {#enable}

Widzisz, że rajd zaczyna się poniżej progu, albo spodziewasz się ataku? Nie czekaj na wykrycie.

<Command name="/raidmode [status] [duration]" />

- **Bez opcji** komenda pokazuje stan trybu rajdu, z przyciskiem do jego włączenia lub zatrzymania.
- <Anchor id="disable" />**`[status]`**: `True`, aby go włączyć, `False`, aby go zatrzymać.
- **`[duration]`**: na przykład `30m` lub `2h`, maksymalnie 24 godziny. Bez czasu obowiązuje ten z Auto RaidMode.

Ręczny tryb rajdu stosuje tę samą [akcję](#action) co Auto RaidMode. Komendy można też [używać z prefiksem](../guides/prefix.md).

Aby zamknąć serwer dla nowych członków na dłużej niż 24 godziny, użyj raczej [blokady dołączeń](./join-lock.mdx) z `/joinlock`.

## <BotIcon name="User" />Wpuszczenie członka podczas rajdu {#bypass-raid}

Czekasz na kogoś zaufanego? Daj mu 10 minut na dołączenie do serwera bez wyrzucenia.

<Command name="/bypass raid [user]" />

Zamień `[user]` na jego [identyfikator](../guides/id.mdx). Bez użytkownika komenda pokazuje listę dopuszczonych członków, maksymalnie 7 naraz.

:::warning
Ta komenda przydaje się tylko z akcją „**Wyrzucaj dołączających**”. Jeśli zaproszenia są zablokowane, Discord nikogo nie wpuści. Przy akcji captchy użyj [obejścia captchy](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Odrzucanie zbyt nowych kont {#minage}

Rajdy często używają kont założonych tego samego dnia. Możesz je odrzucać przez cały rok, nie tylko podczas fali.

<FeatureCard icon="Calendar" title="Minimalny wiek konta" to="/docs/features/onboarding#minage">

Wybierz wymagany wiek i to, co dzieje się ze zbyt młodymi kontami: wyrzucenie, kwarantanna do wymaganego wieku albo oczekiwanie za captchą.

</FeatureCard>

### Zezwolenie na nowe konto {#bypass-minage}

<Command name="/bypass minage [user]" />

Wszystko wyjaśnia [obejście minimalnego wieku](./onboarding.md#bypass-minage).

## Najczęstsze pytania {#faq}

### Mój serwer Discord jest rajdowany, co robić?

Natychmiast włącz tryb rajdu komendą `/raidmode`, aby zatrzymać dołączenia. Jeśli rajderzy, którzy już weszli, spamują, zablokuj zaatakowane kanały komendą [`/lock`](./channel-lock.md) albo przełącz [DISCON](./discon.md) na poziom 1, aby odebrać `@everyone` prawo pisania. Gdy się uspokoi, zbanuj pozostałe konta i napraw dotknięte kanały lub role dzięki [kopiom zapasowym](./backup.md).

### Jak chronić serwer Discord przed rajdami?

Włącz Auto RaidMode, wymagaj [minimalnego wieku konta](./onboarding.md#minage) i dodaj [captchę](./captcha.md) przy wejściu. [Anti-spam](./anti-spam.mdx) zajmie się wiadomościami tych, którzy mimo to przejdą.

### Czy anti-raid RaidProtect jest darmowy?

Tak. Automatyczne wykrywanie, komenda `/raidmode`, blokowanie zaproszeń i obie akcje captchy są darmowe. Tylko akcja „**Wyrzucaj dołączających**” jest zarezerwowana dla serwerów [Premium](/premium).

### Tryb rajdu włączył się bez rajdu, jak tego uniknąć?

Wielu członków dołączyło w tym samym czasie, na przykład po ogłoszeniu. Zatrzymaj go komendą `/raidmode`, a potem zwiększ [liczbę dołączeń](#threshold) w ustawieniach Auto RaidMode.

### Jaka jest różnica między anti-raidem a anti-spamem?

Anti-raid pilnuje **dołączeń**: zatrzymuje falę kont wchodzących na serwer. [Anti-spam](./anti-spam.mdx) pilnuje **wiadomości**: karze członka, który wysyła ich za dużo.

### Czy RaidMode włącza się automatycznie?

Tak. Domyślnie włączamy tryb rajdu, gdy 10 użytkowników dołączy do Twojego serwera w 10 sekund. Ten próg można zmienić w ustawieniach Auto RaidMode.

### Co RaidMode robi z nowo przybyłymi?

To zależy od wybranej akcji: blokowanie zaproszeń (domyślnie), wyrzucanie dołączających ([Premium](/premium)), wysyłanie ich do captchy albo kazanie im czekać za wstrzymaną captchą do końca fali.

### Jak włączyć RaidMode ręcznie?

Użytkownik z uprawnieniem do wyrzucania członków wykonuje komendę `/raidmode`. Na kanale logów pojawia się wtedy wiadomość o włączeniu, a wybrana akcja jest stosowana wobec nowo przybyłych.

### Czy RaidMode wyłącza się sam?

Tak. Wyłącza się po czasie wybranym w `/raidmode`, a w razie braku po czasie Auto RaidMode (domyślnie 5 minut, maksymalnie 24 godziny). Możesz zatrzymać go wcześniej tą samą komendą.

### Czy trzeba włączyć Społeczność Discorda?

Tylko dla akcji „**Zablokuj zaproszenia**”, która korzysta z zamykania zaproszeń przez Discord. Akcje „**Wyrzucaj dołączających**”, „**Wyślij do captchy**” i „**Captcha wstrzymana na czas rajdu**” działają bez niej.

### Czy można pozwolić prawowitemu członkowi dołączyć podczas rajdu?

Tak, komendą `/bypass raid [user]`, gdy akcją jest „**Wyrzucaj dołączających**”: członek ma wtedy 10 minut na dołączenie bez wyrzucenia (maksymalnie 7 użytkowników z obejściem naraz). Przy akcjach captchy użyj `/bypass captcha [user]`.
