---
title: "Prijava na Discordu: neka vaši članovi dojavljuju"
heading: "Prijave: neka vas članovi upozore"
sidebar_label: Prijave
description: "Neka članovi na vašem Discord poslužitelju prijave poruku ili profil. Moderatori dobivaju upozorenje i obrađuju ga iz jednog kanala."
keywords: ["žalba", "prijaviti člana", "prijaviti poruku", "obavijestiti moderatore", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Vaši moderatori ne mogu stalno čitati sve kanale vašeg Discord poslužitelja, ali vaši članovi vide probleme. S **prijavama** RaidProtecta upozoravaju vaš tim na sumnjivu poruku ili člana desnim klikom, gumbom ili naredbom `/report`. Svako upozorenje stiže u kanal u kojem ga moderatori mogu obraditi i sankcionirati.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Čemu služi:** na jednom mjestu prima sve što članovi smatraju sumnjivim.
- <BotIcon name="ChannelText" />**Zadano:** upozorenja stižu u vaš opći kanal zapisnika i spominju `@here`.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Moderacija', 'Prijave']} />

</InBrief>

## <BotIcon name="Report" />Kako prijaviti poruku ili člana? {#working}

Kad su prijave [uključene](#config), vaši članovi imaju 4 načina. Nakon desnog klika ili naredbe otvara se prozor u koji upisuju razlog.

1. **Desni klik na poruku:** odaberite „**Aplikacije**“, zatim „**Prijavi poruku**“.
2. **Desni klik na profil:** odaberite „**Aplikacije**“, zatim „**Prijavi korisnika**“.
3. **Gumb na informativnoj ploči:** ako je značajka „Prijava“ uključena na [ploči `/display public`](./display.mdx), gumb „**Prijavi člana**“ prikazuje se izravno ispod ploče.
4. **Naredba `/report`:** može se upotrijebiti u bilo kojem kanalu poslužitelja.

<Command name="/report (member)" />

Zamijenite `(member)` željenim korisnikom.

### Što član može prijaviti {#content}

Za člana, prijavljenog desnim klikom na profil ili naredbom `/report`, prozor pita i što je problematično: profilna slika, korisničko ime, biografija, aktivnost u glasovnom kanalu ili aktivnost u privatnim porukama.

Nudi i „**Poruke na poslužitelju**“. Nit prijave tada preuzima posljednje poruke kanala, **uključujući obrisane**: označene su kao obrisane, a prijavljeni član prikazan je podebljano. RaidProtect seže onoliko daleko koliko i [poruke u memoriji](./logs.md#cache): 30 minuta ili 24 sata na <PremiumTag /> poslužitelju.

:::info
Uključivanjem prijava uključuje se i [spremanje poruka u memoriju](./moderation.mdx#snipe): zahvaljujući njemu prijavljeni sadržaj može se priložiti upozorenju.
:::

## <BotIcon name="Settings" />Podešavanje prijava {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pokraj „**Prijave**“.
4. Kliknite „**Uključi**“ desno od naslova zaslona kako biste uključili sustav prijava.

Sve postavke u nastavku nalaze se na ovom zaslonu.

<Settings start="reports" />

### Podešavanje kanala {#config-channel}

<SettingsPath to={['Moderacija', 'Prijave', 'Primanje prijava']} />

Kliknite „**Izmijeni**“, zatim odaberite željeni kanal (_npr. #prijave ili #reports_). Možete i označiti „**Stvori kanal umjesto mene**“ da RaidProtect stvori privatni kanal `prijave`.

Ako ne odaberete nijedan kanal ili odaberete kanal zapisnika, prijave prate vaš opći kanal zapisnika.

<SettingsModal name="reportChannel" />

:::warning
Kanal mora biti rezerviran za moderatore i administratore kako bi se prijave ispravno obrađivale.
:::

### Podešavanje uloge za obavijesti {#config-role}

<SettingsPath to={['Moderacija', 'Prijave', 'Uloga za obavijesti']} />

Kliknite „**Izmijeni**“, zatim odaberite ulogu koju treba spomenuti (_npr. @Moderator ili @Notifs reports_) ili označite „**Drugo spominjanje**“: `@everyone`, `@here` ili „**Stvori ulogu umjesto mene**“ (RaidProtect stvara ulogu `Nova prijava`).

Bez podešene uloge spominje se `@here`.

<SettingsModal name="reportRole" />

### Grupiranje prijava {#group}

<SettingsPath to={['Moderacija', 'Prijave', 'Grupiranje']} />

Kad se više prijava odnosi na istog člana, možete ih primati zajedno ili odvojeno. Kliknite „**Uključi**“ ili „**Isključi**“:

- **Uključeno** *(zadano)*: grupiraju se u jedno upozorenje. Sljedeće prijave dodaju se u njega, na primjer „**3 poruke & 1 profil prijavila su 2 korisnika**“.
- **Isključeno**: svaka prijava stvara svoje upozorenje.

<a id="config-notify"></a>

### Obavijest podnositelju {#notify}

<SettingsPath to={['Moderacija', 'Prijave', 'Obavijest podnositelju']} />

Kliknite „**Izmijeni**“ da odaberete što član koji je podnio prijavu prima u privatnoj poruci nakon što je prijava obrađena:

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

<SettingsPath to={['Moderacija', 'Prijave', 'Uloga od povjerenja']} />

<PremiumCard only compact>

„**Uloga od povjerenja**“ omogućuje vašim najpouzdanijim članovima da u hitnom slučaju odmah djeluju. Kad član s tom ulogom podnese prijavu, može označiti „**Preventivna radnja**“: prijavljeni korisnik dobiva **preventivni timeout od 24 sata** dok moderator ne obradi prijavu.

Kliknite „**Izmijeni**“, zatim odaberite ulogu ili označite „**Stvori ulogu umjesto mene**“ (RaidProtect stvara ulogu `Pouzdani podnositelj`). Ostavite polje prazno da isključite ulogu od povjerenja.

Kako radi preventivno privremeno isključivanje:

- Timeout je **tih**: prijavljeni korisnik ne prima privatnu poruku dok moderator ne potvrdi sankciju.
- Njegov je razlog „**Preventivna sankcija:**“, iza čega slijedi razlog prijave.
- Ako se prijava odnosi na poruku, ona se briše.
- Upozorenje se označava kao hitno: ispred spominjanja stoji „**🛑 Hitna prijava**“.
- Sankcija je vezana uz prijavu: moderator koji je obrađuje može je potvrditi ili poništiti.

</PremiumCard>

### Reputacija podnositelja {#bad-reporters}

<SettingsPath to={['Moderacija', 'Prijave', 'Lažni podnositelji']} />

Neki članovi prijavljuju pogrešno, iznova i iznova. Kliknite „**Izmijeni**“ da otvorite prozor „**Reputacija podnositelja**“ i odlučite što učiniti kad je previše njihovih prijava odbijeno:

| Postavka | Uloga | Vrijednosti | Zadano |
|---|---|---|---|
| **Prag** | Broj odbijenih prijava prije radnje | 3, 5, 6, 10 ili 15 | „**Isključeno**“ |
| **Razdoblje** | Razdoblje izračuna | 7, 14, 30, 60 ili 90 dana | 30 dana |
| **Radnja** | Što se događa kad se prag dosegne | Vidi u nastavku | „**Obavijestiti moderatore**“ |
| **Sankcija** | Sankcija primijenjena na lažnog podnositelja | Upozorenje, timeout, izbacivanje ili ban | Upozorenje |

Moguće radnje:

- „**Obavijestiti moderatore**“: šalje se upozorenje s gumbom „**Blokiraj prijave**“ i gumbom za sankciju (npr. „**Upozori podnositelja**“).
- „**Automatski blokirati**“: član više ne može slati prijave.
- „**Automatski sankcionirati**“: primjenjuje se podešena sankcija.
- „**Blokirati i sankcionirati**“: spaja prethodne dvije radnje.

<SettingsModal name="reportBad" />

Člana možete i sami u bilo kojem trenutku blokirati za prijave [naredbom `/block`](./utilities.mdx#block).

:::info
Ako vaš poslužitelj ima [ulogu Mute](./sanctions.mdx#mute), privremeno isključivanje dulje od vašeg [praga mutea](./sanctions.mdx#mute-threshold) ide preko te uloge.
:::

## <BotIcon name="Sanctions" />Obrada prijava {#manage}

Svaka prijava stiže u podešeni kanal kao upozorenje s nekoliko radnji:

- „**Preuzmi**“ javlja ostalim moderatorima da se vi bavite tom prijavom. Gumb tada postaje „**Preuzeto**“.
- „**Sankcioniraj ovog člana…**“ izbornik je dostupan kad se prijava preuzme. Izravno primjenjuje sankciju na prijavljenog korisnika, bez napuštanja kanala prijava.
- „**Riješeno**“ označava prijavu kao prihvaćenu, bez sankcioniranja prijavljenog korisnika. Upotrijebite ga ako je prijava opravdana, ali je situacija već riješena: opomena, poruku je obrisao autor...
- „**Odbij**“ odbacuje neopravdanu prijavu. Odbijanja se računaju za [reputaciju podnositelja](#bad-reporters).

:::note
Pobrinite se da vaši moderatori znaju koristiti ove radnje i potičite aktivne članove da prijavljuju odgovorno.
:::

## Često postavljana pitanja {#faq}

### Kako prijaviti člana ili poruku?

Član može desnim klikom kliknuti poruku ili profil, odabrati „**Aplikacije**“, a zatim „**Prijavi poruku**“ ili „**Prijavi korisnika**“. Može i upotrijebiti gumb na informativnoj ploči ili naredbu `/report (member)` u bilo kojem kanalu: razlog se zatim upisuje u prozoru.

### Kako dodati gumb za prijavu na Discord poslužitelj?

Izradite [informativnu ploču](./display.mdx) naredbom `/display public` i uključite značajku „Prijava“. Gumb „**Prijavi člana**“ prikazuje se ispod ploče, u kanalu po vašem izboru.

### Kamo stižu prijave?

Šalju se u kanal prijava koji podesite ili, ako ga nema, u vaš opći kanal zapisnika. Taj kanal mora biti rezerviran za moderatore i administratore kako bi se prijave ispravno obrađivale.

### Koja se uloga spominje pri svakoj prijavi?

Uloga za obavijesti koju podesite ili `@everyone`. Bez postavke RaidProtect spominje `@here`.

### Obavještava li se član koji prijavljuje o ishodu?

Da, zadano: nakon što je njegova prijava obrađena, prima privatnu poruku. Možete mu javiti i ishod te ime moderatora ili ne slati ništa, postavkom [Obavijest podnositelju](#notify).

### Mogu li se vidjeti obrisane poruke prijavljenog člana?

Da, ako se prijava odnosi na „**Poruke na poslužitelju**“: nit preuzima posljednje poruke kanala, uključujući obrisane, unutar 30 minuta (24 sata na [Premium](/premium) poslužitelju).

### Kako ograničiti lažne prijave?

Postavka „**Lažni podnositelji**“ djeluje na članove čije se prijave redovito odbijaju. Određujete prag i razdoblje izračuna, zatim radnju: obavijestiti moderatore, blokirati prijave, sankcionirati ili oboje. Člana možete blokirati i ručno [naredbom `/block`](./utilities.mdx#block).

### Jesu li prijave RaidProtecta besplatne?

Da. Samo su [uloga od povjerenja](#trusted-role) i produljenje memorije poruka na 24 sata rezervirani za [Premium](/premium) poslužitelje.
