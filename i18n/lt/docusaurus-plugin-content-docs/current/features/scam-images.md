---
title: "Anti-scam Discord: blokuoti sukčiavimo vaizdus"
heading: "Sukčiavimo vaizdų blokavimas su ScamLens"
sidebar_label: Sukčiavimo vaizdai
description: "ScamLens, RaidProtect apsauga nuo sukčiavimo, ištrina sukčiavimo vaizdus jūsų Discord serveryje ir baudžia nulaužtas paskyras. Įjungta iš karto."
keywords: ["sukčiavimas", "scam", "netikras paveikslėlis", "netikras giveaway", "MrBeast", "kripto", "kazino", "phishing", "nuotrauka"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Jūsų Discord serverio narys staiga paskelbia netikrą giveaway ar kazino reklamą: dažnai tai [nulaužta paskyra](/learn/token-grabber), platinanti sukčiavimą. **ScamLens**, RaidProtect apsauga nuo sukčiavimo, analizuoja paskelbtus vaizdus, ištrina žinomus **sukčiavimo vaizdus** ir baudžia paskyrą, kuri juos išsiuntė.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Kam skirta:** pašalinti [sukčiavimo](/learn/discord-scams) vaizdus (kripto, netikri giveaway, netikros kazino akcijos), kol narys nepakliuvo į spąstus.
- <BotIcon name="Time" />**Pagal numatytuosius nustatymus:** veikia vos RaidProtect patenka į jūsų serverį, nieko nenustačius.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Apsauga', 'Automod', 'Vaizdai']} />

</InBrief>

## <BotIcon name="ScamLens" />Kaip tai veikia? {#working}

ScamLens palygina kiekvieną paskelbtą vaizdą su žinomais sukčiavimais. Redaguojant žinutę pridėti vaizdai analizuojami kaip naujos žinutės vaizdai.

Toliau viskas priklauso nuo rezultato:

| Rezultatas | Žinutė | Autorius |
|---|---|---|
| **Tikras atitikmuo** | Ištrinama iš karto | Baudžiamas. Sankcijos žurnale nurodomas paveiktas kanalas. |
| **Neaiškus atitikmuo** | Ištrinama atsargumo dėlei | Nebaudžiama iš karto: [sprendžia jūsų komanda](#incident). |
| **Sukčiavimas patvirtintas vėliau** | Ištrinama tuo metu | Automatinės sankcijos nėra: [sprendžia jūsų komanda](#confirmed-later). |

Sankcijos priežastis yra „Aptiktas sukčiavimas (kripto vaizdai)“. <PremiumTag /> serveryje nubaustas narys gauna ir privačią žinutę.

Žinučių tekstas sukčiavimui atpažinti nenaudojamas. Jis padeda tik rasti pakeistos sukčiavimo žinutės kopijas: tas pats to paties autoriaus tekstas kituose kanaluose ištrinamas kartu su ja.

ScamLens tvarko tik **vaizdus**. Kitų rūšių šlamštą tvarko [Anti-spam](./anti-spam.mdx) ir [HoneyPot](./honeypot.md).

### Neaiškus atitikmuo {#incident}

To paties nario atsargumo dėlei ištrintos žinutės sudaro vieną **incidentą**, aprašytą viename moderavimo žurnalo įraše. Jis išsiunčiamas praėjus minutei po pirmosios žinutės, nebent narys tuo metu jau buvo nubaustas. Vėliau jis papildomas po kiekvienos naujos žinutės: paveikti kanalai, spoileriu paslėpti vaizdai.

Žurnalo mygtukai „**Bausti**“ ir „**Ignoruoti**“ leidžia jūsų komandai nuspręsti, jei ji turi leidimą `Laikinai apriboti narius`. Jei ScamLens patvirtina sukčiavimą per 15 minučių po paskutinės žinutės, sankcija pritaikoma savaime ir įrašoma į žurnalą.

### Sukčiavimas patvirtintas vėliau {#confirmed-later}

RaidProtect ištrina žinutę, bet pats nebaudžia. Moderavimo žurnale esanti kortelė nurodo numatytą sankciją su mygtukais „**Bausti**“ ir „**Ignoruoti**“. Nuspręsti reikia leidimo `Laikinai apriboti narius`. Praėjus 24 valandoms po išsiuntimo kortelė nesiunčiama.

## <BotIcon name="Settings" />ScamLens nustatymas {#config}

ScamLens yra vienas iš [Automod](./automod.md) filtrų. Jis nustatomas ekrane „**Vaizdų filtras**“.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Automod**“.
4. Spustelėkite „**Konfigūruoti**“ šalia „**Vaizdai**“.

<Settings start="imageFilter" />

### ScamLens įjungimas ar išjungimas {#toggle}

Ekrane „**Vaizdų filtras**“ viršuje dešinėje spustelėkite „**Išjungti**“ (arba „**Įjungti**“). Kiekvienas pakeitimas įrašomas į jūsų žurnalus.

### Sankcijos ir jos trukmės pasirinkimas {#sanction}

| Pasirinkimas | Galimos reikšmės | „**Numatytoji**“ |
|---|---|---|
| „**Taikoma sankcija**“ | Blokavimas, Softban, Jail, Pašalinimas, Timeout arba Įspėjimas | Jūsų [HoneyPot](./honeypot.md#sanction) sankcija, jei jis aktyvus, kitaip laikinas apribojimas (Timeout) |
| „**Sankcijos trukmė**“ | 5 minutės, 1 valanda, 1 diena arba „**Pasirinktinė reikšmė**“ (pavyzdžiui, `30m`, `2h`, `7d`) | Jūsų HoneyPot trukmė, jei jis aktyvus, kitaip **1 diena** |

Čia pasirinkta trukmė priklauso tik ScamLens ir nepriklauso nuo Anti-spam ar HoneyPot. Ji taikoma ir vėliau gautoms sankcijoms.

- **Jail** be sukonfigūruotos rolės tampa **Timeout**.
- Jei jūsų serveryje yra [Mute rolė](./sanctions.mdx#mute), timeout, ilgesnis už jūsų [mute ribą](./sanctions.mdx#mute-threshold), vyksta per šią rolę.
- Viešą sankciją skelbianti žinutė seka [Anti-spam](./anti-spam.mdx#public-message) nustatymą „**Vieša sankcijos žinutė**“, kurį galima išjungti su <PremiumTag />.

## <BotIcon name="Custom" />Vaizdų katalogas <span className="badge-premium">Premium</span> {#catalog}

Mūsų tvarkomas pasaulinis katalogas „Crypto Scam“ taikomas visuose serveriuose.

<PremiumCard only compact>

Be šio katalogo, galite blokuoti **savo vaizdus**, nesvarbu, koks jų turinys: netikro Nitro ekrano nuotraukas, jūsų bendruomenę taikančio sukčiavimo vaizdus, jūsų serveryje draudžiamus vaizdus…

**Ribos:** 2 sąrašai serveryje, 10 vaizdų per siuntimą.

</PremiumCard>

### Sąrašo kūrimas {#lists}

<SettingsPath to={['Apsauga', 'Automod', 'Vaizdai', 'Vaizdų katalogas']} />

1. Spustelėkite „**Sukurti sąrašą**“ ir suteikite jam pavadinimą.
2. Pasirinkite sąrašo „**Patikros kanalas**“.
3. Spustelėkite „**Pridėti vaizdų**“ ir išsiųskite iki 10 vaizdų. Rezultate nurodyti pridėti vaizdai, susieti variantai, praleisti dublikatai ir atmesti vaizdai.

Sąrašo vaizdai ištrinami, vos vėl pasirodo jūsų serveryje, o jų autorius gauna [filtro sankciją](#sanction) arba [sąrašo sankciją](#list-sanction), jei ją nustatėte. Sankcijos priežastyje nurodomas sąrašas („Sąrašo „_pavadinimas_“ vaizdas“). Be sankcijos ištrynimas įrašomas į moderavimo žurnalą su kanalu ir sąrašu.

### Sąrašo sankcija {#list-sanction}

Kiekvienas sąrašas turi savo ekraną. Spustelėkite „**Nustatyti**“ šalia sąrašo, tada pasirinkite „**Šio sąrašo sankcija**“ ir, jei reikia, jos trukmę. „**Kaip filtras**“ (numatyta) palieka Vaizdų filtro sankciją.

### Sąrašo ištrynimas {#delete-list}

Sąrašo ekrane „**Ištrinti sąrašą**“ jį ištrina po patvirtinimo. Tai negrįžtama: jo pavyzdiniai vaizdai nebeaptinkami, o jo sankcija išnyksta. Jau skirtos sankcijos lieka. Su Premium sukurtą sąrašą galima ištrinti net pasibaigus prenumeratai.

### Patikros kanalas {#review}

Kai vaizdas panašus į jūsų sąrašo vaizdą, bet tikro atitikmens nėra, jį pažymime sąrašo **patikros kanale** („Reikia patikros: sąrašas …“), su dviem mygtukais:

- „**Patvirtinti, tai draudžiama**“: vaizdas patenka į katalogą, žinutė ištrinama, o jos autorius baudžiamas.
- „**Atmesti, tai saugu**“: šis vaizdas nebeiššauks patikros.

Nuspręsti reikia leidimo `Tvarkyti serverį`. Be patikros kanalo apie neaiškius atitikmenis nebūsite įspėti.

## <BotIcon name="Activity" />Skaidrumas {#reports}

Kiekvienas ScamLens užblokuotas sukčiavimas:

- rodomas jūsų serverio [Skaidrumo apžvalgose](./transparency.md#recaps) („X ScamLens užblokuotų sukčiavimų“);
- įtraukiamas į [HoneyPot](./honeypot.md) pranešto paskyrų skaičiaus skaitiklį;
- stiprina apsaugą **visuose serveriuose**, naudojančiuose RaidProtect.

### Mūsų mėnesio ataskaitos {#recaps}

Kiekvieną mėnesį skelbiame **[Grėsmių orų prognozę](/blog/tags/threats)**, viešą ScamLens veiklos apžvalgą. Sukauptos reikšmės nuo [paleidimo 2026 m. vasario 14 d.](/blog/scamlens-early-activation), visuose RaidProtect saugomuose serveriuose:

| Ataskaita | Ištrinti sukčiavimo vaizdai | Nustatytos nulaužtos paskyros |
|---|---|---|
| [1 mėnesio apžvalga](/blog/scamlens-1-month-recap) *(2026 m. kovas)* | 260 000 | 15 000 |
| [2026 m. balandis](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [2026 m. gegužė](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [2026 m. birželis](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Dažniausiai užduodami klausimai {#faq}

### Kaip blokuoti sukčiavimo vaizdus Discord?

Pridėkite RaidProtect į savo serverį: ScamLens įjungiamas vos jam atvykus. Jis ištrina žinomus sukčiavimo vaizdus ir baudžia juos paskelbusią paskyrą, nieko nenustačius.

### Kodėl mano serverio narys skelbia kazino ar kripto vaizdus?

Jo paskyra dažnai [nulaužta](/learn/token-grabber): kažkas kitas ją naudoja sukčiavimui platinti. ScamLens ištrina šiuos vaizdus ir [baudžia paskyrą](#sanction).

### Ar ScamLens nemokamas?

Taip. Žinomų sukčiavimo vaizdų aptikimas, ištrynimas ir sankcija yra nemokami ir pagal numatytuosius nustatymus aktyvūs. Tik [vaizdų katalogas](#catalog), skirtas jūsų pačių vaizdams blokuoti, skirtas [Premium](/premium) serveriams.

### Kaip užblokuoti konkretų vaizdą savo Discord serveryje?

Su [Premium](/premium) sukurkite [vaizdų sąrašą](#lists) ir pridėkite į jį vaizdą. Jis ištrinamas, vos vėl pasirodo jūsų serveryje, o jo autorius gauna jūsų pasirinktą sankciją.

### Ar reikia nustatyti ScamLens?

Ne. ScamLens įjungiamas pagal numatytuosius nustatymus, vos RaidProtect patenka į jūsų serverį. Esate apsaugoti iš karto, nieko nenustatę.

### Ar ScamLens blokuoja ką nors be vaizdų?

Ne, ScamLens tvarko tik vaizdus. Pagal numatytuosius nustatymus jis blokuoja žinomus sukčiavimo vaizdus. Premium serveriai gali pridėti ir savo vaizdus per vaizdų katalogą. Kitų rūšių šlamštą tvarko [Anti-spam](./anti-spam.mdx) ir [HoneyPot](./honeypot.md).

### Kokia sankcija taikoma sukčiavimo vaizdui?

Pagal numatytuosius nustatymus ScamLens taiko jūsų [HoneyPot](./honeypot.md#sanction) sankciją ir trukmę arba vienos dienos Timeout, jei HoneyPot neįjungtas. Kitą sankciją ir trukmę galite pasirinkti `/settings`, skirtuke Apsauga, modulyje Automod, ekrane Vaizdų filtras.

### Kaip išjungti ScamLens?

Skiltyje `/settings`, skirtuke Apsauga, spustelėkite „**Konfigūruoti**“ šalia Automod, tada šalia Vaizdų, ir naudokite jungiklį ekrano „Vaizdų filtras“ viršuje dešinėje.
