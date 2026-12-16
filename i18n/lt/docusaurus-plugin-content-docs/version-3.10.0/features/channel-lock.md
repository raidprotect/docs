---
title: Kanalų užrakinimas
description: "RaidProtect komanda /lock akimirksniu užrakina kanalą, kad nebūtų galima siųsti žinučių, laikinai arba iki atrakinimo."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : kol kas paslėpta */}

Kartais reikia laikinai užrakinti kanalą, kad naudotojai negalėtų jame siųsti žinučių. Su užrakinimo komanda tai vaikų žaidimas!

## 🔒 Kanalo užrakinimas {#lock}

Naudokite komandą: ```/lock [#channel] [duration] [reason] [--silent]```

Ši komanda atima iš rolės **@everyone** leidimus siųsti žinutes ir siųsti žinutes gijose nurodytame kanale, todėl visi naudotojai nebegali jame rašyti.

- Pakeiskite `[#channel]` užrakinamo kanalo paminėjimu arba [ID](../guides/id.mdx). Be kanalo užrakiname tą, kuriame vykdote komandą. Priimami teksto, skelbimų, balso, forumo, medijos, scenos kanalai ir kategorijos; gijos nepriimamos.
- Pakeiskite `[reason]`, kad nurodytumėte, kodėl kanalas užrakinamas (pvz.: *pokalbio valymas*, *svarbus skelbimas* ir pan.).
- Pridėkite `--silent`, kad kanale nieko neskelbtumėte: patvirtinimą gaunate tik jūs.

:::info
Tą patį kanalą galima užrakinti tik kartą per 10 minučių.
:::

### Kategorijos užrakinimas {#lock-category}

Užrakinus kategoriją, vienu metu užrakinami ir visi jos matomi kanalai (išskyrus gijas), o `/unlock` kategorijai juos atrakina kartu. Kanalas, kuriame jau uždrausta rašyti (taisyklės, skelbimai), paliekamas kaip yra, tiek užrakinant, tiek atrakinant. Kai laikinas kategorijos užrakinimas baigiasi, vienoje žurnalo eilutėje nurodoma kategorija ir atrakintų kanalų skaičius.

### Laikinas užrakinimas {#lock-duration}

Parametras `[duration]` leidžia **automatiškai atrakinti kanalą** po nurodyto laiko (pvz., `15m`, `1h`, `2d`). Naudinga greitai nuraminti situaciją, nereikia prisiminti rankiniu būdu atrakinti kanalo. Trukmė ribojama didžiausia sankcijos trukme.

## 🔓 Kanalo atrakinimas {#unlock}

Naudokite komandą: ```/unlock [#channel] [reason] [--silent]```

Ši komanda atkuria rolei **@everyone** žinučių siuntimo leidimus tokius, kokie jie buvo prieš užrakinimą, ir vėl leidžia naudotojams ten rašyti. Pakeiskite `[reason]`, kad nurodytumėte, kodėl kanalas atrakinamas (pvz.: *diskusija atnaujinta*, *skelbimas baigėsi* ir pan.). Su `--silent` kanale nieko neskelbiama.

:::warning
Kad užrakinimas veiktų tinkamai, jokia visiems atvira rolė neturi turėti aiškaus leidimo rašyti šiame kanale. Priešingu atveju nariai su tomis rolėmis vis tiek galės kalbėti. Jūsų komandos rolėms suteikti leidimai, priešingai, naudingi: jie palieka komandai balsą per `/lock`, o [auditas](./audit.md) jų nebežymi kaip perteklinių.
:::
:::info
Komandos `lock` ir `unlock` [naudojamos ir su prefiksu](../guides/prefix.md). Joms reikalingas leidimas „**Tvarkyti žinutes**“. RaidProtect, norėdamas keisti kanalo leidimus, reikia leidimų „**Tvarkyti kanalus**“ ir „**Tvarkyti roles**“.
:::

## ✏️ Spynos nustatymas {#config}

Galite pasirinkti, ar užrakinti kanalai pervadinami su spyna: tada `/lock` pervadina kanalą į `🔒-kanalo-pavadinimas`, o `/unlock` pašalina priešdėlį. Taip kanalo būseną matote tiesiai kanalų sąraše. Ši parinktis **pagal numatytuosius nustatymus išjungta**.

Norėdami įjungti arba išjungti spyną:
1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Įrankiai**“.
3. Paspauskite „**Įjungti**“ (arba „**Išjungti**“) šalia „**Kanalo užrakinimas**“. Mygtukas veikia kaip jungiklis, pakanka vieno paspaudimo.

<Settings start="home:utilities" />

:::info
Pervadinimui reikalingas leidimas „**Tvarkyti kanalus**“.
:::

## Dažniausiai užduodami klausimai {#faq}

### Ar galima užrakinti kitą kanalą nei tas, kuriame esate?

Taip, nurodykite kanalą pirmu argumentu: `/lock #general 30m Raid in progress`.

### Kodėl kai kurie nariai vis dar gali rašyti užrakintame kanale?

Užrakinimas atima balsą tik rolei @everyone. Rolė, turinti aiškų leidimą rašyti šiame kanale, jį išlaiko.

### Kaip prie užrakintų kanalų pavadinimų pridėti spyną?

Per `/settings`, skirtuke Įrankiai, įjunkite „Kanalo užrakinimas“. Parinktis pagal numatytuosius nustatymus išjungta.
