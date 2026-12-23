---
title: Prevencinis slowmode
description: "RaidProtect prevencinis slowmode automatiškai koreguoja jūsų Discord serverio kanalų lėtąjį režimą, kad žinučių srautas išliktų aiškus."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect **prevencinis slowmode**, skirtas tik [Premium](/lt/premium) serveriams, automatiškai koreguoja jūsų kanalų [lėtąjį režimą](./moderation.mdx#slowmode), kad būtų išlaikytas nustatytas **žinučių srautas** per minutę. Kai kanalas įsisiūbuoja (skelbimas, tiesioginė transliacija, naujų narių antplūdis, [reido](/lt/learn/discord-raid) pradžia), lėtąjį režimą padidiname; kai nurimsta, vėl sumažiname. Jūsų moderatoriams nebereikia stebėti pokalbio ir derinti jo rankiniu būdu.

<PremiumCard only />

## ❓ Kaip tai veikia? {#working}

- **Žinučių srautas**: kiekvienam reguliuojamam kanalui pasirenkate, kiek žinučių per minutę jis gali gauti (pagal numatytuosius nustatymus 30). Viršijus šią ribą lėtasis režimas pats padidėja.
- **Ribos**: lėtasis režimas visada lieka tarp **minimalaus slowmode** ir **maksimalaus slowmode**, kuriuos nustatėte kanalui.
- **Nuolatinis koregavimas**: lėtąjį režimą koreguojame pagal tikrąjį srautą, o kanalui įsisiūbavus jis iškart padidėja.
- **Palaipsnis mažinimas**: kanalui nurimus, lėtasis režimas pamažu grįžta link minimumo.
- **Audito žurnalas**: kiekvienas pakeitimas turi priežastį „Automatinis slowmode“.

## 🛠️ Prevencinio slowmode konfigūravimas {#config}

### Reguliuojamo kanalo pridėjimas {#add}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Prevencinis slowmode**“.
4. Paspauskite „**Pridėti**“ šalia laisvos vietos.
5. Pasirinkite kanalą (teksto, skelbimų, balso ar scenos kanalas: balso kanalo lėtasis režimas reguliuoja jo integruotą teksto kanalą).

<Settings start="slowmode" />

**Limitai:** 6 reguliuojami kanalai serveryje.

:::warning Reikalingi leidimai
RaidProtect kiekviename reguliuojamame kanale turi turėti leidimą `Tvarkyti kanalus`.
:::

### Kanalo nustatymas {#channel}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Prevencinis slowmode**“.
4. Paspauskite „**Keisti**“ šalia kanalo.
5. Pasirinkite „**Žinučių srautas**“, „**Minimalus slowmode**“ ir „**Maksimalus slowmode**“.

<Settings start="slowmodeChannel" />

| Nustatymas | Siūlomos reikšmės | Numatytoji |
|---|---|---|
| **Žinučių srautas** | nuo 5 iki 120 žinučių per minutę | 30 žinučių per min. |
| **Minimalus slowmode** | nuo 0 iki 10 sekundžių | 0 sekundžių (be minimumo) |
| **Maksimalus slowmode** | nuo 5 sekundžių iki 10 minučių | 2 minutės |

Jei reikiamos reikšmės sąraše nėra, paspauskite „**Pritaikyti**“ ir įveskite savo reikšmes (pavyzdžiui, `40` žinučių per minutę, minimumą `0s`, maksimumą `2m 30s`). Lėtasis režimas negali viršyti 6 valandų, tai Discord riba.

<SettingsModal name="slowmodeCustom" />

Kanalo ekrane taip pat galite:
- sustabdyti arba vėl paleisti reguliavimą jungikliu viršuje dešinėje. Sustabdžius reguliavimą kanalo lėtasis režimas nustatomas į 0;
- paspausti „**Taikyti visiems reguliuojamiems kanalams**“, kad šie nustatymai būtų nukopijuoti visiems jūsų reguliuojamiems kanalams;
- paspausti „**Ištrinti**“, kad vieta būtų atlaisvinta.

## 🕒 Prevencinis slowmode ir komanda /slowmode {#manual}

Jei moderatorius naudoja [komandą `/slowmode`](./moderation.mdx#slowmode) reguliuojamame kanale, pritaikoma jo rankiniu būdu nurodyta reikšmė, o **automatinis reguliavimas tam kanalui išjungiamas**. Apie tai pranešama žinute. Norėdami vėl paleisti reguliavimą, įjunkite jį kanalo ekrane per `/settings`.

## Dažniausiai užduodami klausimai {#faq}

### Kuo prevencinis slowmode skiriasi nuo antispam?

[Antispam](./anti-spam.mdx) baudžia šlamštą siunčiančius narius. Prevencinis slowmode nieko nebaudžia: jis sulėtina visą kanalą, kai bendras srautas tampa per didelis, kad pokalbis išliktų aiškus.

### Kiek kanalų galima reguliuoti?

Iki 6 kanalų serveryje, kiekvienas su savo žinučių srautu ir ribomis.

### Ar prevencinis slowmode nemokamas?

Ne, jis skirtas tik Premium serveriams.

### Kas nutinka, jei lėtąjį režimą nustatau rankiniu būdu?

Komanda /slowmode pritaiko jūsų reikšmę ir išjungia automatinį to kanalo reguliavimą. Galite jį vėl įjungti per /settings, skirtuke Apsauga, Prevencinis slowmode.
