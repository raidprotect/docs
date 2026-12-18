---
title: HoneyPot
description: "HoneyPot RaidProtect to antyspamowy kanał-pułapka, który automatycznie wykrywa i karze przejęte konta oraz spamboty na Twoim serwerze Discord."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

**HoneyPot** (kanał-pułapka) RaidProtect to funkcja antyspamowa: kanał, w którym **[nikt nie powinien pisać](/pl/learn/honeypot-warming)**. Prawdziwi członkowie wiedzą, że tego kanału trzeba unikać, więc piszą w nim tylko **[przejęte konta](/pl/learn/token-grabber)** lub spamboty. RaidProtect karze je automatycznie.

:::info
**ScamLens masz już domyślnie.** Antyoszukańczy [ScamLens](./scam-images.md) działa na Twoim serwerze bez żadnej konfiguracji: wyspecjalizowany w **obrazach z oszustwami**, wykrywa je, usuwa i karze przejęte konto z bardzo dużą skutecznością. W przypadku oszustw z obrazami ScamLens w zupełności wystarcza. HoneyPot przyda się głównie wtedy, gdy chcesz maksymalnego bezpieczeństwa i blokować **inne rodzaje spamu**: spam linkami, rajdy tekstowe, boty.
:::

## ❓ Jak to działa? {#working}

Gdy włączysz HoneyPot, RaidProtect tworzy kanał tekstowy **na samej górze serwera**, z wyraźną nazwą wybraną losowo. Ten kanał ma trzy cechy:
- **Każdy może w nim pisać**, także członkowie, którzy nie przeszli jeszcze captchy, i ci, którzy mają [rolę Jail](./sanctions.mdx#jail). Jest to celowe: przejęte konto lub bot nie może ominąć pułapki.
- **Wiadomość ostrzegawcza** („NIE WYSYŁAJ TUTAJ ŻADNYCH WIADOMOŚCI”) jest publikowana przy tworzeniu kanału, razem z przyciskiem „**Translate**”, żeby każdy mógł ją przeczytać w swoim języku.
- **Licznik oznaczonych kont** pojawia się jako przycisk obok „**Translate**” od pierwszego złapanego konta.

Gdy tylko członek napisze w tym kanale:
- RaidProtect nakłada **wybraną przez Ciebie karę** (ban, softban, wyrzucenie, timeout, jail lub wyciszenie), nie wysyłając mu wiadomości prywatnej.
- **Wiadomości wysłane przez tego członka w ciągu ostatnich 10 minut** są usuwane na całym serwerze, żeby zatrzymać spam, jeśli zdążył już trafić na inne kanały.
- Działanie zostaje dodane do logów automatycznej moderacji (powód: *Spam z przejętego konta użytkownika*).

Jeśli wybierzesz [zwłokę przed karą](#grace), członek ma najpierw szansę zgłosić, że to była pomyłka.

## 🛠️ Konfiguracja HoneyPot {#config}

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

### Wybór kary {#sanction}

Domyślnie HoneyPot nakłada **Softban**. W selektorze „**Nakładana kara**” dostępnych jest kilka [kar](/pl/learn/discord-sanctions):

| Kara | Efekt | Dostępność |
|---|---|---|
| **Ban** | Usuwa członka z serwera i kasuje jego ostatnie wiadomości. Tymczasowy (domyślnie 1 dzień). | Za darmo |
| **Softban** | Banuje, a potem odbanowuje: wiadomości zostają usunięte, ale członek może wrócić | Za darmo |
| **Wyrzucenie** | Usuwa członka z serwera, który może swobodnie wrócić | Premium |
| **Timeout** | Uniemożliwia członkowi pisanie przez wybrany czas (maks. 28 dni) | Premium |
| **Jail** | Nadaje [rolę Jail](./sanctions.mdx#jail) skonfigurowaną na Twoim serwerze | Premium |
| **Wyciszenie** | Nadaje [rolę Mute](./sanctions.mdx#mute) skonfigurowaną na Twoim serwerze | Premium |

W przypadku kar czasowych (Ban, Timeout, Jail, Wyciszenie) wybierz czas w selektorze „**Czas trwania**” (domyślnie 1 dzień) albo „**Wartość własna**”, żeby wpisać własny (na przykład `5m`, `1h`, `2d`; minimum 1 minuta). Selektor jest wyszarzony dla Softbana i Wyrzucenia, które nie mają czasu trwania.

Propozycje w selektorze zależą od kary:

| Kara | Proponowane wartości |
|---|---|
| **Ban** | Permanentnie, 1 dzień, 7 dni, 30 dni |
| **Jail** | Permanentnie, 1 godzina, 1 dzień, 7 dni |
| **Wyciszenie** | 5 minut, 1 godzina, 1 dzień, 7 dni |
| **Timeout** | 5 minut, 1 godzina, 1 dzień, 28 dni |

Ban i Jail mogą być **permanentne**: kara nie wygasa sama. Przy zmianie kary wybrany czas trwania zostaje zachowany, jeśli nadal jest możliwy (kara permanentna nie przechodzi na Timeout ani Wyciszenie, a Timeout nie przekracza 28 dni).

:::tip
**Softban** to dobry kompromis: czyści wiadomości i usuwa przejęte konto, ale prawowity właściciel może wrócić po zabezpieczeniu konta.
:::

:::info
Tylko **Ban** i **Softban** pozwalają Discordowi natywnie usunąć wiadomości przejętego konta **z całego serwera** za jednym razem.  
W przypadku pozostałych kar (Wyrzucenie, Timeout, Jail, Wyciszenie) RaidProtect usuwa wiadomości samodzielnie: są one zarezerwowane dla serwerów [Premium](/pl/premium).
:::

:::info
- **Jail** lub **Wyciszenie** bez skonfigurowanej roli zamienia się w **Timeout**. Selektor informuje o tym pod karą.
- Jeśli Twój serwer straci Premium, kara Premium wraca automatycznie do **Softbana** przy następnym uruchomieniu.
:::

### Zwłoka przed karą {#grace}

Członek działający w dobrej wierze może napisać w HoneyPot przez pomyłkę. **Zwłoka przed karą** daje mu czas, żeby to zgłosić, zanim zostanie ukarany.

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Ochrona**”.
3. Kliknij „**Konfiguruj**” obok „**HoneyPot**”.
4. W polu „**Zwłoka przed karą**” wybierz „**Natychmiastowa kara**” (domyślnie) albo „**Najpierw zapytaj, kara po**” 30 sekundach, 1 minucie, 2 minutach lub 5 minutach.

Przy ustawionej zwłoce:
- wiadomość jest **usuwana**, a członek jest **wspominany** w kanale-pułapce, z przyciskiem „**To pomyłka**”;
- tylko ten członek może kliknąć przycisk. Jeśli kliknie na czas, kara nie zostanie nałożona;
- jeśli nie kliknie przed końcem zwłoki, kara zostaje nałożona.

:::info
Spambot zazwyczaj wysyła ten sam tekst wszędzie. Konto, które wysyła **tę samą wiadomość** gdzie indziej, jest karane **od razu**, bez czekania.
:::

### Pomijani członkowie {#ignore}

W selektorze „**Pomijani członkowie**” możesz wybrać, **kto nie jest karany** za wiadomość w HoneyPot:
- „**Nikt (poza członkami, których nie można moderować)**” *(domyślnie)*: karani są wszyscy, także staff. Automatycznie oszczędzani są tylko członkowie, których bot nie może moderować (rola wyżej niż rola RaidProtect).
- „**Staff (Admin / Zarządzaj serwerem / Zarządzaj kanałami)**”: członkowie z uprawnieniem `Administrator`, `Zarządzaj serwerem` lub `Zarządzaj kanałami` nie są karani.
- „**Członkowie pomijani przez Anti-spam**”: RaidProtect wykorzystuje ponownie role i członków pomijanych przez [Anti-spam](./anti-spam.mdx#ignore). Jeśli ta lista jest pusta, pomijani są członkowie z uprawnieniem `Administrator`, `Zarządzaj serwerem` lub `Zarządzaj wiadomościami`.

:::info
W każdym przypadku RaidProtect **nigdy nie karze samego siebie ani innych botów**. Boty nie uruchamiają HoneyPot.
:::

## ℹ️ Komenda /honeypot {#command}

Komenda `/honeypot` otwiera bezpośrednio ekran konfiguracji HoneyPot, bez przechodzenia przez `/settings`. Wymaga uprawnienia `Zarządzaj serwerem`.

Użyj komendy: ```/honeypot```

## 🤝 HoneyPot i ScamLens, razem jest lepiej {#scamlens-combo}

RaidProtect ma już wbudowany **[ScamLens](./scam-images.md)**, który analizuje obrazy i usuwa te, które są znanymi oszustwami (krypto, fałszywe giveaway'e, fałszywe promocje kasyn).

Oba działają ręka w rękę:
- **ScamLens działa pierwszy.** Jeśli obraz wysłany w HoneyPot jest już znany, to ScamLens usuwa wiadomość i karze przejęte konto; kara HoneyPot nie jest nakładana dodatkowo. Jeśli ScamLens usunie wiadomość bez nakładania kary, HoneyPot karze od razu, bez [zwłoki](#grace).
- **HoneyPot przejmuje resztę**: nowe obrazy, które nie są jeszcze znane, spam linkami, masowe wzmianki, rajdy tekstowe, boty.
- **Każdy nowy obraz złapany przez HoneyPot wzbogaca ScamLens**, który będzie mógł go potem blokować na wszystkich chronionych serwerach.
- **ScamLens podąża za Twoim HoneyPot**: dopóki nie nadasz mu własnych ustawień, stosuje [karę i czas trwania](./scam-images.md#config) z Twojego HoneyPot.

ScamLens jest już domyślnie aktywny na Twoim serwerze. **Włączenie HoneyPot niczego nie psuje**: tylko uzupełnia to, co już działa, i pomaga RaidProtect lepiej chronić całą społeczność.

## Najczęstsze pytania {#faq}

### Czy HoneyPot się przydaje, skoro mam już ScamLens?

W przypadku oszustw z obrazami ScamLens w zupełności wystarcza: jest domyślnie aktywny i sam je wykrywa, usuwa i karze. HoneyPot przydaje się głównie do blokowania innych rodzajów spamu, takich jak spam linkami, rajdy tekstowe i boty.

### Jaką karę nakłada HoneyPot?

Domyślnie Softban. Możesz wybrać inną karę: Ban i Softban są darmowe, a Wyrzucenie, Timeout, Jail i Wyciszenie są zarezerwowane dla serwerów Premium. Ban z HoneyPot trwa domyślnie 1 dzień, a ten czas możesz zmienić.

### Członek napisał w HoneyPot przez pomyłkę, co robić?

Włącz zwłokę przed karą: wiadomość jest usuwana, członek jest wspominany i ma od 30 sekund do 5 minut na kliknięcie „To pomyłka”. Jeśli kliknie na czas, nie zostanie ukarany. Konto, które wysłało tę samą wiadomość gdzie indziej, jest natomiast karane od razu.

### Czy członkowie staffu są karani, jeśli napiszą w HoneyPot?

To zależy od opcji „Pomijani członkowie”. Domyślnie karani są wszyscy, także staff. RaidProtect nigdy nie karze samego siebie, a boty nigdy nie uruchamiają pułapki.

### Co się dzieje z wiadomościami konta złapanego przez HoneyPot?

Oprócz kary wiadomości wysłane przez tego członka w ciągu ostatnich 10 minut są usuwane na całym serwerze, żeby zatrzymać spam, jeśli zdążył już trafić na inne kanały.
