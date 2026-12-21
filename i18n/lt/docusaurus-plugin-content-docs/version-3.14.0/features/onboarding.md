---
title: Atvykimai ir pasitikimas
description: "RaidProtect pasitikimas pasveikina naujus Jūsų Discord serverio narius, suteikia jiems roles ir atfiltruoja per naujas paskyras."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect **pasitikimas** pasirūpina naujais Jūsų Discord serverio nariais vos jiems atvykus: **sveikinimo žinute** su kortele jų vardu, **automatinėmis rolėmis** ir **mažiausiu paskyros amžiumi**, kuris atbaido specialiai sukurtas paskyras, dažnai naudojamas [reiduose](/lt/learn/discord-raid). Šie trys nustatymai yra `/settings` skirtuke „**Atvykimai**“, šalia [captcha](./captcha.md) ir [Auto RaidMode](./raid-mode.md).

## ❓ Kaip tai veikia? {#working}

Kai naudotojas prisijungia prie Jūsų serverio, prieš jį priimant pirmiausia taikomi [raid režimas](./raid-mode.md#action), [mažiausias paskyros amžius](#minage) ir [captcha](./captcha.md). Priimtas jis gauna savo [automatines roles](#autorole) ir [sveikinimo žinutę](#welcome-message).

## 👋 Sveikinimo žinutė {#welcome-message}

Sveikinimo žinutė išsiunčiama į Jūsų pasirinktą kanalą, kai narys priimamas į serverį. Joje yra kiekvienam nariui sugeneruota **sveikinimo kortelė** (jo avataras, „Sveiki atvykę į“ ir serverio pavadinimas bei nario numeris, botai neskaičiuojami), o prieš ją Jūsų tekstas, jei jį parašėte. Botams atpažinti RaidProtect reikia leidimo **Tvarkyti serverį**: be jo sveikinimo žinutės ekrane būsite įspėti, o kortelės numerį, kaip ir `{server.human_count}`, skaičiuojami ir botai.

<Settings start="welcome" />

### Įjungti sveikinimo žinutę {#welcome-config}

1. Įveskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Sveikinimo žinutė**“.
4. Lauke „**Sveikinimo kanalas**“ pasirinkite teksto kanalą, į kurį bus siunčiama žinutė. Pasirinkus kanalą žinutė įjungiama.

Mygtukas „**Pašalinti kanalą**“, rodomas po pasirinkimo sąrašu, kai kanalas pasirinktas, jį pašalina: tuomet žinutė viešai nebeskelbiama, lieka veikti tik [captcha Activity](./captcha.md#activity) sveikinimo kortelė.

Jungiklis ekrano viršuje dešinėje įjungia arba išjungia sveikinimo žinutę. Žinutės peržiūra rodoma po ekranu ir atnaujinama po kiekvieno pakeitimo.

:::info
Sveikinimo kanalas negali būti captcha, jail, HoneyPot ar DISCON kanalas. Jei kanalas ištrinamas, nustatymas išvalomas.
:::

### Tekstas ir kintamieji {#welcome-text}

1. Įveskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Sveikinimo žinutė**“.
4. Skiltyje „**Žinutės turinys**“ spustelėkite „**Tekstas**“.
5. Parašykite žinutę lauke „**Žinutė 1**“ (daugiausia 400 simbolių vienai žinutei) ir patvirtinkite. Palikite visus laukus tuščius, jei norite siųsti tik kortelę: žinutė tuomet išsiunčiama be teksto, o kortelė ir [mygtukai](#welcome-buttons) rodomi be spalvotos juostos.

<SettingsModal name="welcomeText" />

**Kelios atsitiktinai parenkamos žinutės:** užpildykite ir „**Žinutė 2**“, kad pasitikimas būtų įvairesnis. Kiekvienam atvykėliui atsitiktinai parenkama viena iš užpildytų žinučių, o ekrano peržiūroje rodoma pirmoji. Nemokamoje versijoje galite turėti 2 žinutes, su [Premium](/lt/premium) 4 („**Žinutė 3 (Premium)**“ ir „**Žinutė 4 (Premium)**“).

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

Mygtukas „**Išvaizda**“ skiltyje „**Žinutės turinys**“ atidaro langą su dviem nustatymais:

<SettingsModal name="welcomeLook" />

| Nustatymas | Pasirinkimai |
|---|---|
| „**Žinutės formatas**“ | „**Embed**“ *(numatytasis)*: įprastas formatas, tekstas ir kortelė embed bloke. „**Components V2**“: tekstas, kortelė ir mygtukai viename bloke su nauju Discord maketu. |
| „**Kortelės fonas**“ | „**RaidProtect**“ *(numatytasis)*: RaidProtect gradientas. „**Vienspalvis šviesus**“ arba „**Vienspalvis tamsus**“: vienspalvis fonas be gradiento. „**Pasirinktinė spalva**“ (**Premium**): Jūsų pasirinkta spalva, su spalvų parinkikliu „**Fono spalva (premium)**“. |

Be Premium pasirinktinė spalva neišsaugoma, bet kiti Jūsų pasirinkimai išsaugomi.

### Parinktys {#welcome-mention}

Eilutėje „**Parinktys**“ apibendrintos žinutės parinktys. Spustelėkite „**Nustatyti**“, kad pakeistumėte jas lange:

<SettingsModal name="welcomeOptions" />

- „**Minėti narį**“, pagal numatytuosius nustatymus pažymėta: paminėjimas praneša nariui, kai paskelbiama jo sveikinimo žinutė. Minimi tik atvykėliai, niekada @everyone ar rolės.
- „**Ištrinti sveikinimą, jei narys greitai išeina**“, pagal numatytuosius nustatymus nepažymėta: jei narys palieka serverį per 30 minučių (24 valandas su [Premium](/lt/premium)), jo sveikinimo žinutė ištrinama. Grupinis išėjimas, pavyzdžiui, po reido, apdorojamas kartu.

### Mygtukai {#welcome-buttons}

Po žinute galite pridėti mygtukų, kurie veda į serverio kanalą, pavyzdžiui, „Perskaityti taisykles“.

1. Įveskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Sveikinimo žinutė**“.
4. Sąraše „**Tvarkyti mygtukus**“ pasirinkite „**Pridėti mygtuką**“.
5. Suteikite mygtukui pavadinimą, pasirinkite susiejamą kanalą ir, jei norite, **emoji**: standartinį emoji arba šio serverio emoji (`<:pavadinimas:id>`, `:pavadinimas:` ar jo ID). Netinkamas emoji netrukdo išsaugoti: mygtukas sukuriamas be emoji.

Norėdami keisti ar ištrinti mygtuką, pasirinkite jį tame pačiame sąraše.

Jei Jūsų serveris turi serverio gidą (Server Guide) su veiksmais, „**Tvarkyti mygtukus**“ taip pat siūlo „**Pridėti iš serverio gido**“ („Perima Jūsų serverio gido veiksmus“). Langas „**Serverio gido mygtukai**“ išvardija gido veiksmus: kiekvienas pažymėtas veiksmas tampa mygtuku į savo kanalą su savo pavadinimu ir emoji. Jau esantis mygtukas tam pačiam kanalui pakeičiamas. Bendras skaičius lieka žemiau nurodytos ribos: ją viršijus niekas neišsaugoma ir pranešime nurodomas didžiausias skaičius.

**Ribos:** 2 mygtukai nemokamoje versijoje, 4 mygtukai [premium](/lt/premium) versijoje. Pasibaigus Premium, rodomi tik pirmieji 2 mygtukai.

### Spalva <span className="badge-premium">Premium</span> {#welcome-color}

Su [Premium](/lt/premium) skiltyje „**Žinutės turinys**“ spustelėkite „**Spalva**“, kad pasirinktumėte juostos kairėje nuo žinutės spalvą: sąraše esančią RaidProtect spalvą arba bet kurią spalvą spalvų parinkikliu „**Pasirinktinė spalva**“. Jei ją pakeisite, ji pakeičia sąraše pasirinktą spalvą. Nieko nepasirinkus, žinutė perima boto slapyvardžio spalvą, jei jį [pritaikėte](/lt/premium), o jei ne, numatytąją spalvą. Sveikinimo kortelė nuspalvinama ta pačia spalva.

### Antplūdis ir reidai {#welcome-raid}

- **Sugrupavimas:** kai vienu metu atvyksta daug narių, atvykimai sugrupuojami, kad kanalas nebūtų užtvindytas.
- **Pauzė reido metu:** kol aktyvus RaidProtect [raid režimas](./raid-mode.md) arba [Join lock](./join-lock.mdx), sveikinimo žinutės nesiunčiamos.

## 🏷️ Automatinės rolės {#autorole}

Automatinės rolės suteikiamos kiekvienam naujam nariui vos jam atvykus arba sėkmingai įveikus [captcha](./captcha.md), jei ji aktyvi. Jos pakeičia ankstesnę captcha automatinę rolę, kurios nustatymas buvo perimtas automatiškai.

1. Įveskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Automatinės rolės**“.
4. Pasirinkite vieną ar kelias roles.

Norėdami pašalinti visas automatines roles, spustelėkite „**Atstatyti**“.

<Settings start="autorole" />

**Ribos:** 3 rolės nemokamoje versijoje, 10 rolių [premium](/lt/premium) versijoje.

:::warning
Rinkitės roles be leidimų: atvykus suteikta rolė neturėtų suteikti jokios galios. RaidProtect atmeta integracijos valdomas roles, roles, esančias aukščiau už jo ar Jūsų rolę, roles, suteikiančias moderavimo leidimą, ir captcha nepatikrintą rolę. Jis įspėja, jei pasirinkta rolė vėliau gauna leidimų. Kai pasirinkta rolė turi atmestinų leidimų, klaidos bloke rodomas mygtukas „**Pašalinti šiuos leidimus**“ („**Taisyti @rolė**“, jei rolių yra kelios), kuris pašalina juos už Jus tomis pačiomis sąlygomis kaip [Žymos rolei](./tag-role.md): leidimas **Tvarkyti roles**, aukščiau esanti rolė ir joks leidimas, kurio patys neturite.
:::
:::info
Jei Jūsų serveris automatinei rolei naudoja kitą botą, jis gali suteikti rolę prieš captcha. Pakeiskite jį RaidProtect automatinėmis rolėmis.
:::

## 🤖 Botų atvykimas {#bots}

Tai RaidProtect **antibot**: jis kontroliuoja botus, prisijungiančius prie Jūsų serverio.

1. Įveskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Botai**“.

- **Botų rolės**: suteikiamos kiekvienam botui vos jam atvykus, **vietoj** [automatinių rolių](#autorole). Nepasirinkus rolės, botai gauna automatines roles. **Ribos:** 1 rolė nemokamoje versijoje, 15 su [Premium](/lt/premium).
- **Šalinti neleistus botus**: kiekvienas pridėtas botas pašalinamas, nebent jis prieš tai buvo [leistas](#bypass-bot). Pagal numatytuosius nustatymus išjungta.
- **Botų atvykimo valdymas**: kas gali įjungti ar išjungti šalinimą ir leisti botą su `/bypass bot`: „**Tik savininkas**“, „**Autentifikuoti administratoriai**“ (leidimas **Administratorius** ir atidaryta [Authentication Manager](./authentication-manager.mdx) sesija serveryje) arba „**Administratoriai**“ (pakanka leidimo **Administratorius**). Serverio savininkas gali visada, ir tik jis keičia šį nustatymą. Pagal numatymą: tik savininkas serveriuose, kurie jau turėjo RaidProtect, autentifikuoti administratoriai naujuose.

RaidProtect atmeta integracijos valdomas roles, roles, esančias aukščiau už jo ar Jūsų rolę, ir roles, suteikiančias leidimą **Administratorius**. Rolė su moderavimo leidimu priimama su įspėjimu: palikite ją patikimiems botams.

### Leisti botą {#bypass-bot}

Naudokite komandą: ```/bypass bot [bot]```

Vietoj `[bot]` nurodykite leistiną botą: jis galės prisijungti prie serverio **vieną kartą** per artimiausias 10 minučių ir nebus pašalintas. Nenurodžius boto, komanda parodo šiuo metu leidžiamus botus. Kiekvienas leidimas įrašomas į Jūsų žurnalus.

:::info
RaidProtect reikia leidimo „**Šalinti narius**“ ir rolės, esančios aukščiau už boto rolę, kad galėtų jį pašalinti. Priešingu atveju žurnale tai nurodoma, o botas lieka.
:::

## 🎂 Mažiausias paskyros amžius {#minage}

Saugumui sustiprinti galite reikalauti mažiausio naujų narių Discord paskyrų amžiaus. Prieš pat reidą sukurtos paskyros pro duris nepraeina. Filtras taikomas kiekvienam atvykimui.

1. Įveskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Mažiausias paskyros amžius**“.
4. Lauke „**Mažiausias paskyros amžius**“ pasirinkite 2 valandas, 12 valandų, 1 dieną arba 2 dienas, arba „**Pasirinktinė reikšmė**“ (pavyzdžiui, `0y 3d 1h`, daugiausia 10 metų).
5. Lauke „**Veiksmas**“ pasirinkite, kas nutinka per naujoms paskyroms.

Norėdami išjungti filtrą, spustelėkite „**Atstatyti**“. RaidProtect reikia leidimo `KICK_MEMBERS`.

<Settings start="minage" />

### Veiksmai {#minage-action}

| Veiksmas | Poveikis per naujai paskyrai |
|---|---|
| „**Pašalinti**“ (numatytasis) | Ji pašalinama kiekvieną kartą bandant prisijungti, kol paskyra per nauja. |
| „**Karantinas, kol sulauks reikiamo amžiaus**“ | Ji įeina nematydama nieko iš serverio (per [Jail rolę](./sanctions.mdx#jail)) ir iš karantino išeina, kai sulaukia reikiamo amžiaus, nurodytą dieną. |
| „**Sulaikyti prie įėjimo**“ | Ji sulaikoma ties [captcha](./captcha.md), kurią galės išspręsti tik sulaukusi reikiamo amžiaus. |

Paskyra gauna privačią žinutę su data, kada galės patekti į serverį. Pašalinimai, karantinai ir blokavimai įrašomi žurnalų kanale.

:::info
- „**Karantinas, kol sulauks reikiamo amžiaus**“ reikalauja Jail rolės, nustatomos skirtuke „**Moderavimas**“ > „**Sankcijos**“. Be jos RaidProtect pasiūlo ją sukonfigūruoti arba pereiti prie „**Blokuoti, kol sulauks reikiamo amžiaus**“: paskyra išeina iš serverio, o jos blokavimas automatiškai panaikinamas reikiamą dieną.
- „**Sulaikyti prie įėjimo**“ reikalauja aktyvios [captcha](./captcha.md).
:::

### 🎫 Mažiausio amžiaus apėjimas {#bypass-minage}

Naudokite komandą: ```/bypass minage [user]```

Vietoj `[user]` nurodykite pageidaujamą [ID](../guides/id.mdx): tas naudotojas turės 10 minučių prisijungti prie serverio nesustabdytas reikalaujamo amžiaus. Komandą taip pat galite naudoti nenurodę naudotojo, kad pamatytumėte dabartinį apėjimą turinčių naudotojų sąrašą. Ji taip pat panaikina per naujos paskyros karantiną. `/unjail` jo nepanaikina: jis nurodo, kokią komandą naudoti.

## Dažnai užduodami klausimai {#faq}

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
