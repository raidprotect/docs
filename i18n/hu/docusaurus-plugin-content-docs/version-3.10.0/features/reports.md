---
title: Jelentések
description: "A RaidProtect jelentési rendszere lehetővé teszi, hogy a közösséged jelezze a gyanús tartalmakat és tagokat, a moderátoraid számára áttekinthető kezeléssel."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

A RaidProtect jelentési rendszere lehetővé teszi, hogy a közösséged néhány kattintással jelezze a moderátoraidnak bármelyik gyanús üzenetet vagy tagot, jobb klikkel, egy erre szolgáló gombbal vagy a `/report` paranccsal. Úgy állítható be, hogy a csapatod a lehető leghatékonyabban dolgozza fel a jelentéseket.

## ❓ Hogyan működnek a jelentések? {#working}
A tagok 4 fő módszerrel jelenthetnek egy tartalmat.

1. **Jobb klikk egy üzenetre**
Egy tag jobb klikkelhet egy üzenetre, amely szerinte megsérti a szabályzatot, kiválaszthatja az **`Alkalmazások`** pontot, majd rákattinthat az **`Üzenet jelentése`** lehetőségre. Megnyílik egy ablak, amelyben megadja a jelentés okát.

2. **Jobb klikk egy profilra**
Hasonlóan egy tag jobb klikkelhet egy általa problémásnak ítélt profilra, kiválaszthatja az **`Alkalmazások`** pontot, majd rákattinthat a **`Felhasználó jelentése`** lehetőségre. Ekkor megnyílik egy ablak, amelyben megadhatja, mit jelent (profilkép, felhasználónév, bemutatkozás, hangcsatornás tevékenység, privát üzenetekben végzett tevékenység), és az okot. Az ablak az „**Üzenetek a szerveren**” lehetőséget is kínálja: a jelentés szála ilyenkor a csatorna legutóbbi üzeneteit tartalmazza, **a törölt üzeneteket is** (töröltnek jelölve, a jelentett tag félkövérrel), a [memóriában tartott üzenetek](./logs.md#cache) ablakán belül (30 perc, Prémiummal 24 óra).

3. **Gomb egy információs panelen**
Ha a „Jelentések” funkció be van kapcsolva egy [információs panelen (`/display public`)](./display.mdx), a panel alatt közvetlenül elérhető egy „**Tag bejelentése**” gomb, amellyel a tagok gyorsan jelenthetnek egy felhasználót.

4. **Slash parancs**
A tagok a **`/report`** paranccsal is jelenthetnek egy felhasználót a szerver bármelyik csatornájában.

Használd a parancsot: ```/report (member)```

Cseréld ki a `(member)` részt a kívánt felhasználóra. Az okot ezután egy ablakban kell megadni, akárcsak a profilra kattintó jobb klikknél.

:::info
A jelentések bekapcsolása az [üzenetek gyorsítótárazását](./moderation.mdx#snipe) is bekapcsolja: a RaidProtect 30 percig (24 óráig [Prémiummal](/hu/premium)) a memóriában tartja az üzeneteket, hogy a jelentett tartalmat csatolni tudja a riasztáshoz.
:::

## 🚩 A jelentések beállítása {#config}

A jelentések egy **jelentéscsatornába** érkeznek. Ha nem választasz ilyet, az általános naplócsatornádba kerülnek. Az összes beállítás egyetlen képernyőn található:

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderáció**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Jelentések**” mellett.
4. Kattints a „**Bekapcsolás**” gombra a képernyő címétől jobbra a jelentési rendszer bekapcsolásához.

<Settings start="reports" />

### A csatorna beállítása {#config-channel}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderáció**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Jelentések**” mellett.
4. Kattints a „**Szerkesztés**” gombra a „**Jelentések fogadása**” mellett.
5. Az ablakban válaszd ki a kívánt csatornát (_pl.: #jelentések vagy #reports_), vagy jelöld be a „**Csatorna létrehozása nekem**” lehetőséget, hogy a RaidProtect létrehozzon egy privát `jelentesek` csatornát.

Ha nem választasz csatornát, vagy a naplócsatornát választod, a jelentések az általános naplócsatornádat követik.

<SettingsModal name="reportChannel" />

### Az értesítési szerepkör beállítása {#config-role}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderáció**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Jelentések**” mellett.
4. Kattints a „**Szerkesztés**” gombra az „**Értesítési szerepkör**” mellett.
5. Az ablakban válaszd ki a kívánt szerepkört (_pl.: @Moderátor vagy @Jelentés-értesítések_), vagy jelölj be egy „**Másik említést**”: `@everyone`, `@here` vagy a „**Szerepkör létrehozása nekem**” (a RaidProtect létrehozza az `Új jelentés` szerepkört).

Ha nincs szerepkör beállítva, a `@here` kerül megemlítésre.

<SettingsModal name="reportRole" />

:::warning
A csatornát a moderátorok és adminisztrátorok számára kell fenntartani, hogy a jelentések kezelése megfelelő legyen.
:::

### A jelentések csoportosítása {#group}

A „**Csoportosítás**” kapcsoló azt határozza meg, hogyan jelennek meg az ugyanazt a tagot célzó több jelentés:

- **Bekapcsolva** *(alapértelmezett)*: az ugyanazt a tagot célzó jelentések egyetlen riasztásba kerülnek.
- **Kikapcsolva**: minden jelentés saját, külön riasztást hoz létre.

Kattints a „**Bekapcsolás**” vagy a „**Kikapcsolás**” gombra a „**Csoportosítás**” mellett a Jelentések képernyőn.

<a id="config-notify"></a>

### A jelentő értesítése {#notify}

A „**A jelentő értesítése**” melletti „**Szerkesztés**” gomb olyan ablakot nyit, amelyben kiválasztod, mit kap privát üzenetben a jelentést beküldő tag, miután a jelentését feldolgozták:

| Szint | Hatás |
|---|---|
| **Kikapcsolva** | A jelentők nem kapnak értesítést. |
| **Csak a feldolgozás** *(alapértelmezett)* | A jelentő megtudja, hogy a jelentését feldolgozták. |
| **Az eredménnyel** | Azt is megmondja, hogy a jelentést elfogadták vagy elutasították. |
| **A moderátorral** | Azt is megmondja, melyik moderátor dolgozta fel a jelentést. |

A jelentő jelentésenként csak egy üzenetet kap, akkor is, ha más jelentésekkel csoportosították.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Megbízható szerepkör <span className="badge-premium">Prémium</span> {#trusted-role}

A „**Megbízható szerepkör**” lehetővé teszi a legmegbízhatóbb tagjaidnak, hogy vészhelyzetben azonnal cselekedjenek: ha egy ilyen szerepkörrel rendelkező tag jelent valakit, bejelölheti a „**Megelőző intézkedés**” lehetőséget, hogy a jelentett felhasználóra **24 órás megelőző időkorlátot** szabjon ki, amíg egy moderátor fel nem dolgozza a jelentést.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderáció**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Jelentések**” mellett.
4. Kattints a „**Szerkesztés**” gombra a „**Megbízható szerepkör**” mellett.
5. Az ablakban válaszd ki a szerepkört, vagy jelöld be a „**Szerepkör létrehozása nekem**” lehetőséget (a RaidProtect létrehozza a `Megbízható jelentő` szerepkört). Hagyd üresen a mezőt a megbízható szerepkör kikapcsolásához.

A megelőző időkorlát működése:

- A megelőző időkorlát **néma**: a jelentett felhasználó nem kap privát üzenetet, amíg egy moderátor nem erősítette meg a szankciót.
- Az indoka „**Megelőző szankció:**”, majd a jelentés oka.
- Ha a jelentés egy üzenetre vonatkozik, az üzenet törlődik.
- A riasztás sürgősnek van jelölve: az említés előtt a „**🛑 Sürgős jelentés**” áll.
- A szankció a jelentéshez kötött: a jelentést feldolgozó moderátor megerősítheti vagy visszavonhatja.

:::info
Ez a funkció a [**Prémium**](/hu/premium) szerverek számára van fenntartva.
:::

### A jelentők megbízhatósága {#bad-reporters}

A „**Hamis jelentők**” melletti „**Szerkesztés**” gomb megnyitja „**A jelentők megbízhatósága**” ablakot, amellyel fellépni lehet azok ellen a tagok ellen, akiknek a jelentéseit rendszeresen elutasítják:

- **Küszöb**: a művelet előtt elutasított jelentések száma (3, 5, 6, 10 vagy 15; alapértelmezés szerint „**Kikapcsolva**”).
- **Időablak**: a számítás időszaka (7, 14, 30, 60 vagy 90 nap; alapértelmezés szerint 30 nap).
- **Művelet** a küszöb elérése után:
  - „**Moderátorok értesítése**” *(alapértelmezett)*: egy riasztás érkezik a „**Jelentések letiltása**” gombbal és egy szankciógombbal (pl.: „**A jelentő figyelmeztetése**”).
  - „**Automatikus letiltás**”: a tag többé nem küldhet jelentéseket.
  - „**Automatikus szankció**”: a beállított szankció kerül alkalmazásra.
  - „**Letiltás és szankció**”: a két előző műveletet egyesíti.
- **Szankció**: a hamis jelentőre alkalmazott szankció (alapértelmezés szerint Figyelmeztetés, Időkorlát, Mute, Kirúgás vagy Kitiltás).

<SettingsModal name="reportBad" />

:::info
Ha nincs beállítva [Mute szerepkör](./sanctions.mdx#mute), a Mute szankció időkorlátra változik.
:::

:::tip
Egy tagot bármikor kézzel is letilthatsz a jelentésekből a [`/block` paranccsal](./utilities.mdx#block).
:::

## A jelentések kezelése {#manage}

Minden jelentés a beállított csatornába érkezik, több művelettel ellátott riasztás formájában:

- **🙋 Átvétel:** Kattints az „**Átvétel**” gombra, hogy jelezd a többi moderátornak, hogy te foglalkozol ezzel a jelentéssel. A gomb ekkor „**Átvéve**” lesz.

- **✅ Megoldva:** Ha a jelentés érvényes, de nincs szükség szankcióra (a helyzetet másképp rendezték: figyelmeztetés, az üzenetet a szerzője törölte...), kattints a „**Megoldva**” gombra. A jelentés elfogadottnak lesz jelölve, a jelentett felhasználó szankcionálása nélkül. Szankcionáláshoz inkább az alábbi „**Tag szankcionálása…**” menüt használd.

- **❌ Elutasítás:** Ha a jelentés nem jogos, kattints az „**Elutasítás**” gombra. Az elutasítások beleszámítanak a [jelentők megbízhatóságába](#bad-reporters).

- **⚖️ Szankcionálás:** A „**Tag szankcionálása…**” menü, amely a jelentés átvétele után érhető el, lehetővé teszi, hogy közvetlenül szankciót alkalmazz a jelentett felhasználóra, anélkül hogy elhagynád a jelentéscsatornát.

Ha a [csoportosítás](#group) be van kapcsolva, az ugyanazt a tagot célzó további jelentések a meglévő riasztáshoz adódnak (például „**3 üzenet és 1 profil, jelentette 2 felhasználó**”) ahelyett, hogy újat hoznának létre.

:::note
Győződj meg róla, hogy a moderátoraid jól ismerik ezt a funkciót, és bátorítsd az aktív tagjaidat, hogy felelősségteljesen használják!
:::

## Gyakori kérdések {#faq}

### Hogyan jelenthetek egy tagot vagy egy üzenetet?

Egy tag jobb klikkelhet egy üzenetre vagy profilra, kiválaszthatja az „Alkalmazások” pontot, majd az „Üzenet jelentése” vagy a „Felhasználó jelentése” lehetőséget. Használhatja egy információs panel gombját, vagy a `/report (member)` parancsot is a szerver bármelyik csatornájában: az okot ezután egy ablakban kell megadni.

### Hová érkeznek a jelentések?

Az általad beállított jelentéscsatornába, ennek hiányában az általános naplócsatornádba kerülnek. Ezt a csatornát a moderátorok és adminisztrátorok számára kell fenntartani, hogy a jelentések kezelése megfelelő legyen.

### Melyik szerepkör kerül megemlítésre minden jelentésnél?

Az általad beállított értesítési szerepkör, vagy az `@everyone`. Beállítás nélkül a RaidProtect a `@here` címzettet említi.

### Hogyan korlátozhatom a hamis jelentéseket?

A „Hamis jelentők” beállítás azokra a tagokra hat, akiknek a jelentéseit rendszeresen elutasítják. Meghatározol egy küszöböt és egy számítási időablakot, majd egy műveletet: a moderátorok értesítése, a jelentések letiltása, szankció, vagy mindkettő. Egy tagot kézzel is letilthatsz a [`/block` paranccsal](./utilities.mdx#block).
