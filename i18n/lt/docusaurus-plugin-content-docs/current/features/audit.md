---
title: "Discord serverio saugumo auditas: patikrinkite serverį"
heading: "Saugumo auditas: raskite savo serverio spragas"
sidebar_label: Saugumo auditas
description: "Patikrinkite Discord serverio saugumą su /audit: įvertinimas iš 100, spragų sąrašas ir mygtukas daugumai jų ištaisyti."
keywords: ["saugus serveris", "saugumo patikrinimas", "pavojingi leidimai", "spragos", "diagnostika"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Vieno leidimo per daug `@everyone` rolei ar [neapsaugotos administratoriaus rolės](/learn/least-privilege) pakanka, kad Discord serveris atsidurtų pavojuje, o tokios spragos lengvai lieka nepastebėtos. RaidProtect **saugumo auditas** analizuoja jūsų serverio konfigūraciją, išvardija spragas ir siūlo daugumą jų ištaisyti vienu paspaudimu.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Kam skirta:** rasti pavojingus serverio nustatymus ir juos ištaisyti.
- <BotIcon name="TrendingUp" />**Rezultatas:** įvertinimas iš 100 ir pažymys nuo S iki E.
- <BotIcon name="SupportsCommand" />**Komanda:** `/audit`

</InBrief>

## <BotIcon name="Search" />Kaip paleisti saugumo auditą {#working}

<Command name="/audit" />

Ataskaitą matote tik jūs (laikinas atsakymas). RaidProtect skiria jūsų serveriui **bendrą įvertinimą iš 100** su pažymiu (nuo **S** iki **E**) ir vertinimu:

| Įvertinimas | Vertinimas |
|---|---|
| 90 ir daugiau | **Puikus** |
| 70 ir daugiau | **Geras** |
| 40 ir daugiau | **Tobulintinas** |
| Mažiau nei 40 | **Kritinis** |

Ataskaita padalyta į tris kategorijas, kurių kiekviena turi savo įvertinimą: **Serverio konfigūracija**, **Rolės** ir **Kanalai**.

- „**Išsami informacija**“ rodo kiekvieno kategorijos patikrinimo rezultatą.
- „**Atgal**“ grąžina į ataskaitą.
- „**Atnaujinti**“ paleidžia analizę iš naujo po jūsų pakeitimų.

### Atliekami patikrinimai {#checks}

**Informaciniai** patikrinimai rodomi ataskaitoje, bet įvertinimui įtakos neturi.

| Kategorija | Skaičiuojami į įvertinimą | Informaciniai |
|---|---|---|
| **Serverio konfigūracija** | Patikros lygis, atviro turinio filtras, dviejų veiksnių autentifikavimas (2FA) moderavimui, numatytieji pranešimai, reidų įspėjimai | DM Lock (viešas serveris), botų skaičius |
| **Rolės** | `@everyone` leidimai, savarankiškai gaunamos rolės, kvietimais suteikiamos rolės, administratoriaus rolės | Administratoriai botai |
| **Kanalai** | Kanalų leidimai `@everyone`, pertekliniai kanalų leidimai | Komandos rolių kalbėjimo leidimai, seni [webhooks](/learn/discord-webhook) |

Keli paaiškinimai apie šiuos patikrinimus:

- **DM Lock (viešas serveris)**: rodomas tik bendruomenės ar viešuose serveriuose.
- **Savarankiškai gaunamos rolės**: tai rolės, kurias narys gauna be moderatoriaus. Ataskaitoje nurodomas jų šaltinis: Discord sveikinimo ekranas, RaidProtect [automatinė rolė](./onboarding.md#autorole), boost, prenumerata, integracija arba susieta rolė.
- **Komandos rolių kalbėjimo leidimai**: moderavimo leidimą turinti rolė, kuri kai kuriuose kanaluose turi kalbėjimo leidimų (rašyti, kalbėti…), jau suteiktų kitur. Juos paliekame, nes jie leidžia komandai kalbėti per [`/lock`](./channel-lock.md) ar 1 [DISCON](./discon.md) lygyje. Patikrinkite, ar kiekviena išvardyta rolė tikrai yra komandos rolė: kitaip ji išvengia užrakinimų.

### Kai auditas mato ne viską {#incomplete}

- **Trūksta leidimo:** jei RaidProtect trūksta leidimų tinkamam veikimui, be įvertinimo rodomas įspėjimas. Patikrinimas, kuriam reikia nesuteikto leidimo (pavyzdžiui, Tvarkyti webhooks), pažymimas kaip neįvertintas.
- **Nematomas kanalas:** jei RaidProtect nemato kai kurių kanalų, ataskaitoje rodomas langelis „**Neišsami analizė**“. Šie kanalai neanalizuojami, o įvertinimas apima tik likusią dalį.

## <BotIcon name="Custom" />Ištaisykite spragas vienu paspaudimu {#fix}

Patikrinimai, kuriuos galima ištaisyti automatiškai, rodo mygtuką „**Taisyti**“:

| Patikrinimas | Pritaikomas pataisymas |
|---|---|
| Patikros lygis | Serverio patikros lygį nustato į **Vidutinis** („Vidutinis“ ar aukštesnis laikomas tinkamu, „Žemas“ duoda įspėjimą, „Nėra“ yra nesėkmė) |
| Atviro turinio filtras | Įjungia filtrą **visiems nariams** |
| Numatytieji pranešimai | Numatytuosius pranešimus nustato į **tik @paminėjimai** |
| `@everyone` leidimai | Pašalina jautrius leidimus iš `@everyone` rolės |
| Perteklinių kanalų leidimai | Atidaro sutvarkytinų kanalų sąrašą, tada „**Taisyti viską**“ |

**Administratorių roliams** automatinio pataisymo nėra: auditas siūlo jas apsaugoti mygtukais „**Įtraukti**“ arba „**Įtraukti visas**“, kurie prideda jas prie [Authentication Manager](./authentication-manager.mdx).

:::warning
Kad pritaikytų pataisymus, RaidProtect turi turėti leidimus `Tvarkyti serverį` ir `Tvarkyti roles`.
:::

### Pertekliniai kanalų leidimai {#redundant}

Kanalo leidimas yra **perteklinis**, kai nieko nekeičia: jis jau suteiktas serverio lygiu, jau suteiktas kanalo `@everyone` leidimu, arba tai draudimas be poveikio. Kai norėsite jį pakeisti, reikės keisti keliose vietose, kad jis tikrai veiktų, ir lengva vieną pamiršti.

Sąraše kanalas po kanalo aprašomas kiekvienas leidimas ir priežastis, kodėl jis perteklinis:

- Kanalo mygtukas „**Ignoruoti**“ pašalina jį iš sąrašo, įvertinimo ir „**Taisyti viską**“. Galite jį atkurti iš „**Ignoruoti elementai**“.
- Kategorijos pataisymas pataiso ir su ja sinchronizuotus kanalus.
- **Administratoriaus** rolės leidimai išvardyti atskirai, skiltyje „**Be poveikio Administratoriaus rolei**“: Discord jų nepaiso, o mes jų niekada nešaliname, nes jie įsigalios, jei ši rolė prarastų Administratoriaus leidimą.

Analizė atsižvelgia į vykstančius užrakinimus, atliktus per [`/lock`](./channel-lock.md) ar [DISCON](./discon.md).

## <BotIcon name="Success" />Kaip atmesti sąmoningą įspėjimą {#ignore}

Kai kurie įspėjimai atitinka sąmoningus sprendimus: patikima administratoriaus rolė, `@everyone` paliktas leidimas sąmoningai ir pan.

1. Atidarykite kategorijos „**Išsami informacija**“.
2. Spustelėkite „**Pažymėti kaip tvarkinga**“.
3. Pasirinkite elementą, tada „**Ignoruoti**“.

Ignoruotas įspėjimas dingsta iš ataskaitos ir nebeturi įtakos įvertinimui. Mygtukas „**Ignoruoti elementai**“ bet kada parodo sąrašą: „**Atkurti**“ grąžina vieną į analizę, „**Atkurti viską**“ grąžina visus.

## Dažniausiai užduodami klausimai {#faq}

### Kaip sužinoti, ar mano Discord serveris gerai apsaugotas?

Paleiskite RaidProtect komandą `/audit`. Ji patikrina serverio konfigūraciją, roles ir kanalus, tada pateikia įvertinimą iš 100: nuo 90 jis puikus, žemiau 40 kritinis. Reikia leidimo `Administratorius`.

### Kaip apsaugoti Discord serverį?

Pradėkite nuo [esminių nustatymų](/learn/secure-discord-server), kuriuos auditas tikrina iš dalies: patikros lygis „**Vidutinis**“ ar aukštesnis, atviro turinio filtras, įjungtas visiems nariams, dviejų veiksnių autentifikavimas moderavimui ir jokių jautrių leidimų `@everyone`. Tada apsaugokite administratoriaus roles su [Authentication Manager](./authentication-manager.mdx).

### Kokius leidimus Discord reikia atimti iš `@everyone`?

Visus, skirtus valdyti ar moderuoti, nes jais naudojasi kiekvienas serverio narys: Administratorius, Tvarkyti serverį, Tvarkyti roles, Tvarkyti kanalus, Tvarkyti webhooks, Tvarkyti žinutes, Tvarkyti gijas, Tvarkyti slapyvardžius, Tvarkyti išraiškas, Tvarkyti renginius, Blokuoti narius, Šalinti narius, Laikinai apriboti narius, Peržiūrėti audito žurnalą ir Minėti `@everyone`. Tai [mažiausių privilegijų](/learn/least-privilege) principas. Auditas jas randa patikrinime „**`@everyone` leidimai**“, o mygtukas „**Taisyti**“ jas pašalina. Jis tikrina ir `@everyone` suteiktus leidimus kiekviename kanale atskirai.

### Kodėl auditas rodo „Neišsami analizė“?

RaidProtect nemato kai kurių jūsų serverio kanalų. Jie neanalizuojami, o įvertinimas apima tik likusią dalį. Suteikite RaidProtect prieigą prie šių kanalų, tada spustelėkite „**Atnaujinti**“.

### Kodėl pakanka patikros lygio „Vidutinis“?

Lygis „Vidutinis“ jau atmeta paskyras, sukurtas prieš mažiau nei 5 minutes, o tai blokuoja daugumą vienkartinių paskyrų. Todėl būtent šį lygį pritaiko mygtukas „**Taisyti**“.

### Kodėl auditas nepašalina kanalų leidimų iš mano administratoriaus rolių?

Discord nepaiso kanalo leidimų rolės, turinčios Administratoriaus leidimą. Mes juos išvardijame atskirai, jų nešalindami: jie vėl įsigalios, jei ši rolė prarastų Administratoriaus leidimą.

### Ar galiu išskirti kanalą iš perteklinių leidimų analizės?

Taip: perteklinių leidimų sąraše spustelėkite „**Ignoruoti**“ šalia kanalo. Jis nebeįskaičiuojamas į įvertinimą, ir galite jį atkurti iš ignoruotų elementų.
