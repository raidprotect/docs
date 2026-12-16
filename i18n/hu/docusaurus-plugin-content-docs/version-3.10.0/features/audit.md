---
title: Biztonsági audit
description: "A RaidProtect /audit parancsa elemzi a Discord-szervered biztonságát, megtalálja a beállítási hibákat, és egy kattintással javítást kínál rájuk."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Az `/audit` parancs elemzi a Discord-szervered beállításait, és azonosítja a biztonsági réseket: túl megengedő jogosultságokat, elégtelen ellenőrzési szintet, [védtelen adminisztrátori szerepköröket](/hu/learn/least-privilege) és így tovább. Ezután felkínálja, hogy a legtöbb problémát egy kattintással kijavítsa.

Használd a parancsot: ```/audit```

:::info
A parancs az `Adminisztrátor` jogosultsággal rendelkező tagoknak van fenntartva. A jelentést csak te látod (ideiglenes válasz).
:::

## ❓ Az audit működése {#working}

A RaidProtect a szervered számára **100-ból számított összpontszámot** ad, egy osztályzattal (**S**-től **E**-ig) és egy értékeléssel: **Kiváló** (90 vagy több), **Jó** (70 vagy több), **Javítandó** (40 vagy több) vagy **Kritikus** (40 alatt).

A jelentés három kategóriára oszlik, mindegyiknek saját pontszáma van:

- **Szerverbeállítások**
- **Szerepkörök**
- **Csatornák**

Kattints egy kategória „**Részletek**” gombjára, hogy lásd az egyes ellenőrzések eredményét, majd a „**Vissza**” gombra, hogy visszatérj a jelentéshez. A „**Frissítés**” gomb újraindítja az elemzést a módosításaid után.

### Elvégzett ellenőrzések {#checks}

| Kategória | Ellenőrzés |
|---|---|
| Szerverbeállítások | **Ellenőrzési szint** |
| Szerverbeállítások | **Szókimondó tartalom szűrője** |
| Szerverbeállítások | **Kétlépcsős hitelesítés (2FA) a moderációhoz** |
| Szerverbeállítások | **Alapértelmezett értesítések** |
| Szerverbeállítások | **Raidriasztások** |
| Szerverbeállítások | **DM Lock (nyilvános szerver)** * |
| Szerverbeállítások | **Botok száma** * |
| Szerepkörök | **Az @everyone jogosultságai** |
| Szerepkörök | **Magától megszerezhető szerepkörök** |
| Szerepkörök | **Meghívók által adott szerepkörök** |
| Szerepkörök | **Adminisztrátori szerepkörök** |
| Szerepkörök | **Adminisztrátor botok** * |
| Csatornák | **Csatornajogosultságok az @everyone számára** |
| Csatornák | **Felesleges csatornajogosultságok** |
| Csatornák | **A csapatszerepkörök megszólalási engedélyei** * |
| Csatornák | **Régi webhookok** * |

A `*` jellel jelölt ellenőrzések **tájékoztató jellegűek**: megjelennek a jelentésben, de nem befolyásolják a pontszámot. A **DM Lock (nyilvános szerver)** csak közösségi vagy nyilvános szervereken jelenik meg.

Néhány pontosítás ezekről az ellenőrzésekről:

- **Magától megszerezhető szerepkörök**: azok a szerepkörök érintettek, amelyeket a tag moderátor nélkül szerez meg, a forrásukkal együtt: a Discord üdvözlése, a RaidProtect [automatikus szerepköre](./onboarding.md#autorole), boost, előfizetés, integráció vagy kapcsolt szerepkör.
- **A csapatszerepkörök megszólalási engedélyei**: olyan szerepkör, amely moderációs jogosultságot hordoz, és egyes csatornákon olyan megszólalási engedélyei (írás, beszéd…) vannak, amelyeket máshol már lefed valami. Megtartjuk őket, mert a [`/lock`](./channel-lock.md) alatt vagy a [DISCON](./discon.md) 1. szintjén a csapatnak meghagyják a szót. Csak ellenőrizd, hogy minden felsorolt szerepkör valóban csapatszerepkör-e: ha nem, kibújik a lezárások alól.

Ha a RaidProtectnek hiányzik valamilyen jogosultsága a megfelelő működéshez, a pontszám mellett külön figyelmeztetés jelenik meg. Az az ellenőrzés, amelyhez hiányzó jogosultság kell (például Webhookok kezelése), nem értékeltként van jelezve.

:::info
Ha a RaidProtect nem lát néhány csatornát a szervereden, a jelentés egy „**Hiányos elemzés**” figyelmeztetést mutat: ezeket a csatornákat nem elemezzük, a pontszám csak a többire vonatkozik.
:::

## 🔧 Rések javítása egy kattintással {#fix}

Az automatikusan javítható ellenőrzéseknél „**Javítás**” gomb jelenik meg:

| Ellenőrzés | Alkalmazott javítás |
|---|---|
| Ellenőrzési szint | A szerver ellenőrzési szintjét **Közepesre** állítja („Közepes” vagy több megfelelő, az „Alacsony” figyelmeztetést ad, a „Nincs” hibát) |
| Szókimondó tartalom szűrője | Bekapcsolja a szűrőt **minden tagra** |
| Alapértelmezett értesítések | Az alapértelmezett értesítéseket **csak @megemlítésekre** állítja |
| Az @everyone jogosultságai | Eltávolítja az érzékeny jogosultságokat az @everyone szerepkörről |
| Felesleges csatornajogosultságok | Megnyitja a megtisztítandó csatornák listáját, majd „**Mind javítása**” |

Az **adminisztrátori szerepköröknél** nincs automatikus javítás: az audit azt javasolja, hogy védd őket a „**Felvétel**” vagy a „**Mind felvétele**” gombokkal, amelyek felveszik őket az [Authentication Managerbe](./authentication-manager.mdx).

:::warning
A javítások alkalmazásához a RaidProtectnek rendelkeznie kell a `Szerver kezelése` és a `Szerepkörök kezelése` jogosultsággal.
:::

### Felesleges csatornajogosultságok {#redundant}

A csatornajogosultság **felesleges**, ha semmin sem változtat: a szerver szintjén már megvan, az @everyone csatornajogosultsága már megadja, vagy egy hatástalan tiltás. Ilyenkor több helyen kell módosítani, hogy valóban hasson, ami vakfoltokat hoz létre.

A lista csatornánként részletezi az egyes jogosultságokat és azt, hogy miért feleslegesek:

- Egy csatorna „**Figyelmen kívül hagyás**” gombja kiveszi a listából, a pontszámból és a „**Mind javítása**” alól. A „**Figyelmen kívül hagyott elemek**” közül visszaállíthatod.
- Egy kategória javítása a vele szinkronizált csatornákat is javítja.
- Az **Adminisztrátor** szerepkör jogosultságai külön szerepelnek a „**Hatástalan Adminisztrátor szerepkörön**” alatt: a Discord figyelmen kívül hagyja őket, mi pedig sosem távolítjuk el őket, mert érvénybe lépnek, ha a szerepkör elveszíti az Adminisztrátor jogosultságot.

Az elemzés figyelembe veszi a folyamatban lévő lezárásokat, akár a [`/lock`](./channel-lock.md), akár a [DISCON](./discon.md) okozza őket.

## ✅ Szándékos riasztás elvetése {#ignore}

Egyes riasztások tudatos döntéseknek felelnek meg: egy megbízható adminisztrátori szerepkör, egy tudatosan az `@everyone` szerepkörnél hagyott jogosultság és így tovább. A „**Megjelölés rendben lévőként**” gombbal, amely egy kategória részleteiben érhető el, kiválaszthatsz egy elemet, majd „**Figyelmen kívül hagyhatod**”.

A figyelmen kívül hagyott riasztás eltűnik a jelentésből, és már nem nyom a latban a pontszámodnál. Bármikor megnézheted a figyelmen kívül hagyott elemek listáját („**Figyelmen kívül hagyott elemek**” gomb), és bármelyiket visszaállíthatod a „**Visszaállítás**” vagy a „**Mind visszaállítása**” gombbal.

## Gyakori kérdések {#faq}

### Miért elég a „Közepes” ellenőrzési szint?

A „Közepes” szint már kizárja az 5 percnél frissebb fiókokat, ami blokkolja az eldobható fiókok többségét. Ezért ezt a szintet alkalmazza a „**Javítás**” gomb.

### Miért nem távolítja el az audit az adminisztrátori szerepköreim csatornajogosultságait?

A Discord figyelmen kívül hagyja annak a szerepkörnek a csatornajogosultságait, amelynek Adminisztrátor jogosultsága van. Külön listázzuk őket, eltávolítás nélkül: újra érvényesek lesznek, ha a szerepkör elveszíti az Adminisztrátor jogosultságot.

### Kizárhatok egy csatornát a felesleges jogosultságok elemzéséből?

Igen: kattints a csatorna melletti „**Figyelmen kívül hagyás**” gombra a felesleges jogosultságok listájában. Többé nem számít bele a pontszámba, és a figyelmen kívül hagyott elemek közül visszaállíthatod.
