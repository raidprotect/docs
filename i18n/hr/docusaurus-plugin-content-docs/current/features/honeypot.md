---
title: HoneyPot
description: "RaidProtectov HoneyPot je antispam kanal-zamka koji automatski otkriva i sankcionira hakirane račune i spam botove na vašem Discord poslužitelju."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

RaidProtectov **HoneyPot** (kanal-zamka) antispam je funkcija: kanal u koji **[nitko ne smije pisati](/hr/learn/honeypot-warming)**. Pravi članovi znaju da taj kanal treba zaobići, pa u njega objavljuju samo **[hakirani računi](/hr/learn/token-grabber)** ili spam botovi, a RaidProtect ih automatski sankcionira.

:::info
**ScamLens već imate prema zadanim postavkama.** Anti-scam [ScamLens](./scam-images.md) aktivan je na vašem poslužitelju bez ikakvog podešavanja: specijaliziran je za **slike prijevara**, otkriva ih, briše i sankcionira ugroženi račun uz vrlo visoku pouzdanost. Za prijevare putem slika ScamLens je dakle sasvim dovoljan. HoneyPot je najkorisniji ako želite maksimalnu sigurnost i blokiranje **drugih vrsta spama**: spama poveznicama, tekstualnih raidova, botova.
:::

## ❓ Kako radi? {#working}

Kad uključite HoneyPot, RaidProtect stvara tekstualni kanal **na samom vrhu vašeg poslužitelja**, s jasnim nasumično odabranim nazivom. Taj kanal ima tri svojstva:
- **Svi mogu pisati u njega**, uključujući članove koji još nisu prošli captchu i one koji imaju [ulogu Jail](./sanctions.mdx#jail). To je namjerno: hakirani račun ili bot ne smije moći zaobići zamku.
- Pri stvaranju kanala objavljuje se **poruka upozorenja** („NE ŠALJITE PORUKE OVDJE“) s gumbom „**Translate**“ kako bi je svatko mogao pročitati na svojem jeziku.
- **Brojač označenih računa** pojavljuje se kao gumb pored gumba „**Translate**“ čim se uhvati prvi račun.

Čim član objavi poruku u tom kanalu:
- RaidProtect primjenjuje **sankciju koju ste odabrali** (ban, softban, izbacivanje, privremeno isključivanje, jail ili mute), bez slanja privatne poruke članu.
- **Poruke koje je taj član poslao u zadnjih 10 minuta** brišu se na cijelom poslužitelju kako bi se zaustavio spam ako se već proširio na druge kanale.
- Radnja se dodaje u zapisnike automatske moderacije (razlog: *Spam s ugroženog korisničkog računa*).

Ako ste odabrali [rok prije sankcije](#grace), član najprije ima priliku reći da je to bila pogreška.

## 🛠️ Postavljanje HoneyPota {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**“.
3. Kliknite „**Podesi**“ pored „**HoneyPot**“.
4. Kliknite „**Uključi**“ gore desno: RaidProtect stvara kanal, podešava dopuštenja i objavljuje poruku upozorenja.

<Settings start="honeypot" />

Kad je kanal stvoren, možete:
- **Ponovno stvoriti kanal** (gumb pored „**Kanal HoneyPot**“): briše stari kanal i stvara novi s novim nazivom. Korisno ako mislite da je neki član podijelio naziv kanala-zamke kako bi drugim računima pomogao da ga izbjegnu.
- **Isključiti** (prekidač gore desno): briše kanal i zaustavlja funkciju.

:::warning Potrebna dopuštenja
RaidProtectu su potrebna dopuštenja `Upravljanje kanalima` i `Zabrana članova`. Bez njih se prikazuje okvir s pogreškom, a gumbi ostaju zasivljeni.
:::

### Odabir sankcije {#sanction}

Prema zadanim postavkama HoneyPot primjenjuje **Softban**. U izborniku „**Primijenjena sankcija**“ dostupno je više [sankcija](/hr/learn/discord-sanctions):

| Sankcija | Učinak | Dostupnost |
|---|---|---|
| **Ban** | Uklanja člana s poslužitelja i briše njegove nedavne poruke. Privremeno (prema zadanim postavkama 1 dan). | Besplatno |
| **Softban** | Banira pa odbanira: poruke se brišu, ali se član može vratiti | Besplatno |
| **Izbacivanje (Kick)** | Uklanja člana, koji se može slobodno vratiti | Premium |
| **Privremeno isključivanje** | Sprječava člana da govori tijekom odabranog vremena (najviše 28 dana) | Premium |
| **Jail** | Daje [ulogu Jail](./sanctions.mdx#jail) podešenu na vašem poslužitelju | Premium |
| **Mute** | Daje [ulogu Mute](./sanctions.mdx#mute) podešenu na vašem poslužitelju | Premium |

Za sankcije s trajanjem (Ban, Privremeno isključivanje, Jail, Mute) odaberite trajanje u izborniku „**Trajanje**“ (prema zadanim postavkama 1 dan) ili „**Prilagođena vrijednost**“ za unos vlastitog (na primjer `5m`, `1h`, `2d`; najmanje 1 minuta). Izbornik je zasivljen za Softban i Izbacivanje, koji nemaju trajanje.

Ponuđene vrijednosti u izborniku ovise o sankciji:

| Sankcija | Ponuđene vrijednosti |
|---|---|
| **Ban** | Trajno, 1 dan, 7 dana, 30 dana |
| **Jail** | Trajno, 1 sat, 1 dan, 7 dana |
| **Mute** | 5 minuta, 1 sat, 1 dan, 7 dana |
| **Privremeno isključivanje** | 5 minuta, 1 sat, 1 dan, 28 dana |

Ban i Jail mogu biti **trajni**: sankcija se ne ukida sama od sebe. Pri promjeni sankcije odabrano se trajanje zadržava ako je i dalje moguće (trajna sankcija ne prelazi na Privremeno isključivanje ni Mute, a Privremeno isključivanje ostaje ispod 28 dana).

:::tip
**Softban** je dobar kompromis: čisti poruke i izbacuje hakirani račun, ali se zakoniti vlasnik može vratiti kad osigura svoj račun.
:::

:::info
Samo **Ban** i **Softban** omogućuju Discordu da izvorno obriše poruke hakiranog računa **posvuda na poslužitelju** odjednom.  
Kod ostalih sankcija (Kick, Privremeno isključivanje, Jail, Mute) poruke briše sam RaidProtect: one su rezervirane za [Premium](/hr/premium) poslužitelje.
:::

:::info
- **Jail** ili **Mute** bez podešene uloge postaje **Privremeno isključivanje**. Izbornik to navodi ispod sankcije.
- Ako vaš poslužitelj izgubi Premium, Premium sankcija automatski se vraća na **Softban** pri sljedećem aktiviranju.
:::

### Rok prije sankcije {#grace}

Član u dobroj vjeri može greškom pisati u HoneyPot. **Rok prije sankcije** daje mu vremena da to prijavi prije nego što bude sankcioniran.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**“.
3. Kliknite „**Podesi**“ pored „**HoneyPot**“.
4. U „**Rok prije sankcije**“ odaberite „**Odmah sankcionirati**“ (zadano) ili „**Najprije pitati, sankcija nakon**“ 30 sekundi, 1 minute, 2 minute ili 5 minuta.

S rokom:
- poruka se **uklanja**, a član se **spominje** u kanalu-zamci, uz gumb „**Bila je pogreška**“;
- samo taj član može kliknuti gumb. Ako klikne na vrijeme, sankcija se ne primjenjuje;
- ako nema klika prije isteka roka, sankcija se primjenjuje.

:::info
Spam bot obično posvuda objavljuje isti tekst. Račun koji **istu poruku** objavi i drugdje sankcionira se **odmah**, bez čekanja.
:::

### Zanemareni članovi {#ignore}

U izborniku „**Zanemareni članovi**“ možete odabrati **koga se ne sankcionira** zbog poruke u HoneyPotu:
- „**Nitko (osim članova koje nije moguće moderirati)**“ *(zadano)*: svi se sankcioniraju, čak i osoblje. Automatski se poštede samo članovi koje bot ne može moderirati (uloga viša od uloge RaidProtecta).
- „**Osoblje (Administrator / Upravljanje poslužiteljem / Upravljanje kanalima)**“: članovi s dopuštenjem `Administrator`, `Upravljanje poslužiteljem` ili `Upravljanje kanalima` ne sankcioniraju se.
- „**Članovi koje zanemaruje Antispam**“: RaidProtect ponovno koristi uloge i članove koje zanemaruje [Anti-spam](./anti-spam.mdx#ignore). Ako je taj popis prazan, zanemaruju se članovi s dopuštenjem `Administrator`, `Upravljanje poslužiteljem` ili `Upravljanje porukama`.

:::info
U svakom slučaju RaidProtect **nikad ne sankcionira sam sebe ni druge botove**. Botovi ne aktiviraju HoneyPot.
:::

## ℹ️ Naredba /honeypot {#command}

Naredba `/honeypot` izravno otvara zaslon za podešavanje HoneyPota, bez prolaska kroz `/settings`. Traži dopuštenje `Upravljanje poslužiteljem`.

Upotrijebite naredbu: ```/honeypot```

## 🤝 HoneyPot i ScamLens, zajedno su bolji {#scamlens-combo}

RaidProtect već integrira **[ScamLens](./scam-images.md)**, koji analizira slike i briše one koje su poznate prijevare (kripto, lažne nagradne igre, lažne promocije kockarnica).

Njih dvoje rade ruku pod ruku:
- **ScamLens je prvi na redu.** Ako je slika objavljena u HoneyPotu već poznata, ScamLens briše poruku i sankcionira ugroženi račun; sankcija HoneyPota ne primjenjuje se povrh toga. Ako ScamLens obriše poruku bez sankcije, HoneyPot odmah sankcionira, bez [roka](#grace).
- **HoneyPot preuzima** sve ostalo: nove slike koje još nisu poznate, spam poveznicama, masovna spominjanja, tekstualne raidove, botove.
- **Svaka nova slika koju uhvati HoneyPot obogaćuje ScamLens**, koji je zatim može blokirati na svim zaštićenim poslužiteljima.
- **ScamLens prati vaš HoneyPot**: dok mu ne date vlastitu postavku, primjenjuje [sankciju i trajanje](./scam-images.md#config) vašeg HoneyPota.

ScamLens je na vašem poslužitelju već aktivan prema zadanim postavkama. **Uključivanje HoneyPota ništa ne kvari**: samo dopunjuje ono što već postoji i pomaže RaidProtectu da bolje zaštiti cijelu zajednicu.

## Često postavljana pitanja {#faq}

### Je li HoneyPot koristan ako već imam ScamLens?

Za prijevare putem slika ScamLens je sasvim dovoljan: aktivan je prema zadanim postavkama te ih sam otkriva, briše i sankcionira. HoneyPot je najkorisniji za blokiranje drugih vrsta spama, poput spama poveznicama, tekstualnih raidova i botova.

### Koju sankciju primjenjuje HoneyPot?

Prema zadanim postavkama Softban. Možete odabrati drugu sankciju: Ban i Softban su besplatni, dok su Kick, Privremeno isključivanje, Jail i Mute rezervirani za Premium poslužitelje. Ban HoneyPota prema zadanim postavkama traje 1 dan, a to trajanje možete promijeniti.

### Član je greškom pisao u HoneyPot, što učiniti?

Uključite rok prije sankcije: poruka se uklanja, član se spominje i ima od 30 sekundi do 5 minuta da klikne „Bila je pogreška“. Ako klikne na vrijeme, ne sankcionira se. Račun koji je istu poruku objavio i drugdje sankcionira se, međutim, odmah.

### Sankcionira li se osoblje ako piše u HoneyPot?

Ovisi o opciji „Zanemareni članovi“. Prema zadanim postavkama svi se sankcioniraju, čak i osoblje. RaidProtect nikad ne sankcionira sam sebe, a botovi nikad ne aktiviraju zamku.

### Što se događa s porukama računa kojeg uhvati HoneyPot?

Uz sankciju, poruke koje je taj član poslao u zadnjih 10 minuta brišu se na cijelom poslužitelju kako bi se zaustavio spam ako se već proširio na druge kanale.
