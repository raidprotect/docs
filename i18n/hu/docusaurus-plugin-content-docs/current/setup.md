---
title: Telepítés
description: "Telepítsd és állítsd be a RaidProtectet a Discord-szervereden néhány perc alatt a /setup varázslóval, majd a /settings vezérlőpulttal."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"A RaidProtect beállítása egy Discord-szerveren","description":"A RaidProtect védelmi bot telepítése és beállítása a /setup és a /settings paranccsal.","step":[{"@type":"HowToStep","position":1,"name":"A /setup indítása","text":"Írd be a /setup parancsot egy olyan csatornába, ahol a bot aktív, és megnyílik a telepítővarázsló."},{"@type":"HowToStep","position":2,"name":"A modulok kiválasztása","text":"A „Telepítendő modulok kiválasztása” menüben jelöld ki a telepíteni kívánt funkciókat, majd kattints a „Bekapcsolás” gombra."},{"@type":"HowToStep","position":3,"name":"Az összegzés jóváhagyása","text":"A bot összegzi, mit fog létrehozni és bekapcsolni. Az alkalmazáshoz kattints újra a „Bekapcsolás” gombra."},{"@type":"HowToStep","position":4,"name":"Finomhangolás a /settings paranccsal","text":"A /settings bármikor használható: a vezérlőpult a beállításokat öt lapon csoportosítja: Általános, Érkezések, Védelem, Moderáció és Eszközök."}]}).replace(/</g, '\\u003c')}</script>
</Head>

A RaidProtect két paranccsal állítható be: a [`/setup`](#install) egy varázsló, amely egyszerre telepíti az alapvető védelmeket, a [`/settings`](#settings) pedig a vezérlőpult, ahol bármikor beállíthatsz minden mást. Ez az útmutató megmutatja, hogyan használd őket.

## Hol kezdd {#etapes}

Egy nulláról induló szerveren ezt a sorrendet ajánljuk:

1. **Indítsd el a [`/setup`](#install) parancsot**, és válaszd ki a telepítendő modulokat. A RaidProtect létrehozza a naplócsatornát és a szükséges csatornákat és szerepköröket, majd egy összegzés után alkalmazza a módosításokat.
2. **Nyisd meg a [`/settings`](#settings) „Érkezések” lapját**: állítsd be a [captchát](./features/captcha.md), az [Auto RaidMode-ot](./features/raid-mode.md) és az [új tagok fogadását](./features/onboarding.md).
3. **Nyisd meg a „Moderáció” lapot**: ellenőrizd a naplócsatornát és a [szankciókat](./features/sanctions.mdx) (a Jail és a Mute szerepkörei).
4. **Állítsd be az [anti-spamet](./features/anti-spam.mdx)** a „Védelem” lapon: az induláshoz elég egy előre elkészített beállítás.

:::info Discord Közösség
A Discord [Közösség módját](./guides/community.md) csak néhány beállítás igényli, például az Auto RaidMode meghívótiltását és a [privát üzenetek zárolását](./features/dm-lock.mdx). A captcha enélkül is működik.
:::

## Vezetett telepítés {#install}

A `/setup` parancsot csak adminisztrátorok használhatják. Egyszerre telepíti a kiválasztott modulokat, jól bevált alapértékekkel, amelyeket utána a `/settings` parancsban finomhangolhatsz.

### 🔧 Modulok kiválasztása {#recommended}

1. Futtasd a `/setup` parancsot.
2. A „**Telepítendő modulok kiválasztása**” menüben jelöld ki a kívánt funkciókat: Üzenetes parancsok, Auto RaidMode, Captcha, Fiók minimális kora, Anti-spam, Jelentések, Szervercímke-szerepkör, Privát üzenetek zárolása és HoneyPot. A már aktív modulok előre ki vannak jelölve.
3. Kattints a „**Bekapcsolás**” gombra.
4. A bot összegzi, mit hoz létre vagy mit használ újra. Az alkalmazáshoz kattints újra a „**Bekapcsolás**” gombra, a kijelölés módosításához pedig a „**Vissza**” gombra.

<Settings start="setup" />

Jóváhagyáskor a RaidProtect:

- létrehozza a `#raidprotect-logs` csatornát, ha még nincs, és csak az adminisztrátorok, valamint a bot hozzáadója látja;
- elveszi az `@everyone` szerepkörtől a veszélyes jogosultságokat (Adminisztrátor, Tagok kitiltása, Tagok kirúgása, Szerver kezelése, Csatornák kezelése, Szerepkörök kezelése, Üzenetek kezelése, Webhookok kezelése, Szálak kezelése, @everyone, @here és minden szerepkör megemlítése, Tagok időkorlátozása);
- bekapcsolja az egyes kiválasztott modulokat az alapértékeikkel: `?` előtag, Auto RaidMode 10 tag 10 másodperc alatt, captcha az `#ellenőrzés` csatornával és a `@Nem ellenőrzött` szerepkörrel, 6 órás minimális fiókkor, anti-spam és jelentések bekapcsolva, `@Tag` szerepkör, privát üzenetek zárolása, a [HoneyPot](./features/honeypot.md) csapdacsatornája.

:::tip Modul kikapcsolása
Ha a `/setup` parancsban kivesszel egy modul kijelölését, az nem kapcsolja ki a modult. Egy funkció leállításához használd a [`/settings`](#settings) parancsot.
:::

Az [automatikus szerepkörök és az üdvözlő üzenet](./features/onboarding.md) nem része a varázslónak: ezeket a `/settings` „**Érkezések**” lapján állíthatod be.

### 🧭 Új telepítővarázsló {#wizard}

Egy új `/setup` varázsló a modullistát vezetett folyamatra cseréli:

- **Szakaszról szakaszra**: Általános (a szerver nyelvével), Érkezések, Védelem és Moderáció, egyszerre egy lépés. Egy **tömör nézet** mindent egyetlen képernyőn összefog, egy kattintásra.
- **Személyre szabott javaslatok**: a szerver méretétől függően, attól, hogy nyilvános-e, közösségi-e, vagy van-e címkéje, a varázsló előre kijelöli az ajánlott védelmeket, és megmondja, miért.
- **Több modul**: az [üdvözlő üzenet](./features/onboarding.md#welcome-message) (a csatornájával), a [Más szerverek](./features/automod.md#servers) szűrő, amely törli a más szerverekre mutató meghívókat, és a [megelőző lassított mód](./features/slowmode.md) ([Prémium](/hu/premium)) a választott csatornán. A [DISCON](./features/discon.md) is el van magyarázva benne: mindig aktív, nem kell semmit telepíteni hozzá.
- **Ellenőrzés az indulás előtt**: jelzi a RaidProtectből hiányzó jogosultságokat és a RaidProtect szerepköre fölött elhelyezett szerepköröket, egy „**Újraellenőrzés**” gombbal.
- **Összegzés** arról, mi jön létre, módosul vagy áll be. A „**Telepítés**” gombig semmi sem lép életbe.
- **Egy már beállított szerver ellenőrzést kap, nem újrakezdést**: a meglévő captcha-panel és a már aktív privátüzenet-zárolás megmarad.
- **És utána**: a [biztonsági audit](./features/audit.md) előnézete zárja a telepítést, gyorsgombokkal a captcha kipróbálásához, az üdvözlő üzenet testreszabásához vagy az összes beállítás megnyitásához. A sikertelen lépést a `/setup` újraindításával lehet folytatni.

## A beállítások módosítása {#settings}

A `/settings` parancs megnyitja a RaidProtect vezérlőpultját. Csak adminisztrátorok használhatják, és ideiglenes üzenetként jelenik meg, amelyet csak te látsz.

### 🔍 A vezérlőpult {#menu}

A beállítások öt lapon találhatók:

- **Általános**: [nyelv](./language.md), [üzenetes parancsok](./guides/prefix.md), [jogosultságok](./guides/prefix.md#permissions), a szerver időzónája és a [szerepkör-hierarchia](#hierarchy).
- **Érkezések**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [fiók minimális kora](./features/onboarding.md#minage), [automatikus szerepkörök](./features/onboarding.md#autorole) és [üdvözlő üzenet](./features/onboarding.md#welcome-message).
- **Védelem**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([képszűrő](./features/scam-images.md), [hivatkozások](./features/automod.md#links), [más szerverek](./features/automod.md#servers) és [fájlkiterjesztések](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [megelőző lassított mód](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx) és [privát üzenetek zárolása](./features/dm-lock.mdx).
- **Moderáció**: [szankciók](./features/sanctions.mdx), [többes fiókok](./features/alt-accounts.md)\*, naplók, [jelentések](./features/reports.md) és [átláthatóság](./features/transparency.md).
- **Eszközök**: [szervercímke-szerepkör](./features/tag-role.md), [csatorna zárolása](./features/channel-lock.md), [szolgálatban szerepkör](./features/moderation.mdx#onduty) és az üzenetek gyorsítótárazása.

\* Az Identity Update része, kísérleti fázisban van, és már elérhető bétában.

Minden sor megmutatja a beállítás jelenlegi értékét és egy gombot: a „**Beállítás**” külön képernyőt nyit meg, a „**Szerkesztés**” beviteli ablakot. Minden módosítás azonnal érvénybe lép.

A `/settings` akkor is megnyílik, ha a RaidProtectnek nincs meg a **Csatornák kezelése** vagy a **Szerepkörök kezelése** jogosultsága. Minden olyan művelet, amelynek szüksége van rájuk („**Hozz létre egyet nekem**”, a captcha bekapcsolása vagy a csatornájának kiválasztása, a HoneyPot, a Jail és a jelentések csatornája), ilyenkor elutasít, és megnevezi a hiányzó jogosultságokat. A captcha képernyőjén a csatornaválasztó, valamint a „**Létrehozás**” és a „**Bekapcsolás**” gomb szürke marad, amíg a RaidProtectnek nincs meg a **Tagok kirúgása** és a **Szerepkörök kezelése** jogosultsága.

Egy frissítés után két hétig **Új** jelvény jelzi az újonnan érkezett beállításokat, a lapjukat pedig addig, amíg meg nem nyitod.

Fedezd fel az alábbi vezérlőpultot, a gombok kattinthatók:

<Settings start="home:arrivals" />

:::info Prémium funkciók
A [Prémiumhoz](/hu/premium) kötött képernyők megtekinthetők maradnak.
:::

### 🕒 Időzóna {#timezone}

Az időzónát a RaidProtect minden olyan tartalomnál használja, amelyet rögzített időpontban tesz közzé, például az [átláthatósági összesítőknél](./features/transparency.md#recaps).

1. Futtasd a `/settings` parancsot.
2. Az „**Általános**” lapon kattints a „**Szerkesztés**” gombra az „**Időzóna**” mellett.
3. Válaszd ki az UTC-eltolásodat, vagy adj meg egy időzóna-azonosítót, például `Europe/Budapest`, hogy a nyári időszámítást automatikusan kezelje.

Beállítás nélkül a szerver UTC szerint működik.

### 🪜 Szerepkör-hierarchia {#hierarchy}

A Discord csak a bot legmagasabb szerepköre alatti szerepköröket engedi kezelni. A RaidProtect fölötti szerepkört nem tudja sem megadni, sem elvenni, és az ilyen szerepkörű tagot sem tudja szankcionálni. A „**Hierarchia**” képernyő számba veszi a helyzetet:

1. Futtasd a `/settings` parancsot.
2. Az „**Általános**” lapon kattints az „**Ellenőrzés**” gombra a „**Hierarchia**” mellett.

<Settings start="hierarchy" />

A képernyő megadja a RaidProtect legmagasabb szerepkörének helyét, majd:

- **Beállítások, amelyek nem működhetnek**: a RaidProtect fölötti szerepkörök, amelyeket neki mégis adnia vagy elvennie kell, például a Jail szerepköre vagy egy automatikus szerepkör, a beállítással együtt, amely használja őket.
- **A RaidProtect fölötti szerepkörök**: mindegyik a tagjainak számával. A RaidProtect ezeket a tagokat nem tudja szankcionálni.
- **Integráció által kezelt szerepkörök**: egy boté, a boostoké vagy egy előfizetésé. Ezeket senki sem adja kézzel; a RaidProtect fölött csak azt akadályozzák meg, hogy szankcionálja az őket viselő tagokat.

A javításhoz nyisd meg a Szerverbeállítások > Szerepkörök részt, húzd a RaidProtect szerepkörét azok fölé a szerepkörök fölé, amelyeket kezelnie kell, majd kattints az „**Újraellenőrzés**” gombra. „**A RaidProtect feljebb vitele**” ezeket a lépéseket idézi fel.

:::info
Egy szerepkört csak a saját legmagasabb szerepköröd alá mozgathatsz, kivéve ha te vagy a szerver tulajdonosa.
:::

### 🔄 Beállítás visszaállítása {#reset}

1. Navigálj a kívánt beállításhoz.
2. Kattints a „**Visszaállítás**” gombra.

A visszaállítás azonnal érvénybe lép, megerősítés nélkül. Csak a visszafordíthatatlan műveletek, például a captcha törlése kérnek megerősítést.

### 🎨 A bot testreszabása <span className="badge-premium">Prémium</span> {#customize}

A vezérlőpult alján lévő „**Testreszabás**” gomb megváltoztatja a RaidProtect megjelenését a szerveredén: becenév, profilkép, banner, betűtípus, effekt és a becenév színei.

<Settings start="customize" />

Az elfogadott képek PNG, JPEG, GIF vagy WebP formátumúak, legfeljebb 10 MB méretig. Ha a Prémium véget ér, a profilkép, a banner és a becenév stílusa visszaáll a RaidProtect alapértelmezettjére; a becenév megmarad.

## Melyik konfiguráció illik a szerveredhez? {#quelle-config}

A `/setup` varázsló már lefedi a lényeget. Ha nulláról indulsz, vagy MI-vel készíted elő a telepítést, keresd meg, mi illik a szerveredhez: minden igény arra a funkcióra mutat, amely megoldja.

- **[Raidek](/hu/learn/discord-raid), fiókhullámok, amelyek egyszerre érkeznek**: az [Auto RaidMode](./features/raid-mode.md) a támadás idejére blokkolja vagy szűri az érkezőket, a [DISCON](./features/discon.md) pedig lehetővé teszi, hogy egyetlen kattintással megerősítsd az egész szervert.
- **[Spam](/hu/learn/spam-discord), reklámok, átverő linkek**: az [anti-spam](./features/anti-spam.mdx) automatikusan szankcionál, a [HoneyPot](./features/honeypot.md) pedig csapdába ejti a spamfiókokat.
- **Tömegesen belépő [botok](/hu/learn/self-bot)**: a [captcha](./features/captcha.md) minden érkezővel bizonyíttatja, hogy ember, a [fiók minimális kora](./features/onboarding.md#minage) pedig kiszűri az előző nap létrehozott fiókokat.
- **Képes átverések** (hamis nyereményjátékok, adathalászat): a [képszűrő](./features/scam-images.md) felismeri és törli őket.
- **[Nuke](/hu/learn/discord-nuke) veszélye vagy feltört stábfiókok**: alkalmazd a [legkisebb jogosultság](/hu/learn/least-privilege) elvét és az [Authentification Managert](./features/authentication-manager.mdx).
- **Egy közösség, amely segíthet a moderálásban**: kapcsold be a [jelentéseket](./features/reports.md).

Ezután állítsd a [szankciókat](./features/sanctions.mdx) (kirúgás, időkorlát, kitiltás, Jail) a szerveredhez.

:::info Beállítási probléma?
Ha problémába ütközöl, nézd meg a [Hibaelhárítás](./guides/malfunctions.md) részt, vagy lépj be a [támogatói szerverünkre](https://raidprotect.bot/discord), ahol segítséget kapsz.
:::
