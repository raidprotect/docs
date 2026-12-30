---
title: "Discord HoneyPot: spąstų kanalas prieš spamerius"
heading: "HoneyPot: spąstų kanalas prieš spamerius"
sidebar_label: HoneyPot
description: "Sukurkite spąstų kanalą Discord serveryje: ten parašę nulaužtos paskyros ir spam botai baudžiami, o jų žinutės ištrinamos."
keywords: ["spąstų kanalas", "spąstai botams", "masalas", "medaus puodas"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Nulaužta paskyra](/learn/token-grabber) arba spam botas dažnai paskelbia tą pačią žinutę visuose Discord serverio kanaluose. RaidProtect **HoneyPot** tuo pasinaudoja, kad juos sugautų: tai antispam spąstų kanalas, kuriame **[niekas neturi rašyti](/learn/honeypot-warming)**. Tikri nariai jo vengia, o tie, kurie vis tiek ten rašo, baudžiami automatiškai.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Kam skirta:** gaudyti [nulaužtas paskyras](/learn/hacked-account) ir botus, kurie siunčia nuorodų ar teksto spam.
- <BotIcon name="Sanctions" />**Pagal numatytuosius nustatymus:** įjungtas iškart taiko softban.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Apsauga', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Kaip veikia spąstų kanalas? {#working}

Kai įjungiate HoneyPot, RaidProtect sukuria teksto kanalą **pačioje jūsų serverio viršuje**, su aiškiu, atsitiktinai parinktu pavadinimu. Šis kanalas turi tris ypatybes:

- **Rašyti jame gali visi**, įskaitant narius, kurie dar neišlaikė captcha, ir tuos, kurie turi [Jail rolę](./sanctions.mdx#jail). Tai daroma tyčia: nulaužta paskyra ar botas neturi galėti apeiti spąstų.
- Sukūrus kanalą, paskelbiama **įspėjamoji žinutė** („NESIŲSKITE ČIA JOKIŲ ŽINUČIŲ“) su mygtuku „**Translate**“, kad kiekvienas galėtų ją perskaityti savo kalba.
- Kai pagaunama pirmoji paskyra, šalia „**Translate**“ pasirodo mygtukas su **pažymėtų paskyrų skaitikliu**.

Vos narys parašo šiame kanale:

1. RaidProtect pritaiko **jūsų pasirinktą sankciją** (blokavimą, softban, kick, timeout ar jail), nesiųsdamas jam asmeninės žinutės.
2. **Šio nario per paskutines 10 minučių išsiųstos žinutės** ištrinamos visame serveryje, kad spam būtų sustabdytas, jei jau pasklido kituose kanaluose.
3. Veiksmas įrašomas į automatinio moderavimo žurnalus (priežastis: *Šlamštas iš pažeistos naudotojo paskyros*).

Jei pasirinkote [laiką iki sankcijos](#grace), narys pirmiausia gauna galimybę pasakyti, kad tai buvo klaida.

## <BotIcon name="Settings" />HoneyPot nustatymas {#config}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**HoneyPot**“.
4. Viršuje dešinėje spustelėkite „**Įjungti**“: RaidProtect sukuria kanalą, nustato leidimus ir paskelbia įspėjamąją žinutę.

<Settings start="honeypot" />

Sukūrę kanalą, galite:

- **Sukurti kanalą iš naujo** (mygtukas šalia „**HoneyPot kanalas**“): ištrina seną kanalą ir sukuria naują su nauju pavadinimu. Tai naudinga, jei įtariate, kad narys paskelbė spąstų kanalo pavadinimą, kad padėtų kitoms paskyroms jo išvengti.
- **Išjungti** (jungiklis viršuje dešinėje): ištrina kanalą ir sustabdo funkciją.

:::warning Reikalingi leidimai
RaidProtect reikia leidimų `Tvarkyti kanalus` ir `Blokuoti narius`. Be jų rodomas klaidos langelis, o mygtukai lieka pilki.
:::

### Ekrano atidarymas su /honeypot {#command}

Komanda `/honeypot` tiesiogiai atidaro šį ekraną, neinant per `/settings`.

<Command name="/honeypot" />

### Sankcijos pasirinkimas {#sanction}

<SettingsPath to={['Apsauga', 'HoneyPot', 'Taikoma sankcija']} />

Pagal numatytuosius nustatymus HoneyPot taiko **Softban**. Tai geras kompromisas: ištrinamos žinutės ir nulaužta paskyra pašalinama, bet tikrasis jos savininkas gali sugrįžti, kai paskyrą apsaugos. Yra ir kitų [sankcijų](/learn/discord-sanctions):

| Sankcija | Poveikis | Siūlomos trukmės | Prieinamumas |
|---|---|---|---|
| **Blokavimas** | Pašalina narį iš serverio ir ištrina jo naujausias žinutes. Laikinas (numatyta 1 diena). | Visam laikui, 1 diena, 7 dienos, 30 dienų | Nemokama |
| **Softban** | Užblokuoja, tada atblokuoja: žinutės ištrinamos, bet narys gali sugrįžti | Nėra | Nemokama |
| **Pašalinimas (Kick)** | Pašalina narį, kuris gali laisvai sugrįžti | Nėra | <PremiumTag /> |
| **Timeout** | Neleidžia nariui rašyti pasirinktą laiką (daugiausia 28 dienos be Mute rolės) | 5 minutės, 1 valanda, 1 diena, 28 dienos | <PremiumTag /> |
| **Jail** | Suteikia jūsų serveryje nustatytą [Jail rolę](./sanctions.mdx#jail) | Visam laikui, 1 valanda, 1 diena, 7 dienos | <PremiumTag /> |

Sankcijoms su trukme pasirinkite ją parinkiklyje „**Trukmė**“ (numatyta 1 diena) arba „**Pasirinktinė reikšmė**“, kad įvestumėte savo (pavyzdžiui, `5m`, `1h`, `2d`; mažiausiai 1 minutė). Softban ir Pašalinimui parinkiklis pilkas.

**Visam laikui** skirtas Blokavimas ar Jail pats nepasibaigia. Pakeitus sankciją, pasirinkta trukmė išlaikoma, kai tai įmanoma (neterminuota sankcija netampa Timeout).

Tik **Blokavimas** ir **Softban** leidžia Discord vienu metu savaime ištrinti nulaužtos paskyros žinutes **visame serveryje**.

<PremiumCard only>

Kitoms sankcijoms (Kick, Timeout, Jail) žinutes ištrina pats RaidProtect.

</PremiumCard>

:::info Kai sankcija keičiasi
- **Jail** be sukonfigūruotos rolės tampa **Timeout**. Parinkiklis tai nurodo po sankcija.
- Jei jūsų serveryje yra [Mute rolė](./sanctions.mdx#mute), timeout, ilgesnis už jūsų [mute ribą](./sanctions.mdx#mute-threshold), vyksta per šią rolę.
- Jei jūsų serveris praranda Premium, Premium sankcija kito suveikimo metu automatiškai grįžta į **Softban**.
:::

### Laikas iki sankcijos {#grace}

<SettingsPath to={['Apsauga', 'HoneyPot', 'Laikas iki sankcijos']} />

Sąžiningas narys gali parašyti HoneyPot kanale per klaidą. **Laikas iki sankcijos** palieka jam laiko apie tai pranešti, kol dar nenubaustas. Pasirinkite „**Nedelsiama sankcija**“ (numatyta) arba „**Pirma paklausti, sankcija po**“ 30 sekundžių, 1 minutės, 2 minučių ar 5 minučių.

Su laiku iki sankcijos:

- žinutė **pašalinama**, o narys **paminimas** spąstų kanale su mygtuku „**Tai buvo klaida**“;
- mygtuką gali spustelėti tik šis narys. Jei spustelės laiku, sankcija netaikoma;
- jei iki laiko pabaigos nespusteli, sankcija pritaikoma.

:::info
Šlamšto botas paprastai visur skelbia tą patį tekstą. Paskyra, kuri kitur paskelbia **tą pačią žinutę**, baudžiama **iš karto**, nelaukiant.
:::

### Ignoruojami nariai {#ignore}

<SettingsPath to={['Apsauga', 'HoneyPot', 'Ignoruojami nariai']} />

Pasirinkite, **kas nebaudžiamas**, kai žinutė parašoma HoneyPot kanale:

- „**Niekas (išskyrus nemoderuojamus narius)**“ *(numatyta)*: baudžiami visi, net komanda. Automatiškai išvengia tik nariai, kurių botas negali moderuoti (rolė aukštesnė nei RaidProtect).
- „**Komanda (Admin / Tvarkyti serverį / Tvarkyti kanalus)**“: nariai su leidimu `Administratorius`, `Tvarkyti serverį` arba `Tvarkyti kanalus` nebaudžiami.
- „**Antispam ignoruojami nariai**“: RaidProtect pakartotinai naudoja [Anti-spam](./anti-spam.mdx#ignore) ignoruojamas roles ir narius. Jei šis sąrašas tuščias, ignoruojami nariai su leidimu `Administratorius`, `Tvarkyti serverį` arba `Tvarkyti žinutes`.

Bet kuriuo atveju RaidProtect **niekada nebaudžia savęs ir kitų botų**: botai HoneyPot nesuaktyvina.

## <BotIcon name="ScamLens" />HoneyPot ir ScamLens: kas ką daro? {#scamlens-combo}

**[ScamLens](./scam-images.md)** yra RaidProtect apsauga nuo sukčiavimo. Jūsų serveryje jis įjungtas pagal numatytuosius nustatymus, be jokio nustatymo: analizuoja vaizdus, ištrina žinomus sukčiavimo vaizdus (kriptovaliuta, netikri giveaway, netikros kazino akcijos) ir nubaudžia nulaužtą paskyrą, labai patikimai.

Todėl nuo sukčiavimo vaizdais ScamLens visiškai pakanka. HoneyPot jį papildo, jei norite maksimalaus saugumo ir **kitų rūšių spam** blokavimo. Kai įjungti abu:

- **ScamLens veikia pirmas.** Jei HoneyPot paskelbtas vaizdas jau žinomas, žinutę ištrina ir nulaužtą paskyrą nubaudžia ScamLens; HoneyPot sankcija papildomai netaikoma. Jei ScamLens žinutę ištrina, bet nenubaudžia, HoneyPot nubaudžia iškart, be [laiko](#grace).
- **HoneyPot perima visa kita:** naujus, dar nežinomus vaizdus, nuorodų šlamštą, masinius paminėjimus, teksto reidus, botus.
- **Kiekvienas naujas HoneyPot pagautas vaizdas praturtina ScamLens**, kuris vėliau galės jį blokuoti visuose saugomuose serveriuose.
- **ScamLens seka jūsų HoneyPot**: kol jam nenustatote atskiro nustatymo, jis taiko jūsų HoneyPot [sankciją ir trukmę](./scam-images.md#config).

## Dažniausiai užduodami klausimai {#faq}

### Kaip užblokuoti spam botus Discord?

Įjunkite HoneyPot `/settings` skirtuke Apsauga: botas, rašantis visuose kanaluose, parašo ir spąstų kanale, ir yra nubaudžiamas automatiškai. [Antispam](./anti-spam.mdx) pasirūpina nariais, kurie kituose kanaluose siunčia per daug žinučių, o [ScamLens](./scam-images.md) sukčiavimo vaizdais.

### Kaip sukurti HoneyPot kanalą Discord?

Kanalo kurti patiems nereikia. Įvykdykite komandą `/honeypot`, tada paspauskite „**Įjungti**“: RaidProtect sukuria spąstų kanalą serverio viršuje, nustato jo leidimus ir paskelbia įspėjamąją žinutę.

### Ar HoneyPot nemokamas?

Taip. Spąstų kanalas nemokamas su Softban ar Blokavimo sankcija. Pašalinimas, Timeout ir Jail skirti tik [Premium](/premium) serveriams.

### Ar HoneyPot naudingas, jei jau turiu ScamLens?

Nuo sukčiavimo vaizdais ScamLens visiškai pakanka: jis įjungtas pagal numatytuosius nustatymus ir pats aptinka, ištrina ir nubaudžia. HoneyPot ypač naudingas blokuojant kitų rūšių šlamštą, pavyzdžiui, nuorodų šlamštą, teksto reidus ir botus.

### Kokią sankciją taiko HoneyPot?

Numatytai Softban. Galite pasirinkti kitą sankciją: Blokavimas ir Softban yra nemokami, o Kick, Timeout ir Jail skirti tik Premium serveriams. HoneyPot Blokavimas numatytai trunka 1 dieną; šią trukmę galite keisti.

### Narys parašė HoneyPot kanale per klaidą, ką daryti?

Įjunkite laiką iki sankcijos: žinutė pašalinama, narys paminimas ir turi nuo 30 sekundžių iki 5 minučių paspausti „**Tai buvo klaida**“. Jei paspaus laiku, nebus nubaustas. Paskyra, kuri tą pačią žinutę paskelbė kitur, baudžiama iškart.

### Ar komandos nariai baudžiami, jei rašo HoneyPot kanale?

Tai priklauso nuo parinkties „**Ignoruojami nariai**“. Pagal numatytuosius nustatymus baudžiami visi, net komanda. RaidProtect niekada nebaudžia savęs, o botai spąstų niekada nesuaktyvina.

### Kas nutinka paskyros, kurią sugavo HoneyPot, žinutėms?

Be sankcijos, šio nario per paskutines 10 minučių išsiųstos žinutės ištrinamos visame serveryje, kad šlamštas būtų sustabdytas, jei jis jau pasklido kituose kanaluose.
