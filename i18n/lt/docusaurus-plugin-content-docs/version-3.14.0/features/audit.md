---
title: Saugumo auditas
description: "RaidProtect komanda /audit analizuoja jūsų Discord serverio saugumą, randa konfigūracijos spragas ir siūlo jas ištaisyti vienu paspaudimu."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Komanda `/audit` analizuoja jūsų Discord serverio konfigūraciją ir randa saugumo spragas: pernelyg laisvus leidimus, nepakankamą patikros lygį, [neapsaugotas administratorių roles](/lt/learn/least-privilege) ir kt. Tada ji siūlo daugumą problemų ištaisyti vienu paspaudimu.

Naudokite komandą: ```/audit```

:::info
Komanda skirta tik nariams, turintiems leidimą `Administratorius`. Ataskaitą matote tik jūs (laikinas atsakymas).
:::

## ❓ Kaip veikia auditas {#working}

RaidProtect jūsų serveriui priskiria **bendrą įvertinimą iš 100**, kartu su klase (nuo **S** iki **E**) ir vertinimu: **Puikus** (90 ir daugiau), **Geras** (70 ir daugiau), **Tobulintinas** (40 ir daugiau) arba **Kritinis** (mažiau nei 40).

Ataskaita suskirstyta į tris kategorijas, kiekviena su savo įvertinimu:

- **Serverio konfigūracija**
- **Rolės**
- **Kanalai**

Spustelėkite kategorijos mygtuką „**Išsami informacija**“, kad pamatytumėte kiekvieno patikrinimo rezultatą, tada „**Atgal**“, kad grįžtumėte į ataskaitą. Mygtukas „**Atnaujinti**“ paleidžia analizę iš naujo po jūsų pakeitimų.

### Atliekami patikrinimai {#checks}

| Kategorija | Patikrinimas |
|---|---|
| Serverio konfigūracija | **Patikros lygis** |
| Serverio konfigūracija | **Atviro turinio filtras** |
| Serverio konfigūracija | **Dviejų veiksnių autentifikacija (2FA) moderavimui** |
| Serverio konfigūracija | **Numatytieji pranešimai** |
| Serverio konfigūracija | **Reidų įspėjimai** |
| Serverio konfigūracija | **DM Lock (viešas serveris)** * |
| Serverio konfigūracija | **Botų skaičius** * |
| Rolės | **@everyone leidimai** |
| Rolės | **Savaime gaunamos rolės** |
| Rolės | **Kvietimais suteikiamos rolės** |
| Rolės | **Administratorių rolės** |
| Rolės | **Administratoriai botai** * |
| Kanalai | **Kanalo leidimai @everyone** |
| Kanalai | **Perteklinių kanalų leidimai** |
| Kanalai | **Komandos rolių kalbėjimo leidimai** * |
| Kanalai | **Seni webhooks** * |

Patikrinimai, pažymėti `*`, yra **orientaciniai**: jie rodomi ataskaitoje, bet neturi įtakos įvertinimui. **DM Lock (viešas serveris)** rodomas tik bendruomenės ar viešuose serveriuose.

Keli paaiškinimai apie šiuos patikrinimus:

- **Savaime gaunamos rolės**: tai rolės, kurias narys gauna be moderatoriaus, nurodant jų šaltinį: Discord pasveikinimas, RaidProtect [automatinė rolė](./onboarding.md#autorole), boost, prenumerata, integracija arba susieta rolė.
- **Komandos rolių kalbėjimo leidimai**: rolė, turinti moderavimo leidimą ir kai kuriuose kanaluose turinti kalbėjimo leidimus (rašyti, kalbėti…), kurie jau suteikti kitur. Juos paliekame, nes jie leidžia komandai kalbėti per [`/lock`](./channel-lock.md) ar [DISCON](./discon.md) 1 lygį. Tiesiog patikrinkite, ar kiekviena išvardyta rolė tikrai yra komandos rolė: kitu atveju ji išvengia užrakinimų.

Jei RaidProtect trūksta leidimų tinkamai veikti, be įvertinimo rodomas atskiras įspėjimas. Patikrinimas, kuriam reikia nesuteikto leidimo (pavyzdžiui, Tvarkyti webhooks), pažymimas kaip neįvertintas.

:::info
Jei RaidProtect nemato kai kurių jūsų serverio kanalų, ataskaitoje rodomas langelis „**Neišsami analizė**“: šie kanalai neanalizuojami, o įvertinimas apima tik likusius.
:::

## 🔧 Spragų taisymas vienu paspaudimu {#fix}

Patikrinimai, kuriuos galima ištaisyti automatiškai, rodo mygtuką „**Taisyti**“:

| Patikrinimas | Pritaikomas pataisymas |
|---|---|
| Patikros lygis | Serverio patikros lygį nustato į **Vidutinis** („Vidutinis“ ar aukštesnis laikomas tinkamu, „Žemas“ duoda įspėjimą, „Nėra“ yra nesėkmė) |
| Atviro turinio filtras | Įjungia filtrą **visiems nariams** |
| Numatytieji pranešimai | Numatytuosius pranešimus nustato į **tik @paminėjimai** |
| @everyone leidimai | Pašalina jautrius leidimus iš @everyone rolės |
| Perteklinių kanalų leidimai | Atidaro sutvarkytinų kanalų sąrašą, tada „**Taisyti viską**“ |

**Administratorių roliams** automatinio pataisymo nėra: auditas siūlo jas apsaugoti mygtukais „**Įtraukti**“ arba „**Įtraukti visas**“, kurie prideda jas prie [Authentication Manager](./authentication-manager.mdx).

:::warning
Kad pritaikytų pataisymus, RaidProtect turi turėti leidimus `Tvarkyti serverį` ir `Tvarkyti roles`.
:::

### Pertekliniai kanalų leidimai {#redundant}

Kanalo leidimas yra **perteklinis**, kai nieko nekeičia: jis jau suteiktas serverio lygiu, jau suteiktas kanalo @everyone leidimu arba tai yra draudimas be poveikio. Tada, kad jis iš tikrųjų veiktų, jį reikia keisti keliose vietose, o tai sukuria akląsias zonas.

Sąraše kanalas po kanalo aprašomas kiekvienas leidimas ir priežastis, kodėl jis perteklinis:

- Kanalo mygtukas „**Ignoruoti**“ pašalina jį iš sąrašo, įvertinimo ir „**Taisyti viską**“. Galite jį atkurti iš „**Ignoruoti elementai**“.
- Kategorijos pataisymas pataiso ir su ja sinchronizuotus kanalus.
- **Administratoriaus** rolės leidimai išvardyti atskirai, skiltyje „**Be poveikio Administratoriaus rolei**“: Discord jų nepaiso, o mes jų niekada nešaliname, nes jie įsigalios, jei ši rolė prarastų Administratoriaus leidimą.

Analizė atsižvelgia į vykstančius užrakinimus, atliktus per [`/lock`](./channel-lock.md) ar [DISCON](./discon.md).

## ✅ Sąmoningo įspėjimo atmetimas {#ignore}

Kai kurie įspėjimai atitinka sąmoningus pasirinkimus: patikima administratoriaus rolė, sąmoningai `@everyone` paliktas leidimas ir pan. Mygtukas „**Pažymėti kaip tvarkinga**“, prieinamas kategorijos informacijoje, leidžia pasirinkti elementą ir jį „**Ignoruoti**“.

Ignoruotas įspėjimas dingsta iš ataskaitos ir nebedaro įtakos jūsų įvertinimui. Bet kada galite peržiūrėti ignoruotų elementų sąrašą (mygtukas „**Ignoruoti elementai**“) ir atkurti bet kurį iš jų su „**Atkurti**“ arba „**Atkurti viską**“.

## Dažniausiai užduodami klausimai {#faq}

### Kodėl pakanka patikros lygio „Vidutinis“?

Lygis „Vidutinis“ jau atmeta paskyras, sukurtas prieš mažiau nei 5 minutes, o tai blokuoja daugumą vienkartinių paskyrų. Todėl būtent šį lygį pritaiko mygtukas „**Taisyti**“.

### Kodėl auditas nepašalina kanalų leidimų iš mano administratorių rolių?

Discord nepaiso kanalo leidimų rolės, turinčios Administratoriaus leidimą. Mes juos išvardijame atskirai, jų nešalindami: jie vėl įsigalios, jei ši rolė prarastų Administratoriaus leidimą.

### Ar galiu neįtraukti kanalo į perteklinių leidimų analizę?

Taip: perteklinių leidimų sąraše spustelėkite „**Ignoruoti**“ šalia kanalo. Jis nebeįskaičiuojamas į įvertinimą, ir galite jį atkurti iš ignoruotų elementų.
