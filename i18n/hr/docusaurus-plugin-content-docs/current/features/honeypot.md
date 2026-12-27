---
title: "HoneyPot za Discord: kanal-zamka protiv spamera"
heading: "HoneyPot: kanal-zamka za spamere"
sidebar_label: HoneyPot
description: "Izradite kanal-zamku na svom Discord poslužitelju: hakirani računi i spam botovi koji u njega pišu bivaju sankcionirani, a njihove poruke izbrisane."
keywords: ["kanal zamka", "zamka za botove", "mamac", "teglica meda"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Hakirani račun](/learn/token-grabber) ili spam bot često objavljuje istu poruku u svim kanalima Discord poslužitelja. RaidProtectov **HoneyPot** to koristi da ih uhvati: antispam kanal-zamka u koji **[nitko ne smije pisati](/learn/honeypot-warming)**. Vaši pravi članovi ga zaobilaze, a oni koji ipak nešto objave sankcioniraju se automatski.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Čemu služi:** hvata [hakirane račune](/learn/hacked-account) i botove koji spamaju poveznicama ili tekstom.
- <BotIcon name="Sanctions" />**Prema zadanim postavkama:** nakon uključivanja odmah primjenjuje softban.
- <BotIcon name="Settings" />**Gdje se postavlja:** <SettingsPath to={['Zaštita', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Kako radi kanal-zamka? {#working}

Kad uključite HoneyPot, RaidProtect stvara tekstualni kanal **na samom vrhu vašeg poslužitelja**, s jasnim nasumično odabranim nazivom. Taj kanal ima tri svojstva:

- **Svi mogu pisati u njega**, uključujući članove koji još nisu prošli captchu i one koji imaju [ulogu Jail](./sanctions.mdx#jail). To je namjerno: hakirani račun ili bot ne smije moći zaobići zamku.
- Pri stvaranju kanala objavljuje se **poruka upozorenja** („NE ŠALJITE PORUKE OVDJE“) s gumbom „**Translate**“ kako bi je svatko mogao pročitati na svojem jeziku.
- **Brojač označenih računa** pojavljuje se kao gumb pored gumba „**Translate**“ čim se uhvati prvi račun.

Čim član objavi poruku u tom kanalu:

1. RaidProtect primjenjuje **sankciju koju ste odabrali** (ban, softban, kick, privremeno isključivanje ili jail), bez slanja privatne poruke.
2. **Poruke koje je taj član poslao u zadnjih 10 minuta** brišu se na cijelom poslužitelju kako bi se zaustavio spam ako se već proširio na druge kanale.
3. Radnja se dodaje u zapisnike automatske moderacije (razlog: *Spam s ugroženog korisničkog računa*).

Ako ste odabrali [rok prije sankcije](#grace), član najprije ima priliku reći da je to bila pogreška.

## <BotIcon name="Settings" />Postavljanje HoneyPota {#config}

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

### Otvaranje zaslona naredbom /honeypot {#command}

Naredba `/honeypot` izravno otvara ovaj zaslon, bez prolaska kroz `/settings`.

<Command name="/honeypot" />

### Odabir sankcije {#sanction}

<SettingsPath to={['Zaštita', 'HoneyPot', 'Primijenjena sankcija']} />

Prema zadanim postavkama HoneyPot primjenjuje **Softban**. To je dobar kompromis: čisti poruke i izbacuje hakirani račun, a njegov zakoniti vlasnik može se vratiti kad osigura račun. Dostupne su i druge [sankcije](/learn/discord-sanctions):

| Sankcija | Učinak | Ponuđena trajanja | Dostupnost |
|---|---|---|---|
| **Ban** | Isključuje člana s poslužitelja i briše njegove nedavne poruke. Privremen (prema zadanim postavkama 1 dan). | Trajno, 1 dan, 7 dana, 30 dana | Besplatno |
| **Softban** | Banira pa odbanira: briše poruke, ali se član može vratiti | Nema | Besplatno |
| **Izbacivanje (Kick)** | Isključuje člana, koji se slobodno može vratiti | Nema | <PremiumTag /> |
| **Privremeno isključivanje** | Sprječava člana da govori tijekom odabranog vremena (najviše 28 dana bez uloge Mute) | 5 minuta, 1 sat, 1 dan, 28 dana | <PremiumTag /> |
| **Jail** | Dodjeljuje [ulogu Jail](./sanctions.mdx#jail) postavljenu na vašem poslužitelju | Trajno, 1 sat, 1 dan, 7 dana | <PremiumTag /> |

Za sankcije s trajanjem odaberite trajanje u izborniku „**Trajanje**“ (prema zadanim postavkama 1 dan) ili „**Prilagođena vrijednost**“ za vlastito (na primjer `5m`, `1h`, `2d`; najmanje 1 minuta). Izbornik je zasivljen za Softban i Izbacivanje.

**Trajni** Ban ili Jail ne prestaje sam od sebe. Ako promijenite sankciju, odabrano se trajanje zadržava kad je i dalje moguće (trajna sankcija ne prelazi u Privremeno isključivanje).

Samo **Ban** i **Softban** omogućuju Discordu da izvorno obriše poruke hakiranog računa **posvuda na poslužitelju** odjednom.

<PremiumCard only>

Kod ostalih sankcija (Kick, Privremeno isključivanje, Jail) poruke briše sam RaidProtect.

</PremiumCard>

:::info Kad se sankcija promijeni
- **Jail** bez podešene uloge postaje **Privremeno isključivanje**. Izbornik to navodi ispod sankcije.
- Ako vaš poslužitelj ima [ulogu Mute](./sanctions.mdx#mute), privremeno isključivanje dulje od vašeg [praga mutea](./sanctions.mdx#mute-threshold) ide preko te uloge.
- Ako vaš poslužitelj izgubi Premium, Premium sankcija automatski se vraća na **Softban** pri sljedećem aktiviranju.
:::

### Rok prije sankcije {#grace}

<SettingsPath to={['Zaštita', 'HoneyPot', 'Rok prije sankcije']} />

Član koji je dobronamjeran može greškom pisati u HoneyPot. **Rok prije sankcije** daje mu vremena da to javi prije nego što bude sankcioniran. Odaberite „**Odmah sankcionirati**“ (zadano) ili „**Najprije pitati, sankcija nakon**“ 30 sekundi, 1 minute, 2 minute ili 5 minuta.

S rokom:

- poruka se **uklanja**, a član se **spominje** u kanalu-zamci, s gumbom „**Bila je pogreška**“;
- samo taj član može kliknuti gumb. Ako klikne na vrijeme, sankcija se ne primjenjuje;
- ako nema klika prije isteka roka, sankcija se primjenjuje.

:::info
Spam bot obično posvuda objavljuje isti tekst. Račun koji **istu poruku** objavi i drugdje sankcionira se **odmah**, bez čekanja.
:::

### Zanemareni članovi {#ignore}

<SettingsPath to={['Zaštita', 'HoneyPot', 'Zanemareni članovi']} />

Odaberite **koga ne treba sankcionirati** kad objavi poruku u HoneyPotu:

- „**Nitko (osim članova koje nije moguće moderirati)**“ *(zadano)*: svi se sankcioniraju, čak i osoblje. Automatski se poštede samo članovi koje bot ne može moderirati (uloga viša od uloge RaidProtecta).
- „**Osoblje (Administrator / Upravljanje poslužiteljem / Upravljanje kanalima)**“: članovi s dopuštenjem `Administrator`, `Upravljanje poslužiteljem` ili `Upravljanje kanalima` ne sankcioniraju se.
- „**Članovi koje zanemaruje Antispam**“: RaidProtect ponovno koristi uloge i članove koje zanemaruje [Anti-spam](./anti-spam.mdx#ignore). Ako je taj popis prazan, zanemaruju se članovi s dopuštenjem `Administrator`, `Upravljanje poslužiteljem` ili `Upravljanje porukama`.

U svakom slučaju RaidProtect **nikad ne sankcionira samog sebe ni druge botove**: botovi ne aktiviraju HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot i ScamLens: tko što radi? {#scamlens-combo}

**[ScamLens](./scam-images.md)** je RaidProtectov alat protiv prijevara. Na vašem je poslužitelju aktivan prema zadanim postavkama, bez ikakvog podešavanja: analizira slike, briše one koje su poznate prijevare (kripto, lažni giveawayi, lažne promocije kockarnica) i sankcionira ugroženi račun, uz vrlo visoku pouzdanost.

Za prijevare putem slika ScamLens dakle uvelike dostaje. HoneyPot ga dopunjuje ako želite najveću sigurnost i blokiranje **drugih vrsta spama**. Kad su oba aktivna:

- **ScamLens je prvi na redu.** Ako je slika objavljena u HoneyPotu već poznata, ScamLens briše poruku i sankcionira ugroženi račun; sankcija HoneyPota ne primjenjuje se povrh toga. Ako ScamLens izbriše poruku bez sankcije, HoneyPot odmah sankcionira, bez [roka](#grace).
- **HoneyPot preuzima** sve ostalo: nove slike koje još nisu poznate, spam poveznicama, masovna spominjanja, tekstualne raidove, botove.
- **Svaka nova slika koju uhvati HoneyPot obogaćuje ScamLens**, koji je zatim može blokirati na svim zaštićenim poslužiteljima.
- **ScamLens prati vaš HoneyPot**: dok mu ne date vlastitu postavku, primjenjuje [sankciju i trajanje](./scam-images.md#config) vašeg HoneyPota.

## Često postavljana pitanja {#faq}

### Kako blokirati spam botove na Discordu?

Uključite HoneyPot u `/settings`, na kartici Zaštita: bot koji objavljuje u svim kanalima piše i u kanal-zamku te se automatski sankcionira. [Antispam](./anti-spam.mdx) bavi se članovima koji u ostalim kanalima šalju previše poruka, a [ScamLens](./scam-images.md) slikama prijevara.

### Kako izraditi HoneyPot kanal na Discordu?

Ne morate sami izrađivati kanal. Pokrenite naredbu `/honeypot`, a zatim kliknite „**Uključi**“: RaidProtect izrađuje kanal-zamku na vrhu poslužitelja, postavlja njegova dopuštenja i objavljuje poruku upozorenja.

### Je li HoneyPot besplatan?

Da. Kanal-zamka je besplatan, sa Softbanom ili Banom kao sankcijom. Izbacivanje, Privremeno isključivanje i Jail rezervirani su za [Premium](/premium) poslužitelje.

### Je li HoneyPot koristan ako već imam ScamLens?

Za prijevare putem slika ScamLens je sasvim dovoljan: aktivan je prema zadanim postavkama te ih sam otkriva, briše i sankcionira. HoneyPot je najkorisniji za blokiranje drugih vrsta spama, poput spama poveznicama, tekstualnih raidova i botova.

### Koju sankciju primjenjuje HoneyPot?

Prema zadanim postavkama Softban. Možete odabrati drugu sankciju: Ban i Softban su besplatni, dok su Kick, Privremeno isključivanje i Jail rezervirani za Premium poslužitelje. Ban HoneyPota prema zadanim postavkama traje 1 dan, a to trajanje možete promijeniti.

### Član je greškom pisao u HoneyPot, što učiniti?

Uključite rok prije sankcije: poruka se uklanja, član se spominje i ima od 30 sekundi do 5 minuta da klikne „**Bila je pogreška**“. Ako klikne na vrijeme, ne sankcionira se. Račun koji je istu poruku objavio i drugdje sankcionira se odmah.

### Sankcioniraju li se članovi osoblja ako pišu u HoneyPot?

To ovisi o opciji „**Zanemareni članovi**“. Prema zadanim postavkama sankcionira se svatko, pa i osoblje. RaidProtect nikad ne sankcionira samog sebe, a botovi nikad ne aktiviraju zamku.

### Što se događa s porukama računa kojeg je uhvatio HoneyPot?

Uz sankciju, poruke koje je taj član poslao u zadnjih 10 minuta brišu se na cijelom poslužitelju kako bi se zaustavio spam ako se već proširio na druge kanale.
