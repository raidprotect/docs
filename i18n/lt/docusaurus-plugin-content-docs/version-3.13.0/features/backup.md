---
title: Atsarginės kopijos
description: "RaidProtect atsarginės kopijos išsaugo jūsų Discord serverio struktūrą (kanalus, roles, leidimus, nustatymus, emoji) ir po atakos ar klaidos atkuria ją keliais paspaudimais."
---

**Atsarginė kopija** išsaugo jūsų serverio struktūrą tam tikru momentu: kategorijas, kanalus, roles, kanalų leidimus, serverio nustatymus, emoji, lipdukus ir garsus. Po atakos, nulaužtos personalo paskyros ar suklydimo ją atkuriate iš Discord: RaidProtect iš naujo sukuria tai, ko trūksta, arba grąžina visą serverį į ankstesnę būseną.

## ⚙️ Atsarginių kopijų atidarymas {#open}

1. Įvykdykite komandą `/backup` arba [komandą `/settings`](../setup.md#settings), tada atidarykite skirtuką „**Įrankiai**“.
2. `/settings` paspauskite „**Konfigūruoti**“ šalia „**Atsarginės kopijos**“.

Meniu išvardija serverio atsargines kopijas, kiekvienai nurodydamas pavadinimą, datą, kanalų ir rolių skaičių, identifikatorių (pavyzdžiui, `b_4J3`) ir autorių. Jei serveris nuo tada pasikeitė, šalia atsarginės kopijos pavadinimo rodoma piktograma. Meniu taip pat rodo, [kas gali atkurti](#access), ir [atkūrimų istoriją](#history).

Atsarginei kopijai sukurti ir pervadinti reikia leidimo „**Administratorius**“. Ištrinti ją gali tik tie, kurie gali ją [atkurti](#access).

## 💾 Atsarginės kopijos kūrimas {#create}

1. `/backup` paspauskite „**Sukurti**“.
2. Suteikite jai pavadinimą arba palikite lauką tuščią, kad ji vadintųsi „Atsarginė kopija“: data visada rodoma šalia.

Atsarginė kopija laikoma tol, kol jos neištrinsite.

**Limitai:** 1 atsarginė kopija be Premium, 5 su [Premium](/lt/premium). Pasiekus limitą, ištrinkite vieną atsarginę kopiją, kad sukurtumėte kitą.

| Išsaugoma atsarginėje kopijoje | Neišsaugoma |
| --- | --- |
| Kategorijos ir kanalai su jų leidimais (overrides) | Žinutės |
| Rolės su leidimais ir tvarka | Nariai ir jų rolės |
| Serverio nustatymai (pavadinimas, pranešimai, sistemos kanalai…) | Serverio nuosavybė |
| Emoji, lipdukai ir garsai | Failai, kurių Discord nebesaugo |

RaidProtect nekopijuoja paveikslėlių: emoji, lipdukas, garsas ar serverio piktograma sugrįžta tol, kol Discord saugo originalų failą. Kitaip tai nurodo atkūrimo rezultatas.

## 🔎 Atsarginės kopijos informacija {#card}

Paspauskite „**Atidaryti**“ šalia atsarginės kopijos, kad pamatytumėte jos datą, autorių ir turinį (kategorijas, kanalus, roles).

Dalis „**Nuo šios kopijos**“ suskaičiuoja, kas serveryje pasikeitė nuo tada: sukurtus, ištrintus ar pakeistus kanalus ir roles, pakeistus serverio nustatymus, pasikeitusią kanalų ar rolių tvarką, pakeistus emoji, lipdukus ir garsus.

Trys mygtukai:

- „**Atkurti**“ atidaro [atkūrimo peržiūrą](#restore) režimu „**Sukurti ir atkurti**“. Narys, kuris negali atkurti, virš atsarginės kopijos mato kodėl, o mygtukas yra pilkas.
- „**Pervadinti**“ pakeičia jos pavadinimą.
- „**Ištrinti**“ ją pašalina, po patvirtinimo. Ištrintos atsarginės kopijos atgauti neįmanoma. Šį mygtuką mato tik tie, kurie gali atkurti.

## ♻️ Atsarginės kopijos atkūrimas {#restore}

Atkūrimas visada prasideda **peržiūra**: RaidProtect palygina serverį su atsargine kopija ir išvardija, ką darys, nieko nekeisdamas.

### Trys režimai {#modes}

Peržiūros meniu „**Režimas**“ pasirinkite režimą:

| Režimas | Ką daro RaidProtect |
| --- | --- |
| **Iš naujo sukurti trūkstamus** | Iš naujo sukuria ištrintas kategorijas, kanalus, roles, emoji, lipdukus ir garsus. Niekas netrinama ir nepervadinama: tai, kas sukurta po atsarginės kopijos, lieka. |
| **Sukurti ir atkurti** | Iš naujo sukuria trūkstamus elementus ir grąžina esamus į atsarginės kopijos būseną: pavadinimus, leidimus, kanalų ir rolių tvarką, serverio nustatymus. Niekas netrinama. |
| **Pakeisti serverį** | Suderina serverį su atsargine kopija: iš naujo sukuria trūkstamus elementus, grąžina ankstesnę pakeistų elementų būseną, ištrina tai, kas sukurta vėliau, ir atkuria kanalų bei rolių tvarką. Grįžta ir serverio piktograma, reklaminė juosta bei paveikslėliai. |

Norėdami pakeisti serverį, perrašykite jo pavadinimą, tada spustelėkite „**Patvirtinti**“ arba „**Palikti serverį kaip yra**“, jei persigalvojote.

:::danger
Pakeitimo atšaukti negalima. Ištrintas kanalas praranda savo žinutes, o ištrinta rolė pašalinama iš jos narių.
:::

### Atkurti tik dalį {#partial}

Peržiūroje meniu „**Elementai**“ apriboja atkūrimą jūsų pasirinktomis rolėmis, kanalais ir kategorijomis. Kanalas pasiima savo kategoriją. Likusi serverio dalis neliečiama.

Emoji, lipdukai, garsai ir serverio paveikslėliai grįžta tik atlikus visą atkūrimą.

### Į ką peržiūra atkreipia dėmesį {#blocked}

Prieš ką nors paleisdama, peržiūra nurodo, ko nebus galima atlikti:

- rolės, esančios virš RaidProtect rolės, negalima iš naujo sukurti, pakeisti ar ištrinti. Pakelkite RaidProtect rolę, tada paspauskite „**Atnaujinti**“;
- rolės, esančios virš Jūsų aukščiausios rolės, Jūs negalite iš naujo sukurti, pakeisti ar ištrinti. Tai gali padaryti serverio savininkas arba aukščiau esantis narys;
- RaidProtect rolės išlaiko dabartinius leidimus ir niekada nėra ištrinamos;
- boto, integracijos ar boostų rolė iš naujo nekuriama: ją sukuria tik Discord;
- bendruomenės serveris visada išlaiko taisyklių ir naujinimų kanalus;
- RaidProtect neduoda leidimo, kurio pats neturi, ir nepanaikina leidimo, kurio neturi;
- jei kanalų leidimuose (overrides) nustatomas „**Tvarkyti leidimus**“, RaidProtect reikia leidimo „**Administratorius**“: Discord tai leidžia daryti tik administratoriui. Suteikite jį RaidProtect rolei skiltyje Serverio nustatymai > Rolės, tada iš naujo paleiskite peržiūrą.

Peržiūra taip pat įspėja, kai iš naujo sukurta ar pakeista rolė gaus pavojingų leidimų, ypač kai juos gauna **visi serverio nariai** (@everyone). Tęskite tik jei žinote, iš kur šie leidimai atsirado.

Ji taip pat nurodo, kai iš naujo sukurtas kanalas bus tuščias, ir kurie RaidProtect nustatymai pasekins iš naujo sukurtus elementus.

### RaidProtect nustatymai pasikeičia kartu {#rewire}

Kai iš naujo sukuriamas RaidProtect naudojamas kanalas ar rolė, į jį rodęs nustatymas pereina prie iš naujo sukurtos versijos: [sankcijų](./sanctions.mdx) jail rolė ar mute rolė, [žurnalų](./logs.md) kanalai, [captcha](./captcha.md) kanalas ir rolės, [anti-spam](./anti-spam.mdx) ir [automod](./automod.md) ignoruojamos rolės bei kanalai ir kita. Rezultatas nurodo, kiek nustatymų pasikeitė kartu.

Jei captcha kanalas buvo dingęs, captcha išsijungė: vėl įjunkite ją `/settings`.

### Atkūrimo metu {#progress}

RaidProtect atlieka maždaug vieną pakeitimą per sekundę, žingsnis po žingsnio: rolės, kategorijos ir kanalai, kanalų leidimai, tvarka, serverio nustatymai, tada emoji, lipdukai ir garsai. Atkūrimas tęsiasi, net jei uždarysite žinutę. Santrauka ateina į žinutę (daugiausia per 14 minučių) ir į [RaidProtect žurnalų](./moderation.mdx#logs) kanalą, su to, kas padaryta, detalėmis: iš naujo sukurtos, grąžintos į ankstesnę būseną ar ištrintos rolės ir kanalai, atkurta tvarka…

- „**Atšaukti atkūrimą**“ jį sustabdo. Tai, kas jau padaryta, lieka.
- Viename serveryje vienu metu galimas tik vienas atkūrimas.
- Atkūrimai eina per bendrą eilę, kurioje Premium serveriai aptarnaujami pirmi.
- Be Premium, vienas atkūrimas kas 10 minučių. Su [Premium](/lt/premium) laukti nereikia.

Jei Discord kelis pakeitimus iš eilės atmeta (pavyzdžiui, RaidProtect panaikintas leidimas), atkūrimas sustoja. Rezultatas išvardija nesėkmes ir jų priežastį: ištaisykite, kas trukdo, tada iš naujo paleiskite peržiūrą, kad rastumėte likusius.

## 🔐 Kas gali atkurti {#access}

Atkūrimas iš naujo sukuria, keičia ar ištrina kanalus ir roles. Pagal numatytuosius nustatymus jį gali paleisti **tik serverio savininkas**.

Savininkas gali atverti jį administratoriams skiltyje „**Kas gali atkurti**“, `/backup`:

| Pasirinkimas | Kas atkuria |
| --- | --- |
| **Tik savininkas** | Niekas, išskyrus savininką. Tai numatytasis nustatymas. |
| **Administratoriai** | Savininkas ir visi serverio administratoriai. |

:::warning
Nulaužta administratoriaus paskyra galėtų pakeisti serverį atsargine kopija. Atverkite atkūrimą tik administratoriams, kuriais pasitikite.
:::

Tie, kurie gali atkurti atsarginę kopiją, yra ir vieninteliai, galintys ją ištrinti.

## 📜 Atkūrimų istorija {#history}

Mygtukas „**Istorija**“ `/backup` rodo 10 paskutinių serverio atkūrimų, nuo naujausio iki seniausio: naudotą atsarginę kopiją ir režimą, atliktų pakeitimų ir nesėkmių skaičių, kas jį paleido ir kada.

Kiekvienas atkūrimas turi identifikatorių (pavyzdžiui, `r_8KQ2ZD`), kuris kartojamas pakeitimų priežastyje Discord audito žurnale.

[Serverio žurnalai](./logs.md) užfiksuoja kiekvieną sukurtą ar ištrintą atsarginę kopiją. Atkūrimai patenka į [RaidProtect žurnalų](./moderation.mdx#logs) kanalą.
