---
title: Automod
description: "RaidProtect Automod nustato Discord AutoMod (paminėjimų šlamštas, šlamštas, pažymėti žodžiai, jūsų pačių žodžiai, regex, paruoštos taisyklės ir narių vardai), analizuoja nuorodas ir automatiškai pašalina sukčiavimo paveikslėlius, failus su draudžiamais plėtiniais ir nuorodas į kitus Discord serverius: kvietimus, persiųstas žinutes, kanalų ar renginių nuorodas ir serverių žymas."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect **Automod** sujungia filtrus, kurie nepageidaujamą turinį pašalina automatiškai, vos jis paskelbiamas. Kiekvienas filtras turi savo sankciją žinutės autoriui.

Filtrai rodomi tokia tvarka: Vaizdai, Failai, Nuorodos, Žinutės, Kiti serveriai, Narių profiliai, tada Discord filtrai.

Kaip jį atidaryti:

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Automod**“.

<Settings start="automod" />

:::tip
Kol filtras išjungtas, apatinėje jo ekrano dalyje apie tai primenama: „**Filtras išjungtas**: aukščiau esančios taisyklės netaikomos“, su mygtuku „**Įjungti**“.
:::

## 🖼️ Sukčiavimo paveikslėliai {#images}

Filtras **Vaizdai** ištrina žinomus sukčiavimo paveikslėlius (kriptovaliutų sukčiavimą, netikrus giveaway, netikras kazino akcijas) ir baudžia jų autorių. Jis **įjungtas pagal numatytuosius nustatymus**, nieko nekonfigūruojant.

Visa informacija, sankcija ir paveikslėlių katalogas pateikiami puslapyje [Sukčiavimo paveikslėliai](./scam-images.md).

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

## 🌐 Nuorodos {#links}

Ekrane **Nuorodos** surinkta viskas, kas susiję su žinutėse paskelbtomis nuorodomis: jų blokavimas, analizė, kvietimų rūšiavimas ir vienas bendras leidžiamų domenų sąrašas.

Yra du būdai:

- **[Blokuoti nuorodas](#links-block)**: atmetamos visos nuorodos, išskyrus tas, kurias leidžiate.
- **[Analizuoti nuorodas](#links-scan)**: nuorodos praleidžiamos, o RaidProtect ištrina tik tas, kurios kelia problemų.

Galite įjungti abu: tada analizė tikrina tai, ką blokavimas praleidžia (išimtas roles ir kanalus, leidžiamus domenus).

Norėdami jį atidaryti, Automod spustelėkite „**Konfigūruoti**“ šalia „**Nuorodos**“.

<Settings start="links" />

### Blokuoti nuorodas {#links-block}

Discord dar prieš išsiunčiant atmeta kiekvieną žinutę, kurioje yra nuoroda, išskyrus nuorodas į jūsų [leidžiamus domenus](#links-domains). Tai [paruošta taisyklė](#rules-catalog) „**Nuorodos**“ iš skilties Žinutės: jos nustatymai tokie patys (išimtys, žinutė autoriui, sankcija), o į Discord ji išsiunčiama, kai spustelite „**Išsaugoti**“.

GIF iš Discord parinkiklio laikomas nuoroda. Kad GIF būtų praleidžiami, pridėkite `tenor.com` prie leidžiamų domenų.

### Nuorodų analizė {#links-scan}

RaidProtect seka kiekvieną paskelbtą nuorodą iki galutinio adreso, net jei ji sutrumpinta ar parašyta be `https://`, ir palygina ją su kenkėjiškų svetainių sąrašais. Redaguotos žinutės taip pat tikrinamos. Pagal numatytuosius nustatymus analizė išjungta:

1. Ekrane Nuorodos spustelėkite „**Konfigūruoti**“ šalia „**Nuorodų analizė**“.
2. Įjunkite ją jungikliu viršuje dešinėje.
3. Skiltyje „**Ištrinamos nuorodos**“ pažymėkite, ką RaidProtect turi ištrinti.
4. Skiltyje „**Veiksmas**“ pasirinkite, kas vyksta toliau.

<Settings start="linkScan" />

| Nuorodos tipas | Kas jam priklauso | Iš pradžių |
| --- | --- | --- |
| **Pavojingos nuorodos** | Phishing, sukčiavimas, virusai arba IP logger, kuris įrašo narių IP adresus. | Ištrinamos |
| **Įtartinos nuorodos** | Imituoja žinomą svetainę arba neįprastai nukreipia. Įrodymų nėra: svetainė gali būti sąžininga. | Apie jas perspėjama |
| **Suaugusiųjų svetainės** | Pornografija ir erotika. | Praleidžiamos |
| **Šokiruojančios svetainės (gore)** | Tikras smurtas, sužalojimai. | Praleidžiamos |
| **Azartiniai lošimai** <span className="badge-premium">Premium</span> | Internetiniai kazino ir lažybos. | Praleidžiami |
| **Pažinčių svetainės** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic ir kitos pažinčių svetainės. | Praleidžiamos |
| **Piratavimas** <span className="badge-premium">Premium</span> | Filmai, serialai, žaidimai ir programinė įranga, dalijami neteisėtai. | Praleidžiama |
| **Sutrumpintos nuorodos ir nukreipimai** <span className="badge-premium">Premium</span> | bit.ly ir panašios arba nuoroda, vedanti į kitą svetainę. | Praleidžiamos |

Apie pavojingą ar įtartiną nuorodą, kurios žymėjimą nuimate, jūsų komanda vis tiek perspėjama. Suaugusiųjų svetainės ir šokiruojančios svetainės lieka leidžiamos 18+ kanaluose. Sutrumpinta nuoroda visada sekama iki galo: jei ji veda į pavojingą svetainę, ji laikoma pavojinga nuoroda, net ir be Premium.

### Veiksmas {#links-action}

Veiksmas galioja visoms pažymėtoms nuorodoms:

- „**Tik žinutės ištrynimas**“: žinutė dingsta, sankcija netaikoma.
- „**Ištrinti ir siųsti perspėjimą**“: žinutė dingsta, o jūsų komanda sankciją pasirenka [perspėjime](#links-alerts).
- **Sankcija**: žinutė dingsta, o jos autorius automatiškai nubaudžiamas jūsų pasirinktam laikui. Narys gauna daugiausia vieną sankciją per minutę.

Ištrintos žinutės autorius apie tai informuojamas kanale trumpa žinute, kuri ištrinama po 8 sekundžių. Ją galite išjungti skiltyje „**Perspėjimai**“.

### Perspėjimai {#links-alerts}

Kiekvienas perspėjimas yra [pranešimas](./reports.md): jame rodoma nuoroda, adresas, į kurį ji veda, ir priežastis. Jūsų komanda jį perima, pasirenka sankciją, ištrina žinutę mygtuku „**Ištrinti žinutę**“ arba ateityje praleidžia svetainę mygtuku „**Leisti šį domeną**“.

Žinutei ištrinti reikia leidimo **Tvarkyti žinutes**, o domenui leisti reikia leidimo **Tvarkyti serverį**.

Perspėjimai ateina į jūsų [pranešimų kanalą](./reports.md#config-channel), o jei jo neturite, į moderavimo žurnalus. Spustelėkite „**Keisti**“ šalia „**Perspėjimai**“, kad pasirinktumėte kitą kanalą, paminėtiną rolę arba nieko neminėtumėte. Paminėjimas siunčiamas ne dažniau kaip kas 5 minutes.

### Leidžiami domenai {#links-domains}

Vienas sąrašas galioja ir blokavimui, ir analizei, įskaitant subdomenus. Domenus rašykite taip: `pavyzdys.lt`, po vieną eilutėje arba atskirtus kableliais. Kiekvienas pakeitimas pritaikomas iš karto.

Leidžiamo domeno analizė niekada neištrina. Jei jis yra kenkėjiškų svetainių sąraše, gaunate perspėjimą. Jei jis nukreipia į kitą svetainę, tikrinama būtent ji.

**Ribos:** 25 domenai, 100 su [Premium](/lt/premium).

### Kvietimai {#links-invites}

Discord kvietimai nustatomi skiltyje [Kiti serveriai](#servers), o ekranas Nuorodos primena, kas su jais vyksta. Kai įjungta „**Blokuoti nuorodas**“:

- jei Kiti serveriai juos rūšiuoja pagal sąrašą, blokavimas juos praleidžia ir sprendžia jūsų sąrašai;
- kitu atveju jie blokuojami kaip ir kitos nuorodos.

Parinktis „**Blokuoti ir kvietimus**“ taisyklėje Nuorodos atmeta juos visus, net tuos, kuriuos priima jūsų sąrašai.

### Išbandyti nuorodą {#links-test}

Analizės ekrano apačioje spustelėkite „**Išbandyti nuorodą**“ ir įklijuokite adresą: RaidProtect patikrina, kur jis veda, ir pasako, ką su juo darytų, nieko neištrindamas.

### Išimtys {#links-ignored}

Pagal numatytuosius nustatymus analizė netikrina nei jūsų komandos (leidimai **Tvarkyti serverį** arba **Tvarkyti žinutes**), nei botų. Skiltyje „**Išimtys**“ galite juos įtraukti, išskyrus serverio savininką, ir pasirinkti kanalus, roles bei narius, kurių nuorodos visada praleidžiamos. Botas niekada nebaudžiamas, ištrinama tik jo žinutė.

### Išplėstiniai nustatymai <span className="badge-premium">Premium</span> {#links-advanced}

Su [Premium](/lt/premium) kiekvienas nuorodų tipas turi savo veiksmą: perspėti, ištrinti, ištrinti ir perspėti arba ištrinti ir nubausti. Taip pat pasirenkate temas, leidžiamas 18+ kanaluose.

## ✉️ Žinutės {#rules}

Taisyklės **Žinutės** blokuoja žinutėse žodžius, regex arba paruoštas RaidProtect [taisykles](#rules-catalog). Kaip ir [Discord filtrai](#discord), jos veikia per Discord AutoMod: žinutė užblokuojama dar prieš ją išsiunčiant.

Discord priima tik 6 žodžių taisykles viename serveryje. RaidProtect sutalpina į jas visas jūsų taisykles, iki **25 taisyklių**: „**Vietos Discord**“ rodo, kiek iš 6 yra užimta, įskaitant kitų administratorių ar kitų botų taisykles. Su [Premium](/lt/premium) netelpančias taisykles RaidProtect [taiko pats](#rules-raidprotect).

Kad jas atidarytumėte, Automod spustelėkite „**Konfigūruoti**“ šalia „**Žinutės**“.

<Settings start="contentRules" />

### Taisyklės pridėjimas {#rules-add}

Meniu „**Pridėti taisyklę…**“ pasirinkite taisyklės tipą:

| Tipas | Ką taisyklė blokuoja |
| --- | --- |
| **Žodžių sąrašas** | Žinutes, kuriose yra bent vienas iš žodžių. Vienas žodis ar posakis eilutėje, kiekvienas ne ilgesnis nei 60 simbolių, iš viso ne daugiau kaip 1 000 žodžių. Tinka Discord pakaitos simboliai: `žodis*` blokuoja tai, kas prasideda „žodis“, `*žodis*` viską, kas tai turi. |
| **Regex** | Žinutes, kuriose bent viena regex randa atitikmenį. Viena regex eilutėje, ne daugiau kaip 10, kiekviena ne ilgesnė nei 260 simbolių, Discord dialektu (Rust): be žvilgsnio į priekį ar atgal ir be atgalinių nuorodų. Regex, kurios Discord nepriimtų, pažymima prieš išsaugant, nurodant probleminę vietą. Tik patyrusiems: blogai parašyta regex blokuoja įprastas žinutes. Pirmiausia išbandykite ją [regex101](https://regex101.com/?flavor=rust). |
| **Paminėjimai** | Žinutėje parašytus narių ir rolių paminėjimus: visus, išskyrus pasirinktus, arba tik pasirinktus (daugiausia 25 nariai ir 25 rolės). Atsakymo pingas visada praeina, o `@everyone` ir `@here` neliečiami. |
| **Paruošta taisyklė** | Žr. [Paruoštos taisyklės](#rules-catalog). |

Žodžių taisyklei galima pridėti ir regex, ir atvirkščiai: jos ekrane yra eilutė „**Blokuojami žodžiai**“ ir eilutė „**Regex**“, o žinutę ji blokuoja, vos kuri nors iš jų ką nors randa. Rekomenduojama nurodyti blokuotinos žinutės **pavyzdį**: žr. [Patikros](#rules-checks).

Serveryje gali būti ne daugiau kaip 25 žinučių taisyklės. Norėdami pridėti dar vieną, ištrinkite kokią nors kitą.

### Paruoštos taisyklės {#rules-catalog}

Šias taisykles RaidProtect parašo ir prižiūri už jus:

| Taisyklė | Ką ji blokuoja |
| --- | --- |
| **Įprastieji emoji** | Unicode emoji (😀, 🎉…), įskaitant vėliavas. Pasirinktiniai serverių emoji praeina, kaip ir tie, kuriuos pridedate skiltyje „**Leidžiami emoji**“. |
| **Leidžiamos abėcėlės** | Žinutes, parašytas kita abėcėle nei pasirinktos (lotynų, kirilica, graikų, hebrajų, arabų, korėjiečių, japonų, kinų, tajų, indų). Skaitmenys, skyrybos ženklai ir emoji visada praeina. |
| **Zalgo** | Tekstą, perkrautą vienas ant kito sukrautais diakritiniais ženklais, kuris išlenda ant gretimų žinučių. |
| **Nematomi simboliai** | Nematomus tarpus, naudojamus filtrams apeiti ar tuščioms žinutėms siųsti. |
| **Nuorodos** | Žinutes, kuriose yra nuoroda, įskaitant paslėptas nuorodas ir be `https://` parašytas nuorodas į sukčių dažniausiai naudojamus domenų galūnes (`.top`, `.cfd`, `.sbs`, `.xin`…). Ji įjungiama ir ekrane [Nuorodos](#links-block) bei paiso jūsų [leidžiamų domenų](#links-domains). |
| **Kvietimai** | Visus Discord kvietimus, išskyrus pasirinktinį jūsų serverio adresą. Ji įjungiama ir režimu „**Visi atmesti**“ skiltyje [Kiti serveriai](#servers-working). |
| **Formatavimas** | Pasirinktą formatavimą: didelės antraštės, smulkus tekstas, citatos, sąrašai, kodo blokai, spoileriai, paslėptos nuorodos. |

Kai taisyklė turi naują versiją, tai parodo jos eilutė „**Versija**“. Be Premium spustelėkite „**Atnaujinti**“. Su [Premium](/lt/premium) ji pati pereina prie naujausios versijos.

### Taisyklės nustatymai {#rules-settings}

Spustelėkite taisyklę skiltyje „**Keisti taisyklę…**“, kad nustatytumėte:

| Nustatymas | Poveikis |
| --- | --- |
| „**Leidžiami žodžiai ir išimtys**“ | Leidžiami žodžiai niekada nesuaktyvina taisyklės, net jei juose yra užblokuotas žodis: daugiausia 100, kiekvienas ne ilgesnis nei 60 simbolių, tinka pakaitos simboliai `*`. Taisyklės Zalgo, Nematomi simboliai ir Formatavimas jų neturi. Išimtys yra rolės ir kanalai ar kategorijos (daugiausia po 25), kurių žinutės praeina. Kategorija apima visus savo kanalus. Discord priima 20 rolių vienoje taisyklėje: jei jų daugiau, taisyklę turi [taikyti RaidProtect](#rules-raidprotect). Vienam nariui išimties padaryti negalima. |
| „**Pavadinimas, žinutė ir priežastis**“ | Taisyklės pavadinimas, žinutė, rodoma užblokuotos žinutės autoriui vietoj Discord žinutės, ir priežastis, pridedama prie sankcijų. Atskira taisyklės žinutė užima vieną iš 6 Discord taisyklių, kuria dalijamasi tik su taisyklėmis, turinčiomis tą pačią žinutę. |
| „**Sankcija**“ | RaidProtect sankcija, skiriama, kai taisyklė užblokuoja žinutę. Nauja taisyklė pradeda nuo 10 minučių laikino apribojimo. „**Nėra, tik užblokuojama žinutė**“ nebaudžia. Jei kelios taisyklės blokuoja tą pačią žinutę, taikoma sunkiausia sankcija. |
| „**Pavyzdžiai**“ | Žinutės, kurias taisyklė turi užblokuoti, ir kitos, panašios, kurias ji turi praleisti. Daugiausia 10 kiekviename sąraše. Kai praleistina žinutė užblokuojama, ekranas nurodo žodį arba regex, dėl kurio taip nutiko. |

Po taisyklės aprašu viena eilutė nurodo, kur veikia taisyklė: „**Discord, taisyklė „Žinutės“**“, „**RaidProtect**“ su Premium arba „**Netaikoma**“ su priežastimi (6 Discord taisyklės užpildytos, per daug išimčių, šablonas, kurio Discord negali perskaityti).

Kai 6 Discord taisyklės užpildytos, vietos atitenka seniausioms taisyklėms. Be Premium sąrašas tai parodo: išjunkite taisyklę, kuri gali palaukti, ir jos vieta išsaugant pereis kitai. Jei perimta taisyklė nerado vietos, ekranas įspėja, kad originalas bus ištrintas iš Discord be pakaitalo: atlaisvinkite jai vietos arba pašalinkite ją, kad išsaugotumėte originalą.

### RaidProtect taikomos taisyklės <span className="badge-premium">Premium</span> {#rules-raidprotect}

Su [Premium](/lt/premium) taisyklę, kuri netelpa Discord, taiko RaidProtect su tais pačiais žodžiais, tomis pačiomis išimtimis ir ta pačia sankcija. Taip nutinka, kai:

- 6 Discord žodžių taisyklės užpildytos;
- taisyklė daro išimtį daugiau nei 20 rolių;
- Discord negali perskaityti jos šablono;
- [profilio taisyklė](#profile-raidprotect) turi savo išimčių arba serverio profilio taisyklė priklauso administratoriui ar kitam botui.

Discord užblokuoja žinutę prieš ją išsiunčiant. RaidProtect ją ištrina iškart po išsiuntimo ir tikrina taip pat pakeistas žinutes. Narių, turinčių leidimą **Administratorius** arba **Tvarkyti serverį**, taisyklės niekada neliečia, kaip ir Discord atveju.

„**Vykdymo biudžetas**“ sąrašo viršuje rodo, kokią dalį šios taisyklės jau naudoja. Taisyklė, dėl kurios jis būtų viršytas, atmetama: supaprastinkite ją arba išjunkite kitą. Jei taisyklę tikrinti tampa per sunku, RaidProtect ją išjungia ir tai nurodoma jos ekrane: pakeiskite jos šabloną, kad ji vėl veiktų.

Jei serveris netenka Premium, šios taisyklės išsaugomos, bet nebetaikomos.

### Patikros prieš išsaugant {#rules-checks}

Prieš išsaugodamas RaidProtect išbando kiekvieną taisyklę:

- jos pavyzdžiai pakartojami po kiekvieno pakeitimo: ji turi užblokuoti blokuotinas žinutes ir praleisti kitas;
- ji išbandoma su įprastomis žinutėmis ir slapyvardžiais keliomis kalbomis. Jei ji užblokuotų pastebimą jų dalį, RaidProtect įspėja jus su pavyzdžiais, o viršijus ribą atsisako ją išsaugoti;
- taisyklė, kuri užblokuotų visas žinutes arba jau egzistuoja kaip dublikatas, atmetama.

Taisyklė, kurią reikia pataisyti, neleidžia išsaugoti: ekranas nurodo, kuri ir kodėl.

### Išsaugojimas {#rules-save}

Jūsų pakeitimai laukia, kol spustelėsite „**Išsaugoti**“: tada jie vienu kartu išsiunčiami į Discord. „**Atmesti pakeitimus**“ grąžina paskutinę išsaugotą versiją. Automod ekranas primena neišsaugotus pakeitimus ir kas juos atliko.

:::warning
RaidProtect reikia leidimo **Tvarkyti serverį**, kad sukurtų savo AutoMod taisykles, ir **Laikinai apriboti narius**, kad skirtų laikinus apribojimus.
:::

### Kitų administratorių taisyklės {#rules-adopt}

RaidProtect nekeičia žodžių taisyklių, kurias sukūrė administratorius ar kitas botas. Jos išvardytos skiltyje „**Kitų administratorių taisyklės**“.

Pasirinkite vieną skiltyje „**Perimti taisyklę…**“, kad valdytumėte ją per RaidProtect: ji tampa viena taisykle su savo žodžiais, regex, išimtimis ir žinute, o originalas ištrinamas, kai sukuriamos RaidProtect taisyklės.

## 🔗 Kiti serveriai {#servers}

Filtras **Kiti serveriai** kontroliuoja viską, kas veda į kitus Discord serverius: **kvietimus**, **persiųstas žinutes**, **kanalų nuorodas** ir **renginių nuorodas**, taip pat Jūsų narių rodomas **serverių žymas**. Jis blokuoja chaotišką reklamą ir konkuruojančius ar kenkėjiškus serverius, nepaliesdamas Jūsų partnerių.

### Kaip tai veikia? {#servers-working}

Trys elgsenos nustatomos atskirai, kiekviena vienu iš šių režimų:

- „**Išjungta**“: niekas nefiltruojama.
- „**Juodasis sąrašas**“: sąraše esantys serveriai atmetami, kiti praleidžiami.
- „**Baltasis sąrašas**“: praleidžiami tik sąraše esantys serveriai, visi kiti atmetami.
- „**Visi atmesti**“, tik kvietimams: Discord atmeta kiekvieną kvietimą dar prieš išsiunčiant, neatsižvelgdamas į jūsų sąrašus. Tai [paruošta taisyklė](#rules-catalog) „**Kvietimai**“.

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

## 👤 Narių profiliai {#profile}

**Narių profilių** taisyklės aptinka vardus, kurie kelia problemų: simbolius, kuriais vardas iškeliamas į narių sąrašo viršų, stilizuotas raides, kitas abėcėles arba jūsų pasirinktus žodžius ir regex. Narys **patalpinamas į Discord karantiną**: kol vardas atitinka, jis negali rašyti, reaguoti ar jungtis prie balso kanalo. Karantinas panaikinamas, vos narys pakeičia vardą.

Discord priima tik **vieną profilio taisyklę viename serveryje**, ne daugiau kaip su 10 regex ir 1 000 žodžių. RaidProtect sutalpina į ją visas jūsų profilio taisykles, iki **10 taisyklių**: „**Discord profilio taisyklė**“ rodo užimtą vietą. Su [Premium](/lt/premium) netelpančias taisykles RaidProtect [taiko pats](#profile-raidprotect).

Kad jas atidarytumėte, Automod spustelėkite „**Konfigūruoti**“ šalia „**Narių profiliai**“.

<Settings start="profileRules" />

### Taisyklės pridėjimas {#profile-add}

Meniu „**Pridėti taisyklę…**“ pasirinkite taisyklės tipą:

| Tipas | Ką taisyklė aptinka |
| --- | --- |
| **Žodžių sąrašas** | Vardus, kuriuose yra bent vienas iš žodžių. Tie patys apribojimai ir tie patys pakaitos simboliai kaip [žinutėms](#rules-add). |
| **Regex** | Vardus, kuriuose bent viena regex randa atitikmenį. Ne daugiau kaip 10, Discord dialektu. |
| **Hoisting** | Vardus, prasidedančius simboliu (`!`, `.`, `(`…), kad patektų į narių sąrašo viršų. |
| **Specialieji simboliai varde** | Vardus su stilizuotomis raidėmis (𝓐, Ⓐ, Ａ, ᴀ), kurie išvengia paieškos ir filtrų. |
| **Leidžiamos abėcėlės varde** | Vardus, parašytus kita abėcėle nei pasirinktos (lotyniška, kirilica, graikų, hebrajų, arabų, korėjiečių, japonų, kinų, tajų, indų). Skaičiai, skyrybos ženklai ir emoji visada praeina. |

Paskutinės trys yra paruoštos taisyklės, kurias RaidProtect prižiūri taip pat kaip [žinučių](#rules-catalog) taisykles.

### Išimtos rolės ir pervadinimo rolė {#profile-common}

Du nustatymai galioja visoms jūsų profilio taisyklėms. Jie pasirenkami ekrano „**Narių profiliai**“ viršuje:

| Nustatymas | Poveikis |
| --- | --- |
| „**Rolės su išimtimi**“ | Jų nariai niekada nepatalpinami į karantiną dėl vardo. Daugiausia 20 rolių. |
| „**Pervadinimo rolė**“ | Suteikiama nariams karantine ir pašalinama, vos vardas pataisomas. Turėdami leidimą **Keisti slapyvardį**, jie gali patys pataisyti vardą. „**Sukurti man vieną**“ sukuria rolę, turinčią tik šį leidimą. |

:::warning
Kad suteiktų pervadinimo rolę, RaidProtect reikia leidimo **Valdyti roles**, o jo rolė turi būti aukščiau už pervadinimo rolę. Rolė, turinti moderavimo leidimų arba valdoma integracijos, niekada nesuteikiama. Ekranas įspėja, jei yra problema.
:::

### Taisyklės nustatymai {#profile-settings}

Spustelėkite taisyklę skiltyje „**Keisti taisyklę…**“, kad nustatytumėte jos pavadinimą, priežastį, leidžiamus žodžius ir, jei tai žodžių ar regex taisyklė, pavyzdžius. Žodžių ar regex taisyklė gali skirti ir „**Papildomą sankciją**“ be karantino, o priežastis nurodoma kaip pagrindas. „**Nėra, tik karantinas**“ neskiria sankcijos. Paruoštos taisyklės patalpina į karantiną be sankcijos.

Profilio taisyklės praeina tas pačias [patikras](#rules-checks) ir tą patį [išsaugojimą](#rules-save) kaip žinučių taisyklės.

### Automatinis pervadinimas <span className="badge-premium">Premium</span> {#profile-rename}

Su [Premium](/lt/premium) RaidProtect gali pats pataisyti nario, patalpinto į karantiną, slapyvardį, ir taip karantinas panaikinamas. Jungiklis „**Automatinis pervadinimas**“ yra kiekvienos iš trijų paruoštų taisyklių ekrane:

| Taisyklė | Ką daro RaidProtect |
| --- | --- |
| **Hoisting** | Pašalina simbolius slapyvardžio pradžioje. |
| **Specialieji simboliai varde** | Pakeičia stilizuotas raides įprastomis. |
| **Leidžiamos abėcėlės varde** | Pašalina kitų abėcėlių raides arba paima kitą nario vardą (rodomą vardą arba naudotojo vardą). |

Narys pervadinamas tik tada, kai taisyklė patalpina jį į karantiną. Jei tinkamo vardo rasti nepavyksta, vietoj to jis gauna [pervadinimo rolę](#profile-common).

:::warning
Kad pervadintų narį, RaidProtect reikia leidimo **Tvarkyti slapyvardžius**. Be jo pervadinimas sustabdomas ir tai nurodoma ekrane.
:::

### RaidProtect taikomos profilio taisyklės <span className="badge-premium">Premium</span> {#profile-raidprotect}

Su [Premium](/lt/premium) profilio taisyklė gali turėti savo išimtų rolių, be tų, kurios galioja visoms taisyklėms: taisyklės ekrane spustelėkite „**Keisti**“ šalia „**Leidžiami žodžiai ir išimtys**“. Discord to negali, todėl tokią taisyklę RaidProtect taiko pats, kaip ir tas, kurios netelpa į Discord profilio taisyklę.

Narių vardai tikrinami jiems prisijungus ir po kiekvieno pakeitimo. Dėl atmesto vardo narys patalpinamas į karantiną su [Jail role](./sanctions.mdx#jail), o karantinas panaikinamas, vos vardas nebekelia problemų. Jei Jail rolė nesukonfigūruota, šios taisyklės nieko nepatalpina į karantiną: ekranas apie tai praneša.

### Administratoriaus profilio taisyklė {#profile-adopt}

Jei administratorius ar kitas botas jau sukūrė serverio profilio taisyklę, ji užima vienintelę vietą: jūsų taisyklės netelpa, kol ji egzistuoja (su Premium [jas taiko RaidProtect](#profile-raidprotect)). Pasirinkite ją skiltyje „**Perimti taisyklę…**“: jos žodžiai ir regex tampa jūsų taisyklėmis, jos išimtos rolės pradeda galioti visoms jūsų profilio taisyklėms, o originalas ištrinamas išsaugant, prieš pat sukuriant RaidProtect taisyklę.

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
- „**RaidProtect leidžiami žodžiai**“: žodžiai, kuriuos Discord sąrašai klaidingai blokuoja serverio kalba. Prancūzų kalbai skirtas sąrašas leidžia prancūzišką žodį „retard“ („vėlavimas“) ir visas jo formas. Pažymėkite jį leidžiamų žodžių lange. RaidProtect šiuos sąrašus nuolat atnaujina: naujausia versija pritaikoma su [Premium](/lt/premium) arba, be Premium, kai spustelite „**Atnaujinti taisykles**“.
- „**Dažniausiai blokuojami žodžiai**“ <span className="badge-premium">Premium</span>: 20 Discord sąrašų žodžių, kurie per pastarąsias 30 dienų užblokavo daugiausia žinučių. Pasirinkite juos skiltyje „**Leisti**“, kad pridėtumėte prie leidžiamų žodžių. RaidProtect saugo tik žodį, niekada žinutės.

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

## Dažniausiai užduodami klausimai {#faq}

### Kaip užblokuoti nuorodas savo Discord serveryje?

Skiltyje `/settings` > Apsauga > Automod > Nuorodos įjunkite „**Blokuoti nuorodas**“, pridėkite savo [leidžiamus domenus](#links-domains) ir išsaugokite. Jei norite nuorodas praleisti ir ištrinti tik pavojingas, vietoj to įjunkite [nuorodų analizę](#links-scan).

### Ar mano partneriai vis dar gali dalytis savo kvietimu?

Taip. Pridėkite juos į filtro Kiti serveriai baltąjį sąrašą arba nepalikite jų juodajame sąraše. Taip pat galite [ignoruoti kanalą](#servers-ignored), kuriame skelbiate partnerystes.

### Kas nutinka, kai narys pašalina atmestą žymą?

Jo karantinas panaikinamas automatiškai.

### Ar moderatoriai filtruojami?

Ne. Nariams, turintiems leidimą Tvarkyti serverį ar Tvarkyti žinutes, filtras Kiti serveriai niekada netaikomas.
