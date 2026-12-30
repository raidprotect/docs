---
title: "Discord AutoMod: hivatkozások, szavak és képek szűrése"
heading: "AutoMod: linkek, szavak és képek szűrése"
sidebar_label: Automod
description: "Blokkold a hivatkozásokat, a tiltott szavakat, a meghívókat és az átverős képeket a Discord szervereden a RaidProtectből beállított AutoModdal."
keywords: ["káromkodás", "csúnya szavak", "tiltott szavak", "szűrő", "szó tiltása", "linkek tiltása", "reklám", "Discord meghívók", "anti-link"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Egy [átverős](/learn/discord-scams) hivatkozás, egy sértés vagy egy másik szerverre mutató meghívó bármikor felkerülhet, akkor is, ha épp nincs jelen moderátor. A RaidProtect **Automodja** magától eltávolítja ezeket a tartalmakat, a saját szűrőivel és a **Discord AutoModjának** szűrőivel, egyetlen képernyőn összefogva. Minden szűrőnek saját szankciója van az üzenet szerzőjére.

<InBrief>

- <BotIcon name="Filter" />**Mire jó:** blokkolja a nem kívánt hivatkozásokat, fájlokat, szavakat, meghívókat és neveket.
- <BotIcon name="ScamLens" />**Alapértelmezés:** a [Képek](#images) szűrő aktív. A többit igény szerint kapcsolod be.
- <BotIcon name="Settings" />**Hol állítható be:** <SettingsPath to={['Védelem', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Hogyan működik az Automod? {#working}

Két eszköz neve majdnem ugyanaz:

- **A Discord AutoModja** a Discordba van építve. **Elküldés előtt** blokkolja az üzenetet: senki sem látja. A RaidProtect létrehozza és beállítja a szabályait helyetted.
- **A RaidProtect Automodja** az a képernyő, amely az összes szűrőt egyesíti. Azoknál, amelyeket a Discord nem kínál, a RaidProtect elolvassa az üzenetet, és **közvetlenül elküldés után** törli.

Itt vannak a szűrők, abban a sorrendben, ahogy a képernyő megjeleníti őket:

| Szűrő | Mit céloz | Ki alkalmazza |
| --- | --- | --- |
| [Képek](#images) | Az ismert átverős képek | RaidProtect |
| [Fájlok](#files) | A tiltott kiterjesztések, például a `.exe` | RaidProtect |
| [Hivatkozások](#links) | Minden hivatkozás, vagy csak a veszélyesek | A Discord a blokkoláshoz, a RaidProtect az elemzéshez |
| [Üzenetek](#rules) | A szavak, a regexek és a kész szabályok | A Discord, és a RaidProtect a <PremiumTag /> használatával |
| [Más szerverek](#servers) | A meghívók, a továbbított üzenetek és a szervercímkék | RaidProtect, vagy a Discord, ha minden meghívó el van utasítva |
| [Tagprofilok](#profile) | A problémás nevek | A Discord, és a RaidProtect a <PremiumTag /> használatával |
| [A Discord szűrői](#discord) | A spam, az említésspam és a megjelölt szavak | Discord |

## <BotIcon name="Settings" />Az Automod beállítása {#config}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Automod**” mellett.
4. Kattints a „**Beállítás**” gombra a beállítandó szűrő mellett.

<Settings start="automod" />

Amíg egy szűrő ki van kapcsolva, a képernyője alja jelzi: „**A szűrő ki van kapcsolva**: a fenti szabályok nem érvényesek”, egy „**Bekapcsolás**” gombbal. Ha úgy hagyod el egy módosított szűrő képernyőjét, hogy nem kapcsoltad be, a RaidProtect felajánlja a bekapcsolást, mielőtt továbblépnél (a „**Maradjon kikapcsolva**” van előre kiválasztva).

## <BotIcon name="ScamLens" />Átverős képek {#images}

A **Képek** szűrő **alapból aktív**, beállítás nélkül.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

A ScamLens törli az ismert átverős képeket (kriptoátverések, hamis nyereményjátékok, hamis kaszinóakciók), és szankcionálja a szerzőjüket. Ismerd meg a működését, a szankció kiválasztását és a képkatalógust.

</FeatureCard>

## <BotIcon name="Rules" />Fájlkiterjesztések {#files}

A **Fájlkiterjesztések** szűrő törli azokat a fájlokat, amelyek kiterjesztése tiltott. Letilthatsz bizonyos kiterjesztéseket (tiltólista), vagy csak bizonyosakat engedélyezhetsz (engedélyezőlista), az egész szerveren vagy csatornánként.

- A csapatodat (**Szerver kezelése** vagy **Üzenetek kezelése** jogosultság) soha nem érinti.
- A továbbított üzenet fájljai is számítanak.
- A szál a csatornája szabályait követi.

### Beállítás {#files-config}

<SettingsPath to={['Védelem', 'Automod', 'Fájlok']} />

1. Kapcsold be a szűrőt a jobb felső sarokban lévő kapcsolóval.
2. Az „**Az egész szerver**” alatt válassz módot: „**Kikapcsolva**”, „**Tiltólista**” vagy „**Engedélyezőlista**”.
3. Jelölj be **csoportokat**: Futtatható fájlok, Képek, Videók, Hang, Archívumok, Dokumentumok.
4. Szükség esetén add meg további kiterjesztéseket vesszővel elválasztva, például `exe, msi`. A pont elhagyható.

Egy szabály legfeljebb 50 szabad kiterjesztést fogad el, a csoportokon felül.

<Settings start="files" />

:::warning
A kiterjesztés nélküli engedélyezőlista egyetlen fájlt sem fogad el: minden elküldött fájl törlődik.
:::

### Csatornánkénti és kategóriánkénti szabályok {#files-channels}

A „**Csatorna hozzáadása, módosítása vagy eltávolítása**” választó mindenre jó:

- **Szabály hozzáadása**: válaszd a „**Csatorna hozzáadása**” lehetőséget, majd egy csatornát, szálat vagy kategóriát. A kategóriaszabály az összes csatornájára érvényes.
- **Szabály módosítása**: válassz egy már beállított csatornát.
- **Szabály eltávolítása**: válaszd a „**Törlés**” módot.

A szabályok összeadódnak: az a kiterjesztés, amelyet egyetlen szabály sem nevez meg, minden szabályon átmegy. Ha több szabály ugyanazt a kiterjesztést nevezi meg, **a legpontosabb** dönt: csatorna, majd kategória, majd szerver. Például egy csatornában engedélyezett `.exe` átmegy a szerver tiltólistája ellenére.

| | Ingyenes | <PremiumTag /> |
|---|---|---|
| **Csatornánkénti szabályok** | 1 (az első beállított csatorna) | 20 csatorna vagy kategória |
| **Kategóriaszabály** | Nem | Igen |

Premium nélkül a többletszabályok megmaradnak, de inaktívak.

### Sérült fájlok {#files-disguised}

Egy fájl, amelyet átneveztek, hogy képnek vagy videónak adja ki magát (egy `.png`-re átnevezett `.exe`), felismerhető: a Discord nem tudja valódi képként olvasni.

Az engedélyezőlista ezt mindig elutasítja. A „**A sérült fájlok mindig elutasítva**” beállítás az összes csatornában törli is, engedélyezőlista nélkül is.

### Szankció {#files-sanction}

Minden elutasított fájl törlődik az üzenetével együtt. A „**A törölt üzenetek szankciója**” mezőben válassz mellé szankciót a szerzőjének, vagy a „**Csak az üzenet törlése**” lehetőséget. A szankció tagonként és percenként legfeljebb egyszer lép életbe.

Minden törölt üzenet bekerül a [moderációs naplóidba](./moderation.mdx#logs), az érintett fájllal, csatornával és kiterjesztéssel. A szankciók a [szankciók előzményeiben](./sanctions.mdx) jelennek meg az „Elutasított kiterjesztésű fájl” indokkal.

### Kivételek {#files-ignored}

A képernyő alján kattints a „**Szerkesztés**” gombra a „**Kivételek**” mellett, hogy kiválaszd azokat a szerepköröket és tagokat, akiknek a fájljai mindig átmennek, választónként legfeljebb 25-öt. Egy csatornának inkább adj [saját szabályt](#files-channels).

## <BotIcon name="Search" />Hivatkozások {#links}

A **Hivatkozások** képernyő összefog mindent, ami az üzenetekben közzétett hivatkozásokat érinti. Két módszer van:

- **[Hivatkozások blokkolása](#links-block)**: minden hivatkozás el van utasítva, kivéve azokat, amelyeket engedélyezel.
- **[Hivatkozások elemzése](#links-scan)**: a hivatkozások átmennek, és a RaidProtect csak a problémásakat törli.

Mindkettőt bekapcsolhatod: az elemzés ilyenkor azt ellenőrzi, amit a blokkolás átenged (mentesített szerepkörök és csatornák, engedélyezett domainek). Egyetlen [engedélyezett domainek](#links-domains) listája érvényes mindkettőre.

<SettingsPath to={['Védelem', 'Automod', 'Hivatkozások']} />

<Settings start="links" />

### Hivatkozások blokkolása {#links-block}

A Discord elküldés előtt elutasít minden hivatkozást tartalmazó üzenetet, kivéve az [engedélyezett domainjeidre](#links-domains) és a [GIF-oldalakra](#links-gifs) mutatókat.

Ez az Üzenetek „**Hivatkozások**” [kész szabálya](#rules-catalog): ugyanazok a beállításai (kivételek, üzenet a szerzőnek, szankció), és akkor megy át a Discordhoz, amikor a „**Mentés**” gombra kattintasz.

#### GIF {#links-gifs}

A Discordban kiválasztott GIF valójában egy hivatkozás. A szabály ezért átengedi a **Tenor**, a **Klipy**, a **Giphy** és az **Imgur** oldalt. Ha valamelyiket blokkolni szeretnéd, vedd ki a jelölését az „**Engedélyezett GIF- és képoldalak**” mezőben, majd ments.

### Hivatkozások elemzése {#links-scan}

A RaidProtect minden közzétett hivatkozást a célállomásáig követ, akkor is, ha rövidített vagy `https://` nélkül írták, és összeveti a rosszindulatú oldalak listáival. A módosított üzeneteket is ellenőrzi. Az elemzés alapértelmezés szerint ki van kapcsolva.

<SettingsPath to={['Védelem', 'Automod', 'Hivatkozások', 'Hivatkozások elemzése']} />

1. Kapcsold be az elemzést a jobb felső sarokban lévő kapcsolóval.
2. A „**Törölt hivatkozások**” alatt jelöld be, mit töröljön a RaidProtect.
3. A „**Művelet**” alatt válaszd ki, mi történjen utána.

<Settings start="linkScan" />

| Hivatkozástípus | Mit tartalmaz | Kezdetben |
| --- | --- | --- |
| **Veszélyes hivatkozások** | Adathalászat, átverés, vírus vagy IP-logger, amely rögzíti a tagok IP-címét. | Törlődnek |
| **Gyanús hivatkozások** | Ismert oldalt utánoznak, vagy szokatlanul irányítanak át. Bizonyíték nélkül: az oldal lehet tisztességes. | Jelzve |
| **Felnőtteknek szóló oldalak** | Pornográfia és erotikus tartalmak. | Átmennek |
| **Sokkoló oldalak (gore)** | Valódi erőszak, sérülések. | Átmennek |
| **Szerencsejáték** <PremiumTag /> | Kaszinók és online fogadás. | Átmennek |
| **Társkereső oldalak** <PremiumTag /> | Tinder, Badoo, Meetic és más társkereső oldalak. | Átmennek |
| **Kalózkodás** <PremiumTag /> | Illegálisan megosztott filmek, sorozatok, játékok és szoftverek. | Átmennek |
| **Rövidített hivatkozások és átirányítások** <PremiumTag /> | bit.ly és mások, vagy egy másik oldalra vezető hivatkozás. | Átmennek |

- Az a veszélyes vagy gyanús hivatkozás, amelynek **kiveszed a jelölését**, továbbra is jelezve lesz a csapatodnak.
- A felnőtteknek szóló és a sokkoló oldalak a **18+ csatornákban** továbbra is engedélyezettek.
- A **rövidített hivatkozást** mindig követi: ha veszélyes oldalra vezet, veszélyes hivatkozásként kezeli, Premium nélkül is.

### Művelet {#links-action}

A művelet minden bejelölt hivatkozásra érvényes:

- „**Csak az üzenet törlése**”: az üzenet eltűnik, szankció nélkül.
- „**Törlés és riasztás küldése**”: az üzenet eltűnik, és a csapatod a [riasztásból](#links-alerts) választ szankciót.
- **Egy szankció**: az üzenet eltűnik, és a szerzőjét automatikusan szankcionálja, a választott időtartammal. Egy tag percenként legfeljebb egy szankciót kap.

A törölt üzenet szerzőjét a csatornában egy rövid üzenet értesíti, amely 8 másodperc után törlődik. Ezt a „**Riasztások**” résznél kapcsolhatod ki.

### Riasztások {#links-alerts}

Minden riasztás egy [jelentés](./reports.md): megmutatja a hivatkozást, a címet, ahová vezet, és az okot. A csapatod átveszi, majd:

- választhat szankciót;
- törölheti az üzenetet az „**Üzenet törlése**” gombbal (**Üzenetek kezelése** jogosultság);
- a jövőben átengedheti az oldalt a „**Domain engedélyezése**” gombbal (**Szerver kezelése** jogosultság).

A riasztások a [jelentéscsatornádba](./reports.md#config-channel) érkeznek, vagy ha nincs ilyen, a moderációs naplóidba. Kattints a „**Szerkesztés**” gombra a „**Riasztások**” mellett, ha másik csatornát vagy megemlítendő szerepkört választanál, vagy ha senkit sem szeretnél megemlíteni. Megemlítés legfeljebb 5 percenként történik.

### Engedélyezett domainek {#links-domains}

Ugyanaz a lista érvényes a blokkolásra és az elemzésre, aldomainekkel együtt. A domaineket így írd: `pelda.hu`, soronként egyet vagy vesszővel elválasztva. Minden módosítás azonnal érvénybe lép.

Az elemzés soha nem töröl engedélyezett domaint, de figyel rá:

- ha szerepel egy rosszindulatú oldalakat tartalmazó listán, riasztást kapsz;
- ha másik oldalra irányít át, a célállomást ellenőrzi.

**Korlátok:** 25 domain, 100 a <PremiumTag /> használatával.

### Meghívók {#links-invites}

A Discord meghívók a [Más szerverek](#servers) alatt állíthatók be, a Hivatkozások képernyő pedig megmutatja, mi történik velük. Amikor a „**Hivatkozások blokkolása**” aktív:

- ha a Más szerverek lista alapján válogatja őket, a blokkolás átengedi őket, és a listáid döntenek;
- egyébként ugyanúgy blokkolva vannak, mint a többi hivatkozás.

A Hivatkozások szabály „**A meghívókat is blokkolja**” beállítása mindet elutasítja, még azokat is, amelyeket a listáid elfogadnak.

### Hivatkozás tesztelése {#links-test}

Az elemzés képernyőjének alján kattints a „**Hivatkozás tesztelése**” gombra, és illeszd be a címet: a RaidProtect követi, és megmondja, mit tenne vele, bármit törölne.

### Kivételek {#links-ignored}

Alapértelmezés szerint az elemzés sem a csapatodat (**Szerver kezelése** vagy **Üzenetek kezelése** jogosultság), sem a botokat nem ellenőrzi. A „**Kivételek**” alatt:

- bevonhatod őket, a szerver tulajdonosát kivéve;
- kiválaszthatsz csatornákat, szerepköröket és tagokat, akiknek a hivatkozásai mindig átmennek.

A botot soha nem szankcionálja, csak az üzenetét törli.

### Speciális beállítások <span className="badge-premium">Premium</span> {#links-advanced}

A <PremiumTag /> használatával minden hivatkozástípusnak saját művelete van: jelzés, törlés, törlés és riasztás, vagy törlés és szankció. A 18+ csatornákban engedélyezett témákat is te választod.

## <BotIcon name="Custom" />Üzenetek {#rules}

Az **Üzenetek** szabályok szavakat, regexeket (szövegmintákat) vagy a RaidProtect [kész szabályait](#rules-catalog) blokkolják. A [Discord szűrőihez](#discord) hasonlóan a Discord AutoModján keresztül mennek: az üzenet elküldés előtt blokkolódik.

A Discord csak **6 szószabályt fogad el szerverenként**. A RaidProtect ide rendezi az összes szabályodat, legfeljebb **25 szabályig**. A „**Hely a Discordnál**” megmutatja, hány van használatban a 6-ból, beleértve más adminisztrátorok vagy más botok szabályait is. A <PremiumTag /> használatával a RaidProtect [maga alkalmazza](#rules-raidprotect) azokat a szabályokat, amelyek nem férnek el.

<SettingsPath to={['Védelem', 'Automod', 'Üzenetek']} />

<Settings start="contentRules" />

### Szabály hozzáadása {#rules-add}

Válaszd ki a szabály típusát a „**Szabály hozzáadása…**” menüben:

| Típus | Mit blokkol a szabály |
| --- | --- |
| **Szólista** | Azok az üzenetek, amelyek tartalmazzák valamelyik szót vagy kifejezést, soronként egyet. |
| **Regex** | Azok az üzenetek, amelyekben valamelyik regex egyezést talál, soronként egy regex. Gyakorlottaknak: egy rosszul megírt regex hétköznapi üzeneteket is blokkol. |
| **Említések** | A tagok és szerepkörök üzenetben írt említései: az összes, a kiválasztottak kivételével, vagy csak a kiválasztottak. |
| **Kész szabály** | Lásd: [Kész szabályok](#rules-catalog). |

- **Joker karakterek:** a `szó*` blokkolja, ami „szó”-val kezdődik, a `*szó*` mindent, ami tartalmazza.
- **Szavak és regexek együtt:** egy szószabály regexeket is kaphat, és fordítva. A képernyőjén van egy „**Blokkolt szavak**” és egy „**Regex**” sor, és az üzenetet blokkolja, amint bármelyik talál valamit.
- **Említések:** a válasz pingje mindig átmegy, az `@everyone` és az `@here` pedig nem érintett.
- **Példa:** ajánlott megadni egy blokkolandó üzenetet az [ellenőrzésekhez](#rules-checks).

Ha 25 üzenetszabály fölé mennél, törölj egyet, hogy újat adhass hozzá.

<details>
<summary>A szabályok korlátai és a regex szintaxisa</summary>

| Elem | Korlát |
| --- | --- |
| **Blokkolt szavak** | 1000 szabályonként, egyenként legfeljebb 60 karakter |
| **Regex** | 10 szabályonként, egyenként legfeljebb 260 karakter |
| **Egy Említések szabály tagjai és szerepkörei** | 25 tag és 25 szerepkör |
| **Engedélyezett szavak** | 100 szabályonként, egyenként legfeljebb 60 karakter |
| **Kivételek** | 25 szerepkör és 25 csatorna vagy kategória |
| **Példák** | 10 blokkolandó és 10 átengedendő üzenet |

A regexeket a Discord (Rust) dialektusában kell írni: előre vagy hátra néző állítások és visszahivatkozások nélkül. Próbáld ki őket először a [regex101](https://regex101.com/?flavor=rust) oldalon. A Discord által elutasított regexet mentés előtt jelezzük, a problémás részlettel.

</details>

### Kész szabályok {#rules-catalog}

A RaidProtect megírja és karbantartja ezeket a szabályokat helyetted:

| Szabály | Mit blokkol |
| --- | --- |
| **Natív emojik** | A Unicode-emojikat (😀, 🎉…), a zászlókkal együtt. A szerverek egyéni emojijai átmennek, ahogy azok is, amelyeket az „**Engedélyezett emojik**” közé felveszel. |
| **Engedélyezett ábécék** | A kiválasztottaktól eltérő ábécével írt üzeneteket (latin, cirill, görög, héber, arab, koreai, japán, kínai, thai, indiai). A számok, az írásjelek és az emojik mindig átmennek. |
| **Zalgo** | Az egymásra halmozott ékezetekkel túlterhelt szöveget, amely átlóg a szomszédos üzenetekre. |
| **Láthatatlan karakterek** | A láthatatlan szóközöket, amelyekkel a szűrőket kerülik meg vagy üres üzeneteket küldenek. |
| **Hivatkozások** | A hivatkozást tartalmazó üzenetek, beleértve a rejtett hivatkozásokat és a `https://` nélkül írt hivatkozásokat is az átverések által leggyakrabban használt domainvégződésekre (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Meghívók** | Az összes Discord meghívó, kivéve a szervered egyéni címét. |
| **Formázás** | A kiválasztott formázás: nagy címsorok, kis szöveg, idézetek, listák, kódblokkok, spoilerek, rejtett hivatkozások. |

Ezek közül kettő az Automod más részein is bekapcsolható:

- **Hivatkozások**, a [Hivatkozások](#links-block) képernyőről. Követi az [engedélyezett domainjeidet](#links-domains), és átengedi a [GIF-eket](#links-gifs), hacsak ki nem veszed az oldaluk jelölését.
- **Meghívók**, a [Más szerverek](#servers-working) „**Mind elutasítva**” módjával.

Amikor egy szabálynak új verziója van, a „**Verzió**” sora jelzi. Premium nélkül kattints a „**Frissítés**” gombra. A <PremiumTag /> használatával magától átáll a legújabb verzióra.

### Egy szabály beállításai {#rules-settings}

Kattints egy szabályra a „**Szabály szerkesztése…**” menüben a beállításához:

| Beállítás | Hatás |
| --- | --- |
| „**Engedélyezett szavak & Kivételek**” | A szavak, szerepkörök és csatornák, amelyeket a szabály átenged. |
| „**Név, üzenet és indok**” | A szabály neve, a blokkolt üzenet szerzőjének a Discord üzenete helyett megjelenő üzenet, és a szankciókhoz csatolt indok. |
| „**Szankció**” | A RaidProtect-szankció, amely akkor kerül kiszabásra, amikor a szabály blokkol egy üzenetet. Az új szabály 10 perces időkorláttal indul. A „**Nincs, csak az üzenet blokkolása**” nem szankcionál. |
| „**Példák**” | Üzenetek, amelyeket a szabálynak blokkolnia kell, és más, hasonló üzenetek, amelyeket át kell engednie. Ha egy átengedendő üzenetet blokkol, a képernyő megnevezi a problémás szót vagy regexet. |

- **Engedélyezett szavak:** soha nem váltják ki a szabályt, még ha blokkolt szót tartalmaznak is. A `*` joker karakterek használhatók. A Zalgo, a Láthatatlan karakterek és a Formázás szabályoknak nincs ilyenük.
- **Kivételek:** válassz szerepköröket és csatornákat vagy kategóriákat, mindegyikből legfeljebb 25-öt. Egy kategória az összes csatornáját lefedi. Egyetlen tagot nem lehet kivenni. A Discord szabályonként 20 szerepkört fogad el: afölött a szabályt [a RaidProtectnek kell alkalmaznia](#rules-raidprotect).
- **Szabályra szabott üzenet:** a Discord 6 szabályából egyet költ, amelyen csak az ugyanazt az üzenetet használó szabályok osztoznak.
- **Több szabály ugyanarra az üzenetre:** a legsúlyosabb szankció érvényes.

### Hol van alkalmazva egy szabály {#rules-placement}

A szabály leírása alatt egy sor megmondja:

- „**Discord, „Üzenetek” szabály**”: a Discord alkalmazza.
- „**RaidProtect**”: a RaidProtect alkalmazza, a <PremiumTag /> használatával.
- „**Nincs alkalmazva**”, az okkal együtt: a Discord 6 szabálya betelt, túl sok a kivétel, vagy a Discord által nem olvasható minta.

Amikor a Discord 6 szabálya betelt, a helyek a legrégebbi szabályoké. Premium nélkül a lista jelzi: kapcsolj ki egy szabályt, amely várhat, és a helye mentéskor a következőre száll.

### A RaidProtect által alkalmazott szabályok <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

A szabályt, amely nem fér el a Discordnál, a RaidProtect alkalmazza, ugyanazokkal a szavakkal, kivételekkel és szankcióval. Ez akkor áll fenn, ha:

- a Discord 6 szószabálya betelt;
- a szabály több mint 20 szerepkört mentesít;
- a Discord nem tudja olvasni a mintáját;
- egy [profilszabálynak](#profile-raidprotect) saját kivételei vannak, vagy a szerver profilszabálya egy adminisztrátoré vagy egy másik boté.

A Discord még elküldés előtt blokkolja az üzenetet. A RaidProtect viszont közvetlenül utána törli, és a módosított üzeneteket is ellenőrzi. Az **Adminisztrátor** vagy a **Szerver kezelése** jogosultsággal rendelkező tagokra a szabályok soha nem vonatkoznak, ahogy a Discordnál sem.

A lista tetején lévő „**Futtatási keret**” megmutatja, mennyit használnak fel már ezek a szabályok. Az a szabály, amely túllépné, el lesz utasítva: egyszerűsítsd, vagy kapcsolj ki egy másikat. Ha egy szabály túl nehézzé válik az ellenőrzéshez, a RaidProtect leállítja, és a képernyője jelzi: módosítsd a mintáját az újraindításhoz.

Ha a szerver elveszíti a Premiumot, ezek a szabályok megmaradnak, de már nem lesznek alkalmazva.

</PremiumCard>

### Ellenőrzések mentés előtt {#rules-checks}

Mentés előtt a RaidProtect minden szabályt tesztel:

- **A példáidon**, minden módosításkor: blokkolnia kell a blokkolandó üzeneteket, és át kell engednie a többit.
- **Hétköznapi üzeneteken és neveken**, több nyelven. Ha jelentős részüket blokkolná, a RaidProtect példákkal figyelmeztet, és egy határ fölött megtagadja a mentést.
- **A többi szabállyal szemben**: az a szabály, amely minden üzenetet blokkolna, vagy amely már létezik kétszer, el lesz utasítva.

A javítandó szabály megakadályozza a mentést: a képernyő megmondja, melyik és miért.

### Mentés {#rules-save}

A módosításaid függőben maradnak, amíg a „**Mentés**” gombra nem kattintasz: ekkor egyszerre mennek a Discordhoz. A „**Módosítások elvetése**” visszaállítja az utolsó mentett verziót. Az Automod képernyője emlékeztet a nem mentett módosításokra, és arra, hogy ki végezte őket.

:::warning
A RaidProtectnek szüksége van a **Szerver kezelése** jogosultságra az AutoMod-szabályai létrehozásához, és a **Tagok időkorlátozása** jogosultságra az időkorlátok kiszabásához.
:::

### Más adminisztrátorok szabályai {#rules-adopt}

A RaidProtect nem módosítja az adminisztrátorok vagy más botok által létrehozott szószabályokat. Ezek a „**Más adminisztrátorok szabályai**” alatt jelennek meg.

Válassz egyet a „**Szabály átvétele…**” menüben, hogy a RaidProtectből kezeld: egyetlen szabály lesz belőle a szavaival, regexeivel, kivételeivel és üzenetével, az eredetit pedig törli, miután a RaidProtect szabályai létrejöttek.

Ha egy átvett szabály nem talál helyet a Discordnál, a képernyő jelzi, hogy az eredeti pótlás nélkül törlődik: csinálj neki helyet, vagy vedd ki, hogy megtartsd az eredetit.

## <BotIcon name="Invite" />Más szerverek {#servers}

A **Más szerverek** szűrő azt ellenőrzi, ami más Discord-szerverekre mutat: a **meghívókat**, a **továbbított üzeneteket**, a **csatornahivatkozásokat** és az **eseményhivatkozásokat**, valamint a tagjaid által megjelenített **szervercímkéket**. Megállítja a vadreklámozást, valamint a versengő vagy rosszindulatú szervereket, a partnereidet pedig nem érinti.

### Hogyan működik? {#servers-working}

Három viselkedés állítható külön:

| Viselkedés | Mi történik elutasítás esetén |
|---|---|
| **Meghívó** | A meghívót tartalmazó üzenet törlődik. |
| **Továbbított üzenet vagy csatornahivatkozás** | Az arról a szerverről továbbított üzenet, vagy a csatornáira vagy eseményeire mutató hivatkozást tartalmazó üzenet törlődik. |
| **Megjelenített szervercímke** | A tag **karanténba** kerül a [Jail szerepkörrel](./sanctions.mdx#jail). A karantén megszűnik, amint eltávolítja a címkét. |

Mindegyik az egyik módot követi:

| Mód | Hatás |
|---|---|
| „**Kikapcsolva**” | Semmit sem szűr. |
| „**Tiltólista**” | A listán lévő szerverek el vannak utasítva, a többi átmegy. |
| „**Engedélyezőlista**” | Csak a listán lévő szerverek mennek át, az összes többi el van utasítva. |
| „**Mind elutasítva**”, csak a meghívókra | A Discord elküldés előtt minden meghívót elutasít, a listáidtól függetlenül. Ez az „**Meghívók**” [kész szabály](#rules-catalog). |

**Mit olvas.** A `ptb.` és `canary.` meghívólinkek is számítanak. Az embedbe, komponensbe vagy továbbított üzenetbe rejtett meghívókat is elolvassa, akárcsak az utólag módosított üzeneteket.

**Ami mindig átmegy.** A saját szervered, bármelyik meghívójával, valamint a RaidProtect szervereinek meghívói és címkéi. A csapatodat (**Szerver kezelése** vagy **Üzenetek kezelése** jogosultság) soha nem érinti.

### Beállítás {#servers-config}

<SettingsPath to={['Védelem', 'Automod', 'Más szerverek']} />

Kapcsold be a szűrőt a jobb felső sarokban lévő kapcsolóval, majd válassz módot minden viselkedéshez.

<Settings start="serverRefs" />

:::tip
Ha csak a partnereid meghívóit akarod engedélyezni, állítsd a „**Meghívó**” módot „**Engedélyezőlista**” állásra, és vedd fel a partnereidet az engedélyezőlistára. Az üres engedélyezőlista minden más szerverre mutató meghívót elutasít.
:::

### Szerverlisták {#servers-lists}

<SettingsPath to={['Védelem', 'Automod', 'Más szerverek', 'Listák']} />

Ez a képernyő fentről lefelé összefogja a tiltólistát és két [kapcsolóját](#servers-switches), az engedélyezőlistát és két kapcsolóját, majd a [barát- és csoportmeghívókat](#servers-private). Minden listának saját választója van, „**Tiltólista**” és „**Engedélyezőlista**”, a benne lévő szerverek számával.

1. A lista választójában válaszd a „**Szerverek hozzáadása**” lehetőséget.
2. Illessz be egy vagy több még érvényes meghívót (pl. `discord.gg/pelda`), vesszővel, szóközzel vagy új sorral elválasztva.

A RaidProtect kiolvassa belőlük az egyes szerverek nevét és azonosítóját. Egyedül az azonosítót nem fogadja el. Az érvénytelen vagy lejárt meghívót jelzi, a többit nem akadályozza. Az a szerver, amely már a másik listán van, listát vált.

Szerverek eltávolításához jelöld ki őket a listájuk választójában.

**Korlátok:** 25 szerver listánként, 50 listánként a <PremiumTag /> használatával. Egy második választó mutatja a lista folytatását 25 szerver fölött. Premium nélkül szürke, és a 25 további helyet jelzi. Az a szerver, amely visszaáll ingyenesre, megtartja a bejegyzéseit.

#### A listák kapcsolói {#servers-switches}

Négy kapcsoló egészíti ki a listákat anélkül, hogy helyet foglalnának bennük. Mindegyik úgy olvasandó, mint a listája egy bejegyzése: a „**Felvétel**” hozzáadja, az „**Eltávolítás**” kiveszi.

| Kapcsoló | Lista | Hatás a meghívókra |
|---|---|---|
| „**18+ szerverek**” | Tiltó | Elutasítja a Discord által 18+-nak jelölt szerverre mutatókat. |
| „**1 000 tagnál kisebb szerverek**” | Tiltó | Elutasítja a kis szerverekre mutatókat. |
| „**Hitelesített szerverek**” | Engedélyező | Elfogadja a Discord által hitelesített szerverre (márkák, kiadók, alkotók) mutatókat, valamint a Discord hivatalos szervereit, például a Discord Town Hallt és a Discord Developerst. |
| „**10 000 tagnál nagyobb szerverek**” | Engedélyező | Elfogadja a nagy szerverekre mutatókat. |

A tiltólista kapcsolói csak akkor működnek, ha a „**Meghívó**” tiltólistán van, az engedélyezőlistáé pedig csak akkor, ha engedélyezőlistán. A hatástalan kapcsoló jelzi ezt a neve alatt.

A továbbított üzenetek, csatornahivatkozások és címkék csak a szerver azonosítóját hordozzák: a taglétszám-küszöbök és a 18+ jelölés nem vonatkozik rájuk. A hitelesített szerverek viszont az engedélyezőlistán beállított többi viselkedésre is érvényesek.

A <PremiumTag /> használatával a két taglétszám-küszöb testre szabható: a „**Beállítás**” gomb a „**Felvétel**” helyére lép, és egy ablakot nyit, ahol bejelölöd a kapcsolót, és megadod a tagok számát (legfeljebb 1 000 000). Üresen hagyva a küszöb visszatér az alapértékére: 1000 a kis, 10 000 a nagy szervereknél.

#### Barát- és csoportmeghívók <span className="badge-premium">Premium</span> {#servers-private}

A barát- vagy privát csoportmeghívó nem vezet semmilyen szerverre. A listák képernyőjének alján a „**Barát- és privátcsoport-meghívók**” választó külön szabályozza a sorsukat, amint a „**Meghívó**” mód nem „**Kikapcsolva**”:

- „**A lista követése**” *(alapértelmezett)*: tiltólistánál átmennek, engedélyezőlistánál törlődnek.
- „**Mindig engedélyezett**”: elfogadva, bármelyik lista esetén.
- „**Mindig törölve**”: törölve, bármelyik lista esetén.

Premium nélkül mindig a listát követik.

### Szankció {#servers-sanction}

Minden elutasított üzenet törlődik. A „**A törölt üzenetek szankciója**” mezőben válassz mellé szankciót a szerzőjének, vagy a „**Csak az üzenet törlése**” lehetőséget. Időkorlát, Jail vagy kitiltás esetén válaszd ki az időtartamát is.

A szankció tagonként és percenként legfeljebb egyszer lép életbe: aki több meghívót másol be egymás után, azt csak egyszer szankcionálja.

Ha a [Discord AutoModja](./anti-spam.mdx#automod) már blokkolta az üzenetet, nincs mit törölni: a saját szankciónkat csak akkor alkalmazzuk, ha súlyosabb a Discordénál.

### Kivételek {#servers-ignored}

A „**Kivételek**” képernyő összefogja, amit a szűrő mindig átenged, választónként legfeljebb 25-öt. Az érintett üzeneteket nem törli és nem szankcionálja:

- „**Figyelmen kívül hagyott csatornák és kategóriák**”: ezeknek a csatornáknak, szálaiknak és a kategóriák csatornáinak minden üzenete. Például a partnerségi csatornád. Hirdetési csatornák és fórumok is választhatók.
- „**Figyelmen kívül hagyott szerepkörök**”: az ilyen szerepkört viselő tag minden üzenete.
- „**Figyelmen kívül hagyott tagok**”: ezeknek a tagoknak minden üzenete. Hasznos egy csapattagnak, aki a partnereid meghívóit posztolja, anélkül hogy megvan az Üzenetek kezelése jogosultsága.

A megjelenített **szervercímke** ellenőrzése a figyelmen kívül hagyott csatornákban is aktív marad: a tagot célozza, nem azt a csatornát, ahová ír.

### Naplók {#servers-logs}

Minden szankció és minden karantén bekerül a [moderációs naplóidba](./moderation.mdx#logs), az érintett szerverrel és csatornával. A szankció nélkül törölt üzenet („**Csak az üzenet törlése**”) is bekerül.

A szankciók a [szankciók előzményeiben](./sanctions.mdx) jelennek meg, ezen indokok egyikével:

- „Szerverre mutató meghívó elutasítva”;
- „Baráti vagy csoportos meghívó elutasítva” <PremiumTag />;
- „Továbbított üzenet vagy csatornahivatkozás egy elutasított szerverről”;
- „Szervercímke elutasítva”.

## <BotIcon name="User" />Tagprofilok {#profile}

A **Tagprofilok** szabályok felkutatják a problémás neveket: szimbólumok, amelyekkel a taglista elejére kerülnének, stilizált betűk, más ábécék, vagy a választott szavak és regexek.

A tagot **a Discord karanténba teszi**: amíg a neve egyezik, nem írhat, nem reagálhat, és nem csatlakozhat hangcsatornához. A karantén megszűnik, amint megváltoztatja a nevét.

A Discord csak **szerverenként egy profilszabályt** fogad el, legfeljebb 10 regexszel és 1000 szóval. A RaidProtect ide rendezi az összes profilszabályodat, legfeljebb **10 szabályig**: „**A Discord profilszabálya**” megmutatja a használt helyet. A <PremiumTag /> használatával a RaidProtect [maga alkalmazza](#profile-raidprotect) azokat, amelyek nem férnek el.

<SettingsPath to={['Védelem', 'Automod', 'Tagprofilok']} />

<Settings start="profileRules" />

### Szabály hozzáadása {#profile-add}

Válaszd ki a szabály típusát a „**Szabály hozzáadása…**” menüben:

| Típus | Mit szúr ki a szabály |
| --- | --- |
| **Szólista** | Azokat a neveket, amelyek tartalmazzák valamelyik szót. Ugyanazok a korlátok és ugyanazok a helyettesítő karakterek, mint az [üzeneteknél](#rules-add). |
| **Regex** | Azokat a neveket, amelyekben valamelyik regex egyezést talál. Legfeljebb 10, a Discord dialektusában. |
| **Hoisting** | Azokat a neveket, amelyek szimbólummal (`!`, `.`, `(`…) kezdődnek, hogy a taglista elejére kerüljenek. |
| **Speciális karakterek a névben** | A stilizált betűs neveket (𝓐, Ⓐ, Ａ, ᴀ), amelyek kicsúsznak a keresésből és a szűrők alól. |
| **Engedélyezett ábécék a névben** | Azokat a neveket, amelyek a kiválasztottaktól eltérő ábécével íródtak (latin, cirill, görög, héber, arab, koreai, japán, kínai, thai, indiai). A számok, az írásjelek és az emojik mindig átmennek. |

Az utolsó három kész szabály, amelyet a RaidProtect ugyanúgy karbantart, mint az [üzenetekét](#rules-catalog).

### Mentesített szerepkörök és átnevezési szerepkör {#profile-common}

Két beállítás érvényes az összes profilszabályodra. A „**Tagprofilok**” képernyő tetején választhatók ki:

| Beállítás | Hatás |
| --- | --- |
| „**Kivett szerepkörök**” | Tagjaikat a nevük miatt soha nem teszik karanténba. Legfeljebb 20 szerepkör. |
| „**Átnevezési szerepkör**” | A karanténba tett tagok kapják meg, és a nevük kijavításakor azonnal visszavonódik. A **Becenév megváltoztatása** jogosultsággal maguk javíthatják ki a nevüket. A „**Hozz létre egyet nekem**” olyan szerepkört hoz létre, amelynek csak ez a jogosultsága van. |

:::warning
Az átnevezési szerepkör kiadásához a RaidProtectnek szüksége van a **Szerepkörök kezelése** jogosultságra, és a szerepkörének az átnevezési szerepkör fölött kell lennie. A moderálási jogosultságokkal rendelkező vagy egy integráció által kezelt szerepkört soha nem adja ki. A képernyő figyelmeztet, ha probléma van.
:::

### Egy szabály beállításai {#profile-settings}

Kattints egy szabályra a „**Szabály szerkesztése…**” menüben a neve, az indoka, az engedélyezett szavai és, szó- vagy regexszabálynál, a példái beállításához.

A szó- vagy regexszabály a karantén mellé „**Kiegészítő szankció**” is kiszabhat, az indokkal mint megjelölt okkal. A „**Nincs, csak a karantén**” nem szankcionál. A kész szabályok karanténba tesznek, szankció nélkül.

A profilszabályok ugyanazokon az [ellenőrzéseken](#rules-checks) és ugyanazon a [mentésen](#rules-save) mennek át, mint az üzenetszabályok.

### Automatikus átnevezés <span className="badge-premium">Premium</span> {#profile-rename}

A <PremiumTag /> használatával a RaidProtect maga is kijavíthatja a karanténba tett tag nevét, ami feloldja a karanténot. Az „**Automatikus átnevezés**” kapcsoló a három kész szabály mindegyikének képernyőjén megtalálható:

| Szabály | Mit tesz a RaidProtect |
| --- | --- |
| **Hoisting** | Eltávolítja a becenév elején álló szimbólumokat. |
| **Speciális karakterek a névben** | A stilizált betűket hagyományos betűkre cseréli. |
| **Engedélyezett ábécék a névben** | Eltávolítja más ábécék betűit, vagy átveszi a tag egy másik nevét (a megjelenített nevét vagy a felhasználónevét). |

Egy tag csak akkor kap új nevet, ha a szabály karanténba tette. Ha nem található megfelelő név, helyette az [átnevezési szerepkört](#profile-common) kapja meg.

:::warning
Egy tag átnevezéséhez a RaidProtectnek szüksége van a **Becenevek kezelése** jogosultságra. Enélkül az átnevezés szünetel, és ezt a képernyő jelzi.
:::

### A RaidProtect által alkalmazott profilszabályok <span className="badge-premium">Premium</span> {#profile-raidprotect}

A <PremiumTag /> használatával egy profilszabálynak saját mentesített szerepkörei lehetnek, az összes szabályra érvényeseken felül: kattints a „**Szerkesztés**” gombra az „**Engedélyezett szavak & Kivételek**” mellett, a szabály képernyőjén. A Discord ezt nem tudja, ezért a RaidProtect maga alkalmazza ezt a szabályt, akárcsak azokat, amelyek nem férnek el a Discord profilszabályában.

A tagok nevét az érkezésükkor és minden változtatáskor ellenőrzi. Az elutasított név karanténba teszi a tagot a [Jail szerepkörrel](./sanctions.mdx#jail), a karantén pedig megszűnik, amint a neve már nem problémás. Beállított Jail szerepkör nélkül ezek a szabályok senkit nem tesznek karanténba: a képernyő jelzi.

### Egy adminisztrátor profilszabálya {#profile-adopt}

Ha egy adminisztrátor vagy egy másik bot már létrehozta a szerver profilszabályát, az foglalja el az egyetlen helyet: a te szabályaid nem férnek be, amíg létezik. A <PremiumTag /> használatával a [RaidProtect](#profile-raidprotect) ennek ellenére alkalmazza őket.

Az átvételhez válaszd ki a „**Szabály átvétele…**” menüben:

- a szavai és regexei a te szabályaiddá válnak;
- a mentesített szerepkörei az összes profilszabályod mentesített szerepköreivé válnak;
- az eredetit mentéskor törli, közvetlenül a RaidProtect szabályának létrehozása előtt.

## <BotIcon name="Discord" />A Discord szűrői {#discord}

A **Discord szűrői** a Discord AutoModjának három szűrője, a RaidProtectből beállítva. A Discord maga alkalmazza őket: az üzenet elküldése előtt blokkolja, így senki sem látja.

- **Említésspam**: blokkolja azt az üzenetet, amely egyszerre túl sok tagot és szerepkört említ.
- **Spam**: blokkolja azokat az üzeneteket, amelyeket a Discord spamként ismer fel. Hogy mi számít spamnek, azt a Discord egyedül dönti el.
- **Megjelölt szavak**: blokkolja a Discord által karbantartott listák szavait.

<SettingsPath to={['Védelem', 'Automod', 'A Discord szűrői']} />

Válassz egy szűrőt, majd kapcsold be a kapcsolójával. Az a szűrő, amelyet soha nem állítottak be, kikapcsolva indul. A RaidProtectnek a **Szerver kezelése** jogosultságra van szüksége a Discord AutoMod-szabályainak létrehozásához és módosításához.

### Említésspam {#discord-mentions}

- „**Említések üzenetenként**”: válassz legfeljebb 5, 10, 15, 20, 30 vagy 50 említést üzenetenként (alapértelmezés: 20), vagy kattints az „**Egyéni**” gombra bármely 1 és 50 közötti számhoz. Minden tag és szerepkör egyszer számít.
- „**Említésraidek felismerése**”: a Discord a több üzenetben, sorozatban küldött említéseket is felismeri. Alapértelmezetten be van kapcsolva.

### Megjelölt szavak {#discord-words}

- „**A Discord listái**”: jelöld be a blokkolandó listákat: „**Durva szavak**”, „**Szexuális tartalom**” és „**Sértések és szidalmak**”. Az utolsó kettő alapértelmezetten be van jelölve.
- „**Engedélyezett szavak**”: soha nem blokkolt szavak, még ha szerepelnek is egy listán. Soronként egy szó vagy vesszővel elválasztva, szavanként legfeljebb 60 karakter, összesen legfeljebb 1000 szó. A Discord `*` joker karakterei használhatók.
- „**Legtöbbször blokkolt szavak**” <PremiumTag />: a Discord listáinak az a 20 szava, amely az elmúlt 30 napban a legtöbb üzenetet blokkolta. Válaszd ki őket az „**Engedélyezés**” alatt, hogy felvedd az engedélyezett szavaid közé. A RaidProtect csak a szót tárolja, az üzenetet soha.

#### A RaidProtect által engedélyezett szavak {#discord-allowed-words}

A Discord listái a szerver nyelvén tévesen blokkolnak néhány hétköznapi szót. A „**A RaidProtect által engedélyezett szavak**” beállítás átengedi őket, az összes alakjukkal együtt. Jelöld be az engedélyezett szavak ablakában.

A RaidProtect naprakészen tartja ezeket a listákat: a legújabb verziót követik a <PremiumTag /> használatával, vagy ha Premium nélkül a „**Szabályok frissítése**” gombra kattintasz.

### Közös beállítások {#discord-common}

Minden szűrőnek saját beállításai vannak:

| Beállítás | Hatás |
|---|---|
| „**Kivételek**” | A szerepkörök (legfeljebb 20) és a csatornák vagy kategóriák (legfeljebb 25), amelyeket a szűrő átenged. Egy kategória az összes csatornáját lefedi. A Discord nem engedi, hogy egyetlen tagot kivegyél. |
| „**Üzenet a szerzőnek**” | Az üzenet, amelyet a Discord a blokkolt üzenet szerzőjének mutat. Hagyd üresen, ha nem akarsz üzenetet megjeleníteni. |
| „**Riasztás csatornája**” | A csatorna, ahová a Discord riasztást küld a blokkolt üzenettel. Csatorna nélkül nincs riasztás. |
| „**Szankció**” | A RaidProtect-szankció, amely akkor kerül kiszabásra, amikor a Discord blokkol egy üzenetet: figyelmeztetés, időkorlát (alapértelmezés: 10 perc), jail, kirúgás, softban vagy kitiltás. A „**Nincs, csak az üzenet blokkolása**” nem szankcionál. |

A módosítások mentéskor kerülnek a Discordhoz.

### A Discordban már létrehozott szabályok {#discord-existing}

A Discord szerverenként minden típusból csak egy szűrőt fogad el. Ha már beállítottál egyet a szerver beállításaiban, a RaidProtect átveszi a beállításaival és a nevével együtt: módosítja, soha nem cseréli le.

## Gyakori kérdések {#faq}

### Hogyan blokkolhatom a hivatkozásokat a Discord szerveremen?

A `/settings` > Védelem > Automod > Hivatkozások képernyőn kapcsold be a „**Hivatkozások blokkolása**” beállítást, add hozzá az [engedélyezett domainjeidet](#links-domains), és mentsd el. Ha átengednéd a hivatkozásokat, és csak a veszélyeseket törölnéd, inkább a [hivatkozások elemzését](#links-scan) kapcsold be.

### Hogyan tilthatok le szavakat a Discordon?

A `/settings` > Védelem > Automod > Üzenetek képernyőn adj hozzá egy „**Szólista**” szabályt, írj soronként egy szót, és mentsd el. A Discord ezután elküldés előtt blokkolja az üzenetet. A sértésekhez és a szexuális tartalomhoz a Discord kész listáit is bekapcsolhatod a [Megjelölt szavaknál](#discord-words).

### Hogyan blokkolhatom más Discord szerverek meghívóit?

Kapcsold be a [Más szerverek](#servers) szűrőt, és állítsd a „**Meghívó**” módot „**Mind elutasítva**” értékre: a Discord ekkor elküldés előtt minden meghívót elutasít. Ha bizonyos szervereket át akarsz engedni, válaszd az „**Engedélyezőlista**” módot, és add hozzájuk a listához.

### Mi a különbség a Discord AutoModja és a RaidProtect Automodja között?

A Discord AutoModja a Discordba van építve, és elküldés előtt blokkol egy üzenetet. A RaidProtect Automodja beállítja ezeket a szűrőket helyetted, és hozzáadja a sajátjait: átverős képek, fájlkiterjesztések, hivatkozások elemzése és meghívók válogatása. A RaidProtect ilyenkor közvetlenül elküldés után törli az üzenetet.

### Miért nem blokkol egy üzenetet az AutoMod?

A Discord soha nem céloz meg olyan tagokat, akiknek Adminisztrátor vagy Szerver kezelése jogosultságuk van: tesztelj egy ilyen jogosultságok nélküli fiókkal. Ellenőrizd aztán, hogy a „**Mentés**” gombra kattintottál-e, hogy a szerepkör vagy a csatorna nincs-e a kivételek között, és hogy a szabály nincs-e „[**Nincs alkalmazva**](#rules-placement)” jelzéssel.

### Ingyenes a RaidProtect Automodja?

Igen, az összes szűrő ingyen használható. A [Premium](/premium) főleg magasabb korlátokat (domainek, szerverek, csatornánkénti szabályok), több törölhető hivatkozástípust, automatikus átnevezést és a Discordnál nem elférő szabályokat ad hozzá.

### A partnereim továbbra is megoszthatják a meghívójukat?

Igen. Vedd fel őket a Más szerverek szűrő engedélyezőlistájára, vagy hagyd őket a tiltólistán kívül. [Figyelmen kívül hagyhatod](#servers-ignored) azt a csatornát is, ahol a partnerségeidet közzéteszed.

### Mi történik, ha egy tag leveszi az elutasított címkét?

A karanténja automatikusan megszűnik.

### A moderátorokat is szűri?

Nem. A Más szerverek szűrő sosem érinti azokat a tagokat, akiknek megvan a Szerver kezelése vagy az Üzenetek kezelése jogosultságuk.
