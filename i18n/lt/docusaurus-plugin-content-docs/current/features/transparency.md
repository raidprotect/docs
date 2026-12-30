---
title: "Moderavimo skaidrumas Discord serveryje"
heading: "Skaidrumas: parodykite nariams savo moderavimą"
sidebar_label: Skaidrumas
description: "Parodykite nariams, kaip moderuojamas jūsų Discord serveris: reguliarios santraukos, kanale skelbiamos sankcijos ir komanda /transparency."
keywords: ["viešos nuobaudos", "skelbti banus", "rodyti nuobaudas", "vieši banai"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Discord serveryje nariai nemato, ką daro jūsų moderavimo komanda. RaidProtect **Skaidrumas** jiems tai parodo, jums nereikia rašyti ataskaitų.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Kam skirtas:** parodyti nariams, kiek sankcijų skirta, kokių, o jei norite, ir kas jas skyrė.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Moderavimas', 'Skaidrumas']} />

</InBrief>

## <BotIcon name="Info" />Kaip veikia Skaidrumas? {#working}

Jis turi tris dalis, kurias galite derinti:

| Dalis | Ką mato nariai |
|---|---|
| [Periodinės santraukos](#recaps) | Skaičiais išreikšta moderavimo santrauka, reguliariai skelbiama kanale. |
| [Viešas modlog](#modlog) | Kiekvienas moderavimo veiksmas atskirai, kanale. |
| [Komanda `/transparency`](#command) | Paskutinė ataskaita, rodoma pagal pageidavimą. |

## <BotIcon name="Settings" />Skaidrumo nustatymas {#config}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Skaidrumas**“.

Ekrane pasiekiate „**Periodines santraukas**“, „**Viešą modlog**“ ir „**Komandos /transparency**“ jungiklį.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Periodinės santraukos {#recaps}

Santrauka yra skaičiais išreikšta moderavimo veiksmų apžvalga, automatiškai skelbiama kanale pasirinktu dažnumu. Joje yra:

- **bendras moderavimo veiksmų skaičius** per laikotarpį;
- skirstymas pagal sankcijos tipą (blokavimai, softban, išmetimai, timeout, nutildymai, įkalinimai, įspėjimai ir kiti veiksmai);
- **[ScamLens](./scam-images.md) užblokuotų sukčiavimų** skaičius;
- pasiskirstymas tarp **automatinių** ir **komandos** veiksmų.

### Santraukos sukūrimas {#create-recap}

<SettingsPath to={['Moderavimas', 'Skaidrumas', 'Periodinės santraukos']} />

1. Paspauskite „**Pridėti**“ šalia laisvos vietos.
2. Atsidaro naujos santraukos ekranas: nustatykite jos **dažnumą**, skelbimo **kanalą**, galimai **paminimą** rolės, tada paspauskite „**Įjungti**“ dešinėje nuo pavadinimo.

Norėdami vėliau grįžti prie santraukos, sąraše spustelėkite „**Keisti**“ šalia jos.

<Settings start="recaps" />

Nauja santrauka sukuriama išjungta. Pagal numatytuosius nustatymus ji savaitinė ir skelbiama apie 08:00 viešo modlog kanale.

Galimi dažnumai: **Kas savaitę**, **Kas dvi savaites**, **Kas mėnesį**, **Kas ketvirtį** ir **Kas metus**. Dvi to paties dažnumo santraukos negali būti skelbiamos tame pačiame kanale.

Santraukos ekrane taip pat galite:

- „**Pervadinti**“ santrauką (palikite lauką tuščią, kad būtų naudojamas dažnumo pavadinimas);
- nustatyti jos skelbimo „**Laiką**“ (žr. toliau);
- spustelėti „**Maitinti /transparency**“, kad ji taptų [komandos `/transparency`](#command) šaltiniu;
- ją „**Ištrinti**“.

Galite turėti **1 santrauką** arba **5** su <PremiumTag /> (pavyzdžiui, savaitinę komandai ir mėnesinę viešą).

### Skelbimo laikas {#recap-schedule}

1. Santraukos ekrane spustelėkite „**Laikas**“.
2. Lange pasirinkite „**Skelbimo valandą**“ (vietinis laikas, nuo `00:00` iki `23:00`).

<SettingsModal name="recapSchedule" />

| Versija | Skelbimo momentas |
|---|---|
| Nemokama | Per 12 val. intervalą nuo pasirinktos valandos |
| <PremiumTag /> | Maždaug pasirinktą valandą, 1 val. tikslumu |

Pasirinkta valanda priklauso nuo **serverio laiko juostos**, nurodytos po eilute „**Laikas**“. Ji nustatoma vieną kartą visam serveriui:

<SettingsPath to={['Bendra', 'Laiko juosta']} />

Paspauskite „**Keisti**“, tada „**Juosta (UTC)**“ pasirinkite savo poslinkį arba įveskite „**Pasirinktinę laiko juostą**“, pavyzdžiui, `Europe/Paris`: ji turi pirmenybę ir pati tvarko vasaros laiką.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Viešas modlog {#modlog}

Viešas modlog skelbia **kiekvieną moderavimo veiksmą** jūsų nariams matomame kanale, rodydamas tik tą informaciją, kurią pasirinkote rodyti.

<SettingsPath to={['Moderavimas', 'Skaidrumas', 'Viešas modlog']} />

1. Pasirinkite kanalą arba paspauskite „**Sukurti man vieną**“ (RaidProtect sukuria kanalą `public-modlog`, tik skaitomą `@everyone`).
2. Skiltyje „**Rodoma informacija**“ pasirinkite: „**Priežastis**“, „**Moderatorius**“, „**Trukmė**“, „**Nubaustas narys**“ (pagal numatytuosius nustatymus: Priežastis ir Trukmė).
3. Skiltyje „**Skelbiamos sankcijos**“ pasirinkite: „**Rankinės (komanda)**“ ir (arba) „**Automatinės (RaidProtect)**“ (pagal numatytuosius nustatymus: abi).
4. Paspauskite „**Įjungti**“ dešinėje nuo ekrano pavadinimo.

<Settings start="modlog" />

Kai veiksmas automatinis ir moderatoriaus rodymas įjungtas, modlog vietoje moderatoriaus vardo nurodo „RaidProtect“.

Modlog žinutės niekam nepraneša: nei nubaustas narys, nei moderatorius negauna paminėjimo.

## <BotIcon name="Search" />Komanda `/transparency` {#command}

<Command name="/transparency" />

Bet kuris narys gali ją naudoti **paskutinei skaidrumo ataskaitai**, už paskutinį pasibaigusį laikotarpį, peržiūrėti. Atsakymą mato tik jis.

- Komandą reikia įjungti Skaidrumo ekrano jungikliu „**Komanda /transparency**“.
- Jei turite kelias santraukas, mygtukas „**Maitinti /transparency**“ ties santrauka paskiria ją komandos naudojamu šaltiniu. Ši santrauka sąraše pažymėta ⭐.

## Dažniausiai užduodami klausimai {#faq}

### Kaip parodyti sankcijas nariams Discord serveryje?

Įjunkite [viešą modlog](#modlog): RaidProtect kiekvieną moderavimo veiksmą paskelbia jūsų pasirinktame kanale su jūsų pažymėta informacija. Jei norite rodyti tik skaičius, verčiau suplanuokite [periodinę santrauką](#recaps).

### Ar Skaidrumas nemokamas?

Taip. Nemokamoje versijoje yra 1 santrauka, skelbiama per 12 valandų intervalą. [Premium](/premium) leidžia suplanuoti 5, skelbiamas 1 valandos tikslumu.

### Ar nubaustas narys gauna pranešimą apie viešą modlog?

Ne. Modlog žinutėse nepaminimas nei nubaustas narys, nei moderatorius.

### Kiek santraukų galiu suplanuoti?

Vieną nemokamoje versijoje, iki penkių su [Premium](/premium).

### Kuriuo laiku skelbiama santrauka?

Jūsų pasirinktu laiku, `/settings` skirtuke „**Bendra**“ nustatytoje serverio laiko juostoje. Nemokamoje versijoje skelbiama per 12 valandų intervalą nuo to laiko; su Premium, 1 valandos tikslumu.

### Ar mano nariai mato, kas juos nubaudė?

Tik jei viešo modlog rodomoje informacijoje pažymite „**Moderatorius**“. Automatinio veiksmo atveju modlog tada nurodo RaidProtect.
