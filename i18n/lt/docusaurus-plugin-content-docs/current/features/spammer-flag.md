---
title: "Discord šlamšto paskyros: blokuokite jas atvykus"
heading: "Discord pažymėtų paskyrų blokavimas"
sidebar_label: Discord pažymėtos paskyros
description: "Karantinuokite, pašalinkite ar užblokuokite paskyras, kurias Discord pažymi kaip šlamšto siuntėjas, vos joms prisijungus prie Jūsų Discord serverio."
keywords: ["įtartina paskyra", "spameris", "spamerio ženklelis", "pažymėta paskyra"]
---

Discord pažymi kai kurias paskyras kaip šlamšto siuntėjas, bet leidžia joms jungtis prie serverių. Su funkcija **Discord pažymėtos paskyros** RaidProtect taiko šioms paskyroms sankciją: joms atvykus ir kai tik jau esantis narys pažymimas.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Kam skirta:** pašalinti Discord jau žinomas šlamšto paskyras, kol jos netrukdo Jūsų nariams.
- <BotIcon name="Sanctions" />**Pagal numatymą:** įjungus funkciją, pažymėta paskyra patenka į karantiną.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Atvykimai', 'Discord pažymėtos paskyros']} />

</InBrief>

## <BotIcon name="Warning" />Kaip RaidProtect pastebi pažymėtas paskyras? {#working}

Žymą šioms paskyroms uždeda pats Discord. RaidProtect skaito žymas, kurias Discord padaro matomas, be papildomų užklausų. Jų yra dvi, ir kiekvienai pasirenkate sankciją:

| Žyma | Kas tai | Trukmė |
|---|---|---|
| „**Paskyra pažymėta kaip šlamšto siuntėja**“ | Discord paslepia paskyros žinutes už perspėjimo. | Žyma lieka, kol Discord ją pašalina. |
| „**Neįprastas PM aktyvumas**“ | Paskyra masiškai siunčia privačias žinutes. | Discord ją pašalina pats, dažnai po kelių valandų. |

<ExperimentCard title="Neįprastas PM aktyvumas">

Ši žyma yra eksperimentas, prieinamas tik RaidProtect beta versijoje.

</ExperimentCard>

## <BotIcon name="Settings" />Sankcijų konfigūravimas {#config}

1. Įveskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Discord pažymėtos paskyros**“.
4. Įjunkite funkciją, tada pasirinkite kiekvienos žymos sankciją.

Be Premium ekranas lieka peržiūrimas, bet jokia sankcija netaikoma.

### Sankcijos {#actions}

| Sankcija | Poveikis |
|---|---|
| „**Nieko nedaryti**“ | Žyma ignoruojama. |
| „**Karantinas**“, numatytoji | Narys gauna [jail rolę](./sanctions.mdx#jail). Karantinas panaikinamas, kai Discord pašalina žymą. |
| „**Pašalinimas**“ | Narys pašalinamas, o grįžęs pašalinamas dar kartą, jei vis dar pažymėtas. |
| „**Blokavimas**“ | Visam laikui dėl žymos „šlamšto siuntėja“; dėl PM aktyvumo iki žymos pabaigos. |

- **Karantinui reikia jail rolės**, sukonfigūruotos skirtuke „**Moderavimas**“ > „**Sankcijos**“. Be jos RaidProtect atsisako jį įjungti ir tai pasako.
- **`/unjail` nepanaikina karantino**: jis baigiasi, kai Discord pašalina žymą arba kai išjungiate funkciją.
- **Dvi žymos vienu metu**: taikoma sunkesnė iš dviejų sankcijų.

Sankcijos rodomos [`/sanctions`](./sanctions.mdx#search) su moderatoriumi „**Discord žyma**“.

### Kas niekada neliečiamas {#exempt}

- **botai**;
- **komanda**: nariai, turintys leidimą „**Tvarkyti serverį**“ arba „**Tvarkyti žinutes**“ (administratoriai taip pat apsaugoti).

### Reikalingi leidimai {#permissions}

RaidProtect rolė turi būti **aukščiau** už aukščiausią nario rolę, o RaidProtect turi turėti sankcijai tinkamą leidimą. Kitaip sankcija netaikoma.

| Sankcija | RaidProtect leidimas |
|---|---|
| Karantinas | „**Valdyti roles**“ |
| Pašalinimas | „**Išmesti narius**“ |
| Blokavimas | „**Blokuoti narius**“ |

## Dažnai užduodami klausimai {#faq}

### Kaip blokuoti šlamšto paskyras Discord?

Su [Premium](/premium) serveriu `/settings` skirtuke „**Atvykimai**“ įjunkite „**Discord pažymėtos paskyros**“, tada pasirinkite karantiną, pašalinimą ar blokavimą. Sankcija taikoma vos paskyrai atvykus. Nariams, kurie siunčia šlamštą, bet Discord nepažymėti, naudokite [anti-spam](./anti-spam.mdx).

### Kodėl Discord pažymi paskyrą kaip šlamšto siuntėją?

Tai sprendžia Discord, ne RaidProtect. Šlamšto siuntėju pažymėtos paskyros žinutės paslepiamos už įspėjimo. Žyma „**Neįprastas PM aktyvumas**“ skirta paskyroms, kurios masiškai siunčia privačias žinutes.

### Ar RaidProtect gali pašalinti šlamšto žymą?

Ne, tai gali tik Discord. RaidProtect panaikina karantiną, kai žyma išnyksta.

### Kodėl pažymėtam nariui nepritaikoma sankcija?

Patikrinkite, ar funkcija įjungta, ar serveris Premium, ar sankcija nėra „**Nieko nedaryti**“ ir ar narys nėra botas ar komandos narys. RaidProtect rolė taip pat turi būti aukščiau už nario rolę.

### Narys karantine, kaip jį išlaisvinti?

Ne su `/unjail`: karantinas panaikinamas, kai Discord pašalina žymą. Jei manote, kad tai klaida, išjunkite funkciją arba žymos sankciją nustatykite į „**Nieko nedaryti**“.

### Kas atsitinka, jei mano serveris praranda Premium?

Jokia sankcija daugiau netaikoma, o vykstantys karantinai panaikinami kito nario žinutės ar kito jo atnaujinimo metu.
