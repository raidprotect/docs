---
title: Dvigubos paskyros
description: "RaidProtect dvigubos paskyros susieja to paties asmens paskyras Jūsų Discord serveryje: užblokavus vieną, blokuojamos ir kitos, apeiti sankcijos nepavyks."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Dvigubos paskyros** leidžia Jūsų komandai nurodyti, kad kelios Discord paskyros priklauso tam pačiam asmeniui. Vienos paskyros [sankcijos](./sanctions.mdx) tada išplečiamos ir kitoms: užblokuotas narys nebegrįžta su antra paskyra, kad apeitų savo sankciją.

<ExperimentCard title="Identity Update">

Dvigubos paskyros įeina į **Identity Update**, kuris dar bandomas ir jau prieinamas beta versijoje.

</ExperimentCard>

## ❓ Kaip tai veikia? {#working}

- **Viena grupė asmeniui**: grupė sujungia paskyras, kurias Jūsų komanda laiko tuo pačiu asmeniu. Grupės priklauso tik Jūsų serveriui: niekas nesidalijama su kitais serveriais.
- **Bendros sankcijos** ([Premium](/lt/premium)): užblokavimas, pašalinimas, mute, jail ir timeout išplečiami kitoms grupės paskyroms pagal [režimą](#modes), kurį pasirenkate kiekvienai sankcijai. Sankcija lieka pasirinktos paskyros vardu, o kitos gauna jos būseną. Ji niekada neišplečiama paskyroms, kurios moderuoja serverį (administravimas, serverio tvarkymas, narių blokavimas, šalinimas ar laikinas apribojimas), savininkui ir botams. Be Premium paskyras galima susieti ir peržiūrėti, bet jokia sankcija neišplečiama: sankcijos žurnale tuomet nurodomos kitos nario paskyros.
- **Bendras panaikinimas**: panaikinus bet kurios paskyros sankciją, ji panaikinama visoms, su Premium ar be jo.
- **Grupinė paieška**: [ieškant paskyros sankcijų](./sanctions.mdx#search) rodomos ir kitų grupės paskyrų sankcijos.
- **Discord AutoMod**: Discord AutoMod skirti timeout ir mute taip pat išplečiami susietoms paskyroms.
- **Aptinka captcha**: [captcha Activity](./captcha.md#activity-alts) gali pati susieti dvi paskyras, kurios tikrai yra tas pats asmuo, arba [įspėti Jūsų komandą](#alerts) apie tikėtiną ryšį. Ji remiasi įrenginiu, [niekada IP adresu](#ip).
- **Žurnalai**: ryšiai, pašalinimai ir pagrindinės paskyros pakeitimai įrašomi į [moderavimo žurnalus](./moderation.mdx#logs). Sankcijos žurnale susietos paskyros nurodomos su naudotojo vardu, o embed formatu pateikiamame žurnale yra mygtukas „**Susietos paskyros**“, atidarantis nubausto nario `/alt` skydelį.

**Ribos:** paskyrų skaičius grupėje ir grupių skaičius neribojami. Sankcija vienu metu išplečiama **10 susietų paskyrų**: kitos baudžiamos po kitos žinutės arba atėjus į serverį, o mygtukas po sankcija nubaudžia jas iškart.

## 🔗 Paskyrų susiejimas su /alt {#alt}

Naudokite komandą: ```/alt [user] [other]```

- Be parinkčių: parodo serverio susietų paskyrų grupių sąrašą. Jame mygtukas „**Susieti paskyras**“ susieja du serverio narius arba dvi serveryje nesančias paskyras pagal jų ID.
- Su `[user]`: parodo tos paskyros grupę arba vien tą paskyrą, jei ji nesusieta su jokia kita. Kiekviena paskyra rodoma su savo būsena (užblokuota serveryje, serveryje, ne serveryje, karantine), pagrindinė paskyra pirma.
- Su `[user]` ir `[other]`: tiesiogiai susieja abi paskyras, paskelbdama jas tuo pačiu asmeniu.

Jei viena grupės paskyra jau užblokuota ([Premium](/lt/premium)), susietos paskyros dalijasi tuo pačiu ban: RaidProtect siūlo „**Taip pat užblokuoti**“ kitas paskyras, „**Panaikinti blokavimą**“ užblokuotai paskyrai visiems arba nuspręsti „**Vėliau**“.

Vietoj `[user]` ir `[other]` įrašykite norimų paskyrų paminėjimą arba [ID](../guides/id.mdx). Botų susieti negalima.

Grupės skydelyje:

- „**Susieti narį**“ prideda paskyrą į grupę: serverio narį arba serveryje nesančios paskyros Discord ID.
- Kiekviena paskyra turi savo meniu „...“: „**Pagrindinė paskyra**“ ją paverčia paskyra, kuri lieka, kai įjungta [Viena paskyra asmeniui](#single-account), „**Atidaryti jo /alt**“ parodo jo skydelį, o „**Pašalinti iš grupės**“ nutraukia ryšį. Pašalinta paskyra nebelaikoma tuo pačiu asmeniu, bet jei ji buvo užblokuota kartu su grupe, ji lieka užblokuota.

Nario susietas paskyras rasite ir [moderavimo rodinyje `/modview`](./moderation.mdx#modview), su mygtuku „**Valdyti**“.

:::info
Komandai `/alt` ir jos mygtukams reikia leidimo **Blokuoti narius**.
:::

## 🛠️ Dvigubų paskyrų konfigūracija {#config}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Dvigubos paskyros**“.

<Settings start="alts" />

Ekranas atsidaro nuo nemokamo nustatymo [Viena paskyra asmeniui](#single-account), po jo eina susietų paskyrų sankcijos, kurios pažymėtos Premium ten, kur jos tokios yra.

### Susietų paskyrų sankcijos <span className="badge-premium">Premium</span> {#modes}

Kiekvienai sankcijai pasirinkite, kaip ji išplečiama grupei:

1. Dvigubų paskyrų ekrane spustelėkite „**Keisti**“ šalia „**Susietų paskyrų sankcijos**“.
2. Lange kiekvienai sankcijai pasirinkite režimą.

Ekrano parinkiklis „**Nustatyti viską į…**“ vienu metu pritaiko tą patį režimą visoms sankcijoms.

<SettingsModal name="altsModes" />

| Režimas | Poveikis | Kam taikoma |
|---|---|---|
| „**Iškart**“ *(numatytasis)* | Užblokavimas: visos susietos paskyros užblokuojamos iškart, esančios serveryje ar ne. Pašalinimas: serveryje esančios susietos paskyros taip pat pašalinamos. Mute, jail ir timeout: esančios paskyros baudžiamos iškart, kitos joms atvykus. | Visoms |
| „**Esančios iškart, kitos joms atvykus**“ | Esančios paskyros užblokuojamos iškart, nesančios užblokuojamos, jei prisijungia prie serverio per ban laiką. | Užblokavimui |
| „**Spąstai**“ | Baudžiama tik pasirinkta paskyra. Kita grupės paskyra, kuri atvyksta ar rašo sankcijos metu, laikoma sankcijos apėjimu ir gauna [apėjimo sankciją](#evasion). | Visoms, išskyrus pašalinimą |
| „**Išjungta**“ | Sankcija taikoma tik pasirinktai paskyrai. | Visoms |

### Grupinė sankcija {#group-sanction}

Kai sankcija išplečiama kelioms paskyroms, istorijoje ([`/sanctions`](./sanctions.mdx#search), `/modview`) ji rodoma kaip **viena grupinė sankcija** (pavyzdžiui, „**Grupinis blokavimas**“), kurioje išvardytos susijusios paskyros („**Paskyros**“) su kiekvienos būsena. Kiekviena paskyra išlaiko savo eilutę, pažymėtą „Priklauso grupinei sankcijai“. Grupinės sankcijos atšaukimas, ištrynimas ar keitimas (priežasties, trukmės) veikia visas paskyras vienu metu. Paskyra `/my-sanctions` mato tik savo eilutę.

### Apėjimo sankcija {#evasion}

Apėjimo sankcija taikoma susietai paskyrai, pagautai „**Spąstų**“ režimu: ji atvyksta į serverį arba rašo jame, kol galioja jos grupės sankcija.

1. Dvigubų paskyrų ekrane spustelėkite „**Keisti**“ šalia „**Apėjimo sankcija**“.
2. Lange pasirinkite „**Sankcija**“ ir, jei reikia, jos „**Trukmė**“.

<SettingsModal name="altsEvasion" />

- „**Likusi sankcijos dalis**“ *(numatytoji)*: paskyra dalijasi grupės sankcija iki jos pabaigos, be sankcijos savo vardu.
- **Sankcija** (užblokavimas, pašalinimas, mute, jail ar timeout): ji skiriama paskyros vardu, su sava trukme, o tada galioja visai grupei. Mute ar jail grįžta, jei paskyra palieka serverį ir vėl prie jo prisijungia. Palikite trukmę tuščią, jei sankcija turi būti visam laikui (pvz., `1h`, `3d`, `2w`).

:::info
Timeout visada reikalauja trukmės, daugiausia 28 dienų. Mute ir jail reikalauja, kad būtų sukonfigūruota jų [rolė](./sanctions.mdx#config).
:::

### Viena paskyra asmeniui {#single-account}

Su šiuo nustatymu, kuris nemokamas, kaip ir aptikimas per captcha, serveryje laisvai juda tik kiekvienos grupės **pagrindinė paskyra**. Kitos paskyros patalpinamos į **karantiną**, suteikiant jiems [jail rolę](./sanctions.mdx#jail) (sankcija „**Karantinas**“ istorijoje). Jos iš jo išeina pačios, jei tampa pagrindine paskyra arba pašalinamos iš grupės.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Dvigubos paskyros**“.
4. Spustelėkite „**Įjungti**“ šalia „**Viena paskyra asmeniui**“.

:::info
Šiam nustatymui reikia [jail rolės](./sanctions.mdx#jail). Jei jos nėra, langas siūlo „**Įjungti ir sukonfigūruoti jail**“: nustatymas įjungiamas, o antrinės paskyros patalpinamos į karantiną, kai tik rolė atsiranda.
:::

Norėdami pakeisti grupės pagrindinę paskyrą, naudokite `/alt` su viena iš paskyrų, tada parinkiklį „**Redaguoti grupės paskyrą**“.

RaidProtect prisimena, ar ryšį nustatė Jūsų komanda, ar botas ([captcha](./captcha.md#activity-alts)). Rankiniu būdu patvirtinus boto nustatytą ryšį, jis tampa Jūsų komandos ryšiu, o komandos nustatytas ryšys niekada nebevirsta boto ryšiu.

### Dvigubų paskyrų įspėjimai {#alerts}

Per captcha naujokas, tikėtinai susijęs su Jūsų serverio nariu, įspėja Jūsų komandą, kuri susieja arba ne. Iš anksto nustatytas ryšys neįspėja. Apie narį, kurį baudžiate ir kurio tikėtinas dvigubas paskyras RaidProtect žino, taip pat pranešama sankcijos patvirtinime arba įspėjimu „**Tikėtina dviguba paskyra: … (nubaustas narys)**“.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Dvigubos paskyros**“.
4. Eilutėje „**Dvigubų paskyrų įspėjimai**“ spustelėkite „**Ribos**“ arba „**Kanalas ir rolė**“. Eilutės santrauka aprašo kiekvieną ribą ir nurodo kanalą bei rolę.

**Ribos:**

| Nustatymas | Reikšmės | Numatytoji |
|---|---|---|
| „**Įspėjimo riba**“ | „**Niekada**“ (abejonės lieka captcha žurnaluose), „**Silpna**“, „**Tikėtina**“ arba „**Stipri**“: pasitikėjimas, nuo kurio komanda įspėjama | Tikėtina |
| „**Automatinio susiejimo riba**“ | „**Tikėtina**“, „**Stipri**“ arba „**Niekada automatiškai**“: pasitikėjimas, nuo kurio captcha susieja pati. Komanda ir jau sudarytos grupės niekada nesusiejamos automatiškai | Stipri |

Įspėjimo riba visada griežtai žemesnė už automatinio susiejimo ribą.

**Kanalas ir rolė:** pasirinkite „**Įspėjimų kanalas**“ (nebūtina: kitaip naudojamas [pranešimų](./reports.md) kanalas, tada captcha žurnalai, be paminėjimo) ir „**Paminėjimas**“: rolę, @everyone arba @here. Žymimieji langeliai „**Sukurti kanalą**“ ir „**Sukurti rolę**“ leidžia RaidProtect sukurti kanalą #dvigubu-paskyru-ispejimai, uždarytą @everyone, ir rolę „Dvigubų paskyrų įspėjimai“; pažymėtas langelis viršesnis už pasirinktą kanalą ar rolę. Rolė informuojama apie pirmą įtariamą paskyrą, o paskui kas 5 įspėjimus arba kas valandą.

Įspėjime kiekviena tikėtina paskyra turi savo eilutę ir savo meniu „...“: „**Susieti**“ arba „**Palikti nesusietą**“ abejonės atveju, „**Atsieti**“ arba „**Palikti susietą**“ iš anksto nustatytam ryšiui. Pasirinkimas pakeičia meniu rezultatu ir sprendusiojo vardu; įspėjimas apdorotas, kai apdorotos visos jo eilutės.

## Dažniausiai užduodami klausimai {#faq}

### Ar dvigubos paskyros bendros keliuose serveriuose?

Ne. Grupės priklauso tik Jūsų serveriui ir niekas nesidalijama su kitais serveriais.

### Ar RaidProtect dviguboms paskyroms aptikti naudoja IP adresą? {#ip}

Ne. Mes niekada negauname IP adreso: botas jo negauna iš Discord, o [captcha Activity](./captcha.md#privacy) veikia per Discord tarpinį serverį, kuris jo neperduoda. Dvigubas paskyras susieja Jūsų komanda su `/alt` arba jas aptinka įrenginio patikra, atliekama gavus nario sutikimą. Ryšys, pagrįstas vien įrenginiu, niekada netaikomas automatiškai: jis siūlomas Jūsų komandai. Daugiau sužinosite perskaitę mūsų straipsnį apie [captcha ir patikrą Discord](/lt/learn/captcha-discord#alts).

### Kas nutinka, kai atblokuoju vieną iš paskyrų?

Panaikinus vienos paskyros sankciją, ji panaikinama visoms grupės paskyroms.

### Ar galiu susieti paskyrą, kurios nėra mano serveryje?

Taip. `/alt` skydelyje spustelėkite „**Susieti narį**“ ir įveskite jos Discord ID.

### Kas gali naudoti /alt?

Nariai, turintys leidimą **Blokuoti narius**.
