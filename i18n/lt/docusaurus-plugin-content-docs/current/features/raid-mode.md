---
title: "Discord anti-raid botas: serverio apsauga nuo reidų"
heading: "Anti-raid: masinių atvykimų blokavimas"
sidebar_label: Anti-raid
description: "RaidProtect anti-raid aptinka paskyrų bangas Jūsų Discord serveryje ir automatiškai jas sustabdo. Nustatymai, komandos ir dažni klausimai."
keywords: ["ataka", "reidas", "raid", "masiniai prisijungimai", "serverio puolimas", "apsauga nuo reidų"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

[Discord reidas](/learn/discord-raid) yra paskyrų banga, per kelias sekundes prisijungianti prie Jūsų serverio, kad siųstų šlamštą ar priekabiautų prie narių. RaidProtect **anti-raid** pastebi šią bangą ir sustabdo ją pats, net kai nėra prisijungusio moderatoriaus. Jūs pasirenkate, ką botas daro su atvykstančiais: blokuoja kvietimus, šalina juos ar siunčia į [captcha](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Kam skirta:** sustabdyti masinį paskyrų antplūdį, o praėjus bangai vėl atverti serverį.
- <BotIcon name="Time" />**Pagal numatymą:** įsijungia, kai per 10 sekundžių prisijungia 10 narių, ir trunka 5 minutes.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Atvykimai', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Kaip veikia anti-raid? {#raid-mode}

<Anchor id="working" />Per reidą paskyros atvyksta greičiau, nei moderatoriai spėja jas blokuoti. Todėl RaidProtect jų netvarko po vieną: jis perjungia serverį į **reido režimą**, kuris veikia visus atvykimus vienu metu.

1. **Aptinka bangą.** **Auto RaidMode** skaičiuoja atvykimus per 10 sekundžių. Viršijus Jūsų slenkstį, jis įjungia reido režimą.
2. **Blokuoja atvykstančius.** Pagal numatymą Discord uždaro kvietimus. Galite pasirinkti [kitą veiksmą](#action).
3. **Sutvarko bangą.** Jau įėjusios paskyros pašalinamos arba grąžinamos už captcha, jei pasirinkote captcha veiksmą.
4. **Vėl atveria serverį.** Reido režimas išsijungia po [pasirinktos trukmės](#duration), daugiausia po 24 valandų.

Žinutė žurnalų kanale praneša apie kiekvieną įjungimą ir išjungimą. [Sveikinimo žinutė](./onboarding.md#welcome-message) tuo metu pristabdoma, kad neužpildytų pasisveikinimo kanalo.

## <BotIcon name="Settings" />Automatinio anti-raid konfigūravimas {#config}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Auto RaidMode**“.
4. Įjunkite jį jungikliu viršuje dešinėje.

Visi toliau aprašyti nustatymai yra šiame ekrane. RaidProtect reikia leidimo **Valdyti serverį**.

<Settings start="antiraid" />

### Atvykimų skaičius {#threshold}

<SettingsPath to={['Atvykimai', 'Auto RaidMode', 'Narių skaičius / 10 sekundžių']} />

Pasirinkite 10, 15, 20 ar 30 narių per 10 sekundžių arba „**Pasirinktinę reikšmę**“. Daugumai serverių tinka nuo 10 iki 20. Jei pas Jus dažnai vienu metu atvyksta daug narių, padidinkite šį skaičių: kitaip paprastas pranešimas ar partnerystė gali įjungti reido režimą be jokio reido (klaidingas aptikimas).

### Trukmė {#duration}

<SettingsPath to={['Atvykimai', 'Auto RaidMode', 'Trukmė iki išjungimo']} />

Pasirinkite 1, 2, 5 ar 10 minučių arba „**Pasirinktinę reikšmę**“ nuo 10 sekundžių iki 24 valandų (pavyzdžiui `5m 30s`). Pagal numatymą reido režimas trunka 5 minutes.

### Veiksmas reido metu {#action}

<SettingsPath to={['Atvykimai', 'Auto RaidMode', 'Veiksmas reido metu']} />

| Veiksmas | Kas nutinka naujoms paskyroms | Prieinamumas |
|---|---|---|
| „**Blokuoti kvietimus**“ (pagal numatymą) | Discord uždaro serverio kvietimus, niekas neįeina. | Nemokama, reikalinga bendruomenė |
| „**Šalinti atvykstančius**“ | Kiekvienas atvykstantysis pašalinamas ir gauna privačią žinutę, kviečiančią grįžti po reido. | <PremiumTag /> |
| „**Siųsti į captcha**“ | Norėdami įeiti, atvykstantieji turi išspręsti captcha. | Nemokama, reikalinga aktyvi captcha |
| „**Captcha užšaldyta reido metu**“ | Atvykstantieji laukia bangos pabaigos ir tik tada sprendžia captcha. | Nemokama, reikalinga aktyvi captcha |

:::warning
„**Blokuoti kvietimus**“ reikalauja Discord bendruomenės funkcijų. [Patikrinkite, ar Jūsų serveryje įjungta bendruomenė.](../guides/community.md) Kiti veiksmai veikia be jos.

Jei pasirenkate captcha veiksmą, kai captcha negalima naudoti, RaidProtect pašalina bangą, o tada užblokuoja kvietimus.
:::

:::tip
Su captcha veiksmu nustatykite [captcha paleidimą](./captcha.md#trigger) į **Automatinį**: tada nauji nariai ją sprendžia tik per reidą.
:::

#### Atvykstančiųjų šalinimas <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Veiksmas „**Šalinti atvykstančius**“ veikia be Discord bendruomenės. Jis pakeitė ankstesnį jungiklį „**Pašalinimo režimas**“. Jei Premium pasibaigia, veiksmas grįžta į „**Blokuoti kvietimus**“.

</PremiumCard>

### PM uždarymas reido metu {#close-dm}

<SettingsPath to={['Atvykimai', 'Auto RaidMode', 'Uždaryti PM']} />

Reiderai dažnai pasinaudoja proga siųsti Jūsų nariams [sukčiavimus](/learn/token-grabber) ir phishing privačiomis žinutėmis. Su šia parinktimi PM tarp serverio narių užsidaro, kai tik įsijungia Auto RaidMode, o pabaigoje grįžta prie ankstesnio nustatymo.

Ji taikoma tik su veiksmu „**Blokuoti kvietimus**“. Norėdami PM uždaryti visam laikui, naudokite [PM užrakinimą](./dm-lock.mdx).

## <BotIcon name="Alert" />Reido režimo įjungimas ar sustabdymas rankiniu būdu {#enable}

Matote, kad reidas prasideda žemiau slenksčio, ar laukiate atakos? Nelaukite aptikimo.

<Command name="/raidmode [status] [duration]" />

- **Be parinkčių** komanda parodo reido režimo būseną su mygtuku jam įjungti ar sustabdyti.
- <Anchor id="disable" />**`[status]`**: `True` įjungia, `False` sustabdo.
- **`[duration]`**: pavyzdžiui `30m` ar `2h`, daugiausia 24 valandos. Be trukmės taikoma Auto RaidMode trukmė.

Rankinis reido režimas taiko tą patį [veiksmą](#action) kaip Auto RaidMode. Komandą taip pat galima [naudoti su prefiksu](../guides/prefix.md).

Norėdami uždaryti serverį naujiems nariams ilgiau nei 24 valandoms, verčiau naudokite [Join Lock](./join-lock.mdx) su `/joinlock`.

## <BotIcon name="User" />Nario įleidimas per reidą {#bypass-raid}

Laukiate patikimo asmens? Suteikite jam 10 minučių prisijungti prie serverio nebūnant pašalintam.

<Command name="/bypass raid [user]" />

Vietoj `[user]` įrašykite jo [ID](../guides/id.mdx). Be naudotojo komanda parodo leidžiamų narių sąrašą, vienu metu daugiausia 7.

:::warning
Ši komanda reikalinga tik su veiksmu „**Šalinti atvykstančius**“. Jei kvietimai užblokuoti, Discord niekam neleidžia įeiti. Su captcha veiksmu naudokite [captcha bypass](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Per naujų paskyrų atmetimas {#minage}

Reidai dažnai naudoja tą pačią dieną sukurtas paskyras. Galite jas atmesti ištisus metus, ne tik per bangą.

<FeatureCard icon="Calendar" title="Mažiausias paskyros amžius" to="/docs/features/onboarding#minage">

Pasirinkite reikalaujamą amžių ir tai, kas nutinka per jaunoms paskyroms: pašalinimas, karantinas iki reikalaujamo amžiaus ar laukimas už captcha.

</FeatureCard>

### Naujos paskyros leidimas {#bypass-minage}

<Command name="/bypass minage [user]" />

Viskas paaiškinta skyriuje [minimalaus amžiaus bypass](./onboarding.md#bypass-minage).

## Dažniausiai užduodami klausimai {#faq}

### Mano Discord serveris puolamas reido, ką daryti?

Iškart įjunkite reido režimą su `/raidmode`, kad sustabdytumėte atvykimus. Jei jau įėję reiderai siunčia šlamštą, užrakinkite paveiktus kanalus su [`/lock`](./channel-lock.md) arba perjunkite [DISCON](./discon.md) į 1 lygį, kad `@everyone` prarastų teisę rašyti. Kai nurims, užblokuokite likusias paskyras ir atkurkite paveiktus kanalus ar roles iš [atsarginių kopijų](./backup.md).

### Kaip apsaugoti Discord serverį nuo reidų?

Įjunkite Auto RaidMode, reikalaukite [mažiausio paskyros amžiaus](./onboarding.md#minage) ir pridėkite [captcha](./captcha.md) prie įėjimo. [Anti-spam](./anti-spam.mdx) sutvarko žinutes tų, kurie vis tiek praeina.

### Ar RaidProtect anti-raid nemokamas?

Taip. Automatinis aptikimas, komanda `/raidmode`, kvietimų blokavimas ir abu captcha veiksmai nemokami. Tik veiksmas „**Šalinti atvykstančius**“ skirtas [Premium](/premium) serveriams.

### Reido režimas įsijungė be reido, kaip to išvengti?

Daug narių atvyko vienu metu, pavyzdžiui, po pranešimo. Sustabdykite jį su `/raidmode`, tada padidinkite [atvykimų skaičių](#threshold) Auto RaidMode nustatymuose.

### Kuo skiriasi anti-raid ir anti-spam?

Anti-raid stebi **atvykimus**: jis sustabdo prisijungiančių paskyrų bangą. [Anti-spam](./anti-spam.mdx) stebi **žinutes**: jis baudžia narį, siunčiantį jų per daug.

### Ar RaidMode įsijungia automatiškai?

Taip. Pagal numatymą reido režimą įjungiame, kai per 10 sekundžių prie Jūsų serverio prisijungia 10 naudotojų. Šį slenkstį galima keisti Auto RaidMode nustatymuose.

### Ką RaidMode daro naujai atvykusiems?

Tai priklauso nuo pasirinkto veiksmo: blokuoti kvietimus (numatytasis), šalinti atvykstančius ([Premium](/premium)), siųsti juos į captcha arba priversti juos laukti už užšaldytos captcha iki bangos pabaigos.

### Kaip įjungti RaidMode rankiniu būdu?

Naudotojas, turintis šalinimo leidimą, paleidžia komandą `/raidmode`. Žurnalų kanale paskelbiama žinutė apie įjungimą, o pasirinktas veiksmas taikomas atvykstantiesiems.

### Ar RaidMode išsijungia pats?

Taip. Jis išsijungia po `/raidmode` pasirinktos trukmės, o jei jos nėra, po Auto RaidMode trukmės (pagal numatymą 5 minutės, daugiausia 24 valandos). Galite jį sustabdyti anksčiau ta pačia komanda.

### Ar reikia įjungti Discord bendruomenę?

Tik veiksmui „**Blokuoti kvietimus**“, kuris naudoja Discord kvietimų uždarymą. Veiksmai „**Šalinti atvykstančius**“, „**Siųsti į captcha**“ ir „**Captcha užšaldyta reido metu**“ veikia be jos.

### Ar galima leisti teisėtam nariui prisijungti per reidą?

Taip, su komanda `/bypass raid [naudotojas]`, kai veiksmas yra „**Šalinti atvykstančius**“: narys tada turi 10 minučių prisijungti nebūdamas pašalintas (vienu metu daugiausia 7 bypass naudotojai). Su captcha veiksmais naudokite `/bypass captcha [naudotojas]`.
