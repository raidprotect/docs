---
title: "Discord-szerver mentése: létrehozás és visszaállítás"
heading: "Mentések: állítsd vissza a szervered probléma után"
sidebar_label: Mentések
description: "Készíts mentést a Discord-szerveredről, állítsd vissza egy raid után, és vond vissza egy tag módosításait néhány kattintással."
keywords: ["backup", "szerver visszaállítása", "törölt csatorna visszaállítása", "törölt csatornák", "nuke", "tönkretett szerver", "rosszindulatú moderátor", "szervermásolat", "visszavonás"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Raid, [meghackelt staff-fiók](/learn/hacked-account) vagy elrontott művelet? A RaidProtect mentésével úgy állíthatod vissza a Discord-szervered, ahogy előtte volt, anélkül, hogy mindent kézzel újra kellene csinálnod.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Mire jó:** visszakapod a csatornáidat, a szerepköreidet és azok jogosultságait egy raid vagy egy hiba után.
- <BotIcon name="Time" />**Alapértelmezés szerint:** egy automatikus mentés 2 napra visszamenőleg visszaállítható. Az első `/backup` parancsnál indul el.
- <BotIcon name="Settings" />**Hol találod:** `/backup`, vagy <SettingsPath to={['Eszközök', 'Mentések']} />

</InBrief>

| A helyzeted | Mit tegyél |
| --- | --- |
| Egy tag [mindent elrontott](/learn/discord-nuke), vagy egy csatornát tévedésből töröltek | [Visszavonás](#undo): csak a kiválasztott módosítások vonódnak vissza. |
| Az egész szervert érte kár | [Mentés visszaállítása](#restore): a szerver egy adott nap állapotát kapja vissza. |
| Nagy változtatásra készülsz | [Készíts mentést](#create), mielőtt belekezdesz. |

## <BotIcon name="Info" />Hogyan működik? {#working}

A RaidProtect két dolgot őriz meg neked:

- **A szerver állapota** 2 nappal ezelőttről: ez az [automatikus mentés](#automatic). Az első `/backup` parancsnál indul el.
- **Minden azóta történt módosítás**, a szerzőjével és a dátumával: ez teszi lehetővé a [visszavonást](#undo). Nincs mit bekapcsolni.

Hozzáadhatod a saját mentéseidet is. A RaidProtect soha nem állít vissza semmit magától: egy **előnézet** megmutatja, mi fog változni, és semmi nem mozdul, amíg nem erősíted meg.

<Command name="/backup" />

Minden ebben a parancsban történik. Kattints a gombokra a kipróbáláshoz:

<Settings start="backup" />

## <BotIcon name="Backup" />Mentés létrehozása {#create}

1. A `/backup` parancsban kattints a „**Létrehozás**” gombra.
2. Adj neki nevet, majd küldd el.

Addig megmarad, amíg nem törlöd. **1 mentésre** van jogod, vagy **5**-re a <PremiumTag /> segítségével.

| Mentésben van | Nincs mentve |
| --- | --- |
| Kategóriák, csatornák és jogosultságaik | Az üzenetek |
| Szerepkörök, jogosultságaik és sorrendjük | A tagok és szerepköreik |
| Szerverbeállítások | |
| Emojik, matricák és hangok | |

### Egy mentés részletei {#card}

Kattints a „**Megnyitás**” gombra, hogy lásd, mit tartalmaz egy mentés, és mi változott azóta a szerveren. A „**…**” menüben átnevezheted vagy törölheted.

## <BotIcon name="Time" />Az automatikus mentés {#automatic}

Szerverenként egy van belőle. Minden nap előrelép, így mindig van kéznél friss állapot, még ha soha nem is hoztál létre mentést.

**Nyisd meg most egyszer a `/backup` parancsot**: ez indítja el.

| | Premium nélkül | <PremiumTag /> |
| --- | --- | --- |
| Ennyire mehetsz vissza | 2 nap | 30 nap |

- Nem számít bele a mentéseid korlátjába.
- Ha a RaidProtectet egy raid közben kirúgják, újra meghívva visszakapod. Ez csak akkor működik, ha a `/backup` parancsot korábban már megnyitották egyszer.
- Ha csak egy raid után nyitod meg először, akkor is az utolsó 2 nap (Premiummal 30 nap) módosításai előtti szervert mutatja.

<details>
<summary>Miért írja a menü azt, hogy „Előkészítés alatt”?</summary>

A RaidProtect éppen beolvassa a szerveredet, közvetlenül a `/backup` első megnyitása után. Várj néhány pillanatot, majd nyisd meg újra a menüt.

</details>

## <BotIcon name="Rollback" />Visszavonás {#undo}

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

Minden, amit azóta módosított, már be van jelölve: már csak az előnézetet kell ellenőrizned.

### A szűrők {#undo-filters}

A három szűrő kombinálható. Egy pontos időszakhoz kattints a „**Dátumok megadása…**” gombra, és írj például `2026-12-14 18:00` értéket.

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
Az újra létrehozott csatorna **az üzenetei nélkül** tér vissza. Az újra létrehozott [webhook](/learn/discord-webhook) címe megváltozik: cseréld le a régit mindenhol, ahol használtad.
:::

<details>
<summary>Egy bejelölt módosítás nincs az előnézetben?</summary>

Az előnézet megmondja, hány módosítás marad ki, és miért:

- a szerver már olyan, mint előtte;
- a módosított csatorna vagy szerepkör már nem létezik: jelöld be a törlését is, hogy visszakapd;
- a szerepkör a RaidProtect szerepköre fölött van: told följebb a RaidProtect szerepkörét, majd kattints a „**Frissítés**” gombra;
- hiányoznak az információk a visszavonáshoz.

</details>

<details>
<summary>Üres a módosítások listája?</summary>

A RaidProtect a módosításokat a Discord műveleti naplójából olvassa: ehhez kell neki az „**Auditnapló megtekintése**” jogosultság. A [naplókat](./logs.md) nem kell bekapcsolnod.

</details>

## <BotIcon name="Refresh" />Mentés visszaállítása {#restore}

1. A `/backup` parancsban kattints a „**Megnyitás**” gombra egy mentés mellett, majd a „**Visszaállítás**” gombra.
2. Válassz egy [módot](#modes).
3. Olvasd el az előnézetet, majd erősítsd meg.

<Settings start="backupRestore" />

### Melyik módot válaszd? {#modes}

| Mód | Újra létrehozza, ami hiányzik | Helyreállítja, ami megváltozott | Törli, ami új |
| --- | :---: | :---: | :---: |
| **A hiányzó újralétrehozása** | Igen | Nem | Nem |
| **Újralétrehozás és helyreállítás** | Igen | Igen | Nem |
| **Szerver lecserélése** | Igen | Igen | Igen |

Ha bizonytalan vagy, hagyd az „**Újralétrehozás és helyreállítás**” módot: semmi nem törlődik.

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
| Egy csatorna a „**Jogosultságok kezelése**” beállítást használja | Add meg az „**Adminisztrátor**” jogosultságot a RaidProtectnek: a Discord ezt megköveteli. |
| Egy bot vagy a boostok szerepköre | Semmi: csak a Discord tudja újra létrehozni. |

A RaidProtect soha nem törli a saját szerepköreit, sem egy közösségi szerver szabályok és frissítések csatornáját.

</details>

<details>
<summary>Az előnézet veszélyes jogosultságokról beszél?</summary>

Egy szerepkör érzékeny jogosultságokat kap, néha még **a szerver összes tagja** (`@everyone`) is. Csak akkor folytasd, ha tudod, honnan származnak.

</details>

<details>
<summary>Egy emoji vagy kép nem tért vissza?</summary>

A RaidProtect nem másolja le a képeket. Addig térnek vissza, amíg a Discord megőrzi az eredeti fájlt. Ellenkező esetben az eredmény ezt jelzi.

</details>

## <BotIcon name="Activity" />A művelet közben {#progress}

A RaidProtect egyenként végzi el a módosításokat. Bezárhatod az üzenetet: minden folytatódik, az összegzés pedig a [RaidProtect naplóiba](./moderation.mdx#logs) érkezik. Meg is szakíthatod, de ami már megtörtént, az úgy marad.

<details>
<summary>Miért nem indul el azonnal?</summary>

Szerverenként egyszerre egy művelet fut, és az összes szerver között közös a várólista. Az a szerver, amely egy óra alatt már sok módosítást végzett, szintén kicsit vár: a képernyő megadja az indulás idejét, és minden magától elindul. A [Premium](/premium) szerverek előre kerülnek, és gyorsabbak.

</details>

<details>
<summary>Vannak sikertelen elemek az eredményben?</summary>

Az eredmény minden hibánál megadja az okát. Javítsd, ami akadályoz, majd indítsd újra az előnézetet: csak azt mutatja, ami még hátravan.

</details>

### A RaidProtect beállításaid követik {#rewire}

Töröltél, majd újra létrehoztál egy naplócsatornát vagy egy jail szerepkört? A RaidProtect az új változatot használja, nincs mit beállítanod. Egyetlen kivétel: ha a [captcha](./captcha.md) csatornája eltűnt, kapcsold be újra a captchát a `/settings` parancsban.

## <BotIcon name="Key" />Ki állíthat vissza? {#access}

Alapértelmezés szerint **csak a szerver tulajdonosa** állíthat vissza, vonhat vissza vagy törölhet mentést. A `/backup` > „**Ki állíthat vissza**” menüben engedélyezheti ezt az összes adminisztrátornak.

Az adminisztrátorok mindig készíthetnek mentést, és láthatják a módosítások listáját.

:::warning
Egy meghackelt adminisztrátori fiók lecserélhetné az egész szervert. Csak akkor nyisd meg a visszaállítást, ha minden adminisztrátorban megbízol.
:::

## <BotIcon name="AuditLogs" />Előzmények {#history}

A `/backup` „**Előzmények**” gombja az utolsó 10 visszaállítást és visszavonást mutatja: ki, mikor, és az eredmény. A [szervernaplók](./logs.md) minden létrehozott vagy törölt mentést is rögzítenek.

## Gyakori kérdések {#faq}

### Hogyan állíthatok vissza egy törölt Discord-csatornát?

Add ki a `/backup` parancsot, és nyisd meg az „**Automatikus biztonsági mentés**” elemet. Kattints a „**Módosítások megtekintése**” gombra, jelöld be a csatorna törlését, ellenőrizd az előnézetet, majd kattints a „**Visszavonás**” gombra. A csatorna a jogosultságaival együtt újra létrejön, de az üzenetei nélkül. 2 napra mehetsz vissza, a [Premiummal](/premium) 30-ra. Alapértelmezés szerint [csak a szerver tulajdonosa](#access) teheti meg.

### Vissza lehet állítani egy törölt Discord-csatorna üzeneteit?

Nem. Egy mentés a szerver csatornáit, szerepköreit, jogosultságait és beállításait tartalmazza, soha nem az üzeneteket. Az újra létrehozott csatorna üresen tér vissza.

### Hogyan készíthetek mentést a Discord-szerveremről?

Add ki a `/backup` parancsot, kattints a „**Létrehozás**” gombra, adj nevet a mentésnek, majd küldd el. Addig megmarad, amíg nem törlöd. Ezen felül a RaidProtect minden nap frissít egy automatikus mentést, amint egyszer megnyitottad a `/backup` parancsot.

### Mit tegyek, ha egy staff-fiókot meghackeltek?

Először vedd el a tag jogosultságait, vagy tiltsd ki. A `/backup` parancsban ezután nyisd meg az „**Automatikus biztonsági mentés**” elemet, és szűrd a módosításokat erre a tagra: [visszavonhatod mindazt, amit módosított](#undo-member), a szerver többi részéhez nem nyúlva.

### Ingyenes a szerver mentése?

Igen. 1 általad létrehozott mentésre jogosult vagy, az automatikus mentés mellett, amely 2 napra mehet vissza. A [Premiummal](/premium) 5 mentésre és 30 napra emelkedsz, és a műveleteid előre kerülnek a várólistán.
