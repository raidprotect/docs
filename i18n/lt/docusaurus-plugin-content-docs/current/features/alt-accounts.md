---
title: "Dvigubos paskyros Discord: aptikimas ir sankcijos"
heading: "Dvigubos paskyros: kaip jas aptikti ir bausti"
sidebar_label: Dvigubos paskyros
description: "Aptikite dvigubas paskyras Discord serveryje, susiekite jas su /alt ir neleiskite užblokuotam nariui sugrįžti su antra paskyra."
keywords: ["multi paskyra", "antra paskyra", "alt paskyra", "kita paskyra", "ban apėjimas", "užblokuotas grįžta", "blokavimo vengimas"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Užblokuojate narį savo Discord serveryje, o kitą dieną jis sugrįžta su antra paskyra. RaidProtect **dvigubos paskyros** leidžia Jūsų komandai nurodyti, kad kelios paskyros priklauso vienam žmogui. Vienos paskyros [sankcijos](./sanctions.mdx) tada taikomos ir kitoms.

<ExperimentCard title="Identity Update">

**Identity Update** yra eksperimentas, skirtas tik <PremiumTag /> serveriams.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Kam skirta:** susieti to paties žmogaus paskyras, kad jis neapeitų sankcijų.
- <BotIcon name="Alert" />**Pagal numatytuosius nustatymus:** per captcha tikėtina dviguba paskyra įspėja Jūsų komandą; botas pats susieja tik paskyras su pasitikėjimu „**Stipri**“.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Moderavimas', 'Dvigubos paskyros']} />

</InBrief>

## <BotIcon name="User" />Kaip veikia dvigubos paskyros? {#working}

**Grupė** sujungia paskyras, kurias Jūsų komanda laiko tuo pačiu žmogumi. Grupės priklauso tik Jūsų serveriui: niekas nesidalijama su kitais serveriais. Paskyra į grupę patenka dviem būdais:

- **Jūsų komandos veiksmu**, [komanda `/alt`](#alt).
- **Per captcha**: [captcha Activity](./captcha.md#activity-alts) gali pati susieti dvi paskyras, kai tikrai tas pats žmogus, arba [įspėti Jūsų komandą](#alerts) apie tikėtiną ryšį. Ji remiasi įrenginiu, [niekada IP adresu](#ip).

Kai paskyros susietos:

- **Bendros sankcijos** <PremiumTag />: užblokavimas, pašalinimas, mute, jail ir timeout taikomi ir kitoms grupės paskyroms pagal [režimą](#modes), kurį pasirenkate kiekvienai sankcijai. Sankcija lieka nurodytos paskyros vardu, kitos gauna jos būseną. Discord AutoMod skirti timeout ir mute taip pat taikomi kitoms.
- **Bendras panaikinimas**: panaikinus bet kurios paskyros sankciją, ji panaikinama visoms.
- **Grupinė paieška**: [ieškant paskyros sankcijų](./sanctions.mdx#search) rodomos ir kitų grupės paskyrų sankcijos.
- **Žurnalai**: ryšiai, pašalinimai ir pagrindinės paskyros pakeitimai įrašomi į [moderavimo žurnalus](./moderation.mdx#logs). Sankcijos žurnale susietos paskyros nurodomos su naudotojo vardu, o embed formatu pateikiamame žurnale yra mygtukas „**Susietos paskyros**“, atidarantis nubausto nario `/alt` skydelį.

Sankcija **niekada** netaikoma paskyroms, moderuojančioms serverį (administravimas, serverio valdymas, narių blokavimas, pašalinimas ar apribojimas), savininkui ir botams.

**Ribos:** paskyrų skaičius grupėje ir grupių skaičius neribojami. Sankcija vienu metu taikoma iki **10 susietų paskyrų**: kitos baudžiamos kitą kartą parašius žinutę ar prisijungus, o mygtukas po sankcija nubaudžia jas iškart.

## <BotIcon name="Invite" />Paskyrų susiejimas su /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Be parinkčių** komanda parodo serverio susietų paskyrų grupių sąrašą. Mygtukas „**Susieti paskyras**“ ten susieja du serverio narius arba dvi paskyras, kurių serveryje nėra, pagal jų ID.
- **Su `[user]`** ji parodo tos paskyros grupę arba tik tą paskyrą, jei ji su niekuo nesusieta. Kiekviena paskyra rodoma su savo būsena (užblokuota serveryje, serveryje, ne serveryje, karantine), pagrindinė paskyra pirma.
- **Su `[user]` ir `[other]`** ji tiesiogiai susieja abi paskyras kaip tą patį žmogų.

Vietoje `[user]` ir `[other]` įrašykite norimų paskyrų paminėjimą arba [ID](../guides/id.mdx). Botų susieti negalima. `/alt` mygtukams reikia to paties leidimo kaip ir komandai.

Jei viena grupės paskyra jau užblokuota, susietos paskyros dalijasi tuo pačiu užblokavimu <PremiumTag />. RaidProtect siūlo „**Taip pat užblokuoti**“ kitas paskyras, „**Panaikinti blokavimą**“ užblokuotai paskyrai visiems arba nuspręsti „**Vėliau**“.

### Grupės valdymas {#manage-group}

Grupės skydelyje „**Susieti narį**“ prideda paskyrą: serverio narį arba Discord ID paskyros, kurios serveryje nėra. Kiekviena paskyra turi ir meniu „...“:

- „**Pagrindinė paskyra**“ padaro ją paskyra, kuri lieka, kai [Viena paskyra asmeniui](#single-account) įjungta.
- „**Atidaryti jo /alt**“ parodo jos skydelį.
- „**Pašalinti iš grupės**“ nutraukia ryšį. Pašalinta paskyra nebelaikoma tuo pačiu žmogumi, bet jei buvo užblokuota kartu su grupe, lieka užblokuota.

Nario susietas paskyras rasite ir [moderavimo rodinyje `/modview`](./moderation.mdx#modview), su mygtuku „**Valdyti**“.

## <BotIcon name="Settings" />Dvigubų paskyrų nustatymas {#config}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Dvigubos paskyros**“.

<Settings start="alts" />

Ekranas prasideda nustatymu [Viena paskyra asmeniui](#single-account), toliau eina susietų paskyrų sankcijos.

### Susietų paskyrų sankcijos <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderavimas', 'Dvigubos paskyros', 'Susietų paskyrų sankcijos']} />

<PremiumCard only compact>

Kiekvienai sankcijai pasirinkite, kaip ji taikoma grupei: spustelėkite „**Keisti**“, tada pasirinkite režimą kiekvienai. Parinkiklis „**Nustatyti viską į…**“ ekrane vienu metu pritaiko tą patį režimą visoms sankcijoms.

</PremiumCard>

<SettingsModal name="altsModes" />

| Režimas | Poveikis | Kam taikoma |
|---|---|---|
| „**Iškart**“ *(numatytasis)* | Užblokavimas: visos susietos paskyros užblokuojamos iškart, esančios serveryje ar ne. Pašalinimas: serveryje esančios susietos paskyros taip pat pašalinamos. Mute, jail ir timeout: esančios paskyros baudžiamos iškart, kitos joms atvykus. | Visoms |
| „**Esančios iškart, kitos joms atvykus**“ | Esančios paskyros užblokuojamos iškart, nesančios užblokuojamos, jei prisijungia prie serverio per ban laiką. | Užblokavimui |
| „**Spąstai**“ | Baudžiama tik pasirinkta paskyra. Kita grupės paskyra, kuri atvyksta ar rašo sankcijos metu, laikoma sankcijos apėjimu ir gauna [apėjimo sankciją](#evasion). | Visoms, išskyrus pašalinimą |
| „**Išjungta**“ | Sankcija taikoma tik pasirinktai paskyrai. | Visoms |

### Grupinė sankcija {#group-sanction}

Kai sankcija taikoma keliose paskyrose, istorijoje ([`/sanctions`](./sanctions.mdx#search), `/modview`) rodoma **viena grupinė sankcija**, pavyzdžiui, „**Grupinis blokavimas**“. Joje išvardytos susijusios paskyros („**Paskyros**“) su kiekvienos būsena.

- Grupinės sankcijos atšaukimas, ištrynimas ar keitimas (priežastis, trukmė) veikia visas paskyras vienu metu.
- Kiekviena paskyra turi savo eilutę su žyma „Priklauso grupinei sankcijai“. Tik ją narys mato komandoje `/my-sanctions`.

### Apėjimo sankcija {#evasion}

<SettingsPath to={['Moderavimas', 'Dvigubos paskyros', 'Apėjimo sankcija']} />

Ji taikoma susietai paskyrai, kuriai nustatytas režimas „**Spąstai**“: ji prisijungia prie serverio arba jame rašo vykstant jos grupės sankcijai. Spustelėkite „**Keisti**“, tada pasirinkite „**Sankcija**“ ir, jei reikia, jos „**Trukmė**“:

- „**Likusi sankcijos dalis**“ *(numatytoji)*: paskyra dalijasi grupės sankcija iki jos pabaigos, be sankcijos savo vardu.
- **Sankcija** (užblokavimas, pašalinimas, mute, jail ar timeout): ji skiriama paskyros vardu, su sava trukme, o tada galioja visai grupei. Mute ar jail grįžta, jei paskyra palieka serverį ir vėl prie jo prisijungia. Palikite trukmę tuščią, jei sankcija turi būti visam laikui (pvz., `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Timeout visada reikalauja trukmės, daugiausia 28 dienų. Mute ir jail reikalauja, kad būtų sukonfigūruota jų [rolė](./sanctions.mdx#config).
:::

### Viena paskyra asmeniui {#single-account}

<SettingsPath to={['Moderavimas', 'Dvigubos paskyros', 'Viena paskyra asmeniui']} />

Spustelėkite „**Įjungti**“, kad serveryje liktų tik kiekvienos grupės **pagrindinė paskyra**. Kitos paskyros patalpinamos į **karantiną** su [jail role](./sanctions.mdx#jail) (sankcija „**Karantinas**“ istorijoje). Jos išeina iš jo pačios, jei tampa pagrindine paskyra arba pašalinamos iš grupės.

:::info
Šiam nustatymui reikia [jail rolės](./sanctions.mdx#jail). Jei jos nėra, langas siūlo „**Įjungti ir sukonfigūruoti jail**“: nustatymas įjungiamas, o antrinės paskyros patalpinamos į karantiną, kai tik rolė atsiranda.
:::

Norėdami pakeisti grupės pagrindinę paskyrą, naudokite `/alt` su viena iš paskyrų, tada parinkiklį „**Redaguoti grupės paskyrą**“.

RaidProtect prisimena, ar ryšį nustatė Jūsų komanda, ar botas ([captcha](./captcha.md#activity-alts)). Rankiniu būdu patvirtinus boto nustatytą ryšį, jis tampa Jūsų komandos ryšiu, o komandos nustatytas ryšys niekada nebevirsta boto ryšiu.

### Dvigubų paskyrų įspėjimai {#alerts}

<SettingsPath to={['Moderavimas', 'Dvigubos paskyros', 'Dvigubų paskyrų įspėjimai']} />

Jūsų komanda įspėjama dviem atvejais:

- **Per captcha**, kai atvykėlis tikėtinai susijęs su Jūsų serverio nariu. Jūsų komanda pasirenka, ar susieti. Iš karto nustatytas ryšys neįspėja.
- **Skiriant sankciją**, kai RaidProtect žino tikėtinas nubausto nario dvigubas paskyras. Jos nurodomos sankcijos patvirtinime arba įspėjime „**Tikėtina dviguba paskyra: … (nubaustas narys)**“.

Spustelėkite „**Ribos**“ arba „**Kanalas ir rolė**“, kad nustatytumėte šiuos įspėjimus. Eilutės santrauka aprašo kiekvieną ribą ir nurodo kanalą bei rolę.

**Ribos:**

| Nustatymas | Reikšmės | Numatytoji |
|---|---|---|
| „**Įspėjimo riba**“ | „**Niekada**“ (abejonės lieka captcha žurnaluose), „**Silpna**“, „**Tikėtina**“ arba „**Stipri**“: pasitikėjimas, nuo kurio komanda įspėjama | Tikėtina |
| „**Automatinio susiejimo riba**“ | „**Tikėtina**“, „**Stipri**“ arba „**Niekada automatiškai**“: pasitikėjimas, nuo kurio captcha susieja pati. Komanda ir jau sudarytos grupės niekada nesusiejamos automatiškai | Stipri |

Įspėjimo riba visada griežtai žemesnė už automatinio susiejimo ribą.

**Kanalas ir rolė:**

- „**Įspėjimų kanalas**“: neprivaloma. Nepasirinkus kanalo, įspėjimai siunčiami į [pranešimų](./reports.md) kanalą, o tada į captcha žurnalus, be paminėjimo.
- „**Paminėjimas**“: rolė, `@everyone` arba `@here`. Rolė įspėjama pirmo įtariamo atveju, tada kas 5 įspėjimus arba kas valandą.
- „**Sukurti kanalą**“ ir „**Sukurti rolę**“: RaidProtect sukuria kanalą #dvigubu-paskyru-ispejimai, uždarytą `@everyone`, ir rolę „Dvigubų paskyrų įspėjimai“. Pažymėtas langelis turi pirmenybę prieš pasirinktą kanalą ar rolę.

**Įspėjimo tvarkymas:** kiekviena tikėtina paskyra turi savo eilutę ir meniu „...“. Esant abejonei pasirinkite „**Susieti**“ arba „**Palikti nesusietą**“, o iškart nustatytam ryšiui „**Atsieti**“ arba „**Palikti susietą**“. Pasirinkimas pakeičia meniu rezultatu ir sprendusiojo vardu; įspėjimas laikomas sutvarkytu, kai sutvarkytos visos jo eilutės.

## Dažniausiai užduodami klausimai {#faq}

### Kaip sužinoti, ar narys turi dvigubą paskyrą Discord?

Su RaidProtect [captcha](./captcha.md#activity-alts) atvykėlis, tikėtinai valdomas to paties žmogaus kaip ir Jūsų serverio narys, pranešamas Jūsų komandai. Norėdami pamatyti paskyras, jau susietas su nariu, naudokite `/alt` su jo paminėjimu arba [ID](../guides/id.mdx).

### Kaip neleisti užblokuotam nariui sugrįžti su kita paskyra?

Susiekite jo paskyras su `/alt`. Su režimu „**Iškart**“ vienos paskyros užblokavimas užblokuoja ir visas kitas, net tas, kurios nėra serveryje. Sankcijų taikymas grupei skirtas tik [Premium](/premium) serveriams.

### Kaip uždrausti dvigubas paskyras Discord serveryje?

Įjunkite [Viena paskyra asmeniui](#single-account): prieigą prie serverio išlaiko tik kiekvienos grupės pagrindinė paskyra, kitos patalpinamos į karantiną su Jail role. Nustatymas veikia susietas paskyras, susietas Jūsų komandos ar per captcha.

### Ar dvigubos paskyros bendros skirtinguose serveriuose?

Ne. Grupės priklauso tik Jūsų serveriui ir niekas nesidalijama su kitais serveriais.

### Ar RaidProtect naudoja IP adresą dvigubų paskyrų aptikimui? {#ip}

Ne. Mes niekada negauname IP adreso: botas jo negauna iš Discord, o [captcha Activity](./captcha.md#privacy) veikia per Discord tarpinį serverį, kuris jo neperduoda. Dvigubas paskyras susieja Jūsų komanda su `/alt` arba jas aptinka įrenginio patikra, atliekama gavus nario sutikimą. Ryšys, pagrįstas vien įrenginiu, niekada netaikomas automatiškai: jis siūlomas Jūsų komandai. Daugiau sužinosite perskaitę mūsų straipsnį apie [captcha ir patikrą Discord](/learn/captcha-discord#alts).

### Kas nutinka, kai atblokuoju vieną iš paskyrų?

Panaikinus vienos paskyros sankciją, ji panaikinama visoms grupės paskyroms.

### Ar galiu susieti paskyrą, kurios nėra mano serveryje?

Taip. `/alt` skydelyje spustelėkite „**Susieti narį**“ ir įveskite jos Discord ID.

### Kas gali naudoti /alt?

Nariai, turintys leidimą **Blokuoti narius**.
