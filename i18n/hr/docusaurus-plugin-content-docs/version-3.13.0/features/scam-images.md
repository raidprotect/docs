---
title: Slike prijevara
description: "ScamLens, RaidProtectov anti-scam, automatski otkriva i briše slike prijevara na vašem Discord poslužitelju. Aktivan je prema zadanim postavkama, bez podešavanja."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect automatski štiti vaš poslužitelj od **slika prijevara** (kripto prijevare, lažne nagradne igre, lažne promocije kockarnica). Ta se zaštita zove **ScamLens**: analizira objavljene slike, briše one koje su poznate prijevare i sankcionira račun koji je poslao poruku (često [hakirani račun](/hr/learn/token-grabber)).

<AntiScamMockup />

:::tip Podešavanje nije potrebno
ScamLens je **uključen prema zadanim postavkama čim RaidProtect stigne na vaš poslužitelj**. Zaštićeni ste odmah, bez ikakvog podešavanja.
:::

## ❓ Kako radi? {#working}

ScamLens uspoređuje svaku objavljenu sliku s poznatim prijevarama, uključujući slike dodane poruci njezinim uređivanjem: analiziraju se kao slike nove poruke. Tekst poruka ne služi za prepoznavanje prijevare. Služi samo za pronalaženje kopija uređene prijevarne poruke: isti tekst koji je isti autor objavio u drugim kanalima briše se zajedno s njom.

Ovisno o pronađenom podudaranju:

- **Sigurno podudaranje:** poruka se odmah **briše**, a njezin autor **sankcionira**. Zapisnik sankcije navodi pogođeni kanal.
- **Nesigurno podudaranje:** poruka se briše **iz opreza**, bez sankcije. Poruke obrisane na taj način od istog člana čine jedan **incident**, opisan u jednom zapisniku moderacije: šalje se minutu nakon prve poruke, osim ako je član u međuvremenu sankcioniran, a zatim se dopunjuje sa svakom novom porukom (pogođeni kanali, slike skrivene kao spoiler). Gumbi „**Sankcioniraj**“ i „**Zanemari**“ prepuštaju odluku vašem timu, uz dopuštenje `Privremeno isključivanje članova`. Ako ScamLens potvrdi prijevaru unutar 15 minuta od zadnje poruke, sankcija se primjenjuje sama i bilježi u zapisniku.
- **Prijevara potvrđena kasnije:** RaidProtect briše poruku, ali sam ne sankcionira. Kartica u vašim zapisnicima moderacije prikazuje predviđenu sankciju s gumbima „**Sankcioniraj**“ i „**Zanemari**“. Za odluku je potrebno dopuštenje `Privremeno isključivanje članova`. Nakon 24 sata od slanja kartica se ne šalje.

Razlog sankcije je „Otkrivena prijevara (kripto slike)“. Na [Premium](/hr/premium) poslužitelju sankcionirani član prima i privatnu poruku.

ScamLens se bavi samo **slikama**. Druge vrste spama obrađuju [Anti-spam](./anti-spam.mdx) i [HoneyPot](./honeypot.md).

## 🔧 Podešavanje ScamLensa {#config}

ScamLens se podešava u modulu **Automod** na kartici „**Zaštita**“, na zaslonu „**Filtar slika**“.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**“.
3. Kliknite „**Podesi**“ pored „**Automod**“.
4. Kliknite „**Podesi**“ pored „**Slike**“.

<Settings start="imageFilter" />

### Uključivanje ili isključivanje ScamLensa {#toggle}

Na zaslonu „**Filtar slika**“ kliknite „**Isključi**“ (ili „**Uključi**“) gore desno. Svaka se promjena bilježi u vašim zapisnicima.

### Odabir sankcije i njezina trajanja {#sanction}

U izborniku „**Primijenjena sankcija**“ odaberite:
- „**Zadano**“: sankciju vašeg [HoneyPota](./honeypot.md#sanction) ako je aktivan, inače privremeno isključivanje (Timeout);
- ili određenu sankciju: Ban, Softban, Jail, Izbacivanje, Mute, Timeout ili Upozorenje.

U izborniku „**Trajanje sankcije**“ odaberite 5 minuta, 1 sat, 1 dan ili „**Prilagođena vrijednost**“ (na primjer `30m`, `2h`, `7d`). Opcija „**Zadano**“ prati trajanje vašeg HoneyPota ako je aktivan, inače **1 dan**. Trajanje odabrano ovdje specifično je za ScamLens, neovisno o Anti-spamu i HoneyPotu. Primjenjuje se i na sankcije koje stignu poslije.

:::info
- **Jail** ili **Mute** bez podešene uloge postaje **Timeout**.
- Javna poruka koja najavljuje sankciju prati postavku „**Javna poruka o sankciji**“ [Anti-spama](./anti-spam.mdx#public-message), koja se uz Premium može isključiti.
:::

## 🗂️ Katalog slika <span className="badge-premium">Premium</span> {#catalog}

Uz globalni katalog „Crypto Scam“, kojim upravljamo mi i koji se primjenjuje na svim poslužiteljima, [Premium](/hr/premium) poslužitelji mogu blokirati **vlastite slike**, bez obzira na njihov sadržaj: snimke zaslona lažnog Nitra, vizuale prijevare usmjerene na vašu zajednicu, slike zabranjene na vašem poslužitelju…

**Ograničenja:** 2 popisa po poslužitelju, 10 slika po slanju.

### Izrada popisa {#lists}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**“.
3. Kliknite „**Podesi**“ pored „**Automod**“.
4. Kliknite „**Podesi**“ pored „**Slike**“.
5. U „**Katalog slika**“ kliknite „**Izradi popis**“ i dajte mu naziv.
6. Odaberite „**Kanal za provjeru**“ popisa.
7. Kliknite „**Dodaj slike**“ i pošaljite do 10 slika. Rezultat navodi dodane slike, povezane varijante, zanemarene duplikate i odbijene slike.

Slike s popisa brišu se čim se ponovno pojave na vašem poslužitelju, a njihov autor dobiva gore odabranu sankciju ili sankciju popisa ako ste mu je dali (vidi dolje). Razlog sankcije navodi popis („Slika s popisa ‚_naziv_‘“). Bez sankcije brisanje se bilježi u vašim zapisnicima moderacije, s kanalom i popisom.

### Sankcija popisa {#list-sanction}

Svaki popis ima vlastiti zaslon. Kliknite „**Postavi**“ pored popisa, zatim odaberite „**Sankcija ovog popisa**“ i, po potrebi, njezino trajanje. „**Kao filtar**“ (zadano) zadržava sankciju filtra Slike.

### Brisanje popisa {#delete-list}

Na zaslonu popisa „**Obriši popis**“ briše ga nakon potvrde: njegove referentne slike više se ne otkrivaju, a njegova vlastita sankcija nestaje. Već izrečene sankcije ostaju. To je konačno. Popis izrađen uz Premium može se obrisati čak i nakon završetka pretplate.

### Kanal za provjeru {#review}

Kad slika sliči slici s vašeg popisa bez sigurnog podudaranja, označavamo je u **kanalu za provjeru** popisa („Potrebna provjera: popis …“), s dva gumba:
- „**Potvrdi, zabranjeno je**“: slika ulazi u katalog, poruka se briše, a njezin autor sankcionira;
- „**Odbaci, bezopasno je**“: ta slika više neće pokretati provjeru.

Za odluku je potrebno dopuštenje `Upravljanje poslužiteljem`. Bez kanala za provjeru nesigurna podudaranja ostaju tiha.

## 📊 Transparentnost {#reports}

Svaka prijevara koju ScamLens blokira:

- pojavljuje se u [sažecima Transparentnosti](./transparency.md#recaps) vašeg poslužitelja („X prijevara blokirano ScamLensom“);
- uračunava se u brojač označenih računa [HoneyPota](./honeypot.md);
- jača zaštitu **svih poslužitelja** koji koriste RaidProtect.

### Naši mjesečni izvještaji {#recaps}

Svaki mjesec objavljujemo **[Vremensku prognozu prijetnji](/blog/tags/threats)**, javni pregled aktivnosti ScamLensa. Brojke su kumulativne od [pokretanja 14. veljače 2026.](/blog/scamlens-early-activation), na svim poslužiteljima koje štiti RaidProtect:

| Izvještaj | Obrisane slike prijevara | Identificirani hakirani računi |
|---|---|---|
| [Pregled nakon 1 mjeseca](/blog/scamlens-1-month-recap) *(ožujak 2026.)* | 260.000 | 15.000 |
| [Travanj 2026.](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Svibanj 2026.](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Lipanj 2026.](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Često postavljana pitanja {#faq}

### Treba li podešavati ScamLens?

Ne. ScamLens je uključen prema zadanim postavkama čim RaidProtect stigne na vaš poslužitelj. Zaštićeni ste odmah, bez ikakvog podešavanja.

### Blokira li ScamLens nešto osim slika?

Ne, ScamLens se bavi samo slikama. Prema zadanim postavkama blokira poznate slike prijevara. Premium poslužitelji mogu dodati i vlastite slike putem kataloga slika. Druge vrste spama obrađuju [Anti-spam](./anti-spam.mdx) i [HoneyPot](./honeypot.md).

### Koja se sankcija primjenjuje na sliku prijevare?

Prema zadanim postavkama ScamLens primjenjuje sankciju i trajanje vašeg [HoneyPota](./honeypot.md#sanction) ili Timeout od jednog dana ako HoneyPot nije uključen. Drugu sankciju i drugo trajanje možete odabrati u /settings, kartica Zaštita, modul Automod, zaslon Filtar slika.

### Kako isključiti ScamLens?

U /settings, na kartici Zaštita, kliknite „Podesi“ pored Automoda, zatim pored Slika i upotrijebite prekidač gore desno na zaslonu Filtar slika.
