---
title: "Instalacija RaidProtecta: bot za zaštitu Discord poslužitelja"
sidebar_label: Instalacija
description: "Instalirajte RaidProtect na svoj Discord poslužitelj za nekoliko minuta: čarobnjak /setup uključuje preporučene zaštite, a /settings podešava ostalo."
keywords: ["instalacija", "pozvati bota", "dodati bota", "postavljanje", "kako početi", "prvo korištenje"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Instalacija RaidProtecta na Discord poslužitelj","description":"Instalacija i podešavanje zaštitnog bota RaidProtect naredbama /setup i /settings.","step":[{"@type":"HowToStep","position":1,"name":"Pokrenite /setup","text":"Upišite /setup u kanal u kojem je bot aktivan da otvorite čarobnjak za instalaciju."},{"@type":"HowToStep","position":2,"name":"Odaberite zaštite","text":"Prođite odjeljke Općenito, Dolasci, Zaštita i Moderacija. Zaštite preporučene za vaš poslužitelj već su označene: prilagodite ih."},{"@type":"HowToStep","position":3,"name":"Potvrdite sažetak","text":"Bot prikazuje sažetak onoga što će izraditi, izmijeniti i podesiti. Kliknite „Instaliraj“ da ga primijenite."},{"@type":"HowToStep","position":4,"name":"Prilagodite pomoću /settings","text":"Upotrijebite /settings kad god želite: nadzorna ploča grupira postavke u pet kartica: Općenito, Dolasci, Zaštita, Moderacija i Alati."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Upravo ste dodali RaidProtect na svoj Discord poslužitelj? Za podešavanje su dovoljne dvije naredbe: [`/setup`](#install) odjednom instalira preporučene zaštite, a [`/settings`](#settings) omogućuje da potom sve podesite kad god želite. Bot još nije na vašem poslužitelju? Najprije ga [pozovite](https://raidprotect.bot/invite).

## <BotIcon name="Info" />Odakle krenuti {#etapes}

Za poslužitelj koji kreće od nule slijedite ovaj redoslijed:

1. **Provjerite položaj bota.** RaidProtect treba dopuštenje **Administrator** i ulogu na razini administratora: ne može sankcionirati članove [koji su iznad njega](#hierarchy).
2. **Pokrenite [`/setup`](#install)** i odaberite zaštite za instalaciju. RaidProtect izrađuje kanal zapisnika te potrebne kanale i uloge, nakon što vam pokaže sažetak.
3. **Podesite dolaske** na kartici „**Dolasci**“ u [`/settings`](#settings): [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) i [dobrodošlica novim članovima](./features/onboarding.md).
4. **Podesite sankcije** na kartici „**Moderacija**“: [uloge jaila i mutea](./features/sanctions.mdx). [Kanal zapisnika](./features/moderation.mdx#logs) RaidProtecta provjerite na kartici „**Alati**“.
5. **Podesite [anti-spam](./features/anti-spam.mdx)** na kartici „**Zaštita**“: za početak je dovoljna jedna gotova postavka.

:::info Discord zajednica
Samo nekoliko postavki traži Discordov [način rada Zajednica](./guides/community.md), poput blokiranja pozivnica u Auto RaidModeu i [zaključavanja privatnih poruka](./features/dm-lock.mdx). Captcha radi i bez njega.
:::

## <BotIcon name="Succeed" />Instalacija zaštita naredbom /setup {#install}

<Command name="/setup" />

Čarobnjak vas vodi odjeljak po odjeljak. Ništa se ne izrađuje niti mijenja prije završnog sažetka, osim jezika, koji se primjenjuje čim ga odaberete.

### Praćenje čarobnjaka {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Pokrenite naredbu `/setup`. Ako RaidProtectu nedostaju dopuštenja ili su uloge iznad njegove, čarobnjak vas upozorava. Kad se prikaže gumb „**Provjeri ponovno**“, ispravite problem pa kliknite na njega.
2. Prođite odjeljke **Općenito**, **Dolasci**, **Zaštita** i **Moderacija** gumbom „**Dalje**“. U svakom označite željene zaštite. Za prikaz svega na jednom zaslonu kliknite „**Sažeti prikaz**“.
3. Kliknite „**Nastavi**“ da se prikaže sažetak onoga što će biti izrađeno, izmijenjeno ili podešeno.
4. Kliknite „**Instaliraj**“ da ga primijenite.

Čarobnjak već označava preporučene zaštite za vaš poslužitelj, prema njegovoj veličini te je li javan, zajednički ili ima tag, i kaže vam zašto. Evo što svaki odjeljak nudi i s kojom početnom postavkom:

| Odjeljak | Zaštita | Početna postavka |
|---|---|---|
| **Općenito** | [Jezik](./language.md) poslužitelja | Jezik vašeg Discord poslužitelja |
| | [Naredbe porukama](./guides/prefix.md) | Prefiks `?` |
| **Dolasci** | [Auto RaidMode](./features/raid-mode.md) | 10 članova u 10 sekundi |
| | [Captcha](./features/captcha.md) | Kanal `#provjera` i uloga `@Neprovjereni` |
| | [Minimalna starost računa](./features/onboarding.md#minage) | 6 sati |
| | [Poruka dobrodošlice](./features/onboarding.md#welcome-message) | U kanalu po vašem izboru |
| **Zaštita** | [Anti-spam](./features/anti-spam.mdx) | Uključen |
| | [Ostali poslužitelji](./features/automod.md#servers) | Briše pozivnice za druge poslužitelje |
| | [HoneyPot](./features/honeypot.md) | Jedan kanal-zamka |
| | [Preventivni slowmode](./features/slowmode.md) <PremiumTag /> | U kanalu po vašem izboru |
| | [Zaključavanje privatnih poruka](./features/dm-lock.mdx) | Uključeno |
| **Moderacija** | [Prijave](./features/reports.md) | Uključene |
| | [Uloga Tag](./features/tag-role.md) | Uloga `@Tag` |

[DISCON](./features/discon.md) također je objašnjen u čarobnjaku: uvijek je aktivan i nema ništa za instalirati. [Automatskih uloga](./features/onboarding.md#autorole) tamo nema: podesite ih na kartici „**Dolasci**“ u `/settings`.

### Što RaidProtect mijenja na vašem poslužitelju {#changes}

Uz odabrane zaštite, instalacija:

- **izrađuje kanal `#raidprotect-logs`** ako ne postoji, vidljiv administratorima i osobi koja je dodala bota;
- **uklanja `@everyone` opasna dopuštenja**: Administrator, Zabrana članova, Izbacivanje članova, Upravljanje poslužiteljem, kanalima, ulogama, porukama, webhookovima i nitima, Spominjanje `@everyone`, Privremeno isključivanje.

Na kraju pregled [sigurnosne revizije](./features/audit.md) pokazuje što se još može poboljšati. Prečaci omogućuju testiranje captche, prilagodbu poruke dobrodošlice ili otvaranje svih postavki.

### Ponovno pokretanje /setup kasnije {#rerun}

`/setup` možete ponovno pokrenuti na već podešenom poslužitelju ili da nastavite korak koji nije uspio. Aktivne zaštite već su označene i ne rade se ponovno: postojeća ploča captche i već aktivno zaključavanje privatnih poruka se zadržavaju.

:::warning Isključivanje zaštite
Skidanje oznake sa zaštite u `/setup` ne isključuje je. Da je isključite, idite u [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Izmjena konfiguracije naredbom /settings {#settings}

<Command name="/settings" />

Ova naredba otvara RaidProtectovu nadzornu ploču, u privremenoj poruci koju vidite samo vi.

### Nadzorna ploča {#menu}

Istražite je u nastavku, gumbi se mogu kliknuti:

<Settings start="home:arrivals" />

Svaki redak prikazuje trenutačnu vrijednost postavke i gumb: „**Podesi**“ otvara zaseban zaslon, „**Uredi**“ otvara prozor za unos. Svaka se promjena primjenjuje odmah.

| Kartica | Što tamo podešavate |
|---|---|
| **Općenito** | [Jezik](./language.md), [naredbe porukama](./guides/prefix.md), [dopuštenja](./guides/prefix.md#permissions), [vremenska zona](#timezone) poslužitelja i [hijerarhija uloga](#hierarchy) |
| **Dolasci** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimalna starost računa](./features/onboarding.md#minage), [automatske uloge](./features/onboarding.md#autorole) i [poruka dobrodošlice](./features/onboarding.md#welcome-message) |
| **Zaštita** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([filtar slika](./features/scam-images.md), [poveznice](./features/automod.md#links), [ostali poslužitelji](./features/automod.md#servers) i [ekstenzije datoteka](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [preventivni slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) i [zaključavanje privatnih poruka](./features/dm-lock.mdx) |
| **Moderacija** | [Sankcije](./features/sanctions.mdx), [politike moderacije](./features/sanctions.mdx#escalation), [dvostruki računi](./features/alt-accounts.md) (Identity Update, eksperimentalna funkcija rezervirana za Premium poslužitelje), [zapisnici poslužitelja](./features/logs.md), [prijave](./features/reports.md) i [transparentnost](./features/transparency.md) |
| **Alati** | [Sigurnosne kopije](./features/backup.md), [uloga Tag](./features/tag-role.md), [zaključavanje kanala](./features/channel-lock.md), [uloga dežurstva](./features/moderation.mdx#onduty), [zapisnici RaidProtecta](./features/moderation.mdx#logs) i predmemorija poruka |

Zasloni rezervirani za [Premium](/premium) mogu se pregledavati. Nakon ažuriranja oznaka **Novo** dva tjedna označava postavke koje su upravo stigle, kao i njihovu karticu dok je ne otvorite.

<details>
<summary>Gumb je zasivljen ili je radnja odbijena</summary>

`/settings` se otvara i ako RaidProtect nema dopuštenja **Upravljanje kanalima** ili **Upravljanje ulogama**. Svaka radnja kojoj su potrebna („**Stvori jedan za mene**“, uključivanje captche ili odabir njezina kanala, kanal HoneyPota, jaila, prijava) tada odbija i navodi dopuštenja koja nedostaju.

Na zaslonu captche odabir kanala te gumbi „**Izradi**“ i „**Uključi**“ zasivljeni su dok RaidProtect nema **Izbacivanje članova** i **Upravljanje ulogama**.

</details>

### Hijerarhija uloga {#hierarchy}

Discord botu dopušta upravljanje samo ulogama ispod njegove najviše uloge. Ako je neka uloga iznad RaidProtecta, bot je ne može ni dodijeliti, ni ukloniti, ni sankcionirati člana koji je ima. Zaslon „**Hijerarhija**“ pokazuje o kojim je ulogama riječ:

<SettingsPath to={['Općenito', 'Hijerarhija']} />

Kliknite „**Provjeri**“.

<Settings start="hierarchy" />

Zaslon prikazuje položaj RaidProtectove najviše uloge, a zatim:

- **Postavke koje ne mogu raditi**: uloge iznad RaidProtecta koje on ipak mora dodjeljivati ili uklanjati, poput uloge jaila ili automatske uloge, uz postavku koja ih koristi.
- **Uloge iznad RaidProtecta**: svaka s brojem članova. RaidProtect ne može sankcionirati te članove.
- **Uloge kojima upravlja integracija**: one bota, boostova ili pretplate. Nitko ih ne dodjeljuje ručno; iznad RaidProtecta samo ga sprječavaju da sankcionira članove koji ih imaju.

**Za ispravak** otvorite Postavke poslužitelja > Uloge i povucite RaidProtectovu ulogu iznad uloga kojima mora upravljati. Zatim kliknite „**Provjeri ponovno**“. „**Kako podići RaidProtect**“ podsjeća na ove korake.

:::info
Ulogu možete premjestiti samo ispod vlastite najviše uloge, osim ako ste vlasnik poslužitelja.
:::

### Vremenska zona {#timezone}

<SettingsPath to={['Općenito', 'Vremenska zona']} />

Koristi se za sve što RaidProtect objavljuje u određeno vrijeme, poput [sažetaka transparentnosti](./features/transparency.md#recaps). Kliknite „**Uredi**“, zatim odaberite svoj UTC pomak ili upišite identifikator zone poput `Europe/Zagreb` da se ljetno računanje vremena rješava automatski. Bez postavke poslužitelj je u UTC-u.

### Vraćanje postavke na zadano {#reset}

Otvorite postavku u `/settings`, zatim kliknite „**Vrati na zadano**“. Postavka se odmah vraća na zadano, bez potvrde. Potvrdu traže samo destruktivne radnje, poput brisanja captche.

### Prilagodba bota <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Gumb „**Prilagodi**“, pri dnu nadzorne ploče, mijenja izgled RaidProtecta na vašem poslužitelju: nadimak, avatar, baner, font, efekt i boje nadimka.

Prihvaćene slike su u formatu PNG, JPEG, GIF ili WebP, do 10 MB. Ako Premium istekne, avatar, baner i stil nadimka vraćaju se na one RaidProtecta; nadimak se zadržava.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Koja konfiguracija za vaš poslužitelj? {#quelle-config}

Čarobnjak `/setup` već pokriva bitno. Za dalje, ili da pripremite instalaciju uz AI, krenite od onoga što vas brine:

| Vaš problem | Što podesiti |
|---|---|
| [Raidovi](/learn/discord-raid): valovi računa koji odjednom upadnu | [Auto RaidMode](./features/raid-mode.md) blokira ili filtrira dolaske za vrijeme napada. [DISCON](./features/discon.md) omogućuje da jednim klikom pojačate zaštitu cijelog poslužitelja. |
| [Spam](/learn/spam-discord), reklame, poveznice za prijevaru | [Anti-spam](./features/anti-spam.mdx) automatski sankcionira. [HoneyPot](./features/honeypot.md) hvata spam račune u zamku. |
| [Botovi](/learn/self-bot) koji masovno ulaze | [Captcha](./features/captcha.md) traži od svakog pridošlice da dokaže da je čovjek. [Minimalna starost računa](./features/onboarding.md#minage) odbija račune stvorene jučer. |
| Prijevare u obliku slika (lažne nagradne igre, phishing) | [Filtar slika](./features/scam-images.md) ih otkriva i briše. |
| Rizik od [nukea](/learn/discord-nuke) ili hakirani računi osoblja | Primijenite [načelo najmanjih ovlasti](/learn/least-privilege) i upotrijebite [Authentication Manager](./features/authentication-manager.mdx). |
| Zajednica koja vam može pomoći u moderaciji | Uključite [prijave](./features/reports.md). |

Zatim prilagodite [sankcije](./features/sanctions.mdx) (izbacivanje, isključivanje, banovanje, jail) svom poslužitelju.

Problem s konfiguracijom? Pogledajte [neispravnosti](./guides/malfunctions.md) ili se pridružite našem [poslužitelju podrške](https://raidprotect.bot/discord).

## Često postavljana pitanja {#faq}

### Kako dodati RaidProtect na Discord poslužitelj?

[Pozovite RaidProtect](https://raidprotect.bot/invite) s naše službene stranice, dodijelite mu dopuštenje Administrator, zatim pokrenite `/setup`. Kopije bota kruže pod istim imenom: ne koristite nijednu drugu poveznicu.

### Tko može koristiti /setup i /settings?

Obje su naredbe rezervirane za administratore poslužitelja.

### Zašto RaidProtectu treba dopuštenje Administrator?

Ono mu omogućuje automatsku moderaciju svih vaših kanala. Njegovu ulogu postavite i na razinu administratorskih: Discord mu ne dopušta sankcioniranje člana čija je uloga iznad njegove.

### Kako isključiti funkciju RaidProtecta?

Otvorite `/settings`, idite na karticu funkcije i isključite je. Ponovno pokretanje `/setup` i skidanje oznake sa zaštite nije dovoljno.
