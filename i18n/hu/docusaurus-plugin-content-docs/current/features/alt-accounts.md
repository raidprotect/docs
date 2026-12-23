---
title: Többes fiókok
description: "A RaidProtect többes fiók funkciója összeköti ugyanazon személy fiókjait a Discord-szerveren: ha az egyiket kitiltják, a többit is, kijátszás nélkül."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

A **többes fiókok** lehetővé teszik a csapatodnak, hogy kijelentse: több Discord-fiók ugyanahhoz a személyhez tartozik. Az egyik [szankciói](./sanctions.mdx) ilyenkor a többire is kiterjednek: a kitiltott tag nem tér vissza egy második fiókkal, hogy kijátssza a szankcióját.

<ExperimentCard title="Identity Update">

A többes fiókok az **Identity Update** részei, kísérleti fázisban vannak, és már elérhetők bétában.

</ExperimentCard>

## ❓ Hogyan működik? {#working}

- **Személyenként egy csoport**: egy csoport azokat a fiókokat fogja össze, amelyeket a csapatod ugyanannak a személynek tekint. A csoportok a te szervereden belül élnek: semmi sem oszlik meg más szerverekkel.
- **Megosztott szankciók** ([Prémium](/hu/premium)): a kitiltás, a kirúgás, a némítás, a jailbe zárás és az időkorlát kiterjed a csoport többi fiókjára, abban a [módban](#modes), amelyet az egyes szankciókhoz választasz. A szankció a megcélzott fiók nevén marad, a többi csak az állapotát kapja meg. Sosem terjed ki a szervert moderáló fiókokra (adminisztráció, szerverkezelés, kitiltás, kirúgás vagy tagok időkorlátozása), a tulajdonosra és a botokra. Prémium nélkül a fiókok összeköthetők és megtekinthetők, de egy szankció sem terjed ki: a szankció naplója ilyenkor megnevezi a tag többi fiókját.
- **Közös feloldás**: ha bármelyik fiók szankcióját feloldod, az mindenkiét feloldja, Prémiummal vagy anélkül.
- **Csoportos keresés**: egy fiók [szankcióinak keresése](./sanctions.mdx#search) a csoport többi fiókjának szankcióit is megmutatja.
- **A Discord AutoModja**: a Discord AutoModja által kiszabott időkorlátok és némítások az összekötött fiókokra is kiterjednek.
- **A captcha általi felismerés**: a [captcha Activityje](./captcha.md#activity-alts) maga is összekötheti azt a két fiókot, amelyről biztos, hogy ugyanaz a személy, vagy [riaszthatja a csapatodat](#alerts) egy valószínű kapcsolatról. Az eszközre támaszkodik, [soha nem az IP-címre](#ip).
- **Naplók**: a kapcsolatok, az eltávolítások és a főfiók változásai bekerülnek a [moderációs naplókba](./moderation.mdx#logs). A szankció naplója megnevezi az összekötött fiókokat a felhasználónevükkel, és embed formátumban egy „**Kapcsolt fiókok**” gombot hordoz, amely megnyitja a szankcionált tag `/alt` panelét.

**Korlátok:** nincs korlát a csoportonkénti fiókok és a csoportok számára. Egy szankció egyszerre **10 összekötött fiókra** terjed ki: a többit a következő üzenetüknél vagy érkezésükkor szankcionálja, a szankció alatti gomb pedig azonnal szankcionálja őket.

## 🔗 Fiókok összekötése az /alt paranccsal {#alt}

Használd a parancsot: ```/alt [user] [other]```

- Opció nélkül: megjeleníti a szerver összekötött fiókcsoportjainak listáját. A „**Fiókok összekötése**” gomb két szervertagot köt össze, vagy két, a szerveren nem lévő fiókot az azonosítójuk alapján.
- A `[user]` opcióval: megjeleníti a fiók csoportját, vagy csak magát a fiókot, ha nincs más fiókhoz kötve. Minden fiók az állapotával jelenik meg (Ki van tiltva a szerverről, A szerveren van, Nincs a szerveren, karanténban), a főfiók az élen.
- A `[user]` és az `[other]` opcióval: közvetlenül összeköti a két fiókot, ugyanazon személyként megjelölve őket.

Ha a csoport valamelyik fiókja már ki van tiltva ([Prémium](/hu/premium)), az összekötött fiókok közös kitiltáson osztoznak: a RaidProtect felajánlja, hogy a többi fiókot is „**Kitiltás vele együtt**”, hogy a kitiltott fiók „**Kitiltás feloldása**” mindenkinek, vagy hogy döntesz „**Később**”.

A `[user]` és az `[other]` helyére írd a kívánt fiókok megemlítését vagy [azonosítóját](../guides/id.mdx). A botok nem köthetők össze.

Egy csoport paneljéről:

- A „**Tag összekötése**” hozzáad egy fiókot a csoporthoz: egy szervertagot, vagy egy, a szerveren nem lévő fiók Discord-azonosítóját.
- Minden fióknak saját „...” menüje van: a „**Főfiók**” azt teszi a megmaradó fiókká, ha az [Egy fiók személyenként](#single-account) aktív, a „**A /alt megnyitása**” megjeleníti a paneljét, az „**Eltávolítás a csoportból**” pedig megszünteti az összekötést. Az eltávolított fiókot már nem kezeli ugyanazon személyként, de ha a csoporttal együtt kitiltották, kitiltva marad.

A tag összekötött fiókjait a [`/modview` moderációs nézetben](./moderation.mdx#modview) is megtalálod, a „**Kezelés**” gombbal.

:::info
Az `/alt` parancs és a gombjai a **Tagok kitiltása** jogosultságot igénylik.
:::

## 🛠️ A többes fiókok beállítása {#config}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderáció**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Többes fiókok**” mellett.

<Settings start="alts" />

A képernyő az ingyenes [Egy fiók személyenként](#single-account) beállítással nyílik, majd az összekötött fiókok szankciói következnek, Prémiumnak jelölve ott, ahol azok.

### Az összekötött fiókok szankciói <span className="badge-premium">Prémium</span> {#modes}

Minden szankcióhoz válaszd ki, hogyan terjedjen ki a csoportra:

1. A Többes fiókok képernyőjén kattints a „**Szerkesztés**” gombra „**A kapcsolt fiókok szankciói**” mellett.
2. Az ablakban válassz módot minden szankcióhoz.

A képernyő „**Mindent erre állít…**” választója ugyanazt a módot alkalmazza az összes szankcióra egyszerre.

<SettingsModal name="altsModes" />

| Mód | Hatás | Érintett szankciók |
|---|---|---|
| „**Azonnal**” *(alapértelmezett)* | Kitiltás: az összes összekötött fiókot azonnal kitiltja, jelen vannak vagy sem. Kirúgás: a szerveren jelen lévő összekötött fiókokat is kirúgja. Némítás, jailbe zárás és időkorlát: a jelen lévő fiókokat azonnal szankcionálja, a többit az érkezésükkor. | Mind |
| „**A jelenlévők azonnal, a többiek érkezéskor**” | A jelen lévő fiókokat azonnal kitiltja, a hiányzókat akkor, ha a kitiltás alatt csatlakoznak a szerverhez. | Kitiltás |
| „**Csapda**” | Csak a megcélzott fiók kap szankciót. A csoport másik fiókját, amely a szankció alatt érkezik vagy ír, kijátszásnak veszi, és megkapja a [kijátszás szankcióját](#evasion). | Mind a kirúgás kivételével |
| „**Kikapcsolva**” | A szankció csak a kiválasztott fiókot érinti. | Mind |

### Csoportos szankció {#group-sanction}

Ha egy szankció több fiókra is kiterjed, az előzményekben ([`/sanctions`](./sanctions.mdx#search), `/modview`) **egyetlen csoportos szankcióként** jelenik meg (például „**Csoportos kitiltás**”), amely felsorolja az érintett fiókokat („**Fiókok**”), mindegyik állapotával. Minden fiók megtartja a saját sorát, amely a „A csoportos szankció része” jelölést viseli. A csoportos szankció visszavonása, törlése vagy módosítása (indok, időtartam) az összes fiókra egyszerre hat. Egy fiók csak a saját sorát látja a `/my-sanctions` parancsban.

### Kijátszás szankciója {#evasion}

A kijátszás szankciója a „**Csapda**” módban elkapott összekötött fiókra vonatkozik: a csoportja szankciója alatt érkezik a szerverre vagy ír rajta.

1. A Többes fiókok képernyőjén kattints a „**Szerkesztés**” gombra a „**Kijátszás szankciója**” mellett.
2. Az ablakban válaszd ki a „**Szankciót**” és szükség esetén az „**Időtartamot**”.

<SettingsModal name="altsEvasion" />

- „**A szankció hátralévő része**” *(alapértelmezett)*: a fiók a csoport szankcióján osztozik annak végéig, a saját nevén szankció nélkül.
- **Egy szankció** (kitiltás, kirúgás, némítás, jailbe zárás vagy időkorlát): a fiók nevén kerül kiszabásra, saját időtartammal, majd az egész csoportra érvényes. A némítás vagy a jailbe zárás visszatér, ha a fiók elhagyja a szervert, majd újra csatlakozik. Hagyd üresen az időtartamot a végleges szankcióhoz (pl. `1h`, `3d`, `2w`).

:::info
Az időkorlát mindig igényel időtartamot, legfeljebb 28 napot. A némítás és a jailbe zárás megköveteli, hogy a [szerepkörük](./sanctions.mdx#config) be legyen állítva.
:::

### Egy fiók személyenként {#single-account}

Ezzel a beállítással, amely ingyenes, akárcsak a captcha általi felismerés, csak az egyes csoportok **főfiókja** mozoghat a szerveren. A többi fiók **karanténba** kerül a [Jail szerepkörrel](./sanctions.mdx#jail) („**Karantén**” szankció az előzményekben). Maguktól kikerülnek belőle, ha ők lesznek a főfiók, vagy ha eltávolítják őket a csoportból.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderáció**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Többes fiókok**” mellett.
4. Kattints a „**Bekapcsolás**” gombra az „**Egy fiók személyenként**” mellett.

:::info
Ehhez a beállításhoz [Jail szerepkör](./sanctions.mdx#jail) kell. Ha nincs, egy ablak felajánlja a „**A jail bekapcsolása és beállítása**” lehetőséget: a beállítás bekapcsol, a másodlagos fiókok pedig karanténba kerülnek, amint a szerepkör létezik.
:::

Egy csoport főfiókjának módosításához használd az `/alt` parancsot az egyik fiókkal, majd a „**Csoport egy fiókjának módosítása**” választót.

A RaidProtect megjegyzi, hogy egy kapcsolatot a csapatod vagy a bot hozott-e létre (a [captcha](./captcha.md#activity-alts)). Ha kézzel megerősíted a bot által létrehozott kapcsolatot, az a csapatod kapcsolatává válik, a csapatod által létrehozott kapcsolat pedig sosem lesz újra a bot kapcsolata.

### Többes fiók riasztások {#alerts}

A captchánál az az érkező, aki valószínűleg egy szervertagodhoz kapcsolódik, riasztja a csapatodat, amely összeköti vagy sem. A hivatalból létrehozott kapcsolat nem riaszt. Ha szankcionálsz egy tagot, akinek a RaidProtect valószínű többes fiókjait ismeri, azt is jelzi neked, a szankció megerősítésében vagy egy „**Valószínű többes fiók: … (szankcionált tag)**” riasztással.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderáció**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Többes fiókok**” mellett.
4. A „**Többes fiók riasztások**” soron kattints a „**Küszöbök**” vagy a „**Csatorna és szerepkör**” gombra. A sor összegzése leírja az egyes küszöböket, és megnevezi a csatornát és a szerepkört.

**Küszöbök:**

| Beállítás | Értékek | Alapértelmezett |
|---|---|---|
| „**Riasztási küszöb**” | „**Soha**” (a kétségek a captcha naplóiban maradnak), „**Gyenge**”, „**Valószínű**” vagy „**Erős**”: az a megbízhatóság, amelytől a csapat riasztást kap | Valószínű |
| „**Automatikus kapcsolási küszöb**” | „**Valószínű**”, „**Erős**” vagy „**Soha hivatalból**”: az a megbízhatóság, amelytől a captcha magától köt össze. A csapatot és a már kialakult csoportokat sosem köti össze hivatalból | Erős |

A riasztási küszöb szigorúan az automatikus kapcsolási küszöb alatt marad.

**Csatorna és szerepkör:** válaszd ki a „**Riasztási csatornát**” (nem kötelező: ha nincs, a [jelentések](./reports.md) csatornája, majd a captcha naplói következnek, említés nélkül) és az „**Említést**”: egy szerepkört, az @everyone vagy a @here címzettet. A „**A csatorna létrehozása**” és „**A szerepkör létrehozása**” jelölőnégyzetek lehetővé teszik, hogy a RaidProtect létrehozzon egy #tobbes-fiok-riasztasok csatornát, amely az @everyone számára zárt, és egy „Többes fiók riasztások” szerepkört; a bejelölt négyzet felülírja a kiválasztott csatornát vagy szerepkört. A szerepkört az első gyanúnál értesíti, majd minden 5 riasztásnál vagy óránként.

Egy riasztásban minden valószínű fióknak saját sora és „...” menüje van: „**Összekapcsolás**” vagy „**Szétválasztva marad**” egy kétség esetén, „**Szétválasztás**” vagy „**Összekapcsolva marad**” egy hivatalból létrehozott kapcsolatnál. Egy választás a menüt az eredményre és a döntő nevére cseréli; a riasztás akkor van kezelve, ha az összes sora az.

## Gyakori kérdések {#faq}

### A többes fiókok megoszlanak a szerverek között?

Nem. A csoportok a te szervereden belül élnek, és semmi sem oszlik meg más szerverekkel.

### A RaidProtect az IP-címet használja a többes fiókok felismeréséhez? {#ip}

Nem. Az IP-címet soha nem gyűjtjük: a bot nem kapja meg a Discordtól, a [captcha Activityje](./captcha.md#privacy) pedig a Discord proxyján keresztül megy, amely nem továbbítja. A többes fiókokat a csapatod köti össze az `/alt` paranccsal, vagy az eszközellenőrzés ismeri fel, a tag beleegyezésével. Az a kapcsolat, amely csak az eszközön alapul, sosem lép életbe hivatalból: a csapatodnak javasolja. További információért olvasd el a [captcharól és a Discordon végzett ellenőrzésről](/hu/learn/captcha-discord#alts) szóló cikkünket.

### Mi történik, ha feloldom az egyik fiók kitiltását?

Ha az egyik fiók szankcióját feloldod, az a csoport összes fiókjára feloldódik.

### Összeköthetek egy olyan fiókot, amely nincs a szerveremen?

Igen. Az `/alt` panelen kattints a „**Tag összekötése**” gombra, és add meg a Discord-azonosítóját.

### Ki használhatja az /alt parancsot?

Azok a tagok, akiknek megvan a **Tagok kitiltása** jogosultságuk.
