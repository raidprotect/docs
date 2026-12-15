---
title: Anti-raid
description: "RaidProtect RaidMode akimirksniu blokuoja masinį prisijungimą prie jūsų Discord serverio ir įsijungia automatiškai, vos aptikus įtartiną bangą."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : pasenęs nuo 3.5.0 (rodo pašalinimą kaip vienintelį RaidMode veiksmą) */}

## RaidMode {#raid-mode}

RaidProtect **RaidMode** yra skubios pagalbos funkcija, kuri ne ilgiau kaip 24 valandas apdoroja naujus naudotojus, bandančius prisijungti prie jūsų serverio per [įtartiną prisijungimų bangą](/lt/learn/discord-raid). Mūsų apsaugos botas jį įjungia pats, vos aptikęs bangą, o galite jį paleisti ir rankiniu būdu. Jūs pasirenkate, ką darome su atvykstančiais: blokuojame kvietimus, juos pašaliname arba siunčiame į [captcha](./captcha.md). Norėdami ilgam uždaryti serverį naujiems nariams, naudokite [komandą `/joinlock`](./join-lock.mdx).

### ❓ Kaip veikia RaidMode? {#working}

- **Aptikimas:** **Auto RaidMode** įjungia RaidMode, kai per daug naudotojų prisijungia prie jūsų serverio vienu metu. Pagal numatytuosius nustatymus jis suveikia, kai per 10 sekundžių prisijungia 10 narių.
- **Reakcija:** per RaidMode atvykstantieji apdorojami pagal jūsų pasirinktą [veiksmą reido metu](#action). Apdorojamos ir tos bangos, kuri įjungė režimą, paskyros: jos pašalinamos arba su captcha veiksmais grąžinamos už captcha.
- **Pabaiga:** RaidMode išsijungia pats po [nustatytos trukmės](#duration), numatytai po 5 minučių.
- **Žurnalai:** kiekvieną kartą įjungus ir išjungus, žurnalų kanale paskelbiama žinutė.
- **Pasveikinimas:** [sveikinimo žinutė](./onboarding.md#welcome-message) bangos metu tyli, kad nebūtų užverstas pasveikinimo kanalas.

:::warning
Su veiksmu „**Blokuoti kvietimus**“ (numatytasis) RaidMode neapsieina be Discord bendruomenės funkcijų. [Vadovaukitės mūsų gidu, kad patikrintumėte, ar jūsų serveryje įjungta bendruomenė.](../guides/community.md) Kiti veiksmai veikia ir be bendruomenės.
:::

#### Įjungimas {#enable}

Naudotojas, turintis šalinimo leidimą, gali įjungti RaidMode rankiniu būdu.

Naudokite komandą: ```/raidmode [status] [duration]```

- Be parinkčių komanda parodo RaidMode būseną su mygtuku jam įjungti arba išjungti.
- `[status]` pakeiskite į **True**, kad įjungtumėte, arba **False**, kad išjungtumėte.
- `[duration]` pakeiskite norima trukme (pavyzdžiui, `30m` arba `2h`, daugiausia 24 valandos). Be trukmės naudojame Auto RaidMode trukmę.

Žurnalų kanale automatiškai paskelbiama žinutė apie įjungimą. Rankinis RaidMode taiko tą patį [veiksmą](#action) kaip Auto RaidMode.

#### Išjungimas {#disable}

RaidMode išsijungia pats pasibaigus trukmei. Pasibaigus grėsmei, galite jį sustabdyti ir anksčiau komanda `/raidmode`. 😇

:::info
Komandą `raidmode` galima [naudoti su prefiksu](../guides/prefix.md).
:::

### 🚨 Automatinio RaidMode nustatymas {#config}

Jei jūsų serveryje dažnai vienu metu atsiranda daug naujų narių, verta pakeisti ribą, kad išvengtumėte klaidingų aptikimų. Visi nustatymai yra viename ekrane.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Auto RaidMode**“.

Jungiklis ekrano viršuje dešinėje įjungia arba išjungia Auto RaidMode. RaidProtect reikia leidimo `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Narių riba {#threshold}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Auto RaidMode**“.
4. Skiltyje „**Narių skaičius / 10 sekundžių**“ pasirinkite 10, 15, 20 ar 30 narių arba „**Pasirinktinę reikšmę**“.

Riba skaičiuojama per 10 sekundžių langą. Numatytoji reikšmė yra 10 narių.

:::note
Kad sistema veiktų veiksmingai, rekomenduojame reikšmę nuo 10 iki 20 narių per 10 sekundžių.
:::

#### RaidMode trukmė {#duration}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Auto RaidMode**“.
4. Skiltyje „**Trukmė iki išjungimo**“ pasirinkite 1, 2, 5 ar 10 minučių arba „**Pasirinktinę reikšmę**“ nuo 10 sekundžių iki 24 valandų (pavyzdžiui, `5m 30s`).

Numatytoji trukmė yra 5 minutės.

#### Veiksmas reido metu {#action}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Auto RaidMode**“.
4. Skiltyje „**Veiksmas reido metu**“ pasirinkite veiksmą, taikomą atvykstantiesiems.

| Veiksmas | Poveikis atvykstantiesiems | Prieinamumas |
|---|---|---|
| „**Blokuoti kvietimus**“ (numatytasis) | Discord uždaro serverio kvietimus, niekas naujas neįeina. | Nemokama, reikalinga bendruomenė |
| „**Šalinti atvykstančius**“ | Kiekvienas atvykstantysis pašalinamas ir gauna privačią žinutę, kviečiančią grįžti išjungus RaidMode. | [Premium](/lt/premium) |
| „**Siųsti į captcha**“ | Atvykstantieji išlaiko captcha, užuot buvę pašalinti. | Nemokama, reikalinga aktyvi captcha |
| „**Captcha užšaldyta reido metu**“ | Atvykstantieji laukia už captcha ir ją išlaiko pasibaigus bangai. | Nemokama, reikalinga aktyvi captcha |

:::tip
Su captcha veiksmais [captcha suveikimą](./captcha.md#trigger) nustatykite į **Automatinis**: tada captcha taikoma tik reidų metu, o likusį laiką atvykstantieji įeina tiesiogiai.
:::

#### Pašalinimo režimas <span className="badge-premium">Premium</span> {#kick-mode}

Ankstesnis jungiklis „**Pašalinimo režimas**“ tapo veiksmu „**Šalinti atvykstančius**“ skiltyje [veiksmas reido metu](#action). Jis ir toliau skirtas tik [**Premium**](/lt/premium) serveriams ir veikia be Discord bendruomenės. Jei Premium pasibaigia, veiksmas grįžta į „**Blokuoti kvietimus**“. Taip pat captcha veiksmas, kurio captcha negalima naudoti, grįžta į įprastą režimą (banga pašalinama, tada kvietimai užblokuojami), niekada ne į pašalinimą.

#### Automatiškai uždaryti PM {#close-dm}

**Auto RaidMode** galite nustatyti, kad jam įsijungus jis **automatiškai uždarytų serverio PM**. Tai prideda apsaugos sluoksnį reido metu: naujos paskyros nebegali privačiai rašyti jūsų nariams, kad juos [pažvejotų](/lt/learn/token-grabber) ar apgautų.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Auto RaidMode**“.
4. Spustelėkite „**Įjungti**“ šalia „**Uždaryti PM**“.

Kai RaidMode baigiasi, PM grįžta į ankstesnę konfigūraciją.

:::info
Ši parinktis taikoma tik su veiksmu „**Blokuoti kvietimus**“, kuris naudoja Discord saugumo veiksmus. Ji papildo [nuolatinį PM uždarymą](./dm-lock.mdx): be nuolatinio uždarymo PM uždaromi tik aktyvaus reido metu.
:::

### 🎫 RaidMode apėjimas {#bypass-raid}

Laukiate teisėto nario, kol vyksta reidas? Leiskite jam prisijungti nepaisant RaidMode:

Naudokite komandą: ```/bypass raid [user]```

`[user]` pakeiskite pageidaujamu [ID](../guides/id.mdx): šis naudotojas turės 10 minučių prisijungti prie serverio, kad RaidMode jo nepašalintų. Komandą galite naudoti ir nenurodydami naudotojo, kad pamatytumėte dabartinį apėjimą turinčių naudotojų sąrašą (daugiausia 7 naudotojai vienu metu).

:::warning
RaidMode apėjimas taikomas tik su veiksmu „**Šalinti atvykstančius**“: naudotojo, užblokuoto jau kvietimo lygiu, apeiti negalima. Su captcha veiksmais verčiau naudokite [captcha apėjimą](./captcha.md#bypass).
:::

## Minimalus amžius {#minage}

Minimalus paskyros amžius turi savo skiltį puslapyje [Atvykimai ir pasveikinimas](./onboarding.md#minage): amžiaus nustatymas, veiksmo pasirinkimas (pašalinimas, jail iki reikiamo amžiaus, sulaikymas prie įėjimo) ir apėjimas.

### 🎂 Minimalaus paskyros amžiaus apėjimas {#bypass-minage}

Naudokite komandą ```/bypass minage [user]```, aprašytą skiltyje [minimalaus amžiaus apėjimas](./onboarding.md#bypass-minage).

## Dažniausiai užduodami klausimai {#faq}

### Ar RaidMode įsijungia automatiškai?

Taip. Pagal numatytuosius nustatymus RaidMode įjungiame, kai per 10 sekundžių prie jūsų serverio prisijungia 10 naudotojų. Ši riba keičiama Auto RaidMode nustatymuose.

### Ką RaidMode daro naujai atvykusiems?

Tai priklauso nuo pasirinkto veiksmo: blokuoti kvietimus (numatytasis), šalinti atvykstančius ([Premium](/lt/premium)), siųsti juos į captcha arba priversti juos laukti už užšaldytos captcha iki bangos pabaigos.

### Kaip įjungti RaidMode rankiniu būdu?

Naudotojas, turintis šalinimo leidimą, paleidžia komandą `/raidmode`. Žurnalų kanale paskelbiama žinutė apie įjungimą, o pasirinktas veiksmas taikomas atvykstantiesiems.

### Ar RaidMode išsijungia pats?

Taip. Jis išsijungia po trukmės, pasirinktos komandoje `/raidmode`, arba, jei jos nėra, po Auto RaidMode trukmės (numatytai 5 minutės, daugiausia 24 valandos). Galite jį sustabdyti ir anksčiau ta pačia komanda.

### Ar reikia įjungti Discord bendruomenę?

Tik veiksmui „**Blokuoti kvietimus**“, kuris naudoja Discord kvietimų uždarymą. Veiksmai „**Šalinti atvykstančius**“, „**Siųsti į captcha**“ ir „**Captcha užšaldyta reido metu**“ veikia be jos.

### Ar galima leisti teisėtam nariui prisijungti per reidą?

Taip, komanda `/bypass raid [user]`, kai veiksmas yra „**Šalinti atvykstančius**“: narys tada turi 10 minučių prisijungti nebūdamas pašalintas (daugiausia 7 apėjimą turintys naudotojai vienu metu). Su captcha veiksmais naudokite `/bypass captcha [user]`.
