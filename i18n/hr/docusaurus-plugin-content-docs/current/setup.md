---
title: Instalacija
description: "Instalirajte i podesite RaidProtect na svom Discord poslužitelju za nekoliko minuta, pomoću čarobnjaka /setup i zatim nadzorne ploče /settings."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Podešavanje RaidProtecta na Discord poslužitelju","description":"Instalirajte i podesite zaštitnog bota RaidProtect pomoću naredbi /setup i /settings.","step":[{"@type":"HowToStep","position":1,"name":"Pokrenite /setup","text":"Upišite /setup u kanalu u kojem je bot aktivan kako biste otvorili čarobnjak za instalaciju."},{"@type":"HowToStep","position":2,"name":"Odaberite module","text":"Odaberite funkcije koje želite instalirati u izborniku „Odaberite module za instalaciju“, a zatim kliknite „Uključi“."},{"@type":"HowToStep","position":3,"name":"Potvrdite sažetak","text":"Bot prikazuje sažetak onoga što će stvoriti i uključiti. Ponovno kliknite „Uključi“ za primjenu."},{"@type":"HowToStep","position":4,"name":"Prilagodite pomoću /settings","text":"Koristite /settings u bilo kojem trenutku: nadzorna ploča grupira postavke u pet kartica, Općenito, Dolasci, Zaštita, Moderacija i Alati."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect se podešava pomoću dvije naredbe: [`/setup`](#install), čarobnjaka koji odjednom instalira osnovne zaštite, i [`/settings`](#settings), nadzorne ploče na kojoj u bilo kojem trenutku podešavate sve ostalo. Ovaj vodič objašnjava kako ih koristiti.

## Odakle krenuti {#etapes}

Za poslužitelj koji kreće od nule, preporučeni redoslijed je ovaj:

1. **Pokrenite [`/setup`](#install)** i odaberite module za instalaciju. RaidProtect stvara kanal zapisnika te potrebne kanale i uloge, a zatim nakon sažetka primjenjuje promjene.
2. **Otvorite karticu „Dolasci“ naredbe [`/settings`](#settings)**: podesite [captchu](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) i [doček novih članova](./features/onboarding.md).
3. **Otvorite karticu „Moderacija“**: provjerite kanal zapisnika i [sankcije](./features/sanctions.mdx) (uloge za jail i mute).
4. **Podesite [anti-spam](./features/anti-spam.mdx)** na kartici „Zaštita“: za početak je dovoljna jedna predloška.

:::info Discord zajednica
[Način rada zajednice](./guides/community.md) na Discordu traži samo nekoliko postavki, poput blokiranja pozivnica u Auto RaidModeu i [zatvaranja privatnih poruka](./features/dm-lock.mdx). Captcha radi i bez njega.
:::

## Vođena instalacija {#install}

Naredba `/setup` rezervirana je za administratore. Odjednom instalira module koje odaberete, s provjerenim zadanim vrijednostima koje ćete zatim prilagoditi u `/settings`.

### 🔧 Odabir modula {#recommended}

1. Pokrenite naredbu `/setup`.
2. U izborniku „**Odaberite module za instalaciju**“ odaberite željene funkcije: naredbe preko poruka, Auto RaidMode, captcha, minimalna starost računa, anti-spam, prijave, uloga za tag, zatvaranje privatnih poruka i HoneyPot. Već aktivni moduli unaprijed su označeni.
3. Kliknite „**Uključi**“.
4. Bot sažima što će stvoriti ili ponovno upotrijebiti. Ponovno kliknite „**Uključi**“ za primjenu ili „**Natrag**“ za izmjenu odabira.

<Settings start="setup" />

Nakon potvrde RaidProtect:

- stvara kanal `#raidprotect-logs` ako ne postoji, vidljiv administratorima i osobi koja je dodala bota;
- ulozi `@everyone` uklanja opasna dopuštenja (Administrator, Zabrana članova, Izbacivanje članova, Upravljanje poslužiteljem, kanalima, ulogama, porukama, webhookovima i nitima, Spominjanje @everyone, @here i svih uloga, Privremeno isključivanje članova);
- uključuje svaki odabrani modul sa zadanim vrijednostima: prefiks `?`, Auto RaidMode na 10 članova u 10 sekundi, captcha s kanalom `#provjera` i ulogom `@Neprovjereni`, minimalna starost računa od 6 sati, uključen anti-spam i prijave, uloga `@Tag`, zatvaranje privatnih poruka, kanal-zamka [HoneyPota](./features/honeypot.md).

:::tip Isključivanje modula
Poništavanje oznake modula u `/setup` ne isključuje ga. Za gašenje funkcije koristite [`/settings`](#settings).
:::

[Automatske uloge i poruka dobrodošlice](./features/onboarding.md) nisu dio čarobnjaka: podesite ih na kartici „**Dolasci**“ naredbe `/settings`.

### 🧭 Novi čarobnjak za instalaciju {#wizard}

Novi čarobnjak `/setup` zamjenjuje popis modula vođenim tijekom:

- **Odjeljak po odjeljak**: Općenito (s jezikom poslužitelja), Dolasci, Zaštita i Moderacija, jedan korak po jedan. **Sažeti prikaz** okuplja sve na jednom zaslonu, jednim klikom.
- **Prilagođeni prijedlozi**: ovisno o veličini poslužitelja, o tome je li javni, je li poslužitelj zajednice ili ima li tag, čarobnjak unaprijed označava preporučene zaštite i objašnjava zašto.
- **Više modula**: [poruka dobrodošlice](./features/onboarding.md#welcome-message) (s njezinim kanalom), filtar [Ostali poslužitelji](./features/automod.md#servers), koji briše pozivnice za druge poslužitelje, i [preventivni slowmode](./features/slowmode.md) ([Premium](/hr/premium)) na kanalu po vašem izboru. [DISCON](./features/discon.md) je ondje objašnjen: uvijek je aktivan, bez ikakve instalacije.
- **Provjera prije početka**: javlja koja dopuštenja RaidProtectu nedostaju i koje su uloge iznad njegove, s gumbom „**Provjeri ponovno**“.
- **Sažetak** onoga što će biti stvoreno, izmijenjeno ili postavljeno. Ništa se ne primjenjuje prije „**Instaliraj**“.
- **Već podešen poslužitelj se provjerava, ne radi se ponovno**: postojeća ploča captche i već uključeno zatvaranje privatnih poruka ostaju sačuvani.
- **I nakon toga**: pregled [sigurnosne revizije](./features/audit.md) zaključuje instalaciju, s prečacima za isprobavanje captche, prilagodbu poruke dobrodošlice ili otvaranje svih postavki. Korak koji nije uspio nastavlja se ponovnim pokretanjem `/setup`.

## Izmjena konfiguracije {#settings}

Naredba `/settings` otvara RaidProtectovu nadzornu ploču. Rezervirana je za administratore i prikazuje se kao privremena privatna poruka, vidljiva samo vama.

### 🔍 Nadzorna ploča {#menu}

Postavke su raspoređene u pet kartica:

- **Općenito**: [jezik](./language.md), [naredbe preko poruka](./guides/prefix.md), [dopuštenja](./guides/prefix.md#permissions), vremenska zona poslužitelja i [hijerarhija uloga](#hierarchy).
- **Dolasci**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimalna starost računa](./features/onboarding.md#minage), [automatske uloge](./features/onboarding.md#autorole) i [poruka dobrodošlice](./features/onboarding.md#welcome-message).
- **Zaštita**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtar slika](./features/scam-images.md), [poveznice](./features/automod.md#links), [ostali poslužitelji](./features/automod.md#servers) i [ekstenzije datoteka](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [preventivni slowmode](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx) i [zatvaranje privatnih poruka](./features/dm-lock.mdx).
- **Moderacija**: [sankcije](./features/sanctions.mdx), [dvostruki računi](./features/alt-accounts.md)\*, zapisnici, [prijave](./features/reports.md) i [transparentnost](./features/transparency.md).
- **Alati**: [uloga za tag](./features/tag-role.md), [zaključavanje kanala](./features/channel-lock.md), [uloga dežurstva](./features/moderation.mdx#onduty) i predmemoriranje poruka.

\* Dio Identity Updatea, u eksperimentu i već dostupan u beti.

Svaki redak prikazuje trenutačnu vrijednost postavke i gumb: „**Podesi**“ otvara zaseban zaslon, „**Uredi**“ otvara prozor za unos. Svaka se promjena primjenjuje odmah.

`/settings` se otvara čak i ako RaidProtect nema dopuštenja **Upravljanje kanalima** ili **Upravljanje ulogama**. Svaka radnja kojoj su potrebna („**Stvori jedan za mene**“, uključivanje captche ili odabir njezina kanala, kanala HoneyPota, jaila, prijava) tada odbija i imenuje dopuštenja koja nedostaju. Na zaslonu captche birač kanala te gumbi „**Stvori**“ i „**Uključi**“ ostaju zasivljeni dok RaidProtect nema **Izbacivanje članova** i **Upravljanje ulogama**.

Nakon ažuriranja, oznaka **Novo** dva tjedna upozorava na tek pristigle postavke, a njihova kartica nosi je sve dok je ne otvorite.

Istražite nadzornu ploču u nastavku, gumbi se mogu kliknuti:

<Settings start="home:arrivals" />

:::info Premium funkcije
Zasloni rezervirani za [Premium](/hr/premium) i dalje se mogu pregledavati.
:::

### 🕒 Vremenska zona {#timezone}

Vremenska zona koristi se za sve što RaidProtect objavljuje u točno određeno vrijeme, poput [sažetaka transparentnosti](./features/transparency.md#recaps).

1. Pokrenite naredbu `/settings`.
2. Na kartici „**Općenito**“ kliknite „**Uredi**“ pokraj „**Vremenska zona**“.
3. Odaberite svoj UTC pomak ili unesite oznaku vremenske zone poput `Europe/Paris` kako bi se ljetno računanje vremena primjenjivalo automatski.

Bez postavke poslužitelj je u UTC-u.

### 🪜 Hijerarhija uloga {#hierarchy}

Discord dopušta botu upravljanje samo ulogama ispod njegove najviše uloge. Ulogu iznad RaidProtecta on ne može ni dodijeliti, ni ukloniti, niti sankcionirati člana koji je nosi. Zaslon „**Hijerarhija**“ daje pregled stanja:

1. Pokrenite naredbu `/settings`.
2. Na kartici „**Općenito**“ kliknite „**Provjeri**“ pokraj „**Hijerarhija**“.

<Settings start="hierarchy" />

Zaslon prikazuje položaj RaidProtectove najviše uloge, a zatim:

- **Postavke koje ne mogu raditi**: uloge iznad RaidProtecta koje on ipak mora dodjeljivati ili uklanjati, poput uloge jaila ili automatske uloge, uz postavku koja ih koristi.
- **Uloge iznad RaidProtecta**: svaka s brojem članova. RaidProtect ne može sankcionirati te članove.
- **Uloge kojima upravlja integracija**: one nekog bota, boostova ili pretplate. Nitko ih ne dodjeljuje ručno; kad su iznad RaidProtecta, samo ga sprječavaju da sankcionira članove koji ih nose.

Za ispravak otvorite Postavke poslužitelja > Uloge, povucite RaidProtectovu ulogu iznad uloga kojima mora upravljati, a zatim kliknite „**Provjeri ponovno**“. „**Kako podići RaidProtect**“ podsjeća na te korake.

:::info
Ulogu možete premjestiti samo ispod vlastite najviše uloge, osim ako ste vlasnik poslužitelja.
:::

### 🔄 Vraćanje postavke na zadano {#reset}

1. Dođite do željene postavke.
2. Kliknite „**Vrati na zadano**“.

Vraćanje se primjenjuje odmah, bez potvrde. Potvrdu traže samo destruktivne radnje, poput brisanja captche.

### 🎨 Prilagodba bota <span className="badge-premium">Premium</span> {#customize}

Gumb „**Prilagodi**“, pri dnu nadzorne ploče, mijenja izgled RaidProtecta na vašem poslužitelju: nadimak, avatar, baner, font, efekt i boje nadimka.

<Settings start="customize" />

Prihvaćene slike su u formatu PNG, JPEG, GIF ili WebP, do 10 MB. Ako Premium istekne, avatar, baner i stil nadimka vraćaju se na one RaidProtecta; nadimak se zadržava.

## Koja konfiguracija za vaš poslužitelj? {#quelle-config}

Čarobnjak `/setup` već pokriva bitno. Ako krećete od nule ili pripremate instalaciju pomoću umjetne inteligencije, prepoznajte što odgovara vašem poslužitelju: svaka potreba vodi do funkcije koja je rješava.

- **[Raidovi](/hr/learn/discord-raid), valovi računa koji odjednom upadaju**: [Auto RaidMode](./features/raid-mode.md) blokira ili filtrira dolaske tijekom napada, a [DISCON](./features/discon.md) omogućuje da jednim klikom pojačate cijeli poslužitelj.
- **[Spam](/hr/learn/spam-discord), reklame, prijevarne poveznice**: [anti-spam](./features/anti-spam.mdx) sankcionira automatski, a [HoneyPot](./features/honeypot.md) hvata spam račune u zamku.
- **[Botovi](/hr/learn/self-bot) koji masovno ulaze**: [captcha](./features/captcha.md) tjera svaku pridošlicu da dokaže da je čovjek, a [minimalna starost računa](./features/onboarding.md#minage) odbacuje račune stvorene jučer.
- **Prijevare putem slika** (lažne nagradne igre, phishing): [filtar slika](./features/scam-images.md) ih otkriva i briše.
- **Rizik od [nukea](/hr/learn/discord-nuke) ili hakirani računi osoblja**: primijenite [načelo najmanjih ovlasti](/hr/learn/least-privilege) i [Authentification Manager](./features/authentication-manager.mdx).
- **Zajednica koja vam može pomoći u moderiranju**: uključite [prijave](./features/reports.md).

Zatim prilagodite [sankcije](./features/sanctions.mdx) (izbacivanje, isključivanje, banovanje, jail) svom poslužitelju.

:::info Problem s konfiguracijom?
Ako naiđete na problem, pogledajte odjeljak [Neispravnosti](./guides/malfunctions.md) ili se pridružite našem [poslužitelju za podršku](https://raidprotect.bot/discord) kako biste dobili pomoć.
:::
