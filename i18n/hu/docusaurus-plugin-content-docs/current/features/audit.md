---
title: "Discord szerver biztonsági ellenőrzése és auditja"
heading: "Biztonsági audit: találd meg a szervered gyenge pontjait"
sidebar_label: Biztonsági audit
description: "Ellenőrizd a Discord szervered biztonságát az /audit paranccsal: 100-as pontszám, a hibák listája, és egy gomb a legtöbb javításához."
keywords: ["biztonságos szerver", "biztonság ellenőrzése", "veszélyes jogosultságok", "biztonsági rések", "diagnosztika"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Egyetlen felesleges jogosultság az `@everyone` szerepkörön vagy egy [védetlen adminisztrátori szerepkör](/learn/least-privilege) is veszélybe sodorhat egy Discord szervert, és ezek a hibák könnyen elkerülik a figyelmet. A RaidProtect **biztonsági auditja** elemzi a szervered beállításait, felsorolja a hibákat, és a legtöbbet egyetlen kattintással kijavíthatod.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Mire jó:** felderíti a szervered veszélyes beállításait, és kijavítja őket.
- <BotIcon name="TrendingUp" />**Eredmény:** 100-as pontszám és egy fokozat, S-től E-ig.
- <BotIcon name="SupportsCommand" />**Parancs:** `/audit`

</InBrief>

## <BotIcon name="Search" />A biztonsági audit indítása {#working}

<Command name="/audit" />

A jelentést csak te látod (rejtett válasz). A RaidProtect a szerveredhez egy **összpontszámot ad 100-ból**, egy fokozattal (**S**-től **E**-ig) és egy értékeléssel:

| Pontszám | Értékelés |
|---|---|
| 90 vagy több | **Kiváló** |
| 70 vagy több | **Jó** |
| 40 vagy több | **Javítandó** |
| 40 alatt | **Kritikus** |

A jelentés három kategóriára oszlik, mindegyiknek külön pontszáma van: **Szerverbeállítások**, **Szerepkörök** és **Csatornák**.

- A „**Részletek**” egy kategória minden ellenőrzésének eredményét mutatja.
- A „**Vissza**” visszavisz a jelentéshez.
- A „**Frissítés**” a módosításaid után újraindítja az elemzést.

### Elvégzett ellenőrzések {#checks}

A **tájékoztató** ellenőrzések megjelennek a jelentésben, de nem befolyásolják a pontszámot.

| Kategória | Számítanak a pontszámba | Tájékoztató |
|---|---|---|
| **Szerverbeállítások** | Ellenőrzési szint, szókimondó tartalom szűrője, kétlépcsős azonosítás (2FA) a moderáláshoz, alapértelmezett értesítések, raid riasztások | DM Lock (nyilvános szerver), botok száma |
| **Szerepkörök** | Az `@everyone` jogosultságai, önállóan felvehető szerepkörök, meghívókkal kapott szerepkörök, adminisztrátori szerepkörök | Adminisztrátor botok |
| **Csatornák** | Csatornajogosultságok az `@everyone` számára, felesleges csatornajogosultságok | A csapatszerepkörök beszédengedélyei, régi [webhookok](/learn/discord-webhook) |

Néhány pontosítás ezekről az ellenőrzésekről:

- **DM Lock (nyilvános szerver)**: csak közösségi vagy nyilvános szervereken jelenik meg.
- **Önállóan felvehető szerepkörök**: olyan szerepkörök, amelyeket egy tag moderátor nélkül megkaphat. A jelentés megmutatja a forrásukat: a Discord üdvözlőképernyője, a RaidProtect [automatikus szerepköre](./onboarding.md#autorole), boost, előfizetés, integráció vagy kapcsolt szerepkör.
- **A csapatszerepkörök beszédengedélyei**: olyan szerepkör, amely moderációs jogosultsággal rendelkezik, és egyes csatornákon olyan beszédengedélyei (írás, beszéd…) vannak, amelyeket máshol már megkapott. Megtartjuk őket, mert a [`/lock`](./channel-lock.md) alatt vagy a [DISCON](./discon.md) 1. szintjén a csapat így beszélhet tovább. Ellenőrizd, hogy minden felsorolt szerepkör valóban csapatszerepkör-e: ha nem, kibújik a zárolások alól.

### Amikor az audit nem lát mindent {#incomplete}

- **Hiányzó jogosultság:** ha a RaidProtectnek hiányzik valamilyen jogosultsága a megfelelő működéshez, a pontszám mellett figyelmeztetés jelenik meg. Az az ellenőrzés, amelyhez hiányzó jogosultság kell (például a Webhookok kezelése), nem értékelt elemként jelenik meg.
- **Láthatatlan csatorna:** ha a RaidProtect néhány csatornát nem lát, a jelentésben egy „**Hiányos elemzés**” doboz jelenik meg. Ezeket a csatornákat nem elemzi, a pontszám csak a többire vonatkozik.

## <BotIcon name="Custom" />A hibák javítása egy kattintással {#fix}

Az automatikusan javítható ellenőrzéseknél „**Javítás**” gomb jelenik meg:

| Ellenőrzés | Alkalmazott javítás |
|---|---|
| Ellenőrzési szint | A szerver ellenőrzési szintjét **Közepesre** állítja („Közepes” vagy több megfelelő, az „Alacsony” figyelmeztetést ad, a „Nincs” hibát) |
| Szókimondó tartalom szűrője | Bekapcsolja a szűrőt **minden tagra** |
| Alapértelmezett értesítések | Az alapértelmezett értesítéseket **csak @megemlítésekre** állítja |
| Az `@everyone` jogosultságai | Eltávolítja az érzékeny jogosultságokat az `@everyone` szerepkörről |
| Felesleges csatornajogosultságok | Megnyitja a megtisztítandó csatornák listáját, majd „**Mind javítása**” |

Az **adminisztrátori szerepköröknél** nincs automatikus javítás: az audit azt javasolja, hogy védd őket a „**Felvétel**” vagy a „**Mind felvétele**” gombokkal, amelyek felveszik őket az [Authentication Managerbe](./authentication-manager.mdx).

:::warning
A javítások alkalmazásához a RaidProtectnek rendelkeznie kell a `Szerver kezelése` és a `Szerepkörök kezelése` jogosultsággal.
:::

### Felesleges csatornajogosultságok {#redundant}

A csatornajogosultság **felesleges**, ha semmin sem változtat: a szerver szintjén már megvan, a csatorna `@everyone` jogosultsága már megadja, vagy egy hatástalan tiltás. Amikor módosítani akarod, több helyen kell átírni, hogy valóban hasson, és könnyű egyet kihagyni.

A lista csatornánként részletezi az egyes jogosultságokat és azt, hogy miért feleslegesek:

- Egy csatorna „**Figyelmen kívül hagyás**” gombja kiveszi a listából, a pontszámból és a „**Mind javítása**” alól. A „**Figyelmen kívül hagyott elemek**” közül visszaállíthatod.
- Egy kategória javítása a vele szinkronizált csatornákat is javítja.
- Az **Adminisztrátor** szerepkör jogosultságai külön szerepelnek a „**Hatástalan Adminisztrátor szerepkörön**” alatt: a Discord figyelmen kívül hagyja őket, mi pedig sosem távolítjuk el őket, mert érvénybe lépnek, ha a szerepkör elveszíti az Adminisztrátor jogosultságot.

Az elemzés figyelembe veszi a folyamatban lévő lezárásokat, akár a [`/lock`](./channel-lock.md), akár a [DISCON](./discon.md) okozza őket.

## <BotIcon name="Success" />Tudatos riasztás elhagyása {#ignore}

Egyes riasztások tudatos döntéseknek felelnek meg: egy megbízható adminisztrátori szerepkör, egy tudatosan az `@everyone` szerepkörnél hagyott jogosultság és így tovább.

1. Nyisd meg a kategória „**Részletek**” oldalát.
2. Kattints a „**Megjelölés rendben lévőként**” gombra.
3. Válaszd ki az elemet, majd a „**Figyelmen kívül hagyás**” gombot.

A figyelmen kívül hagyott riasztás eltűnik a jelentésből, és már nem rontja a pontszámodat. A „**Figyelmen kívül hagyott elemek**” gomb bármikor megmutatja a listát: a „**Visszaállítás**” egyet visszatesz az elemzésbe, a „**Mind visszaállítása**” mindet.

## Gyakori kérdések {#faq}

### Hogyan derítsem ki, hogy a Discord szerverem biztonságos-e?

Futtasd a RaidProtect `/audit` parancsát. Ellenőrzi a szerver beállításait, a szerepköröket és a csatornákat, majd 100-as pontszámot ad: 90-től kiváló, 40 alatt kritikus. Az `Adminisztrátor` jogosultság szükséges hozzá.

### Hogyan tehetem biztonságossá a Discord szerveremet?

Kezdd [az alapvető beállításokkal](/learn/secure-discord-server), amelyeket az audit részben ellenőriz: „**Közepes**” vagy magasabb ellenőrzési szint, a szókimondó tartalom szűrője minden tagra bekapcsolva, a moderációhoz kötelező kétlépcsős azonosítás, és semmilyen érzékeny jogosultság az `@everyone` szerepkörön. Ezután védd meg az adminisztrátori szerepköreidet az [Authentication Managerrel](./authentication-manager.mdx).

### Milyen jogosultságokat vegyek el az `@everyone` szerepkörtől a Discordon?

Mindazokat, amelyek kezelésre vagy moderálásra szolgálnak, mert a szerver minden tagja élvez őket: Adminisztrátor, Szerver kezelése, Szerepkörök kezelése, Csatornák kezelése, Webhookok kezelése, Üzenetek kezelése, Szálak kezelése, Becenevek kezelése, Kifejezések kezelése, Események kezelése, Tagok kitiltása, Tagok kirúgása, Tagok időkorlátozása, Naplók megtekintése és az `@everyone` megemlítése. Ez a [legkisebb jogosultság](/learn/least-privilege) elve. Az audit ezeket az „**Az `@everyone` jogosultságai**” ellenőrzésben találja meg, a „**Javítás**” gomb pedig eltávolítja őket. A csatornánként az `@everyone` számára adott jogosultságokat is ellenőrzi.

### Miért jelenik meg az auditban a „Hiányos elemzés”?

A RaidProtect nem lát néhány csatornát a szerveredről. Ezeket nem elemzi, a pontszám csak a többire vonatkozik. Add meg a RaidProtectnek a hozzáférést ezekhez a csatornákhoz, majd kattints a „**Frissítés**” gombra.

### Miért elég a „Közepes” ellenőrzési szint?

A „Közepes” szint már kizárja az 5 percnél frissebb fiókokat, ami blokkolja az eldobható fiókok többségét. Ezért ezt a szintet alkalmazza a „**Javítás**” gomb.

### Miért nem veszi el az audit az adminisztrátori szerepköreim csatornajogosultságait?

A Discord figyelmen kívül hagyja annak a szerepkörnek a csatornajogosultságait, amelynek Adminisztrátor jogosultsága van. Külön listázzuk őket, eltávolítás nélkül: újra érvényesek lesznek, ha a szerepkör elveszíti az Adminisztrátor jogosultságot.

### Kizárhatok egy csatornát a felesleges jogosultságok elemzéséből?

Igen: kattints a csatorna melletti „**Figyelmen kívül hagyás**” gombra a felesleges jogosultságok listájában. Többé nem számít bele a pontszámba, és a figyelmen kívül hagyott elemek közül visszaállíthatod.
