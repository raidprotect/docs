---
title: "DISCON: a Discord-szervered riasztási szintje"
heading: "DISCON: a szervered riasztási szintje"
sidebar_label: DISCON
description: "Állítsd a Discord-szervered veszélyszintjét egy kattintással: a DISCON 5 szintje raid alatt szigorít a védelmeken, majd visszavonja őket."
keywords: ["riasztási szint", "vészhelyzet", "szervertámadás", "pánik mód", "veszély"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Egy [raid](/learn/discord-raid) alatt a csapatodnak nincs ideje megnyitni a `/settings` parancsot, hogy egyenként módosítsa a Discord-ellenőrzést, bekapcsolja a captchát és lezárja a privát üzeneteket. A **DISCON** a Discord-szervered veszélyszintje, a DEFCON mintájára: egy kattintás a paneljén, és a RaidProtect egyszerre alkalmazza a választott szint összes védelmét. Egy második kattintással visszalépsz, és visszavonja, amit bekapcsolt.

<InBrief>

- <BotIcon name="Alert" />**Mire jó:** egy kattintással szigorítja a szerver összes védelmét, majd visszatér a normál állapotba.
- <BotIcon name="Time" />**Alapértelmezés szerint:** a szerver az 5. szinten van, „Minden rendben”.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Védelem', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Hogyan működik? {#working}

- **Öt szint**: az 5. szinttől (nyugalom) az 1. szintig (katasztrófa). Minél alacsonyabb a szint, annál szigorúbb a védelem.
- **Egy panel a csapatnak**: egy üzenet a staffnak fenntartott csatornában, szintenként egy gombbal. Egy kattintás módosítja a szintet.
- **A szerveredre számított hatások**: hogy egy szint mit csinál, az a beállításaidtól függ (be van-e állítva a captcha, a Közösség mód, az Auto RaidMode művelete). A beállításban és a panelen megjelenő skála pontosan leírja, mi fog történni nálad.
- **Visszatérés az előző állapotba**: lefelé lépve csak azt kapcsoljuk ki, amit maga a DISCON kapcsolt be. A kézzel bekapcsolt captcha, Privát üzenetek zárolása vagy raid mód a helyén marad.
- **A módosítás mindig kézi**: a szint soha nem változik magától, a csapatod dönt.

## <BotIcon name="Alert" />Az öt szint {#levels}

| Szint | Név | Amit alkalmazunk |
|---|---|---|
| 🔵 **DISCON 5** | Minden rendben | Közepes Discord-ellenőrzés, más semmi. Ez az alapértelmezett szint. |
| 🟢 **DISCON 4** | Éberség | [Captcha](./captcha.md) bekapcsolva, ha be van állítva (csatorna és szerepkör). Captcha nélkül helyette magas Discord-ellenőrzés. |
| 🟡 **DISCON 3** | Riasztás | Maximális Discord-ellenőrzés, captcha bekapcsolva, ha be van állítva, [Privát üzenetek zárolása](./dm-lock.mdx). A captcha **minden** érkezőre vonatkozik. |
| 🔴 **DISCON 2** | Kritikus | A 3. szint mindene, plusz a **befagyasztott captcha**: senki sem léphet be. Captcha nélkül helyette bekapcsoljuk a [raid módot](./raid-mode.md). |
| ⚪ **DISCON 1** | Katasztrófa | A 2. szint mindene, plusz a **zárolás**: az `@everyone` többé nem írhat, nem reagálhat, nem beszélhet hangcsatornában, és nem használhat parancsokat. |

### Discord-ellenőrzés {#verification}

Minden szint beállítja a szervered Discord-ellenőrzési szintjét: közepes az 5. és a 4. szinten (a 4. szinten magas, ha a captcha nincs beállítva), maximális a 3. szinttől az 1. szintig.

### Captcha belépéskor és befagyasztott captcha {#captcha}

- **4. szint**: bekapcsoljuk a captchát, ha be van állítva, még ha ki is kapcsoltad, a csatornájához és a szerepköréhez nem nyúlva. Ilyenkor a [kiváltására](./captcha.md#trigger) vonatkozó beállításodat követi: **Automatikus** esetén raidön kívül még senkire sem vonatkozik.
- **3. szint**: a captcha minden érkezőre vonatkozik, a kiváltásától függetlenül (lásd az [indítókkal szembeni elsőbbséget](#priority)).
- **2. és 1. szint**: bekapcsoljuk a captchát, és **befagyasztjuk**. Az érkezők megkapják az ellenőrző szerepkört, és várnak: nem tudják megoldani a feladatot, amíg a szerver a 2. vagy az 1. szinten marad. Ha a riasztást feloldották, a captchát normálisan teljesítik, anélkül, hogy újra csatlakozniuk kellene. Lefelé lépve visszaadjuk a captchának az előző állapotát.

### Privát üzenetek zárolása {#dm-lock}

A 3. szinttől bekapcsoljuk a [Privát üzenetek zárolását](./dm-lock.mdx): az átverések a privát üzeneteken keresztül érkeznek, amikor a szerver bezár. Ehhez a [Közösség mód](../guides/community.md) és a RaidProtect számára a „**Szerver kezelése**” jogosultság kell. E nélkül az előfeltételek nélkül a szint mégis életbe lép, és egy figyelmeztetés jelzi, hogy a privát üzenetek zárolását nem sikerült bekapcsolni.

### Az 1. szint zárolása {#lockdown}

Az 1. szinten elvesszük az `@everyone` szerepkörtől a megszólalási jogosultságokat: üzenetek küldése (a szálakban is), reakciók hozzáadása, szálak létrehozása, hangüzenetek küldése, fájlok csatolása, beszéd hangcsatornában és alkalmazásparancsok használata. Lefelé lépve pontosan ugyanúgy visszaállítjuk őket.

## <BotIcon name="Captcha" />A 2. és az 1. szint előfeltételei {#requirements}

Ahhoz, hogy a 2. és az 1. szint valóban megállítsa az érkezőket a bejáratnál, e két feltétel egyikének teljesülnie kell:

- **Beállított captcha** (ellenőrző csatorna és szerepkör): ez az ajánlott megoldás. A befagyasztott captcha mindenkit visszatart, majd a nyugalom visszatértével beengedi a jogos tagokat. [Állítsd be a captchát](./captcha.md#config).
- **Ennek hiányában az Auto RaidMode művelete az „Az érkezők kirúgása”** <PremiumTag />: captcha nélkül bekapcsoljuk a raid módot, és az ő művelete dönt az érkezők sorsáról. A „**Meghívók blokkolása**” művelettel (alapértelmezett beállítás) a DISCON által megnyitott raid mód senkit nem rúg ki. Állítsd be az [Auto RaidMode konfigurációjában](./raid-mode.md#config).

Az 1. szint zárolása azt is igényli, hogy a RaidProtect módosíthassa az `@everyone` szerepkört („**Szerepkörök kezelése**” jogosultság). Ha nem sikerül, egy figyelmeztetés jelzi.

## <BotIcon name="Locking" />Amit az 1. szint nem zár le {#lockdown-leaks}

A zárolás csak az `@everyone` szerepkört érinti. Egy tag tehát megtartja a szólás jogát, ha egy másik forrás megadja neki:

- **Moderátor nélkül szerzett szerepkör**, amely maga hordozza ezeket a jogosultságokat: a Discord Üdvözlés folyamatának kérdéseihez tartozó szerepkörök, a RaidProtect [automatikus szerepkörei](./onboarding.md#autorole).
- **Egy csatornajogosultság**, amelyet ezen szerepkörök egyikéhez állítottak be.
- **Egy csatornán beállított `@everyone`-engedély** (például az „Üzenetek küldése” engedélyezve a `#általános` csatornán).

A DISCON beállítása egy narancssárga dobozban sorolja fel ezeket a hozzáféréseket. Hatástalanításukhoz vedd el ezeket a jogosultságokat az érintett szerepköröktől, és szerverszinten hagyd őket az `@everyone`-nál: a szerver jogosultsága elég, a csatornán megadott engedély fölöslegessé válik.

:::tip
A csapatod szerepkörei megtarthatják saját csatornajogosultságaikat: ez teszi lehetővé, hogy a zárolás alatt is moderálhassanak.
:::

## <BotIcon name="Filter" />Elsőbbség az automatikus indítókkal szemben {#priority}

A [captchának](./captcha.md#trigger) van egy indítási beállítása (Automatikus, Intelligens, Mindig). A **3. szinttől** a DISCON e beállítás elé kerül: a captcha **minden** érkezőre vonatkozik, eseti kiértékelés nélkül. A DISCON a csapatod döntése: felülír egy automatikus indítót.

Ehhez a captchát [be kell állítani](./captcha.md#config), csatornával és szerepkörrel. Ha csak ki van kapcsolva, a riasztás idejére bekapcsoljuk. Ha soha nem állították be, a DISCON nem tudja kikényszeríteni: a Discord-ellenőrzés szigorodik, a 2. és az 1. szinten pedig a [raid mód](./raid-mode.md) veszi át a feladatot.

## <BotIcon name="Settings" />A DISCON beállítása {#config}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra a „**DISCON**” mellett.
4. Válaszd ki a panel csatornáját (szöveges vagy hang) a választóban, vagy kattints a „**A panel csatornájának létrehozása**” gombra.
5. Opcionálisan ([Premium](/premium)) válassz egy állapot-hangcsatornát, vagy kattints az „**Az állapotcsatorna létrehozása**” gombra.

A beállítás alatt megtalálod a jelenlegi szintet, az öt szintgombot és a **szintek skáláját**, amely leírja, hogy az egyes szintek mit fognak tenni a szerveren.

<Settings start="discon" />

### A panel csatornája {#panel-channel}

A panel gombjai semmilyen jogosultságot nem kérnek: **a csatornához való hozzáférés a vezérlés**. Ezért olyan csatornát válassz, amely a csapatodnak van fenntartva.

- Az egész szerver számára látható csatornát elutasítja: bármelyik tag megváltoztathatná benne a szintet.
- Hangcsatorna is megfelel: a panel ilyenkor a beépített szöveges csatornájába kerül.
- A „**A panel csatornájának létrehozása**” egy `#discon` csatornát hoz létre, amely az `@everyone` számára láthatatlan. Utána nyisd meg a csapatod szerepkörei előtt.

### Állapot-hangcsatorna <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

Egy hangcsatorna, amelynek neve a jelenlegi szintet mutatja, így a csatornalistában egy pillantással látható: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Senki sem tud csatlakozni hozzá. Az „**Az állapotcsatorna létrehozása**” a panel csatornája mellett hozza létre, ugyanazokkal a jogosultságokkal.

A Discord egy csatorna átnevezését nagyjából 10 percenként 2 alkalomra korlátozza. Ha ennél gyorsabban váltasz szintet, a hangcsatorna neve késhet: ilyenkor a panelre hagyatkozz.

</PremiumCard>

## <BotIcon name="Display" />A DISCON panel {#panel}

A panel a választott csatornába küldött üzenet. Megjeleníti a jelenlegi szintet, az öt szint magyarázatát a szerveredre gyakorolt hatásaikkal, és öt szintgombot. A színe a jelenlegi szintet követi.

A szint váltásához kattints a megfelelő gombra. Ha a szint csak részben alkalmazható (nincs beállítva captcha, hiányzik a Közösség mód, hiányzik egy jogosultság), egy csak neked látható figyelmeztetés jelzi.

A DISCON panel egyben a [`/display staff` fenntartott helye](./display.mdx#staff): blokkokat adhatsz hozzá a `/display staff` parancsból, de a csatornája kizárólag a DISCON beállításából állítható.

## <BotIcon name="Logs" />A DISCON naplói {#logs}

Minden szintváltás bekerül a [szervernaplóidba](./moderation.mdx#logs), azzal a taggal együtt, aki végrehajtotta:

- „A **veszélyszint** 5-ről 3-ra emelkedett @Moderátor által.”
- „A **veszélyszint** 3-ról 5-re csökkent @Moderátor által.”

## Gyakori kérdések {#faq}

### Hogyan zárjak le egy egész Discord-szervert raid alatt?

Állítsd a DISCON-t az 1. szintre a paneléről vagy a `/settings` parancsból. Az `@everyone` többé nem írhat, nem reagálhat, nem beszélhet hangcsatornában, és nem használhat parancsokat, a jogosultságok pedig lefelé lépve pontosan ugyanúgy visszaállnak. Ha csak bizonyos csatornákat szeretnél lezárni, használd a [`/lock`](./channel-lock.md) parancsot.

### Melyik DISCON szintet válaszd?

Maradj az 5. szinten, amikor minden rendben, és lépj a 4. szintre óvatosságból. A 3. szinten minden érkező captchát teljesít, és a privát üzenetek le vannak zárva. A 2. szinten senki nem lép be többé, ha a captcha be van állítva. Az 1. szint ezen felül megakadályozza, hogy az `@everyone` írjon.

### Ingyenes a DISCON?

Igen, a panel és az öt szint ingyenes. Az állapot-hangcsatorna a [Premiumnak](/premium) van fenntartva, ahogy az Auto RaidMode „**Az érkezők kirúgása**” művelete is, amely a 2. és az 1. szinten hasznos, ha nincs captchád.

### Ki változtathatja meg a DISCON szintet?

Bárki, aki látja a panel csatornáját. A gombok semmilyen jogosultságot nem ellenőriznek: a csapatnak fenntartott csatorna szolgál szűrőként. Az adminisztrátorok a `/settings` parancsból is válthatnak szintet.

### A DISCON szint automatikusan változik raid közben?

Nem. A DISCON-t mindig a csapatod vezérli. Az [Auto RaidMode](./raid-mode.md) marad az automatikus védelem az érkezési hullámok ellen.

### Mi történik, ha visszalépünk az 5. szintre?

Visszaállítjuk a közepes ellenőrzést, és visszavonjuk, amit a DISCON bekapcsolt: captcha, a captcha módja, Privát üzenetek zárolása, raid mód és zárolás. Amit te magad kapcsoltál be a feljebb lépés előtt, az a helyén marad.

### A 2. szint működik captcha nélkül?

Igen, de ilyenkor a raid módot kapcsolja be, amely csak akkor rúgja ki az érkezőket, ha az Auto RaidMode művelete „Az érkezők kirúgása”. Hogy a 2. szint mindenkit megállítson, állítsd be a captchát.

### Miért írhatnak még egyes tagok az 1. szinten?

A zárolás csak az `@everyone` szerepkörtől veszi el a szót. Egy érkezéskor kapott szerepkör vagy egy csatornajogosultság, amely megadja az írás jogát, ennek ellenére visszaadja. A DISCON beállítása felsorolja ezeket a hozzáféréseket, hogy el tudd távolítani őket.

### Kötelező az állapot-hangcsatorna?

Nem, nem kötelező, és a Premiumnak van fenntartva. A panel elég a szint vezérléséhez és megjelenítéséhez.
