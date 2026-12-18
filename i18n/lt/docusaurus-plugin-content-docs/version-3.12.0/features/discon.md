---
title: DISCON
description: "RaidProtect DISCON vienu paspaudimu nustato Jūsų Discord serverio pavojaus lygį: 5 lygiai, kurie reido metu sugriežtina apsaugas."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**DISCON** yra Jūsų serverio pavojaus lygis, sukurtas pagal DEFCON pavyzdį. [Reido](/lt/learn/discord-raid) metu Jūsų komandai nebereikia atidaryti `/settings`, kad po vieną pakeistų Discord patikrą, įjungtų captcha ir uždarytų PM: vienas paspaudimas DISCON skydelyje, ir mes iškart pritaikome visas pasirinkto lygio apsaugas. Dar vienas paspaudimas, ir atšauname tai, ką buvome įjungę.

## ❓ Kaip tai veikia? {#working}

- **Penki lygiai**: nuo 5 lygio (ramu) iki 1 lygio (katastrofa). Kuo žemesnis lygis, tuo griežtesnė apsauga.
- **Skydelis komandai**: žinutė, paskelbta tik personalui skirtame kanale, su vienu mygtuku kiekvienam lygiui. Lygiui pakeisti pakanka vieno paspaudimo.
- **Poveikis, apskaičiuotas Jūsų serveriui**: ką lygis daro, priklauso nuo Jūsų konfigūracijos (ar captcha sukonfigūruota, ar yra Bendruomenės režimas, koks Auto RaidMode veiksmas). Konfigūracijoje ir skydelyje rodoma lygių skalė tiksliai aprašo, kas nutiks Jūsų serveryje.
- **Tvarkingas grįžimas**: leisdamiesi žemyn išjungiame tik tai, ką pats DISCON įjungė. Captcha, PM užrakinimas ar raid režimas, kuriuos buvote įjungę patys, lieka vietoje.
- **Rankinis keitimas**: lygis niekada nesikeičia pats, sprendžia Jūsų komanda.

## 🚦 Penki lygiai {#levels}

| Lygis | Pavadinimas | Ką taikome |
|---|---|---|
| 🔵 **DISCON 5** | Viskas gerai | Vidutinė Discord patikra, daugiau nieko. Tai numatytasis lygis. |
| 🟢 **DISCON 4** | Budrumas | [Captcha](./captcha.md) įjungta, jei sukonfigūruota (kanalas ir rolė). Be captcha vietoj to pakeliama Discord patikra iki aukštos. |
| 🟡 **DISCON 3** | Aliarmas | Maksimali Discord patikra, captcha įjungta, jei sukonfigūruota, [PM užrakinimas](./dm-lock.mdx). Captcha taikoma **visiems** naujokams. |
| 🔴 **DISCON 2** | Kritinė padėtis | Viskas, kas 3 lygyje, ir **įšaldyta captcha**: niekas neįeina. Be captcha vietoj to įjungiame [raid režimą](./raid-mode.md). |
| ⚪ **DISCON 1** | Katastrofa | Viskas, kas 2 lygyje, ir **užrakinimas**: @everyone nebegali rašyti, reaguoti, kalbėti balso kanaluose ar naudoti komandų. |

### Discord patikra {#verification}

Kiekvienas lygis nustato Jūsų serverio Discord patikros lygį: vidutinė 5 ir 4 lygiuose (4 lygyje aukšta, jei captcha nesukonfigūruota), maksimali nuo 3 iki 1 lygio.

### Captcha įėjimo metu ir įšaldyta captcha {#captcha}

- **4 lygis**: įjungiame captcha, jei ji sukonfigūruota, net jei buvote ją išjungę, neliesdami jos kanalo ir rolės. Tada ji seka Jūsų [aktyvinimo](./captcha.md#trigger) nustatymą: esant režimui **Automatinis**, ji dar niekam netaikoma, išskyrus reido metu.
- **3 lygis**: captcha taikoma visiems naujokams, nepaisant jos aktyvinimo (žr. [pirmenybė prieš aktyviklius](#priority)).
- **2 ir 1 lygiai**: įjungiame captcha ir ją **įšaldome**. Naujokai gauna patikros rolę ir laukia už durų: kol lygis galioja, jie negali išspręsti užduoties. Kai lygis vėl pakeliamas, jie išlaiko captcha įprastai, nereikalaujant prisijungti iš naujo. Leisdamiesi žemyn grąžiname captcha ankstesnę būseną.

### PM užrakinimas {#dm-lock}

Nuo 3 lygio įjungiame [PM užrakinimą](./dm-lock.mdx): sukčiavimai plinta būtent per PM, kai serveris užsidaro. Jam reikia [Bendruomenės režimo](../guides/community.md) ir RaidProtect leidimo „**Tvarkyti serverį**“. Be šių sąlygų lygis vis tiek pritaikomas, o įspėjimas praneša, kad PM blokavimo įjungti nepavyko.

### 1 lygio užrakinimas {#lockdown}

1 lygyje iš rolės **@everyone** atimame bendravimo leidimus: siųsti žinutes (taip pat gijose), pridėti reakcijų, kurti gijas, siųsti balso žinutes, prisegti failus, kalbėti balso kanaluose ir naudoti programėlių komandas. Leisdamiesi žemyn juos atkuriame tokius, kokie buvo.

## 🧩 2 ir 1 lygių reikalavimai {#requirements}

Kad 2 ir 1 lygiai tikrai sulaikytų naujokus prie įėjimo, turi būti įvykdyta viena iš dviejų sąlygų:

- **Sukonfigūruota captcha** (patikros kanalas ir rolė): tai rekomenduojamas sprendimas. Įšaldyta captcha sulaiko visus, o nurimus įleidžia tikrus narius. [Sukonfigūruokite captcha](./captcha.md#config).
- **Arba Auto RaidMode veiksmas „Šalinti atvykstančius“**: be captcha įjungiame raid režimą, o naujokų likimą nulemia jo veiksmas. Su veiksmu „**Blokuoti kvietimus**“ (numatytasis nustatymas) DISCON įjungtas raid režimas nieko nepašalina. Nustatykite jį [Auto RaidMode konfigūracijoje](./raid-mode.md#config).

1 lygio užrakinimui taip pat reikia, kad RaidProtect galėtų keisti rolę @everyone (leidimas „**Tvarkyti roles**“). Jei nepavyksta, įspėjimas apie tai praneša.

## 🔓 Ko 1 lygis neužrakina {#lockdown-leaks}

Užrakinimas liečia tik rolę **@everyone**. Todėl narys išlaiko teisę rašyti, jei ją suteikia kitas šaltinis:

- **Rolė, gauta be moderatoriaus**, kuri pati turi šiuos leidimus: Discord Onboarding klausimų rolės, RaidProtect [automatinės rolės](./onboarding.md#autorole).
- **Kanalo leidimas**, nustatytas vienai iš šių rolių.
- **@everyone leidimas, nustatytas kanale** (pavyzdžiui, „Siųsti žinutes“ leidžiama kanale `#bendras`).

DISCON konfigūracija išvardija šiuos priėjimus oranžiniame langelyje. Norėdami juos neutralizuoti, atimkite šiuos leidimus iš atitinkamų rolių ir palikite juos @everyone serverio lygiu: pakanka serverio leidimo, kanalo leidimas tampa nebereikalingas.

:::tip
Jūsų komandos rolės gali išlaikyti savo kanalų leidimus: būtent tai leidžia joms moderuoti užrakinimo metu.
:::

## ⚖️ Pirmenybė prieš automatinius aktyviklius {#priority}

[Captcha](./captcha.md#trigger) turi aktyvinimo nustatymą (Automatinis, Išmanus, Visada). Nuo **3 lygio** DISCON eina prieš šį nustatymą: captcha taikoma **visiems** naujokams, be atskiro įvertinimo kiekvienu atveju. DISCON yra Jūsų komandos sprendimas, ir automatinis aktyviklis jo neginčija.

Tam captcha turi būti [sukonfigūruota](./captcha.md#config), su kanalu ir role. Jei ji tiesiog išjungta, įjungiame ją įspėjimo laikotarpiui. Jei ji niekada nebuvo sukonfigūruota, DISCON negali jos primesti: sugriežtinama Discord patikra, o 2 ir 1 lygiuose pareigas perima [raid režimas](./raid-mode.md).

## 🛠️ DISCON konfigūracija {#config}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**DISCON**“.
4. Parinkiklyje pasirinkite skydelio kanalą (tekstinį ar balso) arba spustelėkite „**Sukurti skydelio kanalą**“.
5. Pasirinktinai ([Premium](/lt/premium)) pasirinkite būsenos balso kanalą arba spustelėkite „**Sukurti būsenos kanalą**“.

Po konfigūracija rasite dabartinį lygį, penkis lygių mygtukus ir **lygių skalę**, kuri aprašo, ką kiekvienas lygis darys Jūsų serveryje.

<Settings start="discon" />

### Skydelio kanalas {#panel-channel}

Skydelio mygtukai nereikalauja jokių leidimų: **kontrolės vaidmenį atlieka prieiga prie kanalo**. Todėl pasirinkite kanalą, skirtą tik Jūsų komandai.

- Kanalas, matomas visam serveriui, atmetamas: bet kuris narys galėtų jame keisti lygį.
- Tinka ir balso kanalas: skydelis tada paskelbiamas jo integruotame teksto kanale.
- „**Sukurti skydelio kanalą**“ sukuria kanalą `#discon`, nematomą @everyone. Po to atverkite jį savo komandos rolėms.

### Būsenos balso kanalas <span className="badge-premium">Premium</span> {#voice}

Balso kanalas, kurio pavadinime rodomas dabartinis lygis, matomas iš pirmo žvilgsnio kanalų sąraše: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Niekas negali prie jo prisijungti. „**Sukurti būsenos kanalą**“ sukuria jį šalia skydelio kanalo, su tais pačiais leidimais.

:::info
Discord riboja kanalo pervadinimą iki maždaug 2 kartų per 10 minučių. Jei lygį keičiate greičiau, balso kanalo pavadinimas gali vėluoti: svarbiausias lieka skydelis.
:::

## 📟 DISCON skydelis {#panel}

Skydelis yra žinutė, paskelbta pasirinktame kanale. Jame rodomas dabartinis lygis, penkių lygių legenda su jų poveikiu Jūsų serveryje ir penki lygių mygtukai. Jo spalva atitinka dabartinį lygį.

Norėdami pakeisti lygį, tiesiog spustelėkite atitinkamą mygtuką. Jei lygį pavyksta pritaikyti tik iš dalies (captcha nesukonfigūruota, nėra Bendruomenės režimo, trūksta leidimo), laikinas įspėjimas apie tai praneša.

DISCON skydelis taip pat yra [`/display staff` skirta vieta](./display.mdx#staff): galite pridėti blokų iš `/display staff`, bet jo kanalas nustatomas tik per DISCON konfigūraciją.

## 📑 DISCON žurnalai {#logs}

Kiekvienas lygio pakeitimas įrašomas į Jūsų [serverio žurnalus](./moderation.mdx#logs), nurodant narį, kuris jį atliko:

- „**Pavojaus lygis** pakeltas nuo 5 iki 3, atliko @Moderatorius.“
- „**Pavojaus lygis** nuleistas nuo 3 iki 5, atliko @Moderatorius.“

## Dažniausiai užduodami klausimai {#faq}

### Kas gali keisti DISCON lygį?

Bet kas, kas mato skydelio kanalą. Mygtukai netikrina jokių leidimų: filtru tarnauja komandai skirtas kanalas. Administratoriai lygį gali keisti ir per `/settings`.

### Ar DISCON lygis reido metu keičiasi automatiškai?

Ne. DISCON visada valdo Jūsų komanda. [Auto RaidMode](./raid-mode.md) lieka automatine apsauga nuo atvykimų bangų.

### Kas nutinka nusileidus į 5 lygį?

Grąžiname vidutinę patikrą ir išjungiame tai, ką DISCON buvo įjungęs: captcha, captcha režimą, PM užrakinimą, raid režimą ir užrakinimą. Tai, ką įjungėte patys prieš kildami, lieka vietoje.

### Ar 2 lygis veikia be captcha?

Taip, bet tada jis įjungia raid režimą, kuris naujokus šalina tik tada, kai Auto RaidMode veiksmas yra „Šalinti atvykstančius“. Kad 2 lygis sulaikytų visus, sukonfigūruokite captcha.

### Kodėl kai kurie nariai 1 lygyje vis dar gali rašyti?

Užrakinimas atima teisę rašyti tik rolei @everyone. Atvykimo rolė ar kanalo leidimas, suteikiantis teisę rašyti, ją vis tiek grąžina. DISCON konfigūracija išvardija šiuos priėjimus, kad galėtumėte juos atimti.

### Ar būsenos balso kanalas privalomas?

Ne, jis nebūtinas ir skirtas tik Premium. Lygiui valdyti ir rodyti pakanka skydelio.
