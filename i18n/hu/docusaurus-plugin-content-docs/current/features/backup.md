---
title: Mentések
description: "Készíts mentést a Discord-szerveredről a RaidProtecttel (csatornák, szerepkörök, jogosultságok, beállítások, emojik), állítsd vissza egy raid után, és vond vissza egy tag módosításait néhány kattintással."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Raid, meghackelt staff-fiók vagy elrontott művelet? A `/backup` segítségével úgy állítod vissza a szervert, ahogy volt, anélkül hogy mindent kézzel újra kellene csinálnod.

| A helyzeted | Mit tegyél |
| --- | --- |
| Egy tag mindent szétvert, vagy egy csatornát véletlenül töröltek | [Visszavonás](#undo): csak a kiválasztott módosítások vonódnak vissza. |
| Az egész szerver érintett | [Mentés visszaállítása](#restore): a szerver egy adott nap állapotára áll vissza. |
| Nagy változtatásra készülsz | [Készíts mentést](#create), mielőtt belekezdesz. |

## ❓ Hogyan működik? {#working}

A RaidProtect két dolgot őriz meg neked:

- **A szerver 2 nappal ezelőtti állapotát**: ez az [automatikus mentés](#automatic). Az első `/backup` parancsoddal indul.
- **Minden azóta történt módosítást**, a végrehajtójával és a dátumával: ennek köszönhetően tudsz [visszavonni](#undo). Semmit nem kell bekapcsolnod.

Ehhez hozzáadhatod a saját mentéseidet. A RaidProtect soha nem állít vissza semmit magától: egy **előnézet** megmutatja, mi fog változni, és amíg nem erősíted meg, semmi sem mozdul.

Minden a `/backup` parancsban zajlik, vagy a `/settings` > Eszközök > Mentések menüpontban. Kattints a gombokra a kipróbáláshoz:

<Settings start="backup" />

## 💾 Mentés létrehozása {#create}

1. A `/backup` parancsban kattints a „**Létrehozás**” gombra.
2. Adj neki nevet, majd küldd el.

A mentés addig megmarad, amíg nem törlöd. **1 mentésed** lehet, <PremiumTag /> esetén **5**.

| Mentésben van | Nincs mentve |
| --- | --- |
| Kategóriák, csatornák és jogosultságaik | Az üzenetek |
| Szerepkörök, jogosultságaik és sorrendjük | A tagok és szerepköreik |
| Szerverbeállítások | |
| Emojik, matricák és hangok | |

### Egy mentés részletei {#card}

Kattints a „**Megnyitás**” gombra, hogy lásd, mit tartalmaz egy mentés, és mi változott azóta a szerveren. A „**…**” menüben átnevezheted vagy törölheted.

## 🕒 Az automatikus mentés {#automatic}

Szerverenként egy van belőle. Minden nap előrelép, így mindig van kéznél friss állapot, még ha soha nem is hoztál létre mentést.

**Nyisd meg a `/backup` parancsot egyszer már most**: ez indítja el.

| | Prémium nélkül | <PremiumTag /> |
| --- | --- | --- |
| Ennyire mehetsz vissza | 2 nap | 30 nap |

- Nem számít bele a mentéseid korlátjába.
- Ha a RaidProtectet egy raid közben kirúgják, újra meghívva visszakapod. Ez csak akkor működik, ha a `/backup` parancsot korábban már megnyitották egyszer.
- Ha csak egy raid után nyitod meg először, akkor is az utolsó 2 nap (Prémiummal 30 nap) módosításai előtti szervert mutatja.

<details>
<summary>Miért írja a menü azt, hogy „Előkészítés alatt”?</summary>

A RaidProtect éppen beolvassa a szerveredet, közvetlenül a `/backup` első megnyitása után. Várj néhány pillanatot, majd nyisd meg újra a menüt.

</details>

## ⏪ Visszavonás {#undo}

A visszavonás **csak az általad kiválasztott módosításokat** vonja vissza. A szerver többi része nem mozdul.

1. A `/backup` parancsban nyisd meg az „**Automatikus biztonsági mentés**” elemet.
2. Szükség esetén szűrj tag, időszak vagy típus szerint, majd kattints a „**Módosítások megtekintése**” gombra.
3. Jelöld be a visszavonandó módosításokat. Szűrő használatakor már be vannak jelölve.
4. Kattints az „**Előnézet megtekintése**” gombra, hogy lásd, mi fog változni.
5. Kattints a „**Visszavonás**” gombra.

<Settings start="backupAuto" />

### Meghackelt fiók után {#undo-member}

1. **Vedd el a tag jogosultságait, vagy tiltsd ki.** Különben újra kezdheti, amíg a RaidProtect javít.
2. A „**Szűrés tag szerint**” menüben válaszd ki a fiókját.
3. A „**Szűrés időszak szerint**” menüben add meg, mikor kezdődött az egész.

Minden, amit azóta módosított, már be van jelölve: már csak az előnézetet kell átnézned.

### A szűrők {#undo-filters}

A három szűrő kombinálható. Pontos időszakhoz kattints a „**Dátumok megadása…**” lehetőségre, és írd be egyszerűen: `2026-12-14 18:00`.

Egy visszavonás **legfeljebb 500 módosítást** von vissza. Ennél többhöz indíts egy másodikat, vagy [állíts vissza egy mentést](#restore).

### Mi vonható vissza {#undo-kinds}

| Visszavonható | Nem vonható vissza |
| --- | --- |
| Létrehozott, törölt vagy módosított csatornák, kategóriák és szerepkörök | Törölt üzenetek |
| Szerverbeállítások | Kirúgott vagy kitiltott tagok |
| Emojik, matricák, hangok, webhookok és események | Eltávolított botok és integrációk |
| Egy tagnak adott vagy elvett szerepkörök, becenevek | Törölt meghívók, szálak és AutoMod-szabályok |
| Hozzáadott botok, meghívók, szálak és AutoMod-szabályok | |

:::warning
Az újra létrehozott csatorna **az üzenetei nélkül** tér vissza. Az újra létrehozott webhook címe megváltozik: cseréld le a régit mindenhol, ahol használtad.
:::

<details>
<summary>Egy bejelölt módosítás nincs az előnézetben?</summary>

Az előnézet megmondja, hány módosítás marad ki, és miért:

- a szerver már úgy van, ahogy előtte volt;
- a módosított csatorna vagy szerepkör már nem létezik: told be a törlését is, hogy visszakapd;
- a szerepkör a RaidProtect szerepköre fölött van: told följebb a RaidProtect szerepkörét, majd kattints a „**Frissítés**” gombra;
- hiányoznak az információk a visszavonáshoz.

</details>

<details>
<summary>Üres a módosítások listája?</summary>

A RaidProtect a módosításokat a Discord auditnaplójából olvassa: szüksége van az „**Auditnapló megtekintése**” jogosultságra. A [naplókat](./logs.md) nem kell bekapcsolnod.

</details>

## ♻️ Mentés visszaállítása {#restore}

1. A `/backup` parancsban kattints a „**Megnyitás**” gombra egy mentés mellett, majd a „**Visszaállítás**” gombra.
2. Válassz egy [módot](#modes).
3. Olvasd el az előnézetet, majd erősítsd meg.

<Settings start="backupRestore" />

### Melyik módot válaszd? {#modes}

| Mód | Újra létrehozza, ami hiányzik | Helyreállítja, ami megváltozott | Törli, ami új |
| --- | :---: | :---: | :---: |
| **A hiányzó újralétrehozása** | ✅ | ❌ | ❌ |
| **Újralétrehozás és helyreállítás** | ✅ | ✅ | ❌ |
| **A szerver lecserélése** | ✅ | ✅ | ✅ |

Ha bizonytalan vagy, maradj az „**Újralétrehozás és helyreállítás**” módnál: semmi sem törlődik.

:::danger
A „**A szerver lecserélése**” nem vonható vissza. A törölt csatorna elveszíti az üzeneteit, a törölt szerepkör pedig lekerül a tagjairól. Ezért a RaidProtect azt kéri, hogy kezdés előtt írd be újra a szerver nevét.
:::

### Csak egy rész visszaállítása {#partial}

Az előnézetben az „**Elemek**” menüvel csak bizonyos szerepköröket, csatornákat vagy kategóriákat választhatsz ki. A szerver emojijai, matricái, hangjai és képei csak teljes visszaállítással térnek vissza.

<details>
<summary>Az előnézet szerint egy elem nem állítható vissza?</summary>

| Mi akadályozza | Mit tegyél |
| --- | --- |
| A szerepkör a RaidProtect szerepköre fölött van | Told följebb a RaidProtect szerepkörét, majd kattints a „**Frissítés**” gombra. |
| A szerepkör a tiéd fölött van | Kérd meg a tulajdonost vagy egy feljebb álló tagot. |
| A RaidProtectnek nincs meg a visszaadandó jogosultsága | Add meg a jogosultságot a RaidProtect szerepkörének. |
| Egy csatorna az „**Engedélyek kezelése**” jogosultságot állítja | Add meg a RaidProtectnek az „**Adminisztrátor**” jogosultságot: a Discord ezt megköveteli. |
| Egy bot vagy a boostok szerepköre | Semmit: csak a Discord tudja újra létrehozni. |

A RaidProtect soha nem törli a saját szerepköreit, sem egy közösségi szerver szabályok és frissítések csatornáját.

</details>

<details>
<summary>Az előnézet veszélyes jogosultságokról beszél?</summary>

Egy szerepkör érzékeny jogosultságokat kap, néha még **a szerver összes tagja** (@everyone) is. Csak akkor folytasd, ha tudod, honnan származnak.

</details>

<details>
<summary>Egy emoji vagy kép nem tért vissza?</summary>

A RaidProtect nem másolja le a képeket. Addig térnek vissza, amíg a Discord megőrzi az eredeti fájlt. Ellenkező esetben az eredmény ezt jelzi.

</details>

## ⏳ A művelet közben {#progress}

A RaidProtect egyesével hajtja végre a módosításokat. Bezárhatod az üzenetet: minden folytatódik, az összegzés pedig a [RaidProtect naplóiba](./moderation.mdx#logs) érkezik. Megszakíthatod a műveletet is, de ami már megtörtént, az úgy marad.

<details>
<summary>Miért nem indul el azonnal?</summary>

Szerverenként egyszerre csak egy művelet fut, és az összes szerver egy közös várakozási sort használ. Az a szerver is vár egy keveset, amely egy óra alatt már sok módosítást végzett: a képernyő megadja az indulás időpontját, és minden magától elindul. A [Prémium](/hu/premium) szerverek előresorolnak, és gyorsabban haladnak.

</details>

<details>
<summary>Vannak sikertelen elemek az eredményben?</summary>

Az eredmény minden hiba okát megadja. Javítsd ki, ami akadályoz, majd indítsd újra az előnézetet: csak azt mutatja, ami még hátravan.

</details>

### A RaidProtect beállításaid követik {#rewire}

Törölt, majd újra létrehozott naplócsatorna vagy jail szerepkör? A RaidProtect az újat használja, beállítanod semmit nem kell. Egyetlen kivétel: ha a [captcha](./captcha.md) csatornája eltűnt, kapcsold be újra a captchát a `/settings` parancsban.

## 🔐 Ki állíthat vissza? {#access}

Alapértelmezés szerint **csak a szerver tulajdonosa** állíthat vissza, vonhat vissza vagy törölhet mentést. A `/backup` > „**Ki állíthat vissza**” menüben engedélyezheti ezt az összes adminisztrátornak.

Az adminisztrátorok mindig készíthetnek mentést, és láthatják a módosítások listáját.

:::warning
Egy meghackelt adminisztrátori fiók lecserélhetné az egész szervert. Csak akkor nyisd meg a visszaállítást, ha minden adminisztrátorban megbízol.
:::

## 📜 Előzmények {#history}

A `/backup` „**Előzmények**” gombja az utolsó 10 visszaállítást és visszavonást mutatja: ki, mikor, és az eredmény. A [szerver naplói](./logs.md) minden létrehozott vagy törölt mentést is rögzítenek.
