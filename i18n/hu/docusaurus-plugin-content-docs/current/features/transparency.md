---
title: "Moderációs átláthatóság Discordon: mutasd meg a tagoknak"
heading: "Átláthatóság: mutasd meg a moderálásodat a tagoknak"
sidebar_label: Átláthatóság
description: "Mutasd meg a tagjaidnak, hogyan moderálják a Discord-szervered: rendszeres összefoglalók, csatornában közzétett szankciók és a /transparency parancs."
keywords: ["nyilvános büntetések", "banok kihirdetése", "büntetések megjelenítése", "nyilvános banlista"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Egy Discord-szerveren a tagjaid nem látják, mit csinál a moderátorcsapatod. A RaidProtect **Átláthatósága** megmutatja nekik, anélkül hogy beszámolót kellene írnod.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Mire jó:** megmutatja a tagjaidnak, hány szankciót hoztak, melyeket, és ha szeretnéd, kik.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Moderálás', 'Átláthatóság']} />

</InBrief>

## <BotIcon name="Info" />Hogyan működik az Átláthatóság? {#working}

Három részből áll, amelyeket kombinálhatsz:

| Rész | Amit a tagjaid látnak |
|---|---|
| [Rendszeres összefoglalók](#recaps) | A moderáció számszerű összegzése, rendszeres időközönként egy csatornában közzétéve. |
| [Nyilvános modlog](#modlog) | Minden moderációs művelet egyenként, egy csatornában. |
| [A `/transparency` parancs](#command) | Az utolsó jelentés, kérésre megjelenítve. |

## <BotIcon name="Settings" />Az Átláthatóság beállítása {#config}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderálás**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Átláthatóság**” mellett.

A képernyőn elérhető a „**Rendszeres összefoglalók**”, a „**Nyilvános modlog**” és a „**A /transparency parancs**” kapcsolója.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Rendszeres összefoglalók {#recaps}

Az összefoglaló a moderációs műveletek számszerű összegzése, amely a választott gyakorisággal automatikusan megjelenik egy csatornában. Tartalma:

- a **moderációs műveletek teljes száma** az időszakban;
- a szankciótípusonkénti bontás (kitiltások, softbanek, kirúgások, timeoutok, némítások, bebörtönzések, figyelmeztetések és egyéb műveletek);
- a **[ScamLens](./scam-images.md) által blokkolt átverések** száma;
- az **automatikus** és a **csapat** műveleteinek megoszlása.

### Összefoglaló létrehozása {#create-recap}

<SettingsPath to={['Moderálás', 'Átláthatóság', 'Rendszeres összefoglalók']} />

1. Kattints a „**Hozzáadás**” gombra egy szabad hely mellett.
2. Megnyílik az új összefoglaló képernyője: állítsd be a **gyakoriságát**, a közzétételi **csatornát**, esetleg egy **megemlítendő** szerepkört, majd kattints a „**Bekapcsolás**” gombra a cím jobb oldalán.

Egy összefoglalóhoz később úgy térhetsz vissza, hogy a listában a „**Szerkesztés**” gombra kattintasz mellette.

<Settings start="recaps" />

Az új összefoglaló kikapcsolva jön létre. Alapértelmezés szerint hetente jelenik meg, nagyjából 08:00-kor a nyilvános modlog csatornájában.

A választható gyakoriságok: **Hetente**, **Kéthetente**, **Havonta**, **Negyedévente** és **Évente**. Két azonos gyakoriságú összefoglaló nem tehető közzé ugyanabban a csatornában.

Az összefoglaló képernyőjéről ezenkívül lehetőséged van:

- az összefoglaló „**Átnevezésére**” (hagyd üresen a mezőt, hogy a gyakoriság neve legyen a név);
- a közzététel „**Időpontjának**” beállítására (lásd lent);
- a „**A /transparency forrása**” gombra kattintva ezt tenni meg a [`/transparency` parancs](#command) forrásává;
- a „**Törlésére**”.

**1 összefoglalót** használhatsz, vagy **5-öt** <PremiumTag /> mellett (például egy heti összefoglalót a csapatnak és egy havi nyilvánosat).

### Közzétételi időpont {#recap-schedule}

1. Az összefoglaló képernyőjén kattints az „**Időpont**” gombra.
2. Az ablakban válaszd ki a „**Közzététel óráját**” (helyi idő, `00:00` és `23:00` között).

<SettingsModal name="recapSchedule" />

| Verzió | A közzététel időpontja |
|---|---|
| Ingyenes | A választott órától számított 12 órás sávban |
| <PremiumTag /> | A választott óra körül, 1 órás pontossággal |

A választott óra a **szerver időzónáját** követi, amelyet az „**Időpont**” sor alatt jelzünk. Egyszer kell beállítani az egész szerverre:

<SettingsPath to={['Általános', 'Időzóna']} />

Kattints a „**Módosítás**” gombra, majd válaszd ki az eltérésedet az „**Időzóna (UTC)**” mezőben, vagy add meg az „**Egyéni időzónát**”, például `Europe/Budapest`, amely elsőbbséget élvez, és a nyári időszámítást automatikusan kezeli.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Nyilvános modlog {#modlog}

A nyilvános modlog **minden moderációs műveletet** közzétesz egy, a tagjaid számára látható csatornában, csak azokkal az információkkal, amelyek megjelenítését te választod.

<SettingsPath to={['Moderálás', 'Átláthatóság', 'Nyilvános modlog']} />

1. Válassz ki egy csatornát, vagy kattints a „**Hozz létre egyet nekem**” gombra (a RaidProtect létrehozza a `public-modlog` csatornát, amely az `@everyone` számára csak olvasható).
2. A „**Megjelenített adatok**” között válaszd ki: „**Indok**”, „**Moderátor**”, „**Időtartam**”, „**Szankcionált tag**” (alapértelmezés: Indok és Időtartam).
3. A „**Közzétett szankciók**” között válaszd ki: „**Kézi (csapat)**” és/vagy „**Automatikus (RaidProtect)**” (alapértelmezés: mindkettő).
4. Kattints a „**Bekapcsolás**” gombra a képernyő címének jobb oldalán.

<Settings start="modlog" />

Ha a művelet automatikus, és a moderátor megjelenítése be van kapcsolva, a modlog a moderátor neve helyett a „RaidProtect” nevet jelzi.

A modlog üzenetei senkit sem értesítenek: sem a szankcionált tag, sem a moderátor nem kap megemlítést.

## <BotIcon name="Search" />A `/transparency` parancs {#command}

<Command name="/transparency" />

Bármelyik tag használhatja az **utolsó átláthatósági jelentés** megtekintésére, vagyis az utolsó lezárult időszakét. A választ csak ő látja.

- A parancsot be kell kapcsolni az Átláthatóság képernyő „**A /transparency parancs**” kapcsolójával.
- Ha több összefoglalód van, az összefoglalón lévő „**A /transparency forrása**” gomb jelöli ki a parancs által használt forrást. Ezt az összefoglalót ⭐ jelöli a listában.

## Gyakori kérdések {#faq}

### Hogyan mutathatom meg a szankciókat a tagjaimnak Discordon?

Kapcsold be a [nyilvános modlogot](#modlog): a RaidProtect minden moderációs műveletet közzétesz az általad választott csatornában, azokkal az adatokkal, amelyeket bejelölsz. Ha csak számokat szeretnél mutatni, inkább ütemezz egy [rendszeres összefoglalót](#recaps).

### Ingyenes az Átláthatóság?

Igen. Az ingyenes verzió 1 összefoglalót tartalmaz, amely egy 12 órás sávban jelenik meg. A [Premium](/premium) 5 összefoglaló ütemezését teszi lehetővé, egy órán belüli pontossággal.

### Értesítést kap a szankcionált tag a nyilvános modlogról?

Nem. A modlog üzenetei sem a szankcionált tagot, sem a moderátort nem említik meg.

### Hány összefoglalót ütemezhetek?

Az ingyenes verzióban egyet, a [Premiummal](/premium) legfeljebb ötöt.

### Hánykor kerül közzétételre az összefoglaló?

A választott órakor, a szerver időzónájában, amelyet a `/settings` „**Általános**” lapján állítottál be. Az ingyenes verzióban a közzététel az adott órától számított 12 órás sávban történik, a Premiummal egy órán belül.

### Látják a tagjaim, hogy ki szankcionálta őket?

Csak ha bejelölöd a „**Moderátor**” lehetőséget a nyilvános modlog megjelenített adatai között. Automatikus műveletnél a modlog ilyenkor a RaidProtectet jelzi.
