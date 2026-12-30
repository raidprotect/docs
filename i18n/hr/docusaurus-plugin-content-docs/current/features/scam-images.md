---
title: "Anti-scam za Discord: blokiranje slika prijevara"
heading: "Blokiranje prijevarnih slika uz ScamLens"
sidebar_label: Slike prijevara
description: "ScamLens, RaidProtectov anti-scam, briše slike prijevara s Vašeg Discord poslužitelja i sankcionira hakirane račune. Uključen prema zadanim postavkama."
keywords: ["prijevara", "scam", "lažna slika", "lažni giveaway", "MrBeast", "kripto", "casino", "phishing", "fotografija"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Član Vašeg Discord poslužitelja odjednom objavljuje lažnu nagradnu igru ili promociju kockarnice: to je često [hakirani račun](/learn/token-grabber) koji širi prijevaru. **ScamLens**, RaidProtectov anti-scam, analizira objavljene slike, briše poznate **slike prijevara** i sankcionira račun koji ih je poslao.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Čemu služi:** uklanja slike [prijevara](/learn/discord-scams) (kripto, lažne nagradne igre, lažne promocije kockarnica) prije nego što se član uhvati u zamku.
- <BotIcon name="Time" />**Prema zadanim postavkama:** aktivan čim RaidProtect stigne na Vaš poslužitelj, bez ikakvog podešavanja.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Zaštita', 'Automod', 'Slike']} />

</InBrief>

## <BotIcon name="ScamLens" />Kako to radi? {#working}

ScamLens uspoređuje svaku objavljenu sliku s poznatim prijevarama. Slike dodane poruci njezinom izmjenom analiziraju se kao slike nove poruke.

Dalje ovisi o rezultatu:

| Rezultat | Poruka | Autor |
|---|---|---|
| **Sigurno podudaranje** | Odmah obrisana | Sankcioniran. Zapisnik sankcije navodi pogođeni kanal. |
| **Nesigurno podudaranje** | Obrisana iz opreza | Bez trenutačne sankcije: [odlučuje Vaš tim](#incident). |
| **Prijevara potvrđena naknadno** | Obrisana u tom trenutku | Bez automatske sankcije: [odlučuje Vaš tim](#confirmed-later). |

Razlog sankcije je „Prijevara (kripto slike) otkrivena”. Na <PremiumTag /> poslužitelju sankcionirani član dobiva i privatnu poruku.

Tekst poruka ne služi za prepoznavanje prijevare. Služi samo za pronalaženje kopija izmijenjene poruke prijevare: isti tekst koji je isti autor objavio u drugim kanalima briše se zajedno s njom.

ScamLens se bavi samo **slikama**. Druge vrste spama obrađuju [Anti-spam](./anti-spam.mdx) i [HoneyPot](./honeypot.md).

### Nesigurno podudaranje {#incident}

Poruke istog člana obrisane iz opreza čine **incident**, opisan u jednom moderacijskom zapisniku. Šalje se minutu nakon prve poruke, osim ako je član u međuvremenu sankcioniran. Zatim se dopunjuje sa svakom novom porukom: pogođeni kanali, slike sakrivene kao spoiler.

Gumbi „**Sankcioniraj**“ i „**Zanemari**“ u zapisniku prepuštaju odluku Vašem timu, uz dopuštenje `Privremeno isključivanje`. Ako ScamLens potvrdi prijevaru unutar 15 minuta od zadnje poruke, sankcija se primjenjuje sama i bilježi u zapisniku.

### Prijevara potvrđena naknadno {#confirmed-later}

RaidProtect briše poruku, ali sam ne sankcionira. Kartica u Vašim moderacijskim zapisnicima prikazuje predviđenu sankciju, s gumbima „**Sankcioniraj**“ i „**Zanemari**“. Za odluku je potrebno dopuštenje `Privremeno isključivanje`. Nakon 24 sata od slanja kartica se više ne šalje.

## <BotIcon name="Settings" />Podešavanje ScamLensa {#config}

ScamLens je jedan od filtara [Automoda](./automod.md). Podešava se na zaslonu „**Filtar slika**“.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**“.
3. Kliknite „**Podesi**“ pored „**Automod**“.
4. Kliknite „**Podesi**“ pored „**Slike**“.

<Settings start="imageFilter" />

### Uključivanje ili isključivanje ScamLensa {#toggle}

Na zaslonu „**Filtar slika**“ kliknite „**Isključi**“ (ili „**Uključi**“) gore desno. Svaka se promjena bilježi u vašim zapisnicima.

### Odabir sankcije i njezina trajanja {#sanction}

| Birač | Moguće opcije | „**Zadano**“ |
|---|---|---|
| „**Primijenjena sankcija**“ | Ban, Softban, Jail, Izbacivanje, Timeout ili Upozorenje | Sankcija Vašeg [HoneyPota](./honeypot.md#sanction) ako je aktivan, inače privremeno isključivanje (Timeout) |
| „**Trajanje sankcije**“ | 5 minuta, 1 sat, 1 dan ili „**Prilagođena vrijednost**“ (na primjer `30m`, `2h`, `7d`) | Trajanje Vašeg HoneyPota ako je aktivan, inače **1 dan** |

Ovdje odabrano trajanje vrijedi samo za ScamLens, neovisno o Anti-spamu i HoneyPotu. Primjenjuje se i na naknadno stigle sankcije.

- **Jail** bez podešene uloge postaje **Timeout**.
- Ako vaš poslužitelj ima [ulogu Mute](./sanctions.mdx#mute), timeout dulji od vašeg [praga mutea](./sanctions.mdx#mute-threshold) ide preko te uloge.
- Javna poruka koja objavljuje sankciju prati postavku „**Javna poruka o sankciji**“ [Anti-spama](./anti-spam.mdx#public-message), koja se može isključiti uz <PremiumTag />.

## <BotIcon name="Custom" />Katalog slika <span className="badge-premium">Premium</span> {#catalog}

Globalni katalog „Crypto Scam“, koji vodimo mi, primjenjuje se na svim poslužiteljima.

<PremiumCard only compact>

Uz taj katalog možete blokirati **vlastite slike**, bez obzira na sadržaj: snimke zaslona lažnog Nitra, vizuale prijevare usmjerene na Vašu zajednicu, slike zabranjene na Vašem poslužitelju…

**Ograničenja:** 2 popisa po poslužitelju, 10 slika po slanju.

</PremiumCard>

### Izrada popisa {#lists}

<SettingsPath to={['Zaštita', 'Automod', 'Slike', 'Katalog slika']} />

1. Kliknite „**Izradi popis**“ i dajte mu naziv.
2. Odaberite „**Kanal za provjeru**“ popisa.
3. Kliknite „**Dodaj slike**“ i pošaljite do 10 slika. Rezultat navodi dodane slike, povezane varijante, zanemarene duplikate i odbijene slike.

Slike s popisa brišu se čim se ponovno pojave na Vašem poslužitelju, a njihov autor dobiva [sankciju filtra](#sanction) ili [sankciju popisa](#list-sanction) ako ste mu je dali. Razlog sankcije navodi popis („Slika s popisa ‚_naziv_‘“). Bez sankcije brisanje se bilježi u Vašim moderacijskim zapisnicima, s kanalom i popisom.

### Sankcija popisa {#list-sanction}

Svaki popis ima vlastiti zaslon. Kliknite „**Postavi**“ pored popisa, zatim odaberite „**Sankcija ovog popisa**“ i, po potrebi, njezino trajanje. „**Kao filtar**“ (zadano) zadržava sankciju filtra Slike.

### Brisanje popisa {#delete-list}

Na zaslonu popisa „**Obriši popis**“ briše ga nakon potvrde. To je konačno: njegove referentne slike više se ne otkrivaju, a njegova vlastita sankcija nestaje. Već izrečene sankcije ostaju. Popis izrađen uz Premium može se obrisati čak i nakon završetka pretplate.

### Kanal za provjeru {#review}

Kad slika sliči slici s vašeg popisa bez sigurnog podudaranja, označavamo je u **kanalu za provjeru** popisa („Potrebna provjera: popis …“), s dva gumba:

- „**Potvrdi, zabranjeno je**“: slika ulazi u katalog, poruka se briše, a autor se sankcionira.
- „**Odbaci, bezopasno je**“: ta slika više neće pokretati provjeru.

Za odluku je potrebno dopuštenje `Upravljanje poslužiteljem`. Bez kanala za provjeru ne dobivate obavijest o nesigurnim podudaranjima.

## <BotIcon name="Activity" />Transparentnost {#reports}

Svaka prijevara koju ScamLens blokira:

- pojavljuje se u [sažecima Transparentnosti](./transparency.md#recaps) Vašeg poslužitelja („X prijevara blokirano ScamLensom“);
- ulazi u brojač prijavljenih računa [HoneyPota](./honeypot.md);
- jača zaštitu **svih poslužitelja** koji koriste RaidProtect.

### Naši mjesečni izvještaji {#recaps}

Svakog mjeseca objavljujemo **[Vremensku prognozu prijetnji](/blog/tags/threats)**, javni pregled aktivnosti ScamLensa. Kumulativne brojke od [pokretanja 14. veljače 2026.](/blog/scamlens-early-activation), na svim poslužiteljima zaštićenima RaidProtectom:

| Izvještaj | Obrisane slike prijevara | Identificirani hakirani računi |
|---|---|---|
| [Pregled nakon 1 mjeseca](/blog/scamlens-1-month-recap) *(ožujak 2026.)* | 260.000 | 15.000 |
| [Travanj 2026.](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Svibanj 2026.](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Lipanj 2026.](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Često postavljana pitanja {#faq}

### Kako blokirati slike prijevara na Discordu?

Dodajte RaidProtect na svoj poslužitelj: ScamLens je aktivan čim stigne. Briše poznate slike prijevara i sankcionira račun koji ih objavljuje, bez ikakvog podešavanja.

### Zašto član mog poslužitelja objavljuje slike kockarnica ili kriptovaluta?

Njegov je račun često [hakiran](/learn/token-grabber): netko drugi ga koristi za širenje prijevare. ScamLens briše te slike i [sankcionira račun](#sanction).

### Je li ScamLens besplatan?

Da. Otkrivanje poznatih slika prijevara, brisanje i sankcioniranje besplatni su i aktivni prema zadanim postavkama. Samo je [katalog slika](#catalog), za blokiranje vlastitih slika, rezerviran za [Premium](/premium) poslužitelje.

### Kako blokirati određenu sliku na svom Discord poslužitelju?

Uz [Premium](/premium) izradite [popis slika](#lists) i dodajte sliku. Briše se čim se ponovno pojavi na Vašem poslužitelju, a njezin autor dobiva sankciju po Vašem izboru.

### Treba li podešavati ScamLens?

Ne. ScamLens je uključen prema zadanim postavkama čim RaidProtect stigne na vaš poslužitelj. Zaštićeni ste odmah, bez ikakvog podešavanja.

### Blokira li ScamLens još nešto osim slika?

Ne, ScamLens se bavi samo slikama. Prema zadanim postavkama blokira poznate slike prijevara. Premium poslužitelji mogu dodati i vlastite slike putem kataloga slika. Druge vrste spama obrađuju [Anti-spam](./anti-spam.mdx) i [HoneyPot](./honeypot.md).

### Koja se sankcija primjenjuje na sliku prijevare?

Prema zadanim postavkama ScamLens primjenjuje sankciju i trajanje Vašeg [HoneyPota](./honeypot.md#sanction) ili Timeout od jednog dana ako HoneyPot nije uključen. Drugu sankciju i trajanje možete odabrati u `/settings`, kartica Zaštita, modul Automod, zaslon Filtar slika.

### Kako isključiti ScamLens?

U `/settings`, na kartici Zaštita, kliknite „**Podesi**“ pokraj Automoda, zatim pokraj Slika, i upotrijebite prekidač u gornjem desnom kutu zaslona Filtar slika.
