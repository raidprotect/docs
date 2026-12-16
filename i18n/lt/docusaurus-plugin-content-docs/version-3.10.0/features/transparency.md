---
title: Skaidrumas
description: "RaidProtect Skaidrumas parodo jūsų nariams, kaip moderuojamas serveris: periodinės santraukos, viešas modlog ir komanda /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Skaidrumas leidžia parodyti nariams, kaip moderuojamas serveris. Jis remiasi trimis vienas kitą papildančiais elementais: **periodinėmis moderavimo santraukomis**, **viešu modlog** ir **komanda `/transparency`**.

## 🛠️ Skaidrumo nustatymas {#config}

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Skaidrumas**“.

Ekrane pasiekiate „**Periodines santraukas**“, „**Viešą modlog**“ ir „**Komandos /transparency**“ jungiklį.

<Settings start="transparency" />

## 📊 Periodinės santraukos {#recaps}

Santrauka yra apibendrinta moderavimo veiksmų suvestinė, automatiškai paskelbiama kanale pagal pasirinktą dažnumą.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Skaidrumas**“.
4. Spustelėkite „**Konfigūruoti**“ šalia „**Periodinės santraukos**“.
5. Spustelėkite „**Pridėti**“ šalia laisvos vietos.
6. Atsidaro naujos santraukos ekranas: nustatykite jos **dažnumą**, skelbimo **kanalą**, galiausiai rolę, kurią **paminėti**, tada spustelėkite „**Įjungti**“ pavadinimo dešinėje.

Norėdami vėliau grįžti prie santraukos, sąraše spustelėkite „**Keisti**“ šalia jos.

<Settings start="recaps" />

Nauja santrauka sukuriama išjungta, savaitinė, skelbiama apie 08:00 viešo modlog kanale. Galimi dažnumai: **Kas savaitę** (numatyta), **Kas dvi savaites**, **Kas mėnesį**, **Kas ketvirtį** ir **Kas metus**. Dvi to paties dažnumo santraukos negali būti skelbiamos tame pačiame kanale.

Santraukos ekrane taip pat galite:

- „**Pervadinti**“ santrauką (palikite lauką tuščią, kad būtų naudojamas dažnumo pavadinimas);
- nustatyti jos skelbimo „**Laiką**“ (žr. toliau);
- spustelėti „**Maitinti /transparency**“, kad ji taptų [komandos `/transparency`](#command) šaltiniu;
- ją „**Ištrinti**“.

Santraukoje yra:
- **bendras moderavimo veiksmų skaičius** per laikotarpį;
- išklotinė pagal sankcijos tipą (blokavimai, softban, pašalinimai, timeout, mute, įkalinimai, įspėjimai ir kiti veiksmai);
- **[ScamLens](./scam-images.md) užblokuotų sukčiavimų** skaičius;
- pasiskirstymas tarp **automatinių** ir **komandos** veiksmų.

**Ribos:** 1 santrauka nemokamoje versijoje, 5 santraukos [Premium](/lt/premium) versijoje (pavyzdžiui, savaitinė santrauka komandai ir mėnesinė vieša santrauka).

### Skelbimo laikas {#recap-schedule}

1. Santraukos ekrane spustelėkite „**Laikas**“.
2. Lange pasirinkite „**Skelbimo valandą**“ (vietinis laikas, nuo `00:00` iki `23:00`).

<SettingsModal name="recapSchedule" />

| Versija | Skelbimo momentas |
|---|---|
| Nemokama | Per 12 val. intervalą nuo pasirinktos valandos |
| [Premium](/lt/premium) | Apie pasirinktą valandą, 1 val. tikslumu |

Pasirinkta valanda priklauso nuo **serverio laiko juostos**, primenamos po eilute „**Laikas**“. Ji nustatoma vieną kartą visam serveriui, skirtuke „**Bendra**“:

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Bendra**“.
3. Spustelėkite „**Keisti**“ šalia „**Laiko juosta**“.
4. „**Juosta (UTC)**“ pasirinkite savo poslinkį arba įveskite „**Pasirinktinę laiko juostą**“, pavyzdžiui, `Europe/Vilnius`, kuri turi pirmenybę ir automatiškai tvarko vasaros laiką.

<SettingsModal name="timezone" />

## 📢 Viešas modlog {#modlog}

Viešas modlog skelbia **kiekvieną moderavimo veiksmą** jūsų nariams matomame kanale, rodydamas tik tą informaciją, kurią pasirinkote rodyti.

1. Paleiskite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Spustelėkite „**Konfigūruoti**“ šalia „**Skaidrumas**“.
4. Spustelėkite „**Konfigūruoti**“ šalia „**Viešas modlog**“.
5. Pasirinkite kanalą arba spustelėkite „**Sukurti man vieną**“ (RaidProtect sukuria kanalą `public-modlog`, @everyone tik skaitymui).
6. Skiltyje „**Rodoma informacija**“ pasirinkite: „**Priežastis**“, „**Moderatorius**“, „**Trukmė**“, „**Nubaustas narys**“ (numatyta: Priežastis ir Trukmė).
7. Skiltyje „**Skelbiamos sankcijos**“ pasirinkite: „**Rankinės (komanda)**“ ir (arba) „**Automatinės (RaidProtect)**“ (numatyta: abi).
8. Spustelėkite „**Įjungti**“ ekrano pavadinimo dešinėje.

<Settings start="modlog" />

Kai veiksmas automatinis ir moderatoriaus rodymas įjungtas, modlog vietoj moderatoriaus vardo nurodo „RaidProtect“.

Modlog žinutės niekam nepraneša: nei nubaustas narys, nei moderatorius negauna paminėjimo.

## 📜 Komanda `/transparency` {#command}

Naudokite komandą: ```/transparency```

Ji leidžia bet kuriam nariui peržiūrėti **naujausią skaidrumo ataskaitą** už pasibaigusį laikotarpį (laikinas atsakymas, matomas tik nariui).

- Komandą reikia įjungti Skaidrumo ekrano jungikliu „**Komanda /transparency**“.
- Jei turite kelias santraukas, mygtukas „**Maitinti /transparency**“ ties santrauka paskiria ją komandos naudojamu šaltiniu. Ši santrauka sąraše pažymėta ⭐.

## Dažniausiai užduodami klausimai {#faq}

### Kiek santraukų galiu suplanuoti?

Vieną nemokamoje versijoje, iki penkių su [Premium](/lt/premium).

### Kuriuo laiku skelbiama santrauka?

Jūsų pasirinktu laiku, `/settings` skirtuke „**Bendra**“ nustatytoje serverio laiko juostoje. Nemokamoje versijoje skelbiama per 12 valandų intervalą nuo to laiko; su Premium, 1 valandos tikslumu.

### Ar mano nariai mato, kas juos nubaudė?

Tik jei viešo modlog rodomoje informacijoje pažymite „**Moderatorius**“. Automatinio veiksmo atveju modlog tada nurodo RaidProtect.
