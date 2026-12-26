---
title: "Sveikinimo žinutė Discord ir automatinės rolės"
heading: "Atvykimai: pasveikinkite ir filtruokite naujus narius"
sidebar_label: Atvykimai
description: "Pasveikinkite naujus Discord serverio narius žinute ir kortele, suteikite jiems automatinę rolę ir atfiltruokite per naujas paskyras."
keywords: ["pasisveikinimas", "sveikinimo žinutė", "atsisveikinimas", "automatinė rolė", "autorole", "paskyros amžius", "naujos paskyros", "profilio nuotrauka"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Naujas narys, atėjęs į jūsų Discord serverį, turi jaustis laukiamas ir gauti tinkamą rolę, kad komandai nieko nereikėtų daryti. RaidProtect nusiunčia jam **sveikinimo žinutę** su kortele jo vardu ir suteikia **automatines roles**. Jis taip pat tikrina pridėtus **botus** ir laiko atokiau **šiam tikslui sukurtas paskyras**, dažnai naudojamas [reiduose](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Kam skirta:** pasveikinti kiekvieną naują narį, suteikti jam roles ir atmesti per naujas paskyras.
- <BotIcon name="Time" />**Pagal numatytuosius nustatymus:** sveikinimo žinutės nėra, kol nepasirinksite kanalo.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Atvykimai']} />, šalia [captcha](./captcha.md) ir [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Kas vyksta, kai atvyksta narys? {#working}

RaidProtect pirmiausia patikrina paskyrą, tada ją pasveikina. Todėl atmesta paskyra negauna nei automatinės rolės, nei sveikinimo žinutės.

1. **Patikrina atvykimą.** Taikomas [raid režimas](./raid-mode.md#action), [mažiausias paskyros amžius](#minage), tada [captcha](./captcha.md), jei jie įjungti.
2. **Pasveikina narį.** Kai narys įleidžiamas, jis gauna [automatines roles](#autorole) ir [sveikinimo žinutę](#welcome-message).

## <BotIcon name="ChannelText" />Sveikinimo žinutė {#welcome-message}

Sveikinimo žinutė siunčiama jūsų pasirinktame kanale, kai narys įleidžiamas į serverį. Ją sudaro jūsų tekstas, jei jį parašėte, ir kiekvienam nariui sugeneruota **sveikinimo kortelė**: jo avataras, „Welcome to“ su serverio pavadinimu ir nario numeris, neskaičiuojant botų.

<Settings start="welcome" />

### Įjungti sveikinimo žinutę {#welcome-config}

1. Įveskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Sveikinimo žinutė**“.
4. Lauke „**Sveikinimo kanalas**“ pasirinkite teksto kanalą, į kurį bus siunčiama žinutė. Pasirinkus kanalą žinutė įjungiama.

Sveikinimo kanalas negali būti captcha, jail, HoneyPot ar DISCON kanalas. Jei kanalas ištrinamas, nustatymas išvalomas.

Jungiklis ekrano viršuje dešinėje įjungia arba išjungia sveikinimo žinutę. Žinutės peržiūra rodoma po ekranu ir atnaujinama po kiekvieno pakeitimo.

Mygtukas „**Pašalinti kanalą**“, rodomas po pasirinkimo sąrašu, kai kanalas pasirinktas, jį pašalina: tuomet žinutė viešai nebeskelbiama, lieka veikti tik [captcha Activity](./captcha.md#activity) sveikinimo kortelė.

:::info
Botams atpažinti RaidProtect reikia leidimo **Tvarkyti serverį**. Be jo sveikinimo žinutės ekrane pasirodo įspėjimas, o kortelės numeris ir `{server.human_count}` skaičiuoja ir botus.
:::

### Tekstas ir kintamieji {#welcome-text}

<SettingsPath to={['Atvykimai', 'Sveikinimo žinutė', 'Žinutės turinys', 'Tekstas']} />

Parašykite žinutę lauke „**Žinutė 1**“ (daugiausia 400 simbolių vienai žinutei), tada patvirtinkite. Palikite visus laukus tuščius, jei norite siųsti tik kortelę: žinutė išeis be teksto, o kortelė ir [mygtukai](#welcome-buttons) rodomi vieni, be spalvotos juostos.

<SettingsModal name="welcomeText" />

**Kelios atsitiktinai parenkamos žinutės:** užpildykite ir „**Žinutė 2**“, kad pasitikimas būtų įvairesnis. Kiekvienam atvykėliui atsitiktinai parenkama viena iš užpildytų žinučių, o ekrano peržiūroje rodoma pirmoji. Nemokamoje versijoje galite turėti 2 žinutes, su [Premium](/premium) 4 („**Žinutė 3 (Premium)**“ ir „**Žinutė 4 (Premium)**“).

Kol nesate nustatę teksto, žinutėje naudojamas numatytasis: „Sveiki, `{user.mention}`, **`{server.name}`** serveryje! 🎉“ serverio kalba. Galite naudoti šiuos kintamuosius:

| Kintamasis | Pakeičiamas į |
|---|---|
| `{user.mention}` | Nario paminėjimas |
| `{user.name}` | Jo naudotojo vardas |
| `{user.displayname}` | Jo rodomas vardas |
| `{user.id}` | Jo [ID](../guides/id.mdx) |
| `{user.created}` | Jo paskyros sukūrimo data santykiniu formatu (pavyzdžiui, „prieš 3 metus“) |
| `{server.name}` | Serverio pavadinimas |
| `{server.member_count}` | Serverio narių skaičius |
| `{server.human_count}` | Serverio narių skaičius be botų |
| `{server.id}` | Serverio ID |

:::tip
`{user.created}` padeda Jūsų komandai iš karto pastebėti tą pačią dieną sukurtą paskyrą, pavyzdžiui: „Sveiki, `{user.mention}`, paskyra sukurta `{user.created}`.“
:::

### Išvaizda {#welcome-look}

<SettingsPath to={['Atvykimai', 'Sveikinimo žinutė', 'Žinutės turinys', 'Išvaizda']} />

Mygtukas „**Išvaizda**“ atidaro langą su dviem nustatymais:

<SettingsModal name="welcomeLook" />

| Nustatymas | Pasirinkimai |
|---|---|
| „**Žinutės formatas**“ | „**Embed**“ *(numatytasis)*: įprastas formatas, tekstas ir kortelė embed bloke. „**Components V2**“: tekstas, kortelė ir mygtukai viename bloke su nauju Discord maketu. |
| „**Kortelės fonas**“ | „**RaidProtect**“ *(numatytasis)*: RaidProtect gradientas. „**Vienspalvis šviesus**“ arba „**Vienspalvis tamsus**“: vienspalvis fonas be gradiento. „**Pasirinktinė spalva**“ (<PremiumTag />): jūsų pasirinkta spalva su spalvų parinkikliu „**Fono spalva (premium)**“. |

Be Premium pasirinktinė spalva neišsaugoma, bet kiti Jūsų pasirinkimai išsaugomi.

### Parinktys {#welcome-mention}

<SettingsPath to={['Atvykimai', 'Sveikinimo žinutė', 'Parinktys']} />

Eilutėje „**Parinktys**“ apibendrintos žinutės parinktys. Spustelėkite „**Nustatyti**“, kad pakeistumėte jas lange:

<SettingsModal name="welcomeOptions" />

- „**Minėti narį**“, pagal numatytuosius nustatymus pažymėta: paminėjimas praneša nariui, kai paskelbiama jo sveikinimo žinutė. Minimi tik atvykėliai, niekada `@everyone` ar rolės.
- „**Ištrinti sveikinimą, jei narys greitai išeina**“, pagal numatytuosius nustatymus nepažymėta: jei narys palieka serverį per 30 minučių (24 valandas su [Premium](/premium)), jo sveikinimo žinutė ištrinama. Grupinis išėjimas, pavyzdžiui, po reido, apdorojamas kartu.

### Mygtukai {#welcome-buttons}

<SettingsPath to={['Atvykimai', 'Sveikinimo žinutė', 'Tvarkyti mygtukus']} />

Po žinute galite pridėti mygtukus, vedančius į serverio kanalą, pavyzdžiui, „Perskaityti taisykles“. Pasirinkite „**Pridėti mygtuką**“, suteikite jam pavadinimą ir pasirinkite kanalą, į kurį jis veda.

Galite jam suteikti ir **emoji**: standartinį arba šio serverio emoji (`<:nom:id>`, `:nom:` arba jo identifikatorių). Netinkamas emoji netrukdo išsaugoti: mygtukas sukuriamas be emoji.

Norėdami keisti ar ištrinti mygtuką, pasirinkite jį tame pačiame sąraše.

Jei Jūsų serveris turi serverio gidą (Server Guide) su veiksmais, „**Tvarkyti mygtukus**“ taip pat siūlo „**Pridėti iš serverio gido**“ („Perima Jūsų serverio gido veiksmus“). Langas „**Serverio gido mygtukai**“ išvardija gido veiksmus: kiekvienas pažymėtas veiksmas tampa mygtuku į savo kanalą su savo pavadinimu ir emoji. Jau esantis mygtukas tam pačiam kanalui pakeičiamas. Bendras skaičius lieka žemiau nurodytos ribos: ją viršijus niekas neišsaugoma ir pranešime nurodomas didžiausias skaičius.

**Ribos:** 2 mygtukai nemokamoje versijoje, 4 mygtukai [premium](/premium) versijoje. Pasibaigus Premium, rodomi tik pirmieji 2 mygtukai.

### Spalva <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Suteikite pasveikinimo žinutei savo spalvą: juosta kairėje ir kortelė įgauna tą patį atspalvį.

Skiltyje „**Žinutės turinys**“ spustelėkite „**Spalva**“, tada imkite spalvą iš sąrašo arba pasirinkite savo per „**Pasirinktinė spalva**“.

Nieko nepasirinkus, žinutė įgauna jūsų [pritaikyto boto](/premium) spalvą, o jei jos nėra, numatytąją.

</PremiumCard>

### Antplūdis ir reidai {#welcome-raid}

- **Sugrupavimas:** kai vienu metu atvyksta daug narių, atvykimai sugrupuojami, kad kanalas nebūtų užtvindytas.
- **Pauzė reido metu:** kol aktyvus RaidProtect [raid režimas](./raid-mode.md) arba [Join lock](./join-lock.mdx), sveikinimo žinutės nesiunčiamos.

## <BotIcon name="Role" />Automatinės rolės {#autorole}

Automatinės rolės suteikiamos kiekvienam naujam nariui vos jam atvykus arba sėkmingai įveikus [captcha](./captcha.md), jei ji aktyvi. Jos pakeičia ankstesnę captcha automatinę rolę, kurios nustatymas buvo perimtas automatiškai.

<SettingsPath to={['Atvykimai', 'Automatinės rolės']} />

Pasirinkite vieną ar kelias roles. Jei norite pašalinti visas automatines roles, spustelėkite „**Atstatyti**“.

<Settings start="autorole" />

**Ribos:** 3 rolės nemokamoje versijoje, 10 rolių [premium](/premium) versijoje.

**Rinkitės roles be leidimų:** atvykus suteikta rolė neturėtų duoti jokių galių. RaidProtect atmeta:

- integracijos valdomas roles;
- roles, esančias aukščiau už jo arba jūsų rolę;
- roles, suteikiančias moderavimo leidimą;
- captcha nepatvirtintųjų rolę.

Jis perspėja, jei pasirinkta rolė vėliau gauna leidimų. Kai pasirinkta rolė turi atmestų leidimų, klaidos lauke pateikiamas mygtukas „**Pašalinti šiuos leidimus**“ („**Ištaisyti @rolė**“, jei rolių kelios), kuris pašalina juos už jus. Sąlygos tokios pat kaip [Tag rolei](./tag-role.md): leidimas **Tvarkyti roles**, aukščiau esanti rolė ir joks leidimas, kurio neturite patys.

:::warning
Jei Jūsų serveris automatinei rolei naudoja kitą botą, jis gali suteikti rolę prieš captcha. Pakeiskite jį RaidProtect automatinėmis rolėmis.
:::

## <BotIcon name="Bots" />Botų atvykimas {#bots}

RaidProtect **antibot** kontroliuoja botus, jungiamus prie jūsų serverio.

<SettingsPath to={['Atvykimai', 'Botai']} />

- **Botų rolės:** suteikiamos kiekvienam botui atvykus, **vietoj** [automatinių rolių](#autorole). Jei rolė nepasirinkta, botai gauna automatines roles. **Ribos:** 1 rolė nemokamoje versijoje, 15 su [Premium](/premium).
- **Šalinti neleistus botus:** kiekvienas pridėtas botas pašalinamas, nebent jis buvo [leistas](#bypass-bot) anksčiau. Pagal numatytuosius nustatymus išjungta.
- **Botų atvykimo valdymas:** kas gali įjungti ar išjungti šalinimą ir leisti botą komanda `/bypass bot`.

| Botų atvykimo valdymas | Kas tai gali daryti |
|---|---|
| „**Tik savininkas**“ | Serverio savininkas. |
| „**Autentifikuoti administratoriai**“ | Nariai su Administratoriaus leidimu ir atidaryta [Authentication Manager](./authentication-manager.mdx) sesija serveryje. |
| „**Administratoriai**“ | Nariai su Administratoriaus leidimu, be sesijos. |

Pagal numatytuosius nustatymus tai tik savininkas serveriuose, kuriuose RaidProtect jau buvo, ir autentifikuoti administratoriai naujuose. Serverio savininkas tai gali visada, ir tik jis keičia šį nustatymą.

Botų rolėms RaidProtect atmeta integracijos valdomas roles, esančias aukščiau už jo arba jūsų rolę, ir roles su leidimu **Administratorius**. Rolė su moderavimo leidimu priimama su įspėjimu: skirkite ją patikimiems botams.

### Leisti botą {#bypass-bot}

<Command name="/bypass bot [bot]" />

Ši komanda seka [botų atvykimo valdymą](#bots): pagal numatytuosius nustatymus reikia būti serverio savininku arba autentifikuotu administratoriumi. Vietoje `[bot]` nurodykite leidžiamą botą: jis galės prisijungti prie serverio **vieną kartą**, per 10 minučių, ir nebus pašalintas. Be boto komanda išvardija šiuo metu leidžiamus botus. Kiekvienas leidimas įrašomas į jūsų žurnalus.

:::info
RaidProtect reikia leidimo „**Šalinti narius**“ ir rolės, esančios aukščiau už boto rolę, kad galėtų jį pašalinti. Priešingu atveju žurnale tai nurodoma, o botas lieka.
:::

## <BotIcon name="Calendar" />Mažiausias paskyros amžius {#minage}

Reidai dažnai naudoja ką tik sukurtas paskyras. Pareikalaukite mažiausio naujų narių Discord paskyrų amžiaus: per naujos paskyros pašalinamos arba sulaikomos. Filtras taikomas kiekvienam atvykimui, ne tik reido metu.

<SettingsPath to={['Atvykimai', 'Mažiausias paskyros amžius']} />

1. Lauke „**Mažiausias paskyros amžius**“ pasirinkite 2 valandas, 12 valandų, 1 dieną arba 2 dienas, arba „**Pasirinktinė reikšmė**“ (pavyzdžiui, `0y 3d 1h`, daugiausia 10 metų).
2. Lauke „**Veiksmas**“ pasirinkite, kas nutinka per naujoms paskyroms.

Norėdami išjungti filtrą, spustelėkite „**Atstatyti**“. RaidProtect reikia leidimo `KICK_MEMBERS`.

<Settings start="minage" />

### Veiksmai {#minage-action}

| Veiksmas | Poveikis per naujai paskyrai |
|---|---|
| „**Pašalinti**“ (numatytasis) | Ji pašalinama kiekvieną kartą bandant prisijungti, kol paskyra per nauja. |
| „**Karantinas, kol sulauks reikiamo amžiaus**“ | Ji įeina nematydama nieko iš serverio (per [Jail rolę](./sanctions.mdx#jail)) ir iš karantino išeina, kai sulaukia reikiamo amžiaus, nurodytą dieną. |
| „**Sulaikyti prie įėjimo**“ | Ji sulaikoma ties [captcha](./captcha.md), kurią galės išspręsti tik sulaukusi reikiamo amžiaus. |

Paskyra gauna privačią žinutę su data, kada galės patekti į serverį. Pašalinimai, karantinai ir blokavimai įrašomi žurnalų kanale.

Du veiksmai reikalauja kito nustatymo:

- „**Karantinas, kol sulauks reikiamo amžiaus**“ reikalauja Jail rolės, nustatomos skirtuke „**Moderavimas**“ > „**Sankcijos**“. Be jos RaidProtect pasiūlo ją nustatyti arba vietoj to pasirinkti „**Blokuoti, kol sulauks reikiamo amžiaus**“: paskyra pašalinama iš serverio, o jos blokavimas panaikinamas automatiškai tinkamu laiku.
- „**Sulaikyti prie įėjimo**“ reikalauja aktyvios [captcha](./captcha.md).

### Leisti per naują paskyrą {#bypass-minage}

<Command name="/bypass minage [user]" />

Vietoje `[user]` nurodykite nario [identifikatorių](../guides/id.mdx): jis turi 10 minučių prisijungti prie serverio, kurio neužblokuos reikalaujamas amžius. Be naudotojo komanda parodo šiuo metu leidžiamų naudotojų sąrašą.

Komanda taip pat panaikina per naujos paskyros karantiną. `/unjail` jo nepanaikina: jis nurodo, kokią komandą naudoti.

## Dažnai užduodami klausimai {#faq}

### Kaip nustatyti sveikinimo žinutę Discord?

Su RaidProtect įveskite `/settings`, atidarykite skirtuką „**Atvykimai**“ ir spustelėkite „**Konfigūruoti**“ šalia „**Sveikinimo žinutė**“. Pasirinkite kanalą: žinutė įjungiama su numatytu tekstu ir kortele nario vardu. Vėliau galite pakeisti [tekstą](#welcome-text), [išvaizdą](#welcome-look) ir [mygtukus](#welcome-buttons).

### Kaip automatiškai suteikti rolę naujiems nariams Discord?

Skiltyje `/settings` atidarykite skirtuką „**Atvykimai**“, spustelėkite „**Konfigūruoti**“ šalia „**Automatinės rolės**“ ir pasirinkite roles. Kiekvienas naujas narys jas gauna atvykęs arba išlaikęs [captcha](./captcha.md), jei ji įjungta.

### Kodėl nesiunčiama sveikinimo žinutė?

Patikrinkite, ar jungiklis įjungtas ir pasirinktas kanalas: jei kanalas buvo ištrintas, nustatymas išvalomas. Su captcha žinutė išsiunčiama tik išlaikius captcha. Ji taip pat sustabdoma reido metu arba [Join lock](./join-lock.mdx) metu.

### Kaip neleisti pridėti botų į Discord serverį?

Įjunkite „**Šalinti neleistus botus**“ [botų atvykimo](#bots) nustatymuose: kiekvienas pridėtas botas pašalinamas, nebent anksčiau jį leidote su `/bypass bot [bot]`.

### Ar sveikinimo žinutė nemokama?

Taip, su kortele, 2 atsitiktinai parenkamomis žinutėmis ir 2 mygtukais. [Premium](/premium) padidina iki 4 žinučių ir 4 mygtukų bei prideda žinutės spalvą ir pasirinktinę kortelės fono spalvą.

### Kada išsiunčiama sveikinimo žinutė?

Kai narys priimamas: vos jam atvykus, jei captcha netaikoma, o jei taikoma, sėkmingai ją įveikus. Reido ar Join lock metu ji nesiunčiama.

### Ar galima pašalinti sveikinimo kortelę?

Ne, sveikinimo kortelė pridedama prie kiekvienos sveikinimo žinutės. Tačiau jos foną galite pakeisti skiltyje [Išvaizda](#welcome-look): RaidProtect gradientas, vienspalvis šviesus ar tamsus fonas arba Jūsų pasirinkta spalva su Premium.

### Kiek automatinių rolių galima suteikti?

3 rolės nemokamoje versijoje ir 10 su Premium. Rolės, turinčios moderavimo leidimą, atmetamos.

### Ar automatinės rolės suteikiamos prieš captcha?

Ne. Kai nariui taikoma captcha, automatinės rolės jam suteikiamos ją sėkmingai įveikus.

### Kokį mažiausią amžių pasirinkti?

Pakanka kelių valandų iki 1 dienos reikšmės, kad būtų atmesta dauguma reidui sukurtų paskyrų ir nebūtų trukdoma tikriems nariams. [Komanda `/setup`](../setup.md) pagal numatytuosius nustatymus nustato 6 valandas.

### Ar per nauja paskyra blokuojama?

Ne, pagal numatytuosius nustatymus ne: ji pašalinama kiekvieną kartą bandant prisijungti. Taip pat galite ją pasodinti į karantiną, kol sulauks reikiamo amžiaus, arba sulaikyti už captcha. Laikinas blokavimas yra tik atsarginis variantas, kai Jail rolė nesukonfigūruota.
