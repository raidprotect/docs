---
title: Automod
description: "RaidProtect Automod nustato Discord AutoMod filtrus (paminėjimų šlamštas, šlamštas, pažymėti žodžiai) ir automatiškai pašalina sukčiavimo paveikslėlius, failus su draudžiamais plėtiniais ir nuorodas į kitus Discord serverius: kvietimus, persiųstas žinutes, kanalų ar renginių nuorodas ir serverių žymas."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect **Automod** sujungia filtrus, kurie nepageidaujamą turinį pašalina automatiškai, vos jis paskelbiamas. Kiekvienas filtras turi savo sankciją žinutės autoriui.

Filtrai rodomi tokia tvarka: Failai, Vaizdai, tada Kiti serveriai.

Kaip jį atidaryti:

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Automod**“.

<Settings start="automod" />

:::tip
Kol filtras išjungtas, apatinėje jo ekrano dalyje apie tai primenama: „**Filtras išjungtas**: aukščiau esančios taisyklės netaikomos“, su mygtuku „**Įjungti**“.
:::

## 🛡️ Discord filtrai {#discord}

**Discord filtrai** yra trys Discord AutoMod filtrai, nustatomi iš RaidProtect. Discord juos taiko pats: žinutė užblokuojama prieš išsiunčiant ir niekas jos nemato.

- **Paminėjimų šlamštas**: blokuoja žinutę, kuri vienu metu mini per daug narių ir rolių.
- **Šlamštas**: blokuoja žinutes, kurias Discord atpažįsta kaip šlamštą. Discord pats sprendžia, kas yra šlamštas.
- **Pažymėti žodžiai**: blokuoja žodžius iš sąrašų, kuriuos tvarko Discord.

Kad juos atidarytumėte, Automod spustelėkite „**Konfigūruoti**“ šalia „**Discord filtrai**“, tada pasirinkite filtrą. Kiekvienas filtras įjungiamas savo jungikliu. Niekada nenustatytas filtras pradeda išjungtas.

:::warning
RaidProtect reikia leidimo **Tvarkyti serverį**, kad galėtų kurti ir keisti Discord AutoMod taisykles.
:::

### Paminėjimų šlamštas {#discord-mentions}

- „**Paminėjimai žinutėje**“: pasirinkite daugiausia 5, 10, 15, 20, 30 arba 50 paminėjimų žinutėje (numatyta 20) arba spustelėkite „**Pasirinktinis**“ bet kuriam skaičiui nuo 1 iki 50. Kiekvienas narys ir kiekviena rolė skaičiuojami po kartą.
- „**Paminėjimų atakų aptikimas**“: Discord aptinka ir paminėjimus, siunčiamus serija per kelias žinutes. Jis įjungtas pagal numatytuosius nustatymus.

### Pažymėti žodžiai {#discord-words}

- „**Discord sąrašai**“: pažymėkite blokuotinus sąrašus, „**Keiksmažodžiai**“, „**Seksualinis turinys**“ ir „**Įžeidimai ir keiksmai**“. Paskutiniai du pažymėti pagal numatytuosius nustatymus.
- „**Leidžiami žodžiai**“: žodžiai, kurie niekada neblokuojami, net jei yra sąraše. Žodis eilutėje arba atskirti kableliais, ne daugiau kaip 60 simbolių žodžiui ir ne daugiau kaip 1 000 žodžių. Discord pakaitos simboliai `*` leidžiami.

### Bendri nustatymai {#discord-common}

Kiekvienas filtras turi savo nustatymus:

| Nustatymas | Poveikis |
|---|---|
| „**Išimtys**“ | Rolės (ne daugiau kaip 20) ir kanalai ar kategorijos (ne daugiau kaip 25), kuriuos filtras praleidžia. Kategorija apima visus savo kanalus. Discord neleidžia padaryti išimties vienam nariui. |
| „**Žinutė autoriui**“ | Žinutė, kurią Discord rodo užblokuotos žinutės autoriui. Palikite tuščią, kad nebūtų rodoma jokia. |
| „**Įspėjimo kanalas**“ | Kanalas, kuriame Discord paskelbia įspėjimą su užblokuota žinute. Be kanalo įspėjimo nėra. |
| „**Sankcija**“ | RaidProtect sankcija, taikoma, kai Discord užblokuoja žinutę: įspėjimas, timeout (numatyta 10 minučių), mute, jail, pašalinimas, softban arba blokavimas. „**Nėra, tik užblokuojama žinutė**“ nebaudžia. |

Pakeitimai siunčiami į Discord, kai išsaugote.

### Jau Discord sukurtos taisyklės {#discord-existing}

Discord priima tik po vieną kiekvieno tipo filtrą serveriui. Jei jau nustatėte kurį nors serverio nustatymuose, RaidProtect jį perima su jo nustatymais ir pavadinimu: jį keičia, niekada nepakeičia kitu.

## 🖼️ Sukčiavimo paveikslėliai {#images}

Filtras **Vaizdai** ištrina žinomus sukčiavimo paveikslėlius (kriptovaliutų sukčiavimą, netikrus giveaway, netikras kazino akcijas) ir baudžia jų autorių. Jis **įjungtas pagal numatytuosius nustatymus**, nieko nekonfigūruojant.

Visa informacija, sankcija ir paveikslėlių katalogas pateikiami puslapyje [Sukčiavimo paveikslėliai](./scam-images.md).

## 🔗 Kiti serveriai {#servers}

Filtras **Kiti serveriai** kontroliuoja viską, kas veda į kitus Discord serverius: **kvietimus**, **persiųstas žinutes**, **kanalų nuorodas** ir **renginių nuorodas**, taip pat Jūsų narių rodomas **serverių žymas**. Jis blokuoja chaotišką reklamą ir konkuruojančius ar kenkėjiškus serverius, nepaliesdamas Jūsų partnerių.

### Kaip tai veikia? {#servers-working}

Trys elgsenos nustatomos atskirai, kiekviena vienu iš šių režimų:

- „**Išjungta**“: niekas nefiltruojama.
- „**Juodasis sąrašas**“: sąraše esantys serveriai atmetami, kiti praleidžiami.
- „**Baltasis sąrašas**“: praleidžiami tik sąraše esantys serveriai, visi kiti atmetami.

| Elgsena | Kas vyksta, jei ji atmetama |
|---|---|
| **Kvietimas** | Žinutė su kvietimu ištrinama. Nuorodos su `ptb.` ir `canary.` taip pat skaičiuojamos, o kvietimai, paslėpti embed, komponente ar persiųstoje žinutėje, perskaitomi, kaip ir vėliau redaguotos žinutės. |
| **Persiųsta žinutė arba kanalo nuoroda** | Iš šio serverio persiųsta žinutė arba žinutė su nuoroda į vieną jo kanalą ar renginį ištrinama. |
| **Rodoma serverio žyma** | Narys patalpinamas į **karantiną** su [jail rolę](./sanctions.mdx#jail). Jis panaikinamas, vos narys pašalina žymą. |

Jūsų paties serveris praleidžiamas visada, su bet kuriuo jo kvietimu, o Jūsų komanda (leidimai **Tvarkyti serverį** arba **Tvarkyti žinutes**) niekada netaikoma. RaidProtect serverių kvietimai ir žymos taip pat visada praleidžiami.

### Konfigūracija {#servers-config}

1. Automod ekrane spustelėkite „**Konfigūruoti**“ šalia „**Kiti serveriai**“.
2. Įjunkite filtrą jungikliu viršuje dešinėje, tada kiekvienai elgsenai pasirinkite režimą.

<Settings start="serverRefs" />

#### Draugų ir grupių kvietimai <span className="badge-premium">Premium</span> {#servers-private}

Draugo ar privačios grupės kvietimas į jokį serverį nevedo. Ekrano [sąrašai](#servers-lists) apačioje parinkiklis „**Draugų ir grupių kvietimai**“ atskirai nustato jų likimą, kai tik režimas „**Kvietimas**“ nėra ties „**Išjungta**“:

- „**Sekti sąrašą**“ *(numatytoji)*: juodajame sąraše jie praleidžiami, baltajame ištrinami.
- „**Visada leidžiami**“: priimami nepriklausomai nuo sąrašo.
- „**Visada šalinami**“: ištrinami nepriklausomai nuo sąrašo.

Be Premium jie visada seka sąrašą.

:::tip
Jei išeinate iš filtro ekrano, kurį pakeitėte neįjungę, RaidProtect pasiūlo jį įjungti prieš išeinant („**Palikti išjungtą**“ pažymėta iš anksto).
:::

### Sankcija {#servers-sanction}

Kiekviena atmesta žinutė ištrinama. Lauke „**Ištrintų žinučių sankcija**“ papildomai pasirinkite jos autoriui skirtą sankciją arba „**Tik žinutės ištrynimas**“. Timeout, mute, jail ar užblokavimo atveju pasirinkite ir jo trukmę.

Sankcija taikoma ne dažniau kaip kartą per minutę vienam nariui: narys, kuris iš eilės įklijuoja kelis kvietimus, baudžiamas tik vieną kartą.

Jei [Discord AutoMod](./anti-spam.mdx#automod) žinutę jau užblokavo, ištrinti nėra ko: savo sankciją taikome tik tada, kai ji griežtesnė už Discord sankciją.

### Išimtys {#servers-ignored}

Ekrane „**Išimtys**“ surinkta tai, ką filtras visada praleidžia, daugiausia 25 kiekviename parinkiklyje:

- „**Ignoruojami kanalai ir kategorijos**“: pavyzdžiui, Jūsų partnerysčių kanalas. Jokia šių kanalų, jų gijų ar šių kategorijų kanalų žinutė neištrinama ir nebaudžiama. Taip pat galima pasirinkti skelbimų kanalus ir forumus.
- „**Ignoruojamos rolės**“: nė viena nario, turinčio vieną iš šių rolių, žinutė neištrinama ir nebaudžiama.
- „**Ignoruojami nariai**“: nė viena šių narių žinutė neištrinama ir nebaudžiama. Patogu Jūsų komandos nariui, kuris skelbia partnerių kvietimus neturėdamas leidimo Tvarkyti žinutes.

Rodomos **serverio žymos** kontrolė ignoruojamuose kanaluose lieka aktyvi: ji taikoma nariui, o ne kanalui, kuriame jis rašo.

### Serverių sąrašai {#servers-lists}

Sąrašai turi savo ekraną: filtro ekrane spustelėkite „**Konfigūruoti**“ šalia „**Sąrašai**“. Jame iš viršaus į apačią surinkti juodasis sąrašas ir du jo jungikliai, baltasis sąrašas ir du jo jungikliai, o tada [draugų ir grupių kvietimai](#servers-private).

Kiekvienas sąrašas turi savo parinkiklį, „**Juodasis sąrašas**“ ir „**Baltasis sąrašas**“, su jame esančių serverių skaičiumi. Antrasis parinkiklis rodo sąrašo tęsinį po 25 serverių.

1. Sąrašo parinkiklyje pasirinkite „**Pridėti serverių**“.
2. Įklijuokite vieną ar kelis dar galiojančius kvietimus (pvz., `discord.gg/pavyzdys`), atskirtus kableliais, tarpais ar eilučių lūžiais: iš jų perskaitomas kiekvieno serverio pavadinimas ir identifikatorius. Vien identifikatorius nepriimamas. Netinkamas ar pasibaigęs kvietimas nurodomas netrukdant kitiems.

Jau esantis serveris tiesiog pakeičia sąrašą. Norėdami pašalinti serverius, pažymėkite juos jų sąrašo parinkiklyje.

**Ribos:** 25 serveriai viename sąraše, 50 viename sąraše su [Premium](/lt/premium). Be Premium antrasis parinkiklis pilkas ir skelbia papildomas 25 vietas; serveris, grįžtantis į nemokamą planą, išlaiko savo įrašus.

#### Sąrašų jungikliai {#servers-switches}

Keturi jungikliai papildo sąrašus neužimdami juose vietos. Kiekvienas skaitomas kaip sąrašo įrašas: „**Įtraukti**“ jį prideda, „**Pašalinti**“ jį išima. Po juoduoju sąrašu:

- „**18+ serveriai**“: atmeta kvietimus į serverį, kurį Discord pažymi kaip 18+.
- „**Serveriai, turintys mažiau nei 1 000 narių**“: atmeta kvietimus į mažus serverius.

Po baltuoju sąrašu:

- „**Patvirtinti serveriai**“: priima kvietimus į Discord patvirtintą serverį (prekių ženklų, leidėjų, kūrėjų) ir oficialius Discord serverius, pavyzdžiui, Discord Town Hall ir Discord Developers.
- „**Serveriai, turintys daugiau nei 10 000 narių**“: priima kvietimus į didelius serverius.

Juodojo sąrašo jungikliai naudingi tik tada, kai „**Kvietimas**“ nustatytas į juodąjį sąrašą, o baltojo sąrašo jungikliai tik tada, kai į baltąjį sąrašą (patvirtinti serveriai galioja ir kitoms elgsenoms, nustatytoms į baltąjį sąrašą). Jungiklis be poveikio tai nurodo po savo pavadinimu. Persiųstos žinutės, kanalų nuorodos ir žymės turi tik serverio identifikatorių: narių ribos ir 18+ jų neliečia. Jūsų serveris ir RaidProtect serveriai praleidžiami visada.

Su [Premium](/lt/premium) abi narių ribas galima pritaikyti: mygtukas „**Konfigūruoti**“ pakeičia „**Įtraukti**“ ir atidaro langą, kuriame pažymite jungiklį ir įvedate narių skaičių (iki 1 000 000). Palikus tuščią, riba grįžta į numatytąją reikšmę: 1 000 mažiems serveriams ir 10 000 dideliems.

:::tip
Jei norite leisti tik partnerių kvietimus, nustatykite „**Kvietimas**“ į „**Baltasis sąrašas**“ ir pridėkite partnerius į baltąjį sąrašą. Tuščias baltasis sąrašas atmeta visus kvietimus į kitus serverius.
:::

### Žurnalai {#servers-logs}

Kiekviena sankcija ir kiekvienas karantinas įrašomi į Jūsų [moderavimo žurnalus](./moderation.mdx#logs), nurodant atitinkamą serverį ir kanalą. Be sankcijos ištrinta žinutė („**Tik žinutės ištrynimas**“) taip pat įrašoma. Sankcijos rodomos [sankcijų istorijoje](./sanctions.mdx) su priežastimis „Atmestas kvietimas į serverį“, „Atmestas draugo ar grupės kvietimas“ (Premium), „Atmesta persiųsta žinutė, kanalo ar įvykio nuoroda iš serverio“ arba „Atmesta serverio žyma“.

## 📎 Failų plėtiniai {#files}

Filtras **Failų plėtiniai** ištrina failus, kurių plėtinys draudžiamas. Galite blokuoti tam tikrus plėtinius (juodasis sąrašas) arba leisti tik tam tikrus (baltasis sąrašas), visame serveryje arba kanalas po kanalo. Jūsų komanda (leidimai **Tvarkyti serverį** arba **Tvarkyti žinutes**) niekada netaikoma.

Persiųstos žinutės failai taip pat skaičiuojami, o gija laikosi savo kanalo taisyklių.

### Konfigūracija {#files-config}

1. Automod ekrane spustelėkite „**Konfigūruoti**“ šalia „**Failai**“ (filtras Failų plėtiniai).
2. Įjunkite filtrą jungikliu viršuje dešinėje.
3. Skiltyje „**Visas serveris**“ pasirinkite režimą: „**Išjungta**“, „**Juodasis sąrašas**“ arba „**Baltasis sąrašas**“.
4. Pažymėkite **grupes** (Vykdomieji, Vaizdai, Vaizdo įrašai, Garso failai, Archyvai, Dokumentai) ir (arba) įveskite kitus plėtinius, atskirtus kableliais, pavyzdžiui, `exe, msi`. Taškas nebūtinas. Viena taisyklė priima ne daugiau kaip 50 laisvų plėtinių, be grupių.

<Settings start="files" />

:::warning
Baltasis sąrašas be plėtinių nepriima jokio failo: kiekvienas išsiųstas failas ištrinamas.
:::

### Taisyklės pagal kanalą ir kategoriją {#files-channels}

Parinkiklyje „**Pridėti, keisti ar pašalinti kanalą**“ pasirinkite „**Pridėti kanalą**“, kad suteiktumėte taisyklę kanalui, gijai ar kategorijai, arba jau nustatytą kanalą, kad pakeistumėte jo taisyklę. Norėdami pašalinti taisyklę, pasirinkite režimą „**Ištrinti**“. Kategorijos taisyklė galioja visiems jos kanalams.

Taisyklės sumuojasi, išskyrus plėtinį, kurį įvardija kelios taisyklės: sprendžia **tiksliausia** taisyklė (kanalas, tada kategorija, tada serveris). Pavyzdžiui, kanale leidžiamas `.exe` praeina nepaisant serverio juodojo sąrašo. Plėtinys, kurio nė viena taisyklė neįvardija, praeina pro visas taisykles.

| | Nemokamai | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Taisyklės pagal kanalą** | 1 (pirmasis nustatytas kanalas) | 20 kanalų ar kategorijų |
| **Kategorijos taisyklė** | Ne | Taip |

Be Premium perteklinės taisyklės išsaugomos, bet neveikia.

### Sugadinti failai {#files-disguised}

Failas, pervadintas taip, kad atrodytų kaip paveikslėlis ar vaizdo įrašas (`.exe`, pervadintas į `.png`), atpažįstamas: Discord negali jo perskaityti kaip tikro paveikslėlio. Baltasis sąrašas jį atmeta visada. Parinktis „**Visada atmesti sugadintus failus**“ jį ištrina ir visuose kanaluose, net be baltojo sąrašo.

### Sankcija {#files-sanction}

Kiekvienas atmestas failas ištrinamas kartu su žinute. Lauke „**Ištrintų žinučių sankcija**“ papildomai pasirinkite jos autoriui skirtą sankciją arba „**Tik žinutės ištrynimas**“. Sankcija taikoma ne dažniau kaip kartą per minutę vienam nariui.

Kiekviena ištrinta žinutė įrašoma į Jūsų [moderavimo žurnalus](./moderation.mdx#logs), nurodant failą, kanalą ir kaltą plėtinį. Sankcijos rodomos [sankcijų istorijoje](./sanctions.mdx) su priežastimi „Failas su atmestu plėtiniu“.

### Išimtys {#files-ignored}

Ekrano apačioje spustelėkite „**Keisti**“ šalia „**Išimtys**“, kad pasirinktumėte roles ir narius, kurių failai praleidžiami visada, daugiausia 25 kiekviename parinkiklyje. Kanalui geriau suteikite [jo paties taisyklę](#files-channels).

## Dažniausiai užduodami klausimai {#faq}

### Ar mano partneriai vis dar gali dalytis savo kvietimu?

Taip. Pridėkite juos į filtro Kiti serveriai baltąjį sąrašą arba nepalikite jų juodajame sąraše. Taip pat galite [ignoruoti kanalą](#servers-ignored), kuriame skelbiate partnerystes.

### Kas nutinka, kai narys pašalina atmestą žymą?

Jo karantinas panaikinamas automatiškai.

### Ar moderatoriai filtruojami?

Ne. Nariams, turintiems leidimą Tvarkyti serverį ar Tvarkyti žinutes, filtras Kiti serveriai niekada netaikomas.
