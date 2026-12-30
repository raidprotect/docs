---
title: "Discord AutoMod: filtriranje poveznica, riječi i slika"
heading: "AutoMod: filtriranje poveznica, riječi i slika"
sidebar_label: Automod
description: "Blokirajte poveznice, zabranjene riječi, pozivnice i slike prijevara na svom Discord poslužitelju uz AutoMod koji podešavate iz RaidProtecta."
keywords: ["psovke", "ružne riječi", "zabranjene riječi", "filter", "blokiranje riječi", "blokiranje linkova", "reklame", "Discord pozivnice", "anti-link"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Poveznica [prijevare](/learn/discord-scams), uvreda ili pozivnica na drugi poslužitelj mogu se objaviti u bilo koje doba, čak i kad nijedan moderator nije prisutan. **Automod** RaidProtecta sam uklanja takav sadržaj, svojim filtrima i filtrima **Discordova AutoModa**, okupljenima na jednom zaslonu. Svaki filtar ima vlastitu sankciju za autora poruke.

<InBrief>

- <BotIcon name="Filter" />**Čemu služi:** blokira poveznice, datoteke, riječi, pozivnice i nadimke koje ne želite.
- <BotIcon name="ScamLens" />**Prema zadanim postavkama:** filtar [Slike](#images) je aktivan. Ostale uključujete prema potrebi.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Zaštita', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Kako radi Automod? {#working}

Dva alata imaju gotovo isti naziv:

- **Discordov AutoMod** ugrađen je u Discord. Blokira poruku **prije slanja**: nitko je ne vidi. RaidProtect umjesto Vas stvara i podešava njegova pravila.
- **RaidProtectov Automod** je zaslon koji okuplja sve filtre. Za one koje Discord ne nudi RaidProtect čita poruku i briše je **odmah nakon slanja**.

Evo filtara, redoslijedom kojim ih zaslon prikazuje:

| Filtar | Što cilja | Tko ga primjenjuje |
| --- | --- | --- |
| [Slike](#images) | Poznate slike prijevara | RaidProtect |
| [Datoteke](#files) | Odbijene ekstenzije, poput `.exe` | RaidProtect |
| [Poveznice](#links) | Sve poveznice ili samo opasne | Discord za blokiranje, RaidProtect za analizu |
| [Poruke](#rules) | Riječi, regexi i gotova pravila | Discord, a RaidProtect uz <PremiumTag /> |
| [Drugi poslužitelji](#servers) | Pozivnice, proslijeđene poruke i oznake poslužitelja | RaidProtect ili Discord ako su sve pozivnice odbijene |
| [Profili članova](#profile) | Nadimci koji stvaraju problem | Discord, a RaidProtect uz <PremiumTag /> |
| [Discordovi filtri](#discord) | Spam, spam spominjanja i označene riječi | Discord |

## <BotIcon name="Settings" />Podešavanje Automoda {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**“.
3. Kliknite „**Podesi**“ pokraj „**Automod**“.
4. Kliknite „**Podesi**“ pokraj filtra koji želite podesiti.

<Settings start="automod" />

Dok je filtar isključen, dno njegova zaslona to podsjeća: „**Filtar je isključen**: gornja pravila se ne primjenjuju“, s gumbom „**Uključi**“. Ako napustite zaslon filtra koji ste izmijenili, a niste ga uključili, RaidProtect Vam nudi da ga uključite prije odlaska („**Ostavi isključeno**“ je unaprijed odabrano).

## <BotIcon name="ScamLens" />Slike prijevara {#images}

Filtar **Slike** je **aktivan prema zadanim postavkama**, bez ikakvog podešavanja.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens briše poznate slike prijevara (kripto prijevare, lažne nagradne igre, lažne promocije kockarnica) i sankcionira njihova autora. Saznajte kako radi, kako odabrati sankciju i što je katalog slika.

</FeatureCard>

## <BotIcon name="Rules" />Ekstenzije datoteka {#files}

Filtar **Ekstenzije datoteka** briše datoteke čija je ekstenzija odbijena. Možete blokirati neke ekstenzije (crna lista) ili dopustiti samo neke (bijela lista), na cijelom poslužitelju ili kanal po kanal.

- Vaš tim (dopuštenja **Upravljanje poslužiteljem** ili **Upravljanje porukama**) nikad nije na meti.
- Računaju se i datoteke u proslijeđenoj poruci.
- Nit slijedi pravila svog kanala.

### Konfiguracija {#files-config}

<SettingsPath to={['Zaštita', 'Automod', 'Datoteke']} />

1. Uključite filtar prekidačem gore desno.
2. Pod „**Cijeli poslužitelj**“ odaberite način: „**Isključeno**“, „**Crna lista**“ ili „**Bijela lista**“.
3. Označite **skupine**: Izvršne datoteke, Slike, Videozapisi, Audio, Arhive, Dokumenti.
4. Po potrebi upišite druge ekstenzije odvojene zarezima, na primjer `exe, msi`. Točka je neobavezna.

Jedno pravilo prihvaća najviše 50 slobodnih ekstenzija, uz skupine.

<Settings start="files" />

:::warning
Bijela lista bez ekstenzija ne prihvaća nijednu datoteku: svaka poslana datoteka se briše.
:::

### Pravila po kanalu i po kategoriji {#files-channels}

Birač „**Dodaj, izmijeni ili ukloni kanal**“ služi za sve:

- **Dodavanje pravila:** odaberite „**Dodaj kanal**“, zatim kanal, nit ili kategoriju. Pravilo kategorije vrijedi za sve njezine kanale.
- **Izmjena pravila:** odaberite već podešen kanal.
- **Uklanjanje pravila:** odaberite način „**Obriši**“.

Pravila se zbrajaju: ekstenzija koju nijedno pravilo ne navodi prolazi kroz sva pravila. Ako više pravila navodi istu ekstenziju, odlučuje **najpreciznije**: kanal, zatim kategorija, zatim poslužitelj. Na primjer, `.exe` dopušten u kanalu prolazi unatoč crnoj listi poslužitelja.

| | Besplatno | <PremiumTag /> |
|---|---|---|
| **Pravila po kanalu** | 1 (prvi postavljeni kanal) | 20 kanala ili kategorija |
| **Pravilo kategorije** | Ne | Da |

Bez Premiuma se višak pravila čuva, ali su neaktivna.

### Oštećene datoteke {#files-disguised}

Datoteka preimenovana da se predstavi kao slika ili videozapis (`.exe` preimenovan u `.png`) prepoznaje se: Discord je ne zna pročitati kao pravu sliku.

Bijela lista je uvijek odbija. Opcija „**Uvijek odbij oštećene datoteke**“ briše je i u svim kanalima, čak i bez bijele liste.

### Sankcija {#files-sanction}

Svaka odbijena datoteka se briše zajedno sa svojom porukom. U „**Sankcija za obrisane poruke**“ odaberite dodatno i sankciju za autora ili „**Samo brisanje poruke**“. Sankcija se primjenjuje najviše jednom u minuti po članu.

Svaka obrisana poruka bilježi se u Vašim [moderacijskim zapisnicima](./moderation.mdx#logs), s datotekom, kanalom i ekstenzijom o kojoj je riječ. Sankcije se pojavljuju u [povijesti sankcija](./sanctions.mdx) s razlogom „Datoteka s odbijenom ekstenzijom“.

### Iznimke {#files-ignored}

Na dnu zaslona kliknite „**Uredi**“ pokraj „**Iznimke**“ kako biste odabrali uloge i članove čije datoteke uvijek prolaze, najviše 25 za svaki birač. Za kanal mu radije dodijelite [vlastito pravilo](#files-channels).

## <BotIcon name="Search" />Poveznice {#links}

Zaslon **Poveznice** okuplja sve što se tiče poveznica objavljenih u porukama. Dva su načina:

- **[Blokiranje poveznica](#links-block)**: sve su poveznice odbijene, osim onih koje dopustite.
- **[Analiza poveznica](#links-scan)**: poveznice prolaze, a RaidProtect briše samo one koje stvaraju problem.

Možete uključiti oboje: analiza tada provjerava ono što blokiranje propušta (izuzete uloge i kanali, dopuštene domene). Jedan popis [dopuštenih domena](#links-domains) vrijedi za oboje.

<SettingsPath to={['Zaštita', 'Automod', 'Poveznice']} />

<Settings start="links" />

### Blokiranje poveznica {#links-block}

Discord odbija svaku poruku koja sadrži poveznicu, prije slanja, osim prema Vašim [dopuštenim domenama](#links-domains) i [stranicama za GIF-ove](#links-gifs).

To je [gotovo pravilo](#rules-catalog) „**Poveznice**“ iz Poruka: ima iste postavke (iznimke, poruka autoru, sankcija) i odlazi Discordu kad kliknete „**Spremi**“.

#### GIF-ovi {#links-gifs}

GIF odabran u Discordu zapravo je poveznica. Zato pravilo propušta **Tenor**, **Klipy**, **Giphy** i **Imgur**. Da biste blokirali neku od tih stranica, isključite je u „**Dopuštene stranice za GIF-ove i slike**“, a zatim spremite.

### Analiza poveznica {#links-scan}

RaidProtect prati svaku objavljenu poveznicu do odredišta, čak i skraćenu ili napisanu bez `https://`, i uspoređuje je s popisima zlonamjernih stranica. Provjeravaju se i izmijenjene poruke. Analiza je prema zadanim postavkama isključena.

<SettingsPath to={['Zaštita', 'Automod', 'Poveznice', 'Analiza poveznica']} />

1. Uključite analizu prekidačem gore desno.
2. U „**Obrisane poveznice**“ označite što RaidProtect briše.
3. U „**Radnja**“ odaberite što se događa zatim.

<Settings start="linkScan" />

| Vrsta poveznice | Što obuhvaća | Na početku |
| --- | --- | --- |
| **Opasne poveznice** | Phishing, prijevara, virus ili IP logger, koji bilježi IP adresu članova. | Brišu se |
| **Sumnjive poveznice** | Oponašaju poznatu stranicu ili neobično preusmjeravaju. Bez dokaza: stranica može biti poštena. | Označavaju se |
| **Stranice za odrasle** | Pornografija i erotski sadržaj. | Prolaze |
| **Šokantne stranice (gore)** | Stvarno nasilje, ozljede. | Prolaze |
| **Kockanje** <PremiumTag /> | Kockarnice i online klađenje. | Prolaze |
| **Stranice za upoznavanje** <PremiumTag /> | Tinder, Badoo, Meetic i druge stranice za upoznavanje. | Prolaze |
| **Piratstvo** <PremiumTag /> | Filmovi, serije, igre i softver dijeljeni nezakonito. | Prolaze |
| **Skraćene poveznice i preusmjeravanja** <PremiumTag /> | bit.ly i druge ili poveznica koja vodi na drugu stranicu. | Prolaze |

- Opasna ili sumnjiva poveznica koju **odznačite** i dalje se prijavljuje Vašem timu.
- Stranice za odrasle i šokantne stranice dopuštene su u **kanalima 18+**.
- **Skraćena poveznica** uvijek se prati: ako vodi na opasnu stranicu, tretira se kao opasna poveznica, i bez Premiuma.

### Radnja {#links-action}

Radnja vrijedi za sve označene poveznice:

- „**Samo brisanje poruke**“: poruka nestaje, bez sankcije.
- „**Obriši i pošalji upozorenje**“: poruka nestaje, a Vaš tim bira sankciju iz [upozorenja](#links-alerts).
- **Sankcija**: poruka nestaje, a autor se automatski sankcionira, s trajanjem po Vašem izboru. Član dobiva najviše jednu sankciju u minuti.

Autor obrisane poruke dobiva obavijest o tome u kanalu, kratkom porukom koja se uklanja nakon 8 sekundi. Možete je isključiti u „**Upozorenja**“.

### Upozorenja {#links-alerts}

Svako upozorenje je [prijava](./reports.md): prikazuje poveznicu, adresu na koju vodi i razlog. Vaš tim je preuzima, a zatim može:

- odabrati sankciju;
- obrisati poruku gumbom „**Obriši poruku**“ (dopuštenje **Upravljanje porukama**);
- ubuduće propustiti stranicu gumbom „**Dopusti ovu domenu**“ (dopuštenje **Upravljanje poslužiteljem**).

Upozorenja stižu u vaš [kanal prijava](./reports.md#config-channel) ili, ako ga nemate, u zapisnike moderacije. Kliknite „**Uredi**“ pokraj „**Upozorenja**“ da odaberete drugi kanal, ulogu za spominjanje ili da se ne spominje nitko. Spominjanje se šalje najviše jednom u 5 minuta.

### Dopuštene domene {#links-domains}

Isti popis vrijedi za blokiranje i za analizu, uključujući poddomene. Domene pišite poput `primjer.hr`, jednu po retku ili odvojene zarezima. Svaka izmjena primjenjuje se odmah.

Analiza nikad ne briše dopuštenu domenu, ali ostaje oprezna:

- ako se nalazi na popisu zlonamjernih stranica, dobivate upozorenje;
- ako preusmjerava na drugu stranicu, provjerava se odredište.

**Ograničenja:** 25 domena, 100 uz <PremiumTag />.

### Pozivnice {#links-invites}

Discordove pozivnice podešavaju se u [Drugim poslužiteljima](#servers), a zaslon Poveznice podsjeća što im se događa. Kad je „**Blokiraj poveznice**“ aktivno:

- ako ih Drugi poslužitelji razvrstavaju popisom, blokiranje ih propušta i odlučuju Vaši popisi;
- u suprotnom se blokiraju kao i ostale poveznice.

Opcija „**Blokiraj i pozivnice**“ u pravilu Poveznice odbija ih sve, čak i one koje vaši popisi prihvaćaju.

### Testiraj poveznicu {#links-test}

Na dnu zaslona analize kliknite „**Testiraj poveznicu**“ i zalijepite adresu: RaidProtect je prati i kaže Vam što bi učinio, bez brisanja ičega.

### Iznimke {#links-ignored}

Prema zadanim postavkama analiza ne provjerava ni Vaš tim (dopuštenja **Upravljanje poslužiteljem** ili **Upravljanje porukama**) ni botove. U „**Iznimke**“ možete:

- uključiti ih, osim vlasnika poslužitelja;
- odabrati kanale, uloge i članove čije poveznice uvijek prolaze.

Bot se nikad ne sankcionira, briše se samo njegova poruka.

### Napredne postavke <span className="badge-premium">Premium</span> {#links-advanced}

Uz <PremiumTag /> svaka vrsta poveznice ima vlastitu radnju: prijaviti, obrisati, obrisati i upozoriti ili obrisati i sankcionirati. Birate i teme dopuštene u kanalima 18+.

## <BotIcon name="Custom" />Poruke {#rules}

Pravila **Poruke** blokiraju riječi, regexe (obrasce teksta) ili RaidProtectova [gotova pravila](#rules-catalog). Kao i [Discordovi filtri](#discord), prolaze kroz Discordov AutoMod: poruka se blokira prije slanja.

Discord prihvaća samo **6 pravila za riječi po poslužitelju**. RaidProtect u njih smješta sva Vaša pravila, do **25 pravila**. „**Mjesto u Discordu**“ prikazuje koliko ih je od 6 iskorišteno, uključujući ona drugih administratora ili botova. Uz <PremiumTag /> RaidProtect [sam primjenjuje](#rules-raidprotect) pravila koja se ne uklapaju.

<SettingsPath to={['Zaštita', 'Automod', 'Poruke']} />

<Settings start="contentRules" />

### Dodavanje pravila {#rules-add}

Vrstu pravila odaberite u izborniku „**Dodaj pravilo…**“:

| Vrsta | Što pravilo blokira |
| --- | --- |
| **Popis riječi** | Poruke koje sadrže neku od riječi ili izraza, jedan po retku. |
| **Regex** | Poruke u kojima neki od regexa pronađe podudaranje, jedan regex po retku. Za iskusne: loše napisan regex blokira obične poruke. |
| **Spominjanja** | Spominjanja članova i uloga napisana u poruci: sva osim odabranih ili samo odabrana. |
| **Gotovo pravilo** | Pogledajte [Gotova pravila](#rules-catalog). |

- **Zamjenski znakovi:** `riječ*` blokira ono što počinje s „riječ“, `*riječ*` sve što je sadrži.
- **Riječi i regexi zajedno:** pravilo za riječi može primiti i regexe, i obrnuto. Njegov zaslon ima redak „**Blokirane riječi**“ i redak „**Regex**“, a poruku blokira čim bilo koji od njih nešto pronađe.
- **Spominjanja:** ping odgovora uvijek prolazi, a `@everyone` i `@here` nisu obuhvaćeni.
- **Primjer:** preporučuje se jedna poruka za blokiranje, za [provjere](#rules-checks).

Iznad 25 pravila za poruke obrišite jedno da biste dodali drugo.

<details>
<summary>Ograničenja pravila i sintaksa regexa</summary>

| Element | Ograničenje |
| --- | --- |
| **Blokirane riječi** | 1000 po pravilu, najviše 60 znakova svaka |
| **Regex** | 10 po pravilu, najviše 260 znakova svaki |
| **Članovi i uloge pravila Spominjanja** | 25 članova i 25 uloga |
| **Dopuštene riječi** | 100 po pravilu, najviše 60 znakova svaka |
| **Iznimke** | 25 uloga i 25 kanala ili kategorija |
| **Primjeri** | 10 poruka za blokiranje i 10 za propuštanje |

Regexi se pišu u Discordovu dijalektu (Rust): bez lookahead i lookbehind tvrdnji te povratnih referenci. Najprije ih isprobajte na [regex101](https://regex101.com/?flavor=rust). Regex koji bi Discord odbio označava se prije spremanja, uz dio o kojem je riječ.

</details>

### Gotova pravila {#rules-catalog}

RaidProtect piše i održava ova pravila umjesto Vas:

| Pravilo | Što blokira |
| --- | --- |
| **Nativni emojiji** | Unicode emojije (😀, 🎉…), uključujući zastave. Prilagođeni emojiji poslužitelja prolaze, kao i oni koje dodate u „**Dopušteni emojiji**“. |
| **Dopuštena pisma** | Poruke napisane drugim pismom od odabranih (latinica, ćirilica, grčko, hebrejsko, arapsko, korejsko, japansko, kinesko, tajlandsko, indijsko). Brojke, interpunkcija i emojiji uvijek prolaze. |
| **Zalgo** | Tekst pretrpan naslaganim naglascima, koji se prelijeva preko susjednih poruka. |
| **Nevidljivi znakovi** | Nevidljivi razmaci kojima se zaobilaze filtri ili šalju prazne poruke. |
| **Poveznice** | Poruke koje sadrže poveznicu, uključujući skrivene poveznice i poveznice napisane bez `https://` prema nastavcima domena koje prijevare najviše koriste (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Pozivnice** | Sve Discordove pozivnice, osim prilagođene adrese Vašeg poslužitelja. |
| **Oblikovanje** | Odabrano oblikovanje: veliki naslovi, sitan tekst, citati, popisi, blokovi koda, spoileri, skrivene poveznice. |

Dva od ovih pravila uključuju se i drugdje u Automodu:

- **Poveznice**, sa zaslona [Poveznice](#links-block). Slijedi Vaše [dopuštene domene](#links-domains) i propušta [GIF-ove](#links-gifs), osim ako odznačite njihovu stranicu.
- **Pozivnice**, s načinom „**Sve odbijene**“ u [Drugim poslužiteljima](#servers-working).

Kad pravilo ima novu verziju, to kaže njegov redak „**Verzija**“. Bez Premiuma kliknite „**Ažuriraj**“. Uz <PremiumTag /> samo prelazi na najnoviju verziju.

### Postavke pravila {#rules-settings}

Kliknite pravilo u „**Izmijeni pravilo…**“ da podesite:

| Postavka | Učinak |
| --- | --- |
| „**Dopuštene riječi & Iznimke**“ | Riječi, uloge i kanali koje pravilo propušta. |
| „**Naziv, poruka i razlog**“ | Naziv pravila, poruka koja se autoru blokirane poruke prikazuje umjesto Discordove i razlog priložen sankcijama. |
| „**Sankcija**“ | RaidProtectova sankcija koja se primjenjuje kad pravilo blokira poruku. Novo pravilo počinje privremenim isključivanjem od 10 minuta. „**Nema, samo blokirana poruka**“ ne sankcionira. |
| „**Primjeri**“ | Poruke koje pravilo mora blokirati i druge, slične, koje mora propustiti. Kad se poruka za propuštanje blokira, zaslon navodi riječ ili regex o kojem je riječ. |

- **Dopuštene riječi:** nikad ne pokreću pravilo, čak i ako sadrže blokiranu riječ. Zamjenski znakovi `*` su prihvaćeni. Pravila Zalgo, Nevidljivi znakovi i Oblikovanje ih nemaju.
- **Iznimke:** odaberite uloge i kanale ili kategorije, najviše 25 svake vrste. Kategorija obuhvaća sve svoje kanale. Pojedinačni član ne može se izuzeti. Discord prihvaća 20 uloga po pravilu: iznad toga pravilo mora [primjenjivati RaidProtect](#rules-raidprotect).
- **Poruka specifična za pravilo:** košta jedno od 6 Discordovih pravila, koje dijeli samo s pravilima koja imaju istu poruku.
- **Više pravila na istu poruku:** primjenjuje se najteža sankcija.

### Gdje se pravilo primjenjuje {#rules-placement}

Redak ispod opisa pravila to kaže:

- „**Discord, pravilo „Poruke“**“: primjenjuje ga Discord.
- „**RaidProtect**“: primjenjuje ga RaidProtect, uz <PremiumTag />.
- „**Nije primijenjeno**“, s razlogom: svih 6 Discordovih pravila je popunjeno, previše iznimki ili obrazac koji Discord ne zna pročitati.

Kad je svih 6 Discordovih pravila popunjeno, mjesta idu najstarijim pravilima. Bez Premiuma popis to označava: isključite pravilo koje može pričekati i njegovo mjesto pri spremanju prelazi na sljedeće.

### Pravila koja primjenjuje RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Pravilo koje se ne uklapa u Discord primjenjuje RaidProtect, s istim riječima, istim iznimkama i istom sankcijom. To je slučaj kad:

- je svih 6 Discordovih pravila za riječi popunjeno;
- pravilo izuzima više od 20 uloga;
- Discord ne zna pročitati njegov obrazac;
- [pravilo profila](#profile-raidprotect) ima vlastite iznimke ili pravilo profila poslužitelja pripada administratoru ili drugom botu.

Discord blokira poruku prije slanja. RaidProtect je pak briše odmah nakon slanja, a provjerava i izmijenjene poruke. Pravila nikad ne pogađaju članove s dopuštenjem **Administrator** ili **Upravljanje poslužiteljem**, kao ni kod Discorda.

„**Proračun izvršavanja**“, na vrhu popisa, prikazuje koliko su ga ta pravila već iskoristila. Pravilo koje bi ga premašilo odbija se: olakšajte ga ili isključite drugo. Ako pravilo postane preteško za provjeru, RaidProtect ga isključuje, a njegov zaslon to kaže: izmijenite njegov obrazac da ga ponovno pokrenete.

Ako poslužitelj izgubi Premium, ta se pravila čuvaju, ali se više ne primjenjuju.

</PremiumCard>

### Provjere prije spremanja {#rules-checks}

Prije spremanja RaidProtect testira svako pravilo:

- **Na Vašim primjerima**, pri svakoj izmjeni: mora blokirati poruke za blokiranje i propustiti ostale.
- **Na običnim porukama i nadimcima**, na više jezika. Ako bi blokiralo znatan dio njih, RaidProtect Vas upozorava primjerima i odbija spremanje iznad određene granice.
- **Prema drugim pravilima**: pravilo koje bi blokiralo sve poruke ili koje već postoji dvaput se odbija.

Pravilo koje treba ispraviti sprječava spremanje: zaslon kaže koje i zašto.

### Spremanje {#rules-save}

Vaše izmjene čekaju dok ne kliknete „**Spremi**“: tada odlaze Discordu odjednom. „**Odbaci izmjene**“ vraća na zadnju spremljenu verziju. Zaslon Automoda podsjeća na nespremljene izmjene i kaže tko ih je napravio.

:::warning
RaidProtectu je potrebno dopuštenje **Upravljanje poslužiteljem** za stvaranje svojih pravila AutoModa i **Privremeno isključivanje članova** za izricanje timeouta.
:::

### Pravila drugih administratora {#rules-adopt}

RaidProtect ne mijenja pravila riječi koja je izradio administrator ili drugi bot. Navedena su u „**Pravila drugih administratora**“.

Odaberite jedno u „**Preuzmi pravilo…**“ da njime upravljate iz RaidProtecta: postaje jedno pravilo, s riječima, regexima, iznimkama i porukom, a izvornik se briše nakon što se stvore RaidProtectova pravila.

Ako preuzeto pravilo ne nađe mjesto u Discordu, zaslon upozorava da će izvornik biti obrisan bez zamjene: napravite mu mjesta ili ga uklonite da zadržite izvornik.

## <BotIcon name="Invite" />Drugi poslužitelji {#servers}

Filtar **Drugi poslužitelji** nadzire sve što upućuje na druge Discord poslužitelje: **pozivnice**, **proslijeđene poruke**, **poveznice na kanale** i **poveznice na događaje**, kao i **oznake poslužitelja** koje prikazuju vaši članovi. Blokira divlje reklamiranje te konkurentske ili zlonamjerne poslužitelje, a ne dira vaše partnere.

### Kako to radi? {#servers-working}

Tri ponašanja podešavaju se zasebno:

| Ponašanje | Što se događa ako je odbijeno |
|---|---|
| **Pozivnica** | Briše se poruka koja sadrži pozivnicu. |
| **Proslijeđena poruka ili poveznica na kanal** | Briše se poruka proslijeđena s tog poslužitelja ili poruka koja sadrži poveznicu na jedan od njegovih kanala ili događaja. |
| **Prikazana oznaka poslužitelja** | Član se stavlja u **karantenu** s [ulogom jaila](./sanctions.mdx#jail). Karantena se ukida čim ukloni oznaku. |

Svako slijedi jedan od ovih načina:

| Način | Učinak |
|---|---|
| „**Isključeno**“ | Ništa se ne filtrira. |
| „**Crna lista**“ | Poslužitelji s popisa odbijaju se, ostali prolaze. |
| „**Bijela lista**“ | Prolaze samo poslužitelji s popisa, svi ostali se odbijaju. |
| „**Sve odbijene**“, samo za pozivnice | Discord odbija svaku pozivnicu prije slanja, bez obzira na Vaše popise. To je [gotovo pravilo](#rules-catalog) „**Pozivnice**“. |

**Što se čita.** Računaju se i poveznice pozivnica `ptb.` i `canary.`. Čitaju se pozivnice skrivene u embedu, komponenti ili proslijeđenoj poruci, kao i naknadno izmijenjene poruke.

**Što uvijek prolazi.** Vaš vlastiti poslužitelj, bilo kojom njegovom pozivnicom, te pozivnice i oznake RaidProtectovih poslužitelja. Vaš tim (dopuštenja **Upravljanje poslužiteljem** ili **Upravljanje porukama**) nikad nije na meti.

### Konfiguracija {#servers-config}

<SettingsPath to={['Zaštita', 'Automod', 'Drugi poslužitelji']} />

Uključite filtar prekidačem gore desno, zatim za svako ponašanje odaberite način.

<Settings start="serverRefs" />

:::tip
Za dopuštanje samo pozivnica vaših partnera postavite „**Pozivnica**“ na „**Bijela lista**“ i dodajte svoje partnere na bijelu listu. Prazna bijela lista odbija sve pozivnice za druge poslužitelje.
:::

### Popisi poslužitelja {#servers-lists}

<SettingsPath to={['Zaštita', 'Automod', 'Drugi poslužitelji', 'Popisi']} />

Ovaj zaslon okuplja, odozgo prema dolje, crnu listu i njezina dva [prekidača](#servers-switches), bijelu listu i njezina dva prekidača, zatim [pozivnice za prijatelje i grupe](#servers-private). Svaki popis ima svoj birač, „**Crna lista**“ i „**Bijela lista**“, s brojem poslužitelja koje sadrži.

1. U biraču popisa odaberite „**Dodaj poslužitelje**“.
2. Zalijepite jednu ili više još važećih pozivnica (npr. `discord.gg/primjer`), odvojenih zarezima, razmacima ili novim redovima.

RaidProtect iz njih čita naziv i identifikator svakog poslužitelja. Sam identifikator nije prihvaćen. Nevažeća ili istekla pozivnica prijavljuje se bez blokiranja ostalih. Poslužitelj koji je već na drugom popisu prelazi na ovaj popis.

Za uklanjanje poslužitelja odaberite ih u biraču njihova popisa.

**Ograničenja:** 25 poslužitelja po popisu, 50 po popisu uz <PremiumTag />. Drugi birač prikazuje nastavak popisa iznad 25 poslužitelja. Bez Premiuma je zasivljen i najavljuje dodatnih 25 mjesta. Poslužitelj koji se vrati na besplatno zadržava svoje unose.

#### Prekidači popisa {#servers-switches}

Četiri prekidača dopunjuju popise a da na njima ne zauzimaju mjesto. Svaki se čita kao unos svog popisa: „**Uključi**“ ga dodaje, „**Ukloni**“ ga uklanja.

| Prekidač | Popis | Učinak na pozivnice |
|---|---|---|
| „**Poslužitelji 18+**“ | Crna | Odbija pozivnice na poslužitelj koji Discord označava kao 18+. |
| „**Poslužitelji s manje od 1000 članova**“ | Crna | Odbija pozivnice na male poslužitelje. |
| „**Provjereni poslužitelji**“ | Bijela | Prihvaća pozivnice na poslužitelj koji je Discord provjerio (brendovi, izdavači, kreatori) i Discordove službene poslužitelje, poput Discord Town Halla i Discord Developersa. |
| „**Poslužitelji s više od 10 000 članova**“ | Bijela | Prihvaća pozivnice na velike poslužitelje. |

Prekidači crne liste vrijede samo ako je „**Pozivnica**“ na crnoj listi, a oni bijele liste samo ako je na bijeloj listi. Prekidač bez učinka to navodi ispod svog naziva.

Proslijeđene poruke, poveznice na kanale i oznake nose samo identifikator poslužitelja: pragovi članova i 18+ ne odnose se na njih. Provjereni poslužitelji, pak, vrijede i za ostala ponašanja podešena na bijelu listu.

Uz <PremiumTag /> oba praga članova mogu se prilagoditi: gumb „**Podesi**“ zamjenjuje „**Uključi**“ i otvara prozor u kojem označavate prekidač i upisujete broj članova (do 1 000 000). Ako ostane prazan, prag preuzima zadanu vrijednost, 1000 za male poslužitelje i 10 000 za velike.

#### Pozivnice za prijatelje i grupe <span className="badge-premium">Premium</span> {#servers-private}

Pozivnica za prijatelja ili privatnu grupu ne vodi ni na koji poslužitelj. Na dnu zaslona popisa birač „**Pozivnice za prijatelje i grupe**“ zasebno određuje njihovu sudbinu, čim način „**Pozivnica**“ nije na „**Isključeno**“:

- „**Prati popis**“ *(zadano)*: prolaze uz crnu listu, a brišu se uz bijelu.
- „**Uvijek dopuštene**“: prihvaćaju se, bez obzira na popis.
- „**Uvijek brisane**“: brišu se, bez obzira na popis.

Bez Premiuma uvijek prate popis.

### Sankcija {#servers-sanction}

Svaka odbijena poruka se briše. U „**Sankcija za obrisane poruke**“ odaberite dodatno i sankciju za autora ili „**Samo brisanje poruke**“. Za timeout, jail ili ban odaberite i njezino trajanje.

Sankcija se primjenjuje najviše jednom u minuti po članu: član koji zalijepi više pozivnica zaredom sankcionira se samo jednom.

Ako je [Discordov AutoMod](./anti-spam.mdx#automod) već blokirao poruku, nema što brisati: našu sankciju primjenjujemo samo ako je teža od Discordove.

### Iznimke {#servers-ignored}

Zaslon „**Iznimke**“ okuplja ono što filtar uvijek propušta, najviše 25 za svaki birač. Obuhvaćene poruke ne brišu se niti sankcioniraju:

- „**Zanemareni kanali i kategorije**“: sve poruke u tim kanalima, njihovim nitima i kanalima tih kategorija. Na primjer, Vaš kanal za partnerstva. Mogu se odabrati i kanali obavijesti i forumi.
- „**Zanemarene uloge**“: sve poruke člana koji ima neku od tih uloga.
- „**Zanemareni članovi**“: sve poruke tih članova. Praktično za člana tima koji objavljuje pozivnice Vaših partnera, a nema dopuštenje Upravljanje porukama.

Provjera **prikazane oznake poslužitelja** ostaje aktivna i u zanemarenim kanalima: cilja člana, a ne kanal u kojem piše.

### Zapisnici {#servers-logs}

Svaka sankcija i svaka karantena bilježe se u Vašim [moderacijskim zapisnicima](./moderation.mdx#logs), s poslužiteljem i kanalom o kojima je riječ. Bilježi se i poruka obrisana bez sankcije („**Samo brisanje poruke**“).

Sankcije se pojavljuju u [povijesti sankcija](./sanctions.mdx) s jednim od ovih razloga:

- „Pozivnica na odbijeni poslužitelj“;
- „Pozivnica za prijatelja ili grupu odbijena“ <PremiumTag />;
- „Proslijeđena poruka ili poveznica na kanal odbijenog poslužitelja“;
- „Oznaka odbijenog poslužitelja“.

## <BotIcon name="User" />Profili članova {#profile}

Pravila **Profili članova** otkrivaju imena koja stvaraju problem: simbole kojima se penju na vrh popisa članova, stilizirana slova, druga pisma ili riječi i regexe po Vašem izboru.

Član se **stavlja u karantenu putem Discorda**: dok njegovo ime odgovara, ne može pisati, reagirati ni ući u glasovni kanal. Karantena se ukida čim promijeni ime.

Discord prihvaća samo **jedno pravilo profila po poslužitelju**, s najviše 10 regexa i 1000 riječi. RaidProtect u njega smješta sva Vaša pravila profila, do **10 pravila**: „**Discordovo pravilo profila**“ prikazuje iskorišteno mjesto. Uz <PremiumTag /> RaidProtect [sam primjenjuje](#profile-raidprotect) ona koja se ne uklapaju.

<SettingsPath to={['Zaštita', 'Automod', 'Profili članova']} />

<Settings start="profileRules" />

### Dodavanje pravila {#profile-add}

Vrstu pravila odaberite u izborniku „**Dodaj pravilo…**“:

| Vrsta | Što pravilo otkriva |
| --- | --- |
| **Popis riječi** | Imena koja sadrže neku od riječi. Ista ograničenja i isti zamjenski znakovi kao za [poruke](#rules-add). |
| **Regex** | Imena u kojima neki od regexa pronađe podudaranje. Najviše 10, u Discordovom dijalektu. |
| **Hoisting** | Imena koja počinju simbolom (`!`, `.`, `(`…) kako bi se popela na vrh popisa članova. |
| **Posebni znakovi u imenu** | Imena sa stiliziranim slovima (𝓐, Ⓐ, Ａ, ᴀ), koja izmiču pretraživanju i filtrima. |
| **Dopuštena pisma u imenu** | Imena napisana drugim pismom od odabranih (latinično, ćirilično, grčko, hebrejsko, arapsko, korejsko, japansko, kinesko, tajlandsko, indijsko). Brojevi, interpunkcija i emojiji uvijek prolaze. |

Posljednja tri su gotova pravila koja RaidProtect održava kao i ona za [poruke](#rules-catalog).

### Izuzete uloge i uloga za preimenovanje {#profile-common}

Dvije postavke vrijede za sva Vaša pravila profila. Odabiru se na vrhu zaslona „**Profili članova**“:

| Postavka | Učinak |
| --- | --- |
| „**Izuzete uloge**“ | Njihovi članovi nikad se ne stavljaju u karantenu zbog imena. Najviše 20 uloga. |
| „**Uloga za preimenovanje**“ | Daje se članovima u karanteni i uklanja čim se ime ispravi. S dopuštenjem **Promjena nadimka** mogu sami ispraviti ime. „**Stvori jedan za mene**“ stvara ulogu koja ima samo to dopuštenje. |

:::warning
Za davanje uloge za preimenovanje RaidProtectu je potrebno dopuštenje **Upravljanje ulogama**, a njegova uloga mora biti iznad uloge za preimenovanje. Uloga koja ima moderatorska dopuštenja ili kojom upravlja integracija nikad se ne daje. Zaslon upozorava ako postoji problem.
:::

### Postavke pravila {#profile-settings}

Kliknite pravilo u „**Izmijeni pravilo…**“ da podesite njegov naziv, razlog, dopuštene riječi i, za pravilo riječi ili regexa, njegove primjere.

Pravilo riječi ili regexa može postaviti i „**Dodatnu sankciju**“ uz karantenu, s razlogom kao motivom. „**Nema, samo karantena**“ ne sankcionira. Gotova pravila stavljaju u karantenu, bez sankcije.

Pravila profila prolaze iste [provjere](#rules-checks) i isto [spremanje](#rules-save) kao pravila za poruke.

### Automatsko preimenovanje <span className="badge-premium">Premium</span> {#profile-rename}

Uz <PremiumTag /> RaidProtect može sam ispraviti nadimak člana stavljenog u karantenu, čime se karantena ukida. Prekidač „**Automatsko preimenovanje**“ nalazi se na zaslonu svakog od triju gotovih pravila:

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

Uz <PremiumTag /> pravilo profila može imati vlastite izuzete uloge, uz one svih pravila: kliknite „**Izmijeni**“ pokraj „**Dopuštene riječi & Iznimke**“ na zaslonu pravila. Discord to ne zna, pa RaidProtect samo primjenjuje to pravilo, kao i ona koja se ne uklapaju u Discordovo pravilo profila.

Imena članova provjeravaju se pri dolasku i pri svakoj promjeni. Odbijeno ime stavlja člana u karantenu s [ulogom Jail](./sanctions.mdx#jail), a ona se ukida čim njegovo ime više ne stvara problem. Bez podešene uloge Jail ta pravila nikoga ne stavljaju u karantenu: zaslon to navodi.

### Pravilo profila administratora {#profile-adopt}

Ako je administrator ili drugi bot već stvorio pravilo profila poslužitelja, ono zauzima jedino mjesto: Vaša pravila ne ulaze dok postoji. Uz <PremiumTag /> [RaidProtect ih ipak primjenjuje](#profile-raidprotect).

Da ga preuzmete, odaberite ga u „**Preuzmi pravilo…**“:

- njegove riječi i regexi postaju Vaša pravila;
- njegove izuzete uloge postaju uloge svih Vaših pravila profila;
- izvornik se briše pri spremanju, neposredno prije stvaranja RaidProtectova.

## <BotIcon name="Discord" />Discordovi filtri {#discord}

**Discordovi filtri** su tri filtra Discordova AutoModa, podešena iz RaidProtecta. Discord ih primjenjuje sam: poruka se blokira prije slanja i nitko je ne vidi.

- **Spam spominjanja**: blokira poruku koja istodobno spominje previše članova i uloga.
- **Spam**: blokira poruke koje Discord prepoznaje kao spam. Discord sam odlučuje što je spam.
- **Označene riječi**: blokira riječi s popisa koje Discord održava.

<SettingsPath to={['Zaštita', 'Automod', 'Discordovi filtri']} />

Odaberite filtar, zatim ga uključite njegovim prekidačem. Filtar koji nikad nije podešen počinje isključen. RaidProtectu je potrebno dopuštenje **Upravljanje poslužiteljem** za stvaranje i izmjenu Discordovih AutoMod pravila.

### Spam spominjanja {#discord-mentions}

- „**Spominjanja po poruci**“: odaberite najviše 5, 10, 15, 20, 30 ili 50 spominjanja po poruci (zadano 20) ili kliknite „**Prilagođeno**“ za bilo koji broj od 1 do 50. Svaki član i svaka uloga računaju se jednom.
- „**Otkrivanje navala spominjanja**“: Discord uočava i spominjanja poslana u naletu kroz više poruka. Uključeno je prema zadanim postavkama.

### Označene riječi {#discord-words}

- „**Discordovi popisi**“: označite popise koje treba blokirati, „**Psovke**“, „**Seksualni sadržaj**“ i „**Uvrede i pogrde**“. Posljednja dva označena su prema zadanim postavkama.
- „**Dopuštene riječi**“: riječi koje se nikad ne blokiraju, čak ni ako su na popisu. Jedna riječ po retku ili odvojene zarezima, najviše 60 znakova po riječi i najviše 1000 riječi. Discordovi zamjenski znakovi `*` su dopušteni.
- „**Najčešće blokirane riječi**“ <PremiumTag />: 20 riječi s Discordovih popisa koje su u zadnjih 30 dana blokirale najviše poruka. Odaberite ih u „**Dopusti**“ da ih dodate među dopuštene riječi. RaidProtect čuva samo riječ, nikad poruku.

#### Riječi koje RaidProtect dopušta {#discord-allowed-words}

Discordovi popisi na jeziku poslužitelja neke riječi blokiraju pogrešno. Opcija „**Riječi koje RaidProtect dopušta**“ ih propušta: na francuskom jedan popis dopušta „retard“ i sve njegove oblike. Označite je u prozoru dopuštenih riječi.

RaidProtect održava te popise: slijede najnoviju verziju uz <PremiumTag /> ili kad bez Premiuma kliknete „**Ažuriraj pravila**“.

### Zajedničke postavke {#discord-common}

Svaki filtar ima svoje postavke:

| Postavka | Učinak |
|---|---|
| „**Iznimke**“ | Uloge (najviše 20) te kanali ili kategorije (najviše 25) koje filtar propušta. Kategorija obuhvaća sve svoje kanale. Discord ne dopušta izuzimanje pojedinačnog člana. |
| „**Poruka autoru**“ | Poruka koju Discord prikazuje autoru blokirane poruke. Ostavite prazno da se ne prikaže nikakva. |
| „**Kanal alerta**“ | Kanal u koji Discord objavljuje alert s blokiranom porukom. Bez kanala nema alerta. |
| „**Sankcija**“ | RaidProtectova sankcija koja se primjenjuje kad Discord blokira poruku: upozorenje, timeout (zadano 10 minuta), jail, izbacivanje, softban ili ban. „**Nema, samo blokirana poruka**“ ne sankcionira. |

Promjene se šalju Discordu kad spremite.

### Pravila već stvorena u Discordu {#discord-existing}

Discord prihvaća samo jedan filtar svake vrste po poslužitelju. Ako ste ga već podesili u postavkama poslužitelja, RaidProtect ga preuzima s njegovim postavkama i nazivom: mijenja ga, nikad ga ne zamjenjuje.

## Često postavljana pitanja {#faq}

### Kako blokirati poveznice na Discord poslužitelju?

U `/settings` > Zaštita > Automod > Poveznice uključite „**Blokiraj poveznice**“, dodajte svoje [dopuštene domene](#links-domains) i spremite. Ako želite propustiti poveznice i brisati samo opasne, umjesto toga uključite [analizu poveznica](#links-scan).

### Kako zabraniti riječi na Discordu?

U `/settings` > Zaštita > Automod > Poruke dodajte pravilo „**Popis riječi**“, upišite jednu riječ po retku i spremite. Discord tada blokira poruku prije slanja. Za uvrede i seksualni sadržaj možete uključiti i gotove Discordove popise u [Označenim riječima](#discord-words).

### Kako blokirati pozivnice na druge Discord poslužitelje?

Uključite filtar [Drugi poslužitelji](#servers) i postavite „**Pozivnica**“ na „**Sve odbijene**“: Discord tada odbija svaku pozivnicu prije slanja. Da određeni poslužitelji prolaze, odaberite „**Bijela lista**“ i dodajte ih na popis.

### Koja je razlika između Discordova AutoModa i RaidProtectova Automoda?

Discordov AutoMod ugrađen je u Discord i blokira poruku prije slanja. RaidProtectov Automod umjesto Vas podešava te filtre i dodaje svoje: slike prijevara, ekstenzije datoteka, analizu poveznica i razvrstavanje pozivnica. RaidProtect tada briše poruku odmah nakon slanja.

### Zašto AutoMod ne blokira poruku?

Discord nikad ne cilja članove koji imaju dopuštenje Administrator ili Upravljanje poslužiteljem: testirajte s računom bez tih dopuštenja. Zatim provjerite jeste li kliknuli „**Spremi**“, nalazi li se uloga ili kanal u iznimkama i je li pravilo označeno „[**Nije primijenjeno**](#rules-placement)“.

### Je li RaidProtectov Automod besplatan?

Da, svi se filtri koriste besplatno. [Premium](/premium) dodaje uglavnom veća ograničenja (domene, poslužitelji, pravila po kanalu), druge vrste poveznica za brisanje, automatsko preimenovanje i pravila koja se ne uklapaju u Discord.

### Mogu li moji partneri i dalje dijeliti pozivnicu?

Da. Dodajte ih na bijelu listu filtra Drugi poslužitelji ili ih ostavite izvan crne liste. Možete i [zanemariti kanal](#servers-ignored) u kojem objavljujete partnerstva.

### Što se događa kad član ukloni odbijenu oznaku?

Njegova se karantena automatski ukida.

### Filtriraju li se moderatori?

Ne. Članovi koji imaju dopuštenje Upravljanje poslužiteljem ili Upravljanje porukama nikad nisu na meti filtra Drugi poslužitelji.
