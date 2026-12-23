---
title: Atsarginės kopijos
description: "Sukurkite savo Discord serverio atsarginę kopiją su RaidProtect (kanalai, rolės, leidimai, nustatymai, emoji), atkurkite jį po atakos ir keliais paspaudimais atšaukite nario atliktus pakeitimus."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Ataka, nulaužta personalo paskyra ar suklydimas? Su `/backup` grąžinate serverį į ankstesnę būseną, nieko nereikia daryti iš naujo ranka.

| Jūsų situacija | Ką daryti |
| --- | --- |
| Narys viską sugriovė arba kanalas buvo ištrintas per klaidą | [Grįžkite atgal](#undo): atšaukiami tik jūsų pasirinkti pakeitimai. |
| Paveiktas visas serveris | [Atkurkite atsarginę kopiją](#restore): serveris grįžta į konkrečios dienos būseną. |
| Ruošiatės dideliam pakeitimui | Prieš pradėdami [sukurkite atsarginę kopiją](#create). |

## ❓ Kaip tai veikia? {#working}

RaidProtect jums išsaugo du dalykus:

- **Serverio būseną prieš 2 dienas**: tai [automatinė atsarginė kopija](#automatic). Ji pradedama nuo pirmosios jūsų `/backup` komandos.
- **Kiekvieną nuo tada atliktą pakeitimą**, su jo autoriumi ir data: būtent dėl to galite [grįžti atgal](#undo). Nieko nereikia įjungti.

Prie jų galite pridėti savo atsargines kopijas. RaidProtect niekada nieko neatkuria pats: **peržiūra** parodo, kas pasikeis, ir niekas nejuda, kol nepatvirtinate.

Viskas vyksta per `/backup` arba `/settings` > Įrankiai > Atsarginės kopijos. Paspauskite mygtukus, kad išbandytumėte:

<Settings start="backup" />

## 💾 Atsarginės kopijos kūrimas {#create}

1. Komandoje `/backup` paspauskite „**Sukurti**“.
2. Suteikite jai pavadinimą ir išsiųskite.

Ji saugoma tol, kol ją ištrinsite. Galite turėti **1 atsarginę kopiją**, o su <PremiumTag /> **5**.

| Išsaugoma | Neišsaugoma |
| --- | --- |
| Kategorijos, kanalai ir jų leidimai | Žinutės |
| Rolės, jų leidimai ir tvarka | Nariai ir jų rolės |
| Serverio nustatymai | |
| Emoji, lipdukai ir garsai | |

### Atsarginės kopijos informacija {#card}

Paspauskite „**Atidaryti**“, kad pamatytumėte, ką atsarginė kopija turi ir kas serveryje pasikeitė nuo tada. Meniu „**…**“ leidžia ją pervadinti arba ištrinti.

## 🕒 Automatinė atsarginė kopija {#automatic}

Kiekvienas serveris turi vieną. Ji juda į priekį kasdien, todėl visada turite neseną būseną po ranka, net jei niekada nesukūrėte atsarginės kopijos.

**Atidarykite `/backup` vieną kartą jau dabar**: taip ji paleidžiama.

| | Be Premium | <PremiumTag /> |
| --- | --- | --- |
| Galite grįžti iki | 2 dienų | 30 dienų |

- Ji neįskaičiuojama į jūsų atsarginių kopijų limitą.
- Jei RaidProtect per ataką išmetamas iš serverio, ją rasite jį vėl pakvietę. Tai veikia tik tada, jei `/backup` jau buvo kartą atidaryta.
- Net pirmą kartą atidaryta po atakos, ji rodo serverį prieš paskutinių 2 dienų pakeitimus (su Premium 30 dienų).

<details>
<summary>Kodėl meniu rodo „Ruošiama“?</summary>

RaidProtect nuskaito jūsų serverį iškart po to, kai `/backup` atidaroma pirmą kartą. Palaukite kelias akimirkas ir vėl atidarykite meniu.

</details>

## ⏪ Grįžimas atgal {#undo}

Grįžimas atgal atšaukia **tik jūsų pasirinktus pakeitimus**. Likusi serverio dalis nejuda.

1. Komandoje `/backup` atidarykite „**Automatinė atsarginė kopija**“.
2. Jei reikia, filtruokite pagal narį, laikotarpį ar tipą, tada paspauskite „**Peržiūrėti pakeitimus**“.
3. Pažymėkite pakeitimus, kuriuos reikia atšaukti. Jei naudojote filtrą, jie jau pažymėti.
4. Paspauskite „**Peržiūrėti**“, kad pamatytumėte, kas pasikeis.
5. Paspauskite „**Grįžti atgal**“.

<Settings start="backupAuto" />

### Po nulaužtos paskyros {#undo-member}

1. **Atimkite nario leidimus arba jį užblokuokite.** Kitaip jis gali pradėti iš naujo, kol RaidProtect taiso.
2. Meniu „**Filtruoti pagal narį**“ pasirinkite jo paskyrą.
3. Meniu „**Filtruoti pagal laikotarpį**“ nurodykite, kada viskas prasidėjo.

Viskas, ką jis nuo tada pakeitė, jau pažymėta: lieka tik patikrinti peržiūrą.

### Filtrai {#undo-filters}

Trys filtrai derinami. Tiksliam laikotarpiui paspauskite „**Pasirinkti datas…**“ ir tiesiog įrašykite `14/12 18:00` arba `2026-12-14 18:00`.

Vienas grįžimas atgal atšaukia **daugiausia 500 pakeitimų**. Jei jų daugiau, paleiskite antrą arba [atkurkite atsarginę kopiją](#restore).

### Ką galima atšaukti {#undo-kinds}

| Atšaukiama | Neatšaukiama |
| --- | --- |
| Sukurti, ištrinti ar pakeisti kanalai, kategorijos ir rolės | Ištrintos žinutės |
| Serverio nustatymai | Išmesti ar užblokuoti nariai |
| Emoji, lipdukai, garsai, webhook ir renginiai | Pašalinti botai ir integracijos |
| Nariui suteiktos ar atimtos rolės, slapyvardžiai | Ištrinti kvietimai, gijos ir AutoMod taisyklės |
| Pridėti botai, kvietimai, gijos ir AutoMod taisyklės | |

:::warning
Iš naujo sukurtas kanalas grįžta **be savo žinučių**. Iš naujo sukurto webhook adresas pasikeičia: pakeiskite seną visur, kur jį naudojote.
:::

<details>
<summary>Pažymėto pakeitimo nėra peržiūroje?</summary>

Peržiūra nurodo, kiek pakeitimų paliekama nuošalyje ir kodėl:

- serveris jau yra toks, koks buvo;
- pakeisto kanalo ar rolės jau nėra: pažymėkite ir jo ištrynimą, kad jį atgautumėte;
- rolė yra aukščiau už RaidProtect rolę: pakelkite RaidProtect rolę, tada paspauskite „**Atnaujinti**“;
- trūksta informacijos, kad pakeitimą būtų galima atšaukti.

</details>

<details>
<summary>Pakeitimų sąrašas tuščias?</summary>

RaidProtect skaito pakeitimus iš Discord audito žurnalo: jam reikia leidimo „**Peržiūrėti audito žurnalą**“. [Žurnalų](./logs.md) įjungti nereikia.

</details>

## ♻️ Atsarginės kopijos atkūrimas {#restore}

1. Komandoje `/backup` paspauskite „**Atidaryti**“ šalia atsarginės kopijos, tada „**Atkurti**“.
2. Pasirinkite [režimą](#modes).
3. Perskaitykite peržiūrą, tada patvirtinkite.

<Settings start="backupRestore" />

### Kurį režimą rinktis? {#modes}

| Režimas | Sukuria iš naujo, ko trūksta | Atkuria tai, kas pasikeitė | Ištrina tai, kas nauja |
| --- | :---: | :---: | :---: |
| **Sukurti, ko trūksta** | ✅ | ❌ | ❌ |
| **Sukurti ir atkurti** | ✅ | ✅ | ❌ |
| **Pakeisti serverį** | ✅ | ✅ | ✅ |

Jei abejojate, rinkitės „**Sukurti ir atkurti**“: nieko neištrinama.

:::danger
„**Pakeisti serverį**“ atšaukti negalima. Ištrintas kanalas praranda žinutes, o ištrinta rolė atimama iš narių. Todėl RaidProtect prieš pradėdamas paprašo iš naujo įrašyti serverio pavadinimą.
:::

### Atkurti tik dalį {#partial}

Peržiūroje meniu „**Elementai**“ leidžia pasirinkti tik tam tikras roles, kanalus ar kategorijas. Serverio emoji, lipdukai, garsai ir vaizdai grįžta tik atlikus pilną atkūrimą.

<details>
<summary>Peržiūra sako, kad elemento atkurti negalima?</summary>

| Kas trukdo | Ką daryti |
| --- | --- |
| Rolė yra aukščiau už RaidProtect rolę | Pakelkite RaidProtect rolę, tada paspauskite „**Atnaujinti**“. |
| Rolė yra aukščiau už jūsų rolę | Paprašykite savininko arba aukščiau esančio nario. |
| RaidProtect neturi leidimo, kurį reikia grąžinti | Suteikite jį RaidProtect rolei. |
| Kanalas nustato „**Tvarkyti leidimus**“ | Suteikite RaidProtect leidimą „**Administratorius**“: to reikalauja Discord. |
| Boto arba boost rolė | Nieko: sukurti iš naujo gali tik Discord. |

RaidProtect niekada netrina savo rolių, taip pat bendruomenės serverio taisyklių ir naujienų kanalo.

</details>

<details>
<summary>Peržiūra kalba apie pavojingus leidimus?</summary>

Rolė gaus jautrių leidimų, kartais net **visi serverio nariai** (@everyone). Tęskite tik jei žinote, iš kur jie atsiranda.

</details>

<details>
<summary>Emoji ar vaizdas negrįžo?</summary>

RaidProtect nekopijuoja vaizdų. Jie grįžta tol, kol Discord saugo originalų failą. Priešingu atveju rezultate tai nurodoma.

</details>

## ⏳ Operacijos metu {#progress}

RaidProtect pakeitimus atlieka po vieną. Žinutę galite uždaryti: viskas tęsiasi, o santrauka ateina į [RaidProtect žurnalus](./moderation.mdx#logs). Operaciją galite ir atšaukti, bet kas jau atlikta, lieka.

<details>
<summary>Kodėl ji nepasileidžia iš karto?</summary>

Viename serveryje vienu metu vyksta tik viena operacija, o eilė bendra visiems serveriams. Serveris, kuris per valandą jau atliko daug pakeitimų, taip pat šiek tiek palaukia: ekrane nurodomas pradžios laikas, o viskas prasideda be jūsų. [Premium](/lt/premium) serveriai aptarnaujami pirmi ir veikia greičiau.

</details>

<details>
<summary>Rezultate yra nesėkmių?</summary>

Rezultatas nurodo kiekvienos nesėkmės priežastį. Ištaisykite tai, kas trukdo, tada iš naujo paleiskite peržiūrą: ji rodo tik tai, kas dar liko padaryti.

</details>

### Jūsų RaidProtect nustatymai seka {#rewire}

Ištrintas, o paskui iš naujo sukurtas žurnalų kanalas ar jail rolė? RaidProtect naudoja naująją, nieko nereikia nustatyti. Vienintelė išimtis: jei [captcha](./captcha.md) kanalas buvo dingęs, iš naujo įjunkite captcha skiltyje `/settings`.

## 🔐 Kas gali atkurti? {#access}

Pagal numatytuosius nustatymus **tik serverio savininkas** gali atkurti, grįžti atgal arba ištrinti atsarginę kopiją. Jis gali tai leisti visiems administratoriams skiltyje `/backup` > „**Kas gali atkurti**“.

Administratoriai visada gali sukurti atsarginę kopiją ir matyti pakeitimų sąrašą.

:::warning
Nulaužta administratoriaus paskyra galėtų pakeisti visą serverį. Atkūrimą atverkite tik jei pasitikite kiekvienu administratoriumi.
:::

## 📜 Istorija {#history}

Mygtukas „**Istorija**“ komandoje `/backup` rodo paskutinius 10 atkūrimų ir grįžimų atgal: kas, kada ir koks rezultatas. [Serverio žurnalai](./logs.md) taip pat fiksuoja kiekvieną sukurtą ar ištrintą atsarginę kopiją.
