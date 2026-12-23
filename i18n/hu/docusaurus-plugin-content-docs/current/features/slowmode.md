---
title: Megelőző lassított mód
description: "A RaidProtect megelőző lassított módja automatikusan igazítja a Discord-szervered csatornáinak lassított módját, hogy az üzenetforgalom áttekinthető maradjon."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

A RaidProtect **megelőző lassított módja**, amely a [Prémium](/hu/premium) szervereknek van fenntartva, automatikusan igazítja a csatornáid [lassított módját](./moderation.mdx#slowmode), hogy percenként egy meghatározott **üzenetforgalmat** tartson. Ha egy csatorna elszabadul (bejelentés, élő közvetítés, új tagok beáramlása, egy [raid](/hu/learn/discord-raid) kezdete), megemeljük a lassított módot, ha pedig lecsillapodik, visszavesszük. A moderátoraidnak nem kell figyelniük a csevegést, hogy kézzel szabályozzák.

<PremiumCard only />

## ❓ Hogyan működik? {#working}

- **Egy üzenetforgalom**: minden szabályozott csatornához kiválasztod, percenként hány üzenetet kaphat (alapértelmezés szerint 30). Ezen felül a lassított mód magától emelkedik.
- **Határok**: a lassított mód mindig a csatornához megadott **minimális lassított mód** és **maximális lassított mód** között marad.
- **Folyamatos igazítás**: a lassított módot a tényleges forgalomhoz igazítjuk, és azonnal emelkedik, ha egy csatorna elszabadul.
- **Fokozatos visszaengedés**: amikor a csatorna lecsillapodik, a lassított mód lassan visszatér a minimumra.
- **Auditnapló**: minden módosításnál az „Automatikus lassított mód” indoklás szerepel.

## 🛠️ A megelőző lassított mód beállítása {#config}

### Szabályozott csatorna hozzáadása {#add}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Megelőző lassított mód**” mellett.
4. Kattints a „**Hozzáadás**” gombra egy szabad hely mellett.
5. Válaszd ki a csatornát (szöveges, hírcsatorna, hang- vagy színpadi csatorna: egy hangcsatorna lassított módja a beépített szöveges csatornáját szabályozza).

<Settings start="slowmode" />

**Korlátok:** szerverenként 6 szabályozott csatorna.

:::warning Szükséges jogosultságok
A RaidProtectnek rendelkeznie kell a `Csatornák kezelése` jogosultsággal minden szabályozott csatornában.
:::

### Egy csatorna beállítása {#channel}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Megelőző lassított mód**” mellett.
4. Kattints a „**Szerkesztés**” gombra a csatorna mellett.
5. Válaszd ki az „**Üzenetforgalom**”, a „**Minimális lassított mód**” és a „**Maximális lassított mód**” értékét.

<Settings start="slowmodeChannel" />

| Beállítás | Választható értékek | Alapértelmezett |
|---|---|---|
| **Üzenetforgalom** | 5-től 120 üzenetig percenként | 30 üzenet / perc |
| **Minimális lassított mód** | 0-tól 10 másodpercig | 0 másodperc (nincs minimum) |
| **Maximális lassított mód** | 5 másodperctől 10 percig | 2 perc |

Ha olyan értéket szeretnél, amely nincs a listában, kattints a „**Testreszabás**” gombra, és add meg a saját értékeidet (például `40` üzenet percenként, minimum `0s`, maximum `2m 30s`). A lassított mód nem haladhatja meg a 6 órát, ami a Discord korlátja.

<SettingsModal name="slowmodeCustom" />

A csatorna képernyőjén ezeket is megteheted:
- a szabályozást a jobb felső sarokban lévő kapcsolóval leállíthatod vagy újraindíthatod. A szabályozás leállítása visszaállítja a csatorna lassított módját 0-ra;
- az „**Alkalmazás az összes szabályozott csatornára**” gombra kattintva ezeket a beállításokat átmásolhatod az összes szabályozott csatornádra;
- a „**Törlés**” gombra kattintva felszabadíthatod a helyet.

## 🕒 Megelőző lassított mód és a /slowmode parancs {#manual}

Ha egy moderátor a [`/slowmode` parancsot](./moderation.mdx#slowmode) használja egy szabályozott csatornán, az általa kézzel megadott érték érvényesül, és ennél a csatornánál az **automatikus szabályozás kikapcsol**. Egy üzenet jelzi ezt. A szabályozás újraindításához kapcsold vissza a csatorna képernyőjén a `/settings` parancsban.

## Gyakori kérdések {#faq}

### Mi a különbség a megelőző lassított mód és az anti-spam között?

Az [anti-spam](./anti-spam.mdx) szankcionálja a spamelő tagokat. A megelőző lassított mód senkit sem szankcionál: lelassítja az egész csatornát, ha az összesített forgalom túl magas lesz, hogy a beszélgetés áttekinthető maradjon.

### Hány csatornát lehet szabályozni?

Szerverenként legfeljebb 6 csatornát, mindegyiket saját üzenetforgalommal és határokkal.

### Ingyenes a megelőző lassított mód?

Nem, a Prémium szervereknek van fenntartva.

### Mi történik, ha kézzel állítom be a lassított módot?

A /slowmode parancs az általad megadott értéket alkalmazza, és kikapcsolja a csatorna automatikus szabályozását. A /settings parancsban, a Védelem lapon, a Megelőző lassított mód menüpontban újra bekapcsolhatod.
