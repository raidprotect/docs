---
title: "Discord captcha: az új tagok ellenőrzése"
heading: "Captcha: az új tagok ellenőrzése"
sidebar_label: Captcha (Ellenőrzés)
description: "Tegyél captchát a Discord szervered bejáratára: minden új tag bizonyítja, hogy ember, a raidek és a selfbotok pedig kint maradnak."
keywords: ["ellenőrzés", "ember vagy robot", "botok belépéskor", "tagok hitelesítése", "selfbotok"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

A [raidek](/learn/discord-raid) és a [selfbotok](/learn/self-bot) automata fiókokat juttatnak a Discord szerveredre. A RaidProtect **captchája** megállítja őket a bejáratnál: minden új tagnak meg kell oldania egy kis puzzle-t, mielőtt hozzáférne a csatornáidhoz. Opcionális, és te döntöd el, mikor kötelező: minden érkezéskor, csak raid alatt, vagy a gyanús fiókoknál is.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Mire jó:** beengedi az embereket, és az első üzenetük előtt blokkolja az automata fiókokat.
- <BotIcon name="Time" />**Alapértelmezés:** bekapcsolás után minden érkezésnél érvényes, 3 próbálkozással és 30 másodperc alatt megoldandó puzzle-lel.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Érkezések', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Hogyan működik a captcha? {#working}

Egy raid szinte mindig eldobható fiókokra épül, amelyeket sorozatban hoznak létre, és mind pár másodperc alatt csatlakoznak. Egy ember erőfeszítés nélkül megold egy kis puzzle-t; egy szkript nem tudja, vagy lebukik. A captcha tehát **még azelőtt** megállítja ezeket a fiókokat, hogy egyetlen üzenetet írhatnának.

Egy **@Nem ellenőrzött** szerepkörre és egy **#ellenorzes** csatornára épül. Amikor egy felhasználó csatlakozik a szerveredhez:

1. **A bejáratnál vár.** Megkapja a **@Nem ellenőrzött** szerepkört, amely csak az **#ellenorzes** csatornához engedi hozzáférni. Itt megemlítjük, majd az említést töröljük: így találja meg a csatornát.
2. **Megoldja a feladatot.** Az „**Ellenőrző rendszer**” üzenet „**Ellenőrzés**” gombjára kattint, és a Discordból kilépés nélkül megold egy puzzle-t a [RaidProtect Activityben](#activity). Ha a [Discordon belüli billentyűzetet](#keypad) választottad, ehelyett egy képen megjelenő kódot ír be.
3. **Ha sikerül, belép.** A **@Nem ellenőrzött** szerepkör törlődik, és a tag hozzáfér a szerverhez. Ekkor kapja meg az [automatikus szerepköreit](./onboarding.md#autorole) és az [üdvözlő üzenetét](./onboarding.md#welcome-message).
4. **Ha elfogynak a próbálkozásai, szankciót kap.** A [beállításod](#difficulty) szerint kirúgjuk, jailbe kerül, vagy néhány percre blokkoljuk, mielőtt újra próbálkozhatna. A [24 órán belüli második kudarc](#lock) 24 órára zárolja a captchát.

**Az a tag, aki meg sem próbálja a captchát, alapból nincs kirúgva.** A szerveren marad, hozzáférés nélkül, amíg ellenőrzésre nem kerül. Beállíthatsz [határidőt a kirúgás előtt](#timeout).

**Az „Ellenőrző rendszer” üzenet** minden érkezőnek ugyanaz, és az **#ellenorzes** csatornába senki sem írhat. A „**Fordítás**” gomb a tag nyelvére fordítja. Ha az üzenetet törlik, a RaidProtect magától újra kiposztolja a következő érkezésnél, a Captcha képernyő megnyitásakor vagy a `/display` paranccsal.

**A naplókban** minden érkezés szerepel a fiók létrehozási dátumával, valamint a sikerek, a kudarcok és a lejárt határidők. A siker naplója megadja az elvégzett feladatot („**Activity-feladvány**”, „**Billentyűzet a Discordban**” vagy „**Beírt kód**”) és a ráfordított időt.

:::warning
A RaidProtect maga állítja be a **@Nem ellenőrzött** szerepkör jogosultságait. Átnevezheted a szerepkört és a csatornát, de ne töröld őket. A RaidProtectnek szüksége van a `KICK_MEMBERS` és a `MANAGE_ROLES` jogosultságra, és a **@Nem ellenőrzött** szerepkör fölött kell lennie.
:::

### A puzzle az Activityben {#activity}

Az „**Ellenőrzés**” gomb megnyitja a **RaidProtect Activityt**: a tag közvetlenül a Discordban old meg egy kis puzzle-t, számítógépen és mobilon egyaránt, a szervered színeivel és az [Üdvözlés](../guides/onboarding.md) csatornalinkjeivel. Egy ikonnal rendelkező [Premium](/premium) szerveren a RaidProtect logója helyett ez az ikon jelenik meg. Az ellenőrzés után itt találja meg az [üdvözlőkártyáját](./onboarding.md#welcome-message).

Az Activity véletlenszerűen kiválaszt egyet a két feladatából, azok közül, amelyeket a [Nehézségnél](#difficulty) kipipáltál:

- **A darab csúsztatása:** a tag a logót (vagy a szervered ikonját) a helyére húzza.
- **Pontok összekötése:** a tag egy vonallal sorrendben összeköti a pontokat (például 1-től 4-ig), az ujját fel nem emelve.

Raid alatt, vagy egy éppen elbukott tagnak az Activity nehezebb feladatot is adhat. Minden feladat a tag mozdulatát is ellenőrzi: a túl tökéletes, visszajátszott vagy szkripttel előállított vonalat akkor is észreveszi, ha a darab a jó helyre kerül.

<details>
<summary>Minden eset: elrontott puzzle, robot, csapati felülvizsgálat, megtagadott hozzájárulás</summary>

- **Elrontott puzzle:** minden kudarc egy próbálkozásba kerül, és a kijelölt szankció akkor lép életbe, amikor elfogynak a próbálkozások. Az Activity először közli a taggal az eredményt, majd alkalmazzuk a szankciót.
- **Siker:** a tag akkor lesz ellenőrizve, amikor elhagyja a siker képernyőt. Ha közben rákattint az „**Ellenőrzés**” gombra, az ellenőrzése azonnal érvénybe lép az Activity újraindítása helyett.
- **Robot:** az automatával megoldott captchát azonnal szankcionáljuk, ugyanúgy, mint az elfogyott próbálkozásoknál: kirúgás, jail vagy blokkolás a beállításod szerint.
- **A csapatod felülvizsgálata:** kétség esetén a tag a bejáratnál marad blokkolva, anélkül, hogy bármilyen határidő futna, a csapatod pedig automatikus captcha-jelentést kap. Ez a [jelentések](./reports.md) csatornájába érkezik, ennek hiányában a [captcha naplóiba](#logs), ennek is a hiányában a szerver naplóiba. Amint a jelentést átvették, ezt kínálja: „**Beengedés**”, „**Összekötés másik taggal**” (az [Identity Updatetel](#activity-alts)) és „**Elutasítás**”, amely a captcha kudarcának beállított műveletét hajtja végre (kirúgás, jail vagy blokkolás): a szankciók menüje itt nem jelenik meg.
- **Jail az elfogyott próbálkozások után:** ennek a jailnek nincs időtartama, és felülvizsgálati jelentést is nyit. A „**Beengedés**” feloldja a jailt, és ellenőrzöttnek tekinti a tagot; különben szankcionáld.
- **Megtagadott hozzájárulás:** ha a [hozzájárulás](#consent) lépése megjelenik, és a tag megtagadja az eszköze ellenőrzését, ugyanazt a kudarcműveletet kapja, mint az elfogyott próbálkozásoknál (kirúgás, jail vagy blokkolás).

</details>

### Ha az Activity nem nyílik meg {#fallback}

Egyes eszközökön az Activity nem indul el. Néhány másodperc után a tag ilyenkor kap egy „**Ellenőrzés a böngészőben**” gombot: ugyanaz az ellenőrzés megnyílik a böngészőjében, ahol Discorddal jelentkezik be. A link a Discord proxyján megy át, így a RaidProtect itt sem látja az IP-címét. Ha az oldal sem nyílik meg, az „**Ellenőrzés**” gombra kattintva ugyanazt a linket kapja meg újra.

### A Discordon belüli billentyűzet {#keypad}

Egyes tagok tétováznak megnyitni egy Activityt, mert csalásnak hiszik. Ehelyett felkínálhatsz nekik egy kódot, amelyet egy billentyűzeten kell beírni egy Discord üzenetben: az „**[Állapot](#display-mode)**” választóban válaszd a „**Billentyűzet a Discordban (nem ajánlott)**” lehetőséget.

- Az „**Ellenőrzés**” gomb ideiglenes üzenetben elküld a tagnak egy képet egy 5 karakteres kóddal (számok és az A–F betűk) és egy 16 gombos billentyűzetet, amelynek gombjait minden captchánál összekeverjük. A „**Törlés**” újrakezdi a beírást.
- A kódot akkor értékeljük, amikor teljes. A hibás kód egy próbálkozásba kerül, ugyanazokkal a [próbálkozásokkal és kudarcművelettel](#difficulty), mint a puzzle esetében.
- Siker esetén a tag látja, mennyi idő múlva fér hozzá a szerverhez (körülbelül tizenöt másodperc), és az „**Értesítések fogadása a szankciókról**” gombra kattintva hozzáadhatja a RaidProtectet a fiókjához: így szankcióról akkor is értesül, ha már elhagyta a szervert.
- Az „**Ellenőrző rendszer**” üzenet ugyanaz marad, a [csapat tesztje](#test-mode) pedig a billentyűzetet adja: csak az eredmény jelenik meg, semmi sem lép életbe.

:::warning Miért nem ajánlott?
A billentyűzet nem ismeri fel a dupla fiókokat, és egy robot könnyebben megoldja, mint az Activityt. A Captcha képernyő az állapot alatt emlékeztet erre. Maradj az Activitynél, hacsak a tagjaid tényleg nem fogadják el.
:::

Ha az Activityről a billentyűzetre váltasz, vagy fordítva, a captcha üzenete a helyén marad. Az [Activity hozzájárulása](#consent) nem vonatkozik a billentyűzetre: a választója eltűnik a képernyőről.

### Adatvédelem: nincs IP-cím {#privacy}

A RaidProtect nem gyűjti a captchán áteső tagok IP-címét, az Activity pedig ezt maga is kiírja a tagnak.

A robotok és a dupla fiókok felismeréséhez az Activity ellenőrzi a tag eszközét. Amit rögzítünk, az egy már látott eszköz felismerésére szolgál, nem arra, hogy ki használja. Azt a lépést, amely tájékoztatja a tagot, és kéri a hozzájárulását, a [hozzájárulás](#consent) beállításával szabályozhatod.

<details>
<summary>Amit a RaidProtect rögzít, és amit nem</summary>

- **A Discordon belül, külső oldal nélkül:** az Activity a Discordon belül nyílik meg, a kommunikációja pedig a Discord proxyján halad át, amely nem adja át nekünk a tag IP-címét. Soha nem látjuk, ezért nem tudjuk sem megőrizni, sem összehasonlítani. Ez igaz a [böngészőben végzett ellenőrzésre](#fallback) is. Maga a bot sem kapja meg: a Discord egyetlen botnak sem adja át.
- **A csapatod csak az eredményt látja:** siker, kudarc, felülvizsgálat vagy dupla fiókok kapcsolata, soha nem az eszköz jellemzőit.

</details>

A tag kérheti az ellenőrzési adatai törlését a [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot) címen. Ilyenkor újra végigmegy a captchán, a szankciói pedig megmaradnak.

A tagok ellenőrzésének különféle módjait a [captchárról és a Discordon végzett ellenőrzésről](/learn/captcha-discord) szóló cikkünkben ismerheted meg.

### A captcha által felismert dupla fiókok <span className="badge-experiment">Kísérleti</span> {#activity-alts}

Az [Identity Updatetel](./alt-accounts.md) az Activity azokat az érkezőket is felismeri, akiket valószínűleg ugyanaz a személy használ, mint a szervered egyik tagját:

<details>
<summary>Biztos kapcsolat, valószínű kapcsolat, nem alkalmazott kapcsolat: mi történik az egyes esetekben</summary>

- **Biztos kapcsolat:** a fiókok automatikusan összekapcsolódnak az [`/alt`](./alt-accounts.md#alt) parancsban. A captcha naplói jelzik ezt, az „**Szétválasztás**” és az „**Összekapcsolva marad**” lehetőséggel a fiók „...” menüjében. Ha a csoport szankcionált, vagy az [Egy fiók személyenként](./alt-accounts.md#single-account) visszatartja a másodlagos fiókjait, az érkező megkapja a csoport szankcióját, vagy karanténba kerül.
- **Valószínű kapcsolat:** ha az [Egy fiók személyenként](./alt-accounts.md#single-account) aktív, a tag felülvizsgálatra kerül. Az „**Összekötés másik taggal**” összekapcsolja őket az `/alt` parancsban, és beengedi a tagot; ha egyik fiókot sem ismerte fel, egy ablak kéri, hogy válaszd ki a tagot („**A szerveren már meglévő fiók**”). Ha nem aktív, a tag belép, a csapatod pedig [dupla fiók riasztást](./alt-accounts.md#alerts) kap: minden valószínű fiók külön sort kap benne, az „**Összekapcsolás**” és a „**Szétválasztva marad**” lehetőséggel a „...” menüjében. Egy választás eldönti a sort, és megnevezi, ki tette; a riasztás akkor van kezelve, amikor minden sora el van intézve.
- **Nem alkalmazott biztos kapcsolat:** semmi sem kapcsolódik össze magától, ha a csoport egyik fiókja a szerver csapatához tartozik, ha az érkező több `/alt` csoporthoz kapcsolódik, vagy ha mindkét fióknak már van saját csoportja (két csoportot soha nem vonunk össze magától). A kapcsolatot ilyenkor ugyanígy javasoljuk neked.

</details>

Csak a saját szervered fiókjait mutatjuk meg neked: a többi szerverről semmit sem árulunk el. Azt a bizonyossági szintet, amelytől kezdve a csapatot riasztjuk, és azt, amelytől kezdve a captcha magától összekapcsol, a [dupla fiók riasztásokban](./alt-accounts.md#alerts) állíthatod be.

<ExperimentCard title="Identity Update">

Az **Identity Update** kísérleti funkció, amely csak <PremiumTag /> szervereknek érhető el.

</ExperimentCard>

## <BotIcon name="Settings" />Hogyan állítsam be a captchát? {#config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Captcha**” melletti „**Beállítás**” gombra.
4. Válaszd ki azt a csatornát, ahol a captchákat megoldják, vagy használd a „**Hozz létre egyet nekem**” gombot.
5. Kattints a „**Bekapcsolás**” gombra. A **@Nem ellenőrzött** szerepkör létrejön, és a jogosultságai minden csatornán beállítódnak.

A captcha **Mindig** indítással, 3 próbálkozással, 30 másodperc alatt megoldandó puzzle-lel és kirúgás előtti határidő nélkül indul. Ezután minden beállítást ugyanezen a képernyőn módosíthatsz. Az alábbi szakaszok fentről lefelé követik.

<Settings start="captcha" />

### Állapot {#display-mode}

<SettingsPath to={['Érkezések', 'Captcha', 'Állapot']} />

Az „**Állapot**” választó be- vagy kikapcsolja a captchát:

| Választás | Hatás |
|---|---|
| „**Bekapcsolva**” | Az „**Ellenőrző rendszer**” üzenet kikerül a csatornába, az érkezők pedig az [indításnak](#trigger) megfelelően teljesítik a captchát. |
| „**Billentyűzet a Discordban (nem ajánlott)**” | Ugyanaz, mint a „**Bekapcsolva**”, de a feladat egy kód, amelyet a [Discordon belüli billentyűzeten](#keypad) kell beírni, Activity nélkül. |
| „**Kikapcsolva**” | Nincs több ellenőrzés: az érkezők közvetlenül hozzáférnek a szerverhez. A beállításod megmarad. |
| „**Törlés**” | Törli a beállítást és az ellenőrző szerepkört. A RaidProtect megerősítést kér. |

:::tip
Ha azt szeretnéd, hogy a captcha raidek idején kevésbé legyen feltűnő, ahelyett hogy kikapcsolnád, állítsd az [indítását](#trigger) **Automatikus** értékre.
:::

### Indítás {#trigger}

<SettingsPath to={['Érkezések', 'Captcha', 'Indítás']} />

Az „**Indítás**” választó azt határozza meg, mikor teljesítik az érkezők a captchát:

| Indítás | Mikor érvényes a captcha |
|---|---|
| **Mindig**, alapértelmezett | Minden érkezéskor, feltétel nélkül. |
| **Automatikus** | Csak raid vagy magas DISCON-szint alatt. A többi érkező közvetlenül belép. |
| **Intelligens** | Ugyanaz, mint az Automatikus, plusz a gyanúsnak tűnő fiókok. |

Az **Automatikus** esetén a captcha raid alatt csak akkor kötelező, ha az [Auto RaidMode](./raid-mode.md#action) beállítása „**Küldés a captchára**” vagy „**Captcha felfüggesztve a raid alatt**”, a [DISCON](./discon.md) riasztás alatt pedig a 3. szinttől.

Az **Intelligens** indítás kiértékeli minden érkező profilját. Azt a tagot, akit a csapatod kézzel jóváhagyott, soha nem tekintjük gyanúsnak.

### Csatorna és szerepkör {#channel}

- **Ellenőrző csatorna:** a „**Szerkesztés**” gomb módosítja azt a csatornát, ahová az „**Ellenőrző rendszer**” üzenet kerül. Figyelmeztető ikon jelenik meg, ha a csatornával baj van, lásd a [képernyő riasztásait](#alerts). Ugyanez a képernyő választja ki a [captcha naplóinak](#logs) csatornáját is.
- **Az ellenőrzés alatt álló tagok szerepköre:** a **@Nem ellenőrzött** szerepkör, amely bekapcsoláskor jön létre. A képernyőről nem módosítható, de a szerver beállításaiban átnevezheted.

### Nehézség {#difficulty}

<SettingsPath to={['Érkezések', 'Captcha', 'Nehézség']} />

Kattints a „**Szerkesztés**” gombra a „**Nehézség**” sor mellett, amely összefoglalja ezeket a beállításokat, hogy egy ablakban módosítsd őket.

<SettingsModal name="captchaDifficulty" />

| Beállítás | Értékek | Alapértelmezett |
|---|---|---|
| „**Próbálkozások**” | 1–10 próbálkozás | 3 próbálkozás |
| „**Elfogyott próbálkozás**” | „**Elfogyott próbálkozás: Kirúgás**”, „**Elfogyott próbálkozás: Jail**” vagy „**Elfogyott próbálkozás: Blokkolás 10 percre**” | Kirúgás |
| „**Megoldási idő**” | Kikapcsolva, 15, 30 vagy 45 másodperc, 1, 2, 3 vagy 5 perc: a puzzle megoldására hagyott idő, az első feladattól számítva | 30 másodperc |
| „**Felkínált feladatok**” | „**Puzzle**” (a darab csúsztatása a helyére) és „**Pontok összekötése**”, legalább egy: minden új feladatot véletlenszerűen húzunk a kipipáltak közül. Csak az Activityvel | Mindkettő |

Amikor elfogynak a próbálkozások:

- Az „**Elfogyott próbálkozás: Kirúgás**” kiküldi a tagot a szerverről.
- Az „**Elfogyott próbálkozás: Jail**” a tagot [jailbe](./sanctions.mdx#jail) teszi. Ehhez Jail szerepkör kell, amelyet a „**Moderálás**” > „**Szankciók**” lapon állíthatsz be.
- Az „**Elfogyott próbálkozás: Blokkolás 10 percre**” a tagot a szerveren tartja: 10 percet vár, majd új próbálkozásokkal kezdi újra.

Mindhárom esetben egy 24 órán belüli második elfogyott próbálkozási ciklus bekapcsolja a [24 órás zárolást](#lock).

:::tip Beállítási példa
Egy mindenki számára nyitott közösségi szerveren hagyd az indítást **Mindig** értéken, 3 próbálkozással és 30 másodperccel, az „**Elfogyott próbálkozás: Blokkolás 10 percre**” beállítással: egy valódi tag, aki hibázik, gyorsan újra próbálkozhat, egy szkript viszont csak az idejét pazarolja. Egy zártabb szerveren, ahová főleg meghívóval lépnek be, válaszd inkább az **Automatikus** indítást: a captcha csak raid vagy magas DISCON-riasztás alatt kötelező, az [Auto RaidMode](./raid-mode.md#action) beállításától függően.
:::

### Emlékeztető az ellenőrizetlenek számára <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Aki nem oldotta meg a captchát, gyakran elfelejti. A RaidProtect emlékezteti: a választott napokon megemlíti a **@Nem ellenőrzött** szerepkört a captcha csatornájában, majd egy-két másodperccel később törli az üzenetét. Minden tag, aki még nem oldotta meg, értesítést kap, amely visszavezeti a captchához, a csatornában pedig nem marad nyom.

Itt: <SettingsPath to={['Érkezések', 'Captcha', 'Emlékeztető az ellenőrizetlenek számára']} /> kattints az „**Emlékeztető**” gombra, hogy egy ablakban beállítsd:

| Beállítás | Értékek |
|---|---|
| „**Gyakoriság**” | „**Minden nap**”, vagy minden 2.–7. nap |
| „**Sáv, a szerver időzónájában**” | 3 órás időszak, „**0 és 3 óra között**” értéktől „**21 és 0 óra között**” értékig |
| „**Kivéve ezeken a napokon**” | a hét azon napjai, amikor az emlékeztető nem megy ki, például a hétvége |

A küldés időpontja a sávon belül minden nap változik, a [szerver időzónája](./transparency.md#recap-schedule) szerint. Nem megy ki semmi, ha egyetlen tag sem rendelkezik a **@Nem ellenőrzött** szerepkörrel. Ha a RaidProtect nem tud írni a captcha csatornájába, az „**Emlékeztető az ellenőrizetlenek számára**” sor riasztást mutat, és megnevezi a hiányzó jogosultságokat.

</PremiumCard>

### 24 órás zárolás a második kudarcnál {#lock}

A próbálkozások minden elfogyott ciklusa feljegyződik a tagnál, akkor is, ha utána elhagyja a szervert; az elrontott próba után távozó tag is beleszámít. A **24 órán belüli második kudarc** 24 órára zárolja a captchát: a tag nem próbálkozhat újra, még ha elhagyja is a szervert, majd visszatér.

- A „**Blokkolás**” művelettel a blokkolás a zárolás végéig meghosszabbodik, és a kudarcnapló jelzi ezt.
- A captcha sikeres teljesítése törli a zárolást.
- Nincs mit beállítani: a zárolás minden captchát használó szerveren érvényes, és csak arra a szerverre vonatkozik.

### Kirúgás előtti határidő {#timeout}

<SettingsPath to={['Érkezések', 'Captcha', 'Kirúgás előtti határidő']} />

Ez a határidő a tag érkezésétől számít: ha nem kerül ellenőrzésre időben, a kudarcnak beállított műveletet kapja (kirúgás, jail vagy blokkolás). A határidő akkor is megmarad, ha a bot újraindul.

Válaszd a „**Kikapcsolva**” (alapértelmezett), 5, 15 vagy 30 perc, 1 óra lehetőséget, vagy egy „**Egyéni érték**”-et 30 másodperctől 1 óráig, a <PremiumTag /> esetén akár 24 óráig. A 15–30 perces határidő időt hagy egy valódi tagnak, hogy visszatérjen a Discordra és megoldja a captchát, és kiküldi azokat a fiókokat, amelyek soha nem fognak visszatérni.

:::warning
Kikapcsolt határidő mellett az ellenőrizetlen fiókok a szerveren maradnak, és privát üzenetet írhatnak a tagjaidnak. Állíts be határidőt, vagy zárd le a privát üzeneteket a [Privát üzenetek zárolásával](./dm-lock.mdx). 15 percen túl a képernyő azt is kéri, hogy kapcsold be a Privát üzenetek zárolását: ez alatt az egész határidő alatt az ellenőrizetlen fiókok a szerveren maradnak.
:::

### Az Activity hozzájárulása {#consent}

<SettingsPath to={['Érkezések', 'Captcha', 'Az Activity hozzájárulása']} />

A puzzle előtt az Activity megjeleníthet egy lépést, amely tájékoztatja a tagot a rögzített adatokról, és kéri a hozzájárulását. Az „**Az Activity hozzájárulása**” választó azt határozza meg, kinek jelenjen meg:

| Választás | Kinek jelenik meg a lépés |
|---|---|
| „**Az EGT tagjai**”, alapértelmezett | Az Európai Gazdasági Térség tagjainak, és azoknak, akiknek az országa ismeretlen, őket EGT-tagként kezelve. |
| „**Mindenki**” | Minden tagnak, országtól függetlenül. |

Az a tag, aki megtagadja, a kudarcnak beállított műveletet kapja, ugyanúgy, mint az elfogyott próbálkozások után.

### Naplók {#logs}

Ha a szervered népszerű, a captcha naplói elárasztják a fő naplócsatornádat. Ha másik csatornába szeretnéd küldeni őket, nyisd meg ezt: <SettingsPath to={['Érkezések', 'Captcha', 'Ellenőrző csatorna']} />, kattints a „**Szerkesztés**” gombra, majd válassz egyet az ellenőrző csatorna alatti „**A Captcha naplói**” mezőben. Ha nincs csatorna kiválasztva, a szerver naplócsatornájába kerülnek. Ezt a beállítást az „**Eszközök**” > „**RaidProtect-naplók**” lapon is megtalálod, a „**Captcha**” sorban.

A captcha csatornája nem kaphat naplókat, mert az ellenőrizetlen tagok hozzáférnek: a RaidProtect nem engedi naplócsatornának kiválasztani, és nem engedi captcha-csatornának azt a csatornát, amely naplókat kap.

### A Captcha képernyő riasztásai {#alerts}

A RaidProtect magától észleli a jogosultsági problémákat, a Discord [üdvözlési folyamatában](../guides/onboarding.md) láthatatlan ellenőrző csatornát és a **@Nem ellenőrzött** szerepkör szivárgásait. A Captcha képernyő keretekben mutatja őket, és felkínálja a javításukat:

<details>
<summary>A négy lehetséges riasztás és a megoldásuk</summary>

- **A csatorna érkezéskor nem látható:** az ellenőrző csatorna egyik alapértelmezett csatornában sincs a Discord Üdvözlés folyamatában. Kattints az „**Áthelyezés ide:** _kategória_” vagy az „**Új kategória létrehozása**” gombra, hogy kijavítsuk, vagy kövesd az [Üdvözlés útmutatóját](../guides/onboarding.md).
- **A @Nem ellenőrzött szerepkör szivárgásai:** a Discord Üdvözlés folyamata által a **@Nem ellenőrzött** szerepkörrel egy időben adott szerepkörök megkerülik az ellenőrzést, a **@Nem ellenőrzött** szerepkör jogosultságokat hordoz, az `@everyone` rendelkezik az `ADMINISTRATOR` jogosultsággal, vagy az ellenőrzés alatt álló (vagy jailben lévő) tagok számára csatornák továbbra is láthatók. A „**Javítás**” gomb elrejti az érintett csatornákat. Ha ez szándékos, a „**Megjelölés rendben lévőként**” kikapcsolva tartja a riasztást, ugyanúgy, mint az [audit](./audit.md#ignore) kivételei.
- **Magas ellenőrzési szint:** ez a Discord-szint 10 percet vár, mielőtt írni lehetne. A captcha már szűri a belépést: a captchához ajánlott szint a **Közepes**.
- **Hiányzó jogosultságok:** a RaidProtectnek szüksége van a `KICK_MEMBERS` és a `MANAGE_ROLES` jogosultságra.

</details>

Miután megoldottad a problémát, kattints a „**Frissítés**” gombra.

### A captcha tesztelése {#test-mode}

Nincs mit bekapcsolni: a csapatod egy már ellenőrzött tagja (a tulajdonos, vagy az **Adminisztrátor** vagy **Szerver kezelése** jogosultsággal rendelkező tag) bármikor rákattinthat az „**Ellenőrzés**” gombra, hogy újra végigmenjen a captchán. A próbálkozások és a megoldási idő úgy érvényesek, mint egy érkezőnél. Semmi sem lép életbe: a captcha naplója („**A csapat tesztje**”) megmondja, mi történt volna.

A Captcha képernyő tetején lévő „**A captcha tesztelése**” gomb is ugyanígy nyitja meg az Activityt (ugyanazzal a szükséges jogosultsággal), még azelőtt is, hogy ellenőrző csatornát választottál volna.

## <BotIcon name="Role" />Szerepkör adása a captcha után {#autorole}

<Anchor id="additional-features" />Ha a captcha aktív, az [automatikus szerepköröket](./onboarding.md#autorole) a sikeres megoldás után kapják meg. Ezeket itt állíthatod be: <SettingsPath to={['Érkezések', 'Automatikus szerepkörök']} />, és már nem a captchában. Többet is választhatsz, és a korábbi beállításodat automatikusan átvettük.

Tedd ide azt a szerepkört, amely megnyitja a csatornáidat. Ha a csatornáid ennek a szerepkörnek vannak fenntartva, az ellenőrizetlen fiók nem látja őket.

## <BotIcon name="User" />Tag visszaküldése a captchára {#reverify}

Egy fiók gyanúsnak tűnik érkezése után, vagy a captcha bekapcsolása előtt lépett be? Küldd vissza a captchára:

<Command name="/reverify (member) [reason]" />

Jobb gombbal is kattinthatsz a tagra: **Alkalmazások** → **Küldés a captchához**.

A tag elveszíti a szerepköreit, megkapja a **@Nem ellenőrzött** szerepkört, és újra végigmegy az ellenőrzésen, mint egy érkező. Ha sikerül, visszakapja a szerepköreit. Ha elbukik, érvényes a kudarcszabályod (kirúgás, jail vagy blokkolás), valamint a [kirúgás előtti határidő](#timeout). A visszaküldés a tag előéletében szankcióként rögzül „**Visszaküldés a captchához**” néven.

A RaidProtectnek szüksége van a **Szerepkörök kezelése** és a **Tagok kirúgása** jogosultságra. A visszaküldés elutasításra kerül, ha:

- a szerver tulajdonosáról van szó;
- a tag legmagasabb szerepköre egy szinten van a tiéddel, vagy fölötte;
- a tag már ellenőrzés alatt áll;
- a tag jailben van: előbb oldd fel a jailt, különben a captcha megoldása visszaadná neki azt a hozzáférést, amelyet a jail elvesz.

## <BotIcon name="Key" />Tag beengedése captcha nélkül {#bypass}

Egy partnernek, vendégnek vagy most felvett moderátornak várakozás nélkül be kell lépnie? Mentesítsd a captcha alól:

<Command name="/bypass captcha [user]" />

Cseréld a `[user]` részt az [azonosítójára](../guides/id.mdx). 10 perce van, hogy a captcha megoldása nélkül csatlakozzon a szerverhez: értesítsd. Ha már a szerveren van, a captcha automatikusan megoldottnak számít. Felhasználó nélkül a parancs a jelenleg mentesített felhasználók listáját mutatja.

## <BotIcon name="AntiraidWhite" />A captcha használata az anti-raiddel {#raid}

A captcha az érkezések többi védelmével együtt dolgozik:
- **[Auto RaidMode](./raid-mode.md#action):** a „**Küldés a captchára**” művelettel a hullám érkezői kirúgás helyett átmennek a captchán. A „**Captcha felfüggesztve a raid alatt**” esetén a captcha mögött várakoznak, és a hullám után teljesítik.
- **[Minimális fiókkor](./onboarding.md#minage):** a „**Visszatartás belépéskor**” művelet egy túl új fiókot egy olyan captchán tart, amelyet csak a kor elérése után tud megoldani.
- **[DISCON](./discon.md#captcha):** a 4. szinttől a captcha be van kapcsolva, ha be van állítva, még akkor is, ha kikapcsoltad. A 3. szinttől minden érkezőre kötelező, az indítástól függetlenül.

## Gyakori kérdések {#faq}

### Hogyan tegyek captchát a Discord szerveremre?

Add hozzá a RaidProtectet a szerveredhez, futtasd a `/settings` parancsot, nyisd meg az „**Érkezések**” lapot, és kattints a „**Captcha**” melletti „**Beállítás**” gombra. Válassz ellenőrző csatornát, vagy hagyd, hogy a RaidProtect létrehozzon egyet, majd kattints a „**Bekapcsolás**” gombra. A **@Nem ellenőrzött** szerepkört és a jogosultságait helyetted létrehozzuk.

### Ingyenes a RaidProtect captchája?

Igen. A [Premium](/premium) további lehetőségeket ad: az [ellenőrizetlenek emlékeztetőjét](#reminder), akár 24 órás [kirúgás előtti határidőt](#timeout) és a szervered ikonját az Activityben.

### Miért nem látják az új tagok az ellenőrző csatornát?

Ellenőrizd, hogy a csatorna szerepel-e a Discord üdvözlési folyamatának alapértelmezett csatornái között. Ha nem, a Captcha képernyő [riasztást](#alerts) mutat, és felkínálja, hogy áthelyezd egy kategóriába, vagy létrehozz egyet. Követheted az [üdvözlési folyamat útmutatóját](../guides/onboarding.md) is.

### Lekéri a captcha a tagok IP-címét?

Nem. Az Activity a Discordon belül nyílik meg, és a Discord proxyján halad át, amely nem adja át nekünk az IP-címet. Ez igaz a böngészőben végzett ellenőrzésre is. Lásd: [Adatvédelem](#privacy).

### Hogyan küldhetek captchára egy már a szerveren lévő tagot?

Használd a `/reverify (tag)` parancsot, vagy kattints jobb gombbal a tagra, majd **Alkalmazások** → **Küldés a captchához**. Az ellenőrzés idejére elveszíti a szerepköreit, és sikeres megoldás esetén visszakapja őket.

### Mennyi idő van a captcha megoldására?

A tag alapértelmezés szerint 3 próbálkozást kap (1–10), és alapértelmezés szerint 30 másodpercet a puzzle megoldására (kikapcsolható, legfeljebb 5 perc), az első feladattól számítva. Alapértelmezés szerint nincs kirúgási határidő, de beállíthatsz egyet legfeljebb 1 óráig (a [Premiummal](/premium) 24 óráig).

### Mi történik, ha egy tag elbukik a captchán?

Ha elfogynak a próbálkozásai, kirúgjuk a szerverről, vagy ha ezt választottad, jailbe kerül, illetve 10 percre blokkoljuk, mielőtt újra próbálkozhatna. Ha másodszor is elbukik 24 órán belül, a captcha 24 órára zárolódik, és a tag nem próbálkozhat újra, még ha elhagyja is a szervert, majd visszatér. A siker törli a zárolást. Lásd a [24 órás zárolást](#lock).

### Az ellenőrizetlen tagokat automatikusan kirúgják?

Új captchánál nem: a kirúgás előtti határidő alapértelmezés szerint ki van kapcsolva. Az ellenőrizetlen tagok a szerveren maradnak, a csatornákhoz való hozzáférés nélkül. Állíts be kirúgás előtti határidőt, vagy zárd le a szerver privát üzeneteit, hogy ne írhassanak privátban a tagjaidnak. Premiummal az [emlékeztető az ellenőrizetleneknek](#reminder) figyelmezteti őket, hogy ellenőrizzék magukat.

### Mi van, ha egy tag nem tudja megnyitni az Activityt?

Kap egy linket, amellyel ugyanazt az ellenőrzést elvégezheti a böngészőjében, Discorddal bejelentkezve. Lásd: [Ha az Activity nem nyílik meg](#fallback).

### A tagjaim nem hajlandók megnyitni az Activityt, mit tegyek?

Állítsd a captcha állapotát „**Billentyűzet a Discordban (nem ajánlott)**” értékre: a feladat egy kód lesz, amelyet egy billentyűzeten kell beírni, anélkül, hogy elhagyná a Discordot. A billentyűzet kevésbé biztonságos, mint az Activity, és nem ismeri fel a dupla fiókokat. Lásd: [A Discordon belüli billentyűzet](#keypad).

### Be lehet kapcsolni a captchát csak raid idejére?

Igen. Állítsd az indítását **Automatikus** értékre, az Auto RaidMode műveletét pedig „**Küldés a captchára**” vagy „**Captcha felfüggesztve a raid alatt**” értékre. A többi időben az érkezők közvetlenül belépnek.

### Be kell kapcsolni a Discord Közösség funkcióját a captcha használatához?

Nem, a captcha a Közösség nélkül is működik. Ha be van kapcsolva, ellenőrizd, hogy az ellenőrző csatorna szerepel-e az [Üdvözlés](../guides/onboarding.md) alapértelmezett csatornái között.

### Felmenthető egy tag a captcha alól?

Igen, a `/bypass captcha [user]` paranccsal. A tag 10 percet kap arra, hogy a captcha megoldása nélkül csatlakozzon, és ha már a szerveren van, a captcha automatikusan megoldottnak számít.

### Átnevezhető a @Nem ellenőrzött szerepkör és az #ellenorzes csatorna?

Igen, szabadon átnevezheted őket. Ne töröld őket, mert a RaidProtectnek szüksége van rájuk a captcha működéséhez, és a jogosultságaikat automatikusan beállítja.
