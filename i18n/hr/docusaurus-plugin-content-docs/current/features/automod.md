---
title: Automod
description: "RaidProtectov Automod podešava Discordov AutoMod (spam spominjanja, spam, označene riječi, vaše vlastite riječi, regexi i gotova pravila, imena članova), analizira poveznice i automatski uklanja slike prijevara, datoteke s odbijenim ekstenzijama i upućivanja na druge Discord poslužitelje: pozivnice, proslijeđene poruke, poveznice na kanale ili događaje i oznake poslužitelja."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtectov **Automod** okuplja filtre koji automatski uklanjaju neželjeni sadržaj čim se objavi. Svaki filtar ima vlastitu sankciju za autora poruke.

Filtri se prikazuju ovim redom: Slike, Datoteke, Poveznice, Poruke, Drugi poslužitelji, Profili članova, zatim Discordovi filtri.

Za otvaranje:

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**“.
3. Kliknite „**Podesi**“ pokraj „**Automod**“.

<Settings start="automod" />

:::tip
Dok je filtar isključen, dno njegova zaslona to naglašava: „**Filtar je isključen**: gornja pravila se ne primjenjuju“, uz gumb „**Uključi**“.
:::

## 🖼️ Slike prijevara {#images}

Filtar **Slike** briše poznate slike prijevara (kripto prijevare, lažne nagradne igre, lažne promocije kockarnica) i sankcionira njihova autora. **Aktivan je prema zadanim postavkama**, bez ikakvog podešavanja.

Sve pojedinosti, sankcija i katalog slika nalaze se na stranici [Slike prijevara](./scam-images.md).

## 📎 Ekstenzije datoteka {#files}

Filtar **Ekstenzije datoteka** briše datoteke čija je ekstenzija odbijena. Možete blokirati određene ekstenzije (crna lista) ili dopustiti samo određene (bijela lista), na cijelom poslužitelju ili kanal po kanal. Vaš tim (dopuštenja **Upravljanje poslužiteljem** ili **Upravljanje porukama**) nikad nije na meti.

Datoteke iz proslijeđene poruke također se računaju, a nit prati pravila svojeg kanala.

### Konfiguracija {#files-config}

1. U Automodu kliknite „**Podesi**“ pokraj „**Datoteke**“ (filtar Ekstenzije datoteka).
2. Uključite filtar prekidačem gore desno.
3. Pod „**Cijeli poslužitelj**“ odaberite način: „**Isključeno**“, „**Crna lista**“ ili „**Bijela lista**“.
4. Označite **skupine** (Izvršne datoteke, Slike, Videozapisi, Audio, Arhive, Dokumenti) i/ili upišite druge ekstenzije odvojene zarezima, na primjer `exe, msi`. Točka je neobavezna. Pravilo prihvaća najviše 50 slobodnih ekstenzija, uz skupine.

<Settings start="files" />

:::warning
Bijela lista bez ekstenzija ne prihvaća nijednu datoteku: svaka poslana datoteka se briše.
:::

### Pravila po kanalu i po kategoriji {#files-channels}

U biraču „**Dodaj, izmijeni ili ukloni kanal**“ odaberite „**Dodaj kanal**“ kako biste kanalu, niti ili kategoriji dali pravilo, ili već postavljeni kanal kako biste promijenili njegovo pravilo. Za uklanjanje pravila odaberite način „**Obriši**“. Pravilo kategorije vrijedi za sve njezine kanale.

Pravila se zbrajaju, osim za ekstenziju koju imenuje više pravila: odlučuje **najpreciznije** pravilo (kanal, zatim kategorija, zatim poslužitelj). Na primjer, `.exe` dopušten u jednom kanalu prolazi unatoč crnoj listi poslužitelja. Ekstenzija koju nijedno pravilo ne imenuje prolazi kroz sva pravila.

| | Besplatno | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Pravila po kanalu** | 1 (prvi postavljeni kanal) | 20 kanala ili kategorija |
| **Pravilo kategorije** | Ne | Da |

Bez Premiuma se višak pravila čuva, ali su neaktivna.

### Oštećene datoteke {#files-disguised}

Datoteka preimenovana kako bi se predstavljala kao slika ili videozapis (`.exe` preimenovan u `.png`) prepoznaje se: Discord je ne zna pročitati kao pravu sliku. Bijela lista je uvijek odbija. Opcija „**Uvijek odbij oštećene datoteke**“ briše je i u svim kanalima, čak i bez bijele liste.

### Sankcija {#files-sanction}

Svaka odbijena datoteka se briše zajedno sa svojom porukom. U „**Sankcija za obrisane poruke**“ odaberite dodatno i sankciju za autora ili „**Samo brisanje poruke**“. Sankcija se primjenjuje najviše jednom u minuti po članu.

Svaka obrisana poruka bilježi se u vašim [zapisnicima moderacije](./moderation.mdx#logs), s datotekom, kanalom i ekstenzijom koja je uzrok. Sankcije se pojavljuju u [povijesti sankcija](./sanctions.mdx) s razlogom „Datoteka s odbijenom ekstenzijom“.

### Iznimke {#files-ignored}

Na dnu zaslona kliknite „**Uredi**“ pokraj „**Iznimke**“ kako biste odabrali uloge i članove čije datoteke uvijek prolaze, najviše 25 za svaki birač. Za kanal mu radije dodijelite [vlastito pravilo](#files-channels).

## 🌐 Poveznice {#links}

Zaslon **Poveznice** okuplja sve što se tiče poveznica objavljenih u porukama: njihovo blokiranje, analizu, razvrstavanje pozivnica i jedan jedini popis dopuštenih domena.

Dva su načina:

- **[Blokiranje poveznica](#links-block)**: sve se poveznice odbijaju, osim onih koje dopustite.
- **[Analiza poveznica](#links-scan)**: poveznice prolaze, a RaidProtect briše samo one koje su problematične.

Možete uključiti oboje: analiza tada provjerava ono što blokiranje propusti (izuzete uloge i kanale, dopuštene domene).

Da ga otvorite, kliknite „**Podesi**“ pokraj „**Poveznice**“ u Automodu.

<Settings start="links" />

### Blokiranje poveznica {#links-block}

Discord prije slanja odbija svaku poruku koja sadrži poveznicu, osim prema vašim [dopuštenim domenama](#links-domains). To je [gotovo pravilo](#rules-catalog) „**Poveznice**“ iz Poruka: ima iste postavke (iznimke, poruka autoru, sankcija) i šalje se Discordu kad kliknete „**Spremi**“.

GIF iz Discordova birača računa se kao poveznica. Dodajte `tenor.com` dopuštenim domenama da propustite GIF-ove.

### Analiza poveznica {#links-scan}

RaidProtect prati svaku objavljenu poveznicu do odredišta, čak i kad je skraćena ili napisana bez `https://`, i uspoređuje je s popisima zlonamjernih stranica. Provjeravaju se i izmijenjene poruke. Analiza je prema zadanim postavkama isključena:

1. Na zaslonu Poveznice kliknite „**Podesi**“ pokraj „**Analiza poveznica**“.
2. Uključite je prekidačem u gornjem desnom kutu.
3. U „**Obrisane poveznice**“ označite što RaidProtect briše.
4. U „**Radnja**“ odaberite što se događa nakon toga.

<Settings start="linkScan" />

| Vrsta poveznice | Što obuhvaća | Na početku |
| --- | --- | --- |
| **Opasne poveznice** | Phishing, prijevara, virus ili IP logger, koji bilježi IP adresu članova. | Brišu se |
| **Sumnjive poveznice** | Oponašaju poznatu stranicu ili preusmjeravaju na neuobičajen način. Bez dokaza: stranica može biti poštena. | Prijavljuju se |
| **Stranice za odrasle** | Pornografija i erotski sadržaj. | Prolaze |
| **Šokantne stranice (gore)** | Stvarno nasilje, ozljede. | Prolaze |
| **Kockanje** <span className="badge-premium">Premium</span> | Internetska kasina i klađenje. | Prolaze |
| **Stranice za upoznavanje** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic i druge stranice za upoznavanje. | Prolaze |
| **Piratstvo** <span className="badge-premium">Premium</span> | Filmovi, serije, igre i softver koji se dijele nezakonito. | Prolaze |
| **Skraćene poveznice i preusmjeravanja** <span className="badge-premium">Premium</span> | bit.ly i slične, ili poveznica koja vodi na drugu stranicu. | Prolaze |

Opasna ili sumnjiva poveznica koju odznačite i dalje se prijavljuje vašem timu. Stranice za odrasle i šokantne stranice ostaju dopuštene u kanalima 18+. Skraćena poveznica uvijek se prati do odredišta: ako vodi na opasnu stranicu, s njom se postupa kao s opasnom poveznicom, i bez Premiuma.

### Radnja {#links-action}

Radnja vrijedi za sve označene poveznice:

- „**Samo brisanje poruke**“: poruka nestaje, bez sankcije.
- „**Obriši i pošalji upozorenje**“: poruka nestaje, a vaš tim odabire sankciju iz [upozorenja](#links-alerts).
- **Sankcija**: poruka nestaje, a njezin se autor automatski sankcionira, u trajanju koje odaberete. Član dobiva najviše jednu sankciju u minuti.

Autor obrisane poruke dobiva obavijest o tome u kanalu, kratkom porukom koja se uklanja nakon 8 sekundi. Možete je isključiti u „**Upozorenja**“.

### Upozorenja {#links-alerts}

Svako je upozorenje [prijava](./reports.md): prikazuje poveznicu, adresu na koju vodi i razlog. Vaš je tim preuzima, odabire sankciju, briše poruku gumbom „**Obriši poruku**“ ili ubuduće propušta tu stranicu gumbom „**Dopusti ovu domenu**“.

Za brisanje poruke potrebno je dopuštenje **Upravljanje porukama**, a za dopuštanje domene **Upravljanje poslužiteljem**.

Upozorenja stižu u vaš [kanal prijava](./reports.md#config-channel) ili, ako ga nemate, u zapisnike moderacije. Kliknite „**Uredi**“ pokraj „**Upozorenja**“ da odaberete drugi kanal, ulogu za spominjanje ili da se ne spominje nitko. Spominjanje se šalje najviše jednom u 5 minuta.

### Dopuštene domene {#links-domains}

Jedan popis vrijedi i za blokiranje i za analizu, uključujući poddomene. Domene pišite u obliku `primjer.hr`, jednu po retku ili odvojene zarezima. Svaka se izmjena primjenjuje odmah.

Analiza nikad ne briše dopuštenu domenu. Ako se nalazi na popisu zlonamjernih stranica, dobivate upozorenje. Ako preusmjerava na drugu stranicu, provjerava se odredište.

**Ograničenja:** 25 domena, 100 uz [Premium](/hr/premium).

### Pozivnice {#links-invites}

Discordove pozivnice podešavaju se u [Drugi poslužitelji](#servers), a zaslon Poveznice podsjeća što se s njima događa. Kad je uključeno „**Blokiraj poveznice**“:

- ako ih Drugi poslužitelji razvrstavaju pomoću popisa, blokiranje ih propušta i odlučuju vaši popisi;
- u suprotnom se blokiraju kao i ostale poveznice.

Opcija „**Blokiraj i pozivnice**“ u pravilu Poveznice odbija ih sve, čak i one koje vaši popisi prihvaćaju.

### Testiraj poveznicu {#links-test}

Na dnu zaslona analize kliknite „**Testiraj poveznicu**“ i zalijepite adresu: RaidProtect provjerava kamo vodi i govori vam što bi s njom učinio, a da ništa ne obriše.

### Iznimke {#links-ignored}

Prema zadanim postavkama analiza ne provjerava ni vaš tim (dopuštenja **Upravljanje poslužiteljem** ili **Upravljanje porukama**) ni botove. U „**Iznimke**“ možete ih uključiti, osim vlasnika poslužitelja, te odabrati kanale, uloge i članove čije poveznice uvijek prolaze. Bot se nikad ne sankcionira, briše se samo njegova poruka.

### Napredne postavke <span className="badge-premium">Premium</span> {#links-advanced}

Uz [Premium](/hr/premium) svaka vrsta poveznice ima vlastitu radnju: prijavi, obriši, obriši i upozori ili obriši i sankcioniraj. Birate i teme dopuštene u kanalima 18+.

## ✉️ Poruke {#rules}

Pravila **Poruke** blokiraju riječi, regexe ili [gotova pravila](#rules-catalog) RaidProtecta u porukama. Kao i [Discordovi filtri](#discord), prolaze kroz Discordov AutoMod: poruka se blokira prije nego što je poslana.

Discord prihvaća samo 6 pravila riječi po poslužitelju. RaidProtect u njih smješta sva vaša pravila, do **25 pravila**: „**Mjesto u Discordu**“ pokazuje koliko je od tih 6 zauzeto, uključujući pravila drugih administratora ili drugih botova. Uz [Premium](/hr/premium) RaidProtect [sam primjenjuje](#rules-raidprotect) pravila koja ondje ne stanu.

Za otvaranje kliknite „**Podesi**“ pokraj „**Poruke**“ u Automodu.

<Settings start="contentRules" />

### Dodavanje pravila {#rules-add}

Odaberite vrstu pravila u izborniku „**Dodaj pravilo…**“:

| Vrsta | Što pravilo blokira |
| --- | --- |
| **Popis riječi** | Poruke koje sadrže neku od riječi. Jedna riječ ili izraz po retku, najviše 60 znakova svaki i najviše 1000 riječi. Prihvaćaju se Discordovi zamjenski znakovi: `riječ*` blokira ono što počinje s „riječ“, a `*riječ*` sve što to sadrži. |
| **Regex** | Poruke u kojima neki od regexa pronađe podudaranje. Jedan regex po retku, najviše 10, svaki najviše 260 znakova, u Discordovom dijalektu (Rust): bez provjera unaprijed ili unatrag i bez povratnih referenci. Regex koji bi Discord odbio označava se prije spremanja, zajedno s problematičnim dijelom. Samo za iskusne: loše napisan regex blokira obične poruke. Prvo ga isprobajte na [regex101](https://regex101.com/?flavor=rust). |
| **Spominjanja** | Spominjanja članova i uloga napisana u poruci: sva osim odabranih ili samo odabrana (najviše 25 članova i 25 uloga). Ping u odgovoru uvijek prolazi, a `@everyone` i `@here` nisu obuhvaćeni. |
| **Gotovo pravilo** | Pogledajte [Gotova pravila](#rules-catalog). |

Pravilo riječi može dobiti i regexe, i obrnuto: njegov zaslon ima redak „**Blokirane riječi**“ i redak „**Regex**“, a poruku blokira čim bilo koji od njih nešto pronađe. Preporučuje se **primjer** poruke koju treba blokirati: pogledajte [Provjere](#rules-checks).

Poslužitelj može imati najviše 25 pravila za poruke. Da biste dodali još jedno, izbrišite neko drugo.

### Gotova pravila {#rules-catalog}

RaidProtect piše i održava ova pravila za vas:

| Pravilo | Što blokira |
| --- | --- |
| **Nativni emojiji** | Unicode emojije (😀, 🎉…), uključujući zastave. Prilagođeni emojiji poslužitelja prolaze, kao i oni koje dodate u „**Dopušteni emojiji**“. |
| **Dopuštena pisma** | Poruke napisane drugim pismom od odabranih (latinica, ćirilica, grčko, hebrejsko, arapsko, korejsko, japansko, kinesko, tajlandsko, indijsko). Brojke, interpunkcija i emojiji uvijek prolaze. |
| **Zalgo** | Tekst pretrpan naslaganim naglascima, koji se prelijeva preko susjednih poruka. |
| **Nevidljivi znakovi** | Nevidljivi razmaci kojima se zaobilaze filtri ili šalju prazne poruke. |
| **Poveznice** | Poruke koje sadrže poveznicu, uključujući skrivene poveznice i poveznice napisane bez `https://` prema nastavcima domena koje prevaranti najviše koriste (`.top`, `.cfd`, `.sbs`, `.xin`…). Uključuje se i sa zaslona [Poveznice](#links-block) i slijedi vaše [dopuštene domene](#links-domains). |
| **Pozivnice** | Sve Discordove pozivnice, osim prilagođene adrese vašeg poslužitelja. Uključuje se i načinom „**Sve odbijene**“ u [Drugi poslužitelji](#servers-working). |
| **Oblikovanje** | Odabrano oblikovanje: veliki naslovi, mali tekst, citati, popisi, blokovi koda, spojleri, skrivene poveznice. |

Kad pravilo ima novu verziju, to piše u njegovom retku „**Verzija**“. Bez Premiuma kliknite „**Ažuriraj**“. Uz [Premium](/hr/premium) samo prelazi na najnoviju verziju.

### Postavke pravila {#rules-settings}

Kliknite pravilo u „**Izmijeni pravilo…**“ da biste podesili:

| Postavka | Učinak |
| --- | --- |
| „**Dopuštene riječi i iznimke**“ | Dopuštene riječi nikad ne pokreću pravilo, čak i ako sadrže blokiranu riječ: najviše 100, najviše 60 znakova svaka, zamjenski znakovi `*` su prihvaćeni. Pravila Zalgo, Nevidljivi znakovi i Oblikovanje nemaju ih. Iznimke su uloge te kanali ili kategorije (najviše 25 od svake vrste) čije poruke prolaze. Kategorija obuhvaća sve svoje kanale. Discord prihvaća 20 uloga po pravilu: iznad toga pravilo mora [primjenjivati RaidProtect](#rules-raidprotect). Pojedinačni član ne može se izuzeti. |
| „**Naziv, poruka i razlog**“ | Naziv pravila, poruka koju autor blokirane poruke vidi umjesto Discordove i razlog koji se prilaže sankcijama. Vlastita poruka pravila zauzima jedno od 6 Discordovih pravila, koje dijeli samo s pravilima s istom porukom. |
| „**Sankcija**“ | RaidProtectova sankcija koja se primjenjuje kad pravilo blokira poruku. Novo pravilo počinje s timeoutom od 10 minuta. „**Nema, samo blokirana poruka**“ ne sankcionira. Ako više pravila blokira istu poruku, primjenjuje se najteža sankcija. |
| „**Primjeri**“ | Poruke koje pravilo mora blokirati i druge, slične, koje mora propustiti. Najviše 10 na svakom popisu. Kad je poruka koju treba propustiti blokirana, zaslon navodi riječ ili regex koji je to uzrokovao. |

Ispod opisa pravila jedan redak kaže gdje pravilo radi: „**Discord, pravilo „Poruke“**“, „**RaidProtect**“ uz Premium ili „**Nije primijenjeno**“ s razlogom (6 Discordovih pravila je popunjeno, previše iznimki, uzorak koji Discord ne zna pročitati).

Kad je svih 6 Discordovih pravila popunjeno, mjesta idu najstarijim pravilima. Bez Premiuma popis to pokazuje: deaktivirajte pravilo koje može pričekati i njegovo mjesto pri spremanju prelazi na sljedeće. Ako preuzeto pravilo ne nađe mjesto, zaslon upozorava da će izvornik biti izbrisan iz Discorda bez zamjene: oslobodite mu mjesto ili ga uklonite da biste zadržali izvornik.

### Pravila koja primjenjuje RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Uz [Premium](/hr/premium) pravilo koje ne stane u Discord primjenjuje RaidProtect, s istim riječima, istim iznimkama i istom sankcijom. To se događa kad:

- je svih 6 Discordovih pravila riječi popunjeno;
- pravilo izuzima više od 20 uloga;
- Discord ne zna pročitati njegov uzorak;
- [pravilo profila](#profile-raidprotect) ima vlastite iznimke ili pravilo profila poslužitelja pripada administratoru ili drugom botu.

Discord blokira poruku prije slanja. RaidProtect je pak briše odmah nakon slanja, a provjerava i izmijenjene poruke. Pravila nikad ne pogađaju članove s dopuštenjem **Administrator** ili **Upravljanje poslužiteljem**, kao ni kod Discorda.

„**Proračun izvršavanja**“ na vrhu popisa pokazuje koliki su dio ta pravila već iskoristila. Pravilo zbog kojeg bi bio premašen odbija se: pojednostavnite ga ili deaktivirajte neko drugo. Ako provjera nekog pravila postane prezahtjevna, RaidProtect ga isključuje i to piše na njegovu zaslonu: izmijenite njegov uzorak da biste ga ponovno pokrenuli.

Ako poslužitelj izgubi Premium, ta se pravila čuvaju, ali se više ne primjenjuju.

### Provjere prije spremanja {#rules-checks}

Prije spremanja RaidProtect testira svako pravilo:

- njegovi se primjeri ponovno provjeravaju pri svakoj izmjeni: mora blokirati poruke koje treba blokirati i propustiti ostale;
- isprobava se na običnim porukama i nadimcima, na više jezika. Ako bi blokiralo zamjetan dio njih, RaidProtect vas upozorava s primjerima i odbija ga spremiti iznad određene granice;
- pravilo koje bi blokiralo sve poruke ili koje već postoji dvaput odbija se.

Pravilo koje treba ispraviti sprječava spremanje: zaslon kaže koje i zašto.

### Spremanje {#rules-save}

Vaše promjene čekaju dok ne kliknete „**Spremi**“: tada odlaze u Discord odjednom. „**Odbaci izmjene**“ vraća posljednju spremljenu verziju. Zaslon Automoda podsjeća na nespremljene izmjene i na to tko ih je napravio.

:::warning
RaidProtectu je potrebno dopuštenje **Upravljanje poslužiteljem** za stvaranje svojih pravila AutoModa i **Privremeno isključivanje članova** za izricanje timeouta.
:::

### Pravila drugih administratora {#rules-adopt}

RaidProtect ne mijenja pravila riječi koja je izradio administrator ili drugi bot. Navedena su u „**Pravila drugih administratora**“.

Odaberite jedno u „**Preuzmi pravilo…**“ da biste njime upravljali iz RaidProtecta: postaje jedno pravilo sa svojim riječima, regexima, iznimkama i porukom, a izvornik se briše kad se izrade pravila RaidProtecta.

## 🔗 Drugi poslužitelji {#servers}

Filtar **Drugi poslužitelji** nadzire sve što upućuje na druge Discord poslužitelje: **pozivnice**, **proslijeđene poruke**, **poveznice na kanale** i **poveznice na događaje**, kao i **oznake poslužitelja** koje prikazuju vaši članovi. Blokira divlje reklamiranje te konkurentske ili zlonamjerne poslužitelje, a ne dira vaše partnere.

### Kako to radi? {#servers-working}

Tri ponašanja podešavaju se zasebno, svako u jednom od ovih načina:

- „**Isključeno**“: ništa se ne filtrira.
- „**Crna lista**“: poslužitelji s popisa se odbijaju, ostali prolaze.
- „**Bijela lista**“: prolaze samo poslužitelji s popisa, svi ostali se odbijaju.
- „**Sve odbijene**“, samo za pozivnice: Discord odbija svaku pozivnicu prije slanja, bez obzira na vaše popise. To je [gotovo pravilo](#rules-catalog) „**Pozivnice**“.

| Ponašanje | Što se događa ako je odbijeno |
|---|---|
| **Pozivnica** | Poruka koja sadrži pozivnicu se briše. Poveznice `ptb.` i `canary.` također se računaju, a pozivnice skrivene u embedu, komponenti ili proslijeđenoj poruci čitaju se, kao i naknadno izmijenjene poruke. |
| **Proslijeđena poruka ili poveznica na kanal** | Briše se poruka proslijeđena s tog poslužitelja ili poruka koja sadrži poveznicu na jedan od njegovih kanala ili događaja. |
| **Prikazana oznaka poslužitelja** | Član se stavlja u **karantenu** s [ulogom jaila](./sanctions.mdx#jail). Karantena se ukida čim ukloni oznaku. |

Vaš vlastiti poslužitelj uvijek prolazi, bilo kojom svojom pozivnicom, a vaš tim (dopuštenja **Upravljanje poslužiteljem** ili **Upravljanje porukama**) nikad nije na meti. Pozivnice i oznake RaidProtectovih poslužitelja također uvijek prolaze.

### Konfiguracija {#servers-config}

1. U Automodu kliknite „**Podesi**“ pokraj „**Drugi poslužitelji**“.
2. Uključite filtar prekidačem gore desno, a zatim odaberite način za svako ponašanje.

<Settings start="serverRefs" />

#### Pozivnice za prijatelje i grupe <span className="badge-premium">Premium</span> {#servers-private}

Pozivnica za prijatelja ili privatnu grupu ne vodi ni na koji poslužitelj. Na dnu zaslona s [popisima](#servers-lists), birač „**Pozivnice za prijatelje i grupe**“ zasebno određuje njihovu sudbinu, čim način „**Pozivnica**“ nije na „**Isključeno**“:

- „**Prati popis**“ *(zadano)*: prolaze uz crnu listu, a brišu se uz bijelu.
- „**Uvijek dopuštene**“: prihvaćaju se, bez obzira na popis.
- „**Uvijek brisane**“: brišu se, bez obzira na popis.

Bez Premiuma uvijek prate popis.

:::tip
Ako napustite zaslon filtra koji ste izmijenili, a niste ga uključili, RaidProtect vam predlaže da ga uključite prije odlaska („**Ostavi isključeno**“ je unaprijed odabrano).
:::

### Sankcija {#servers-sanction}

Svaka odbijena poruka se briše. U „**Sankcija za obrisane poruke**“ odaberite dodatno i sankciju za autora ili „**Samo brisanje poruke**“. Za timeout, mute, jail ili ban odaberite i njezino trajanje.

Sankcija se primjenjuje najviše jednom u minuti po članu: član koji zalijepi više pozivnica zaredom sankcionira se samo jednom.

Ako je [Discordov AutoMod](./anti-spam.mdx#automod) već blokirao poruku, nema što brisati: našu sankciju primjenjujemo samo ako je teža od Discordove.

### Iznimke {#servers-ignored}

Zaslon „**Iznimke**“ okuplja ono što filtar uvijek propušta, najviše 25 za svaki birač:

- „**Zanemareni kanali i kategorije**“: na primjer vaš kanal za partnerstva. Nijedna poruka iz tih kanala, njihovih niti ni kanala tih kategorija ne briše se niti sankcionira. Mogu se odabrati i kanali obavijesti te forumi.
- „**Zanemarene uloge**“: nijedna poruka člana koji nosi jednu od tih uloga ne briše se niti sankcionira.
- „**Zanemareni članovi**“: nijedna poruka tih članova ne briše se niti sankcionira. Praktično za člana vašeg tima koji objavljuje pozivnice vaših partnera, a nema dopuštenje Upravljanje porukama.

Provjera **prikazane oznake poslužitelja** ostaje aktivna i u zanemarenim kanalima: cilja člana, a ne kanal u kojem piše.

### Popisi poslužitelja {#servers-lists}

Popisi imaju vlastiti zaslon: na zaslonu filtra kliknite „**Podesi**“ pokraj „**Popisi**“. On odozgo prema dolje okuplja crnu listu i njezina dva prekidača, bijelu listu i njezina dva prekidača, a zatim [pozivnice za prijatelje i grupe](#servers-private).

Svaki popis ima svoj birač, „**Crna lista**“ i „**Bijela lista**“, s brojem poslužitelja koje sadrži. Drugi birač prikazuje nastavak popisa iznad 25 poslužitelja.

1. U biraču popisa odaberite „**Dodaj poslužitelje**“.
2. Zalijepite jednu ili više još važećih pozivnica (npr. `discord.gg/primjer`), odvojenih zarezima, razmacima ili prijelomima retka: iz njih se čitaju naziv i ID svakog poslužitelja. Sam ID se ne prihvaća. Neispravna ili istekla pozivnica se prijavljuje, a ne blokira ostale.

Poslužitelj koji je već na popisu jednostavno mijenja popis. Za uklanjanje poslužitelja odaberite ih u biraču njihova popisa.

**Ograničenja:** 25 poslužitelja po popisu, 50 po popisu uz [Premium](/hr/premium). Bez Premiuma drugi birač je zasivljen i najavljuje dodatnih 25 mjesta; poslužitelj koji se vrati na besplatno zadržava svoje unose.

#### Prekidači popisa {#servers-switches}

Četiri prekidača nadopunjuju popise, a ne zauzimaju mjesto na njima. Svaki se čita kao unos svojeg popisa: „**Uključi**“ ga dodaje, „**Ukloni**“ ga uklanja. Ispod crne liste:

- „**Poslužitelji 18+**“: odbija pozivnice za poslužitelj koji je Discord označio kao 18+.
- „**Poslužitelji s manje od 1.000 članova**“: odbija pozivnice za male poslužitelje.

Ispod bijele liste:

- „**Provjereni poslužitelji**“: prihvaća pozivnice za poslužitelj koji je Discord provjerio (marke, izdavači, kreatori) te službene Discordove poslužitelje, poput Discord Town Halla i Discord Developersa.
- „**Poslužitelji s više od 10.000 članova**“: prihvaća pozivnice za velike poslužitelje.

Prekidači crne liste koriste se samo ako je „**Pozivnica**“ na crnoj listi, a oni bijele liste samo ako je na bijeloj (provjereni poslužitelji vrijede i za ostala ponašanja postavljena na bijelu listu). Prekidač bez učinka to javlja ispod svojeg naziva. Proslijeđene poruke, poveznice na kanale i oznake nose samo ID poslužitelja: pragovi broja članova i 18+ ne odnose se na njih. Vaš poslužitelj i RaidProtectovi poslužitelji uvijek prolaze.

Uz [Premium](/hr/premium) se oba praga broja članova mogu prilagoditi: gumb „**Podesi**“ zamjenjuje „**Uključi**“ i otvara prozor u kojem označite prekidač i upišete broj članova (do 1.000.000). Ako ostane prazan, prag se vraća na zadanu vrijednost, 1.000 za male poslužitelje i 10.000 za velike.

:::tip
Za dopuštanje samo pozivnica vaših partnera postavite „**Pozivnica**“ na „**Bijela lista**“ i dodajte svoje partnere na bijelu listu. Prazna bijela lista odbija sve pozivnice za druge poslužitelje.
:::

### Zapisnici {#servers-logs}

Svaka sankcija i svaka karantena bilježe se u vašim [zapisnicima moderacije](./moderation.mdx#logs), s dotičnim poslužiteljem i kanalom. Poruka obrisana bez sankcije („**Samo brisanje poruke**“) također se bilježi. Sankcije se pojavljuju u [povijesti sankcija](./sanctions.mdx), s razlozima „Odbijena pozivnica na poslužitelj“, „Odbijena pozivnica prijatelja ili grupe“ (Premium), „Odbijena proslijeđena poruka, poveznica na kanal ili događaj poslužitelja“ ili „Odbijena oznaka poslužitelja“.

## 👤 Profili članova {#profile}

Pravila **Profila članova** otkrivaju imena koja stvaraju problem: simbole kojima se ime penje na vrh popisa članova, stilizirana slova, druga pisma ili riječi i regexe po vašem izboru. Član se **stavlja u karantenu putem Discorda**: dok god se ime podudara, ne može pisati, reagirati ni se pridružiti glasovnom kanalu. Karantena se ukida čim promijeni ime.

Discord prihvaća samo **jedno pravilo profila po poslužitelju**, s najviše 10 regexa i 1000 riječi. RaidProtect u njega smješta sva vaša pravila profila, do **10 pravila**: „**Discordovo pravilo za profile**“ pokazuje zauzeto mjesto. Uz [Premium](/hr/premium) RaidProtect [sam primjenjuje](#profile-raidprotect) ona koja ondje ne stanu.

Za otvaranje kliknite „**Podesi**“ pokraj „**Profili članova**“ u Automodu.

<Settings start="profileRules" />

### Dodavanje pravila {#profile-add}

Odaberite vrstu pravila u izborniku „**Dodaj pravilo…**“:

| Vrsta | Što pravilo otkriva |
| --- | --- |
| **Popis riječi** | Imena koja sadrže neku od riječi. Ista ograničenja i isti zamjenski znakovi kao za [poruke](#rules-add). |
| **Regex** | Imena u kojima neki od regexa pronađe podudaranje. Najviše 10, u Discordovom dijalektu. |
| **Hoisting** | Imena koja počinju simbolom (`!`, `.`, `(`…) kako bi se popela na vrh popisa članova. |
| **Posebni znakovi u imenu** | Imena sa stiliziranim slovima (𝓐, Ⓐ, Ａ, ᴀ), koja izmiču pretraživanju i filtrima. |
| **Dopuštena pisma u imenu** | Imena napisana drugim pismom od odabranih (latinično, ćirilično, grčko, hebrejsko, arapsko, korejsko, japansko, kinesko, tajlandsko, indijsko). Brojevi, interpunkcija i emojiji uvijek prolaze. |

Posljednja tri su gotova pravila koja RaidProtect održava kao i ona za [poruke](#rules-catalog).

### Izuzete uloge i uloga za preimenovanje {#profile-common}

Dvije postavke vrijede za sva vaša pravila profila. Odabiru se na vrhu zaslona „**Profili članova**“:

| Postavka | Učinak |
| --- | --- |
| „**Izuzete uloge**“ | Njihovi članovi nikad se ne stavljaju u karantenu zbog imena. Najviše 20 uloga. |
| „**Uloga za preimenovanje**“ | Daje se članovima u karanteni i uklanja čim se ime ispravi. S dopuštenjem **Promjena nadimka** mogu sami ispraviti ime. „**Stvori jedan za mene**“ stvara ulogu koja ima samo to dopuštenje. |

:::warning
Za davanje uloge za preimenovanje RaidProtectu je potrebno dopuštenje **Upravljanje ulogama**, a njegova uloga mora biti iznad uloge za preimenovanje. Uloga koja ima moderatorska dopuštenja ili kojom upravlja integracija nikad se ne daje. Zaslon upozorava ako postoji problem.
:::

### Postavke pravila {#profile-settings}

Kliknite pravilo u „**Izmijeni pravilo…**“ da biste podesili njegov naziv, razlog, dopuštene riječi i, za pravilo riječi ili regexa, primjere. Pravilo riječi ili regexa može uz karantenu dati i „**Dodatnu sankciju**“, s razlogom kao obrazloženjem. „**Nema, samo karantena**“ ne sankcionira. Gotova pravila stavljaju u karantenu, bez sankcije.

Pravila profila prolaze iste [provjere](#rules-checks) i isto [spremanje](#rules-save) kao pravila za poruke.

### Automatsko preimenovanje <span className="badge-premium">Premium</span> {#profile-rename}

Uz [Premium](/hr/premium) RaidProtect može sam ispraviti nadimak člana u karanteni, čime se karantena ukida. Prekidač „**Automatsko preimenovanje**“ nalazi se na zaslonu svakog od tri gotova pravila:

| Pravilo | Što RaidProtect radi |
| --- | --- |
| **Hoisting** | Uklanja simbole s početka nadimka. |
| **Posebni znakovi u imenu** | Zamjenjuje stilizirana slova običnim slovima. |
| **Dopuštena pisma u imenu** | Uklanja slova drugih pisama ili preuzima drugo ime člana (njegovo prikazano ime ili korisničko ime). |

Član se preimenuje tek kad ga pravilo stavi u karantenu. Ako se ne može pronaći ispravno ime, umjesto toga dobiva [ulogu za preimenovanje](#profile-common).

:::warning
RaidProtectu je za preimenovanje člana potrebno dopuštenje **Upravljanje nadimcima**. Bez njega je preimenovanje pauzirano i to piše na zaslonu.
:::

### Pravila profila koja primjenjuje RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Uz [Premium](/hr/premium) pravilo profila može imati vlastite izuzete uloge, uz one koje vrijede za sva pravila: kliknite „**Izmijeni**“ pokraj „**Dopuštene riječi i iznimke**“ na zaslonu pravila. Discord to ne može, pa RaidProtect to pravilo primjenjuje sam, kao i ona koja ne stanu u Discordovo pravilo profila.

Ime članova provjerava se pri dolasku i pri svakoj promjeni. Odbijeno ime stavlja člana u karantenu s [ulogom Jail](./sanctions.mdx#jail), a ona se ukida čim ime više ne stvara problem. Ako uloga Jail nije postavljena, ta pravila nikoga ne stavljaju u karantenu: zaslon to pokazuje.

### Pravilo profila administratora {#profile-adopt}

Ako je administrator ili drugi bot već izradio pravilo profila poslužitelja, ono zauzima jedino mjesto: vaša pravila ne stanu dok ono postoji (uz Premium [ih primjenjuje RaidProtect](#profile-raidprotect)). Odaberite ga u „**Preuzmi pravilo…**“: njegove riječi i regexi postaju vaša pravila, njegove izuzete uloge postaju izuzete uloge svih vaših pravila profila, a izvornik se briše pri spremanju, neposredno prije izrade pravila RaidProtecta.

## 🛡️ Discordovi filtri {#discord}

**Discordovi filtri** su tri filtra Discordova AutoModa, podešena iz RaidProtecta. Discord ih primjenjuje sam: poruka se blokira prije slanja i nitko je ne vidi.

- **Spam spominjanja**: blokira poruku koja istodobno spominje previše članova i uloga.
- **Spam**: blokira poruke koje Discord prepoznaje kao spam. Discord sam odlučuje što je spam.
- **Označene riječi**: blokira riječi s popisa koje Discord održava.

Za otvaranje kliknite „**Podesi**“ pokraj „**Discordovi filtri**“ u Automodu, a zatim odaberite filtar. Svaki se filtar uključuje svojim prekidačem. Filtar koji nikad nije podešen počinje isključen.

:::warning
RaidProtectu je potrebno dopuštenje **Upravljanje poslužiteljem** za stvaranje i izmjenu Discordovih pravila AutoModa.
:::

### Spam spominjanja {#discord-mentions}

- „**Spominjanja po poruci**“: odaberite najviše 5, 10, 15, 20, 30 ili 50 spominjanja po poruci (zadano 20) ili kliknite „**Prilagođeno**“ za bilo koji broj od 1 do 50. Svaki član i svaka uloga računaju se jednom.
- „**Otkrivanje navala spominjanja**“: Discord uočava i spominjanja poslana u naletu kroz više poruka. Uključeno je prema zadanim postavkama.

### Označene riječi {#discord-words}

- „**Discordovi popisi**“: označite popise koje treba blokirati, „**Psovke**“, „**Seksualni sadržaj**“ i „**Uvrede i pogrde**“. Posljednja dva označena su prema zadanim postavkama.
- „**Dopuštene riječi**“: riječi koje se nikad ne blokiraju, čak ni ako su na popisu. Jedna riječ po retku ili odvojene zarezima, najviše 60 znakova po riječi i najviše 1000 riječi. Discordovi zamjenski znakovi `*` su dopušteni.
- „**Riječi koje RaidProtect dopušta**“: riječi koje Discordovi popisi pogrešno blokiraju na jeziku poslužitelja. Za francuski jedan popis dopušta francusku riječ „retard“ („kašnjenje“) i sve njezine oblike. Označite ga u prozoru dopuštenih riječi. RaidProtect te popise održava ažurnima: prelaze na najnoviju verziju uz [Premium](/hr/premium) ili, bez Premiuma, kad kliknete „**Ažuriraj pravila**“.
- „**Najčešće blokirane riječi**“ <span className="badge-premium">Premium</span>: 20 riječi s Discordovih popisa koje su blokirale najviše poruka u zadnjih 30 dana. Odaberite ih u „**Dopusti**“ da biste ih dodali svojim dopuštenim riječima. RaidProtect čuva samo riječ, nikad poruku.

### Zajedničke postavke {#discord-common}

Svaki filtar ima svoje postavke:

| Postavka | Učinak |
|---|---|
| „**Iznimke**“ | Uloge (najviše 20) te kanali ili kategorije (najviše 25) koje filtar propušta. Kategorija obuhvaća sve svoje kanale. Discord ne dopušta izuzimanje pojedinačnog člana. |
| „**Poruka autoru**“ | Poruka koju Discord prikazuje autoru blokirane poruke. Ostavite prazno da se ne prikaže nikakva. |
| „**Kanal alerta**“ | Kanal u koji Discord objavljuje alert s blokiranom porukom. Bez kanala nema alerta. |
| „**Sankcija**“ | RaidProtectova sankcija koja se primjenjuje kad Discord blokira poruku: upozorenje, timeout (zadano 10 minuta), mute, jail, izbacivanje, softban ili ban. „**Nema, samo blokirana poruka**“ ne sankcionira. |

Promjene se šalju Discordu kad spremite.

### Pravila već stvorena u Discordu {#discord-existing}

Discord prihvaća samo jedan filtar svake vrste po poslužitelju. Ako ste ga već podesili u postavkama poslužitelja, RaidProtect ga preuzima s njegovim postavkama i nazivom: mijenja ga, nikad ga ne zamjenjuje.

## Često postavljana pitanja {#faq}

### Kako blokirati poveznice na svom Discord poslužitelju?

U `/settings` > Zaštita > Automod > Poveznice uključite „**Blokiraj poveznice**“, dodajte svoje [dopuštene domene](#links-domains) i spremite. Ako želite propustiti poveznice i brisati samo opasne, umjesto toga uključite [analizu poveznica](#links-scan).

### Mogu li moji partneri i dalje dijeliti svoju pozivnicu?

Da. Dodajte ih na bijelu listu filtra Drugi poslužitelji ili ih ostavite izvan crne liste. Možete i [zanemariti kanal](#servers-ignored) u kojem objavljujete partnerstva.

### Što se događa kad član ukloni odbijenu oznaku?

Njegova se karantena automatski ukida.

### Filtriraju li se moderatori?

Ne. Članovi koji imaju dopuštenje Upravljanje poslužiteljem ili Upravljanje porukama nikad nisu na meti filtra Drugi poslužitelji.
