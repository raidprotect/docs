---
title: Diegimas
description: "Įdiekite ir sukonfigūruokite RaidProtect savo Discord serveryje per kelias minutes: pirmiausia su /setup vedliu, paskui su /settings valdymo skydeliu."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Kaip sukonfigūruoti RaidProtect Discord serveryje","description":"Įdiekite ir sukonfigūruokite apsaugos botą RaidProtect komandomis /setup ir /settings.","step":[{"@type":"HowToStep","position":1,"name":"Paleiskite /setup","text":"Kanale, kuriame botas aktyvus, įveskite /setup, kad atsidarytų diegimo vedlys."},{"@type":"HowToStep","position":2,"name":"Pasirinkite modulius","text":"Meniu „Pasirinkite diegiamus modulius“ pažymėkite norimas funkcijas, tada spustelėkite „Įjungti“."},{"@type":"HowToStep","position":3,"name":"Patvirtinkite santrauką","text":"Botas parodo santrauką, ką sukurs ir įjungs. Dar kartą spustelėkite „Įjungti“, kad tai pritaikytumėte."},{"@type":"HowToStep","position":4,"name":"Koreguokite per /settings","text":"/settings galite naudoti bet kada: valdymo skydelyje nustatymai suskirstyti į penkis skirtukus: Bendra, Atvykimai, Apsauga, Moderavimas ir Įrankiai."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect konfigūruojamas dviem komandomis: [`/setup`](#install) yra vedlys, kuris vienu kartu įdiegia svarbiausias apsaugas, o [`/settings`](#settings) yra valdymo skydelis, kuriame bet kada nustatysite visa kita. Šiame gide paaiškinama, kaip jais naudotis.

## Nuo ko pradėti {#etapes}

Serveriui, kuris pradedamas nuo nulio, rekomenduojama tokia tvarka:

1. **Paleiskite [`/setup`](#install)** ir pasirinkite diegiamus modulius. RaidProtect sukuria žurnalų kanalą, reikalingus kanalus ir roles, o po santraukos pritaiko pakeitimus.
2. **Atidarykite [`/settings`](#settings) skirtuką „Atvykimai“**: nustatykite [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) ir [naujų narių sutikimą](./features/onboarding.md).
3. **Atidarykite skirtuką „Moderavimas“**: patikrinkite žurnalų kanalą ir [sankcijas](./features/sanctions.mdx) (jail ir mute rolės).
4. **Nustatykite [anti-spam](./features/anti-spam.mdx)** skirtuke „Apsauga“: pradžiai pakanka vieno iš paruoštų nustatymų rinkinių.

:::info Discord bendruomenė
Discord [bendruomenės režimo](./guides/community.md) reikalauja tik kai kurie nustatymai, pavyzdžiui, Auto RaidMode kvietimų blokavimas ir [PM užrakinimas](./features/dm-lock.mdx). Captcha veikia ir be jo.
:::

## Vedamas diegimas {#install}

Komanda `/setup` skirta tik administratoriams. Ji vienu kartu įdiegia Jūsų pasirinktus modulius su išbandytomis numatytosiomis reikšmėmis, kurias vėliau galėsite koreguoti per `/settings`.

### 🔧 Modulių pasirinkimas {#recommended}

1. Paleiskite komandą `/setup`.
2. Meniu „**Pasirinkite diegiamus modulius**“ pažymėkite norimas funkcijas: Komandos žinutėmis, Auto RaidMode, Captcha, Mažiausias paskyros amžius, Anti-spam, Pranešimai, Tag rolė, PM užrakinimas ir HoneyPot. Jau įjungti moduliai pažymėti iš anksto.
3. Spustelėkite „**Įjungti**“.
4. Botas apibendrina, ką sukurs arba naudos pakartotinai. Spustelėkite „**Įjungti**“ dar kartą, kad pritaikytumėte, arba „**Atgal**“, kad pakeistumėte pasirinkimą.

<Settings start="setup" />

Patvirtinus RaidProtect:

- sukuria kanalą `#raidprotect-logs`, jei jo nėra; jį mato administratoriai ir asmuo, pridėjęs botą;
- atima iš `@everyone` pavojingus leidimus (Administratorius, Blokuoti narius, Šalinti narius, Tvarkyti serverį, kanalus, roles, žinutes, webhooks ir gijas, Minėti @everyone, Laikinai apriboti narius);
- įjungia kiekvieną pasirinktą modulį su numatytosiomis reikšmėmis: prefiksas `?`, Auto RaidMode nuo 10 narių per 10 sekundžių, captcha su kanalu `#patikra` ir role `@Nepatikrintas`, mažiausias paskyros amžius 6 valandos, anti-spam ir pranešimai įjungti, rolė `@Tag`, PM užrakinimas, [HoneyPot](./features/honeypot.md) spąstų kanalas.

:::tip Modulio išjungimas
Modulio žymės nuėmimas `/setup` jo neišjungia. Norėdami sustabdyti funkciją, naudokite [`/settings`](#settings).
:::

[Automatinės rolės ir sveikinimo žinutė](./features/onboarding.md) į vedlį neįeina: nustatykite jas `/settings` skirtuke „**Atvykimai**“.

### 🧭 Naujas diegimo vedlys {#wizard}

Naujas `/setup` vedlys modulių sąrašą pakeičia vedama eiga:

- **Skyrius po skyriaus**: Bendra (kartu su serverio kalba), Atvykimai, Apsauga ir Moderavimas, po vieną žingsnį. **Suglaustas vaizdas** viską sujungia viename ekrane, vienu paspaudimu.
- **Pasiūlymai pagal Jūsų serverį**: atsižvelgdamas į serverio dydį, ar jis viešas, ar bendruomenės, ar turi tag, vedlys iš anksto pažymi rekomenduojamas apsaugas ir paaiškina kodėl.
- **Daugiau modulių**: [sveikinimo žinutė](./features/onboarding.md#welcome-message) (su jos kanalu), filtras [Kiti serveriai](./features/automod.md#servers), kuris ištrina kvietimus į kitus serverius, ir [prevencinis slowmode](./features/slowmode.md) ([Premium](/lt/premium)) Jūsų pasirinktame kanale. [DISCON](./features/discon.md) taip pat paaiškinamas čia: jis visada aktyvus, nieko neįdiegus.
- **Patikra prieš pradedant**: vedlys nurodo RaidProtect trūkstamus leidimus ir roles, esančias aukščiau už jo rolę, su mygtuku „**Patikrinti iš naujo**“.
- **Santrauka** to, kas bus sukurta, pakeista ar nustatyta. Nieko netaikoma, kol nespustelėsite „**Įdiegti**“.
- **Jau sukonfigūruotas serveris patikrinamas, o ne daromas iš naujo**: esamas captcha skydelis ir jau įjungtas PM užrakinimas paliekami.
- **O toliau**: diegimą užbaigia [saugumo audito](./features/audit.md) apžvalga, su nuorodomis, kad išbandytumėte captcha, pritaikytumėte sveikinimo žinutę arba atidarytumėte visus nustatymus. Nepavykusį žingsnį galima tęsti vėl paleidus `/setup`.

## Konfigūracijos keitimas {#settings}

Komanda `/settings` atidaro RaidProtect valdymo skydelį. Ji skirta tik administratoriams ir rodoma kaip laikina privati žinutė, matoma tik Jums.

### 🔍 Valdymo skydelis {#menu}

Nustatymai suskirstyti į penkis skirtukus:

- **Bendra**: [kalba](./language.md), [komandos žinutėmis](./guides/prefix.md), [leidimai](./guides/prefix.md#permissions), serverio laiko juosta ir [rolių hierarchija](#hierarchy).
- **Atvykimai**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [mažiausias paskyros amžius](./features/onboarding.md#minage), [automatinės rolės](./features/onboarding.md#autorole) ir [sveikinimo žinutė](./features/onboarding.md#welcome-message).
- **Apsauga**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([paveikslėlių filtras](./features/scam-images.md), [nuorodos](./features/automod.md#links), [kiti serveriai](./features/automod.md#servers) ir [failų plėtiniai](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [prevencinis slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) ir [PM užrakinimas](./features/dm-lock.mdx).
- **Moderavimas**: [sankcijos](./features/sanctions.mdx), [dvigubos paskyros](./features/alt-accounts.md)\*, žurnalai, [pranešimai](./features/reports.md) ir [skaidrumas](./features/transparency.md).
- **Įrankiai**: [Tag rolė](./features/tag-role.md), [kanalo užrakinimas](./features/channel-lock.md), [budėjimo rolė](./features/moderation.mdx#onduty) ir žinučių talpyklos naudojimas.

\* Įeina į Identity Update, kuris dar bandomas ir jau prieinamas beta versijoje.

Kiekvienoje eilutėje rodoma dabartinė nustatymo reikšmė ir mygtukas: „**Konfigūruoti**“ atidaro atskirą ekraną, „**Keisti**“ atidaro įvesties langą. Kiekvienas pakeitimas pritaikomas iškart.

`/settings` atsidaro net tada, kai RaidProtect trūksta leidimų **Tvarkyti kanalus** ar **Tvarkyti roles**. Kiekvienas veiksmas, kuriam jie reikalingi („**Sukurti man**“, captcha įjungimas ar jo kanalo pasirinkimas, HoneyPot, jail ar pranešimų kanalas), tuomet atsisako ir įvardija trūkstamus leidimus. Captcha ekrane kanalo parinkiklis ir mygtukai „**Sukurti**“ bei „**Įjungti**“ būna pilki, kol RaidProtect neturi leidimų **Šalinti narius** ir **Tvarkyti roles**.

Po atnaujinimo ženklelis **Nauja** dvi savaites žymi ką tik atsiradusius nustatymus, o jų skirtuką žymi tol, kol jo neatidarote.

Išbandykite valdymo skydelį žemiau, mygtukai spaudžiami:

<Settings start="home:arrivals" />

:::info Premium funkcijos
[Premium](/lt/premium) skirtus ekranus vis tiek galima peržiūrėti.
:::

### 🕒 Laiko juosta {#timezone}

Laiko juosta naudojama visam, ką RaidProtect skelbia nustatytu laiku, pavyzdžiui, [skaidrumo santraukoms](./features/transparency.md#recaps).

1. Paleiskite komandą `/settings`.
2. Skirtuke „**Bendra**“ spustelėkite „**Keisti**“ šalia „**Laiko juosta**“.
3. Pasirinkite savo UTC poslinkį arba įveskite laiko juostos identifikatorių, pavyzdžiui, `Europe/Paris`, kad vasaros laikas būtų tvarkomas automatiškai.

Jei nieko nenustatyta, serveris naudoja UTC.

### 🪜 Rolių hierarchija {#hierarchy}

Discord leidžia botui tvarkyti tik roles, esančias žemiau jo aukščiausios rolės. Rolės, esančios aukščiau už RaidProtect, jis negali nei suteikti, nei atimti, negali ir bausti ją turinčio nario. Ekranas „**Hierarchija**“ parodo padėtį:

1. Paleiskite komandą `/settings`.
2. Skirtuke „**Bendra**“ spustelėkite „**Patikrinti**“ šalia „**Hierarchija**“.

<Settings start="hierarchy" />

Ekrane nurodoma aukščiausios RaidProtect rolės vieta, o toliau:

- **Nustatymai, kurie negali veikti**: roles aukščiau už RaidProtect, kurias jis vis dėlto turi suteikti ar atimti, pavyzdžiui, jail rolė ar automatinė rolė, kartu su nustatymu, kuris jas naudoja.
- **Rolės aukščiau už RaidProtect**: kiekviena su narių skaičiumi. RaidProtect negali bausti šių narių.
- **Integracijos valdomos rolės**: boto, boost ar prenumeratos rolės. Niekas jų neskiria rankiniu būdu; jei jos aukščiau už RaidProtect, jos tik neleidžia bausti jas turinčių narių.

Norėdami pataisyti, atidarykite Serverio nustatymai > Rolės, nuvilkite RaidProtect rolę aukščiau už roles, kurias jis turi tvarkyti, tada spustelėkite „**Patikrinti iš naujo**“. „**Kaip pakelti RaidProtect**“ primena šiuos žingsnius.

:::info
Rolę galite perkelti tik žemiau savo aukščiausios rolės, nebent esate serverio savininkas.
:::

### 🔄 Nustatymo atstatymas {#reset}

1. Pereikite prie norimo nustatymo.
2. Spustelėkite „**Atstatyti**“.

Atstatymas pritaikomas iškart, be patvirtinimo. Patvirtinti reikia tik destruktyvius veiksmus, pavyzdžiui, captcha ištrynimą.

### 🎨 Boto pritaikymas <span className="badge-premium">Premium</span> {#customize}

Mygtukas „**Pritaikyti**“ valdymo skydelio apačioje keičia RaidProtect išvaizdą Jūsų serveryje: slapyvardį, avatarą, reklajuostę, šriftą, slapyvardžio efektą ir spalvas.

<Settings start="customize" />

Priimami PNG, JPEG, GIF ar WebP paveikslėliai iki 10 MB. Pasibaigus Premium, avataras, reklajuostė ir slapyvardžio stilius grįžta į RaidProtect numatytuosius; slapyvardis išlaikomas.

## Kokia konfigūracija tinka Jūsų serveriui? {#quelle-config}

Vedlys `/setup` jau apima svarbiausia. Jei pradedate nuo nulio arba diegimą rengiate su dirbtiniu intelektu, raskite, kas atitinka Jūsų serverį: kiekvienas poreikis nurodo jį atliepiančią funkciją.

- **[Reidai](/lt/learn/discord-raid), staiga užplūstančios paskyrų bangos**: [Auto RaidMode](./features/raid-mode.md) atakos metu blokuoja ar filtruoja atvykimus, o [DISCON](./features/discon.md) leidžia vienu paspaudimu sugriežtinti visą serverį.
- **[Šlamštas](/lt/learn/spam-discord), reklama, sukčių nuorodos**: [anti-spam](./features/anti-spam.mdx) baudžia automatiškai, o [HoneyPot](./features/honeypot.md) sugauna šlamšto paskyras.
- **Masiškai prisijungiantys [botai](/lt/learn/self-bot)**: [captcha](./features/captcha.md) priverčia kiekvieną naujoką įrodyti, kad jis žmogus, o [mažiausias paskyros amžius](./features/onboarding.md#minage) atmeta vakar sukurtas paskyras.
- **Sukčiavimas paveikslėliais** (netikri giveaway, phishing): [paveikslėlių filtras](./features/scam-images.md) juos aptinka ir ištrina.
- **[Nuke](/lt/learn/discord-nuke) rizika arba nulaužtos personalo paskyros**: taikykite [mažiausių privilegijų principą](/lt/learn/least-privilege) ir [Authentication Manager](./features/authentication-manager.mdx).
- **Bendruomenė, kuri gali padėti moderuoti**: įjunkite [pranešimus](./features/reports.md).

Tada pritaikykite [sankcijas](./features/sanctions.mdx) (pašalinimą, timeout, užblokavimą, jail) savo serveriui.

:::info Konfigūravimo problema?
Jei kilo problemų, peržiūrėkite skyrių [Gedimai](./guides/malfunctions.md) arba prisijunkite prie mūsų [palaikymo serverio](https://raidprotect.bot/discord) ir gaukite pagalbos.
:::
