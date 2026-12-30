---
title: "Többes fiókok Discordon: felismerés és szankcionálás"
heading: "Többes fiókok: felismerés és szankcionálás"
sidebar_label: Többes fiókok
description: "Ismerd fel a többes fiókokat a Discord szervereden, kapcsold össze őket az /alt paranccsal, és akadályozd meg, hogy egy kitiltott tag új fiókkal térjen vissza."
keywords: ["multiaccount", "második fiók", "alt fiók", "másik fiók", "ban kijátszása", "kitiltott visszajön", "kitiltás megkerülése"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Kitiltasz egy tagot a Discord szerveredről, és másnap egy második fiókkal visszatér. A RaidProtect **többes fiókok** funkciójával a csapatod kijelentheti, hogy több fiók ugyanahhoz a személyhez tartozik. Az egyik [szankciói](./sanctions.mdx) ekkor kiterjednek a többire is.

<ExperimentCard title="Identity Update">

Az **Identity Update** kísérleti funkció, amely csak <PremiumTag /> szervereknek érhető el.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Mire jó:** egy személy fiókjainak összekötése, hogy ne kerülhesse meg a szankcióit.
- <BotIcon name="Alert" />**Alapértelmezés:** a captchánál egy valószínű többes fiók riasztja a csapatodat; a bot csak az „**Erős**” megbízhatóságú fiókokat köti össze magától.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Moderálás', 'Többes fiókok']} />

</InBrief>

## <BotIcon name="User" />Hogyan működnek a többes fiókok? {#working}

Egy **csoport** azokat a fiókokat fogja össze, amelyeket a csapatod ugyanannak a személynek tekint. A csoportok a te szerveredre jellemzők: semmi sem oszlik meg más szerverekkel. Egy fiók kétféleképpen kerülhet egy csoportba:

- **A csapatod által**, az [`/alt` paranccsal](#alt).
- **A captcha által**: a [captcha Activityje](./captcha.md#activity-alts) magától összeköthet két fiókot, ha biztos benne, hogy ugyanaz a személy, vagy [riaszthatja a csapatodat](#alerts) egy valószínű kapcsolatról. Az eszközre támaszkodik, [soha az IP-címre](#ip).

Az összekötés után:

- **Megosztott szankciók** <PremiumTag />: a kitiltás, a kirúgás, a némítás, a jailbe zárás és az időkorlát kiterjed a csoport többi fiókjára, a [módnak](#modes) megfelelően, amelyet szankciónként választasz. A szankció a megcélzott fiók nevén marad, a többiek az állapotát kapják meg. A Discord AutoModja által kiszabott időkorlátok és némítások is kiterjednek.
- **Közös feloldás**: ha bármelyik fiók szankcióját feloldod, az mindegyiknél megszűnik.
- **Csoportos keresés**: egy fiók [szankcióinak keresése](./sanctions.mdx#search) a csoport többi fiókjának szankcióit is megmutatja.
- **Naplók**: a kapcsolatok, az eltávolítások és a főfiók változásai bekerülnek a [moderációs naplókba](./moderation.mdx#logs). A szankció naplója megnevezi az összekötött fiókokat a felhasználónevükkel, és embed formátumban egy „**Kapcsolt fiókok**” gombot hordoz, amely megnyitja a szankcionált tag `/alt` panelét.

A szankció **soha** nem terjed ki a szervert moderáló fiókokra (adminisztráció, szerverkezelés, kitiltás, kirúgás vagy tagok kizárása), a tulajdonosra és a botokra.

**Korlátok:** nincs korlát a csoportonkénti fiókok számára, sem a csoportok számára. Egy szankció egyszerre **10 összekötött fiókra** terjed ki: a többiek a következő üzenetüknél vagy az érkezésükkor kapják meg, a szankció alatti gomb pedig azonnal szankcionálja őket.

## <BotIcon name="Invite" />Fiókok összekötése az /alt paranccsal {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Opció nélkül** a parancs a szerver összekötött fiókcsoportjainak listáját mutatja. A „**Fiókok összekötése**” gombbal két szerveren lévő tagot, vagy két, szerveren nem lévő fiókot köthetsz össze azonosítóval.
- **A `[user]` opcióval** megmutatja a fiók csoportját, vagy csak a fiókot, ha nincs másikkal összekötve. Minden fiók az állapotával szerepel (a szerverről kitiltva, a szerveren, nem a szerveren, karanténban), elöl a főfiók.
- **A `[user]` és `[other]` opcióval** közvetlenül összeköti a két fiókot, ugyanazon személyként megjelölve őket.

Cseréld a `[user]` és `[other]` részt a kívánt fiókok megemlítésére vagy [azonosítójára](../guides/id.mdx). A botok nem köthetők össze. Az `/alt` gombjai ugyanazt a jogosultságot kérik, mint a parancs.

Ha a csoport egyik fiókja már ki van tiltva, az összekötött fiókok közös kitiltáson osztoznak <PremiumTag />. A RaidProtect felajánlja, hogy a többi fiókot is kitiltsd („**Kitiltás vele együtt**”), a kitiltott fiók tiltását mindenkinél feloldd („**Kitiltás feloldása**”), vagy később döntsz („**Később**”).

### Csoport kezelése {#manage-group}

A csoport paneljén a „**Tag összekötése**” hozzáad egy fiókot: egy szerveren lévő tagot, vagy egy, a szerveren nem lévő fiók Discord-azonosítóját. Minden fiókhoz tartozik egy „...” menü is:

- A „**Főfiók**” azt a fiókot állítja be, amely marad, ha az [Egy fiók személyenként](#single-account) be van kapcsolva.
- Az „**A /alt megnyitása**” megnyitja a paneljét.
- Az „**Eltávolítás a csoportból**” megszünteti a kapcsolatot. Az eltávolított fiókot már nem kezeli ugyanazon személyként, de ha a csoporttal együtt ki lett tiltva, kitiltva marad.

A tag összekötött fiókjait a [`/modview` moderációs nézetben](./moderation.mdx#modview) is megtalálod, a „**Kezelés**” gombbal.

## <BotIcon name="Settings" />A többes fiókok beállítása {#config}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderálás**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Többes fiókok**” mellett.

<Settings start="alts" />

A képernyő az [Egy fiók személyenként](#single-account) beállítással nyílik meg, utána következnek az összekötött fiókok szankciói.

### Az összekötött fiókok szankciói <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderálás', 'Többes fiókok', 'A kapcsolt fiókok szankciói']} />

<PremiumCard only compact>

Minden szankciónál kiválaszthatod, hogyan terjedjen ki a csoportra: kattints a „**Szerkesztés**” gombra, majd válassz módot mindegyikhez. A képernyő „**Mindent erre állít…**” választója egyszerre ugyanazt a módot alkalmazza az összes szankcióra.

</PremiumCard>

<SettingsModal name="altsModes" />

| Mód | Hatás | Érintett szankciók |
|---|---|---|
| „**Azonnal**” *(alapértelmezett)* | Kitiltás: az összes összekötött fiókot azonnal kitiltja, jelen vannak vagy sem. Kirúgás: a szerveren jelen lévő összekötött fiókokat is kirúgja. Némítás, jailbe zárás és időkorlát: a jelen lévő fiókokat azonnal szankcionálja, a többit az érkezésükkor. | Mind |
| „**A jelenlévők azonnal, a többiek érkezéskor**” | A jelen lévő fiókokat azonnal kitiltja, a hiányzókat akkor, ha a kitiltás alatt csatlakoznak a szerverhez. | Kitiltás |
| „**Csapda**” | Csak a megcélzott fiók kap szankciót. A csoport másik fiókját, amely a szankció alatt érkezik vagy ír, kijátszásnak veszi, és megkapja a [kijátszás szankcióját](#evasion). | Mind a kirúgás kivételével |
| „**Kikapcsolva**” | A szankció csak a kiválasztott fiókot érinti. | Mind |

### Csoportos szankció {#group-sanction}

Amikor egy szankció több fiókra terjed ki, az előzmények ([`/sanctions`](./sanctions.mdx#search), `/modview`) **egyetlen csoportos szankciót** mutatnak, például „**Csoportos kitiltás**”. Felsorolja az érintett fiókokat („**Fiókok**”) mindegyik állapotával.

- A csoportos szankció visszavonása, törlése vagy módosítása (indok, időtartam) az összes fiókra egyszerre hat.
- Minden fiók megtartja a saját sorát, amelyet a „Része a csoportos szankciónak” felirat jelöl. Ez az egyetlen, amelyet a `/my-sanctions` parancsban lát.

### Kijátszás szankciója {#evasion}

<SettingsPath to={['Moderálás', 'Többes fiókok', 'Kijátszás szankciója']} />

A „**Csapda**” módban lévő összekötött fiókra vonatkozik: a csoportja szankciója alatt érkezik a szerverre, vagy ír ott. Kattints a „**Szerkesztés**” gombra, majd válaszd ki a „**Szankció**” típusát és szükség esetén az „**Időtartam**” értékét:

- „**A szankció hátralévő része**” *(alapértelmezett)*: a fiók a csoport szankcióján osztozik annak végéig, a saját nevén szankció nélkül.
- **Egy szankció** (kitiltás, kirúgás, némítás, jailbe zárás vagy időkorlát): a fiók nevén kerül kiszabásra, saját időtartammal, majd az egész csoportra érvényes. A némítás vagy a jailbe zárás visszatér, ha a fiók elhagyja a szervert, majd újra csatlakozik. Hagyd üresen az időtartamot a végleges szankcióhoz (pl. `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Az időkorlát mindig igényel időtartamot, legfeljebb 28 napot. A némítás és a jailbe zárás megköveteli, hogy a [szerepkörük](./sanctions.mdx#config) be legyen állítva.
:::

### Egy fiók személyenként {#single-account}

<SettingsPath to={['Moderálás', 'Többes fiókok', 'Egy fiók személyenként']} />

Kattints a „**Bekapcsolás**” gombra, hogy csak az egyes csoportok **főfiókja** mozoghasson a szerveren. A többi fiók **karanténba** kerül a [Jail szerepkörrel](./sanctions.mdx#jail) (az előzményekben „**Karantén**” szankció). Magától kikerül belőle, ha főfiók lesz, vagy ha eltávolítják a csoportból.

:::info
Ehhez a beállításhoz [Jail szerepkör](./sanctions.mdx#jail) kell. Ha nincs, egy ablak felajánlja a „**A jail bekapcsolása és beállítása**” lehetőséget: a beállítás bekapcsol, a másodlagos fiókok pedig karanténba kerülnek, amint a szerepkör létezik.
:::

Egy csoport főfiókjának módosításához használd az `/alt` parancsot az egyik fiókkal, majd a „**Csoport egy fiókjának módosítása**” választót.

A RaidProtect megjegyzi, hogy egy kapcsolatot a csapatod vagy a bot hozott-e létre (a [captcha](./captcha.md#activity-alts)). Ha kézzel megerősíted a bot által létrehozott kapcsolatot, az a csapatod kapcsolatává válik, a csapatod által létrehozott kapcsolat pedig sosem lesz újra a bot kapcsolata.

### Többes fiók riasztások {#alerts}

<SettingsPath to={['Moderálás', 'Többes fiókok', 'Többes fiók riasztások']} />

A csapatod két esetben kap riasztást:

- **A captchánál**, ha egy érkező valószínűleg összefügg a szervered egyik tagjával. A csapatod dönti el, összeköti-e őket. A hivatalból létrehozott kapcsolat nem riaszt.
- **Szankciónál**, ha a RaidProtect ismeri a szankcionált tag valószínű többes fiókjait. Ezeket a szankció megerősítésében vagy egy „**Valószínű többes fiók: … (szankcionált tag)**” riasztásban jelezzük.

Kattints a „**Küszöbök**” vagy a „**Csatorna és szerepkör**” gombra a riasztások beállításához. A sor összefoglalója leírja az egyes küszöböket, és megnevezi a csatornát és a szerepkört.

**Küszöbök:**

| Beállítás | Értékek | Alapértelmezett |
|---|---|---|
| „**Riasztási küszöb**” | „**Soha**” (a kétségek a captcha naplóiban maradnak), „**Gyenge**”, „**Valószínű**” vagy „**Erős**”: az a megbízhatóság, amelytől a csapat riasztást kap | Valószínű |
| „**Automatikus kapcsolási küszöb**” | „**Valószínű**”, „**Erős**” vagy „**Soha hivatalból**”: az a megbízhatóság, amelytől a captcha magától köt össze. A csapatot és a már kialakult csoportokat sosem köti össze hivatalból | Erős |

A riasztási küszöb szigorúan az automatikus kapcsolási küszöb alatt marad.

**Csatorna és szerepkör:**

- „**Riasztási csatorna**”: opcionális. Ha nincs csatorna kiválasztva, a riasztások a [bejelentések](./reports.md) csatornájába mennek, majd a captcha naplóiba, említés nélkül.
- „**Említés**”: egy szerepkör, `@everyone` vagy `@here`. A szerepkör az első gyanúnál értesül, majd minden 5. riasztásnál vagy óránként.
- „**A csatorna létrehozása**” és „**A szerepkör létrehozása**”: a RaidProtect létrehoz egy #tobbes-fiok-riasztasok csatornát, az `@everyone` elől elzárva, és egy „Többes fiók riasztások” szerepkört. A bejelölt négyzet felülírja a kiválasztott csatornát vagy szerepkört.

**Riasztás kezelése:** minden valószínű fiókhoz tartozik egy sor és egy „...” menü. Válaszd az „**Összekapcsolás**” vagy a „**Szétválasztva marad**” lehetőséget egy kétséges esetben, a „**Szétválasztás**” vagy az „**Összekapcsolva marad**” lehetőséget egy hivatalból létrehozott kapcsolatnál. A választás az eredménnyel és a döntő nevével helyettesíti a menüt; a riasztás akkor van kezelve, ha az összes sora az.

## Gyakori kérdések {#faq}

### Honnan tudhatom, hogy egy tagnak van második fiókja Discordon?

A RaidProtect [captchájával](./captcha.md#activity-alts) a csapatod jelzést kap egy érkezőről, akit valószínűleg ugyanaz a személy használ, mint a szervered egyik tagját. A már összekötött fiókok megtekintéséhez használd az `/alt` parancsot a tag említésével vagy [azonosítójával](../guides/id.mdx).

### Hogyan akadályozhatom meg, hogy egy kitiltott tag másik fiókkal visszatérjen?

Kösd össze a fiókjait az `/alt` paranccsal. Az „**Azonnal**” módban az egyik kitiltása az összes többit is kitiltja, azokat is, amelyek nincsenek a szerveren. A szankciók kiterjesztése [Premium](/premium) szervereknek van fenntartva.

### Hogyan tilthatom meg a többes fiókokat egy Discord szerveren?

Kapcsold be az [Egy fiók személyenként](#single-account) beállítást: csak az egyes csoportok főfiókja fér hozzá a szerverhez, a többi karanténba kerül a Jail szerepkörrel. A beállítás az összekötött fiókokra hat, akár a csapatod, akár a captcha kötötte össze őket.

### Megosztják a többes fiókokat a szerverek között?

Nem. A csoportok a te szervereden belül élnek, és semmi sem oszlik meg más szerverekkel.

### Használja a RaidProtect az IP-címet a többes fiókok felismerésére? {#ip}

Nem. Az IP-címet soha nem gyűjtjük: a bot nem kapja meg a Discordtól, a [captcha Activityje](./captcha.md#privacy) pedig a Discord proxyján keresztül megy, amely nem továbbítja. A többes fiókokat a csapatod köti össze az `/alt` paranccsal, vagy az eszközellenőrzés ismeri fel, a tag beleegyezésével. Az a kapcsolat, amely csak az eszközön alapul, sosem lép életbe hivatalból: a csapatodnak javasolja. További információért olvasd el a [captcharól és a Discordon végzett ellenőrzésről](/learn/captcha-discord#alts) szóló cikkünket.

### Mi történik, ha feloldom az egyik fiók kitiltását?

Ha az egyik fiók szankcióját feloldod, az a csoport összes fiókjára feloldódik.

### Összeköthetek egy fiókot, amely nincs a szerveren?

Igen. Az `/alt` panelen kattints a „**Tag összekötése**” gombra, és add meg a Discord-azonosítóját.

### Ki használhatja az /alt parancsot?

Azok a tagok, akiknek megvan a **Tagok kitiltása** jogosultságuk.
