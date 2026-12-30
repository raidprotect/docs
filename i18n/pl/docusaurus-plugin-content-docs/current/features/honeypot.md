---
title: "HoneyPot Discord: kanał-pułapka na spamerów"
heading: "HoneyPot: kanał-pułapka na spamerów"
sidebar_label: HoneyPot
description: "Utwórz kanał-pułapkę na serwerze Discord: przejęte konta i boty spamujące, które tam napiszą, dostają karę, a ich wiadomości są usuwane."
keywords: ["kanał pułapka", "pułapka na boty", "wabik", "garnek miodu"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Przejęte konto](/learn/token-grabber) lub bot spamujący często wysyła tę samą wiadomość na wszystkich kanałach serwera Discord. **HoneyPot** RaidProtect wykorzystuje to do ich złapania: to kanał-pułapka przeciw spamowi, w którym **[nikt nie powinien pisać](/learn/honeypot-warming)**. Twoi prawdziwi członkowie go omijają, a ci, którzy mimo to tam napiszą, są karani automatycznie.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Do czego służy:** łapanie [przejętych kont](/learn/hacked-account) i botów, które spamują linkami lub tekstem.
- <BotIcon name="Sanctions" />**Domyślnie:** po włączeniu stosuje natychmiastowy softban.
- <BotIcon name="Settings" />**Gdzie to ustawić:** <SettingsPath to={['Ochrona', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Jak działa kanał-pułapka? {#working}

Gdy włączysz HoneyPot, RaidProtect tworzy kanał tekstowy **na samej górze serwera**, z wyraźną nazwą wybraną losowo. Ten kanał ma trzy cechy:

- **Każdy może w nim pisać**, także członkowie, którzy nie przeszli jeszcze captchy, i ci, którzy mają [rolę Jail](./sanctions.mdx#jail). Jest to celowe: przejęte konto lub bot nie może ominąć pułapki.
- **Wiadomość ostrzegawcza** („NIE WYSYŁAJ TUTAJ ŻADNYCH WIADOMOŚCI”) jest publikowana przy tworzeniu kanału, razem z przyciskiem „**Translate**”, żeby każdy mógł ją przeczytać w swoim języku.
- **Licznik oznaczonych kont** pojawia się jako przycisk obok „**Translate**” od pierwszego złapanego konta.

Gdy tylko członek napisze w tym kanale:

1. RaidProtect stosuje **wybraną przez Ciebie karę** (ban, softban, wyrzucenie, timeout lub jail), bez wysyłania wiadomości prywatnej.
2. **Wiadomości wysłane przez tego członka w ciągu ostatnich 10 minut** są usuwane na całym serwerze, żeby zatrzymać spam, jeśli zdążył już trafić na inne kanały.
3. Działanie trafia do logów automatycznej moderacji (powód: *Spam z przejętego konta użytkownika*).

Jeśli wybierzesz [zwłokę przed karą](#grace), członek ma najpierw szansę zgłosić, że to była pomyłka.

## <BotIcon name="Settings" />Konfiguracja HoneyPot {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**HoneyPot**”.
4. Kliknij „**Włącz**” w prawym górnym rogu: RaidProtect tworzy kanał, ustawia uprawnienia i publikuje wiadomość ostrzegawczą.

<Settings start="honeypot" />

Po utworzeniu kanału możesz:

- **Odtworzyć kanał** (przycisk obok „**Kanał HoneyPot**”): usuwa stary kanał i tworzy nowy, z nową nazwą. Przydaje się, gdy podejrzewasz, że któryś członek udostępnił nazwę kanału-pułapki, żeby pomóc innym kontom go omijać.
- **Wyłączyć** (przełącznik w prawym górnym rogu): usuwa kanał i zatrzymuje funkcję.

:::warning Wymagane uprawnienia
RaidProtect potrzebuje uprawnień `Zarządzaj kanałami` i `Banuj członków`. Bez nich wyświetla się komunikat o błędzie, a przyciski pozostają wyszarzone.
:::

### Otwieranie ekranu komendą /honeypot {#command}

Komenda `/honeypot` otwiera ten ekran bezpośrednio, bez przechodzenia przez `/settings`.

<Command name="/honeypot" />

### Wybór kary {#sanction}

<SettingsPath to={['Ochrona', 'HoneyPot', 'Nakładana kara']} />

Domyślnie HoneyPot stosuje **Softban**. To dobry kompromis: czyści wiadomości i usuwa przejęte konto z serwera, ale jego prawowity właściciel może wrócić po zabezpieczeniu konta. Dostępne są też inne [kary](/learn/discord-sanctions):

| Kara | Skutek | Proponowane czasy | Dostępność |
|---|---|---|---|
| **Ban** | Wyklucza członka z serwera i usuwa jego ostatnie wiadomości. Tymczasowy (domyślnie 1 dzień). | Stały, 1 dzień, 7 dni, 30 dni | Bezpłatnie |
| **Softban** | Banuje, a potem odbanowuje: usuwa wiadomości, ale członek może wrócić | Brak | Bezpłatnie |
| **Wyrzucenie (Kick)** | Wyklucza członka, który może swobodnie wrócić | Brak | <PremiumTag /> |
| **Timeout** | Uniemożliwia członkowi pisanie przez wybrany czas (najwyżej 28 dni bez roli Mute) | 5 minut, 1 godzina, 1 dzień, 28 dni | <PremiumTag /> |
| **Jail** | Nadaje [rolę Jail](./sanctions.mdx#jail) skonfigurowaną na Twoim serwerze | Stały, 1 godzina, 1 dzień, 7 dni | <PremiumTag /> |

Przy karach czasowych wybierz czas w selektorze „**Czas trwania**” (domyślnie 1 dzień) albo „**Wartość własna**”, żeby wpisać własny (na przykład `5m`, `1h`, `2d`; minimum 1 minuta). Selektor jest wyszarzony dla Softbana i Wyrzucenia.

**Stały** Ban lub Jail nie wygasa sam. Jeśli zmienisz karę, wybrany czas zostaje zachowany, o ile nadal jest możliwy (kara stała nie przechodzi na Timeout).

Tylko **Ban** i **Softban** pozwalają Discordowi natywnie usunąć wiadomości przejętego konta **z całego serwera** za jednym razem.

<PremiumCard only>

W przypadku pozostałych kar (Wyrzucenie, Timeout, Jail) RaidProtect usuwa wiadomości samodzielnie.

</PremiumCard>

:::info Gdy kara się zmienia
- **Jail** bez skonfigurowanej roli zamienia się w **Timeout**. Selektor informuje o tym pod karą.
- Jeśli Twój serwer ma [rolę Mute](./sanctions.mdx#mute), timeout dłuższy niż Twój [próg mute](./sanctions.mdx#mute-threshold) przechodzi przez tę rolę.
- Jeśli Twój serwer straci Premium, kara Premium wraca automatycznie do **Softbana** przy następnym uruchomieniu.
:::

### Zwłoka przed karą {#grace}

<SettingsPath to={['Ochrona', 'HoneyPot', 'Zwłoka przed karą']} />

Członek w dobrej wierze może napisać w HoneyPot przez pomyłkę. **Zwłoka przed karą** daje mu czas, żeby to zgłosić, zanim zostanie ukarany. Wybierz „**Natychmiastowa kara**” (domyślnie) albo „**Najpierw zapytaj, kara po**” 30 sekundach, 1 minucie, 2 minutach lub 5 minutach.

Przy ustawionej zwłoce:

- wiadomość jest **usuwana**, a członek **wzmiankowany** na kanale-pułapce, z przyciskiem „**To pomyłka**”;
- tylko ten członek może kliknąć przycisk. Jeśli kliknie na czas, kara nie zostaje nałożona;
- jeśli nie kliknie przed końcem zwłoki, kara zostaje nałożona.

:::info
Spambot zazwyczaj wysyła ten sam tekst wszędzie. Konto, które wysyła **tę samą wiadomość** gdzie indziej, jest karane **od razu**, bez czekania.
:::

### Pomijani członkowie {#ignore}

<SettingsPath to={['Ochrona', 'HoneyPot', 'Pomijani członkowie']} />

Wybierz, **kto nie jest karany** za wiadomość w HoneyPot:

- „**Nikt (poza członkami, których nie można moderować)**” *(domyślnie)*: karani są wszyscy, także staff. Automatycznie oszczędzani są tylko członkowie, których bot nie może moderować (rola wyżej niż rola RaidProtect).
- „**Staff (Admin / Zarządzaj serwerem / Zarządzaj kanałami)**”: członkowie z uprawnieniem `Administrator`, `Zarządzaj serwerem` lub `Zarządzaj kanałami` nie są karani.
- „**Członkowie pomijani przez Anti-spam**”: RaidProtect wykorzystuje ponownie role i członków pomijanych przez [Anti-spam](./anti-spam.mdx#ignore). Jeśli ta lista jest pusta, pomijani są członkowie z uprawnieniem `Administrator`, `Zarządzaj serwerem` lub `Zarządzaj wiadomościami`.

W każdym przypadku RaidProtect **nigdy nie karze samego siebie ani innych botów**: boty nie uruchamiają HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot i ScamLens: kto za co odpowiada? {#scamlens-combo}

**[ScamLens](./scam-images.md)** to system RaidProtect przeciw oszustwom. Jest domyślnie aktywny na Twoim serwerze, bez żadnej konfiguracji: analizuje obrazy, usuwa te, które są znanymi oszustwami (krypto, fałszywe giveaway, fałszywe promocje kasyn) i karze przejęte konto, z bardzo wysoką skutecznością.

Przy oszustwach z obrazami ScamLens w zupełności więc wystarcza. HoneyPot go uzupełnia, jeśli chcesz maksymalnego bezpieczeństwa i blokady **innych rodzajów spamu**. Gdy działają oba:

- **ScamLens działa pierwszy.** Jeśli obraz wysłany w HoneyPot jest już znany, to ScamLens usuwa wiadomość i karze przejęte konto, a kara HoneyPot nie jest nakładana dodatkowo. Jeśli ScamLens usunie wiadomość bez kary, HoneyPot karze od razu, bez [zwłoki](#grace).
- **HoneyPot przejmuje resztę**: nowe obrazy, które nie są jeszcze znane, spam linkami, masowe wzmianki, rajdy tekstowe, boty.
- **Każdy nowy obraz złapany przez HoneyPot wzbogaca ScamLens**, który będzie mógł go potem blokować na wszystkich chronionych serwerach.
- **ScamLens podąża za Twoim HoneyPot**: dopóki nie nadasz mu własnych ustawień, stosuje [karę i czas trwania](./scam-images.md#config) z Twojego HoneyPot.

## Najczęstsze pytania {#faq}

### Jak zablokować boty spamujące na Discordzie?

Włącz HoneyPot w `/settings`, zakładka Ochrona: bot, który pisze na wszystkich kanałach, pisze też na kanale-pułapce i zostaje ukarany automatycznie. [Anti-spam](./anti-spam.mdx) zajmuje się członkami, którzy wysyłają za dużo wiadomości na innych kanałach, a [ScamLens](./scam-images.md) obrazami z oszustwami.

### Jak utworzyć kanał HoneyPot na Discordzie?

Nie musisz tworzyć kanału samodzielnie. Użyj komendy `/honeypot`, a potem kliknij „**Włącz**”: RaidProtect tworzy kanał-pułapkę na górze serwera, ustawia jego uprawnienia i publikuje w nim wiadomość ostrzegawczą.

### Czy HoneyPot jest bezpłatny?

Tak. Kanał-pułapka jest bezpłatny, z Softbanem lub Banem jako karą. Wyrzucenie, Timeout i Jail są zarezerwowane dla serwerów [Premium](/premium).

### Czy HoneyPot się przydaje, skoro mam już ScamLens?

W przypadku oszustw z obrazami ScamLens w zupełności wystarcza: jest domyślnie aktywny i sam je wykrywa, usuwa i karze. HoneyPot przydaje się głównie do blokowania innych rodzajów spamu, takich jak spam linkami, rajdy tekstowe i boty.

### Jaką karę stosuje HoneyPot?

Domyślnie Softban. Możesz wybrać inną karę: Ban i Softban są darmowe, a Wyrzucenie, Timeout i Jail są zarezerwowane dla serwerów Premium. Ban z HoneyPot trwa domyślnie 1 dzień, a ten czas możesz zmienić.

### Członek napisał w HoneyPot przez pomyłkę, co zrobić?

Włącz zwłokę przed karą: wiadomość jest usuwana, członek wzmiankowany i ma od 30 sekund do 5 minut na kliknięcie „**To pomyłka**”. Jeśli kliknie na czas, nie zostaje ukarany. Konto, które wysłało tę samą wiadomość gdzie indziej, jest za to karane od razu.

### Czy członkowie staffu są karani, jeśli napiszą w HoneyPot?

To zależy od opcji „**Pomijani członkowie**”. Domyślnie karani są wszyscy, także staff. RaidProtect nigdy nie karze samego siebie, a boty nigdy nie uruchamiają pułapki.

### Co się dzieje z wiadomościami konta złapanego przez HoneyPot?

Oprócz kary wiadomości wysłane przez tego członka w ciągu ostatnich 10 minut są usuwane na całym serwerze, żeby zatrzymać spam, jeśli zdążył już trafić na inne kanały.
