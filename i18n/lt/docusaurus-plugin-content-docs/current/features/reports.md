---
title: "Discord pranešimai: leiskite nariams pranešti apie pažeidimus"
heading: "Pranešimai: leiskite nariams jus informuoti"
sidebar_label: Pranešimai
description: "Leiskite nariams pranešti apie žinutę ar profilį jūsų Discord serveryje. Moderatoriai gauna įspėjimą ir sprendžia jį viename kanale."
keywords: ["skundas", "pranešti apie narį", "pranešti apie žinutę", "iškviesti moderatorius", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Moderatoriai negali nuolat skaityti visų jūsų Discord serverio kanalų, bet nariai pastebi problemas. Su RaidProtect **pranešimais** jie įspėja komandą apie įtartiną žinutę ar narį dešiniuoju pelės klavišu, mygtuku arba komanda `/report`. Kiekvienas įspėjimas patenka į kanalą, kuriame moderatoriai gali jį išnagrinėti ir skirti sankciją.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Kam skirta:** gauti vienoje vietoje viską, ką nariai laiko įtartinu.
- <BotIcon name="ChannelText" />**Numatytieji nustatymai:** įspėjimai patenka į bendrą žurnalų kanalą ir mini `@here`.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Moderavimas', 'Pranešimai']} />

</InBrief>

## <BotIcon name="Report" />Kaip pranešti apie žinutę ar narį? {#working}

Kai pranešimai [įjungti](#config), nariai turi 4 būdus. Paspaudus dešinįjį pelės klavišą arba panaudojus komandą atsidaro langas priežasčiai nurodyti.

1. **Dešinysis pelės klavišas ant žinutės:** pasirinkti „**Programėlės**“, tada „**Pranešti apie žinutę**“.
2. **Dešinysis pelės klavišas ant profilio:** pasirinkti „**Programėlės**“, tada „**Pranešti apie naudotoją**“.
3. **Informacinio skydelio mygtukas:** jei [`/display public` skydelyje](./display.mdx) įjungta funkcija „Pranešimai“, tiesiai po skydeliu rodomas mygtukas „**Pranešti apie narį**“.
4. **Komanda `/report`:** ją galima naudoti bet kuriame serverio kanale.

<Command name="/report (member)" />

Vietoje `(narys)` nurodykite pasirinktą naudotoją.

### Apie ką narys gali pranešti {#content}

Pranešant apie narį dešiniuoju pelės klavišu ant profilio arba su `/report`, lange taip pat klausiama, kas kelia problemų: profilio nuotrauka, naudotojo vardas, aprašas, veikla balso kanale ar veikla privačiose žinutėse.

Taip pat siūloma „**Žinutės serveryje**“. Tuomet pranešimo gijoje rodomos paskutinės kanalo žinutės, **įskaitant ištrintas**: jos pažymimos kaip ištrintos, o narys, apie kurį pranešta, rodomas pastorintas. RaidProtect grįžta tiek, kiek siekia [atmintyje esančios žinutės](./logs.md#cache): 30 minučių arba 24 valandas <PremiumTag /> serveryje.

:::info
Įjungus pranešimus įjungiamas ir [žinučių kaupimas atmintyje](./moderation.mdx#snipe): būtent dėl jo pranešamas turinys prijungiamas prie įspėjimo.
:::

## <BotIcon name="Settings" />Pranešimų nustatymas {#config}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Pranešimai**“.
4. Spustelėkite „**Įjungti**“ ekrano pavadinimo dešinėje, kad įjungtumėte pranešimų sistemą.

Visi toliau aprašyti nustatymai yra šiame ekrane.

<Settings start="reports" />

### Kanalo nustatymas {#config-channel}

<SettingsPath to={['Moderavimas', 'Pranešimai', 'Pranešimų gavimas']} />

Paspauskite „**Keisti**“, tada pasirinkite kanalą (_pvz., #pranesimai arba #reports_). Taip pat galite pažymėti „**Sukurti kanalą už mane**“, kad RaidProtect sukurtų privatų kanalą `pranesimai`.

Jei nepasirinksite jokio kanalo arba pasirinksite žurnalų kanalą, pranešimai eis į Jūsų bendrą žurnalų kanalą.

<SettingsModal name="reportChannel" />

:::warning
Kanalas turi būti skirtas tik moderatoriams ir administratoriams, kad pranešimai būtų tvarkomi tinkamai.
:::

### Pranešimų rolės nustatymas {#config-role}

<SettingsPath to={['Moderavimas', 'Pranešimai', 'Pranešimų rolė']} />

Paspauskite „**Keisti**“, tada pasirinkite minėtiną rolę (_pvz., @Moderatorius arba @Pranešimai_), arba pažymėkite „**Kitas paminėjimas**“: `@everyone`, `@here` ar „**Sukurti rolę už mane**“ (RaidProtect sukuria rolę `Naujas pranešimas`).

Jei rolė nenustatyta, minimas `@here`.

<SettingsModal name="reportRole" />

### Pranešimų grupavimas {#group}

<SettingsPath to={['Moderavimas', 'Pranešimai', 'Grupavimas']} />

Kai keli pranešimai skirti tam pačiam nariui, galite gauti juos kartu arba atskirai. Paspauskite „**Įjungti**“ arba „**Išjungti**“:

- **Įjungta** *(numatyta)*: jie sugrupuojami į vieną įspėjimą. Vėlesni pranešimai prie jo pridedami, pavyzdžiui, „**3 žinutės ir 1 profilis, apie kuriuos pranešė 2 naudotojai**“.
- **Išjungta**: kiekvienas pranešimas sukuria savo įspėjimą.

<a id="config-notify"></a>

### Pranešėjo pranešimas {#notify}

<SettingsPath to={['Moderavimas', 'Pranešimai', 'Pranešėjo pranešimas']} />

Paspauskite „**Keisti**“, kad pasirinktumėte, ką pranešimą pateikęs narys gauna privačia žinute, kai jo pranešimas išnagrinėtas:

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

<SettingsPath to={['Moderavimas', 'Pranešimai', 'Patikima rolė']} />

<PremiumCard only compact>

„**Patikima rolė**“ leidžia patikimiausiems nariams veikti nedelsiant, kai kyla skubi situacija. Kai šią rolę turintis narys pateikia pranešimą, jis gali pažymėti „**Prevencinis veiksmas**“: naudotojui, apie kurį pranešta, skiriamas **24 valandų prevencinis timeout**, kol moderatorius išnagrinės pranešimą.

Paspauskite „**Keisti**“, tada pasirinkite rolę arba pažymėkite „**Sukurti rolę už mane**“ (RaidProtect sukuria rolę `Patikimas pranešėjas`). Palikite lauką tuščią, kad išjungtumėte patikimą rolę.

Kaip veikia prevencinis timeout:

- Jis **tylus**: naudotojas, apie kurį pranešta, negauna privačios žinutės, kol moderatorius nepatvirtina sankcijos.
- Jo priežastis yra „**Prevencinė sankcija:**“ ir po jos pranešimo priežastis.
- Jei pranešama apie žinutę, ji ištrinama.
- Įspėjimas pažymimas kaip skubus: prieš paminėjimą rašoma „**🛑 Skubus pranešimas**“.
- Sankcija susieta su pranešimu: ją tvarkantis moderatorius gali ją patvirtinti arba atšaukti.

</PremiumCard>

### Pranešėjų reputacija {#bad-reporters}

<SettingsPath to={['Moderavimas', 'Pranešimai', 'Melagingi pranešėjai']} />

Kai kurie nariai kartkartėmis klaidingai praneša vėl ir vėl. Paspauskite „**Keisti**“, kad atidarytumėte langą „**Pranešėjų reputacija**“ ir nuspręstumėte, ką daryti, kai per daug jų pranešimų atmetama:

| Nustatymas | Paskirtis | Reikšmės | Numatytoji |
|---|---|---|---|
| **Riba** | Atmestų pranešimų skaičius prieš veiksmą | 3, 5, 6, 10 arba 15 | „**Išjungta**“ |
| **Langas** | Skaičiavimo laikotarpis | 7, 14, 30, 60 arba 90 dienų | 30 dienų |
| **Veiksmas** | Kas vyksta pasiekus ribą | Žr. toliau | „**Informuoti moderatorius**“ |
| **Sankcija** | Melagingam pranešėjui taikoma sankcija | Įspėjimas, Timeout, Pašalinimas arba Blokavimas | Įspėjimas |

Galimi veiksmai:

- „**Informuoti moderatorius**“: išsiunčiamas įspėjimas su mygtuku „**Blokuoti pranešimus**“ ir sankcijos mygtuku (pvz., „**Įspėti pranešėją**“).
- „**Blokuoti automatiškai**“: narys nebegali siųsti pranešimų.
- „**Skirti sankciją automatiškai**“: pritaikoma nustatyta sankcija.
- „**Blokuoti ir skirti sankciją**“: sujungia abu ankstesnius veiksmus.

<SettingsModal name="reportBad" />

Bet kuriuo metu galite patys užblokuoti narį nuo pranešimų su [komanda `/block`](./utilities.mdx#block).

:::info
Jei jūsų serveryje yra [Mute rolė](./sanctions.mdx#mute), timeout, ilgesnis už jūsų [mute ribą](./sanctions.mdx#mute-threshold), vyksta per šią rolę.
:::

## <BotIcon name="Sanctions" />Pranešimų tvarkymas {#manage}

Kiekvienas pranešimas patenka į sukonfigūruotą kanalą kaip įspėjimas su keliais veiksmais:

- „**Perimti**“ praneša kitiems moderatoriams, kad jūs tvarkote šį pranešimą. Mygtukas tada tampa „**Perimta**“.
- „**Skirti sankciją šiam nariui…**“ yra meniu, prieinamas, kai pranešimas perimtas. Jis iškart skiria sankciją naudotojui, apie kurį pranešta, neišeinant iš pranešimų kanalo.
- „**Išspręsta**“ pažymi pranešimą kaip priimtą, nenubaudžiant naudotojo, apie kurį pranešta. Naudokite, jei pranešimas pagrįstas, bet situacija jau išspręsta: įspėjimas žodžiu, žinutę ištrynė jos autorius...
- „**Atmesti**“ atmeta nepagrįstą pranešimą. Atmetimai įskaičiuojami į [pranešėjų reputaciją](#bad-reporters).

:::note
Įsitikinkite, kad moderatoriai moka naudotis šiais veiksmais, ir skatinkite aktyvius narius pranešti atsakingai.
:::

## Dažniausiai užduodami klausimai {#faq}

### Kaip pranešti apie narį ar žinutę?

Narys gali paspausti dešinįjį pelės klavišą ant žinutės ar profilio, pasirinkti „**Programėlės**“, tada „**Pranešti apie žinutę**“ arba „**Pranešti apie naudotoją**“. Taip pat gali naudoti informacinio skydelio mygtuką arba komandą `/report (member)` bet kuriame kanale: priežastis įrašoma lange.

### Kaip pridėti pranešimo mygtuką Discord serveryje?

Sukurkite [informacinį skydelį](./display.mdx) su `/display public` ir įjunkite funkciją „Pranešimai“. Po skydeliu pasirinktame kanale rodomas mygtukas „**Pranešti apie narį**“.

### Kur patenka pranešimai?

Jie siunčiami į Jūsų sukonfigūruotą pranešimų kanalą, o jei jo nėra, į Jūsų bendrą žurnalų kanalą. Šis kanalas turi būti skirtas tik moderatoriams ir administratoriams, kad pranešimai būtų tvarkomi tinkamai.

### Kuri rolė minima kiekvieno pranešimo metu?

Jūsų sukonfigūruota pranešimų rolė arba `@everyone`. Jei nieko nenustatyta, RaidProtect mini `@here`.

### Ar pranešantis narys sužino, kas buvo toliau?

Taip, pagal numatytuosius nustatymus: kai jo pranešimas išnagrinėjamas, jis gauna privačią žinutę. Taip pat galite nurodyti jam rezultatą ir moderatoriaus vardą arba nesiųsti nieko, per nustatymą [Pranešėjo pranešimas](#notify).

### Ar galima matyti pranešto nario ištrintas žinutes?

Taip, jei pranešama apie „**Žinutės serveryje**“: gijoje rodomos paskutinės kanalo žinutės, įskaitant ištrintas, ne senesnės nei 30 minučių (24 valandos [Premium](/premium) serveryje).

### Kaip apriboti melagingus pranešimus?

Nustatymas „**Melagingi pranešėjai**“ veikia narius, kurių pranešimai reguliariai atmetami. Nustatote ribą ir skaičiavimo langą, tada veiksmą: informuoti moderatorius, blokuoti pranešimus, skirti sankciją arba abu. Narį taip pat galite užblokuoti rankiniu būdu su [komanda `/block`](./utilities.mdx#block).

### Ar RaidProtect pranešimai nemokami?

Taip. Tik [patikima rolė](#trusted-role) ir žinučių atmintis, pailginta iki 24 valandų, skirtos [Premium](/premium) serveriams.
