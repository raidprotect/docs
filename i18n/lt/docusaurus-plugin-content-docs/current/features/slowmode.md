---
title: "Automatinis Discord slowmode: kanalo lėtinimas"
heading: "Prevencinis slowmode: sulėtinkite įsisiautėjusį kanalą"
sidebar_label: Prevencinis slowmode
description: "Prevencinis slowmode pats reguliuoja Discord kanalų lėtąjį režimą: padidina, kai žinutės plūsta per greitai, ir sumažina, kai kanalas aprimsta."
keywords: ["lėtas režimas", "slowmode", "sulėtinti pokalbį", "per daug žinučių", "per greitas kanalas"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Skelbimas, tiesioginė transliacija, naujų narių antplūdis ar [reido](/learn/discord-raid) pradžia, ir kanalas slenka per greitai, kad būtų galima skaityti. RaidProtect **prevencinis slowmode** tada automatiškai pritaiko jūsų Discord kanalų [lėtąjį režimą](./moderation.mdx#slowmode): padidina, kai kanalas įkaista, ir sumažina, kai aprimsta. Moderatoriams nebereikia jo derinti rankiniu būdu.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Kam skirtas:** išlaikyti kanalą įskaitomą, kai plūsta daug žinučių, nieko nebaudžiant.
- <BotIcon name="Filter" />**Numatytieji nustatymai:** 30 žinučių per minutę, lėtasis režimas nuo 0 sekundžių iki 2 minučių.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Apsauga', 'Prevencinis slowmode']} />

</InBrief>

## <BotIcon name="Time" />Kaip veikia prevencinis slowmode? {#working}

Fiksuotas lėtasis režimas trukdo visiems, kai kanalas ramus, ir gali nepakakti, kai jis įkaista. Todėl RaidProtect jį pritaiko pagal tikrą išsiųstų žinučių skaičių.

1. **Jūs nustatote srautą.** Kiekvienam reguliuojamam kanalui pasirenkate, kiek žinučių per minutę jis gali gauti (numatyta 30).
2. **Lėtasis režimas didėja.** Kai tik kanalas viršija šį srautą, iškart padidiname laiką tarp dviejų to paties nario žinučių.
3. **Jis mažėja.** Kai kanalas aprimsta, lėtasis režimas pamažu grįžta prie minimumo.

Lėtasis režimas visada lieka tarp kanalui nustatyto **minimalaus slowmode** ir **maksimalaus slowmode**. Discord audito žurnale kiekvienas pakeitimas turi priežastį „Automatinis slowmode“.

## <BotIcon name="Settings" />Prevencinio slowmode nustatymas {#config}

### Reguliuojamo kanalo pridėjimas {#add}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Prevencinis slowmode**“.
4. Paspauskite „**Pridėti**“ šalia laisvos vietos.
5. Pasirinkite kanalą: tekstinį, skelbimų, balso ar scenos.

<Settings start="slowmode" />

Viename serveryje galite reguliuoti **6 kanalus**. Balso kanale lėtasis režimas taikomas jo integruotam tekstiniam kanalui.

:::warning Reikalingas leidimas
RaidProtect kiekviename reguliuojamame kanale turi turėti leidimą `Tvarkyti kanalus`.
:::

### Kanalo nustatymas {#channel}

<SettingsPath to={['Apsauga', 'Prevencinis slowmode']} />

Paspauskite „**Keisti**“ šalia kanalo, tada pasirinkite „**Žinučių srautas**“, „**Minimalus slowmode**“ ir „**Maksimalus slowmode**“.

<Settings start="slowmodeChannel" />

| Nustatymas | Siūlomos reikšmės | Numatytoji |
|---|---|---|
| **Žinučių srautas** | nuo 5 iki 120 žinučių per minutę | 30 žinučių per minutę |
| **Minimalus slowmode** | nuo 0 iki 10 sekundžių | 0 sekundžių (be minimumo) |
| **Maksimalus slowmode** | nuo 5 sekundžių iki 10 minučių | 2 minutės |

Jei reikiamos reikšmės sąraše nėra, paspauskite „**Pritaikyti**“ ir įveskite savo reikšmes (pavyzdžiui, `40` žinučių per minutę, minimumą `0s`, maksimumą `2m 30s`). Lėtasis režimas negali viršyti 6 valandų, tai Discord riba.

<SettingsModal name="slowmodeCustom" />

Kanalo ekrane taip pat galite:

- **sustabdyti ar vėl paleisti reguliavimą** jungikliu viršuje dešinėje. Jį išjungus kanalo lėtasis režimas nustatomas į 0;
- **nukopijuoti šiuos nustatymus** į visus reguliuojamus kanalus per „**Taikyti visiems reguliuojamiems kanalams**“;
- **atlaisvinti vietą** per „**Ištrinti**“.

## <BotIcon name="ChannelText" />Lėtasis režimas rankiniu būdu su /slowmode {#manual}

Jei moderatorius naudoja [komandą `/slowmode`](./moderation.mdx#slowmode) reguliuojamame kanale, pritaikoma jo reikšmė ir tam kanalui **automatinis reguliavimas išjungiamas**. Apie tai pateikiamas pranešimas. Norėdami jį vėl paleisti, įjunkite jį kanalo ekrane per `/settings`.

## Dažniausiai užduodami klausimai {#faq}

### Kaip nustatyti automatinį slowmode Discord?

Su [Premium](/premium) serveriu atidarykite `/settings`, skirtuką „**Apsauga**“, tada „**Prevencinis slowmode**“ ir [pridėkite kanalą](#add). Toliau RaidProtect pritaiko lėtąjį režimą pagal žinučių per minutę skaičių.

### Ar prevencinis slowmode nemokamas?

Ne, jis skirtas tik [Premium](/premium) serveriams. [Komanda `/slowmode`](./moderation.mdx#slowmode), kuri rankiniu būdu nustato kanalo lėtąjį režimą, šio apribojimo neturi.

### Kokia didžiausia slowmode trukmė Discord?

6 valandos tarp dviejų žinučių: tai Discord riba. Naudodami prevencinį slowmode, kiekvienam kanalui pasirenkate maksimumą, numatyta 2 minutės.

### Kuo skiriasi prevencinis slowmode ir antispam?

[Antispam](./anti-spam.mdx) baudžia šlamštą siunčiančius narius. Prevencinis slowmode nieko nebaudžia: jis sulėtina visą kanalą, kai bendras srautas tampa per didelis, kad pokalbis išliktų aiškus.

### Kiek kanalų galima reguliuoti?

Iki 6 kanalų viename serveryje, kiekvienas su savo žinučių srautu, minimumu ir maksimumu.

### Kas nutinka, jei lėtąjį režimą nustatau rankiniu būdu?

Komanda `/slowmode` pritaiko jūsų reikšmę ir išjungia automatinį to kanalo reguliavimą. Galite jį vėl įjungti `/settings`, skirtuke „**Apsauga**“, „**Prevencinis slowmode**“.
