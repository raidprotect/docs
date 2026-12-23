---
title: Discord pažymėtos paskyros
description: "RaidProtect baudžia paskyras, kurias Discord pažymi kaip šlamšto siuntėjas arba kaip turinčias neįprastą PM aktyvumą: karantinas, pašalinimas ar blokavimas, vos paskyrai atvykus."
---

Discord kai kurias paskyras pažymi kaip šlamšto siuntėjas, bet leidžia joms jungtis prie serverių. RaidProtect funkcija **Discord pažymėtos paskyros**, skirta tik [Premium](/lt/premium) serveriams, taiko sankciją šioms paskyroms: joms atvykus ir vos tik jau esantis narys pažymimas.

<PremiumCard only />

## ❓ Kaip tai veikia {#working}

RaidProtect skaito žymas, kurias Discord padaro matomas, be papildomos užklausos. Yra dvi žymos, kiekviena su sava sankcija:

| Žyma | Kas tai | Trukmė |
|---|---|---|
| „**Paskyra pažymėta kaip šlamšto siuntėja**“ | Discord paslepia paskyros žinutes už perspėjimo. | Žyma lieka, kol Discord ją pašalina. |
| „**Neįprastas PM aktyvumas**“ | Paskyra masiškai siunčia privačias žinutes. | Discord ją pašalina pats, dažnai po kelių valandų. |

:::info Tik beta
Žyma „**Neįprastas PM aktyvumas**“ prieinama tik RaidProtect beta versijoje.
:::

## 🛠️ Konfigūravimas {#config}

1. Įveskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Discord pažymėtos paskyros**“.
4. Įjunkite funkciją, tada pasirinkite kiekvienos žymos sankciją.

Veikti pažymėtų paskyrų atžvilgiu leidžiama tik Premium serveriuose: be Premium ekraną galima peržiūrėti, bet jokia sankcija netaikoma.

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

RaidProtect rolė turi būti **aukščiau** už aukščiausią nario rolę, o RaidProtect turi turėti atitinkamą leidimą („**Tvarkyti roles**“, „**Šalinti narius**“ arba „**Blokuoti narius**“). Kitaip sankcija netaikoma.

## Dažnai užduodami klausimai {#faq}

### Kodėl pažymėtam nariui nepritaikoma sankcija?

Patikrinkite, ar funkcija įjungta, ar serveris Premium, ar sankcija nėra „**Nieko nedaryti**“ ir ar narys nėra botas ar komandos narys. RaidProtect rolė taip pat turi būti aukščiau už nario rolę.

### Narys karantine, kaip jį išlaisvinti?

Ne su `/unjail`: karantinas panaikinamas, kai Discord pašalina žymą. Jei manote, kad tai klaida, išjunkite funkciją arba žymos sankciją nustatykite į „**Nieko nedaryti**“.

### Kas atsitinka, jei mano serveris praranda Premium?

Jokia sankcija daugiau netaikoma, o vykstantys karantinai panaikinami kito nario žinutės ar kito jo atnaujinimo metu.
