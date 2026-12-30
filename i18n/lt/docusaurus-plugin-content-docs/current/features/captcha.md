---
title: "Discord captcha: naujų narių patikra"
heading: "Captcha: naujų narių patikra"
sidebar_label: Captcha (Patikra)
description: "Pridėkite captcha prie Discord serverio įėjimo: kiekvienas naujas narys įrodo esąs žmogus, o reidai ir selfbotai lieka už durų."
keywords: ["verifikacija", "žmogus ar robotas", "botai prisijungiant", "narių patvirtinimas", "selfbotai"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Reidai](/learn/discord-raid) ir [selfbotai](/learn/self-bot) į Jūsų Discord serverį įleidžia automatines paskyras. RaidProtect **captcha** juos sustabdo prie įėjimo: kiekvienas naujas narys turi išspręsti nedidelę dėlionę, kad pasiektų Jūsų kanalus. Ji neprivaloma, o Jūs pasirenkate, kada ją taikyti: kiekvienam atvykėliui, tik per reidą arba ir įtartinoms paskyroms.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Kam skirta:** įleisti žmones ir sustabdyti automatines paskyras dar prieš pirmą žinutę.
- <BotIcon name="Time" />**Pagal numatytuosius nustatymus:** įjungta taikoma kiekvienam atvykėliui, su 3 bandymais ir 30 sekundžių dėlionei išspręsti.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Atvykimai', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Kaip veikia captcha? {#working}

Reidas beveik visada remiasi vienkartinėmis paskyromis, sukurtomis serijomis, kurios visos prisijungia per kelias sekundes. Žmogus nedidelę dėlionę išsprendžia lengvai; scenarijus to nepajėgia arba išsiduoda. Todėl captcha sustabdo tokias paskyras **dar prieš** joms parašant bent vieną žinutę.

Ji veikia su role **@Nepatikrintas** ir kanalu **#patikra**. Kai naudotojas prisijungia prie Jūsų serverio:

1. **Jis laukia prie įėjimo.** Suteikiame jam rolę **@Nepatikrintas**, kuri riboja prieigą tik prie kanalo **#patikra**. Ten jis paminimas, o paminėjimas ištrinamas: taip jis randa kanalą.
2. **Jis atlieka patikrą.** Spustelėja mygtuką „**Patikrinti**“ žinutėje „**Patikros sistema**“ ir išsprendžia dėlionę [RaidProtect Activity](#activity), neišeidamas iš Discord. Jei pasirinkote [klaviatūrą Discord](#keypad), vietoj to jis įveda kodą, rodomą paveikslėlyje.
3. **Jei pavyksta, jis įeina.** Rolė **@Nepatikrintas** pašalinama ir narys gauna prieigą prie serverio. Tuo metu jis gauna [automatines roles](./onboarding.md#autorole) ir [sveikinimo žinutę](./onboarding.md#welcome-message).
4. **Jei bandymai baigiasi, jis baudžiamas.** Pagal [Jūsų nustatymą](#difficulty) jis pašalinamas, patalpinamas į jail arba užblokuojamas kelioms minutėms, kol galės bandyti iš naujo. [Antra nesėkmė per 24 val.](#lock) užrakina captcha 24 val.

**Narys, kuris nebando captcha, pagal numatytuosius nustatymus nepašalinamas.** Jis lieka serveryje be prieigos, kol bus patikrintas. Galite nustatyti [laiką iki pašalinimo](#timeout).

**Žinutė „Patikros sistema“** vienoda visiems atvykėliams, o kanale **#patikra** niekas negali rašyti. Jos mygtukas „**Versti**“ išverčia ją nario kalba. Jei žinutė ištrinama, RaidProtect pats ją paskelbia iš naujo kitam atvykėliui, atidarius Captcha ekraną arba su `/display`.

**Žurnaluose** kiekvienas atvykimas pažymimas su paskyros sukūrimo data, taip pat sėkmės, nesėkmės ir pasibaigę laikai. Sėkmės žurnalas nurodo atliktą patikrą („**Activity dėlionė**“, „**Klaviatūra Discord**“ arba „**Įvestas kodas**“) ir sugaištą laiką.

:::warning
RaidProtect pats nustato rolės **@Nepatikrintas** leidimus. Galite pervadinti rolę ir kanalą, bet jų netrinkite. RaidProtect reikia leidimų `KICK_MEMBERS` ir `MANAGE_ROLES`, ir jis turi būti aukščiau už rolę **@Nepatikrintas**.
:::

### Dėlionė Activity {#activity}

Mygtukas „**Patikrinti**“ atidaro **RaidProtect Activity**: narys nedidelę dėlionę sprendžia tiesiai Discord, kompiuteryje ar mobiliajame įrenginyje, naudojant Jūsų serverio spalvas ir kanalų nuorodas iš Jūsų [Onboarding](../guides/onboarding.md). [Premium](/premium) serveryje, turinčiame piktogramą, ji rodoma vietoj RaidProtect logotipo. Patikrintas narys ten pamato savo [sveikinimo kortelę](./onboarding.md#welcome-message).

Activity atsitiktinai parenka vieną iš dviejų uždavinių, tarp tų, kurie pažymėti [Sudėtingume](#difficulty):

- **Dalies vilkimas:** narys nuvelka logotipą (arba Jūsų serverio piktogramą) į jo vietą.
- **Taškų sujungimas:** narys nubrėžia liniją, jungiančią taškus iš eilės (pavyzdžiui, nuo 1 iki 4), nepakeldamas piršto.

Per reidą arba nariui, kuriam ką tik nepavyko, Activity gali pateikti sudėtingesnį uždavinį. Kiekvienas uždavinys taip pat tikrina nario judesį: per tobulas, pakartotas arba scenarijaus sukurtas brėžinys aptinkamas net tada, kai dalis atkeliauja į tinkamą vietą.

<details>
<summary>Visi atvejai: nepavykusi dėlionė, robotas, komandos peržiūra, atsisakytas sutikimas</summary>

- **Nepavykusi dėlionė:** kiekviena nesėkmė sunaudoja vieną bandymą, o numatyta sankcija skiriama, kai bandymai baigiasi. Activity pirmiausia praneša nariui rezultatą, o tada taikoma sankcija.
- **Sėkmė:** narys patikrinamas, kai išeina iš sėkmės ekrano. Jei per tą laiką jis spusteli „**Patikrinti**“, jo patikra pritaikoma iš karto, o ne paleidžiama Activity iš naujo.
- **Robotas:** automato išspręsta captcha baudžiama iš karto, kaip ir pasibaigus bandymams: pašalinimas, jail arba blokavimas pagal Jūsų nustatymą.
- **Jūsų komandos peržiūra:** kilus abejonių narys lieka sulaikytas prie įėjimo, be tekančio laiko, o Jūsų komanda gauna automatinę captcha ataskaitą. Ji patenka į [pranešimų](./reports.md) kanalą, jei jo nėra, į [captcha žurnalus](#logs), o jei ir jų nėra, į serverio žurnalus. Kai ataskaita perimta, siūlomi mygtukai „**Įleisti**“, „**Susieti su kitu nariu**“ (su [Identity Update](#activity-alts)) ir „**Atmesti**“, kuris pritaiko Jūsų captcha nesėkmės veiksmą (pašalinimą, jail ar blokavimą): sankcijų meniu ten nerodomas.
- **Jail pasibaigus bandymams:** šis jail neturi trukmės ir taip pat atidaro peržiūros ataskaitą. „**Įleisti**“ panaikina jail ir patvirtina narį, kitu atveju nubauskite jį.
- **Atsisakytas sutikimas:** jei rodomas [sutikimo](#consent) žingsnis ir narys atsisako leisti tikrinti savo įrenginį, jam pritaikomas nesėkmės veiksmas, kaip ir pasibaigus bandymams (pašalinimas, jail ar blokavimas).

</details>

### Jei Activity neatsidaro {#fallback}

Kai kuriuose įrenginiuose Activity nepasileidžia. Po kelių sekundžių narys gauna mygtuką „**Patikrinti naršyklėje**“: ta pati patikra atsidaro jo naršyklėje, kur jis prisijungia per Discord. Nuoroda eina per Discord tarpinį serverį (proxy), todėl RaidProtect čia taip pat nemato jo IP adreso. Jei puslapis irgi neatsidaro, dar kartą spustelėjus „**Patikrinti**“ siunčiama ta pati nuoroda.

### Klaviatūra Discord {#keypad}

Kai kurie nariai dvejoja atidaryti Activity, manydami, kad tai sukčiavimas. Galite jiems pasiūlyti vietoj to įvesti kodą klaviatūra Discord žinutėje: parinkiklyje „**[Būsena](#display-mode)**“ pasirinkite „**Klaviatūra Discord (nerekomenduojama)**“.

- Mygtukas „**Patikrinti**“ nariui laikinoje žinutėje išsiunčia paveikslėlį su 5 simbolių kodu (skaitmenys ir raidės nuo A iki F) ir 16 klavišų klaviatūrą, kuri kiekvienos captcha metu sumaišoma. „**Ištrinti**“ pradeda įvedimą iš naujo.
- Kodas tikrinamas, kai įvestas pilnas. Neteisingas kodas kainuoja vieną bandymą, taikant tuos pačius [bandymus ir tą patį nesėkmės veiksmą](#difficulty) kaip ir dėlionei.
- Sėkmės atveju narys mato, po kiek laiko pateks į serverį (maždaug po penkiolikos sekundžių), ir gali spustelėti „**Gauti pranešimus apie sankcijas**“, kad pridėtų RaidProtect prie savo paskyros: apie sankciją jis bus informuotas net palikęs serverį.
- Žinutė „**Patikros sistema**“ lieka ta pati, o [komandos testas](#test-mode) pateikia klaviatūrą: rodomas tik rezultatas, niekas netaikoma.

:::warning Kodėl nerekomenduojama?
Klaviatūra neaptinka dvigubų paskyrų, o robotas ją išsprendžia lengviau nei Activity. Captcha ekranas tai primena po būsena. Naudokite Activity, nebent Jūsų nariai tikrai jos atsisako.
:::

Perėjus nuo Activity prie klaviatūros arba atvirkščiai, captcha žinutė lieka vietoje. [Activity sutikimas](#consent) klaviatūrai netaikomas: jos pasirinkimo laukas ekrane išnyksta.

### Privatumas: jokių IP adresų {#privacy}

RaidProtect negauna captcha atliekančių narių IP adreso, o pati Activity tai parodo nariui.

Aptikdama automatus ir dvigubas paskyras, Activity tikrina nario įrenginį. Tai, ką renkame, padeda atpažinti jau matytą įrenginį, o ne sužinoti, kas juo naudojasi. Žingsnis, kuriame narys informuojamas ir prašoma jo sutikimo, nustatomas per [sutikimą](#consent).

<details>
<summary>Ką RaidProtect nuskaito ir ko nenuskaito</summary>

- **Discord viduje, be išorinės svetainės:** Activity atsidaro Discord, o jos duomenų mainai eina per Discord tarpinį serverį (proxy), kuris mums nepersiunčia nario IP adreso. Mes jo niekada nematome, todėl negalime nei jo saugoti, nei lyginti. Tai galioja ir [patikrai naršyklėje](#fallback). Pats botas jo irgi negauna: Discord jo neatskleidžia jokiam botui.
- **Jūsų komanda mato tik rezultatą:** sėkmę, nesėkmę, peržiūrą arba dvigubų paskyrų ryšį, bet niekada įrenginio ypatybių.

</details>

Narys gali paprašyti ištrinti savo patikros duomenis adresu [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Tada jis captcha atlieka iš naujo, o jo sankcijos lieka.

Norėdami suprasti skirtingus narių tikrinimo būdus, perskaitykite mūsų straipsnį apie [captcha ir patikrą Discord](/learn/captcha-discord).

### Captcha aptiktos dvigubos paskyros <span className="badge-experiment">Eksperimentas</span> {#activity-alts}

Su [Identity Update](./alt-accounts.md) Activity taip pat aptinka atvykstančius narius, kuriuos tikriausiai valdo tas pats asmuo kaip ir Jūsų serverio narį:

<details>
<summary>Tikras ryšys, tikėtinas ryšys, nepritaikytas ryšys: kas vyksta kiekvienu atveju</summary>

- **Tikras ryšys:** paskyros automatiškai susiejamos per [`/alt`](./alt-accounts.md#alt). Captcha žurnaluose tai nurodoma su „**Atsieti**“ ir „**Palikti susietą**“ paskyros meniu „...“. Jei grupei skirta sankcija arba jei [Viena paskyra asmeniui](./alt-accounts.md#single-account) sulaiko jos antrines paskyras, atvykstantis narys gauna grupės sankciją arba patenka į karantiną.
- **Tikėtinas ryšys:** jei [Viena paskyra asmeniui](./alt-accounts.md#single-account) įjungta, narys patenka į peržiūrą. „**Susieti su kitu nariu**“ susieja jas per `/alt` ir įleidžia narį; jei nė viena paskyra nebuvo aptikta, langas prašo pasirinkti narį („**Paskyra, jau esanti serveryje**“). Kitu atveju narys įeina, o Jūsų komanda gauna [dvigubos paskyros perspėjimą](./alt-accounts.md#alerts): kiekviena tikėtina paskyra ten turi savo eilutę su „**Susieti**“ ir „**Palikti nesusietą**“ jos meniu „...“. Vienas pasirinkimas išsprendžia eilutę ir nurodo, kas tai padarė; perspėjimas laikomas apdorotu, kai išspręstos visos jo eilutės.
- **Nepritaikytas tikras ryšys:** niekas automatiškai nesusiejama, jei grupės paskyra priklauso serverio komandai, jei atvykstantis narys susietas su keliomis `/alt` grupėmis arba jei abi paskyros jau turi savo grupes (dvi grupės automatiškai niekada nesujungiamos). Tada ryšys Jums pasiūlomas tokiu pat būdu.

</details>

Rodomos tik Jūsų serverio paskyros: apie kitus serverius nesakoma nieko. Patikimumo riba, nuo kurios komanda perspėjama, ir riba, nuo kurios captcha pati susieja paskyras, nustatomos [dvigubų paskyrų perspėjimuose](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

**Identity Update** yra eksperimentas, skirtas tik <PremiumTag /> serveriams.

</ExperimentCard>

## <BotIcon name="Settings" />Kaip nustatyti captcha? {#config}

1. Naudokite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Captcha**“.
4. Pasirinkite kanalą, kuriame bus atliekamos captcha, arba naudokite mygtuką „**Sukurti man vieną**“.
5. Spustelėkite „**Įjungti**“. Sukuriama rolė **@Nepatikrintas** ir jos leidimai nustatomi visuose kanaluose.

Captcha pradeda veikti paleidžiamas **Visada**, su 3 bandymais, 30 sekundžių dėlionei išspręsti ir be laiko iki pašalinimo. Vėliau kiekvieną nustatymą keičiate tame pačiame ekrane. Toliau esantys skyriai eina iš viršaus į apačią.

<Settings start="captcha" />

### Būsena {#display-mode}

<SettingsPath to={['Atvykimai', 'Captcha', 'Būsena']} />

Pasirinkimo laukas „**Būsena**“ įjungia arba išjungia captcha:

| Pasirinkimas | Poveikis |
|---|---|
| „**Įjungta**“ | Žinutė „**Patikros sistema**“ paskelbiama kanale, o atvykstantys captcha atlieka pagal jos [paleidimą](#trigger). |
| „**Klaviatūra Discord (nerekomenduojama)**“ | Kaip „**Įjungta**“, tačiau užduotis yra kodas, įvedamas [klaviatūra Discord](#keypad), be Activity. |
| „**Išjungta**“ | Jokios patikros: atvykstantys patenka tiesiai į serverį. Jūsų konfigūracija išsaugoma. |
| „**Ištrinti**“ | Ištrina konfigūraciją ir patikros rolę. RaidProtect paprašo patvirtinimo. |

:::tip
Kad captcha nekristų į akis ne reidų metu, geriau nustatykite [paleidimą](#trigger) **Automatinis**, o ne ją išjunkite.
:::

### Paleidimas {#trigger}

<SettingsPath to={['Atvykimai', 'Captcha', 'Paleidimas']} />

Pasirinkimo laukas „**Paleidimas**“ nusprendžia, kada atvykstantys atlieka captcha:

| Paleidimas | Kada taikoma captcha |
|---|---|
| **Visada**, numatytasis | Kiekvieną kartą atvykus, be sąlygų. |
| **Automatinis** | Tik per reidą arba esant aukštam DISCON lygiui. Kiti atvykstantys patenka tiesiai. |
| **Išmanus** | Kaip Automatinis, plius įtartinai atrodančios paskyros. |

Su **Automatinis** captcha per reidą taikoma tik tada, kai [Auto RaidMode](./raid-mode.md#action) nustatytas į „**Siųsti į captcha**“ arba „**Captcha užšaldyta reido metu**“, ir per [DISCON](./discon.md) perspėjimą nuo 3 lygio.

**Išmanus** paleidimas įvertina kiekvieno atvykstančiojo profilį. Narys, kurį Jūsų komanda patvirtino rankiniu būdu, niekada nelaikomas įtartinu.

### Kanalas ir rolė {#channel}

- **Patikros kanalas:** mygtukas „**Keisti**“ pakeičia kanalą, kuriame paskelbiama žinutė „**Patikros sistema**“. Kai su kanalu kyla problema, ten rodoma perspėjimo piktograma, žr. [ekrano perspėjimus](#alerts). Tame pačiame ekrane pasirenkamas ir [captcha žurnalų](#logs) kanalas.
- **Patikroje esančių narių rolė:** rolė **@Nepatikrintas**, sukuriama įjungiant. Ekrane jos pakeisti negalima, bet galite ją pervadinti serverio nustatymuose.

### Sudėtingumas {#difficulty}

<SettingsPath to={['Atvykimai', 'Captcha', 'Sudėtingumas']} />

Spustelėkite „**Keisti**“ šalia eilutės „**Sudėtingumas**“, kurioje apibendrinti šie nustatymai, kad juos pakeistumėte lange.

<SettingsModal name="captchaDifficulty" />

| Nustatymas | Reikšmės | Numatytoji |
|---|---|---|
| „**Bandymai**“ | nuo 1 iki 10 bandymų | 3 bandymai |
| „**Bandymai baigėsi**“ | „**Bandymai baigėsi: pašalinti**“, „**Bandymai baigėsi: jail**“ arba „**Bandymai baigėsi: blokuoti 10 min.**“ | Pašalinti |
| „**Sprendimo laikas**“ | Išjungta, 15, 30 arba 45 sekundės, 1, 2, 3 arba 5 minutės: laikas, skiriamas dėlionei išspręsti, skaičiuojamas nuo pirmo uždavinio | 30 sekundžių |
| „**Siūlomi uždaviniai**“ | „**Dėlionė**“ (dalies nuvilkimas į jos vietą) ir „**Sujungti taškus**“, bent vienas: kiekvienas naujas uždavinys atsitiktinai parenkamas iš pažymėtųjų. Tik su Activity | Abu |

Kai bandymai baigiasi:

- „**Bandymai baigėsi: pašalinti**“ pašalina narį iš serverio.
- „**Bandymai baigėsi: jail**“ patalpina narį į [jail](./sanctions.mdx#jail). Tam reikia Jail rolės, nustatytos skirtuke „**Moderavimas**“ > „**Sankcijos**“.
- „**Bandymai baigėsi: blokuoti 10 min.**“ palieka narį serveryje: jis laukia 10 minučių, tada pradeda iš naujo su naujais bandymais.

Visais trimis atvejais antras bandymų pasibaigimo ciklas per mažiau nei 24 val. įjungia [24 val. užraktą](#lock).

:::tip Nustatymo pavyzdys
Visiems atviram bendruomenės serveriui palikite paleidimą **Visada**, 3 bandymus ir 30 sekundžių su „**Bandymai baigėsi: blokuoti 10 min.**“: tikras narys, kuris suklydo, greitai bando dar kartą, o scenarijus veltui praranda laiką. Uždaresniam serveriui, į kurį daugiausia patenkama su kvietimu, rinkitės paleidimą **Automatinis**: captcha taikoma tik per reidą arba aukšto DISCON lygio perspėjimą, pagal [Auto RaidMode](./raid-mode.md#action).
:::

### Nepatikrintų priminimas <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Narys, neišsprendęs captcha, dažnai apie ją pamiršta. RaidProtect jam primena: pasirinktomis dienomis paminima rolė **@Nepatikrintas** captcha kanale, o jo žinutė ištrinama po vienos ar dviejų sekundžių. Kiekvienas neišsprendęs narys gauna pranešimą, vedantį atgal į captcha, o kanale pėdsakų nelieka.

Skiltyje <SettingsPath to={['Atvykimai', 'Captcha', 'Nepatikrintų priminimas']} /> spustelėkite „**Priminimas**“, kad nustatytumėte jį lange:

| Nustatymas | Reikšmės |
|---|---|
| „**Dažnumas**“ | „**Kasdien**“ arba kas 2–7 dienas |
| „**Intervalas, serverio laiko juosta**“ | 3 valandų intervalas, nuo „**Nuo 0 iki 3 val.**“ iki „**Nuo 21 iki 0 val.**“ |
| „**Išskyrus šias dienas**“ | savaitės dienos, kai priminimas neišsiunčiamas, pavyzdžiui, savaitgalis |

Siuntimo laikas kasdien keičiasi intervalo ribose, atsižvelgiant į [serverio laiko juostą](./transparency.md#recap-schedule). Nieko nesiunčiama, jei nė vienas narys neturi rolės **@Nepatikrintas**. Jei RaidProtect negali rašyti captcha kanale, eilutėje „**Nepatikrintų priminimas**“ rodomas perspėjimas ir įvardijami trūkstami leidimai.

</PremiumCard>

### 24 val. užraktas po antros nesėkmės {#lock}

Kiekvienas pasibaigusių bandymų ciklas pažymimas prie nario, net jei jis vėliau palieka serverį; narys, išėjęs po nepavykusio bandymo, taip pat skaičiuojamas. **Antra nesėkmė per 24 val.** užrakina captcha 24 val.: narys nebegali bandyti iš naujo, net išėjęs ir vėl prisijungęs prie serverio.

- Su veiksmu „**Blokuoti**“ blokavimas pratęsiamas iki užrakto pabaigos, o nesėkmės žurnalas tai nurodo.
- Sėkmingai išspręsta captcha panaikina užraktą.
- Nieko nereikia nustatyti: užraktas taikomas kiekviename serveryje, kuris naudoja captcha, ir tik tame serveryje.

### Laikas iki pašalinimo {#timeout}

<SettingsPath to={['Atvykimai', 'Captcha', 'Laikas iki pašalinimo']} />

Šis laikas skaičiuojamas nuo nario atvykimo: jei jis laiku nepatikrinamas, jam taikomas Jūsų nesėkmės veiksmas (pašalinimas, jail ar blokavimas). Terminas išsaugomas, net jei botas paleidžiamas iš naujo.

Pasirinkite „**Išjungta**“ (numatyta), 5, 15 ar 30 minučių, 1 valandą arba „**Pasirinktinė reikšmė**“ nuo 30 sekundžių iki 1 valandos, iki 24 valandų su <PremiumTag />. 15–30 minučių laikas leidžia tikram nariui grįžti į Discord ir atlikti captcha, o paskyros, kurios niekada negrįš, pašalinamos.

:::warning
Kai laikas išjungtas, nepatikrintos paskyros lieka serveryje ir gali rašyti Jūsų nariams PM. Nustatykite laiką arba uždarykite PM naudodami [PM užrakinimą](./dm-lock.mdx). Jei laikas ilgesnis nei 15 minučių, ekrane taip pat prašoma įjungti PM užrakinimą: visą tą laiką nepatikrintos paskyros lieka serveryje.
:::

### Activity sutikimas {#consent}

<SettingsPath to={['Atvykimai', 'Captcha', 'Activity sutikimas']} />

Prieš dėlionę Activity gali parodyti žingsnį, kuris informuoja narį apie nuskaitomus duomenis ir prašo jo sutikimo. Pasirinkimo laukas „**Activity sutikimas**“ nusprendžia, kam jis rodomas:

| Pasirinkimas | Kam rodomas žingsnis |
|---|---|
| „**EEE nariai**“, numatytasis | Europos ekonominės erdvės nariams ir tiems, kurių šalis nežinoma, laikomiems EEE nariais. |
| „**Visi**“ | Visiems nariams, nepriklausomai nuo jų šalies. |

Narys, kuris atsisako, patiria Jūsų nesėkmės veiksmą, kaip ir pasibaigus bandymams.

### Žurnalai {#logs}

Jei Jūsų serveris populiarus, captcha žurnalai gali užkimšti pagrindinį žurnalų kanalą. Norėdami juos siųsti į kitą kanalą, atidarykite <SettingsPath to={['Atvykimai', 'Captcha', 'Patikros kanalas']} />, spustelėkite „**Keisti**“, tada po patikros kanalu pasirinkite kanalą skiltyje „**Captcha žurnalai**“. Nepasirinkus kanalo, jie patenka į serverio žurnalų kanalą. Šį nustatymą rasite ir skirtuke „**Įrankiai**“ > „**RaidProtect žurnalai**“, eilutėje „**Captcha**“.

Captcha kanalas negali gauti žurnalų, nes nepatikrinti nariai turi į jį prieigą: RaidProtect atsisako jį pasirinkti kaip žurnalų kanalą ir atsisako kanalo, kuris gauna žurnalus, kaip captcha kanalo.

### Captcha ekrano perspėjimai {#alerts}

RaidProtect pats aptinka leidimų problemas, nematomą patikros kanalą Discord [onboarding](../guides/onboarding.md) ir rolės **@Nepatikrintas** nutekėjimus. Captcha ekranas parodo juos pranešimų blokuose ir siūlo ištaisyti:

<details>
<summary>Keturi galimi perspėjimai ir kaip juos išspręsti</summary>

- **Kanalas atvykus nematomas:** patikros kanalo nėra jokiame numatytajame Discord Onboarding kanale. Spustelėkite „**Perkelti į** _kategorija_“ arba „**Sukurti naują kategoriją**“, kad tai ištaisytume, arba vadovaukitės [Onboarding vadovu](../guides/onboarding.md).
- **Rolės @Nepatikrintas nutekėjimai:** Discord Onboarding kartu su **@Nepatikrintas** suteiktos rolės apeina patikrą, rolė **@Nepatikrintas** turi leidimų, `@everyone` turi leidimą `ADMINISTRATOR` arba kai kurie kanalai lieka matomi patikroje esantiems nariams (ar jail). Mygtukas „**Taisyti**“ uždaro susijusius kanalus. Jei taip ir turi būti, „**Pažymėti kaip tvarkinga**“ palieka perspėjimą išjungtą, kaip ir [audito](./audit.md#ignore) išimtys.
- **Aukštas patikros lygis:** šis Discord lygis verčia laukti 10 minučių prieš rašant. Captcha jau filtruoja įėjimą: su captcha rekomenduojamas lygis yra **Vidutinis**.
- **Trūksta leidimų:** RaidProtect reikia `KICK_MEMBERS` ir `MANAGE_ROLES`.

</details>

Išsprendę problemą, spustelėkite „**Atnaujinti**“.

### Captcha išbandymas {#test-mode}

Nieko nereikia įjungti: jau patikrintas Jūsų komandos narys (savininkas arba narys su leidimu **Administratorius** ar **Tvarkyti serverį**) visada gali spustelėti „**Patikrinti**“ ir captcha atlikti iš naujo. Bandymai ir sprendimo laikas taikomi kaip atvykstančiam nariui. Niekas netaikoma: captcha žurnale („**Komandos testas**“) nurodoma, kas būtų padaryta.

Mygtukas „**Išbandyti captcha**“ Captcha ekrano viršuje taip pat atidaro Activity tokiu pačiu būdu (reikia to paties leidimo), net ir prieš pasirenkant patikros kanalą.

## <BotIcon name="Role" />Rolės suteikimas po captcha {#autorole}

<Anchor id="additional-features" />Kai captcha aktyvi, [automatinės rolės](./onboarding.md#autorole) suteikiamos ją išsprendus. Jos nustatomos <SettingsPath to={['Atvykimai', 'Automatinės rolės']} />, o ne captcha nustatymuose. Galite pasirinkti kelias, o Jūsų ankstesnis nustatymas ten perkeltas automatiškai.

Įdėkite ten rolę, atveriančią Jūsų kanalus. Jei Jūsų kanalai skirti tik šiai rolei, nepatikrinta paskyra jų nemato.

## <BotIcon name="User" />Nario grąžinimas į captcha {#reverify}

Paskyra Jums atrodo įtartina po atvykimo arba įėjo, kol dar neįjungėte captcha? Grąžinkite ją į captcha:

<Command name="/reverify (member) [reason]" />

Taip pat galite dešiniuoju pelės klavišu spustelėti narį: **Programėlės** → **Siųsti į captcha**.

Narys praranda savo roles, gauna **@Nepatikrintas** ir patikrą atlieka kaip atvykstantis narys. Jei išlaiko, jo rolės grąžinamos. Jei nepavyksta, taikoma Jūsų nesėkmės taisyklė (pašalinimas, jail ar blokavimas) ir [laikas iki pašalinimo](#timeout). Grąžinimas įrašomas į jo istoriją kaip sankcija „**Grąžinimas į captcha**“.

RaidProtect reikia leidimų **Tvarkyti roles** ir **Šalinti narius**. Grąžinimas atmetamas, kai tai:

- serverio savininkas;
- narys, kurio aukščiausia rolė yra Jūsų lygio arba aukščiau;
- narys, jau einantis patikrą;
- narys jail: pirmiausia panaikinkite jo jail, kitaip išsprendęs captcha jis atgautų prieigą, kurią jail atima.

## <BotIcon name="Key" />Nario įleidimas be captcha {#bypass}

Ką tik pasamdytas partneris, svečias ar moderatorius turi įeiti nelaukdamas? Atleiskite jį nuo captcha:

<Command name="/bypass captcha [user]" />

Vietoje `[user]` įrašykite jo [ID](../guides/id.mdx). Jis turi 10 minučių prisijungti prie serverio neišsprendęs captcha: perspėkite jį. Jei jau yra serveryje, captcha išsprendžiama automatiškai. Be naudotojo komanda parodo šiuo metu atleistų naudotojų sąrašą.

## <BotIcon name="AntiraidWhite" />Captcha su apsauga nuo reidų {#raid}

Captcha veikia kartu su kitomis atvykimų apsaugomis:
- **[Auto RaidMode](./raid-mode.md#action):** su veiksmu „**Siųsti į captcha**“ bangos atvykėliai captcha atlieka, o ne yra pašalinami. Su „**Captcha užšaldyta reido metu**“ jie laukia už captcha ir ją atlieka po bangos.
- **[Mažiausias paskyros amžius](./onboarding.md#minage):** veiksmas „**Sulaikyti prie įėjimo**“ per naują paskyrą sulaiko ties captcha, kurią ji galės išspręsti tik pasiekusi reikiamą amžių.
- **[DISCON](./discon.md#captcha):** nuo 4 lygio captcha įjungiama, jei sukonfigūruota, net jei buvote ją išjungę. Nuo 3 lygio ji taikoma visiems atvykstantiems, nepaisant jos paleidimo.

## Dažni klausimai {#faq}

### Kaip uždėti captcha Discord serveryje?

Pridėkite RaidProtect į savo serverį, tada įvykdykite `/settings`, atidarykite skirtuką „**Atvykimai**“ ir spustelėkite „**Konfigūruoti**“ šalia „**Captcha**“. Pasirinkite patikros kanalą arba leiskite RaidProtect jį sukurti, tada spustelėkite „**Įjungti**“. Rolė **@Nepatikrintas** ir jos leidimai sukuriami už Jus.

### Ar RaidProtect captcha nemokama?

Taip. [Premium](/premium) prideda parinkčių: [nepatikrintų priminimą](#reminder), [laiką iki pašalinimo](#timeout) iki 24 valandų ir Jūsų serverio piktogramą Activity.

### Kodėl nauji nariai nemato patikros kanalo?

Patikrinkite, ar kanalas yra Discord onboarding numatytųjų kanalų sąraše. Jei ne, Captcha ekranas rodo [įspėjimą](#alerts) ir siūlo perkelti jį į kategoriją arba sukurti naują. Taip pat galite vadovautis [onboarding gidu](../guides/onboarding.md).

### Ar captcha renka narių IP adresus?

Ne. Activity atsidaro Discord ir eina per jo tarpinį serverį, kuris mums neperduoda IP adreso. Tas pats galioja patikrai naršyklėje. Žr. [Privatumas](#privacy).

### Kaip priversti jau esantį narį išspręsti captcha?

Naudokite `/reverify (narys)` arba spustelėkite narį dešiniuoju pelės klavišu, tada **Programėlės** → **Siųsti į captcha**. Laikinai jis praranda roles ir jas atgauna, jei patikra pavyksta.

### Kiek laiko turima captcha išspręsti?

Narys pagal numatymą turi 3 bandymus (nuo 1 iki 10) ir 30 sekundžių dėlionei išspręsti (galima išjungti, iki 5 minučių), skaičiuojant nuo pirmo uždavinio. Pagal numatymą laikas iki pašalinimo netaikomas, bet galite nustatyti iki 1 valandos (24 valandų su [Premium](/premium)).

### Kas nutinka, jei narys captcha neišlaiko?

Kai bandymai baigiasi, narys pašalinamas iš serverio arba, jei taip pasirinkote, patalpinamas į jail ar užblokuojamas 10 minučių, kol galės bandyti iš naujo. Jei jis nepavyksta antrą kartą per mažiau nei 24 val., captcha užrakinama 24 val. ir jis nebegali bandyti, net išėjęs ir vėl grįžęs. Sėkmė panaikina užraktą. Žr. [24 val. užraktą](#lock).

### Ar nepatikrinti nariai pašalinami automatiškai?

Ne naujai nustatytoje captcha: laikas iki pašalinimo pagal numatymą išjungtas. Nepatikrinti nariai lieka serveryje be prieigos prie kanalų. Nustatykite laiką iki pašalinimo arba uždarykite serverio PM, kad jie negalėtų rašyti Jūsų nariams privačiai. Su Premium [nepatikrintų priminimas](#reminder) primena jiems pasitikrinti.

### O jei narys negali atidaryti Activity?

Jis gauna nuorodą ta pačia patikra atlikti savo naršyklėje, prisijungdamas per Discord. Žr. [Jei Activity neatsidaro](#fallback).

### Mano nariai atsisako atidaryti Activity, ką daryti?

Nustatykite captcha būseną „**Klaviatūra Discord (nerekomenduojama)**“: užduotis tampa kodu, kurį reikia įvesti klaviatūra, neišeinant iš Discord. Klaviatūra mažiau saugi nei Activity ir neaptinka dvigubų paskyrų. Žr. [Klaviatūra Discord](#keypad).

### Ar galima captcha įjungti tik per reidą?

Taip. Nustatykite paleidimą **Automatinis**, o Auto RaidMode veiksmą „**Siųsti į captcha**“ arba „**Captcha užšaldyta reido metu**“. Likusį laiką atvykstantys patenka tiesiai.

### Ar norint naudoti captcha reikia įjungti Discord bendruomenę?

Ne, captcha veikia ir be bendruomenės. Jei ji įjungta, įsitikinkite, kad patikros kanalas yra tarp numatytųjų [Onboarding](../guides/onboarding.md) kanalų.

### Ar galima išimti narį iš captcha?

Taip, komanda `/bypass captcha [user]`. Narys turi 10 minučių prisijungti neišsprendęs captcha, o jei jau yra serveryje, captcha išsprendžiama automatiškai.

### Ar galima pervadinti rolę @Nepatikrintas ir kanalą #patikra?

Taip, galite juos laisvai pervadinti. Netrinkite jų, nes RaidProtect jų reikia captcha veikimui ir jų leidimus nustato automatiškai.
