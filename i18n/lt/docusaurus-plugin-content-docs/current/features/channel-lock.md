---
title: "Užrakinti Discord kanalą: komandos /lock ir /unlock"
heading: "Kanalo ar kategorijos užrakinimas"
sidebar_label: Kanalų užrakinimas
description: "Užrakinkite Discord kanalą ar visą kategoriją komanda /lock: niekas negali rašyti pasirinktą laiką arba kol atrakinsite su /unlock."
keywords: ["uždrausti rašyti", "blokuoti kanalą", "uždaryti kanalą", "lock", "unlock", "užrakinti"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : kol kas paslėpta */}

Įsiplieskė ginčas, kyla šlamštas ar skelbimą reikia palikti matomą? Komanda `/lock` užrakina Discord kanalą: nariai vis dar gali jį skaityti, bet nebegali rašyti. Jis atrakinamas su `/unlock` arba pats po jūsų pasirinkto laiko.

<InBrief>

- <BotIcon name="Locking" />**Kam skirta:** neleisti nariams rašyti kanale ar kategorijoje, kol atkuriama ramybė.
- <BotIcon name="Time" />**Pagal numatytuosius nustatymus:** kanalas lieka užrakintas iki `/unlock`, nebent nurodysite trukmę.
- <BotIcon name="SupportsCommand" />**Komandos:** `/lock` ir `/unlock`

</InBrief>

## <BotIcon name="Locking" />Kaip užrakinti kanalą {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect atima iš rolės `@everyone` leidimą siųsti žinutes kanale ir jo gijose.

- **`[#channel]`**: kanalo paminėjimas arba [identifikatorius](../guides/id.mdx). Be kanalo užrakiname tą, kuriame vykdote komandą.
- **`[duration]`**: po šio laiko kanalas [atrakinamas pats](#lock-duration).
- **`[reason]`**: kodėl kanalas užrakintas (*pokalbio valymas*, *svarbus skelbimas*…).
- **`--silent`**: kanale nieko neskelbiama, patvirtinimą gaunate tik jūs.

Komanda priima tekstinius, skelbimų, balso, forumo, medijos, scenos kanalus ir kategorijas, bet ne gijas. Tą patį kanalą galima užrakinti tik kartą per 10 minučių.

:::warning
`/lock` veikia tik `@everyone`. Jei rolė, kurią turi visi, turi aiškų leidimą rašyti šiame kanale, jos nariai vis tiek galės kalbėtis: atimkite iš jos šį leidimą.

Jūsų komandos rolėms, priešingai, šis leidimas naudingas: personalas išlaiko balsą per `/lock`. [Auditas](./audit.md) jo nebežymi kaip nereikalingo.
:::

### Laikinas užrakinimas {#lock-duration}

Pridėkite `[duration]`, pavyzdžiui, `15m`, `1h` ar `2d`, ir RaidProtect **kanalą atrakins automatiškai**. Apie tai galvoti nereikia. Trukmė negali viršyti didžiausios sankcijos trukmės.

### Kategorijos užrakinimas {#lock-category}

Vietoje kanalo nurodykite kategoriją: visi jos matomi kanalai (be gijų) užrakinami iš karto, o `/unlock` kategorijoje atrakina juos kartu.

Kanalas, kuriame jau uždrausta rašyti (taisyklės, skelbimai), paliekamas kaip yra, tiek užrakinant, tiek atrakinant. Kai laikinas kategorijos užrakinimas baigiasi, vienoje žurnalo eilutėje nurodoma kategorija ir atrakintų kanalų skaičius.

## <BotIcon name="Key" />Kaip atrakinti kanalą {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect grąžina `@everyone` žinučių siuntimo leidimus tokius, kokie buvo prieš užrakinimą. Galite nurodyti `[reason]` (*diskusija atnaujinta*, *skelbimas baigtas*…). Su `--silent` kanale nieko neskelbiama.

`/lock` ir `/unlock` galima naudoti ir [per prefiksą](../guides/prefix.md). Kanalo leidimams keisti RaidProtect reikia „**Tvarkyti kanalus**“ ir „**Tvarkyti roles**“.

## <BotIcon name="Settings" />Rodyti spyną kanalo pavadinime {#config}

Įjungus šią parinktį, `/lock` pervadina kanalą į `🔒-kanalo-pavadinimas`, o `/unlock` pašalina spyną. Nariai kanalo būseną mato tiesiai sąraše. Pagal numatytuosius nustatymus ji **išjungta**.

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Įrankiai**“.
3. Spustelėkite „**Įjungti**“ (arba „**Išjungti**“) šalia „**Kanalo užrakinimas**“.

<Settings start="home:utilities" />

Pervadinimui reikalingas leidimas „**Tvarkyti kanalus**“.

## Dažniausiai užduodami klausimai {#faq}

### Kaip užrakinti kanalą Discord?

Įveskite `/lock` kanale, kurį norite uždaryti, arba `/lock #kanalas` iš kito kanalo. Nariai nebegali ten rašyti, kol neįvykdysite `/unlock`. Reikia leidimo „**Tvarkyti žinutes**“.

### Kaip laikinai užrakinti Discord kanalą?

Prie komandos pridėkite trukmę, pavyzdžiui, `/lock #general 1h`. RaidProtect pabaigoje pats atrakins kanalą.

### Ar galima užrakinti kitą kanalą nei tą, kuriame esu?

Taip, nurodykite kanalą pirmu argumentu: `/lock #general 30m Raid in progress`.

### Kaip užrakinti kelis kanalus vienu metu?

Sudėkite juos į kategoriją ir užrakinkite kategoriją su `/lock`: visi jos matomi kanalai užrakinami iš karto. Jei norite nutildyti visą serverį per ataką, verčiau perjunkite [DISCON](./discon.md) į 1 lygį.

### Kodėl kai kurie nariai vis dar gali rašyti užrakintame kanale?

Užrakinimas atima balsą tik rolei `@everyone`. Rolė, turinti aiškų leidimą rašyti šiame kanale, jį išlaiko.

### Kaip pridėti spyną prie užrakintų kanalų pavadinimų?

Per `/settings`, skirtuke Įrankiai, įjunkite „Kanalo užrakinimas“. Parinktis pagal numatytuosius nustatymus išjungta.
