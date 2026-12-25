---
title: "RaidProtect telepítése Discord-szerverre"
sidebar_label: Telepítés
description: "Telepítsd a RaidProtectet a Discord-szervereden pár perc alatt: a /setup varázsló bekapcsolja az ajánlott védelmeket, a /settings a többit állítja."
keywords: ["telepítés", "bot meghívása", "bot hozzáadása", "beállítás", "kezdő lépések", "első használat"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"RaidProtect telepítése Discord-szerverre","description":"A RaidProtect védelmi bot telepítése és beállítása a /setup és a /settings paranccsal.","step":[{"@type":"HowToStep","position":1,"name":"A /setup elindítása","text":"Írd be a /setup parancsot egy olyan csatornában, ahol a bot aktív, hogy megnyisd a telepítővarázslót."},{"@type":"HowToStep","position":2,"name":"A védelmek kiválasztása","text":"Lépj végig az Általános, Érkezések, Védelem és Moderáció szekciókon. A szervered számára ajánlott védelmek már ki vannak pipálva: igazítsd őket a szükségleteidhez."},{"@type":"HowToStep","position":3,"name":"Az összegzés jóváhagyása","text":"A bot összegzést mutat arról, mit fog létrehozni, módosítani és beállítani. Kattints a „Telepítés” gombra az alkalmazáshoz."},{"@type":"HowToStep","position":4,"name":"Finomhangolás a /settings paranccsal","text":"Használd bármikor a /settings parancsot: a vezérlőpult a beállításokat öt lapon gyűjti össze: Általános, Érkezések, Védelem, Moderálás és Eszközök."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Épp most adtad hozzá a RaidProtectet a Discord-szerveredhez? Két parancs elég a beállításához: a [`/setup`](#install) egyszerre telepíti az ajánlott védelmeket, a [`/settings`](#settings) pedig később bármikor mindent beállíthatsz vele. A bot még nincs a szervereden? Előbb [hívd meg](https://raidprotect.bot/invite).

## <BotIcon name="Info" />Hol kezdd {#etapes}

Egy nulláról induló szerveren ebben a sorrendben haladj:

1. **Ellenőrizd a bot helyét.** A RaidProtectnek **Adminisztrátor** jogosultságra és az adminisztrátorokéval azonos szintű szerepkörre van szüksége: nem tud szankcionálni olyan tagokat, akik [fölötte állnak](#hierarchy).
2. **Indítsd el a [`/setup`](#install) parancsot**, és válaszd ki a telepítendő védelmeket. A RaidProtect létrehozza a naplócsatornát, valamint a szükséges csatornákat és szerepköröket, miután megmutatott egy összegzést.
3. **Állítsd be az érkezéseket** a [`/settings`](#settings) „**Érkezések**” lapján: a [captcha](./features/captcha.md), az [Auto RaidMode](./features/raid-mode.md) és az [új tagok fogadása](./features/onboarding.md).
4. **Állítsd be a szankciókat** a „**Moderálás**” lapon: a [jail és a mute szerepkörök](./features/sanctions.mdx). A RaidProtect [naplócsatornáját](./features/moderation.mdx#logs) az „**Eszközök**” lapon ellenőrizheted.
5. **Állítsd be az [anti-spamet](./features/anti-spam.mdx)** a „**Védelem**” lapon: egy előbeállítás elég az induláshoz.

:::info Discord Közösség
Csak néhány beállításhoz kell a Discord [Közösség módja](./guides/community.md), például az Auto RaidMode meghívótiltásához és a [privátüzenetek lezárásához](./features/dm-lock.mdx). A captcha enélkül is működik.
:::

## <BotIcon name="Succeed" />Védelmek telepítése a /setup paranccsal {#install}

<Command name="/setup" />

A varázsló szekciónként végigvezet. Az utolsó összegzésig semmi nem jön létre és nem módosul, kivéve a nyelvet, amely a kiválasztás pillanatában életbe lép.

### A varázsló követése {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Add ki a `/setup` parancsot. Ha a RaidProtectnek hiányzik valamilyen jogosultsága, vagy ha szerepkörök állnak az övé fölött, a varázsló jelzi. Ha megjelenik az „**Újraellenőrzés**” gomb, javítsd a hibát, majd kattints rá.
2. Lépj végig az **Általános**, **Érkezések**, **Védelem** és **Moderáció** szekciókon a „**Következő**” gombbal. Mindegyikben pipáld ki a kívánt védelmeket. Ha mindent egyetlen képernyőn szeretnél látni, kattints a „**Tömör nézet**” gombra.
3. Kattints a „**Tovább**” gombra a létrehozandó, módosítandó vagy beállítandó elemek összegzéséhez.
4. Kattints a „**Telepítés**” gombra az alkalmazáshoz.

A varázsló már kipipálja a szervered számára ajánlott védelmeket a mérete alapján, aszerint, hogy nyilvános-e, közösségi-e vagy van-e címkéje, és megmondja, miért. Ezt kínálja minden szekció, és ilyen kiindulási beállítással:

| Szekció | Védelem | Kiindulási beállítás |
|---|---|---|
| **Általános** | A szerver [nyelve](./language.md) | A Discord-szervered nyelve |
| | [Üzenetes parancsok](./guides/prefix.md) | `?` előtag |
| **Érkezések** | [Auto RaidMode](./features/raid-mode.md) | 10 tag 10 másodperc alatt |
| | [Captcha](./features/captcha.md) | `#ellenorzes` csatorna és `@Nem ellenőrzött` szerepkör |
| | [Minimális fiókkor](./features/onboarding.md#minage) | 6 óra |
| | [Üdvözlőüzenet](./features/onboarding.md#welcome-message) | A választott csatornában |
| **Védelem** | [Anti-spam](./features/anti-spam.mdx) | Bekapcsolva |
| | [Más szerverek](./features/automod.md#servers) | Törli a más szerverekre mutató meghívókat |
| | [HoneyPot](./features/honeypot.md) | Egy csapdacsatorna |
| | [Megelőző lassú mód](./features/slowmode.md) <PremiumTag /> | A választott csatornán |
| | [Privátüzenetek lezárása](./features/dm-lock.mdx) | Bekapcsolva |
| **Moderáció** | [Jelentések](./features/reports.md) | Bekapcsolva |
| | [Címkeszerepkör](./features/tag-role.md) | `@Tag` szerepkör |

A [DISCON](./features/discon.md) is szerepel a varázslóban magyarázattal: mindig aktív, nincs mit telepíteni. Az [automatikus szerepkörök](./features/onboarding.md#autorole) viszont nincsenek benne: a `/settings` „**Érkezések**” lapján állíthatod be őket.

### Amit a RaidProtect megváltoztat a szervereden {#changes}

A kiválasztott védelmeken túl a telepítés:

- **létrehozza a `#raidprotect-logs` csatornát**, ha még nem létezik, az adminisztrátorok és a bothoz hozzáadó személy számára láthatóan;
- **elveszi az `@everyone` szerepkörtől a veszélyes jogosultságokat**: Adminisztrátor, Tagok kitiltása, Tagok kirúgása, Szerver kezelése, Csatornák, Szerepkörök, Üzenetek, Webhookok és Szálak kezelése, az `@everyone` megemlítése, Tagok időkorlátozása.

A végén a [biztonsági audit](./features/audit.md) előnézete megmutatja, mi javítható még. Gyorsgombokkal kipróbálhatod a captchát, testreszabhatod az üdvözlőüzenetet, vagy megnyithatod az összes beállítást.

### A /setup újraindítása később {#rerun}

A `/setup` újraindítható egy már beállított szerveren, vagy egy sikertelen lépés folytatásához. Az aktív védelmek már ki vannak pipálva, és nem készülnek újra: a meglévő captcha-panel és az már aktív privátüzenet-lezárás megmarad.

:::warning Védelem kikapcsolása
A védelem kipipálásának visszavonása a `/setup` parancsban nem kapcsolja ki. A kikapcsolásához használd a [`/settings`](#settings) parancsot.
:::

## <BotIcon name="Settings" />A konfiguráció módosítása a /settings paranccsal {#settings}

<Command name="/settings" />

Ez a parancs megnyitja a RaidProtect vezérlőpultját egy ideiglenes üzenetben, amelyet csak te látsz.

### A vezérlőpult {#menu}

Fedezd fel alább, a gombok kattinthatók:

<Settings start="home:arrivals" />

Minden sor megmutatja a beállítás jelenlegi értékét és egy gombot: a „**Beállítás**” külön képernyőt nyit meg, a „**Szerkesztés**” beviteli ablakot. Minden módosítás azonnal érvénybe lép.

| Lap | Mit állítasz be rajta |
|---|---|
| **Általános** | [Nyelv](./language.md), [üzenetes parancsok](./guides/prefix.md), [jogosultságok](./guides/prefix.md#permissions), a szerver [időzónája](#timezone) és a [szerepkör-hierarchia](#hierarchy) |
| **Érkezések** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimális fiókkor](./features/onboarding.md#minage), [automatikus szerepkörök](./features/onboarding.md#autorole) és [üdvözlőüzenet](./features/onboarding.md#welcome-message) |
| **Védelem** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([képszűrő](./features/scam-images.md), [hivatkozások](./features/automod.md#links), [más szerverek](./features/automod.md#servers) és [fájlkiterjesztések](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [megelőző lassú mód](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) és [privátüzenetek lezárása](./features/dm-lock.mdx) |
| **Moderálás** | [Szankciók](./features/sanctions.mdx), [moderációs szabályok](./features/sanctions.mdx#escalation), [másodlagos fiókok](./features/alt-accounts.md) (Identity Update, csak Premium szervereknek szóló kísérlet), [szervernaplók](./features/logs.md), [jelentések](./features/reports.md) és [átláthatóság](./features/transparency.md) |
| **Eszközök** | [Mentések](./features/backup.md), [címkeszerepkör](./features/tag-role.md), [csatornazár](./features/channel-lock.md), [szolgálatban szerepkör](./features/moderation.mdx#onduty), [RaidProtect-naplók](./features/moderation.mdx#logs) és az üzenetek gyorsítótárazása |

A [Premiumhoz](/premium) tartozó képernyők megtekinthetők maradnak. Frissítés után az **Új** jelvény két hétig jelzi az újonnan érkezett beállításokat, a lapjukat pedig addig, amíg meg nem nyitod.

<details>
<summary>Egy gomb szürke, vagy egy műveletet elutasít a bot</summary>

A `/settings` akkor is megnyílik, ha a RaidProtectnek nincs meg a **Csatornák kezelése** vagy a **Szerepkörök kezelése** jogosultsága. Minden olyan művelet, amelynek szüksége van rájuk („**Hozz létre egyet nekem**”, a captcha bekapcsolása vagy a csatornájának kiválasztása, a HoneyPot, a jail és a jelentések csatornája), ilyenkor elutasít, és megnevezi a hiányzó jogosultságokat.

A captcha képernyőjén a csatornaválasztó, valamint a „**Létrehozás**” és a „**Bekapcsolás**” gomb szürke marad, amíg a RaidProtectnek nincs meg a **Tagok kirúgása** és a **Szerepkörök kezelése** jogosultsága.

</details>

### Szerepkör-hierarchia {#hierarchy}

A Discord csak a bot legmagasabb szerepköre alatti szerepköröket engedi kezelni. Ha egy szerepkör a RaidProtect fölött áll, a bot nem tudja sem megadni, sem elvenni, sem szankcionálni azt a tagot, aki viseli. A „**Hierarchia**” képernyő megmutatja az érintett szerepköröket:

<SettingsPath to={['Általános', 'Hierarchia']} />

Kattints az „**Ellenőrzés**” gombra.

<Settings start="hierarchy" />

A képernyő megadja a RaidProtect legmagasabb szerepkörének helyét, majd:

- **Beállítások, amelyek nem működhetnek**: a RaidProtect fölötti szerepkörök, amelyeket neki mégis adnia vagy elvennie kell, például a Jail szerepköre vagy egy automatikus szerepkör, a beállítással együtt, amely használja őket.
- **A RaidProtect fölötti szerepkörök**: mindegyik a tagjainak számával. A RaidProtect ezeket a tagokat nem tudja szankcionálni.
- **Integráció által kezelt szerepkörök**: egy boté, boosté vagy előfizetésé. Ezeket senki nem adja meg kézzel; a RaidProtect fölött csak azt akadályozzák meg, hogy szankcionálni tudja az őket viselő tagokat.

**A javításhoz** nyisd meg a Szerverbeállítások > Szerepkörök részt, és húzd a RaidProtect szerepkörét azok fölé a szerepkörök fölé, amelyeket kezelnie kell. Ezután kattints az „**Újraellenőrzés**” gombra. A „**A RaidProtect feljebb vitele**” gomb felidézi ezeket a lépéseket.

:::info
Egy szerepkört csak a saját legmagasabb szerepköröd alá mozgathatsz, kivéve ha te vagy a szerver tulajdonosa.
:::

### Időzóna {#timezone}

<SettingsPath to={['Általános', 'Időzóna']} />

Mindenhez ezt használjuk, amit a RaidProtect rögzített időpontban tesz közzé, például az [átláthatósági összegzésekhez](./features/transparency.md#recaps). Kattints a „**Szerkesztés**” gombra, majd válaszd ki az UTC-eltolásodat, vagy írj be egy időzóna-azonosítót, például `Europe/Paris`, hogy a nyári időszámítást automatikusan kezelje. Beállítás nélkül a szerver UTC-ben van.

### Beállítás visszaállítása {#reset}

Nyisd meg a beállítást a `/settings` parancsban, majd kattints a „**Visszaállítás**” gombra. A beállítás azonnal visszaáll, megerősítés nélkül. Csak a romboló műveletek, például a captcha törlése kérnek megerősítést.

### A bot testreszabása <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

A vezérlőpult alján lévő „**Testreszabás**” gomb megváltoztatja a RaidProtect megjelenését a szerveredén: becenév, profilkép, banner, betűtípus, effekt és a becenév színei.

Az elfogadott képek PNG, JPEG, GIF vagy WebP formátumúak, legfeljebb 10 MB méretűek. Ha a Premium megszűnik, az avatar, a banner és a becenév stílusa visszaáll a RaidProtect alapértelmezésére; a becenév megmarad.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Milyen konfiguráció illik a szerveredhez? {#quelle-config}

A `/setup` varázsló már lefedi a lényeget. A továbblépéshez, vagy ha MI-vel készítenéd elő a telepítést, abból indulj ki, ami aggaszt:

| Problémád | Mit érdemes beállítani |
|---|---|
| [Raidek](/learn/discord-raid): fiókok hullámai, amelyek egyszerre érkeznek | Az [Auto RaidMode](./features/raid-mode.md) a támadás idejére blokkolja vagy szűri az érkezéseket. A [DISCON](./features/discon.md) egy kattintással megerősíti az egész szervert. |
| [Spam](/learn/spam-discord), reklám, átverő linkek | Az [anti-spam](./features/anti-spam.mdx) automatikusan szankcionál. A [HoneyPot](./features/honeypot.md) csapdába ejti a spamfiókokat. |
| Tömegesen csatlakozó [botok](/learn/self-bot) | A [captcha](./features/captcha.md) minden érkezővel bizonyíttatja, hogy ember. A [minimális fiókkor](./features/onboarding.md#minage) kiszűri az előző nap létrehozott fiókokat. |
| Képes átverések (hamis nyereményjátékok, adathalászat) | A [képszűrő](./features/scam-images.md) felismeri és törli őket. |
| [Nuke](/learn/discord-nuke) veszélye vagy meghackelt staff-fiókok | Alkalmazd a [legkisebb jogosultság elvét](/learn/least-privilege), és használd az [Authentication Managert](./features/authentication-manager.mdx). |
| Egy közösség, amely segíthet a moderálásban | Kapcsold be a [jelentéseket](./features/reports.md). |

Ezután állítsd a [szankciókat](./features/sanctions.mdx) (kirúgás, időkorlát, kitiltás, Jail) a szerveredhez.

Beállítási problémád van? Nézd meg a [hibaelhárítást](./guides/malfunctions.md), vagy csatlakozz a [támogatói szerverünkhöz](https://raidprotect.bot/discord).

## Gyakori kérdések {#faq}

### Hogyan adhatom hozzá a RaidProtectet egy Discord-szerverhez?

[Hívd meg a RaidProtectet](https://raidprotect.bot/invite) a hivatalos oldalunkról, add meg neki az Adminisztrátor jogosultságot, majd indítsd el a `/setup` parancsot. A botnak azonos nevű másolatai is léteznek: ne használj más hivatkozást.

### Ki használhatja a /setup és a /settings parancsot?

Mindkét parancs a szerver adminisztrátorainak van fenntartva.

### Miért van szüksége a RaidProtectnek Adminisztrátor jogosultságra?

Ez teszi lehetővé, hogy automatikusan moderálja az összes csatornádat. Az ő szerepkörét is az adminisztrátorokéval azonos szintre helyezd: a Discord nem engedi, hogy olyan tagot szankcionáljon, akinek a szerepköre az övé fölött áll.

### Hogyan kapcsolhatom ki a RaidProtect egy funkcióját?

Nyisd meg a `/settings` parancsot, lépj a funkció lapjára, és kapcsold ki. A `/setup` újraindítása és a védelem kipipálásának visszavonása nem elég.
