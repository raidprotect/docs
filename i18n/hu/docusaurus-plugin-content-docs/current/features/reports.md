---
title: "Discord jelentés: a tagjaid jelezhetik a problémákat"
heading: "Jelentések: hagyd, hogy a tagjaid szóljanak neked"
sidebar_label: Jelentések
description: "Engedd, hogy a tagjaid üzenetet vagy profilt jelentsenek a Discord-szervereden. A moderátoraid riasztást kapnak, és egyetlen csatornából kezelik."
keywords: ["panasz", "tag jelentése", "üzenet jelentése", "moderátorok értesítése", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

A moderátoraid nem olvashatják folyamatosan a Discord-szervered összes csatornáját, a tagjaid viszont látják a problémákat. A RaidProtect **jelentésével** jobb klikkel, egy gombbal vagy a `/report` paranccsal jelezhetnek a csapatodnak egy gyanús üzenetet vagy tagot. Minden riasztás egy csatornába érkezik, ahol a moderátoraid kezelhetik és szankcionálhatják.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Mire jó:** egy helyen kapod meg mindent, amit a tagjaid gyanúsnak tartanak.
- <BotIcon name="ChannelText" />**Alapértelmezés:** a riasztások az általános naplócsatornádba érkeznek, és megemlítik a `@here` címzettet.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Moderálás', 'Jelentések']} />

</InBrief>

## <BotIcon name="Report" />Hogyan jelenthetek üzenetet vagy tagot? {#working}

Ha a jelentések [be vannak kapcsolva](#config), a tagjaidnak 4 módszer áll rendelkezésére. Jobb klikk vagy a parancs után egy ablak nyílik az ok megadásához.

1. **Jobb klikk egy üzenetre:** válaszd az „**Alkalmazások**”, majd az „**Üzenet jelentése**” lehetőséget.
2. **Jobb klikk egy profilra:** válaszd az „**Alkalmazások**”, majd a „**Felhasználó jelentése**” lehetőséget.
3. **Egy információs panel gombja:** ha a „Jelentés” funkció be van kapcsolva egy [`/display public` panelen](./display.mdx), a panel alatt közvetlenül megjelenik egy „**Tag bejelentése**” gomb.
4. **A `/report` parancs:** a szerver bármelyik csatornájában használható.

<Command name="/report (member)" />

A `(member)` helyére írd be a kívánt felhasználót.

### Amit a tag jelenthet {#content}

Egy tagnál, akit a profiljára kattintva jobb klikkel vagy a `/report` paranccsal jelentesz, az ablak azt is megkérdezi, mi a probléma: profilkép, felhasználónév, bemutatkozás, hangcsatornás tevékenység vagy privát üzenetekben végzett tevékenység.

Az „**Üzenetek a szerveren**” lehetőséget is kínálja. A jelentés szála ilyenkor a csatorna legutóbbi üzeneteit tartalmazza, **a törölt üzeneteket is**: ezek töröltnek vannak jelölve, a jelentett tag pedig félkövérrel látszik. A RaidProtect addig megy vissza, ameddig a [memóriában tartott üzenetek](./logs.md#cache) érnek: 30 percig, <PremiumTag /> szerveren 24 óráig.

:::info
Ha bekapcsolod a jelentéseket, az [üzenetek gyorsítótárazása](./moderation.mdx#snipe) is bekapcsol: ennek köszönhetően csatolható a jelentett tartalom a riasztáshoz.
:::

## <BotIcon name="Settings" />A jelentések beállítása {#config}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderáció**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Jelentések**” mellett.
4. Kattints a „**Bekapcsolás**” gombra a képernyő címétől jobbra a jelentési rendszer bekapcsolásához.

Az alábbi beállítások mind ezen a képernyőn találhatók.

<Settings start="reports" />

### A csatorna beállítása {#config-channel}

<SettingsPath to={['Moderálás', 'Jelentések', 'Jelentések fogadása']} />

Kattints a „**Módosítás**” gombra, majd válaszd ki a kívánt csatornát (_pl.: #jelentesek vagy #reports_). Bejelölheted a „**Csatorna létrehozása nekem**” lehetőséget is, hogy a RaidProtect létrehozzon egy privát `jelentesek` csatornát.

Ha nem választasz csatornát, vagy a naplócsatornát választod, a jelentések az általános naplócsatornádat követik.

<SettingsModal name="reportChannel" />

:::warning
A csatornát a moderátorok és adminisztrátorok számára kell fenntartani, hogy a jelentések kezelése megfelelő legyen.
:::

### Az értesítési szerepkör beállítása {#config-role}

<SettingsPath to={['Moderálás', 'Jelentések', 'Értesítési szerepkör']} />

Kattints a „**Módosítás**” gombra, majd válaszd ki a megemlítendő szerepkört (_pl.: @Moderátor vagy @Jelentés-értesítés_), vagy jelölj be egy „**Egyéb megemlítést**”: `@everyone`, `@here` vagy „**Szerepkör létrehozása nekem**” (a RaidProtect létrehozza az `Új jelentés` szerepkört).

Ha nincs szerepkör beállítva, a `@here` kerül megemlítésre.

<SettingsModal name="reportRole" />

### A jelentések csoportosítása {#group}

<SettingsPath to={['Moderálás', 'Jelentések', 'Csoportosítás']} />

Ha több jelentés ugyanazt a tagot érinti, kaphatod őket együtt vagy külön. Kattints a „**Bekapcsolás**” vagy a „**Kikapcsolás**” gombra:

- **Bekapcsolva** *(alapértelmezés)*: egyetlen riasztásba vannak összevonva. A következő jelentések hozzáadódnak, például „**3 üzenet és 1 profil jelentve 2 felhasználó által**”.
- **Kikapcsolva**: minden jelentés külön riasztást hoz létre.

<a id="config-notify"></a>

### A jelentő értesítése {#notify}

<SettingsPath to={['Moderálás', 'Jelentések', 'A jelentő értesítése']} />

Kattints a „**Módosítás**” gombra, és válaszd ki, mit kapjon privát üzenetben a jelentést tevő tag, miután a jelentését feldolgozták:

| Szint | Hatás |
|---|---|
| **Kikapcsolva** | A jelentők nem kapnak értesítést. |
| **Csak a feldolgozás** *(alapértelmezett)* | A jelentő megtudja, hogy a jelentését feldolgozták. |
| **Az eredménnyel** | Azt is megmondja, hogy a jelentést elfogadták vagy elutasították. |
| **A moderátorral** | Azt is megmondja, melyik moderátor dolgozta fel a jelentést. |

A jelentő jelentésenként csak egy üzenetet kap, akkor is, ha más jelentésekkel csoportosították.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Megbízható szerepkör <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderálás', 'Jelentések', 'Megbízható szerepkör']} />

<PremiumCard only compact>

A „**Megbízható szerepkör**” lehetővé teszi a legmegbízhatóbb tagjaidnak, hogy sürgős esetben azonnal közbelépjenek. Ha egy ilyen szerepkörű tag jelentést tesz, bejelölheti a „**Megelőző intézkedés**” lehetőséget: a jelentett felhasználó **24 órás megelőző timeoutot** kap, amíg egy moderátor fel nem dolgozza a jelentést.

Kattints a „**Módosítás**” gombra, majd válaszd ki a szerepkört, vagy jelöld be a „**Szerepkör létrehozása nekem**” lehetőséget (a RaidProtect létrehozza a `Megbízható jelentő` szerepkört). Hagyd üresen a mezőt a megbízható szerepkör kikapcsolásához.

A megelőző időkorlát működése:

- **Néma**: a jelentett felhasználó nem kap privát üzenetet, amíg egy moderátor meg nem erősíti a szankciót.
- Az indoka „**Megelőző szankció:**”, majd a jelentés oka.
- Ha a jelentés egy üzenetre vonatkozik, az üzenet törlődik.
- A riasztás sürgősnek van jelölve: az említés előtt a „**🛑 Sürgős jelentés**” áll.
- A szankció a jelentéshez kötött: a jelentést feldolgozó moderátor megerősítheti vagy visszavonhatja.

</PremiumCard>

### A jelentők megbízhatósága {#bad-reporters}

<SettingsPath to={['Moderálás', 'Jelentések', 'Hamis jelentők']} />

Néhány tag újra és újra tévesen jelent. Kattints a „**Módosítás**” gombra a „**A jelentők megbízhatósága**” ablak megnyitásához, és döntsd el, mi történjen, ha túl sok jelentésüket utasították el:

| Beállítás | Szerepe | Értékek | Alapértelmezés |
|---|---|---|---|
| **Küszöb** | Az intézkedés előtt elutasított jelentések száma | 3, 5, 6, 10 vagy 15 | „**Kikapcsolva**” |
| **Időablak** | A számítás időszaka | 7, 14, 30, 60 vagy 90 nap | 30 nap |
| **Művelet** | Mi történik a küszöb elérésekor | Lásd alább | „**Moderátorok értesítése**” |
| **Szankció** | A hamis jelentőre alkalmazott szankció | Figyelmeztetés, Timeout, Kirúgás vagy Kitiltás | Figyelmeztetés |

A lehetséges műveletek:

- „**Moderátorok értesítése**”: riasztást küldünk a „**Jelentések letiltása**” gombbal és egy szankció gombbal (pl. „**Jelentő figyelmeztetése**”).
- „**Automatikus letiltás**”: a tag többé nem küldhet jelentéseket.
- „**Automatikus szankció**”: a beállított szankciót alkalmazzuk.
- „**Letiltás és szankció**”: a két előző műveletet kombinálja.

<SettingsModal name="reportBad" />

A [`/block` paranccsal](./utilities.mdx#block) bármikor magad is letilthatsz egy tagot a jelentésekből.

:::info
Ha a szervereden van [Mute szerepkör](./sanctions.mdx#mute), a [mute küszöbnél](./sanctions.mdx#mute-threshold) hosszabb időkorlát ezen a szerepkörön át megy.
:::

## <BotIcon name="Sanctions" />A jelentések kezelése {#manage}

Minden jelentés a beállított csatornába érkezik, több művelettel ellátott riasztás formájában:

- Az „**Átvétel**” jelzi a többi moderátornak, hogy te foglalkozol ezzel a jelentéssel. A gomb ezután „**Átvéve**” feliratú lesz.
- A „**Tag szankcionálása…**” egy menü, amely a jelentés átvétele után érhető el. Közvetlenül szankciót alkalmaz a jelentett felhasználóra, anélkül, hogy elhagynád a jelentések csatornáját.
- A „**Megoldva**” elfogadottnak jelöli a jelentést, a jelentett felhasználó szankcionálása nélkül. Használd, ha a jelentés érvényes, de a helyzet már rendeződött: figyelmeztetés, az üzenet törlése a szerzője által…
- Az „**Elutasítás**” félreteszi a jogtalan jelentést. Az elutasítások beleszámítanak a [jelentők megbízhatóságába](#bad-reporters).

:::note
Győződj meg róla, hogy a moderátoraid tudják használni ezeket a műveleteket, és ösztönözd az aktív tagjaidat a felelős jelentésre.
:::

## Gyakori kérdések {#faq}

### Hogyan jelenthetek egy tagot vagy üzenetet?

A tag jobb klikkelhet egy üzenetre vagy profilra, kiválaszthatja az „**Alkalmazások**”, majd az „**Üzenet jelentése**” vagy a „**Felhasználó jelentése**” lehetőséget. Használhatja egy információs panel gombját, vagy a `/report (member)` parancsot is a szerver bármelyik csatornájában: az okot ezután egy ablakban kell megadni.

### Hogyan adhatok jelentés gombot egy Discord-szerverhez?

Hozz létre egy [információs panelt](./display.mdx) a `/display public` paranccsal, és kapcsold be a „Jelentés” funkciót. A panel alatt megjelenik egy „**Tag bejelentése**” gomb, az általad választott csatornában.

### Hová érkeznek a jelentések?

Az általad beállított jelentéscsatornába, ennek hiányában az általános naplócsatornádba kerülnek. Ezt a csatornát a moderátorok és adminisztrátorok számára kell fenntartani, hogy a jelentések kezelése megfelelő legyen.

### Melyik szerepkört említi meg minden jelentésnél?

Az általad beállított értesítési szerepkör, vagy az `@everyone`. Beállítás nélkül a RaidProtect a `@here` címzettet említi.

### Értesül a jelentő tag a folytatásról?

Alapértelmezés szerint igen: privát üzenetet kap, amikor a jelentését feldolgozták. Azt is megadhatod, hogy az eredményt és a moderátor nevét is megkapja, vagy hogy semmit se kapjon, a [A jelentő értesítése](#notify) beállítással.

### Láthatók egy jelentett tag törölt üzenetei?

Igen, ha a jelentés az „**Üzenetek a szerveren**” lehetőségre vonatkozik: a szál a csatorna legutóbbi üzeneteit tartalmazza, a törölteket is, 30 percen belül (24 órán belül [Premium](/premium) szerveren).

### Hogyan korlátozhatom a hamis jelentéseket?

A „**Hamis jelentők**” beállítás azokra a tagokra hat, akiknek a jelentéseit rendszeresen elutasítják. Megadsz egy küszöböt és egy számítási időablakot, majd egy műveletet: a moderátorok értesítése, a jelentések letiltása, szankció, vagy mindkettő. Egy tagot kézzel is letilthatsz a [`/block` paranccsal](./utilities.mdx#block).

### Ingyenesek a RaidProtect jelentései?

Igen. Csak a [megbízható szerepkör](#trusted-role) és a 24 órára emelt üzenetmemória van fenntartva a [Premium](/premium) szervereknek.
