---
title: Logi serwera
description: "Logi RaidProtect śledzą wszystko, co dzieje się na Twoim serwerze Discord: kanały, role, członków, wiadomości, kanały głosowe, emoji i reakcje, z autorem każdej akcji."
---

**Logi serwera** zachowują ślad tego, co dzieje się na Twoim serwerze: kto utworzył kanał, zmienił rolę, usunął wiadomość albo rozłączył członka z kanału głosowego. Każdy log zaczyna się od autora („@moderator utworzył kanał #ogólny.”) i pokazuje stan przed zmianą i po niej.

## ⚙️ Konfiguracja logów {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Moderacja**”.
3. Kliknij „**Skonfiguruj**” obok „**Logi serwera**”.
4. Wybierz kanał dla każdej rodziny. [Format logów](#format) ustawisz u góry tego samego ekranu.

Otwórz rodzinę, aby ustawić jej typy, za pomocą dwóch list:

- **Wysyłane typy**: odznacz typ, aby nie był już nigdzie wysyłany.
- **Typy na innym kanale**: nadaj typowi osobny kanał. Typ bez osobnego kanału trafia na kanał swojej rodziny.

**Limity:** 3 różne kanały logów w wersji darmowej, 15 z [Premium](/pl/premium). Bez Premium logi dostają tylko 3 pierwsze kanały: pozostałe są wstrzymane, a ich ustawienia zostają zachowane.

Logi samego RaidProtect (kanały „**Ogólne**”, „**Moderacja**” i „**Captcha**”) ustawia się osobno, w zakładce „**Narzędzia**” > „**Logi RaidProtect**”: zobacz [logi moderacji](./moderation.mdx#logs).

## 📚 Rodziny logów {#families}

| Rodzina | Co jest rejestrowane |
| --- | --- |
| **Techniczna (serwer, kanały i role)** | Zmiany serwera. Kategorie, kanały, kanały głosowe i wątki: utworzone, zmienione, usunięte, dołączone, opuszczone lub z usuniętym członkiem, łącznie z uprawnieniami, a także nowa kolejność kanałów (z przeniesionymi kanałami, co najwyżej 15). Role (i ich nowa kolejność) oraz webhooki. Dodane lub usunięte boty wraz z ich rolą, integracje, reguły AutoMod Discorda (z dodanymi lub usuniętymi słowami i wyrażeniami) oraz zaplanowane wydarzenia. Członkowie zainteresowani wydarzeniem są dostępni tylko w [Premium](/pl/premium). |
| **Członkowie** | Dołączenia (z wiekiem konta) i wyjścia (z datą dołączenia i rolami), utworzone lub usunięte zaproszenia, zaakceptowany regulamin, dodane lub usunięte role, pseudonimy, awatary, usunięci nieaktywni członkowie i boosty. |
| **Wiadomości** | Usunięte wiadomości, z informacją, kto je usunął, edytowane wiadomości, usunięcia zbiorcze, wiadomości przypięte lub odpięte. |
| **Głos** <span className="badge-premium">Premium</span> | Dołączenia, wyjścia z czasem trwania sesji, zmiany kanału, mikrofon, dźwięk, kamera i udostępnianie ekranu. Akcje staffu (wyciszenie, ogłuszenie, przeniesienie, rozłączenie) są osobno, z ich autorem. Sceny rozpoczęte, zmienione lub zakończone oraz członkowie, którzy zabierają głos lub podnoszą rękę. |
| **Emoji i reakcje** | Emoji, naklejki i dźwięki soundboardu: utworzone, zmienione lub usunięte. Obraz emoji wyświetla się obok logu, gdy zostanie ono utworzone lub zmienione. Dodane lub usunięte reakcje są dostępne tylko w [Premium](/pl/premium) i domyślnie odznaczone. |

Edytowana wiadomość pokazuje stan przed zmianą i po niej. W długiej wiadomości wyświetlane są tylko zmienione linie.

Członkowie wspomniani w logu są wyświetlani z nazwą, nawet jeśli nie widzą kanału logów albo właśnie opuścili serwer. Nigdy nie dostają powiadomienia. Zaproszenia są wyświetlane jako kod, a nie jako klikalny link.

Gdy autor akcji podał **powód** (widoczny w dzienniku zdarzeń Discorda), pojawia się on w logu. Logi związane z rolą mają przycisk „**Rola**”, który otwiera jej kartę [`/roleinfo`](./utilities.mdx#roleinfo), logi związane z kanałem lub wątkiem mają przycisk „**Kanał**” prowadzący do [`/channel info`](./utilities.mdx#channel-info), a logi związane z emoji mają przycisk „**Emoji**” prowadzący do [`/emojis info`](./utilities.mdx#emojis-info).

Wiadomości usunięte przez samego RaidProtect (anti-spam, HoneyPot, anti-scam, `/clear`) zostają w logach danego modułu, bez duplikatów. Gdy RaidProtect usuwa wiadomość bez kary, na przykład podczas [zwłoki przed karą w HoneyPot](./honeypot.md#grace), log usuniętej wiadomości kończy się przyczyną: `Honeypot (czas karencji przed sankcją)`.

## 🎨 Format logów {#format}

Wybierz format w „**Format logów**”, u góry ekranu logów serwera.

| Format | Wyświetlanie |
| --- | --- |
| **Domyślny** | Godzina, ikona, wzmianki z nazwami, potem szczegóły. |
| **Ramka** | Kolorowa ramka na każdy log, z tytułem i szczegółami. |
| **Kompaktowy** <span className="badge-premium">Premium</span> | Jedna linia na log: godzina, ikona i wzmianki. |

Serwer, który traci Premium, wraca do formatu Domyślny. Jego wybór zostaje zachowany na wypadek powrotu.

## 🔘 Przyciski logów {#buttons}

W zależności od typu logu dołączane są przyciski: „**Zobacz kanał**”, „**Zobacz wiadomość**”, „**Zobacz wydarzenie**”, „**Zobacz emoji**” (linki) oraz „**Informacje o członku**”. „**Informacje o członku**” otwiera kartę moderacji członka ([`/modview`](./moderation.mdx)) w oknie, które odtwarza jej teksty; pole „**Wyślij mi pełną kartę z jej akcjami**” na dole okna odsyła całą kartę na czat, razem z jej przyciskami. Trzeba mieć dostęp do komendy `/modview`.

## 💾 Wiadomości w pamięci {#cache}

Aby odzyskać treść usuniętej wiadomości, RaidProtect przechowuje ostatnie wiadomości w pamięci: **30 minut** w wersji darmowej, **24 godziny** z [Premium](/pl/premium). Po tym czasie log informuje, że treść nie została zachowana. To samo okno obowiązuje dla [`/snipe`](./moderation.mdx#snipe), części snipe w `/modview` i pola „**Wiadomości na serwerze**” w [zgłoszeniach](./reports.md).

W Premium załączniki usuniętych wiadomości są również kopiowane do logu (10 MB na plik, 100 MB na serwer, najstarsze są zastępowane jako pierwsze).
