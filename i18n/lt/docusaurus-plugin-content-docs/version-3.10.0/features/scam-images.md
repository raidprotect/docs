---
title: Sukčiavimo vaizdai
description: "ScamLens, RaidProtect apsauga nuo sukčiavimo, automatiškai aptinka ir ištrina sukčiavimo vaizdus jūsų Discord serveryje. Įjungta pagal numatytuosius nustatymus, be jokio nustatymo."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect automatiškai saugo jūsų serverį nuo **sukčiavimo vaizdų** (kriptovaliutų sukčiavimo, netikrų dovanų akcijų, netikrų kazino pasiūlymų). Ši apsauga vadinasi **ScamLens**: ji analizuoja paskelbtus vaizdus, ištrina žinomus sukčiavimo vaizdus ir nubaudžia paskyrą, iš kurios atėjo žinutė (dažnai tai [nulaužta paskyra](/lt/learn/token-grabber)).

<AntiScamMockup />

:::tip Nieko nustatyti nereikia
ScamLens yra **įjungtas pagal numatytuosius nustatymus, vos RaidProtect patenka į jūsų serverį**. Esate apsaugoti iš karto, nieko nenustatę.
:::

## ❓ Kaip tai veikia? {#working}

ScamLens kiekvieną paskelbtą vaizdą palygina su žinomais sukčiavimais, įskaitant vaizdus, pridėtus prie žinutės ją redaguojant: jie analizuojami kaip naujos žinutės vaizdai. Žinučių tekstas nenaudojamas sukčiavimui atpažinti. Jis naudojamas tik redaguotos sukčiavimo žinutės kopijoms rasti: tas pats tekstas, kurį tas pats autorius paskelbė kituose kanaluose, ištrinamas kartu su ja.

Pagal rastą atitikmenį:

- **Tikras atitikmuo**: žinutė **iškart ištrinama**, o jos autorius **nubaudžiamas**. Sankcijos žurnalas nurodo paveiktą kanalą.
- **Neaiškus atitikmuo**: žinutė ištrinama **atsargumo dėlei**, be sankcijos. Taip ištrintos to paties nario žinutės sudaro **incidentą**, aprašytą viename moderavimo žurnale: jis išsiunčiamas praėjus minutei po pirmosios žinutės, nebent narys per tą laiką buvo nubaustas, ir papildomas su kiekviena nauja žinute (paveikti kanalai, vaizdai paslėpti kaip spoileris). Mygtukai „**Bausti**“ ir „**Ignoruoti**“ leidžia Jūsų komandai nuspręsti, reikalingas leidimas `Laikinai apriboti narius`. Jei ScamLens patvirtina sukčiavimą per 15 minučių po paskutinės žinutės, sankcija pritaikoma pati ir užfiksuojama žurnale.
- **Vėliau patvirtintas sukčiavimas**: RaidProtect ištrina žinutę, bet pats nebaudžia. Jūsų moderavimo žurnaluose kortelė rodo numatomą sankciją su mygtukais „**Bausti**“ ir „**Ignoruoti**“. Norint nuspręsti, reikia leidimo `Laikinai apriboti narius`. Praėjus 24 valandoms nuo išsiuntimo kortelė nebesiunčiama.

Sankcijos priežastis yra „Aptiktas sukčiavimas (kriptovaliutų vaizdai)“. [Premium](/lt/premium) serveryje nubaustas narys gauna ir privačią žinutę.

ScamLens tvarko tik **vaizdus**. Kitų rūšių šlamštą tvarko [Anti-spam](./anti-spam.mdx) ir [HoneyPot](./honeypot.md).

## 🔧 ScamLens nustatymas {#config}

ScamLens nustatomas **Automod** modulyje, skirtuke „**Apsauga**“, ekrane „**Vaizdų filtras**“.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Automod**“.
4. Spustelėkite „**Konfigūruoti**“ šalia „**Vaizdai**“.

<Settings start="imageFilter" />

### ScamLens įjungimas ar išjungimas {#toggle}

Ekrane „**Vaizdų filtras**“ viršuje dešinėje spustelėkite „**Išjungti**“ (arba „**Įjungti**“). Kiekvienas pakeitimas įrašomas į jūsų žurnalus.

### Sankcijos ir jos trukmės pasirinkimas {#sanction}

Parinkiklyje „**Taikoma sankcija**“ pasirinkite:
- „**Numatytoji**“: jūsų [HoneyPot](./honeypot.md#sanction) sankcija, jei jis aktyvus, kitu atveju laikinas apribojimas (Timeout);
- arba konkrečią sankciją: Blokavimą, Softban, Jail, Pašalinimą, Mute, Timeout ar Įspėjimą.

Parinkiklyje „**Sankcijos trukmė**“ pasirinkite 5 minutes, 1 valandą, 1 dieną arba „**Pasirinktinę reikšmę**“ (pavyzdžiui, `30m`, `2h`, `7d`). Parinktis „**Numatytoji**“ seka jūsų HoneyPot trukmę, jei jis aktyvus, kitu atveju **1 dieną**. Čia pasirinkta trukmė priklauso tik ScamLens ir nepriklauso nuo Anti-spam bei HoneyPot. Ji taikoma ir vėliau paskirtoms sankcijoms.

:::info
- **Jail** arba **Mute** be sukonfigūruotos rolės tampa **Timeout**.
- Viešoji žinutė, skelbianti sankciją, seka [Anti-spam](./anti-spam.mdx#public-message) nustatymą „**Vieša sankcijos žinutė**“, kurį su Premium galima išjungti.
:::

## 🗂️ Vaizdų katalogas <span className="badge-premium">Premium</span> {#catalog}

Be visuotinio katalogo „Crypto Scam“, kurį tvarkome mes ir kuris taikomas visuose serveriuose, [Premium](/lt/premium) serveriai gali blokuoti **savo vaizdus**, nesvarbu, koks jų turinys: netikro Nitro ekrano nuotraukas, jūsų bendruomenę taikančio sukčiavimo vaizdus, jūsų serveryje draudžiamus vaizdus…

**Ribos:** 2 sąrašai serveriui, 10 vaizdų per vieną įkėlimą.

### Sąrašo kūrimas {#lists}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Automod**“.
4. Spustelėkite „**Konfigūruoti**“ šalia „**Vaizdai**“.
5. Skiltyje „**Vaizdų katalogas**“ spustelėkite „**Sukurti sąrašą**“ ir suteikite jam pavadinimą.
6. Pasirinkite sąrašo „**Patikros kanalą**“.
7. Spustelėkite „**Pridėti vaizdų**“ ir išsiųskite iki 10 vaizdų. Rezultate nurodoma, kurie vaizdai pridėti, kurie variantai prijungti, kurie dublikatai praleisti ir kurie vaizdai atmesti.

Sąrašo vaizdai ištrinami, vos vėl pasirodo jūsų serveryje, o jų autorius gauna aukščiau pasirinktą sankciją arba sąrašo sankciją, jei jam ją nustatėte (žr. toliau). Sankcijos priežastyje nurodomas sąrašas („Vaizdas iš sąrašo „_pavadinimas_““). Be sankcijos ištrynimas įrašomas į jūsų moderavimo žurnalus su kanalu ir sąrašu.

### Sąrašo sankcija {#list-sanction}

Kiekvienas sąrašas turi savo ekraną. Spustelėkite „**Nustatyti**“ šalia sąrašo, tada pasirinkite „**Šio sąrašo sankcija**“ ir, jei reikia, jos trukmę. „**Kaip filtras**“ (numatyta) palieka Vaizdų filtro sankciją.

### Sąrašo ištrynimas {#delete-list}

Sąrašo ekrane „**Ištrinti sąrašą**“ jį pašalina po patvirtinimo: jo etaloniniai vaizdai nebeaptinkami, o jo atskira sankcija išnyksta. Jau paskirtos sankcijos lieka. Tai negrįžtama. Su Premium sukurtą sąrašą galima ištrinti net pasibaigus prenumeratai.

### Patikros kanalas {#review}

Kai vaizdas panašus į jūsų sąrašo vaizdą, bet tikro atitikmens nėra, jį pažymime sąrašo **patikros kanale** („Reikia patikros: sąrašas …“), su dviem mygtukais:
- „**Patvirtinti, tai draudžiama**“: vaizdas patenka į katalogą, žinutė ištrinama, o jos autorius nubaudžiamas;
- „**Atmesti, tai saugu**“: šis vaizdas nebeiššauks patikros.

Sprendimui reikia leidimo `Tvarkyti serverį`. Be patikros kanalo neaiškūs atitikmenys lieka be pranešimo.

## 📊 Skaidrumas {#reports}

Kiekvienas ScamLens užblokuotas sukčiavimas:

- atsiranda jūsų serverio [Skaidrumo santraukose](./transparency.md#recaps) („X sukčiavimų užblokavo ScamLens“);
- įskaičiuojamas į [HoneyPot](./honeypot.md) pažymėtų paskyrų skaitiklį;
- sustiprina **visų serverių**, naudojančių RaidProtect, apsaugą.

### Mūsų mėnesio ataskaitos {#recaps}

Kiekvieną mėnesį skelbiame **[Grėsmių orų prognozę](/blog/tags/threats)**, viešą ScamLens veiklos apžvalgą. Skaičiai sukaupti nuo [paleidimo 2026 m. vasario 14 d.](/blog/scamlens-early-activation) visuose RaidProtect saugomuose serveriuose:

| Ataskaita | Ištrinti sukčiavimo vaizdai | Nustatytos nulaužtos paskyros |
|---|---|---|
| [1 mėnesio apžvalga](/blog/scamlens-1-month-recap) *(2026 m. kovas)* | 260 000 | 15 000 |
| [2026 m. balandis](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [2026 m. gegužė](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [2026 m. birželis](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Dažniausiai užduodami klausimai {#faq}

### Ar ScamLens reikia nustatyti?

Ne. ScamLens įjungiamas pagal numatytuosius nustatymus, vos RaidProtect patenka į jūsų serverį. Esate apsaugoti iš karto, nieko nenustatę.

### Ar ScamLens blokuoja ką nors kita nei vaizdus?

Ne, ScamLens tvarko tik vaizdus. Pagal numatytuosius nustatymus jis blokuoja žinomus sukčiavimo vaizdus. Premium serveriai gali pridėti ir savo vaizdus per vaizdų katalogą. Kitų rūšių šlamštą tvarko [Anti-spam](./anti-spam.mdx) ir [HoneyPot](./honeypot.md).

### Kokia sankcija taikoma sukčiavimo vaizdui?

Pagal numatytuosius nustatymus ScamLens taiko jūsų [HoneyPot](./honeypot.md#sanction) sankciją ir trukmę arba vienos dienos Timeout, jei HoneyPot neįjungtas. Kitą sankciją ir trukmę galite pasirinkti /settings, skirtuke Apsauga, modulyje Automod, ekrane Vaizdų filtras.

### Kaip išjungti ScamLens?

/settings skirtuke Apsauga spustelėkite „Konfigūruoti“ šalia Automod, tada šalia Vaizdai ir naudokite jungiklį ekrano Vaizdų filtras viršuje dešinėje.
