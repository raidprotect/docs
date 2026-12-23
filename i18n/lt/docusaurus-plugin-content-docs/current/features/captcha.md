---
title: Captcha (Patikra)
description: "RaidProtect captcha blokuoja selfbotus ir reidus: kiekvienas naujas narys turi įrodyti, kad yra žmogus, prieš patekdamas į Jūsų Discord serverį."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

RaidProtect **captcha** prašo kiekvieno naujo nario išspręsti nedidelę dėlionę, prieš jam patenkant į Jūsų Discord serverį. Taip blokuojami [selfbotai](/lt/learn/self-bot) ir [reidai](/lt/learn/discord-raid), nes atfiltruojamos paskyros, kurios nėra žmonių.

Tai viena populiariausių RaidProtect funkcijų, tačiau ji visiškai neprivaloma. Jūs pasirenkate, kada ją taikyti: kiekvieną kartą atvykus, tik per reidą arba ir įtartinoms paskyroms.

:::tip Kam reikalinga captcha?
Reidas beveik visada remiasi vienkartinėmis paskyromis, sukurtomis serijomis, kurios visos prisijungia per kelias sekundes. Žmogus nedidelę dėlionę išsprendžia be pastangų, o scenarijus to nesugeba arba išsiduoda. Todėl captcha sustabdo tokias paskyras **prieš** joms parašant bent vieną žinutę.
:::

## ❓ Kaip veikia captcha {#working}

Captcha remiasi role **@Nepatikrintas** ir kanalu **#patikra**. Kai naudotojas prisijungia prie Jūsų serverio:
- **Laukimas:** suteikiame jam rolę **@Nepatikrintas**, kuri riboja jo prieigą iki vieno kanalo **#patikra**. Jis ten paminimas, o paminėjimas po to ištrinamas: taip narys randa kanalą.
- **Išbandymas:** kanale jis spusteli mygtuką „**Patikrinti**“ žinutėje „**Patikros sistema**“ ir išsprendžia dėlionę [RaidProtect Activity](#activity), neišeidamas iš Discord. Jei pasirinkote [klaviatūrą Discord](#keypad), vietoj to jis įveda kodą, rodomą paveikslėlyje.
- **Sėkmė:** rolė **@Nepatikrintas** pašalinama ir narys patenka į serverį. Tuo metu išsiunčiamos jo [automatinės rolės](./onboarding.md#autorole) ir [sveikinimo žinutė](./onboarding.md#welcome-message).
- **Nesėkmė:** kai narys išnaudoja bandymus, jis pašalinamas, patalpinamas į jail arba užblokuojamas kelioms minutėms, kol galės bandyti iš naujo, atsižvelgiant į Jūsų nustatymą. Kiekvienas išnaudotų bandymų ratas užfiksuojamas prie nario, net jei jis palieka serverį (taip pat po nepavykusio bandymo): [antra nesėkmė per mažiau nei 24 val.](#lock) užrakina captcha 24 valandoms.
- **Žurnalai:** kiekvienas atvykimas įrašomas žurnalų kanale kartu su paskyros sukūrimo data, taip pat sėkmės, nesėkmės ir pasibaigę terminai. Sėkmės žurnale nurodomas išlaikytas išbandymas („**Activity dėlionė**“, „**Klaviatūra Discord**“ arba „**Įvestas kodas**“) ir sugaištas laikas.
- **Diagnostika:** RaidProtect pats aptinka leidimų problemas, kanalo matomumo Discord [Onboarding](../guides/onboarding.md) procese problemas ir rolės **@Nepatikrintas** nutekėjimus bei pasiūlo juos ištaisyti.

Žinutė „**Patikros sistema**“ lieka visiems atvykstantiems: viena žinutė, visada ta pati, ir niekas negali rašyti kanale **#patikra**. Jos mygtukas „**Versti**“ išverčia ją į nario kalbą. Jei žinutė ištrinama, RaidProtect pats paskelbia ją iš naujo kitam nariui atvykus, atidarius Captcha ekraną arba naudojant `/display`.

:::info
**Pagal numatymą pašalinimo nėra.** Naujai nustatyta captcha nepašalina narių, kurie jos neišsprendžia: jie lieka serveryje be prieigos, kol bus patikrinti. Galite nustatyti [laiką iki pašalinimo](#timeout).
:::
:::warning
**Leidimų tvarkymas:** rolės **@Nepatikrintas** leidimus RaidProtect nustato automatiškai. Rolę ir kanalą galite pervadinti, bet jų netrinkite. RaidProtect reikia leidimų `KICK_MEMBERS` ir `MANAGE_ROLES`, o jo rolė turi būti aukščiau už rolę **@Nepatikrintas**.
:::

### Dėlionė Activity {#activity}

Mygtukas „**Patikrinti**“ atidaro **RaidProtect Activity**: narys nedidelę dėlionę sprendžia tiesiai Discord, kompiuteryje ar mobiliajame įrenginyje, naudojant Jūsų serverio spalvas ir kanalų nuorodas iš Jūsų [Onboarding](../guides/onboarding.md). [Premium](/lt/premium) serveryje, turinčiame piktogramą, ji rodoma vietoj RaidProtect logotipo. Patikrintas narys ten pamato savo [sveikinimo kortelę](./onboarding.md#welcome-message).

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
- **Duomenų ištrynimas:** narys gali paprašyti ištrinti savo patikros duomenis adresu [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Tada jis captcha atlieka iš naujo, o jo sankcijos lieka.

</details>

### Jei Activity neatsidaro {#fallback}

Kai kuriuose įrenginiuose Activity nepasileidžia. Po kelių sekundžių narys gauna mygtuką „**Patikrinti naršyklėje**“: ta pati patikra atsidaro jo naršyklėje, kur jis prisijungia per Discord. Nuoroda eina per Discord tarpinį serverį (proxy), todėl RaidProtect čia taip pat nemato jo IP adreso. Jei puslapis irgi neatsidaro, dar kartą spustelėjus „**Patikrinti**“ siunčiama ta pati nuoroda.

### Klaviatūra Discord {#keypad}

Kai kurie nariai dvejoja atidaryti Activity, palaikydami ją sukčiavimu. Galite jiems pasiūlyti captcha, kuri lieka visiškai Discord viduje: pasirinkimo lauke „**Būsena**“ pasirinkite „**Klaviatūra Discord (nerekomenduojama)**“.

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

- **Įrenginio patikra:** automatams ir dvigubėms paskyroms aptikti Activity patikrina nario įrenginį. Tai, ką nuskaitome, padeda atpažinti jau matytą įrenginį, o ne sužinoti, kas juo naudojasi. Žingsnis, kuris informuoja narį ir prašo jo sutikimo, nustatomas per [sutikimą](#consent).

<details>
<summary>Ką RaidProtect nuskaito ir ko nenuskaito</summary>

- **Discord viduje, be išorinės svetainės:** Activity atsidaro Discord, o jos duomenų mainai eina per Discord tarpinį serverį (proxy), kuris mums nepersiunčia nario IP adreso. Mes jo niekada nematome, todėl negalime nei jo saugoti, nei lyginti. Tai galioja ir [patikrai naršyklėje](#fallback). Pats botas jo irgi negauna: Discord jo neatskleidžia jokiam botui.
- **Jūsų komanda mato tik rezultatą:** sėkmę, nesėkmę, peržiūrą arba dvigubų paskyrų ryšį, bet niekada įrenginio ypatybių.

</details>

Narys gali paprašyti ištrinti savo patikros duomenis adresu [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Kad suprastumėte skirtingus būdus tikrinti narius, perskaitykite mūsų straipsnį apie [captcha ir patikrą Discord](/lt/learn/captcha-discord).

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

Dvigubų paskyrų aptikimas yra **Identity Update** dalis, kuri dar eksperimentinė: ji pasiekiama ne visuose serveriuose.

</ExperimentCard>

## 🚪 Kaip nustatyti captcha? {#config}

Captcha nustatyti paprasta ir greita.

1. Naudokite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Captcha**“.
4. Pasirinkite kanalą, kuriame bus atliekamos captcha, arba naudokite mygtuką „**Sukurti man vieną**“.
5. Spustelėkite „**Įjungti**“. Sukuriama rolė **@Nepatikrintas** ir jos leidimai nustatomi visuose kanaluose.

Captcha pradeda veikti su paleidimu **Visada**, 3 bandymais, 30 sekundžių dėlionei išspręsti ir be laiko iki pašalinimo. Vėliau kiekvieną nustatymą koreguojate Captcha ekrane, o toliau esantys skyriai eina ta pačia tvarka, iš viršaus į apačią.

<Settings start="captcha" />

### Būsena {#display-mode}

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

Eilutėje „**Sudėtingumas**“ šie nustatymai apibendrinti. Spustelėkite šalia esantį „**Keisti**“, kad pakeistumėte juos lange.

<SettingsModal name="captchaDifficulty" />

| Nustatymas | Reikšmės | Numatytoji |
|---|---|---|
| „**Bandymai**“ | nuo 1 iki 10 bandymų | 3 bandymai |
| „**Bandymai baigėsi**“ | „**Bandymai baigėsi: pašalinti**“, „**Bandymai baigėsi: jail**“ arba „**Bandymai baigėsi: blokuoti 10 min.**“ | Pašalinti |
| „**Sprendimo laikas**“ | Išjungta, 15, 30 arba 45 sekundės, 1, 2, 3 arba 5 minutės: laikas, skiriamas dėlionei išspręsti, skaičiuojamas nuo pirmo uždavinio | 30 sekundžių |
| „**Siūlomi uždaviniai**“ | „**Dėlionė**“ (dalies nuvilkimas į jos vietą) ir „**Sujungti taškus**“, bent vienas: kiekvienas naujas uždavinys atsitiktinai parenkamas iš pažymėtųjų. Tik su Activity | Abu |

:::info
Pasirinkimas „**Bandymai baigėsi: jail**“ patalpina narį į [jail](./sanctions.mdx#jail), o ne pašalina. Tam reikia sukonfigūruotos Jail rolės skirtuke „**Moderavimas**“ > „**Sankcijos**“. Pasirinkimas „**Bandymai baigėsi: blokuoti 10 min.**“ palieka narį serveryje: jis 10 minučių laukia, tada pradeda iš naujo su naujais bandymais.
:::

:::note
Kad ir kokį veiksmą pasirinktumėte, antras išnaudotų bandymų ratas per mažiau nei 24 val. užrakina captcha 24 valandoms: žr. [24 val. užraktą](#lock).
:::

:::tip Nustatymo pavyzdys
Visiems atviram bendruomenės serveriui palikite paleidimą **Visada**, 3 bandymus ir 30 sekundžių su „**Bandymai baigėsi: blokuoti 10 min.**“: tikras narys, kuris suklydo, greitai bando dar kartą, o scenarijus veltui praranda laiką. Uždaresniam serveriui, į kurį daugiausia patenkama su kvietimu, rinkitės paleidimą **Automatinis**: captcha taikoma tik per reidą arba aukšto DISCON lygio perspėjimą, pagal [Auto RaidMode](./raid-mode.md#action).
:::

### Nepatikrintų priminimas <span className="badge-premium">Premium</span> {#reminder}

Narys, neišsprendęs captcha, dažnai tai pamiršta. Su [Premium](/lt/premium) RaidProtect jam primena: pasirinktomis dienomis jis paminėja rolę **@Nepatikrintas** captcha kanale, o po sekundės ar dviejų ištrina savo žinutę. Kiekvienas narys, kuris jos neišsprendė, gauna pranešimą, kuris grąžina jį į captcha, o kanale nelieka jokio pėdsako.

Spustelėkite „**Priminimas**“ šalia eilutės „**Nepatikrintų priminimas**“, kad nustatytumėte jį lange:

| Nustatymas | Reikšmės |
|---|---|
| „**Dažnumas**“ | „**Kasdien**“ arba kas 2–7 dienas |
| „**Intervalas, serverio laiko juosta**“ | 3 valandų intervalas, nuo „**Nuo 0 iki 3 val.**“ iki „**Nuo 21 iki 0 val.**“ |
| „**Išskyrus šias dienas**“ | savaitės dienos, kai priminimas neišsiunčiamas, pavyzdžiui, savaitgalis |

Siuntimo laikas kasdien keičiasi intervalo ribose, atsižvelgiant į [serverio laiko juostą](./transparency.md#recap-schedule). Nieko nesiunčiama, jei nė vienas narys neturi rolės **@Nepatikrintas**. Jei RaidProtect negali rašyti captcha kanale, eilutėje „**Nepatikrintų priminimas**“ rodomas perspėjimas ir įvardijami trūkstami leidimai.

### 24 val. užraktas po antros nesėkmės {#lock}

Kiekvienas išnaudotų bandymų ratas užfiksuojamas prie nario, net jei jis vėliau palieka serverį; skaičiuojamas ir narys, kuris išeina po nepavykusio bandymo. **Antra nesėkmė per mažiau nei 24 val.** užrakina captcha 24 valandoms: narys nebegali bandyti iš naujo, net jei palieka serverį ir sugrįžta.

- Su veiksmu „**Blokuoti**“ blokavimas pratęsiamas iki užrakto pabaigos, o nesėkmės žurnalas tai nurodo.
- Sėkmingai išspręsta captcha panaikina užraktą.
- Nieko nereikia nustatyti: užraktas taikomas kiekviename serveryje, kuris naudoja captcha, ir tik tame serveryje.

### Laikas iki pašalinimo {#timeout}

Pasirinkimo lauke „**Laikas iki pašalinimo**“ siūloma „**Išjungta**“ (numatytoji), 5, 15 arba 30 minučių, 1 valanda arba „**Pasirinktinė reikšmė**“ nuo 30 sekundžių iki 1 valandos, su [Premium](/lt/premium) iki 24 valandų. Šis laikas skaičiuojamas nuo nario atvykimo: jei jis laiku nepatikrinamas, jam taikomas Jūsų nesėkmės veiksmas (pašalinimas, jail ar blokavimas). Terminas išlieka ir perkrovus botą.

:::warning
Kai laikas išjungtas, nepatikrintos paskyros lieka serveryje ir gali rašyti Jūsų nariams PM. Nustatykite laiką arba uždarykite PM naudodami [PM užrakinimą](./dm-lock.mdx). Jei laikas ilgesnis nei 15 minučių, ekrane taip pat prašoma įjungti PM užrakinimą: visą tą laiką nepatikrintos paskyros lieka serveryje.
:::

:::tip Kokį laiką pasirinkti?
15–30 minučių laikas leidžia tikram nariui grįžti į Discord ir atlikti captcha, o paskyras, kurios niekada negrįš, pašalina.
:::

### Activity sutikimas {#consent}

Prieš dėlionę Activity gali parodyti žingsnį, kuris informuoja narį apie nuskaitomus duomenis ir prašo jo sutikimo. Pasirinkimo laukas „**Activity sutikimas**“ nusprendžia, kam jis rodomas:

| Pasirinkimas | Kam rodomas žingsnis |
|---|---|
| „**EEE nariai**“, numatytasis | Europos ekonominės erdvės nariams ir tiems, kurių šalis nežinoma, laikomiems EEE nariais. |
| „**Visi**“ | Visiems nariams, nepriklausomai nuo jų šalies. |

Narys, kuris atsisako, patiria Jūsų nesėkmės veiksmą, kaip ir pasibaigus bandymams.

### Žurnalai {#logs}

Jei Jūsų serveris populiarus, su captcha susiję žurnalai gali užkimšti pagrindinį žurnalų kanalą. Norėdami nukreipti juos į kitą kanalą, spustelėkite „**Keisti**“ šalia patikros kanalo, tada po šiuo kanalu laukelyje „**Captcha žurnalai**“ pasirinkite kanalą. Nepasirinkus kanalo, jie patenka į serverio žurnalų kanalą. Šį nustatymą rasite ir skirtuke „**Įrankiai**“ > „**RaidProtect žurnalai**“, eilutėje „**Captcha**“.

Captcha kanalas negali gauti žurnalų, nes nepatikrinti nariai turi į jį prieigą: RaidProtect atsisako jį pasirinkti kaip žurnalų kanalą ir atsisako kanalo, kuris gauna žurnalus, kaip captcha kanalo.

### Captcha ekrano perspėjimai {#alerts}

Captcha ekrane rodomi langeliai, kai kažkas trukdo patikrai tinkamai veikti:

<details>
<summary>Keturi galimi perspėjimai ir kaip juos išspręsti</summary>

- **Kanalas atvykus nematomas:** patikros kanalo nėra jokiame numatytajame Discord Onboarding kanale. Spustelėkite „**Perkelti į** _kategorija_“ arba „**Sukurti naują kategoriją**“, kad tai ištaisytume, arba vadovaukitės [Onboarding vadovu](../guides/onboarding.md).
- **Rolės @Nepatikrintas nutekėjimai:** Discord Onboarding kartu su **@Nepatikrintas** suteiktos rolės apeina patikrą, rolė **@Nepatikrintas** turi leidimų, **@everyone** turi leidimą `ADMINISTRATOR` arba kai kurie kanalai lieka matomi patikroje esantiems nariams (ar jail). Mygtukas „**Taisyti**“ uždaro susijusius kanalus. Jei taip ir turi būti, „**Pažymėti kaip tvarkinga**“ palieka perspėjimą išjungtą, kaip ir [audito](./audit.md#ignore) išimtys.
- **Aukštas patikros lygis:** šis Discord lygis verčia laukti 10 minučių prieš rašant. Captcha jau filtruoja įėjimą: su captcha rekomenduojamas lygis yra **Vidutinis**.
- **Trūksta leidimų:** RaidProtect reikia `KICK_MEMBERS` ir `MANAGE_ROLES`.

</details>

Išsprendę problemą, spustelėkite „**Atnaujinti**“.

### Captcha išbandymas {#test-mode}

Nieko nereikia įjungti: jau patikrintas Jūsų komandos narys (savininkas arba narys su leidimu **Administratorius** ar **Tvarkyti serverį**) visada gali spustelėti „**Patikrinti**“ ir captcha atlikti iš naujo. Bandymai ir sprendimo laikas taikomi kaip atvykstančiam nariui. Niekas netaikoma: captcha žurnale („**Komandos testas**“) nurodoma, kas būtų padaryta.

Mygtukas „**Išbandyti captcha**“ Captcha ekrano viršuje taip pat atidaro Activity tokiu pačiu būdu (reikia to paties leidimo), net ir prieš pasirenkant patikros kanalą.

## ✨ Papildomos funkcijos {#additional-features}

### Automatinė rolė {#autorole}

Automatinė rolė nebenustatoma captcha ekrane: ji perkelta į skirtuko „**Atvykimai**“ [automatines roles](./onboarding.md#autorole), kurių gali būti kelios. Jūsų ankstesnis nustatymas ten perimtas automatiškai. Kai captcha aktyvi, šios rolės suteikiamos išlaikius captcha.

:::tip Narių rolę suteikite po patikros
Į automatines roles įtraukite tą, kuri atveria Jūsų kanalus: ji suteikiama tik sėkmingai atlikus captcha, todėl nepatikrinta paskyra Jūsų kanalų nemato, jei jie skirti tik šiai rolei.
:::

### Nario grąžinimas į captcha {#reverify}

Paskyra atrodo įtartina po atvykimo arba buvo patikrinta, kol neįjungėte captcha? Grąžinkite ją į captcha:

- komanda ```/reverify (member) [reason]```;
- arba spustelėję narį dešiniuoju pelės klavišu: **Programėlės** → **Siųsti į captcha**.

Narys praranda savo roles, gauna **@Nepatikrintas** ir patikrą atlieka kaip atvykstantis narys. Jei išlaiko, jo rolės grąžinamos. Jei nepavyksta, taikoma Jūsų nesėkmės taisyklė (pašalinimas, jail ar blokavimas) ir [laikas iki pašalinimo](#timeout). Grąžinimas įrašomas į jo istoriją kaip sankcija „**Grąžinimas į captcha**“.

Reikia leidimo **Laikinai apriboti narius**, o RaidProtect reikia **Tvarkyti roles** ir **Šalinti narius**. Grąžinimas atmetamas serverio savininkui, nariui, kurio aukščiausia rolė yra lygi Jūsų arba aukštesnė, nariui, kuris jau yra patikroje, ir nariui jail: pirmiausia panaikinkite jo jail, nes kitaip captcha išlaikymas grąžintų jam prieigą, kurią jail atima.

### Captcha apėjimas (bypass) {#bypass}

Naudokite komandą: ```/bypass captcha [user]```

Vietoj `[user]` įrašykite norimą [ID](../guides/id.mdx): šis naudotojas turės 10 minučių prisijungti prie serverio neišsprendęs captcha. Jei naudotojas jau yra serveryje, captcha bus išspręsta automatiškai. Komandą galite naudoti ir nenurodę naudotojo, kad pamatytumėte dabartinį apėjimo turinčių naudotojų sąrašą.

:::tip Kam tai naudoti?
Patikimam asmeniui, kuris turi patekti nelaukdamas: partneriui, svečiui, ką tik įdarbintam moderatoriui. Perspėkite jį prisijungti per 10 minučių po komandos.
:::

## 🤝 Captcha ir anti-raid geriau kartu {#raid}

Captcha veikia kartu su kitomis atvykimų apsaugomis:
- **[Auto RaidMode](./raid-mode.md#action):** su veiksmu „**Siųsti į captcha**“ bangos atvykėliai captcha atlieka, o ne yra pašalinami. Su „**Captcha užšaldyta reido metu**“ jie laukia už captcha ir ją atlieka po bangos.
- **[Mažiausias paskyros amžius](./onboarding.md#minage):** veiksmas „**Sulaikyti prie įėjimo**“ per naują paskyrą sulaiko ties captcha, kurią ji galės išspręsti tik pasiekusi reikiamą amžių.
- **[DISCON](./discon.md#captcha):** nuo 4 lygio captcha įjungiama, jei sukonfigūruota, net jei buvote ją išjungę. Nuo 3 lygio ji taikoma visiems atvykstantiems, nepaisant jos paleidimo.

## Dažni klausimai {#faq}

### Kiek laiko turima captcha išspręsti?

Narys pagal numatymą turi 3 bandymus (nuo 1 iki 10) ir 30 sekundžių dėlionei išspręsti (galima išjungti, iki 5 minučių), skaičiuojant nuo pirmo uždavinio. Pagal numatymą laikas iki pašalinimo netaikomas, bet galite nustatyti iki 1 valandos (24 valandų su [Premium](/lt/premium)).

### Kas nutinka, jei narys captcha neišlaiko?

Kai jis išnaudoja bandymus, jis pašalinamas iš serverio arba, jei taip pasirinkote, patalpinamas į jail ar užblokuojamas 10 minučių, kol galės bandyti iš naujo. Kiekvienas išnaudotas ratas užfiksuojamas prie nario, net jei jis palieka serverį, tiek po nepavykusio bandymo, tiek išnaudojus bandymus: jei jis nepavyksta antrą kartą per mažiau nei 24 val., captcha užrakinama 24 valandoms ir jis nebegali bandyti iš naujo, net jei palieka serverį ir sugrįžta. Sėkmingai išspręsta captcha panaikina užraktą. Žr. [24 val. užraktą](#lock).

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
