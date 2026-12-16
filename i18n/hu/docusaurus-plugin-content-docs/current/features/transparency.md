---
title: Átláthatóság
description: "A RaidProtect Átláthatósága megmutatja a tagjaidnak, hogyan moderálják a szervert: rendszeres összefoglalók, nyilvános modlog és a /transparency parancs."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Az Átláthatóság lehetővé teszi, hogy megmutasd a tagjaidnak, hogyan moderálják a szervert. Három kiegészítő elemre épül: **rendszeres moderációs összefoglalókra**, egy **nyilvános modlogra** és a **`/transparency` parancsra**.

## 🛠️ Az Átláthatóság beállítása {#config}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderálás**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Átláthatóság**” mellett.

A képernyőn elérhető a „**Rendszeres összefoglalók**”, a „**Nyilvános modlog**” és a „**A /transparency parancs**” kapcsolója.

<Settings start="transparency" />

## 📊 Rendszeres összefoglalók {#recaps}

Az összefoglaló a moderációs műveletek összesített kivonata, amelyet a választott gyakorisággal automatikusan közzétesz egy csatornában.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderálás**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Átláthatóság**” mellett.
4. Kattints a „**Beállítás**” gombra a „**Rendszeres összefoglalók**” mellett.
5. Kattints a „**Hozzáadás**” gombra egy szabad hely mellett.
6. Megnyílik az új összefoglaló képernyője: állítsd be a **gyakoriságát**, a közzétételi **csatornáját**, esetleg egy **megemlítendő** szerepkört, majd kattints a „**Bekapcsolás**” gombra a cím jobb oldalán.

Egy összefoglalóhoz később úgy térhetsz vissza, hogy a listában a „**Szerkesztés**” gombra kattintasz mellette.

<Settings start="recaps" />

Az új összefoglaló kikapcsolva jön létre, hetente, nagyjából 08:00-kor, a nyilvános modlog csatornájában kerül közzétételre. Az elérhető gyakoriságok: **Hetente** (alapértelmezett), **Kéthetente**, **Havonta**, **Negyedévente** és **Évente**. Két azonos gyakoriságú összefoglaló nem tehető közzé ugyanabban a csatornában.

Az összefoglaló képernyőjéről ezenkívül lehetőséged van:

- az összefoglaló „**Átnevezésére**” (hagyd üresen a mezőt, hogy a gyakoriság neve legyen a név);
- a közzététel „**Időpontjának**” beállítására (lásd lent);
- a „**A /transparency forrása**” gombra kattintva ezt tenni meg a [`/transparency` parancs](#command) forrásává;
- a „**Törlésére**”.

Az összefoglaló tartalma:
- a **moderációs műveletek teljes száma** az időszakban;
- a szankciótípusok szerinti bontás (kitiltások, softbanok, kirúgások, időkorlátok, némítások, jailek, figyelmeztetések és egyéb műveletek);
- a **[ScamLens](./scam-images.md) által blokkolt átverések** száma;
- az **automatikus** és a **csapat** műveleteinek megoszlása.

**Korlátok:** 1 összefoglaló az ingyenes verzióban, 5 összefoglaló a [Prémium](/hu/premium) verzióban (például egy heti összefoglaló a csapatnak és egy havi nyilvános összefoglaló).

### Közzétételi időpont {#recap-schedule}

1. Az összefoglaló képernyőjén kattints az „**Időpont**” gombra.
2. Az ablakban válaszd ki a „**Közzététel óráját**” (helyi idő, `00:00` és `23:00` között).

<SettingsModal name="recapSchedule" />

| Verzió | A közzététel időpontja |
|---|---|
| Ingyenes | A választott órától számított 12 órás sávban |
| [Prémium](/hu/premium) | A választott óra körül, 1 órás pontossággal |

A választott óra a **szerver időzónáját** követi, amelyet az „**Időpont**” sor alatt jelzünk. Ezt egyszer kell beállítani az egész szerverre, az „**Általános**” lapon:

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Általános**” lapot.
3. Kattints a „**Módosítás**” gombra az „**Időzóna**” mellett.
4. Válaszd ki az eltérésedet az „**Időzóna (UTC)**” alatt, vagy adj meg egy „**Egyéni időzónát**”, például `Europe/Budapest`, amely elsőbbséget élvez, és a nyári időszámítást automatikusan kezeli.

<SettingsModal name="timezone" />

## 📢 Nyilvános modlog {#modlog}

A nyilvános modlog **minden moderációs műveletet** közzétesz egy, a tagjaid számára látható csatornában, csak azokkal az információkkal, amelyek megjelenítését te választod.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderálás**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Átláthatóság**” mellett.
4. Kattints a „**Beállítás**” gombra a „**Nyilvános modlog**” mellett.
5. Válassz egy csatornát, vagy kattints a „**Hozz létre egyet nekem**” gombra (a RaidProtect létrehozza a `public-modlog` csatornát, az @everyone számára csak olvashatóan).
6. A „**Megjelenített adatok**” alatt válaszd ki: „**Indok**”, „**Moderátor**”, „**Időtartam**”, „**Szankcionált tag**” (alapértelmezett: Indok és Időtartam).
7. A „**Közzétett szankciók**” alatt válaszd ki: „**Kézi (csapat)**” és/vagy „**Automatikus (RaidProtect)**” (alapértelmezett: mindkettő).
8. Kattints a „**Bekapcsolás**” gombra a képernyő címének jobb oldalán.

<Settings start="modlog" />

Ha a művelet automatikus, és a moderátor megjelenítése be van kapcsolva, a modlog a moderátor neve helyett a „RaidProtect” szót mutatja.

A modlog üzenetei senkit sem értesítenek: sem a szankcionált tag, sem a moderátor nem kap megemlítést.

## 📜 A `/transparency` parancs {#command}

Használd a parancsot: ```/transparency```

Lehetővé teszi bármely tagnak, hogy megtekintse a lezárt időszak **legutóbbi átláthatósági jelentését** (ideiglenes válasz, csak a tag látja).

- A parancsot be kell kapcsolni az Átláthatóság képernyő „**A /transparency parancs**” kapcsolójával.
- Ha több összefoglalód van, az összefoglalón lévő „**A /transparency forrása**” gomb jelöli ki a parancs által használt forrást. Ezt az összefoglalót ⭐ jelöli a listában.

## Gyakori kérdések {#faq}

### Hány összefoglalót ütemezhetek?

Az ingyenes verzióban egyet, a [Prémiummal](/hu/premium) legfeljebb ötöt.

### Hánykor kerül közzétételre az összefoglaló?

A választott órakor, a szerver időzónájában, amelyet a `/settings` „**Általános**” lapján állítottál be. Az ingyenes verzióban a közzététel az adott órától számított 12 órás sávban történik, a Prémiummal egy órán belül.

### Látják a tagjaim, hogy ki szankcionálta őket?

Csak ha bejelölöd a „**Moderátor**” lehetőséget a nyilvános modlog megjelenített adatai között. Automatikus műveletnél a modlog ilyenkor a RaidProtectet jelzi.
