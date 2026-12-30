---
title: "Discord serverio atsarginė kopija: sukurti ir atkurti"
heading: "Atsarginės kopijos: atkurkite serverį po problemos"
sidebar_label: Atsarginės kopijos
description: "Sukurkite Discord serverio atsarginę kopiją su RaidProtect, atkurkite jį po atakos ir keliais paspaudimais atšaukite nario atliktus pakeitimus."
keywords: ["backup", "atkurti serverį", "atgauti ištrintą kanalą", "ištrinti kanalai", "nuke", "sugriautas serveris", "piktavalis moderatorius", "serverio kopija", "atšaukti pakeitimus"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Reidas, [nulaužta darbuotojo paskyra](/learn/hacked-account) ar nesėkmingas veiksmas? Su RaidProtect atsargine kopija grąžinate Discord serverį į ankstesnę būseną, nieko nekurdami iš naujo rankomis.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Kam skirta:** atgauti kanalus, roles ir jų leidimus po reido ar klaidos.
- <BotIcon name="Time" />**Pagal numatymą:** automatinė atsarginė kopija leidžia grįžti iki 2 dienų. Ji pradeda veikti pirmą kartą paleidus `/backup`.
- <BotIcon name="Settings" />**Kur rasti:** `/backup` arba <SettingsPath to={['Įrankiai', 'Atsarginės kopijos']} />

</InBrief>

| Jūsų situacija | Ką daryti |
| --- | --- |
| Narys [viską sugadino](/learn/discord-nuke) arba kanalas ištrintas per klaidą | [Grįžkite atgal](#undo): atšaukiami tik pasirinkti pakeitimai. |
| Paveiktas visas serveris | [Atkurkite atsarginę kopiją](#restore): serveris grįžta į konkrečios dienos būseną. |
| Ruošiatės dideliam pakeitimui | Prieš pradėdami [sukurkite atsarginę kopiją](#create). |

## <BotIcon name="Info" />Kaip tai veikia? {#working}

RaidProtect saugo du dalykus:

- **Serverio būseną** prieš 2 dienas: tai [automatinė atsarginė kopija](#automatic). Ji pradeda veikti pirmą kartą paleidus `/backup`.
- **Kiekvieną nuo to laiko padarytą pakeitimą** su autoriumi ir data: tai leidžia [grįžti atgal](#undo). Nieko įjungti nereikia.

Galite pridėti savo atsargines kopijas. RaidProtect niekada nieko neatkuria pats: **peržiūra** parodo, kas pasikeis, ir niekas nejuda, kol nepatvirtinate.

<Command name="/backup" />

Viskas vyksta šioje komandoje. Spustelėkite mygtukus ir išbandykite:

<Settings start="backup" />

## <BotIcon name="Backup" />Atsarginės kopijos kūrimas {#create}

1. Komandoje `/backup` paspauskite „**Sukurti**“.
2. Suteikite jai pavadinimą ir išsiųskite.

Ji saugoma, kol jos neištrinate. Galite turėti **1 atsarginę kopiją**, o su <PremiumTag /> **5**.

| Išsaugoma | Neišsaugoma |
| --- | --- |
| Kategorijos, kanalai ir jų leidimai | Žinutės |
| Rolės, jų leidimai ir tvarka | Nariai ir jų rolės |
| Serverio nustatymai | |
| Emoji, lipdukai ir garsai | |

### Atsarginės kopijos informacija {#card}

Paspauskite „**Atidaryti**“, kad pamatytumėte, ką atsarginė kopija turi ir kas serveryje pasikeitė nuo tada. Meniu „**…**“ leidžia ją pervadinti arba ištrinti.

## <BotIcon name="Time" />Automatinė atsarginė kopija {#automatic}

Kiekvienas serveris turi vieną. Ji juda į priekį kasdien, todėl visada turite neseną būseną po ranka, net jei niekada nesukūrėte atsarginės kopijos.

**Dabar vieną kartą atidarykite `/backup`**: būtent tai ją paleidžia.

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

## <BotIcon name="Rollback" />Grįžimas atgal {#undo}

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

Viskas, ką jis nuo to laiko pakeitė, jau pažymėta: lieka tik patikrinti peržiūrą.

### Filtrai {#undo-filters}

Trys filtrai derinami. Konkrečiam laikotarpiui spustelėkite „**Pasirinkti datas…**“ ir įrašykite, pavyzdžiui, `14/12 18:00` ar `2026-12-14 18:00`.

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
Atkurtas kanalas grįžta **be žinučių**. Atkurtas [webhook](/learn/discord-webhook) pakeičia adresą: pakeiskite seną visur, kur jį naudojote.
:::

<details>
<summary>Pažymėto pakeitimo nėra peržiūroje?</summary>

Peržiūroje nurodoma, kiek pakeitimų paliekama nuošalyje ir kodėl:

- serveris jau yra toks kaip anksčiau;
- pakeistas kanalas ar rolė nebeegzistuoja: pažymėkite ir jos ištrynimą, kad ją atgautumėte;
- rolė yra aukščiau už RaidProtect rolę: pakelkite RaidProtect rolę, tada spustelėkite „**Atnaujinti**“;
- trūksta informacijos, kad pakeitimą būtų galima atšaukti.

</details>

<details>
<summary>Pakeitimų sąrašas tuščias?</summary>

RaidProtect skaito pakeitimus iš Discord veiksmų žurnalo: jam reikia leidimo „**Peržiūrėti audito žurnalą**“. Įjungti [žurnalų](./logs.md) nereikia.

</details>

## <BotIcon name="Refresh" />Atsarginės kopijos atkūrimas {#restore}

1. Komandoje `/backup` paspauskite „**Atidaryti**“ šalia atsarginės kopijos, tada „**Atkurti**“.
2. Pasirinkite [režimą](#modes).
3. Perskaitykite peržiūrą, tada patvirtinkite.

<Settings start="backupRestore" />

### Kurį režimą pasirinkti? {#modes}

| Režimas | Sukuria iš naujo, ko trūksta | Atkuria tai, kas pasikeitė | Ištrina tai, kas nauja |
| --- | :---: | :---: | :---: |
| **Sukurti, ko trūksta** | Taip | Ne | Ne |
| **Sukurti ir atkurti** | Taip | Taip | Ne |
| **Pakeisti serverį** | Taip | Taip | Taip |

Abejodami palikite „**Sukurti ir atkurti**“: nieko neištrinama.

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
| Kanalas nustato „**Valdyti leidimus**“ | Suteikite RaidProtect leidimą „**Administratorius**“: to reikalauja Discord. |
| Tai boto ar boostų rolė | Nieko: tik Discord gali ją atkurti. |

RaidProtect niekada netrina savo rolių, taip pat bendruomenės serverio taisyklių ir naujienų kanalo.

</details>

<details>
<summary>Peržiūra kalba apie pavojingus leidimus?</summary>

Rolė gaus jautrių leidimų, kartais net **visi serverio nariai** (`@everyone`). Tęskite tik jei žinote, iš kur jie atsiranda.

</details>

<details>
<summary>Emoji ar vaizdas negrįžo?</summary>

RaidProtect nekopijuoja vaizdų. Jie grįžta tol, kol Discord saugo originalų failą. Priešingu atveju rezultate tai nurodoma.

</details>

## <BotIcon name="Activity" />Vykdymo metu {#progress}

RaidProtect atlieka pakeitimus po vieną. Žinutę galite uždaryti: viskas tęsiasi, o santrauka ateina į [RaidProtect žurnalus](./moderation.mdx#logs). Taip pat galite atšaukti, bet jau atlikta lieka.

<details>
<summary>Kodėl ji nepasileidžia iš karto?</summary>

Vienu metu serveryje vykdoma tik viena operacija, o eilė bendra visiems serveriams. Serveris, kuris per valandą jau atliko daug pakeitimų, taip pat šiek tiek palaukia: ekrane nurodomas pradžios laikas, ir viskas prasideda be Jūsų. [Premium](/premium) serveriai eina pirmi ir veikia greičiau.

</details>

<details>
<summary>Rezultate yra nesėkmių?</summary>

Rezultate nurodyta kiekvienos nesėkmės priežastis. Ištaisykite, kas trukdo, tada vėl paleiskite peržiūrą: ji rodo tik tai, ką dar liko padaryti.

</details>

### Jūsų RaidProtect nustatymai seka {#rewire}

Ištrintas ir vėl sukurtas žurnalų kanalas ar jail rolė? RaidProtect naudoja naują versiją, nieko nereikia nustatyti. Vienintelė išimtis: jei dingo [captcha](./captcha.md) kanalas, iš naujo įjunkite captcha `/settings`.

## <BotIcon name="Key" />Kas gali atkurti? {#access}

Pagal numatytuosius nustatymus **tik serverio savininkas** gali atkurti, grįžti atgal arba ištrinti atsarginę kopiją. Jis gali tai leisti visiems administratoriams skiltyje `/backup` > „**Kas gali atkurti**“.

Administratoriai visada gali sukurti atsarginę kopiją ir matyti pakeitimų sąrašą.

:::warning
Nulaužta administratoriaus paskyra galėtų pakeisti visą serverį. Atkūrimą atverkite tik jei pasitikite kiekvienu administratoriumi.
:::

## <BotIcon name="AuditLogs" />Istorija {#history}

Mygtukas „**Istorija**“ komandoje `/backup` rodo 10 paskutinių atkūrimų ir grįžimų atgal: kas, kada ir koks rezultatas. [Serverio žurnalai](./logs.md) taip pat fiksuoja kiekvieną sukurtą ar ištrintą atsarginę kopiją.

## Dažni klausimai {#faq}

### Kaip atkurti ištrintą Discord kanalą?

Paleiskite `/backup` ir atidarykite „**Automatinė atsarginė kopija**“. Spustelėkite „**Peržiūrėti pakeitimus**“, pažymėkite kanalo ištrynimą, patikrinkite peržiūrą, tada spustelėkite „**Grįžti atgal**“. Kanalas sukuriamas iš naujo su leidimais, bet be žinučių. Galite grįžti iki 2 dienų, su [Premium](/premium) iki 30. Pagal numatymą tai gali padaryti [tik serverio savininkas](#access).

### Ar galima atgauti ištrinto Discord kanalo žinutes?

Ne. Atsarginėje kopijoje yra kanalai, rolės, leidimai ir serverio nustatymai, bet niekada žinutės. Atkurtas kanalas grįžta tuščias.

### Kaip sukurti Discord serverio atsarginę kopiją?

Paleiskite `/backup`, spustelėkite „**Sukurti**“, suteikite kopijai pavadinimą ir išsiųskite. Ji saugoma, kol jos neištrinate. Be to, RaidProtect kasdien atnaujina automatinę atsarginę kopiją, kai tik kartą atidarote `/backup`.

### Ką daryti, jei darbuotojo paskyra nulaužta?

Pirmiausia atimkite nariui leidimus arba jį užblokuokite. Tada `/backup` atidarykite „**Automatinė atsarginė kopija**“ ir filtruokite pakeitimus pagal tą narį: galite [atšaukti viską, ką jis pakeitė](#undo-member), neliesdami likusio serverio.

### Ar serverio atsarginė kopija nemokama?

Taip. Galite turėti 1 savo sukurtą atsarginę kopiją, be automatinės, kuri siekia 2 dienas. Su [Premium](/premium) gaunate 5 atsargines kopijas ir 30 dienų, o Jūsų operacijos eilėje eina pirmos.
