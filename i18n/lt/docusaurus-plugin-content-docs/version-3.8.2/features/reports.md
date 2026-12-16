---
title: Pranešimai
description: "RaidProtect pranešimų sistema leidžia Jūsų bendruomenei pranešti apie įtartiną turinį ir narius, o Jūsų moderatoriams aiškiai juos tvarkyti."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

RaidProtect pranešimų sistema leidžia Jūsų bendruomenei per kelis paspaudimus pranešti moderatoriams apie bet kurią įtartiną žinutę ar narį: dešiniuoju pelės klavišu, specialiu mygtuku arba komanda `/report`. Ją galima sukonfigūruoti taip, kad Jūsų komandai būtų patogiau tvarkyti pranešimus.

## ❓ Kaip veikia pranešimai? {#working}
Nariai gali pranešti apie turinį keturiais pagrindiniais būdais.

1. **Dešinysis pelės klavišas ant žinutės**
Narys gali dešiniuoju pelės klavišu spustelėti žinutę, kuri, jo manymu, pažeidžia taisykles, pasirinkti **`Programėlės`**, tada spustelėti **`Pranešti apie žinutę`**. Atsidaro langas, kuriame jis nurodo pranešimo priežastį.

2. **Dešinysis pelės klavišas ant profilio**
Panašiai narys gali dešiniuoju pelės klavišu spustelėti profilį, kurį laiko problemišku, pasirinkti **`Programėlės`**, tada spustelėti **`Pranešti apie naudotoją`**. Atsidaro langas, kuriame jis nurodo, apie ką pranešama (profilio nuotrauka, naudotojo vardas, aprašymas, veikla balso kanale, veikla privačiose žinutėse), ir priežastį. Lange taip pat siūloma „**Žinutės serveryje**“: tuomet pranešimo gija apima paskutines kanalo žinutes, **įskaitant ištrintas** (pažymėtas kaip ištrintos, o nario, apie kurį pranešta, vardas paryškintas), [atmintyje esančių žinučių](./logs.md#cache) laikotarpiu (30 minučių, 24 valandos su Premium).

3. **Mygtukas informaciniame skydelyje**
Jei funkcija „Pranešimai“ įjungta [informaciniame skydelyje (`/display public`)](./display.mdx), tiesiai po skydeliu pateikiamas mygtukas „**Pranešti apie narį**“, kad nariai galėtų greitai pranešti apie naudotoją.

4. **Slash komanda**
Nariai taip pat gali pranešti apie naudotoją komanda **`/report`** bet kuriame serverio kanale.

Naudokite komandą: ```/report (member)```

Vietoj `(member)` įrašykite norimą naudotoją. Priežastis tada įvedama lange, kaip ir spustelėjus profilį dešiniuoju pelės klavišu.

:::info
Įjungus pranešimus įjungiamas ir [žinučių išsaugojimas talpykloje](./moderation.mdx#snipe): RaidProtect laiko žinutes atmintyje 30 minučių (24 valandas su [Premium](/lt/premium)), kad prie įspėjimo galėtų prijungti pranešamą turinį.
:::

## 🚩 Pranešimų konfigūracija {#config}

Pranešimai patenka į **pranešimų kanalą**. Jei jo nepasirinksite, jie siunčiami į Jūsų bendrą žurnalų kanalą. Visi nustatymai yra viename ekrane:

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Pranešimai**“.
4. Spustelėkite „**Įjungti**“ ekrano pavadinimo dešinėje, kad įjungtumėte pranešimų sistemą.

<Settings start="reports" />

### Kanalo nustatymas {#config-channel}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Pranešimai**“.
4. Spustelėkite „**Keisti**“ šalia „**Pranešimų gavimas**“.
5. Lange pasirinkite norimą kanalą (_pvz.: #pranesimai arba #reports_) arba pažymėkite „**Sukurti kanalą už mane**“, kad RaidProtect sukurtų privatų kanalą `pranesimai`.

Jei nepasirinksite jokio kanalo arba pasirinksite žurnalų kanalą, pranešimai eis į Jūsų bendrą žurnalų kanalą.

<SettingsModal name="reportChannel" />

### Pranešimų rolės nustatymas {#config-role}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Pranešimai**“.
4. Spustelėkite „**Keisti**“ šalia „**Pranešimų rolė**“.
5. Lange pasirinkite norimą rolę (_pvz.: @Moderatorius arba @Pranešimų žinutės_) arba pažymėkite „**Kitas minėjimas**“: `@everyone`, `@here` arba „**Sukurti rolę už mane**“ (RaidProtect sukuria rolę `Naujas pranešimas`).

Jei rolė nenustatyta, minimas `@here`.

<SettingsModal name="reportRole" />

:::warning
Kanalas turi būti skirtas tik moderatoriams ir administratoriams, kad pranešimai būtų tvarkomi tinkamai.
:::

### Pranešimų grupavimas {#group}

Jungiklis „**Grupavimas**“ nustato, kaip pateikiami keli pranešimai apie tą patį narį:

- **Įjungta** *(numatytoji)*: pranešimai apie tą patį narį sugrupuojami į vieną įspėjimą.
- **Išjungta**: kiekvienas pranešimas sukuria atskirą įspėjimą.

Pranešimų ekrane spustelėkite „**Įjungti**“ arba „**Išjungti**“ šalia „**Grupavimas**“.

<a id="config-notify"></a>

### Pranešėjo pranešimas {#notify}

Mygtukas „**Keisti**“ šalia „**Pranešėjo pranešimas**“ atidaro langą, kuriame pasirenkate, ką narys, pateikęs pranešimą, gauna PM, kai jo pranešimas išnagrinėjamas:

| Lygis | Poveikis |
|---|---|
| **Išjungta** | Pranešėjai negauna jokio pranešimo. |
| **Tik išnagrinėjimas** *(numatytasis)* | Pranešėjui nurodoma, kad jo pranešimas išnagrinėtas. |
| **Su rezultatu** | Nurodoma, ar pranešimas priimtas, ar atmestas. |
| **Su moderatoriumi** | Nurodoma ir tai, kuris moderatorius išnagrinėjo pranešimą. |

Pranešėjas gauna tik vieną žinutę apie kiekvieną pranešimą, net jei jis buvo sugrupuotas su kitais.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Patikima rolė <span className="badge-premium">Premium</span> {#trusted-role}

„**Patikima rolė**“ leidžia patikimiausiems nariams skubiai imtis veiksmų: kai šią rolę turintis narys pateikia pranešimą, jis gali pažymėti parinktį „**Prevencinis veiksmas**“ ir pranešamam naudotojui skirti **24 valandų prevencinį timeout**, kol moderatorius išnagrinės pranešimą.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Pranešimai**“.
4. Spustelėkite „**Keisti**“ šalia „**Patikima rolė**“.
5. Lange pasirinkite rolę arba pažymėkite „**Sukurti rolę už mane**“ (RaidProtect sukuria rolę `Patikimas pranešėjas`). Palikite lauką tuščią, kad išjungtumėte patikimą rolę.

Kaip veikia prevencinis timeout:

- Prevencinis timeout yra **tylus**: pranešamas naudotojas negauna PM, kol moderatorius nepatvirtina sankcijos.
- Jo priežastis yra „**Prevencinė sankcija:**“ ir po jos pranešimo priežastis.
- Jei pranešama apie žinutę, ji ištrinama.
- Įspėjimas pažymimas kaip skubus: prieš paminėjimą rašoma „**🛑 Skubus pranešimas**“.
- Sankcija susieta su pranešimu: ją tvarkantis moderatorius gali ją patvirtinti arba atšaukti.

:::info
Ši funkcija skirta tik [**Premium**](/lt/premium) serveriams.
:::

### Pranešėjų reputacija {#bad-reporters}

Mygtukas „**Keisti**“ šalia „**Melagingi pranešėjai**“ atidaro langą „**Pranešėjų reputacija**“, leidžiantį veikti prieš narius, kurių pranešimai nuolat atmetami:

- **Riba**: atmestų pranešimų skaičius iki veiksmo (3, 5, 6, 10 arba 15; numatytoji „**Išjungta**“).
- **Langas**: skaičiavimo laikotarpis (7, 14, 30, 60 arba 90 dienų; numatytoji 30 dienų).
- **Veiksmas** pasiekus ribą:
  - „**Informuoti moderatorius**“ *(numatytasis)*: išsiunčiamas įspėjimas su mygtuku „**Blokuoti pranešimus**“ ir sankcijos mygtuku (pvz.: „**Įspėti pranešėją**“).
  - „**Blokuoti automatiškai**“: narys nebegali siųsti pranešimų.
  - „**Skirti sankciją automatiškai**“: pritaikoma sukonfigūruota sankcija.
  - „**Blokuoti ir skirti sankciją**“: sujungia abu ankstesnius veiksmus.
- **Sankcija**: melagingam pranešėjui taikoma sankcija (numatytasis Įspėjimas, Timeout, Mute, Pašalinimas arba Užblokavimas).

<SettingsModal name="reportBad" />

:::info
Jei nesukonfigūruota [Mute rolė](./sanctions.mdx#mute), sankcija Mute virsta timeout.
:::

:::tip
Narį galite bet kada užblokuoti ir nuo pranešimų rankiniu būdu [komanda `/block`](./utilities.mdx#block).
:::

## Pranešimų tvarkymas {#manage}

Kiekvienas pranešimas patenka į sukonfigūruotą kanalą kaip įspėjimas su keliais veiksmais:

- **🙋 Perimti:** spustelėkite „**Perimti**“, kad kiti moderatoriai žinotų, jog šiuo pranešimu užsiimate Jūs. Mygtukas tada virsta „**Perimta**“.

- **✅ Išspręsta:** jei pranešimas pagrįstas, bet sankcijos nereikia (situacija išspręsta kitaip: pastaba, žinutę ištrynė jos autorius ir pan.), spustelėkite „**Išspręsta**“. Pranešimas pažymimas kaip priimtas, nebaudžiant pranešamo naudotojo. Jei norite bausti, geriau naudokite žemiau esantį meniu „**Skirti sankciją šiam nariui…**“.

- **❌ Atmesti:** jei pranešimas nepagrįstas, spustelėkite „**Atmesti**“. Atmetimai įskaičiuojami į [pranešėjų reputaciją](#bad-reporters).

- **⚖️ Skirti sankciją:** meniu „**Skirti sankciją šiam nariui…**“, prieinamas, kai pranešimas perimtas, leidžia tiesiogiai skirti sankciją pranešamam naudotojui neišėjus iš pranešimų kanalo.

Kai [grupavimas](#group) įjungtas, vėlesni pranešimai apie tą patį narį pridedami prie esamo įspėjimo (pavyzdžiui, „**3 žinutės ir 1 profilis, apie kuriuos pranešė 2 naudotojai**“), užuot kuriant naują.

:::note
Įsitikinkite, kad Jūsų moderatoriai gerai išmokyti naudotis šia funkcija, ir skatinkite aktyvius narius ja naudotis atsakingai!
:::

## Dažniausiai užduodami klausimai {#faq}

### Kaip pranešti apie narį ar žinutę?

Narys gali dešiniuoju pelės klavišu spustelėti žinutę ar profilį, pasirinkti „Programėlės“, tada „Pranešti apie žinutę“ arba „Pranešti apie naudotoją“. Taip pat galima naudoti informacinio skydelio mygtuką arba komandą `/report (member)` bet kuriame kanale: priežastis tada įvedama lange.

### Kur patenka pranešimai?

Jie siunčiami į Jūsų sukonfigūruotą pranešimų kanalą, o jei jo nėra, į Jūsų bendrą žurnalų kanalą. Šis kanalas turi būti skirtas tik moderatoriams ir administratoriams, kad pranešimai būtų tvarkomi tinkamai.

### Kokia rolė minima per kiekvieną pranešimą?

Jūsų sukonfigūruota pranešimų rolė arba `@everyone`. Jei nieko nenustatyta, RaidProtect mini `@here`.

### Kaip apriboti melagingus pranešimus?

Nustatymas „Melagingi pranešėjai“ veikia narius, kurių pranešimai nuolat atmetami. Nustatote ribą ir skaičiavimo langą, tada veiksmą: informuoti moderatorius, blokuoti pranešimus, skirti sankciją arba abu. Narį taip pat galite užblokuoti rankiniu būdu [komanda `/block`](./utilities.mdx#block).
