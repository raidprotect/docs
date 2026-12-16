---
title: Anti-raid
description: "A RaidProtect raid módja azonnal blokkolja a tömeges érkezéseket a Discord-szervereden, automatikusan, amint gyanús hullámot észlel."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : elavult a 3.5.0-ban (a kirúgást mutatja a raid mód egyetlen műveleteként) */}

## RaidMode {#raid-mode}

A RaidProtect **RaidModeja** egy vészhelyzeti funkció, amely egy [gyanús érkezési hullám](/hu/learn/discord-raid) alatt kezeli a szerveredhez csatlakozni próbáló új felhasználókat, legfeljebb 24 órán át. A védelmi botunk magától bekapcsolja, amint hullámot észlel, és te is elindíthatod kézzel. Te döntöd el, mit kezdünk az érkezőkkel: blokkoljuk a meghívókat, kirúgjuk őket, vagy a [captchához](./captcha.md) küldjük őket. Ha tartósan le akarod zárni a szervert az új tagok előtt, használd a [`/joinlock` parancsot](./join-lock.mdx).

### ❓ Hogyan működik a RaidMode? {#working}

- **Észlelés:** az **Auto RaidMode** bekapcsolja a RaidModeot, ha túl sok felhasználó csatlakozik egyszerre a szerveredhez. Alapból 10 másodperc alatt 10 érkezésnél lép működésbe.
- **Reakció:** a RaidMode alatt az érkezőkre az általad választott [raid alatti művelet](#action) vonatkozik. A módot kiváltó hullám fiókjait is kezeljük: kirúgjuk őket, vagy a captcha-műveleteknél visszaküldjük a captcha mögé.
- **Vége:** a RaidMode magától kikapcsol a [beállított időtartam](#duration) után, alapból 5 perc múlva.
- **Naplók:** minden bekapcsoláskor és kikapcsoláskor üzenet kerül a naplócsatornába.
- **Üdvözlés:** az [üdvözlő üzenet](./onboarding.md#welcome-message) a hullám alatt elnémul, hogy ne árassza el az üdvözlőcsatornát.

:::warning
A „**Meghívók blokkolása**” művelettel (alapértelmezett) a Discord közösségi funkciói elengedhetetlenek a RaidModehoz. [Kövesd az útmutatónkat, és ellenőrizd, hogy a közösség be van-e kapcsolva a szervereden.](../guides/community.md) A többi művelet közösség nélkül is működik.
:::

#### Bekapcsolás {#enable}

A kirúgási jogosultsággal rendelkező felhasználó kézzel is bekapcsolhatja a RaidModeot.

Használd a parancsot: ```/raidmode [status] [duration]```

- Opció nélkül a parancs megjeleníti a RaidMode állapotát egy gombbal a be- vagy kikapcsoláshoz.
- A `[status]` helyére írd **True**-t a bekapcsoláshoz, **False**-t a kikapcsoláshoz.
- A `[duration]` helyére írd a kívánt időtartamot (például `30m` vagy `2h`, legfeljebb 24 óra). Időtartam nélkül az Auto RaidMode időtartamát vesszük át.

A bekapcsolásról automatikusan üzenet kerül a naplócsatornába. A kézi RaidMode ugyanazt a [műveletet](#action) alkalmazza, mint az Auto RaidMode.

#### Kikapcsolás {#disable}

A RaidMode az időtartama végén magától kikapcsol. A `/raidmode` paranccsal korábban is leállíthatod, ha a veszély elmúlt. 😇

:::info
A `raidmode` parancs [használható előtaggal](../guides/prefix.md).
:::

### 🚨 Az automatikus RaidMode beállítása {#config}

Ha a szerveredre gyakran érkezik egyszerre sok új tag, érdemes módosítani a küszöböt a téves riasztások elkerülésére. Minden beállítás ugyanazon a képernyőn található.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Auto RaidMode**” mellett.

A képernyő jobb felső sarkában lévő kapcsoló be- vagy kikapcsolja az Auto RaidModeot. A RaidProtectnek szüksége van a `MANAGE_GUILD` jogosultságra.

<Settings start="antiraid" />

#### Tagok küszöbe {#threshold}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Auto RaidMode**” mellett.
4. A „**Tagok száma / 10 másodperc**” alatt válassz 10, 15, 20 vagy 30 tagot, vagy egy „**Egyéni értéket**”.

A küszöböt egy 10 másodperces ablakon belül számoljuk. Az alapértelmezett érték 10 tag.

:::note
A rendszer jó hatékonyságához 10 és 20 közötti tagszámot ajánlunk 10 másodpercen belül.
:::

#### A RaidMode időtartama {#duration}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Auto RaidMode**” mellett.
4. A „**Kikapcsolás előtti időtartam**” alatt válassz 1, 2, 5 vagy 10 percet, vagy egy 10 másodperc és 24 óra közötti „**Egyéni értéket**” (például `5m 30s`).

Az alapértelmezett időtartam 5 perc.

#### Művelet a raid alatt {#action}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Auto RaidMode**” mellett.
4. A „**Művelet a raid alatt**” alatt válaszd ki, mit tegyen a bot az érkezőkkel.

| Művelet | Hatás az érkezőkre | Elérhetőség |
|---|---|---|
| „**Meghívók blokkolása**” (alapértelmezett) | A Discord lezárja a szerver meghívóit, új tag nem léphet be. | Ingyenes, közösség szükséges |
| „**Az érkezők kirúgása**” | Minden érkezőt kirúgunk, és privát üzenetet kap, amely arra hívja, hogy a RaidMode kikapcsolása után térjen vissza. | [Prémium](/hu/premium) |
| „**Küldés a captchához**” | Az érkezők kirúgás helyett a captchán mennek át. | Ingyenes, aktív captcha szükséges |
| „**Captcha felfüggesztve a raid alatt**” | Az érkezők a captcha mögött várakoznak, és a hullám után oldják meg. | Ingyenes, aktív captcha szükséges |

:::tip
A captcha-műveleteknél állítsd a [captcha indítását](./captcha.md#trigger) **Automatikusra**: a captcha ekkor csak a raidek alatt kötelező, a többi időben pedig az érkezők közvetlenül belépnek.
:::

#### Kirúgás mód <span className="badge-premium">Prémium</span> {#kick-mode}

A régi „**Kirúgás mód**” kapcsoló a [raid alatti művelet](#action) „**Az érkezők kirúgása**” lehetősége lett. Továbbra is [**Prémium**](/hu/premium) szerverekre van fenntartva, és a Discord közössége nélkül is működik. Ha a Prémium lejár, a művelet visszaáll a „**Meghívók blokkolása**” lehetőségre. Hasonlóképpen, az a captcha-művelet, amelynek captchája nem használható, a normál módra esik vissza (a hullámot kirúgjuk, majd blokkoljuk a meghívókat), soha nem a kirúgásra.

#### Privát üzenetek automatikus lezárása {#close-dm}

Beállíthatod az **Auto RaidModeot** úgy, hogy bekapcsolásakor **automatikusan lezárja a szerver privát üzeneteit**. Ez egy további védelmi réteg a raid alatt: az új fiókok nem tudják privátban megkeresni a tagjaidat, hogy [adathalászattal](/hu/learn/token-grabber) vagy átveréssel becsapják őket.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Auto RaidMode**” mellett.
4. Kattints a „**Bekapcsolás**” gombra a „**Privát üzenetek lezárása**” mellett.

Amikor a RaidMode véget ér, a privát üzenetek visszaállnak a korábbi beállításukra.

:::info
Ez az opció csak a „**Meghívók blokkolása**” művelettel érvényesül, amely a Discord biztonsági műveletein keresztül megy. Kiegészíti a [tartós privátüzenet-zárolást](./dm-lock.mdx): tartós zárolás nélkül a privát üzenetek csak az aktív raid alatt vannak lezárva.
:::

### 🎫 A RaidMode bypass {#bypass-raid}

Egy jogos tagot vársz, miközben raid zajlik? Engedd, hogy a RaidMode ellenére csatlakozhasson:

Használd a parancsot: ```/bypass raid [user]```

A `[user]` helyére írd a kívánt [azonosítót](../guides/id.mdx): a felhasználónak 10 perce lesz arra, hogy csatlakozzon a szerverhez anélkül, hogy a RaidMode kirúgná. A parancsot felhasználó megadása nélkül is használhatod, hogy lásd a bypassolt felhasználók aktuális listáját (egyszerre legfeljebb 7 felhasználó).

:::warning
A RaidMode bypass csak az „**Az érkezők kirúgása**” művelettel érvényesül: a meghívó szintjén blokkolt felhasználó nem bypassolható. A captcha-műveleteknél használd inkább a [captcha bypasst](./captcha.md#bypass).
:::

## Minimális fiókkor {#minage}

A fiók minimális korának külön szakasza van az [Érkezések és üdvözlés](./onboarding.md#minage) oldalon: a fiókkor beállítása, a művelet kiválasztása (kirúgás, jail a megkövetelt korig, belépéskor visszatartás) és a bypass.

### 🎂 A minimális fiókkor bypass {#bypass-minage}

Használd a ```/bypass minage [user]``` parancsot, amelyet a [minimális fiókkor bypassánál](./onboarding.md#bypass-minage) részletezünk.

## Gyakori kérdések {#faq}

### A RaidMode automatikusan bekapcsol?

Igen. Alapból akkor kapcsoljuk be a RaidModeot, amikor 10 felhasználó csatlakozik a szerveredhez 10 másodperc alatt. Ez a küszöb az Auto RaidMode beállításaiban módosítható.

### Mit csinál a RaidMode az új érkezőkkel?

A választott műveletétől függ: blokkolja a meghívókat (alapértelmezett), kirúgja az érkezőket ([Prémium](/hu/premium)), a captchához küldi őket, vagy felfüggesztett captcha mögött várakoztatja őket a hullám végéig.

### Hogyan kapcsolhatom be kézzel a RaidModeot?

A kirúgási jogosultsággal rendelkező felhasználó futtatja a `/raidmode` parancsot. Ekkor üzenet jelenik meg a naplócsatornában a bekapcsolásról, és a választott művelet vonatkozik az érkezőkre.

### A RaidMode magától kikapcsol?

Igen. A `/raidmode` parancsban választott időtartam után kapcsol ki, ennek hiányában az Auto RaidMode időtartama után (alapból 5 perc, legfeljebb 24 óra). Ugyanazzal a paranccsal korábban is leállíthatod.

### Be kell kapcsolni a Discord közösségét?

Csak a „**Meghívók blokkolása**” művelethez, amely a Discord meghívózárolását használja. Az „**Az érkezők kirúgása**”, a „**Küldés a captchához**” és a „**Captcha felfüggesztve a raid alatt**” művelet nélküle is működik.

### Be lehet engedni egy jogos tagot raid közben?

Igen, a `/bypass raid [user]` paranccsal, ha a művelet „**Az érkezők kirúgása**”: a tagnak ekkor 10 perce van arra, hogy kirúgás nélkül csatlakozzon (egyszerre legfeljebb 7 bypassolt felhasználó). A captcha-műveleteknél használd a `/bypass captcha [user]` parancsot.
