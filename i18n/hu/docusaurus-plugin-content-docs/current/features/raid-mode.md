---
title: "Discord anti-raid bot: védd meg a szervered a raidektől"
heading: "Anti-raid: a tömeges érkezések blokkolása"
sidebar_label: Anti-raid
description: "A RaidProtect anti-raidje felismeri a Discord-szervereden megjelenő fiókhullámokat, és automatikusan blokkolja őket. Beállítások, parancsok, gyakori kérdések."
keywords: ["támadás", "raid", "tömeges belépés", "szervertámadás", "raid elleni védelem"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Egy [Discord-raid](/learn/discord-raid) fiókok hulláma, amely másodpercek alatt csatlakozik a szerveredhez, hogy spamelje vagy zaklassa a tagjaidat. A RaidProtect **anti-raidje** felismeri ezt a hullámot, és magától megállítja, akkor is, ha egyetlen moderátor sincs online. Te döntöd el, mit tegyen a bot az érkezőkkel: blokkolja a meghívókat, kirúgja őket, vagy a [captchához](./captcha.md) küldje.

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Mire jó:** megállítja a fiókok tömeges érkezését, majd újra megnyitja a szervert, ha a hullám elmúlt.
- <BotIcon name="Time" />**Alapértelmezés szerint:** 10 érkezésnél 10 másodpercen belül kapcsol be, és 5 percig tart.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Érkezések', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Hogyan működik az anti-raid? {#raid-mode}

<Anchor id="working" />Egy raid alatt a fiókok gyorsabban érkeznek, mint ahogy a moderátoraid kitilthatnák őket. A RaidProtect ezért nem egyenként kezeli őket: **raid módba** kapcsolja a szervert, amely az összes érkezésre egyszerre hat.

1. **Felismeri a hullámot.** Az **Auto RaidMode** 10 másodpercen belül számolja az érkezéseket. A küszöböd fölött bekapcsolja a raid módot.
2. **Blokkolja az érkezőket.** Alapértelmezés szerint a Discord lezárja a meghívókat. Választhatsz [másik műveletet](#action).
3. **Kezeli a hullámot.** A már belépett fiókokat kirúgja, vagy a captcha mögé küldi vissza, ha captcha-műveletet választottál.
4. **Újra megnyitja a szervert.** A raid mód a [választott időtartam](#duration) után kikapcsol, legfeljebb 24 óra elteltével.

A naplócsatornádban egy üzenet jelzi minden bekapcsolást és kikapcsolást. Az [üdvözlőüzenet](./onboarding.md#welcome-message) ez idő alatt szünetel, hogy ne töltse meg a fogadócsatornát.

## <BotIcon name="Settings" />Az automatikus anti-raid beállítása {#config}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Auto RaidMode**” mellett.
4. Kapcsold be a jobb felső sarokban lévő kapcsolóval.

Az alábbi összes beállítás ezen a képernyőn van. A RaidProtectnek **Szerver kezelése** jogosultságra van szüksége.

<Settings start="antiraid" />

### Érkezések száma {#threshold}

<SettingsPath to={['Érkezések', 'Auto RaidMode', 'Tagok száma / 10 másodperc']} />

Válassz 10, 15, 20 vagy 30 tagot 10 másodpercen belül, vagy egy „**Egyéni érték**”-et. A legtöbb szerveren a 10 és 20 közötti érték megfelel. Ha nálad gyakran érkezik egyszerre sok tag, emeld ezt a számot: különben egy egyszerű bejelentés vagy partnerség is bekapcsolhatja a raid módot raid nélkül (téves riasztás).

### Időtartam {#duration}

<SettingsPath to={['Érkezések', 'Auto RaidMode', 'Kikapcsolás előtti időtartam']} />

Válassz 1, 2, 5 vagy 10 percet, vagy egy „**Egyéni érték**”-et 10 másodperctől 24 óráig (például `5m 30s`). Alapértelmezés szerint a raid mód 5 percig tart.

### Művelet a raid alatt {#action}

<SettingsPath to={['Érkezések', 'Auto RaidMode', 'Művelet a raid alatt']} />

| Művelet | Mi történik az új fiókokkal | Elérhetőség |
|---|---|---|
| „**Meghívók blokkolása**” (alapértelmezett) | A Discord lezárja a szerver meghívóit, senki nem léphet be. | Ingyenes, közösség szükséges |
| „**Az érkezők kirúgása**” | Minden érkezőt kirúgunk, privátüzenettel, amely a raid után a visszatérésre hívja. | <PremiumTag /> |
| „**Küldés a captchára**” | Az érkezőknek sikeresen teljesíteniük kell a captchát a belépéshez. | Ingyenes, aktív captcha szükséges |
| „**Captcha felfüggesztve a raid alatt**” | Az érkezők megvárják a hullám végét, mielőtt a captchára kerülnének. | Ingyenes, aktív captcha szükséges |

:::warning
A „**Meghívók blokkolása**” a Discord közösségi funkcióit igényli. [Ellenőrizd, hogy a közösség be van kapcsolva a szervereden.](../guides/community.md) A többi művelet enélkül is működik.

Ha captcha-műveletet választasz, de a captcha nem használható, a RaidProtect kirúgja a hullámot, majd blokkolja a meghívókat.
:::

:::tip
Captcha-művelet esetén állítsd a [captcha indítását](./captcha.md#trigger) **Automatikus** értékre: az új tagjaid ekkor csak raid alatt teljesítik.
:::

#### Az érkezők kirúgása <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Az „**Az érkezők kirúgása**” művelet a Discord-közösség nélkül is működik. Ez váltja fel a régi „**Kirúgás mód**” kapcsolót. Ha a Premium lejár, a művelet visszaáll a „**Meghívók blokkolása**” értékre.

</PremiumCard>

### Privátüzenetek lezárása raid alatt {#close-dm}

<SettingsPath to={['Érkezések', 'Auto RaidMode', 'Privát üzenetek lezárása']} />

A raiderek gyakran kihasználják a belépést, hogy [átveréseket](/learn/token-grabber) és adathalászatot küldjenek a tagjaidnak privátüzenetben. Ezzel az opcióval a szerver tagjai közötti privátüzenetek lezárulnak, amint az Auto RaidMode bekapcsol, és a végén visszaállnak a korábbi beállításra.

Csak a „**Meghívók blokkolása**” művelettel érvényes. A privátüzenetek tartós lezárásához használd a [Privátüzenetek lezárását](./dm-lock.mdx).

## <BotIcon name="Alert" />A raid mód kézi bekapcsolása vagy leállítása {#enable}

Látod, hogy a küszöb alatt kezdődik egy raid, vagy támadásra számítasz? Ne várj az észlelésre.

<Command name="/raidmode [status] [duration]" />

- **Opció nélkül** a parancs megjeleníti a raid mód állapotát, egy gombbal a bekapcsolásához vagy leállításához.
- <Anchor id="disable" />**`[status]`**: `True` a bekapcsoláshoz, `False` a leállításhoz.
- **`[duration]`**: például `30m` vagy `2h`, legfeljebb 24 óra. Időtartam nélkül az Auto RaidMode időtartama érvényes.

A kézi raid mód ugyanazt a [műveletet](#action) alkalmazza, mint az Auto RaidMode. A parancs [előtaggal is használható](../guides/prefix.md).

Ha 24 óránál tovább szeretnéd lezárni a szervert az új tagok elől, használd inkább a `/joinlock` paranccsal a [Belépések lezárását](./join-lock.mdx).

## <BotIcon name="User" />Tag beengedése raid alatt {#bypass-raid}

Megbízható embert vársz? Adj neki 10 percet, hogy kirúgás nélkül csatlakozhasson a szerverhez.

<Command name="/bypass raid [user]" />

A `[user]` helyére írd be az [azonosítóját](../guides/id.mdx). Felhasználó nélkül a parancs az engedélyezett tagok listáját mutatja, egyszerre legfeljebb 7-et.

:::warning
Ez a parancs csak az „**Az érkezők kirúgása**” művelettel használható. Ha a meghívók blokkolva vannak, a Discord senkit nem enged be. Captcha-művelet esetén használd a [captcha bypassát](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Túl új fiókok elutasítása {#minage}

A raidek gyakran aznap létrehozott fiókokat használnak. Egész évben elutasíthatod őket, nem csak egy hullám alatt.

<FeatureCard icon="Calendar" title="Minimális fiókkor" to="/docs/features/onboarding#minage">

Válaszd ki a kötelező kort és azt, mi történjen a túl fiatal fiókokkal: kirúgás, karantén a kötelező korig, vagy várakozás a captcha mögött.

</FeatureCard>

### Új fiók engedélyezése {#bypass-minage}

<Command name="/bypass minage [user]" />

Mindent elmagyaráz a [minimális fiókkor bypassa](./onboarding.md#bypass-minage).

## Gyakori kérdések {#faq}

### A Discord-szervereden raid zajlik, mit tegyek?

Azonnal kapcsold be a raid módot a `/raidmode` paranccsal, hogy megállítsd az érkezéseket. Ha a már belépett raiderek spamelnek, zárd le az érintett csatornákat a [`/lock`](./channel-lock.md) paranccsal, vagy állítsd a [DISCON](./discon.md)-t 1. szintre, hogy az `@everyone` elveszítse az írási jogot. Ha elcsendesedett a helyzet, tiltsd ki a megmaradt fiókokat, és állítsd helyre az érintett csatornákat vagy szerepköröket a [mentésekkel](./backup.md).

### Hogyan védhetem meg a Discord-szerveremet a raidektől?

Kapcsold be az Auto RaidModeot, követelj [minimális fiókkort](./onboarding.md#minage), és tegyél egy [captchát](./captcha.md) a belépéshez. Az [anti-spam](./anti-spam.mdx) azok üzeneteit kezeli, akik mégis átjutnak.

### Ingyenes a RaidProtect anti-raidje?

Igen. Az automatikus észlelés, a `/raidmode` parancs, a meghívók blokkolása és a két captcha-művelet ingyenes. Csak az „**Az érkezők kirúgása**” művelet van fenntartva a [Premium](/premium) szervereknek.

### A raid mód raid nélkül kapcsolt be, hogyan előzhetem meg?

Sok tag érkezett egyszerre, például egy bejelentés után. Állítsd le a `/raidmode` paranccsal, majd növeld az [érkezések számát](#threshold) az Auto RaidMode beállításaiban.

### Mi a különbség az anti-raid és az anti-spam között?

Az anti-raid az **érkezéseket** figyeli: megállítja a szerverhez csatlakozó fiókok hullámát. Az [anti-spam](./anti-spam.mdx) az **üzeneteket** figyeli: szankcionálja azt a tagot, aki túl sokat küld.

### A RaidMode automatikusan bekapcsol?

Igen. Alapértelmezés szerint akkor kapcsoljuk be a raid módot, ha 10 felhasználó csatlakozik a szerveredhez 10 másodperc alatt. Ez a küszöb az Auto RaidMode beállításaiban módosítható.

### Mit csinál a RaidMode az új érkezőkkel?

A választott műveletétől függ: blokkolja a meghívókat (alapértelmezett), kirúgja az érkezőket ([Premium](/premium)), a captchához küldi őket, vagy felfüggesztett captcha mögött várakoztatja őket a hullám végéig.

### Hogyan kapcsolhatom be kézzel a RaidModeot?

A kirúgási jogosultsággal rendelkező felhasználó futtatja a `/raidmode` parancsot. Ekkor üzenet jelenik meg a naplócsatornában a bekapcsolásról, és a választott művelet vonatkozik az érkezőkre.

### A RaidMode magától kikapcsol?

Igen. A `/raidmode` parancsban választott időtartam után kikapcsol, ennek hiányában az Auto RaidMode időtartama után (alapértelmezés szerint 5 perc, legfeljebb 24 óra). Korábban is leállíthatod ugyanazzal a paranccsal.

### Be kell kapcsolni a Discord közösségét?

Csak a „**Meghívók blokkolása**” művelethez, amely a Discord meghívózárolását használja. Az „**Az érkezők kirúgása**”, a „**Küldés a captchára**” és a „**Captcha felfüggesztve a raid alatt**” művelet nélküle is működik.

### Be lehet engedni egy jogos tagot raid közben?

Igen, a `/bypass raid [user]` paranccsal, ha a művelet az „**Az érkezők kirúgása**”: a tag ekkor 10 percet kap, hogy kirúgás nélkül csatlakozzon (egyszerre legfeljebb 7 bypass felhasználó). Captcha-műveleteknél használd a `/bypass captcha [user]` parancsot.
