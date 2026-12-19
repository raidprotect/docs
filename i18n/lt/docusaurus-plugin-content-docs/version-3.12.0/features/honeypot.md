---
title: HoneyPot
description: "RaidProtect HoneyPot yra antispamo spąstų kanalas, kuris automatiškai aptinka ir baudžia nulaužtas paskyras ir šlamšto botus jūsų Discord serveryje."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

RaidProtect **HoneyPot** (spąstų kanalas) yra antispamo funkcija: kanalas, kuriame **[niekas neturi rašyti](/lt/learn/honeypot-warming)**. Tikri nariai žino, kad šio kanalo reikia vengti, todėl ten rašo tik **[nulaužtos paskyros](/lt/learn/token-grabber)** arba šlamšto botai: RaidProtect juos baudžia automatiškai.

:::info
**ScamLens jau įjungtas pagal numatytuosius nustatymus.** Apsauga nuo sukčiavimo [ScamLens](./scam-images.md) jūsų serveryje veikia be jokių nustatymų: ji specializuojasi **sukčiavimo vaizduose**, labai patikimai juos aptinka, ištrina ir nubaudžia pažeistą paskyrą. Nuo sukčiavimo vaizdais ScamLens visiškai pakanka. HoneyPot ypač naudingas, kai norite maksimalaus saugumo ir **kitų rūšių šlamšto** blokavimo: nuorodų šlamšto, teksto reidų, botų.
:::

## ❓ Kaip tai veikia? {#working}

Kai įjungiate HoneyPot, RaidProtect sukuria teksto kanalą **pačioje jūsų serverio viršuje**, su aiškiu, atsitiktinai parinktu pavadinimu. Šis kanalas turi tris ypatybes:
- **Rašyti jame gali visi**, įskaitant narius, kurie dar neišlaikė captcha, ir tuos, kurie turi [Jail rolę](./sanctions.mdx#jail). Tai daroma tyčia: nulaužta paskyra ar botas neturi galėti apeiti spąstų.
- Sukūrus kanalą, paskelbiama **įspėjamoji žinutė** („NESIŲSKITE ČIA JOKIŲ ŽINUČIŲ“) su mygtuku „**Translate**“, kad kiekvienas galėtų ją perskaityti savo kalba.
- Kai pagaunama pirmoji paskyra, šalia „**Translate**“ pasirodo mygtukas su **pažymėtų paskyrų skaitikliu**.

Vos narys parašo šiame kanale:
- RaidProtect pritaiko **jūsų pasirinktą sankciją** (blokavimą, softban, pašalinimą, timeout, jail arba mute), nesiųsdamas jam privačios žinutės.
- **Šio nario per paskutines 10 minučių išsiųstos žinutės** ištrinamos visame serveryje, kad šlamštas būtų sustabdytas, jei jis jau pasklido kituose kanaluose.
- Veiksmas įrašomas į automatinio moderavimo žurnalus (priežastis: *Šlamštas iš pažeistos naudotojo paskyros*).

Jei pasirinkote [laiką iki sankcijos](#grace), narys pirmiausia gauna galimybę pasakyti, kad tai buvo klaida.

## 🛠️ HoneyPot nustatymas {#config}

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

### Sankcijos pasirinkimas {#sanction}

Pagal numatytuosius nustatymus HoneyPot taiko **Softban**. Parinkiklyje „**Taikoma sankcija**“ galima rinktis iš kelių [sankcijų](/lt/learn/discord-sanctions):

| Sankcija | Poveikis | Prieinamumas |
|---|---|---|
| **Blokavimas** | Pašalina narį iš serverio ir ištrina jo naujausias žinutes. Laikinas (numatytai 1 diena). | Nemokama |
| **Softban** | Užblokuoja, tada atblokuoja: žinutės ištrinamos, bet narys gali sugrįžti | Nemokama |
| **Pašalinimas (Kick)** | Pašalina narį, kuris gali laisvai sugrįžti | Premium |
| **Timeout** | Neleidžia nariui kalbėti pasirinktą laiką (daugiausia 28 dienas) | Premium |
| **Jail** | Suteikia jūsų serveryje sukonfigūruotą [Jail rolę](./sanctions.mdx#jail) | Premium |
| **Mute** | Suteikia jūsų serveryje sukonfigūruotą [Mute rolę](./sanctions.mdx#mute) | Premium |

Sankcijoms su trukme (Blokavimas, Timeout, Jail, Mute) parinkiklyje „**Trukmė**“ pasirinkite trukmę (numatytai 1 diena) arba „**Pasirinktinė reikšmė**“, kad įvestumėte savo (pavyzdžiui, `5m`, `1h`, `2d`; mažiausiai 1 minutė). Softban ir Pašalinimo atveju, kurie trukmės neturi, parinkiklis pilkas.

Parinkiklio siūlomos reikšmės priklauso nuo sankcijos:

| Sankcija | Siūlomos reikšmės |
|---|---|
| **Blokavimas** | Nuolatinis, 1 diena, 7 dienos, 30 dienų |
| **Jail** | Nuolatinis, 1 valanda, 1 diena, 7 dienos |
| **Mute** | 5 minutės, 1 valanda, 1 diena, 7 dienos |
| **Timeout** | 5 minutės, 1 valanda, 1 diena, 28 dienos |

Blokavimas ir Jail gali būti **nuolatiniai**: sankcija savaime nenusiima. Keičiant sankciją, pasirinkta trukmė išsaugoma, jei ji vis dar galima (nuolatinė netampa Timeout ar Mute, o Timeout neviršija 28 dienų).

:::tip
**Softban** yra geras kompromisas: jis išvalo žinutes ir pašalina nulaužtą paskyrą, bet tikrasis savininkas gali sugrįžti, kai apsaugos savo paskyrą.
:::

:::info
Tik **Blokavimas** ir **Softban** leidžia Discord vienu metu savaime ištrinti nulaužtos paskyros žinutes **visame serveryje**.  
Kitoms sankcijoms (Kick, Timeout, Jail, Mute) žinutes ištrina pats RaidProtect: jos skirtos tik [Premium](/lt/premium) serveriams.
:::

:::info
- **Jail** arba **Mute** be sukonfigūruotos rolės tampa **Timeout**. Parinkiklis tai nurodo po sankcija.
- Jei jūsų serveris praranda Premium, Premium sankcija kito suveikimo metu automatiškai grįžta į **Softban**.
:::

### Laikas iki sankcijos {#grace}

Sąžiningas narys gali per klaidą parašyti HoneyPot kanale. **Laikas iki sankcijos** suteikia jam laiko apie tai pranešti, kol jis dar nenubaustas.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Apsauga**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**HoneyPot**“.
4. Skiltyje „**Laikas iki sankcijos**“ pasirinkite „**Nedelsiama sankcija**“ (numatyta) arba „**Pirma paklausti, sankcija po**“ 30 sekundžių, 1 minutės, 2 minučių arba 5 minučių.

Su laiku iki sankcijos:
- žinutė **pašalinama**, o narys spąstų kanale **paminimas** su mygtuku „**Tai buvo klaida**“;
- mygtuką gali spustelėti tik šis narys. Jei spusteli laiku, jokia sankcija netaikoma;
- jei iki laiko pabaigos nespusteli, sankcija pritaikoma.

:::info
Šlamšto botas paprastai visur skelbia tą patį tekstą. Paskyra, kuri kitur paskelbia **tą pačią žinutę**, baudžiama **iš karto**, nelaukiant.
:::

### Ignoruojami nariai {#ignore}

Parinkiklyje „**Ignoruojami nariai**“ galite pasirinkti, **kas nebaudžiamas** už žinutę HoneyPot kanale:
- „**Niekas (išskyrus nemoderuojamus narius)**“ *(numatyta)*: baudžiami visi, net komanda. Automatiškai išvengia tik nariai, kurių botas negali moderuoti (rolė aukštesnė nei RaidProtect).
- „**Komanda (Admin / Tvarkyti serverį / Tvarkyti kanalus)**“: nariai su leidimu `Administratorius`, `Tvarkyti serverį` arba `Tvarkyti kanalus` nebaudžiami.
- „**Antispam ignoruojami nariai**“: RaidProtect pakartotinai naudoja [Anti-spam](./anti-spam.mdx#ignore) ignoruojamas roles ir narius. Jei šis sąrašas tuščias, ignoruojami nariai su leidimu `Administratorius`, `Tvarkyti serverį` arba `Tvarkyti žinutes`.

:::info
Bet kuriuo atveju RaidProtect **niekada nebaudžia savęs ir kitų botų**. Botai HoneyPot nesuaktyvina.
:::

## ℹ️ Komanda /honeypot {#command}

Komanda `/honeypot` tiesiogiai atidaro HoneyPot nustatymų ekraną, nesinaudojant `/settings`. Jai reikia leidimo `Tvarkyti serverį`.

Naudokite komandą: ```/honeypot```

## 🤝 HoneyPot ir ScamLens: kartu geriau {#scamlens-combo}

RaidProtect jau turi integruotą **[ScamLens](./scam-images.md)**, kuris analizuoja vaizdus ir ištrina žinomus sukčiavimo vaizdus (kriptovaliutos, netikros dovanų akcijos, netikri kazino pasiūlymai).

Abu veikia išvien:
- **ScamLens veikia pirmas.** Jei HoneyPot paskelbtas vaizdas jau žinomas, žinutę ištrina ir pažeistą paskyrą nubaudžia ScamLens; HoneyPot sankcija papildomai netaikoma. Jei ScamLens žinutę ištrina, bet nenubaudžia, HoneyPot nubaudžia nedelsdamas, be [laiko iki sankcijos](#grace).
- **HoneyPot perima visa kita:** naujus, dar nežinomus vaizdus, nuorodų šlamštą, masinius paminėjimus, teksto reidus, botus.
- **Kiekvienas naujas HoneyPot pagautas vaizdas praturtina ScamLens**, kuris vėliau galės jį blokuoti visuose saugomuose serveriuose.
- **ScamLens seka jūsų HoneyPot**: kol jam nenustatote atskiro nustatymo, jis taiko jūsų HoneyPot [sankciją ir trukmę](./scam-images.md#config).

ScamLens jūsų serveryje jau įjungtas pagal numatytuosius nustatymus. **HoneyPot įjungimas nieko nesugadina**: jis tik papildo tai, kas jau yra, ir padeda RaidProtect geriau apsaugoti visą bendruomenę.

## Dažniausiai užduodami klausimai {#faq}

### Ar HoneyPot naudingas, jei jau turiu ScamLens?

Nuo sukčiavimo vaizdais ScamLens visiškai pakanka: jis įjungtas pagal numatytuosius nustatymus ir pats aptinka, ištrina ir nubaudžia. HoneyPot ypač naudingas blokuojant kitų rūšių šlamštą, pavyzdžiui, nuorodų šlamštą, teksto reidus ir botus.

### Kokią sankciją taiko HoneyPot?

Numatytai Softban. Galite pasirinkti kitą sankciją: Blokavimas ir Softban yra nemokami, o Kick, Timeout, Jail ir Mute skirti tik Premium serveriams. HoneyPot Blokavimas numatytai trunka 1 dieną; šią trukmę galite keisti.

### Narys per klaidą parašė HoneyPot kanale. Ką daryti?

Įjunkite laiką iki sankcijos: žinutė pašalinama, narys paminimas ir turi nuo 30 sekundžių iki 5 minučių spustelėti „Tai buvo klaida“. Jei spusteli laiku, jis nebaudžiamas. Tačiau paskyra, kuri tą pačią žinutę paskelbė kitur, baudžiama iš karto.

### Ar komandos nariai baudžiami, jei parašo HoneyPot kanale?

Tai priklauso nuo parinkties „Ignoruojami nariai“. Pagal numatytuosius nustatymus baudžiami visi, net komanda. RaidProtect niekada nebaudžia savęs, o botai spąstų niekada nesuaktyvina.

### Kas nutinka paskyros, kurią pagavo HoneyPot, žinutėms?

Be sankcijos, šio nario per paskutines 10 minučių išsiųstos žinutės ištrinamos visame serveryje, kad šlamštas būtų sustabdytas, jei jis jau pasklido kituose kanaluose.
