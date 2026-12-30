---
title: "Automatikus lassított mód Discordon: csatorna lassítása"
heading: "Megelőző lassított mód: lassítsd az elszabaduló csatornát"
sidebar_label: Megelőző lassított mód
description: "A megelőző lassított mód magától állítja a Discord-csatornáid lassított módját: ha az üzenetek túl gyorsan jönnek, megemeli, ha lecsendesedik, visszaveszi."
keywords: ["lassú mód", "slowmode", "chat lassítása", "túl sok üzenet", "túl gyors csatorna"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Egy bejelentés, egy élő adás, új tagok áradata vagy egy [raid](/learn/discord-raid) kezdete, és a csatornán túl gyorsan peregnek az üzenetek ahhoz, hogy el lehessen olvasni őket. A RaidProtect **megelőző lassított módja** ilyenkor automatikusan állítja a Discord-csatornáid [lassított módját](./moderation.mdx#slowmode): megemeli, ha egy csatorna elszabadul, és visszaveszi, ha lecsillapodik. A moderátoraidnak nem kell kézzel állítgatniuk.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Mire jó:** olvashatóvá tartja a csatornát, amikor sok üzenet érkezik, anélkül, hogy bárkit szankcionálna.
- <BotIcon name="Filter" />**Alapértelmezés:** percenként 30 üzenet, 0 másodperc és 2 perc közötti lassított móddal.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Védelem', 'Megelőző lassított mód']} />

</InBrief>

## <BotIcon name="Time" />Hogyan működik a megelőző lassított mód? {#working}

Egy fix lassított mód mindenkit zavar, amikor a csatorna csendes, és kevés lehet, amikor elszabadul. A RaidProtect ezért a ténylegesen elküldött üzenetek számához igazítja.

1. **Te megadsz egy forgalmat.** Minden szabályozott csatornánál kiválasztod, hány üzenetet kaphat percenként (alapértelmezés szerint 30).
2. **A lassított mód emelkedik.** Amint a csatorna túllépi ezt a forgalmat, azonnal megnöveljük az ugyanazon tag két üzenete közötti késleltetést.
3. **Visszaáll.** Amikor a csatorna lecsendesedik, a lassított mód fokozatosan visszatér a minimumra.

A lassított mód mindig a csatornához megadott **minimális lassított mód** és **maximális lassított mód** között marad. A Discord naplójában minden módosítás indoklása „Automatikus lassított mód”.

## <BotIcon name="Settings" />A megelőző lassított mód beállítása {#config}

### Szabályozott csatorna hozzáadása {#add}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Megelőző lassított mód**” mellett.
4. Kattints a „**Hozzáadás**” gombra egy szabad hely mellett.
5. Válaszd ki a csatornát: szöveges, hírcsatorna, hang- vagy színpadi csatorna.

<Settings start="slowmode" />

Szervereként **6 csatornát** szabályozhatsz. Hangcsatornánál a lassított mód a beépített szöveges csatornájára vonatkozik.

:::warning Jogosultság szükséges
A RaidProtectnek rendelkeznie kell a `Csatornák kezelése` jogosultsággal minden szabályozott csatornában.
:::

### Egy csatorna beállítása {#channel}

<SettingsPath to={['Védelem', 'Megelőző lassított mód']} />

Kattints a „**Módosítás**” gombra a csatorna mellett, majd válaszd ki az „**Üzenetforgalom**”, a „**Minimális lassított mód**” és a „**Maximális lassított mód**” értékét.

<Settings start="slowmodeChannel" />

| Beállítás | Választható értékek | Alapértelmezett |
|---|---|---|
| **Üzenetforgalom** | percenként 5-től 120 üzenetig | 30 üzenet / perc |
| **Minimális lassított mód** | 0-tól 10 másodpercig | 0 másodperc (nincs minimum) |
| **Maximális lassított mód** | 5 másodperctől 10 percig | 2 perc |

Ha olyan értéket szeretnél, amely nincs a listában, kattints a „**Testreszabás**” gombra, és add meg a saját értékeidet (például `40` üzenet percenként, minimum `0s`, maximum `2m 30s`). A lassított mód nem haladhatja meg a 6 órát, ami a Discord korlátja.

<SettingsModal name="slowmodeCustom" />

A csatorna képernyőjén ezeket is megteheted:

- **a szabályozás szüneteltetése vagy újraindítása** a jobb felső sarokban lévő kapcsolóval. Kikapcsolva a csatorna lassított módja 0-ra áll vissza;
- **ezeknek a beállításoknak a másolása** az összes szabályozott csatornára az „**Alkalmazás az összes szabályozott csatornára**” gombbal;
- **a hely felszabadítása** a „**Törlés**” gombbal.

## <BotIcon name="ChannelText" />A lassított mód kézi beállítása a /slowmode paranccsal {#manual}

Ha egy moderátor a [`/slowmode` parancsot](./moderation.mdx#slowmode) használja egy szabályozott csatornán, az ő értéke lép érvénybe, és a csatornán **kikapcsol az automatikus szabályozás**. Egy üzenet jelzi ezt. Az újraindításhoz kapcsold vissza a csatorna képernyőjén a `/settings` alatt.

## Gyakori kérdések {#faq}

### Hogyan állíthatok be automatikus lassított módot Discordon?

[Premium](/premium) szerverrel nyisd meg a `/settings` parancsot, a „**Védelem**” lapot, majd a „**Megelőző lassított mód**” elemet, és [adj hozzá egy csatornát](#add). A RaidProtect ezután a percenkénti üzenetek száma szerint állítja a lassított módot.

### Ingyenes a megelőző lassított mód?

Nem, csak [Premium](/premium) szervereknek érhető el. A [`/slowmode` parancsra](./moderation.mdx#slowmode), amely kézzel állítja egy csatorna lassított módját, ez nem vonatkozik.

### Mennyi a lassított mód maximális ideje Discordon?

6 óra két üzenet között: ez a Discord korlátja. A megelőző lassított móddal minden csatornánál te választod meg a maximumot, alapértelmezés szerint 2 perc.

### Mi a különbség a megelőző lassított mód és az antispam között?

Az [anti-spam](./anti-spam.mdx) szankcionálja a spamelő tagokat. A megelőző lassított mód senkit sem szankcionál: lelassítja az egész csatornát, ha az összesített forgalom túl magas lesz, hogy a beszélgetés áttekinthető maradjon.

### Hány csatornát lehet szabályozni?

Szerverenként legfeljebb 6 csatornát, mindegyiknek saját üzenetforgalommal, minimummal és maximummal.

### Mi történik, ha kézzel állítom be a lassított módot?

A `/slowmode` parancs alkalmazza az értékedet, és kikapcsolja a csatorna automatikus szabályozását. A `/settings` alatt, a „**Védelem**” lapon, a „**Megelőző lassított mód**” elemnél újra bekapcsolhatod.
