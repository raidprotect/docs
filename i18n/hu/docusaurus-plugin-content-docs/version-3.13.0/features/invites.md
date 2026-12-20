---
title: Meghívók
description: "A RaidProtect /invites parancsa megmutatja a Discord-szervered meghívóit az 1000-es korláthoz képest, statisztikákkal, haladó meghívókat hoz létre, és a korlát alatt tartja a szervert."
---

A Discord szerverenként legfeljebb **1000 meghívót** fogad el: ha ez a szám megvan, senki sem hozhat létre újat, sem a tagjaid, sem a partnereid. A `/invites` parancs megmutatja, hol tart a szervered, ki hozza létre a meghívókat, és melyiket használják tényleg, valamint olyan beállításokkal hoz létre meghívókat, amilyeneket a Discord a saját felületén nem kínál.

Használd a parancsot: ```/invites```

A válasz ideiglenes: csak te látod, és senkit sem említ meg benne. A parancs alapból a **Szerver kezelése** jogosultságot kéri, és a RaidProtectnek is szüksége van rá a meghívók olvasásához.

## 📊 Meghívóstatisztikák {#stats}

A „**A szerver meghívói**” panel megmutatja a szerver meghívóinak számát az 1000-ből. Ha a szerver közeledik a korláthoz vagy elérte, egy figyelmeztetés jelzi ezt, és emlékeztet, hogy töröld a felesleges meghívókat a Szerverbeállítások > Meghívások részen.

Alatta a „**Statisztikák**” szakasz részletezi:

| Statisztika | Mit mutat |
|---|---|
| „**Lejárat**” | A lejárat nélküli meghívók arányát mérőn, a lejárattal és a lejárat nélküli meghívók számát, és hogy hány jár le 24 órán belül. |
| „**Felhasználások**” | Az már felhasznált meghívók arányát mérőn, a felhasználások összesített számát és a soha nem használt meghívók számát. |
| „**Legtöbbet használtak**” | A 3 legtöbbet használt meghívó a felhasználásaik számával és a létrehozójukkal. Az egyedi URL akkor szerepel itt, ha legalább egyszer használták. |
| „**Legaktívabb létrehozók**” | A 3 tag, aki a legtöbb embert hozta. Minden sor mindkét számot megadja: félkövéren a rangsorolás alapja, zárójelben a másik. A cím melletti gomb vagy a „**Meghívott személyek szerint**” *(alapértelmezett, a meghívóik felhasználásainak összege)*, vagy a létrehozott „**Meghívók szerint**” rangsorol. |

### 15 napos grafikon {#chart}

Egy grafikon megmutatja az elmúlt 15 napban naponta létrehozott meghívókat, az összeggel, az időszakkal és a csúcsnappal. A Discord auditnaplójából olvassuk, így a közben törölt meghívók is beleszámítanak. Az **Auditnapló megtekintése** jogosultság nélkül a RaidProtect csak a még aktív meghívókat látja, és a grafikon ezt jelzi.

:::tip
Sok a lejárat nélküli, soha nem használt meghívó? Ezek töltik meg a korlátot. Töröld őket a Szerverbeállítások > Meghívások részen, és inkább lejáró meghívókat hozz létre. Az [automatikus korlát](#auto-limit) ezt elintézi helyetted.
:::

## ➕ Meghívó létrehozása {#create}

A panel címe melletti „**Meghívó létrehozása**” gomb megnyit egy szerkesztőt. Állítsd be a meghívót a menüivel, majd kattints a „**Létrehozás**” gombra.

| Beállítás | Lehetőségek |
|---|---|
| „**Csatorna**” | A csatorna, ahová a meghívottak érkeznek: szöveges, hírcsatorna, hang-, színpad-, fórum- vagy médiacsatorna. |
| „**Lejárat**” | 30 perc, 1 óra, 6 óra, 12 óra, 1 nap, 7 nap *(alapértelmezett)* vagy Soha, illetve „**Egyéni**”: 1 perc és 7 nap közötti időtartam, például `2h30m` vagy `3d`. |
| „**Max. felhasználások száma**” | Nincs korlát *(alapértelmezett)*, 1, 5, 10, 25, 50 vagy 100 felhasználás, illetve „**Egyéni**”: egy szám 1 és 100 között. |
| „**Érkezéskor kapott szerepkörök**” | A szerepkörök, amelyeket az ezzel a meghívóval csatlakozó tag megkap. |
| „**Ideiglenes tagság**” | Bekapcsolva az ezzel a meghívóval érkező tagot kirúgjuk, amikor kilép a hangcsatornából, kivéve ha közben szerepkört kapott. |
| „**Felhasználók listája**” | Opcionális: csak ezek a felhasználók használhatják a meghívót. A „**Létrehozás**” gombra kattintva töltheted ki. |

**Felhasználók listája:** a létrehozáskor megnyíló ablakban illessz be vesszővel elválasztott [azonosítókat](../guides/id.mdx), vagy csatolj egy `.csv` vagy `.txt` fájlt soronként egy azonosítóval, akár a szerveren nem lévő felhasználókét is. Hagyd üresen, hogy bárki használhassa. A Discord a háttérben alkalmazza a listát: eltarthat egy pillanatig, mire életbe lép.

A meghívó létrehozása után a RaidProtect összefoglalja a beállításait: csatorna, lejárat, felhasználások, szerepkörök és felhasználói lista.

:::warning Elutasított szerepkörök
A meghívó sosem ad érzékeny jogosultsággal (adminisztrátori, kezelési, moderációs…) rendelkező szerepkört, még akkor sem, ha a tulajdonos hozza létre: a [biztonsági audit](./audit.md) azonnal jelezné az ilyen meghívót. A szerkesztő elutasítja a szerepkört, és megnevezi az érintett jogosultságokat.
:::

:::info
Meghívó létrehozásához szükséged van a **Meghívó létrehozása** jogosultságra a választott csatornán, és a RaidProtectnek is. A gomb szürke, ha a szerver elérte az 1000 meghívót.
:::

## 🔢 Automatikus korlát <span className="badge-premium">Prémium</span> {#auto-limit}

Ha az 1000 meghívó megvan, senki sem hozhat létre újat: sem a tag, aki a barátját a hangcsatornájába akarja hívni, sem a csapatod, sem a partnereid. Az automatikus korlát a Discord 1000-es határa alatt tartja a szervert: bárki létrehozhat meghívót, amikor szüksége van rá, anélkül hogy bárkinek takarítania kellene.

A `/invites` panelen válaszd ki a korlátot az „**Automatikus korlát**” szakasz választójában: „**Kikapcsolva**” *(alapértelmezett)*, legfeljebb 999, 990 vagy 950 meghívó.

A korlát felett minden új meghívó töröl egy régit, akár a `/invites` paranccsal, akár a Discordból, akár egy másik bottal hozták létre:

- **a legrégebbiek és a legkevésbé használtak mennek először.** Egy 300 napos, soha nem használt meghívó jóval előbb törlődik, mint egy ugyanilyen idős, de 50-szer használt;
- **sosem törlődik**: az egyedi URL, az egy napnál fiatalabb meghívó, a RaidProtect meghívója a szerveredhez, és a most létrehozott meghívó.

Minden törlés bekerül a Discord auditnaplójába. Ha van a szervernek [naplócsatornája](./logs.md), a RaidProtect ott összefoglalja minden futást: a törölt meghívókat, és hogy hány maradt a korlát felett, mert nem volt elég régi meghívó.

:::tip
A szerver már átlépi a választott korlátot? A panel jelzi: a következő létrehozáskor a RaidProtect törli a legrégebbi és legkevésbé használt meghívókat, hogy visszatérjen alá.
:::

:::warning
A **Szerver kezelése** jogosultság nélkül a RaidProtect nem tud meghívót törölni, és a panel ezt jelzi.
:::

## 🛡️ Meghívó-antispam {#antispam}

Az a tag, aki rövid idő alatt túl sok meghívót hoz létre, szankciót kap, és a hullám meghívói törlődnek. A beállítás az `/invites` parancsból vagy a `/settings` Anti-spamjából nyílik meg: lásd [Meghívó-antispam](./anti-spam.mdx#invites).

## 🧹 Meghívók prune-ja <span className="badge-experiment">Kísérlet</span> {#prune}

A prune néhány szerveren tesztelés alatt áll. A panel alatti „**Prune**” gomb egyszerre törli azokat a meghívókat, amelyek **minden** kiválasztott feltételnek megfelelnek:

| Feltétel | Mit tart meg |
|---|---|
| „**A meghívó létrehozója**” | „**Elhagyta a szervert**”, „**Nincs szerepköre**” vagy „**Egyik listázott szerepkör sincs**”: ilyenkor válaszd ki a szerepköröket. Alapból „**A létrehozó mindegy**”. |
| „**A meghívó csatornája**” | Csak az ehhez a csatornához tartozó meghívók. |
| „**Soha nem használt**” | A soha nem használt meghívók. |
| „**Lejárat nélküli**” | A soha le nem járó meghívók. |
| „**Ideiglenes**” | Az ideiglenes tagságot adó meghívók. |
| „**Kor és használat**” | Az adott napszámnál régebbi, vagy az adott számnál többször használt meghívók. |

Az „**Előnézet**” megszámolja az érintett meghívókat, és néhányat megmutat a létrehozójukkal, felhasználásaikkal és csatornájukkal. Semmi nem törlődik, amíg nem kattintasz a „**N meghívó törlése**” gombra. A törlés akkor is folytatódik, ha bezárod az üzenetet: az összefoglaló az üzenetben és a szerver naplóiban érkezik meg. Az egyedi URL sosem törlődik.

| | Ingyenes | <span className="badge-premium">Prémium</span> |
|---|---|---|
| Gyakoriság | Hetente egy prune | Naponta egy prune |
| Meghívók prune-onként | Legfeljebb 100: a legkevésbé használtak, majd a legrégebbiek | Korlát nélkül |

## Gyakori kérdések {#faq}

### Mi történik, ha a szerver eléri az 1000 meghívót?

A Discord minden új meghívót elutasít: sem a tagjaid, sem a csapatod, sem a partnereid nem hozhatnak létre újat, amíg nem töröltél néhányat. A `/invites` figyelmeztet, amikor közeledik a korlát. Töröld a felesleges meghívókat a Szerverbeállítások > Meghívások részen, vagy kapcsold be az [automatikus korlátot](#auto-limit), hogy soha többé ne érd el.

### Miért nem mutatja a grafikon a törölt meghívókat?

A RaidProtect a Discord auditnaplójából olvassa őket, ami az **Auditnapló megtekintése** jogosultságot igényli. Nélküle csak a még aktív meghívókat számoljuk.

### Le lehet foglalni egy meghívót bizonyos emberek számára?

Igen: létrehozáskor töltsd ki a felhasználók listáját az azonosítóikkal, vagy csatolj egy fájlt. Csak ezek a felhasználók csatlakozhatnak ezzel a meghívóval.

### A kitiltott tag meghívói aktívak maradnak?

Igen, amíg valaki nem törli őket: továbbra is hoznak embereket. A RaidProtect [törölheti a szankcionált tag meghívóit](./sanctions.mdx#delete-invites), kérésre, vagy Prémiummal a tetszőleges szankciók után.

### Hogyan ellenőrizhetek egy másik szerver meghívóját?

Használd az [`/inviteinfo`](./utilities.mdx#inviteinfo) parancsot: elemzi a meghívót, mielőtt rákattintanál.
