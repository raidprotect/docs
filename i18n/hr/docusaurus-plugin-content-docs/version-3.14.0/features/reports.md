---
title: Prijave
description: "RaidProtectov sustav prijava omogućuje vašoj zajednici da prijavi sumnjive sadržaje i članove, uz jasno upravljanje za vaše moderatore."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

RaidProtectov sustav prijava omogućuje vašoj zajednici da u nekoliko klikova prijavi vašim moderatorima svaku sumnjivu poruku ili člana, desnim klikom, namjenskim gumbom ili naredbom `/report`. Može se podesiti tako da vaš tim što učinkovitije obrađuje prijave.

## ❓ Kako funkcioniraju prijave? {#working}
Članovi mogu prijaviti sadržaj na 4 glavna načina.

1. **Desni klik na poruku**
Član može desnim klikom kliknuti poruku za koju smatra da krši pravila, odabrati **`Aplikacije`**, a zatim kliknuti **`Prijavi poruku`**. Otvara se prozor u kojem navodi razlog prijave.

2. **Desni klik na profil**
Na isti način član može desnim klikom kliknuti profil koji smatra problematičnim, odabrati **`Aplikacije`**, a zatim kliknuti **`Prijavi korisnika`**. Otvara se prozor u kojem može navesti što prijavljuje (profilna slika, korisničko ime, biografija, aktivnost u glasovnom kanalu, aktivnost u privatnim porukama) i razlog. Prozor nudi i „**Poruke na poslužitelju**“: nit prijave tada preuzima posljednje poruke kanala, **uključujući obrisane poruke** (označene kao obrisane, a prijavljeni član podebljano), unutar razdoblja [poruka u memoriji](./logs.md#cache) (30 minuta, 24 sata uz Premium).

3. **Gumb na informativnoj ploči**
Ako je funkcija „Prijave“ uključena na [informativnoj ploči (`/display public`)](./display.mdx), gumb „**Prijavi člana**“ dostupan je izravno ispod ploče i omogućuje članovima da brzo prijave korisnika.

4. **Slash naredba**
Članovi mogu prijaviti korisnika i naredbom **`/report`** u bilo kojem kanalu poslužitelja.

Koristite naredbu: ```/report (member)```

Zamijenite `(member)` željenim korisnikom. Razlog se zatim upisuje u prozoru, kao kod desnog klika na profil.

:::info
Uključivanje prijava uključuje i [predmemoriranje poruka](./moderation.mdx#snipe): RaidProtect čuva poruke u memoriji 30 minuta (24 sata uz [Premium](/hr/premium)) kako bi prijavljeni sadržaj priložio upozorenju.
:::

## 🚩 Podešavanje prijava {#config}

Prijave stižu u **kanal prijava**. Ako ga ne odaberete, šalju se u vaš opći kanal zapisnika. Sve postavke nalaze se na jednom zaslonu:

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pokraj „**Prijave**“.
4. Kliknite „**Uključi**“ desno od naslova zaslona kako biste uključili sustav prijava.

<Settings start="reports" />

### Podešavanje kanala {#config-channel}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pokraj „**Prijave**“.
4. Kliknite „**Uredi**“ pokraj „**Primanje prijava**“.
5. U prozoru odaberite željeni kanal (_npr. #prijave ili #reports_) ili označite „**Stvori kanal umjesto mene**“ kako bi RaidProtect stvorio privatni kanal `prijave`.

Ako ne odaberete nijedan kanal ili odaberete kanal zapisnika, prijave prate vaš opći kanal zapisnika.

<SettingsModal name="reportChannel" />

### Podešavanje uloge za obavijesti {#config-role}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pokraj „**Prijave**“.
4. Kliknite „**Uredi**“ pokraj „**Uloga za obavijesti**“.
5. U prozoru odaberite željenu ulogu (_npr. @Moderator ili @Obavijesti o prijavama_) ili označite „**Drugo spominjanje**“: `@everyone`, `@here` ili „**Stvori ulogu umjesto mene**“ (RaidProtect stvara ulogu `Nova prijava`).

Bez podešene uloge spominje se `@here`.

<SettingsModal name="reportRole" />

:::warning
Kanal mora biti rezerviran za moderatore i administratore kako bi se prijave ispravno obrađivale.
:::

### Grupiranje prijava {#group}

Prekidač „**Grupiranje**“ određuje kako se prikazuje više prijava protiv istog člana:

- **Uključeno** *(zadano)*: prijave protiv istog člana grupiraju se u jedno upozorenje.
- **Isključeno**: svaka prijava stvara vlastito zasebno upozorenje.

Kliknite „**Uključi**“ ili „**Isključi**“ pokraj „**Grupiranje**“ na zaslonu Prijave.

<a id="config-notify"></a>

### Obavijest podnositelju {#notify}

Gumb „**Uredi**“ pokraj „**Obavijest podnositelju**“ otvara prozor u kojem birate što član koji je podnio prijavu prima u privatnoj poruci nakon što je njegova prijava obrađena:

| Razina | Učinak |
|---|---|
| **Isključeno** | Podnositelji ne primaju nikakvu obavijest. |
| **Samo obrada** *(zadano)* | Podnositelju se javlja da je njegova prijava obrađena. |
| **S ishodom** | Javlja se je li prijava prihvaćena ili odbijena. |
| **S moderatorom** | Javlja se i koji je moderator obradio prijavu. |

Podnositelj prima samo jednu poruku po prijavi, čak i ako je grupirana s drugima.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Uloga od povjerenja <span className="badge-premium">Premium</span> {#trusted-role}

„**Uloga od povjerenja**“ omogućuje vašim najpouzdanijim članovima da odmah djeluju u hitnom slučaju: kad član s tom ulogom podnese prijavu, može označiti opciju „**Preventivna radnja**“ kako bi prijavljenom korisniku dao **preventivno privremeno isključivanje od 24 sata**, dok moderator ne obradi prijavu.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pokraj „**Prijave**“.
4. Kliknite „**Uredi**“ pokraj „**Uloga od povjerenja**“.
5. U prozoru odaberite ulogu ili označite „**Stvori ulogu umjesto mene**“ (RaidProtect stvara ulogu `Pouzdani podnositelj`). Ostavite polje prazno kako biste isključili ulogu od povjerenja.

Kako radi preventivno privremeno isključivanje:

- Preventivno privremeno isključivanje je **tiho**: prijavljeni korisnik ne prima privatnu poruku dok moderator ne potvrdi sankciju.
- Njegov je razlog „**Preventivna sankcija:**“, iza čega slijedi razlog prijave.
- Ako se prijava odnosi na poruku, ona se briše.
- Upozorenje se označava kao hitno: ispred spominjanja stoji „**🛑 Hitna prijava**“.
- Sankcija je vezana uz prijavu: moderator koji je obrađuje može je potvrditi ili poništiti.

:::info
Ova je funkcija rezervirana za [**Premium**](/hr/premium) poslužitelje.
:::

### Reputacija podnositelja {#bad-reporters}

Gumb „**Uredi**“ pokraj „**Lažni podnositelji**“ otvara prozor „**Reputacija podnositelja**“, koji omogućuje djelovanje na članove čije se prijave redovito odbijaju:

- **Prag**: broj odbijenih prijava prije radnje (3, 5, 6, 10 ili 15; zadano „**Isključeno**“).
- **Razdoblje**: razdoblje izračuna (7, 14, 30, 60 ili 90 dana; zadano 30 dana).
- **Radnja** nakon što se prag dosegne:
  - „**Obavijestiti moderatore**“ *(zadano)*: šalje se upozorenje s gumbom „**Blokiraj prijave**“ i gumbom za sankciju (npr. „**Upozori podnositelja**“).
  - „**Automatski blokirati**“: član više ne može slati prijave.
  - „**Automatski sankcionirati**“: primjenjuje se podešena sankcija.
  - „**Blokirati i sankcionirati**“: spaja prethodne dvije radnje.
- **Sankcija**: sankcija koja se primjenjuje na lažnog podnositelja (zadano Upozorenje, Privremeno isključivanje, Mute, Izbacivanje ili Ban).

<SettingsModal name="reportBad" />

:::info
Bez podešene [uloge za mute](./sanctions.mdx#mute) sankcija Mute pretvara se u privremeno isključivanje.
:::

:::tip
Člana možete i ručno blokirati za prijave u bilo kojem trenutku [naredbom `/block`](./utilities.mdx#block).
:::

## Upravljanje prijavama {#manage}

Svaka prijava stiže u podešeni kanal kao upozorenje s nekoliko radnji:

- **🙋 Preuzmi:** Kliknite „**Preuzmi**“ kako biste drugim moderatorima naznačili da se bavite ovom prijavom. Gumb tada postaje „**Preuzeto**“.

- **✅ Riješeno:** Ako je prijava opravdana, ali nije potrebna nikakva sankcija (stvar je riješena na drugi način: opomena, poruku je obrisao njezin autor...), kliknite „**Riješeno**“. Prijava se označava kao prihvaćena, bez sankcioniranja prijavljenog korisnika. Za sankcioniranje radije koristite izbornik „**Sankcioniraj ovog člana…**“ u nastavku.

- **❌ Odbij:** Ako prijava nije opravdana, kliknite „**Odbij**“. Odbijanja se broje za [reputaciju podnositelja](#bad-reporters).

- **⚖️ Sankcioniraj:** Izbornik „**Sankcioniraj ovog člana…**“, dostupan nakon što je prijava preuzeta, omogućuje da prijavljenom korisniku izravno primijenite sankciju, bez napuštanja kanala prijava.

Kad je [grupiranje](#group) uključeno, sljedeće prijave protiv istog člana dodaju se postojećem upozorenju (na primjer „**3 poruke i 1 profil prijavilo 2 korisnika**“) umjesto da stvaraju novo.

:::note
Pobrinite se da su vaši moderatori dobro uvježbani za korištenje ove funkcije i potaknite svoje aktivne članove da je koriste odgovorno!
:::

## Često postavljana pitanja {#faq}

### Kako prijaviti člana ili poruku?

Član može desnim klikom kliknuti poruku ili profil, odabrati „Aplikacije“, a zatim „Prijavi poruku“ ili „Prijavi korisnika“. Može se poslužiti i gumbom informativne ploče ili naredbom `/report (member)` u bilo kojem kanalu: razlog se zatim upisuje u prozoru.

### Kamo stižu prijave?

Šalju se u kanal prijava koji podesite ili, ako ga nema, u vaš opći kanal zapisnika. Taj kanal mora biti rezerviran za moderatore i administratore kako bi se prijave ispravno obrađivale.

### Koja se uloga spominje uz svaku prijavu?

Uloga za obavijesti koju podesite ili `@everyone`. Bez postavke RaidProtect spominje `@here`.

### Kako ograničiti lažne prijave?

Postavka „Lažni podnositelji“ djeluje na članove čije se prijave redovito odbijaju. Određujete prag i razdoblje izračuna, a zatim radnju: obavijestiti moderatore, blokirati prijave, sankcionirati ili oboje. Člana možete i ručno blokirati [naredbom `/block`](./utilities.mdx#block).
