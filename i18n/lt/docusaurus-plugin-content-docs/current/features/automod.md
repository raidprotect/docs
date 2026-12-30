---
title: "Discord AutoMod: filtruokite nuorodas, žodžius, vaizdus"
heading: "AutoMod: nuorodų, žodžių ir vaizdų filtravimas"
sidebar_label: Automod
description: "Blokuokite nuorodas, draudžiamus žodžius, kvietimus ir sukčiavimo vaizdus savo Discord serveryje su RaidProtect nustatomu AutoMod."
keywords: ["keiksmai", "necenzūriniai žodžiai", "draudžiami žodžiai", "filtras", "blokuoti žodį", "blokuoti nuorodas", "reklama", "Discord kvietimai", "anti-link"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Sukčiavimo](/learn/discord-scams) nuoroda, įžeidimas ar kvietimas į kitą serverį gali būti paskelbtas bet kada, net kai nėra nė vieno moderatoriaus. RaidProtect **Automod** pats pašalina tokį turinį, naudodamas savo filtrus ir **Discord AutoMod** filtrus, sujungtus viename ekrane. Kiekvienas filtras turi savo sankciją žinutės autoriui.

<InBrief>

- <BotIcon name="Filter" />**Kam skirta:** blokuoti nepageidaujamas nuorodas, failus, žodžius, kvietimus ir slapyvardžius.
- <BotIcon name="ScamLens" />**Pagal numatytuosius nustatymus:** filtras [Vaizdai](#images) įjungtas. Kitus įjungiate pagal poreikį.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Apsauga', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Kaip veikia Automod? {#working}

Du įrankiai vadinasi beveik vienodai:

- **Discord AutoMod** įmontuotas į Discord. Jis blokuoja žinutę **prieš išsiunčiant**: niekas jos nemato. RaidProtect sukuria ir nustato jo taisykles už jus.
- **RaidProtect Automod** yra ekranas, kuriame sujungti visi filtrai. Tiems, kurių Discord nesiūlo, RaidProtect perskaito žinutę ir ištrina ją **iškart po išsiuntimo**.

Štai filtrai, tokia tvarka, kaip rodo ekranas:

| Filtras | Ką taiko | Kas taiko |
| --- | --- | --- |
| [Vaizdai](#images) | Žinomi sukčiavimo vaizdai | RaidProtect |
| [Failai](#files) | Atmetami plėtiniai, pavyzdžiui, `.exe` | RaidProtect |
| [Nuorodos](#links) | Visos nuorodos arba tik pavojingos | Discord blokavimui, RaidProtect analizei |
| [Žinutės](#rules) | Žodžiai, regex ir paruoštos taisyklės | Discord, o RaidProtect su <PremiumTag /> |
| [Kiti serveriai](#servers) | Kvietimai, persiųstos žinutės ir serverių žymos | RaidProtect arba Discord, jei atmetami visi kvietimai |
| [Narių profiliai](#profile) | Problemiški slapyvardžiai | Discord, o RaidProtect su <PremiumTag /> |
| [Discord filtrai](#discord) | Šlamštas, paminėjimų šlamštas ir pažymėti žodžiai | Discord |

## <BotIcon name="Settings" />Kaip nustatyti Automod {#config}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Automod**“.
4. Spustelėkite „**Konfigūruoti**“ šalia nustatytino filtro.

<Settings start="automod" />

Kol filtras išjungtas, ekrano apačioje apie tai primenama: „**Filtras išjungtas**: aukščiau esančios taisyklės netaikomos“, su mygtuku „**Įjungti**“. Jei išeinate iš pakeisto, bet neįjungto filtro ekrano, RaidProtect pasiūlo jį įjungti prieš išeinant („**Palikti išjungtą**“ pasirinkta iš anksto).

## <BotIcon name="ScamLens" />Sukčiavimo vaizdai {#images}

Filtras **Vaizdai** pagal numatytuosius nustatymus **įjungtas**, nieko nenustačius.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens ištrina žinomus sukčiavimo vaizdus (kripto sukčiavimus, netikrus giveaway, netikras kazino akcijas) ir baudžia jų autorių. Sužinokite, kaip jis veikia, kaip pasirinkti sankciją ir kaip naudoti vaizdų katalogą.

</FeatureCard>

## <BotIcon name="Rules" />Failų plėtiniai {#files}

Filtras **Failų plėtiniai** ištrina failus, kurių plėtinys atmetamas. Galite blokuoti tam tikrus plėtinius (juodasis sąrašas) arba leisti tik tam tikrus (baltasis sąrašas), visame serveryje arba kanalas po kanalo.

- Jūsų komanda (leidimai **Tvarkyti serverį** arba **Tvarkyti žinutes**) niekada netaikoma.
- Persiųstos žinutės failai taip pat skaičiuojami.
- Gija laikosi savo kanalo taisyklių.

### Konfigūracija {#files-config}

<SettingsPath to={['Apsauga', 'Automod', 'Failai']} />

1. Įjunkite filtrą jungikliu viršuje dešinėje.
2. Skiltyje „**Visas serveris**“ pasirinkite režimą: „**Išjungta**“, „**Juodasis sąrašas**“ arba „**Baltasis sąrašas**“.
3. Pažymėkite **grupes**: Vykdomieji, Vaizdai, Vaizdo įrašai, Garso įrašai, Archyvai, Dokumentai.
4. Jei reikia, įrašykite kitus plėtinius, atskirtus kableliais, pavyzdžiui, `exe, msi`. Taškas nebūtinas.

Viena taisyklė priima daugiausia 50 laisvų plėtinių, be grupių.

<Settings start="files" />

:::warning
Baltasis sąrašas be plėtinių nepriima jokio failo: kiekvienas išsiųstas failas ištrinamas.
:::

### Taisyklės pagal kanalą ir kategoriją {#files-channels}

Parinkiklis „**Pridėti, keisti ar pašalinti kanalą**“ tinka viskam:

- **Pridėti taisyklę:** pasirinkite „**Pridėti kanalą**“, tada kanalą, giją ar kategoriją. Kategorijos taisyklė galioja visiems jos kanalams.
- **Keisti taisyklę:** pasirinkite jau nustatytą kanalą.
- **Pašalinti taisyklę:** pasirinkite režimą „**Ištrinti**“.

Taisyklės sumuojasi: plėtinys, kurio nemini jokia taisyklė, praeina pro visas taisykles. Jei kelios taisyklės mini tą patį plėtinį, sprendžia **tiksliausia**: kanalas, tada kategorija, tada serveris. Pavyzdžiui, kanale leidžiamas `.exe` praeina nepaisant serverio juodojo sąrašo.

| | Nemokama | <PremiumTag /> |
|---|---|---|
| **Taisyklės pagal kanalą** | 1 (pirmasis nustatytas kanalas) | 20 kanalų ar kategorijų |
| **Kategorijos taisyklė** | Ne | Taip |

Be Premium perteklinės taisyklės išsaugomos, bet neveikia.

### Sugadinti failai {#files-disguised}

Failas, pervardytas taip, kad atrodytų kaip vaizdas ar vaizdo įrašas (`.exe`, pervardytas į `.png`), atpažįstamas: Discord negali jo perskaityti kaip tikro vaizdo.

Baltasis sąrašas jį visada atmeta. Parinktis „**Visada atmesti sugadintus failus**“ ištrina jį ir visuose kanaluose, net be baltojo sąrašo.

### Sankcija {#files-sanction}

Kiekvienas atmestas failas ištrinamas kartu su žinute. Lauke „**Ištrintų žinučių sankcija**“ papildomai pasirinkite jos autoriui skirtą sankciją arba „**Tik žinutės ištrynimas**“. Sankcija taikoma ne dažniau kaip kartą per minutę vienam nariui.

Kiekviena ištrinta žinutė įrašoma į [moderavimo žurnalus](./moderation.mdx#logs) su failu, kanalu ir atmestu plėtiniu. Sankcijos rodomos [sankcijų istorijoje](./sanctions.mdx) su priežastimi „Atmesto plėtinio failas“.

### Išimtys {#files-ignored}

Ekrano apačioje spustelėkite „**Keisti**“ šalia „**Išimtys**“, kad pasirinktumėte roles ir narius, kurių failai praleidžiami visada, daugiausia 25 kiekviename parinkiklyje. Kanalui geriau suteikite [jo paties taisyklę](#files-channels).

## <BotIcon name="Search" />Nuorodos {#links}

Ekrane **Nuorodos** sujungta viskas, kas susiję su žinutėse paskelbtomis nuorodomis. Du būdai:

- **[Blokuoti nuorodas](#links-block)**: visos nuorodos atmetamos, išskyrus jūsų leidžiamas.
- **[Analizuoti nuorodas](#links-scan)**: nuorodos praeina, o RaidProtect ištrina tik problemiškas.

Galite įjungti abu: tada analizė patikrina tai, ką blokavimas praleidžia (išimtys rolėms ir kanalams, leidžiami domenai). Abiem galioja vienas [leidžiamų domenų](#links-domains) sąrašas.

<SettingsPath to={['Apsauga', 'Automod', 'Nuorodos']} />

<Settings start="links" />

### Blokuoti nuorodas {#links-block}

Discord atmeta kiekvieną žinutę su nuoroda prieš išsiunčiant, išskyrus į jūsų [leidžiamus domenus](#links-domains) ir [GIF svetaines](#links-gifs).

Tai Žinučių [paruošta taisyklė](#rules-catalog) „**Nuorodos**“: ji turi tuos pačius nustatymus (išimtys, žinutė autoriui, sankcija) ir iškeliauja į Discord, kai spustelite „**Išsaugoti**“.

#### GIF {#links-gifs}

Discord pasirinktas GIF iš tikrųjų yra nuoroda. Todėl taisyklė praleidžia **Tenor**, **Klipy**, **Giphy** ir **Imgur**. Norėdami užblokuoti kurią nors iš šių svetainių, atžymėkite ją lauke „**Leidžiamos GIF ir paveikslėlių svetainės**“ ir išsaugokite.

### Nuorodų analizė {#links-scan}

RaidProtect seka kiekvieną paskelbtą nuorodą iki paskirties vietos, net trumpintą ar parašytą be `https://`, ir lygina ją su kenkėjiškų svetainių sąrašais. Pakeistos žinutės taip pat tikrinamos. Analizė pagal numatytuosius nustatymus išjungta.

<SettingsPath to={['Apsauga', 'Automod', 'Nuorodos', 'Nuorodų analizė']} />

1. Įjunkite analizę jungikliu viršuje dešinėje.
2. Skiltyje „**Ištrinamos nuorodos**“ pažymėkite, ką RaidProtect ištrina.
3. Skiltyje „**Veiksmas**“ pasirinkite, kas vyksta toliau.

<Settings start="linkScan" />

| Nuorodos tipas | Kas jam priklauso | Iš pradžių |
| --- | --- | --- |
| **Pavojingos nuorodos** | Phishing, sukčiavimas, virusai arba IP logger, kuris įrašo narių IP adresus. | Ištrinamos |
| **Įtartinos nuorodos** | Imituoja žinomą svetainę arba neįprastai nukreipia. Be įrodymų: svetainė gali būti sąžininga. | Pažymimos |
| **Suaugusiųjų svetainės** | Pornografija ir erotika. | Praleidžiamos |
| **Šokiruojančios svetainės (gore)** | Tikras smurtas, sužalojimai. | Praleidžiamos |
| **Azartiniai lošimai** <PremiumTag /> | Internetiniai kazino ir lažybos. | Praleidžiamos |
| **Pažinčių svetainės** <PremiumTag /> | Tinder, Badoo, Meetic ir kitos pažinčių svetainės. | Praleidžiamos |
| **Piratavimas** <PremiumTag /> | Neteisėtai dalijami filmai, serialai, žaidimai ir programos. | Praleidžiamos |
| **Trumpintos nuorodos ir peradresavimai** <PremiumTag /> | bit.ly ir kitos arba nuoroda, vedanti į kitą svetainę. | Praleidžiamos |

- Pavojinga ar įtartina nuoroda, kurios **nuimsite** žymėjimą, vis tiek pranešama jūsų komandai.
- Suaugusiųjų ir šokiruojančios svetainės **18+ kanaluose** lieka leidžiamos.
- **Trumpinta nuoroda** visada sekama: jei ji veda į pavojingą svetainę, traktuojama kaip pavojinga nuoroda, be Premium.

### Veiksmas {#links-action}

Veiksmas galioja visoms pažymėtoms nuorodoms:

- „**Tik žinutės ištrynimas**“: žinutė dingsta, be sankcijos.
- „**Ištrinti ir siųsti perspėjimą**“: žinutė dingsta, o jūsų komanda pasirenka sankciją iš [perspėjimo](#links-alerts).
- **Sankcija**: žinutė dingsta, o jos autorius baudžiamas automatiškai jūsų pasirinkta trukme. Narys gauna daugiausia vieną sankciją per minutę.

Ištrintos žinutės autorius apie tai informuojamas kanale trumpa žinute, kuri ištrinama po 8 sekundžių. Ją galite išjungti skiltyje „**Perspėjimai**“.

### Perspėjimai {#links-alerts}

Kiekvienas perspėjimas yra [pranešimas](./reports.md): jame nurodyta nuoroda, adresas, į kurį ji veda, ir priežastis. Jūsų komanda jį perima, tada gali:

- pasirinkti sankciją;
- ištrinti žinutę su „**Ištrinti žinutę**“ (leidimas **Tvarkyti žinutes**);
- ateityje praleisti svetainę su „**Leisti šį domeną**“ (leidimas **Tvarkyti serverį**).

Perspėjimai ateina į jūsų [pranešimų kanalą](./reports.md#config-channel), o jei jo neturite, į moderavimo žurnalus. Spustelėkite „**Keisti**“ šalia „**Perspėjimai**“, kad pasirinktumėte kitą kanalą, paminėtiną rolę arba nieko neminėtumėte. Paminėjimas siunčiamas ne dažniau kaip kas 5 minutes.

### Leidžiami domenai {#links-domains}

Tas pats sąrašas galioja blokavimui ir analizei, įskaitant subdomenus. Rašykite domenus kaip `pavyzdys.lt`, po vieną eilutėje arba atskirtus kableliais. Kiekvienas pakeitimas taikomas iškart.

Analizė niekada neištrina leidžiamo domeno, bet išlieka budri:

- jei jis yra kenkėjiškų svetainių sąraše, gaunate perspėjimą;
- jei jis nukreipia į kitą svetainę, tikrinama paskirties vieta.

**Ribos:** 25 domenai, 100 su <PremiumTag />.

### Kvietimai {#links-invites}

Discord kvietimai nustatomi skiltyje [Kiti serveriai](#servers), o ekrane Nuorodos primenama, kas jiems nutinka. Kai „**Blokuoti nuorodas**“ įjungta:

- jei Kiti serveriai juos rūšiuoja sąrašu, blokavimas juos praleidžia, o sprendžia jūsų sąrašai;
- kitu atveju jie blokuojami kaip ir kitos nuorodos.

Parinktis „**Blokuoti ir kvietimus**“ taisyklėje Nuorodos atmeta juos visus, net tuos, kuriuos priima jūsų sąrašai.

### Išbandyti nuorodą {#links-test}

Analizės ekrano apačioje spustelėkite „**Išbandyti nuorodą**“ ir įklijuokite adresą: RaidProtect jį seka ir pasako, ką su juo darytų, nieko neištrindamas.

### Išimtys {#links-ignored}

Pagal numatytuosius nustatymus analizė netikrina nei jūsų komandos (leidimai **Tvarkyti serverį** arba **Tvarkyti žinutes**), nei botų. Skiltyje „**Išimtys**“ galite:

- juos įtraukti, išskyrus serverio savininką;
- pasirinkti kanalus, roles ir narius, kurių nuorodos praeina visada.

Botas niekada nebaudžiamas, ištrinama tik jo žinutė.

### Išplėstiniai nustatymai <span className="badge-premium">Premium</span> {#links-advanced}

Su <PremiumTag /> kiekvienas nuorodos tipas turi savo veiksmą: pažymėti, ištrinti, ištrinti ir perspėti arba ištrinti ir bausti. Taip pat pasirenkate temas, leidžiamas 18+ kanaluose.

## <BotIcon name="Custom" />Žinutės {#rules}

**Žinučių** taisyklės blokuoja žodžius, regex (teksto šablonus) arba RaidProtect [paruoštas taisykles](#rules-catalog). Kaip ir [Discord filtrai](#discord), jos veikia per Discord AutoMod: žinutė blokuojama prieš išsiunčiant.

Discord priima tik **6 žodžių taisykles serveriui**. RaidProtect sudeda į jas visas jūsų taisykles, iki **25 taisyklių**. „**Vietos Discord**“ rodo, kiek iš 6 panaudota, įskaitant kitų administratorių ar botų taisykles. Su <PremiumTag /> RaidProtect [pats vykdo](#rules-raidprotect) tas taisykles, kurios netelpa.

<SettingsPath to={['Apsauga', 'Automod', 'Žinutės']} />

<Settings start="contentRules" />

### Taisyklės pridėjimas {#rules-add}

Pasirinkite taisyklės tipą meniu „**Pridėti taisyklę…**“:

| Tipas | Ką taisyklė blokuoja |
| --- | --- |
| **Žodžių sąrašas** | Žinutės, kuriose yra bent vienas iš žodžių ar posakių, po vieną eilutėje. |
| **Regex** | Žinutės, kuriose bent viena regex randa atitikmenį, po vieną regex eilutėje. Skirta patyrusiems: blogai parašyta regex blokuoja įprastas žinutes. |
| **Paminėjimai** | Žinutėje parašyti narių ir rolių paminėjimai: visi, išskyrus pasirinktus, arba tik pasirinkti. |
| **Paruošta taisyklė** | Žr. [Paruoštos taisyklės](#rules-catalog). |

- **Pakaitos simboliai:** `žodis*` blokuoja tai, kas prasideda „žodis“, `*žodis*` viską, kas jį turi.
- **Žodžiai ir regex kartu:** žodžių taisyklė gali gauti ir regex, ir atvirkščiai. Jos ekrane yra eilutė „**Blokuojami žodžiai**“ ir eilutė „**Regex**“, ir ji blokuoja žinutę, kai bent viena iš jų ką nors randa.
- **Paminėjimai:** atsakymo ping visada praeina, o `@everyone` ir `@here` neįtraukti.
- **Pavyzdys:** rekomenduojama bent viena blokuotina žinutė [patikroms](#rules-checks).

Viršijus 25 žinučių taisykles, ištrinkite vieną, kad pridėtumėte kitą.

<details>
<summary>Taisyklių ribos ir regex sintaksė</summary>

| Elementas | Riba |
| --- | --- |
| **Blokuojami žodžiai** | 1 000 taisyklei, ne daugiau kaip 60 simbolių kiekvienas |
| **Regex** | 10 taisyklei, ne daugiau kaip 260 simbolių kiekviena |
| **Nariai ir rolės Paminėjimų taisyklėje** | 25 nariai ir 25 rolės |
| **Leidžiami žodžiai** | 100 taisyklei, ne daugiau kaip 60 simbolių kiekvienas |
| **Išimtys** | 25 rolės ir 25 kanalai ar kategorijos |
| **Pavyzdžiai** | 10 blokuotinų ir 10 praleistinų žinučių |

Regex rašomos Discord dialektu (Rust): be žvilgsnio į priekį ar atgal ir be atgalinių nuorodų. Pirmiausia išbandykite jas [regex101](https://regex101.com/?flavor=rust). Regex, kurią Discord atmestų, pažymima prieš išsaugant, nurodant problemišką vietą.

</details>

### Paruoštos taisyklės {#rules-catalog}

RaidProtect rašo ir prižiūri šias taisykles už jus:

| Taisyklė | Ką ji blokuoja |
| --- | --- |
| **Įprastieji emoji** | Unicode emoji (😀, 🎉…), įskaitant vėliavas. Pasirinktiniai serverių emoji praeina, kaip ir tie, kuriuos pridedate skiltyje „**Leidžiami emoji**“. |
| **Leidžiamos abėcėlės** | Žinutes, parašytas kita abėcėle nei pasirinktos (lotynų, kirilica, graikų, hebrajų, arabų, korėjiečių, japonų, kinų, tajų, indų). Skaitmenys, skyrybos ženklai ir emoji visada praeina. |
| **Zalgo** | Tekstą, perkrautą vienas ant kito sukrautais diakritiniais ženklais, kuris išlenda ant gretimų žinučių. |
| **Nematomi simboliai** | Nematomus tarpus, naudojamus filtrams apeiti ar tuščioms žinutėms siųsti. |
| **Nuorodos** | Žinutės, kuriose yra nuoroda, įskaitant paslėptas nuorodas ir be `https://` parašytas nuorodas su dažniausiai sukčių naudojamais domenų plėtiniais (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Kvietimai** | Visi Discord kvietimai, išskyrus jūsų serverio pasirinktinį adresą. |
| **Formatavimas** | Pasirinktas formatavimas: didelės antraštės, mažas tekstas, citatos, sąrašai, kodo blokai, spoileriai, paslėptos nuorodos. |

Dvi iš šių taisyklių įjungiamos ir kitur Automod:

- **Nuorodos**, iš ekrano [Nuorodos](#links-block). Ji seka jūsų [leidžiamus domenus](#links-domains) ir praleidžia [GIF](#links-gifs), nebent nuimsite jų svetainės žymėjimą.
- **Kvietimai**, su režimu „**Visi atmesti**“ skiltyje [Kiti serveriai](#servers-working).

Kai taisyklė turi naują versiją, jos eilutė „**Versija**“ tai nurodo. Be Premium spustelėkite „**Atnaujinti**“. Su <PremiumTag /> ji pati pereina į naujausią versiją.

### Taisyklės nustatymai {#rules-settings}

Spustelėkite taisyklę skiltyje „**Keisti taisyklę…**“, kad nustatytumėte:

| Nustatymas | Poveikis |
| --- | --- |
| „**Leidžiami žodžiai & Išimtys**“ | Žodžiai, rolės ir kanalai, kuriuos taisyklė praleidžia. |
| „**Pavadinimas, žinutė ir priežastis**“ | Taisyklės pavadinimas, žinutė, rodoma užblokuotos žinutės autoriui vietoj Discord žinutės, ir sankcijų priežastis. |
| „**Sankcija**“ | RaidProtect sankcija, taikoma, kai taisyklė užblokuoja žinutę. Nauja taisyklė pradeda nuo 10 minučių laikino apribojimo. „**Nėra, tik užblokuojama žinutė**“ nebaudžia. |
| „**Pavyzdžiai**“ | Žinutės, kurias taisyklė turi blokuoti, ir kitos, panašios, kurias ji turi praleisti. Kai praleistina žinutė užblokuojama, ekrane nurodomas kaltas žodis ar regex. |

- **Leidžiami žodžiai:** jie niekada nesuaktyvina taisyklės, net jei turi blokuojamą žodį. Pakaitos simboliai `*` priimami. Zalgo, Nematomų simbolių ir Formatavimo taisyklės jų neturi.
- **Išimtys:** pasirinkite roles ir kanalus ar kategorijas, daugiausia po 25. Kategorija apima visus savo kanalus. Pavienio nario išimti negalima. Discord priima 20 rolių taisyklei: viršijus tai, taisyklę turi [vykdyti RaidProtect](#rules-raidprotect).
- **Taisyklei skirta žinutė:** ji kainuoja vieną iš 6 Discord taisyklių, dalijamą tik su taisyklėmis, turinčiomis tą pačią žinutę.
- **Kelios taisyklės vienai žinutei:** taikoma sunkiausia sankcija.

### Kaip sužinoti, kur taisyklė vykdoma {#rules-placement}

Po taisyklės aprašymu eilutė tai nurodo:

- „**Discord, taisyklė „Žinutės“**“: ją vykdo Discord.
- „**RaidProtect**“: ją vykdo RaidProtect, su <PremiumTag />.
- „**Netaikoma**“, su priežastimi: 6 Discord taisyklės užpildytos, per daug išimčių arba šablonas, kurio Discord nesupranta.

Kai 6 Discord taisyklės užpildytos, vietos atitenka seniausioms taisyklėms. Be Premium sąrašas tai nurodo: išjunkite taisyklę, kuri gali palaukti, ir jos vieta išsaugant atitenka kitai.

### RaidProtect taikomos taisyklės <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Taisyklė, netelpanti Discord, vykdoma RaidProtect, su tais pačiais žodžiais, išimtimis ir sankcija. Taip yra, kai:

- 6 Discord žodžių taisyklės užpildytos;
- taisyklė daro išimtį daugiau nei 20 rolių;
- Discord nesupranta jos šablono;
- [profilio taisyklė](#profile-raidprotect) turi savo išimčių arba serverio profilio taisyklė priklauso administratoriui ar kitam botui.

Discord užblokuoja žinutę prieš ją išsiunčiant. RaidProtect ją ištrina iškart po išsiuntimo ir tikrina taip pat pakeistas žinutes. Narių, turinčių leidimą **Administratorius** arba **Tvarkyti serverį**, taisyklės niekada neliečia, kaip ir Discord atveju.

„**Vykdymo biudžetas**“ sąrašo viršuje rodo, kiek jau panaudojo šios taisyklės. Taisyklė, kuri jį viršytų, atmetama: palengvinkite ją arba išjunkite kitą. Jei taisyklę tikrinti tampa per sunku, RaidProtect ją sustabdo ir jos ekranas tai nurodo: pakeiskite jos šabloną, kad paleistumėte iš naujo.

Jei serveris netenka Premium, šios taisyklės išsaugomos, bet nebetaikomos.

</PremiumCard>

### Patikros prieš išsaugant {#rules-checks}

Prieš išsaugodamas RaidProtect išbando kiekvieną taisyklę:

- **Su jūsų pavyzdžiais**, po kiekvieno pakeitimo: ji turi blokuoti blokuotinas žinutes ir praleisti kitas.
- **Su įprastomis žinutėmis ir slapyvardžiais**, keliomis kalbomis. Jei ji užblokuotų didelę jų dalį, RaidProtect perspėja su pavyzdžiais, o viršijus ribą atsisako išsaugoti.
- **Su kitomis taisyklėmis**: taisyklė, kuri blokuotų visas žinutes arba jau egzistuoja dublikatu, atmetama.

Taisyklė, kurią reikia ištaisyti, neleidžia išsaugoti: ekrane nurodoma, kuri ir kodėl.

### Išsaugojimas {#rules-save}

Jūsų pakeitimai lieka laukti, kol spustelėsite „**Išsaugoti**“: tada jie iškeliauja į Discord vienu metu. „**Atmesti pakeitimus**“ grąžina į paskutinę išsaugotą versiją. Automod ekrane primenama apie neišsaugotus pakeitimus ir kas juos atliko.

:::warning
RaidProtect reikia leidimo **Tvarkyti serverį**, kad sukurtų savo AutoMod taisykles, ir **Laikinai apriboti narius**, kad skirtų laikinus apribojimus.
:::

### Kitų administratorių taisyklės {#rules-adopt}

RaidProtect nekeičia žodžių taisyklių, kurias sukūrė administratorius ar kitas botas. Jos išvardytos skiltyje „**Kitų administratorių taisyklės**“.

Pasirinkite vieną skiltyje „**Perimti taisyklę…**“, kad valdytumėte ją iš RaidProtect: ji tampa viena taisykle su savo žodžiais, regex, išimtimis ir žinute, o originalas ištrinamas sukūrus RaidProtect taisykles.

Jei perimta taisyklė neranda vietos Discord, ekrane perspėjama, kad originalas bus ištrintas be pakeitimo: sudarykite jai vietos arba pašalinkite ją, kad išsaugotumėte originalą.

## <BotIcon name="Invite" />Kiti serveriai {#servers}

Filtras **Kiti serveriai** kontroliuoja viską, kas veda į kitus Discord serverius: **kvietimus**, **persiųstas žinutes**, **kanalų nuorodas** ir **renginių nuorodas**, taip pat Jūsų narių rodomas **serverių žymas**. Jis blokuoja chaotišką reklamą ir konkuruojančius ar kenkėjiškus serverius, nepaliesdamas Jūsų partnerių.

### Kaip tai veikia? {#servers-working}

Trys elgsenos nustatomos atskirai:

| Elgsena | Kas vyksta, jei ji atmetama |
|---|---|
| **Kvietimas** | Žinutė su kvietimu ištrinama. |
| **Persiųsta žinutė arba kanalo nuoroda** | Iš šio serverio persiųsta žinutė arba žinutė su nuoroda į vieną jo kanalą ar renginį ištrinama. |
| **Rodoma serverio žyma** | Narys patalpinamas į **karantiną** su [jail rolę](./sanctions.mdx#jail). Jis panaikinamas, vos narys pašalina žymą. |

Kiekviena seka vieną iš šių režimų:

| Režimas | Poveikis |
|---|---|
| „**Išjungta**“ | Niekas nefiltruojama. |
| „**Juodasis sąrašas**“ | Sąrašo serveriai atmetami, kiti praeina. |
| „**Baltasis sąrašas**“ | Praeina tik sąrašo serveriai, visi kiti atmetami. |
| „**Visi atmesti**“, tik kvietimams | Discord atmeta bet kurį kvietimą prieš išsiunčiant, nepaisydamas jūsų sąrašų. Tai [paruošta taisyklė](#rules-catalog) „**Kvietimai**“. |

**Kas skaitoma.** `ptb.` ir `canary.` kvietimų nuorodos taip pat skaičiuojamos. Skaitomi ir kvietimai, paslėpti embed, komponente ar persiųstoje žinutėje, taip pat vėliau pakeistos žinutės.

**Kas praeina visada.** Jūsų pačių serveris, per bet kurį jo kvietimą, ir RaidProtect serverių kvietimai bei žymos. Jūsų komanda (leidimai **Tvarkyti serverį** arba **Tvarkyti žinutes**) niekada netaikoma.

### Konfigūracija {#servers-config}

<SettingsPath to={['Apsauga', 'Automod', 'Kiti serveriai']} />

Įjunkite filtrą jungikliu viršuje dešinėje, tada pasirinkite režimą kiekvienai elgsenai.

<Settings start="serverRefs" />

:::tip
Jei norite leisti tik partnerių kvietimus, nustatykite „**Kvietimas**“ į „**Baltasis sąrašas**“ ir pridėkite partnerius į baltąjį sąrašą. Tuščias baltasis sąrašas atmeta visus kvietimus į kitus serverius.
:::

### Serverių sąrašai {#servers-lists}

<SettingsPath to={['Apsauga', 'Automod', 'Kiti serveriai', 'Sąrašai']} />

Šiame ekrane iš viršaus į apačią išdėstyti: juodasis sąrašas ir jo du [jungikliai](#servers-switches), baltasis sąrašas ir jo du jungikliai, tada [draugų ir grupių kvietimai](#servers-private). Kiekvienas sąrašas turi savo parinkiklį, „**Juodasis sąrašas**“ ir „**Baltasis sąrašas**“, su jame esančių serverių skaičiumi.

1. Sąrašo parinkiklyje pasirinkite „**Pridėti serverių**“.
2. Įklijuokite vieną ar kelis dar galiojančius kvietimus (pvz., `discord.gg/pavyzdys`), atskirtus kableliais, tarpais ar naujomis eilutėmis.

RaidProtect iš kiekvieno perskaito serverio pavadinimą ir identifikatorių. Vien identifikatorius nepriimamas. Netinkamas ar pasibaigęs kvietimas pažymimas neblokuojant kitų. Serveris, jau esantis kitame sąraše, perkeliamas į šį sąrašą.

Norėdami pašalinti serverius, pasirinkite juos jų sąrašo parinkiklyje.

**Ribos:** 25 serveriai sąraše, 50 su <PremiumTag />. Antras parinkiklis rodo sąrašo tęsinį virš 25 serverių. Be Premium jis pilkas ir skelbia papildomas 25 vietas. Serveris, grįžęs į nemokamą, išsaugo savo įrašus.

#### Sąrašų jungikliai {#servers-switches}

Keturi jungikliai papildo sąrašus, neužimdami vietos. Kiekvienas skaitomas kaip savo sąrašo įrašas: „**Įtraukti**“ jį prideda, „**Pašalinti**“ jį pašalina.

| Jungiklis | Sąrašas | Poveikis kvietimams |
|---|---|---|
| „**18+ serveriai**“ | Juodasis | Atmeta kvietimus į serverį, kurį Discord pažymi 18+. |
| „**Serveriai, turintys mažiau nei 1 000 narių**“ | Juodasis | Atmeta kvietimus į mažus serverius. |
| „**Patvirtinti serveriai**“ | Baltasis | Priima kvietimus į Discord patvirtintą serverį (prekių ženklai, leidėjai, kūrėjai) ir oficialius Discord serverius, pavyzdžiui, Discord Town Hall ir Discord Developers. |
| „**Serveriai, turintys daugiau nei 10 000 narių**“ | Baltasis | Priima kvietimus į didelius serverius. |

Juodojo sąrašo jungikliai veikia tik jei „**Kvietimas**“ nustatytas į juodąjį sąrašą, o baltojo sąrašo tik jei į baltąjį. Jungiklis be poveikio tai nurodo po savo pavadinimu.

Persiųstos žinutės, kanalų nuorodos ir žymos turi tik serverio identifikatorių: narių ribos ir 18+ jų neliečia. Patvirtinti serveriai galioja ir kitoms elgsenoms, nustatytoms baltuoju sąrašu.

Su <PremiumTag /> abi narių ribos pritaikomos: mygtukas „**Konfigūruoti**“ pakeičia „**Įtraukti**“ ir atidaro langą, kuriame pažymite jungiklį ir įrašote narių skaičių (iki 1 000 000). Palikus tuščią, riba grįžta į numatytąją reikšmę: 1 000 mažiems serveriams ir 10 000 dideliems.

#### Draugų ir grupių kvietimai <span className="badge-premium">Premium</span> {#servers-private}

Draugo ar privačios grupės kvietimas nevestų į jokį serverį. Sąrašų ekrano apačioje parinkiklis „**Draugų ir grupių kvietimai**“ atskirai nustato jų likimą, kai tik „**Kvietimas**“ nėra „**Išjungta**“:

- „**Sekti sąrašą**“ *(numatytoji)*: juodajame sąraše jie praleidžiami, baltajame ištrinami.
- „**Visada leidžiami**“: priimami nepriklausomai nuo sąrašo.
- „**Visada šalinami**“: ištrinami nepriklausomai nuo sąrašo.

Be Premium jie visada seka sąrašą.

### Sankcija {#servers-sanction}

Kiekviena atmesta žinutė ištrinama. Lauke „**Ištrintų žinučių sankcija**“ papildomai pasirinkite jos autoriui skirtą sankciją arba „**Tik žinutės ištrynimas**“. Timeout, jail ar užblokavimo atveju pasirinkite ir jo trukmę.

Sankcija taikoma ne dažniau kaip kartą per minutę vienam nariui: narys, kuris iš eilės įklijuoja kelis kvietimus, baudžiamas tik vieną kartą.

Jei [Discord AutoMod](./anti-spam.mdx#automod) žinutę jau užblokavo, ištrinti nėra ko: savo sankciją taikome tik tada, kai ji griežtesnė už Discord sankciją.

### Išimtys {#servers-ignored}

Ekranas „**Išimtys**“ sujungia tai, ką filtras visada praleidžia, daugiausia 25 kiekvienam parinkikliui. Susijusios žinutės neištrinamos ir nebaudžiamos:

- „**Ignoruojami kanalai ir kategorijos**“: visos šių kanalų, jų gijų ir šių kategorijų kanalų žinutės. Pavyzdžiui, jūsų partnerysčių kanalas. Galima pasirinkti ir skelbimų kanalus bei forumus.
- „**Ignoruojamos rolės**“: visos nario, turinčio vieną iš šių rolių, žinutės.
- „**Ignoruojami nariai**“: visos šių narių žinutės. Patogu jūsų komandos nariui, kuris skelbia partnerių kvietimus neturėdamas leidimo Tvarkyti žinutes.

Rodomos **serverio žymos** kontrolė ignoruojamuose kanaluose lieka aktyvi: ji taikoma nariui, o ne kanalui, kuriame jis rašo.

### Žurnalai {#servers-logs}

Kiekviena sankcija ir kiekvienas karantinas įrašomi į jūsų [moderavimo žurnalus](./moderation.mdx#logs) su susijusiu serveriu ir kanalu. Be sankcijos ištrinta žinutė („**Tik žinutės ištrynimas**“) taip pat įrašoma.

Sankcijos rodomos [sankcijų istorijoje](./sanctions.mdx) su viena iš šių priežasčių:

- „Kvietimas į atmestą serverį“;
- „Draugo ar grupės kvietimas atmestas“ <PremiumTag />;
- „Persiųsta žinutė ar kanalo nuoroda iš atmesto serverio“;
- „Atmesto serverio žyma“.

## <BotIcon name="User" />Narių profiliai {#profile}

**Narių profilių** taisyklės aptinka problemiškus vardus: simbolius, keliančius į narių sąrašo viršų, stilizuotas raides, kitas abėcėles arba jūsų pasirinktus žodžius ir regex.

Narys **patalpinamas į Discord karantiną**: kol jo vardas atitinka, jis nebegali rašyti, reaguoti ar jungtis prie balso kanalo. Karantinas panaikinamas, vos jis pakeičia vardą.

Discord priima tik **vieną profilio taisyklę serveriui**, daugiausia su 10 regex ir 1 000 žodžių. RaidProtect sudeda į ją visas jūsų profilio taisykles, iki **10 taisyklių**: „**Discord profilio taisyklė**“ rodo panaudotą vietą. Su <PremiumTag /> RaidProtect [pats vykdo](#profile-raidprotect) tas, kurios netelpa.

<SettingsPath to={['Apsauga', 'Automod', 'Narių profiliai']} />

<Settings start="profileRules" />

### Taisyklės pridėjimas {#profile-add}

Pasirinkite taisyklės tipą meniu „**Pridėti taisyklę…**“:

| Tipas | Ką taisyklė aptinka |
| --- | --- |
| **Žodžių sąrašas** | Vardus, kuriuose yra bent vienas iš žodžių. Tie patys apribojimai ir tie patys pakaitos simboliai kaip [žinutėms](#rules-add). |
| **Regex** | Vardus, kuriuose bent viena regex randa atitikmenį. Ne daugiau kaip 10, Discord dialektu. |
| **Hoisting** | Vardus, prasidedančius simboliu (`!`, `.`, `(`…), kad patektų į narių sąrašo viršų. |
| **Specialieji simboliai varde** | Vardus su stilizuotomis raidėmis (𝓐, Ⓐ, Ａ, ᴀ), kurie išvengia paieškos ir filtrų. |
| **Leidžiamos abėcėlės varde** | Vardus, parašytus kita abėcėle nei pasirinktos (lotyniška, kirilica, graikų, hebrajų, arabų, korėjiečių, japonų, kinų, tajų, indų). Skaičiai, skyrybos ženklai ir emoji visada praeina. |

Paskutinės trys yra paruoštos taisyklės, kurias RaidProtect prižiūri taip pat kaip [žinučių](#rules-catalog) taisykles.

### Išimtos rolės ir pervadinimo rolė {#profile-common}

Dvi nuostatos galioja visoms jūsų profilio taisyklėms. Jos pasirenkamos ekrano „**Narių profiliai**“ viršuje:

| Nustatymas | Poveikis |
| --- | --- |
| „**Rolės su išimtimi**“ | Jų nariai niekada nepatalpinami į karantiną dėl vardo. Daugiausia 20 rolių. |
| „**Pervadinimo rolė**“ | Suteikiama nariams karantine ir pašalinama, vos vardas pataisomas. Turėdami leidimą **Keisti slapyvardį**, jie gali patys pataisyti vardą. „**Sukurti man vieną**“ sukuria rolę, turinčią tik šį leidimą. |

:::warning
Kad suteiktų pervadinimo rolę, RaidProtect reikia leidimo **Valdyti roles**, o jo rolė turi būti aukščiau už pervadinimo rolę. Rolė, turinti moderavimo leidimų arba valdoma integracijos, niekada nesuteikiama. Ekranas įspėja, jei yra problema.
:::

### Taisyklės nustatymai {#profile-settings}

Spustelėkite taisyklę skiltyje „**Keisti taisyklę…**“, kad nustatytumėte jos pavadinimą, priežastį, leidžiamus žodžius ir, žodžių ar regex taisyklei, pavyzdžius.

Žodžių ar regex taisyklė gali skirti ir „**Papildoma sankcija**“ be karantino, o priežastis tampa jos pagrindu. „**Nėra, tik karantinas**“ nebaudžia. Paruoštos taisyklės patalpina į karantiną be sankcijos.

Profilio taisyklės praeina tas pačias [patikras](#rules-checks) ir tą patį [išsaugojimą](#rules-save) kaip žinučių taisyklės.

### Automatinis pervadinimas <span className="badge-premium">Premium</span> {#profile-rename}

Su <PremiumTag /> RaidProtect gali pats pataisyti į karantiną patalpinto nario slapyvardį, taip panaikindamas karantiną. Jungiklis „**Automatinis pervadinimas**“ yra kiekvienos iš trijų paruoštų taisyklių ekrane:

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

Su <PremiumTag /> profilio taisyklė gali turėti savo išimtas roles, be visų taisyklių išimtų rolių: spustelėkite „**Keisti**“ šalia „**Leidžiami žodžiai & Išimtys**“ taisyklės ekrane. Discord to nemoka, todėl RaidProtect šią taisyklę vykdo pats, kaip ir tas, kurios netelpa į Discord profilio taisyklę.

Narių vardai tikrinami jiems atvykus ir po kiekvieno pakeitimo. Atmestas vardas patalpina narį į karantiną su [Jail role](./sanctions.mdx#jail), o karantinas panaikinamas, vos vardas nebekelia problemų. Be sukonfigūruotos Jail rolės šios taisyklės niekieno į karantiną nepatalpina: ekranas tai nurodo.

### Administratoriaus profilio taisyklė {#profile-adopt}

Jei administratorius ar kitas botas jau sukūrė serverio profilio taisyklę, ji užima vienintelę vietą: jūsų taisyklės į ją nepatenka, kol ji egzistuoja. Su <PremiumTag /> [RaidProtect jas vis tiek vykdo](#profile-raidprotect).

Norėdami ją perimti, pasirinkite ją skiltyje „**Perimti taisyklę…**“:

- jos žodžiai ir regex tampa jūsų taisyklėmis;
- jos išimtos rolės tampa visų jūsų profilio taisyklių išimtomis rolėmis;
- originalas ištrinamas išsaugant, prieš pat sukuriant RaidProtect taisyklę.

## <BotIcon name="Discord" />Discord filtrai {#discord}

**Discord filtrai** yra trys Discord AutoMod filtrai, nustatomi iš RaidProtect. Discord juos taiko pats: žinutė užblokuojama prieš išsiunčiant ir niekas jos nemato.

- **Paminėjimų šlamštas**: blokuoja žinutę, kuri vienu metu mini per daug narių ir rolių.
- **Šlamštas**: blokuoja žinutes, kurias Discord atpažįsta kaip šlamštą. Discord pats sprendžia, kas yra šlamštas.
- **Pažymėti žodžiai**: blokuoja žodžius iš sąrašų, kuriuos tvarko Discord.

<SettingsPath to={['Apsauga', 'Automod', 'Discord filtrai']} />

Pasirinkite filtrą, tada įjunkite jį jo jungikliu. Niekada nenustatytas filtras pradeda išjungtas. RaidProtect reikia leidimo **Tvarkyti serverį**, kad sukurtų ir keistų Discord AutoMod taisykles.

### Paminėjimų šlamštas {#discord-mentions}

- „**Paminėjimai žinutėje**“: pasirinkite daugiausia 5, 10, 15, 20, 30 arba 50 paminėjimų žinutėje (numatyta 20) arba spustelėkite „**Pasirinktinis**“ bet kuriam skaičiui nuo 1 iki 50. Kiekvienas narys ir kiekviena rolė skaičiuojami po kartą.
- „**Paminėjimų atakų aptikimas**“: Discord aptinka ir paminėjimus, siunčiamus serija per kelias žinutes. Jis įjungtas pagal numatytuosius nustatymus.

### Pažymėti žodžiai {#discord-words}

- „**Discord sąrašai**“: pažymėkite blokuotinus sąrašus, „**Keiksmažodžiai**“, „**Seksualinis turinys**“ ir „**Įžeidimai ir keiksmai**“. Paskutiniai du pažymėti pagal numatytuosius nustatymus.
- „**Leidžiami žodžiai**“: žodžiai, kurie niekada neblokuojami, net jei yra sąraše. Žodis eilutėje arba atskirti kableliais, ne daugiau kaip 60 simbolių žodžiui ir ne daugiau kaip 1 000 žodžių. Discord pakaitos simboliai `*` leidžiami.
- „**Dažniausiai blokuojami žodžiai**“ <PremiumTag />: 20 žodžių iš Discord sąrašų, užblokavusių daugiausia žinučių per pastarąsias 30 dienų. Pasirinkite juos skiltyje „**Leisti**“, kad pridėtumėte prie leidžiamų žodžių. RaidProtect išsaugo tik žodį, niekada žinutės.

#### RaidProtect leidžiami žodžiai {#discord-allowed-words}

Discord sąrašai kai kuriuos žodžius blokuoja klaidingai serverio kalba. Parinktis „**RaidProtect leidžiami žodžiai**“ juos praleidžia: prancūzų kalba sąrašas leidžia „retard“ ir visas jo formas. Pažymėkite ją leidžiamų žodžių lange.

RaidProtect šiuos sąrašus atnaujina: jie seka naujausią versiją su <PremiumTag /> arba kai spustelite „**Atnaujinti taisykles**“ be Premium.

### Bendri nustatymai {#discord-common}

Kiekvienas filtras turi savo nustatymus:

| Nustatymas | Poveikis |
|---|---|
| „**Išimtys**“ | Rolės (ne daugiau kaip 20) ir kanalai ar kategorijos (ne daugiau kaip 25), kuriuos filtras praleidžia. Kategorija apima visus savo kanalus. Discord neleidžia padaryti išimties vienam nariui. |
| „**Žinutė autoriui**“ | Žinutė, kurią Discord rodo užblokuotos žinutės autoriui. Palikite tuščią, kad nebūtų rodoma jokia. |
| „**Įspėjimo kanalas**“ | Kanalas, kuriame Discord paskelbia įspėjimą su užblokuota žinute. Be kanalo įspėjimo nėra. |
| „**Sankcija**“ | RaidProtect sankcija, taikoma, kai Discord užblokuoja žinutę: įspėjimas, timeout (numatyta 10 minučių), jail, pašalinimas, softban arba blokavimas. „**Nėra, tik užblokuojama žinutė**“ nebaudžia. |

Pakeitimai siunčiami į Discord, kai išsaugote.

### Jau Discord sukurtos taisyklės {#discord-existing}

Discord priima tik po vieną kiekvieno tipo filtrą serveriui. Jei jau nustatėte kurį nors serverio nustatymuose, RaidProtect jį perima su jo nustatymais ir pavadinimu: jį keičia, niekada nepakeičia kitu.

## Dažniausiai užduodami klausimai {#faq}

### Kaip blokuoti nuorodas savo Discord serveryje?

Skiltyje `/settings` > Apsauga > Automod > Nuorodos įjunkite „**Blokuoti nuorodas**“, pridėkite savo [leidžiamus domenus](#links-domains) ir išsaugokite. Jei norite nuorodas praleisti ir ištrinti tik pavojingas, vietoj to įjunkite [nuorodų analizę](#links-scan).

### Kaip uždrausti žodžius Discord?

Skiltyje `/settings` > Apsauga > Automod > Žinutės pridėkite taisyklę „**Žodžių sąrašas**“, įrašykite po vieną žodį eilutėje ir išsaugokite. Discord tada blokuoja žinutę prieš išsiunčiant. Įžeidimams ir seksualiniam turiniui galite įjungti ir paruoštus Discord sąrašus skiltyje [Pažymėti žodžiai](#discord-words).

### Kaip blokuoti kvietimus į kitus Discord serverius?

Įjunkite filtrą [Kiti serveriai](#servers) ir nustatykite „**Kvietimas**“ į „**Visi atmesti**“: Discord tada atmeta bet kurį kvietimą prieš išsiunčiant. Jei norite praleisti tam tikrus serverius, pasirinkite „**Baltasis sąrašas**“ ir pridėkite juos į sąrašą.

### Kuo skiriasi Discord AutoMod ir RaidProtect Automod?

Discord AutoMod yra įmontuotas į Discord ir blokuoja žinutę prieš ją išsiunčiant. RaidProtect Automod nustato šiuos filtrus už jus ir prideda savo: sukčiavimo vaizdus, failų plėtinius, nuorodų analizę ir kvietimų rūšiavimą. Tada RaidProtect ištrina žinutę iškart po išsiuntimo.

### Kodėl AutoMod neblokuoja žinutės?

Discord niekada netaiko narių, turinčių leidimą Administratorius arba Tvarkyti serverį: išbandykite su paskyra be šių leidimų. Tada patikrinkite, ar spustelėjote „**Išsaugoti**“, ar rolė ar kanalas nėra išimtyse ir ar taisyklė nepažymėta „[**Netaikoma**](#rules-placement)“.

### Ar RaidProtect Automod nemokamas?

Taip, visais filtrais galima naudotis nemokamai. [Premium](/premium) daugiausia prideda didesnes ribas (domenai, serveriai, taisyklės kanalui), kitų tipų ištrinamas nuorodas, automatinį pervadinimą ir taisykles, netelpančias Discord.

### Ar mano partneriai vis dar gali dalytis savo kvietimu?

Taip. Pridėkite juos į filtro Kiti serveriai baltąjį sąrašą arba nepalikite jų juodajame sąraše. Taip pat galite [ignoruoti kanalą](#servers-ignored), kuriame skelbiate partnerystes.

### Kas nutinka, kai narys pašalina atmestą žymą?

Jo karantinas panaikinamas automatiškai.

### Ar moderatoriai filtruojami?

Ne. Nariams, turintiems leidimą Tvarkyti serverį ar Tvarkyti žinutes, filtras Kiti serveriai niekada netaikomas.
