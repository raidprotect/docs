---
title: "RaidProtect diegimas Discord serveryje"
sidebar_label: Diegimas
description: "Įdiekite RaidProtect Discord serveryje per kelias minutes: vedlys /setup įjungia rekomenduojamas apsaugas, o /settings sureguliuoja likusį."
keywords: ["įdiegti", "pakviesti botą", "pridėti botą", "sukonfigūruoti", "kaip pradėti", "pirmas naudojimas"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"RaidProtect diegimas Discord serveryje","description":"RaidProtect apsaugos boto diegimas ir konfigūravimas su komandomis /setup ir /settings.","step":[{"@type":"HowToStep","position":1,"name":"Paleiskite /setup","text":"Kanale, kuriame botas aktyvus, įveskite /setup, kad atsidarytų diegimo vedlys."},{"@type":"HowToStep","position":2,"name":"Pasirinkite apsaugas","text":"Peržiūrėkite skyrius Bendra, Atvykimai, Apsauga ir Moderavimas. Jūsų serveriui rekomenduojamos apsaugos jau pažymėtos: pakoreguokite jas."},{"@type":"HowToStep","position":3,"name":"Patvirtinkite suvestinę","text":"Botas parodo suvestinę, ką sukurs, pakeis ir nustatys. Spustelėkite „Įdiegti“, kad ją pritaikytumėte."},{"@type":"HowToStep","position":4,"name":"Sureguliuokite su /settings","text":"Naudokite /settings bet kada: valdymo skydelyje nustatymai sugrupuoti į penkis skirtukus: Bendra, Atvykimai, Apsauga, Moderavimas ir Įrankiai."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Ką tik įtraukėte RaidProtect į savo Discord serverį? Jam sukonfigūruoti pakanka dviejų komandų: [`/setup`](#install) iš karto įdiegia rekomenduojamas apsaugas, o [`/settings`](#settings) vėliau leidžia sureguliuoti viską, kada tik norite. Boto dar nėra Jūsų serveryje? Pirmiausia [pakvieskite jį](https://raidprotect.bot/invite).

## <BotIcon name="Info" />Nuo ko pradėti {#etapes}

Serveriui, kuris pradedamas nuo nulio, laikykitės šios eilės:

1. **Patikrinkite boto vietą.** RaidProtect reikia leidimo **Administratorius** ir rolės tame pačiame lygyje kaip administratorių: jis negali bausti narių, [esančių aukščiau už jį](#hierarchy).
2. **Paleiskite [`/setup`](#install)** ir pasirinkite diegiamas apsaugas. Parodęs suvestinę, RaidProtect sukuria žurnalų kanalą bei reikalingus kanalus ir roles.
3. **Sureguliuokite atvykimus** [`/settings`](#settings) skirtuke „**Atvykimai**“: [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) ir [naujų narių sutikimą](./features/onboarding.md).
4. **Sureguliuokite sankcijas** skirtuke „**Moderavimas**“: [jail ir mute rolės](./features/sanctions.mdx). RaidProtect [žurnalų kanalą](./features/moderation.mdx#logs) patikrinsite skirtuke „**Įrankiai**“.
5. **Sureguliuokite [anti-spam](./features/anti-spam.mdx)** skirtuke „**Apsauga**“: pradžiai pakanka iš anksto paruošto nustatymo.

:::info Discord bendruomenė
Tik kelios funkcijos reikalauja Discord [Bendruomenės režimo](./guides/community.md), pavyzdžiui, Auto RaidMode kvietimų blokavimas ir [PM užrakinimas](./features/dm-lock.mdx). Captcha veikia ir be jo.
:::

## <BotIcon name="Succeed" />Apsaugų diegimas su /setup {#install}

<Command name="/setup" />

Vedlys veda Jus skyrius po skyriaus. Iki galutinės suvestinės nieko nesukuriama ir nekeičiama, išskyrus kalbą, kuri pritaikoma, kai tik ją pasirenkate.

### Vedlio eiga {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Paleiskite komandą `/setup`. Jei RaidProtect trūksta leidimų arba virš jo rolės yra kitų rolių, vedlys Jus perspės. Kai rodomas mygtukas „**Patikrinti iš naujo**“, pataisykite ir spustelėkite jį.
2. Mygtuku „**Toliau**“ peržiūrėkite skyrius **Bendra**, **Atvykimai**, **Apsauga** ir **Moderavimas**. Kiekviename pažymėkite norimas apsaugas. Kad viską matytumėte viename ekrane, spustelėkite „**Suglaustas vaizdas**“.
3. Spustelėkite „**Tęsti**“, kad pamatytumėte suvestinę, ką sukurs, pakeis ar nustatys.
4. Spustelėkite „**Įdiegti**“, kad ją pritaikytumėte.

Vedlys jau pažymi Jūsų serveriui rekomenduojamas apsaugas pagal jo dydį, ar jis viešas, bendruomeninis ar turi žymą, ir paaiškina kodėl. Štai ką siūlo kiekvienas skyrius ir koks pradinis nustatymas:

| Skyrius | Apsauga | Pradinis nustatymas |
|---|---|---|
| **Bendra** | Serverio [kalba](./language.md) | Jūsų Discord serverio kalba |
| | [Komandos žinutėmis](./guides/prefix.md) | Prefiksas `?` |
| **Atvykimai** | [Auto RaidMode](./features/raid-mode.md) | 10 narių per 10 sekundžių |
| | [Captcha](./features/captcha.md) | Kanalas `#patikra` ir rolė `@Nepatikrintas` |
| | [Minimalus paskyros amžius](./features/onboarding.md#minage) | 6 valandos |
| | [Sveikinimo žinutė](./features/onboarding.md#welcome-message) | Jūsų pasirinktame kanale |
| **Apsauga** | [Anti-spam](./features/anti-spam.mdx) | Įjungta |
| | [Kiti serveriai](./features/automod.md#servers) | Ištrina kvietimus į kitus serverius |
| | [HoneyPot](./features/honeypot.md) | Vienas spąstų kanalas |
| | [Prevencinis slowmode](./features/slowmode.md) <PremiumTag /> | Jūsų pasirinktame kanale |
| | [PM užrakinimas](./features/dm-lock.mdx) | Įjungtas |
| **Moderavimas** | [Pranešimai](./features/reports.md) | Įjungti |
| | [Žymos rolė](./features/tag-role.md) | Rolė `@Tag` |

[DISCON](./features/discon.md) taip pat paaiškintas vedlyje: jis visada aktyvus, nieko diegti nereikia. [Automatinių rolių](./features/onboarding.md#autorole) ten nėra: sureguliuokite jas `/settings` skirtuke „**Atvykimai**“.

### Ką RaidProtect pakeičia Jūsų serveryje {#changes}

Be pasirinktų apsaugų, diegimas:

- **sukuria kanalą `#raidprotect-logs`**, jei jo nėra, matomą administratoriams ir boto pridėjusiam asmeniui;
- **atima iš `@everyone` pavojingus leidimus**: Administratorius, Blokuoti narius, Išmesti narius, Valdyti serverį, kanalus, roles, žinutes, webhook'us ir gijas, Minėti `@everyone`, Laikinai apriboti narius.

Pabaigoje [saugumo audito](./features/audit.md) apžvalga parodo, ką dar galima pagerinti. Nuorodos leidžia išbandyti captcha, pritaikyti sveikinimo žinutę ar atidaryti visus nustatymus.

### Vėl paleisti /setup {#rerun}

`/setup` galite paleisti iš naujo jau sukonfigūruotame serveryje arba norėdami tęsti nepavykusį žingsnį. Aktyvios apsaugos jau pažymėtos ir nekartojamos: esamas captcha skydelis ir jau aktyvus PM užrakinimas išsaugomi.

:::warning Apsaugos išjungimas
Nuimti apsaugos žymę `/setup` neišjungia jos. Norėdami ją išjungti, naudokite [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Konfigūracijos keitimas su /settings {#settings}

<Command name="/settings" />

Ši komanda atidaro RaidProtect valdymo skydelį laikinoje žinutėje, kurią matote tik Jūs.

### Valdymo skydelis {#menu}

Išbandykite jį žemiau, mygtukai veikia:

<Settings start="home:arrivals" />

Kiekvienoje eilutėje rodoma dabartinė nustatymo reikšmė ir mygtukas: „**Konfigūruoti**“ atidaro atskirą ekraną, „**Keisti**“ atidaro įvesties langą. Kiekvienas pakeitimas pritaikomas iškart.

| Skirtukas | Ką ten reguliuojate |
|---|---|
| **Bendra** | Serverio [kalba](./language.md), [komandos žinutėmis](./guides/prefix.md), [leidimai](./guides/prefix.md#permissions), [laiko juosta](#timezone) ir [rolių hierarchija](#hierarchy) |
| **Atvykimai** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimalus paskyros amžius](./features/onboarding.md#minage), [automatinės rolės](./features/onboarding.md#autorole) ir [sveikinimo žinutė](./features/onboarding.md#welcome-message) |
| **Apsauga** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([vaizdų filtras](./features/scam-images.md), [nuorodos](./features/automod.md#links), [kiti serveriai](./features/automod.md#servers) ir [failų plėtiniai](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [prevencinis slowmode](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx) ir [PM užrakinimas](./features/dm-lock.mdx) |
| **Moderavimas** | [Sankcijos](./features/sanctions.mdx), [moderavimo politikos](./features/sanctions.mdx#escalation), [dvigubos paskyros](./features/alt-accounts.md) (Identity Update, eksperimentas tik Premium serveriams), [serverio žurnalai](./features/logs.md), [pranešimai](./features/reports.md) ir [skaidrumas](./features/transparency.md) |
| **Įrankiai** | [Atsarginės kopijos](./features/backup.md), [žymos rolė](./features/tag-role.md), [kanalo užrakinimas](./features/channel-lock.md), [budėjimo rolė](./features/moderation.mdx#onduty), [RaidProtect žurnalai](./features/moderation.mdx#logs) ir žinučių kaupimas talpykloje |

[Premium](/premium) skirti ekranai lieka peržiūrimi. Po atnaujinimo ženkliukas **Naujas** dvi savaites žymi ką tik atsiradusius nustatymus ir jų skirtuką, kol jo neatidarote.

<details>
<summary>Mygtukas pilkas arba veiksmas atmestas</summary>

`/settings` atsidaro net tada, kai RaidProtect trūksta leidimų **Valdyti kanalus** ar **Valdyti roles**. Kiekvienas veiksmas, kuriam jie reikalingi („**Sukurti man vieną**“, captcha įjungimas ar jo kanalo pasirinkimas, HoneyPot, jail ar pranešimų kanalas), tuomet atsisako ir įvardija trūkstamus leidimus.

Captcha ekrane kanalo pasirinkimo laukas ir mygtukai „**Sukurti**“ bei „**Įjungti**“ būna pilki, kol RaidProtect neturi leidimų **Išmesti narius** ir **Valdyti roles**.

</details>

### Rolių hierarchija {#hierarchy}

Discord leidžia botui valdyti tik roles, esančias žemiau jo aukščiausios rolės. Jei rolė yra aukščiau už RaidProtect, botas negali jos nei suteikti, nei atimti, nei bausti ją turinčio nario. Ekrane „**Hierarchija**“ matote susijusias roles:

<SettingsPath to={['Bendra', 'Hierarchija']} />

Spustelėkite „**Patikrinti**“.

<Settings start="hierarchy" />

Ekrane nurodoma aukščiausios RaidProtect rolės vieta, o toliau:

- **Nustatymai, kurie negali veikti**: roles aukščiau už RaidProtect, kurias jis vis dėlto turi suteikti ar atimti, pavyzdžiui, jail rolė ar automatinė rolė, kartu su nustatymu, kuris jas naudoja.
- **Rolės aukščiau už RaidProtect**: kiekviena su narių skaičiumi. RaidProtect negali bausti šių narių.
- **Integracijos valdomos rolės**: boto, boostų ar prenumeratos rolės. Niekas jų nesuteikia rankiniu būdu; būdamos aukščiau už RaidProtect, jos tik neleidžia bausti jas turinčių narių.

**Kad ištaisytumėte**, atidarykite Serverio nustatymai > Rolės ir nutempkite RaidProtect rolę aukščiau už roles, kurias jis turi valdyti. Tada spustelėkite „**Patikrinti iš naujo**“. „**Kaip pakelti RaidProtect**“ primena šiuos žingsnius.

:::info
Rolę galite perkelti tik žemiau savo aukščiausios rolės, nebent esate serverio savininkas.
:::

### Laiko juosta {#timezone}

<SettingsPath to={['Bendra', 'Laiko juosta']} />

Ji naudojama viskam, ką RaidProtect skelbia tam tikru laiku, pavyzdžiui, [skaidrumo suvestinėms](./features/transparency.md#recaps). Spustelėkite „**Keisti**“, tada pasirinkite savo UTC poslinkį arba įveskite laiko juostos identifikatorių, pavyzdžiui `Europe/Vilnius`, kad vasaros laikas būtų tvarkomas automatiškai. Be nustatymo serveris naudoja UTC.

### Nustatymo atstatymas {#reset}

Atidarykite nustatymą `/settings`, tada spustelėkite „**Atstatyti**“. Jis atstatomas iškart, be patvirtinimo. Patvirtinti reikia tik destruktyviems veiksmams, pavyzdžiui, captcha ištrynimui.

### Boto pritaikymas <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Mygtukas „**Pritaikyti**“ valdymo skydelio apačioje keičia RaidProtect išvaizdą Jūsų serveryje: slapyvardį, avatarą, reklajuostę, šriftą, slapyvardžio efektą ir spalvas.

Palaikomi vaizdai PNG, JPEG, GIF ar WebP formatu, iki 10 MB. Pasibaigus Premium, avataras, reklajuostė ir slapyvardžio stilius grįžta prie RaidProtect numatytųjų; slapyvardis išsaugomas.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Kokia konfigūracija tinka Jūsų serveriui? {#quelle-config}

Vedlys `/setup` jau apima svarbiausius dalykus. Norėdami eiti toliau arba pasiruošti diegimą su DI, pradėkite nuo to, kas Jus neramina:

| Jūsų problema | Ką nustatyti |
|---|---|
| [Reidai](/learn/discord-raid): paskyrų bangos, atvykstančios iš karto | [Auto RaidMode](./features/raid-mode.md) blokuoja ar filtruoja atvykimus atakos metu. [DISCON](./features/discon.md) leidžia sugriežtinti visą serverį vienu spustelėjimu. |
| [Šlamštas](/learn/spam-discord), reklama, sukčiavimo nuorodos | [Anti-spam](./features/anti-spam.mdx) baudžia automatiškai. [HoneyPot](./features/honeypot.md) sugauna šlamšto paskyras. |
| [Botai](/learn/self-bot), masiškai jungiantys prie serverio | [Captcha](./features/captcha.md) priverčia kiekvieną atvykėlį įrodyti, kad jis žmogus. [Minimalus paskyros amžius](./features/onboarding.md#minage) atmeta vakar sukurtas paskyras. |
| Sukčiavimas paveikslėliais (netikri giveaway, phishing) | [Vaizdų filtras](./features/scam-images.md) juos aptinka ir ištrina. |
| [Nuke](/learn/discord-nuke) rizika ar nulaužtos darbuotojų paskyros | Taikykite [mažiausių privilegijų principą](/learn/least-privilege) ir naudokite [Authentification Manager](./features/authentication-manager.mdx). |
| Bendruomenė, galinti padėti moderuoti | Įjunkite [pranešimus](./features/reports.md). |

Tada pritaikykite [sankcijas](./features/sanctions.mdx) (pašalinimą, timeout, užblokavimą, jail) savo serveriui.

Konfigūracijos problema? Peržiūrėkite [gedimus](./guides/malfunctions.md) arba prisijunkite prie mūsų [pagalbos serverio](https://raidprotect.bot/discord).

## Dažni klausimai {#faq}

### Kaip pridėti RaidProtect į Discord serverį?

[Pakvieskite RaidProtect](https://raidprotect.bot/invite) iš mūsų oficialios svetainės, suteikite jam leidimą Administratorius, tada paleiskite `/setup`. Pasaulyje sklando boto kopijų su tuo pačiu pavadinimu: nenaudokite jokios kitos nuorodos.

### Kas gali naudoti /setup ir /settings?

Abi komandos skirtos tik serverio administratoriams.

### Kodėl RaidProtect reikia leidimo Administratorius?

Jis leidžia automatiškai moderuoti visus Jūsų kanalus. Taip pat padėkite jo rolę tame pačiame lygyje kaip administratorių: Discord neleidžia bausti nario, kurio rolė yra aukščiau už boto.

### Kaip išjungti RaidProtect funkciją?

Atidarykite `/settings`, eikite į funkcijos skirtuką ir ją išjunkite. Paleisti `/setup` iš naujo ir nuimti apsaugos žymę nepakanka.
