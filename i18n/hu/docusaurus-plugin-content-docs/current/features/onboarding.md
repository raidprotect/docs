---
title: "Discord üdvözlő üzenet és automatikus szerepkörök"
heading: "Érkezések: az új tagok fogadása és szűrése"
sidebar_label: Érkezések és üdvözlés
description: "Köszöntsd a Discord szervered új tagjait üzenettel és kártyával, adj nekik automatikus szerepkört, és szűrd ki a túl friss fiókokat."
keywords: ["üdvözlés", "üdvözlő üzenet", "búcsúüzenet", "automatikus rang", "autorole", "fiók kora", "új fiókok", "profilkép"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Az új tagnak, aki megérkezik a Discord szerveredre, érezhetően várt vendégnek kell lennie, és meg kell kapnia a megfelelő szerepkört, anélkül hogy a csapatból bárkinek foglalkoznia kellene vele. A RaidProtect **üdvözlő üzenetet** küld neki a nevével ellátott kártyával, és megadja az **automatikus szerepköreit**. Ellenőrzi a hozzáadott **botokat** is, és távol tartja az **erre az alkalomra létrehozott fiókokat**, amelyeket gyakran használnak [raidekben](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Mire jó:** üdvözli az új tagokat, megadja a szerepköreiket, és elutasítja a túl friss fiókokat.
- <BotIcon name="Time" />**Alapértelmezés:** nincs üdvözlő üzenet, amíg nem választasz csatornát.
- <BotIcon name="Settings" />**Hol állítható be:** <SettingsPath to={['Érkezések']} />, a [captcha](./captcha.md) és az [Auto RaidMode](./raid-mode.md) mellett.

</InBrief>

## <BotIcon name="User" />Mi történik, amikor egy tag megérkezik? {#working}

A RaidProtect először ellenőrzi a fiókot, aztán üdvözli. Az elutasított fiók ezért sem automatikus szerepkört, sem üdvözlő üzenetet nem kap.

1. **Ellenőrzi az érkezést.** A [raid mód](./raid-mode.md#action), a [minimális fiókkor](#minage), majd a [captcha](./captcha.md) lép életbe, ha be vannak kapcsolva.
2. **Üdvözli a tagot.** Amint beengedték, a tag megkapja az [automatikus szerepköreit](#autorole) és az [üdvözlő üzenetét](#welcome-message).

## <BotIcon name="ChannelText" />Üdvözlő üzenet {#welcome-message}

Az üdvözlő üzenetet a választott csatornába küldjük, amikor egy tagot beengednek a szerverre. Tartalmazza a szövegedet, ha írtál egyet, és minden taghoz egy **üdvözlőkártyát**: az avatarját, az „Üdv a(z)” kezdetű köszöntést a szerver nevével, és a tag sorszámát, a botok nélkül.

<Settings start="welcome" />

### Az üdvözlő üzenet bekapcsolása {#welcome-config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Üdvözlő üzenet**” mellett.
4. Az „**Üdvözlő csatorna**” mezőben válaszd ki azt a szöveges csatornát, ahová az üzenet kerül. A csatorna kiválasztása bekapcsolja az üzenetet.

Az üdvözlő csatorna nem lehet a captcha, a jail, a HoneyPot vagy a DISCON csatornája. Ha a csatornát törlik, a beállítás kiürül.

A képernyő jobb felső sarkában lévő kapcsoló be- vagy kikapcsolja az üdvözlő üzenetet. Az üzenet előnézete a képernyő alatt jelenik meg, és minden módosításkor frissül.

A „**Csatorna eltávolítása**” gomb, amely a választó alatt jelenik meg, ha ki van választva egy csatorna, eltávolítja azt: az üzenet ilyenkor nem kerül ki nyilvánosan, csak a [captcha Activityjének](./captcha.md#activity) üdvözlőkártyája marad aktív.

:::info
A botok felismeréséhez a RaidProtectnek a **Szerver kezelése** jogosultságra van szüksége. Nélküle az üdvözlő üzenet képernyője figyelmeztet, és a kártya sorszáma, akárcsak a `{server.human_count}`, a botokat is beleszámolja.
:::

### Szöveg és változók {#welcome-text}

<SettingsPath to={['Érkezések', 'Üdvözlő üzenet', 'Az üzenet tartalma', 'Szöveg']} />

Írd meg az üzenetedet az „**1. üzenet**” mezőbe (üzenetenként legfeljebb 400 karakter), majd hagyd jóvá. Hagyd üresen az összes mezőt, ha csak a kártyát akarod elküldeni: az üzenet ilyenkor szöveg nélkül megy ki, a kártya és a [gombok](#welcome-buttons) pedig egyedül jelennek meg, a színes sáv nélkül.

<SettingsModal name="welcomeText" />

**Több, véletlenszerűen kiválasztott üzenet:** a „**2. üzenet**” mezőt is töltsd ki, hogy változatosabb legyen az üdvözlés. Minden érkező a kitöltött üzenetek egyikét kapja, véletlenszerűen kiválasztva, a képernyő előnézete pedig az elsőt mutatja. Az ingyenes verzióban 2 üzeneted lehet, a [Premiummal](/premium) 4 („**3. üzenet (Premium)**” és „**4. üzenet (Premium)**”).

Amíg egyszer sem állítottál be szöveget, az üzenet az alapértelmezettet használja, az „Üdv `{user.mention}` a(z) **`{server.name}`** szerveren! 🎉” szöveget, a szerver nyelvén. Ezeket a változókat használhatod:

| Változó | Helyettesítő érték |
|---|---|
| `{user.mention}` | A tag megemlítése |
| `{user.name}` | A felhasználóneve |
| `{user.displayname}` | A megjelenített neve |
| `{user.id}` | Az [azonosítója](../guides/id.mdx) |
| `{user.created}` | A fiókja létrehozásának dátuma, relatív formában (például „3 éve”) |
| `{server.name}` | A szerver neve |
| `{server.member_count}` | A szerver tagjainak száma |
| `{server.human_count}` | A szerver tagjainak száma a botok nélkül |
| `{server.id}` | A szerver azonosítója |

:::tip
A `{user.created}` segít a csapatodnak első pillantásra kiszúrni az aznap létrehozott fiókot, például így: „Üdv `{user.mention}`, a fiók létrehozva: `{user.created}`.”
:::

### Megjelenés {#welcome-look}

<SettingsPath to={['Érkezések', 'Üdvözlő üzenet', 'Az üzenet tartalma', 'Megjelenés']} />

A „**Megjelenés**” gomb egy ablakot nyit két beállítással:

<SettingsModal name="welcomeLook" />

| Beállítás | Lehetőségek |
|---|---|
| „**Az üzenet formája**” | „**Embed**” *(alapértelmezett)*: a klasszikus forma, a szöveg és a kártya egy embedben. „**V2 komponensek**”: a szöveg, a kártya és a gombok egyetlen blokkban, a Discord új elrendezésével. |
| „**A kártya háttere**” | „**RaidProtect**” *(alapértelmezett)*: a RaidProtect színátmenete. „**Egyszínű világos**” vagy „**Egyszínű sötét**”: egyszínű háttér, színátmenet nélkül. „**Egyéni szín**” (<PremiumTag />): a választott szín, a „**A háttér színe (Premium)**” színválasztóval. |

Premium nélkül az egyéni szín nem kerül mentésre, de a többi választásod igen.

### Beállítások {#welcome-mention}

<SettingsPath to={['Érkezések', 'Üdvözlő üzenet', 'Beállítások']} />

A „**Beállítások**” sor összefoglalja az üzenet beállításait. A „**Módosítás**” gombra kattintva egy ablakban módosíthatod őket:

<SettingsModal name="welcomeOptions" />

- „**A tag megemlítése**”, alapértelmezés szerint bejelölve: a megemlítés értesíti a tagot, amikor az üdvözlő üzenete megérkezik. Csak az érkezőket említi meg, soha nem az `@everyone`-t vagy a szerepköröket.
- „**Üdvözlés törlése, ha a tag hamar elmegy**”, alapértelmezés szerint nincs bejelölve: ha a tag 30 percen belül (a [Premiummal](/premium) 24 órán belül) elhagyja a szervert, az üdvözlő üzenete törlődik. A csoportos távozásokat, például egy raid után, együtt kezeljük.

### Gombok {#welcome-buttons}

<SettingsPath to={['Érkezések', 'Üdvözlő üzenet', 'Gombok kezelése']} />

Az üzenet alá gombokat tehetsz, amelyek a szerver egy csatornájára visznek, például „A szabályzat elolvasása”. Válaszd a „**Gomb hozzáadása**” lehetőséget, adj neki nevet, és válaszd ki a hivatkozott csatornát.

**Emojit** is adhatsz neki: egy szabványos emojit vagy a szerver egy emojiját (`<:név:id>`, `:név:` vagy az azonosítója). Az érvénytelen emoji nem akadályozza a mentést: a gomb emoji nélkül jön létre.

Egy gomb módosításához vagy törléséhez válaszd ki ugyanabban a listában.

Ha a szerveredhez tartozik szerverútmutató (Server Guide) műveletekkel, a „**Gombok kezelése**” a „**Hozzáadás a szerverútmutatóból**” lehetőséget is felkínálja („Átveszi a szerverútmutató műveleteit”). A „**A szerverútmutató gombjai**” ablak felsorolja az útmutató műveleteit: minden bejelölt művelet gombbá válik, amely a csatornájára visz, a címkéjével és az emojijával. Az ugyanahhoz a csatornához már meglévő gomb lecserélődik. Az összeg a lenti korláton belül marad: ezen túl semmi sem kerül mentésre, és egy üzenet jelzi a maximumot.

**Korlátok:** 2 gomb az ingyenes verzióban, 4 gomb a [Premium](/premium) verzióban. Ha a Premium lejár, csak az első 2 gomb marad látható.

### Szín <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Add az üdvözlő üzenetnek a saját színed: a bal oldali sáv és a kártya ugyanazt az árnyalatot kapja.

Itt: „**Az üzenet tartalma**”, kattints ide: „**Szín**”, majd válassz színt a listából, vagy add meg a sajátodat itt: „**Egyéni szín**”.

Ha nem választasz, az üzenet a [testre szabott botod](/premium) színét kapja, ennek hiányában az alapértelmezettet.

</PremiumCard>

### Hullámok és raidek {#welcome-raid}

- **Csoportosítás:** ha sok tag érkezik egyszerre, az érkezéseket csoportosítjuk, hogy ne öntsék el a csatornát.
- **Szünet raid alatt:** amíg a RaidProtect [RaidModeja](./raid-mode.md) vagy a [Join lock](./join-lock.mdx) aktív, nem kerül elküldésre üdvözlő üzenet.

## <BotIcon name="Role" />Automatikus szerepkörök {#autorole}

Az automatikus szerepköröket minden új tag megkapja az érkezésekor, vagy a [captcha](./captcha.md) sikeres teljesítése után, ha az aktív. Felváltják a captcha korábbi automatikus szerepkörét, amelynek beállítását automatikusan átvettük.

<SettingsPath to={['Érkezések', 'Automatikus szerepkörök']} />

Válassz ki egy vagy több szerepkört. Az összes automatikus szerepkör eltávolításához kattints a „**Visszaállítás**” gombra.

<Settings start="autorole" />

**Korlátok:** 3 szerepkör az ingyenes verzióban, 10 szerepkör a [Premium](/premium) verzióban.

**Válassz jogosultság nélküli szerepköröket:** az érkezéskor adott szerepkör ne adjon semmilyen hatalmat. A RaidProtect elutasítja:

- az integráció által kezelt szerepköröket;
- a sajátjánál vagy a tiédnél magasabban lévő szerepköröket;
- a moderációs jogosultságot adó szerepköröket;
- a captcha nem ellenőrzött szerepkörét.

Figyelmeztet, ha egy kiválasztott szerepkör később jogosultságokat kap. Ha egy kiválasztott szerepkör elutasított jogosultságokat hordoz, a hibadoboz felkínál egy „**Jogosultságok elvétele**” gombot (több szerepkör esetén „**@szerepkör javítása**”), amely helyetted elveszi őket. A feltételek ugyanazok, mint a [Tag szerepkörnél](./tag-role.md): **Szerepkörök kezelése** jogosultság, magasabban lévő szerepkör, és olyan jogosultság nem adható, amellyel te magad sem rendelkezel.

:::warning
Ha a szervered másik botot használ az automatikus szerepkörhöz, az a captcha előtt kioszthatja a szerepkört. Cseréld le a RaidProtect automatikus szerepköreire.
:::

## <BotIcon name="Bots" />Botok érkezése {#bots}

A RaidProtect **antibotja** ellenőrzi a szerverhez csatlakozó botokat.

<SettingsPath to={['Érkezések', 'Botok']} />

- **Botok szerepkörei:** minden bot megkapja az érkezésekor, az [automatikus szerepkörök](#autorole) **helyett**. Ha nincs szerepkör kiválasztva, a botok az automatikus szerepköröket kapják. **Korlátok:** 1 szerepkör az ingyenes verzióban, 15 a [Premiummal](/premium).
- **Nem engedélyezett botok kirúgása:** minden hozzáadott bot ki lesz rúgva, hacsak [nem engedélyezted](#bypass-bot) előtte. Alapértelmezés szerint ki van kapcsolva.
- **Botok érkezésének kezelése:** ki kapcsolhatja be vagy ki a kirúgást, és ki engedélyezhet egy botot a `/bypass bot` paranccsal.

| Botok érkezésének kezelése | Ki teheti meg |
|---|---|
| „**Csak a tulajdonos**” | A szerver tulajdonosa. |
| „**Hitelesített adminisztrátorok**” | Az Adminisztrátor jogosultsággal rendelkező tagok, akiknek nyitott [Authentication Manager](./authentication-manager.mdx) munkamenete van a szerveren. |
| „**Adminisztrátorok**” | Az Adminisztrátor jogosultsággal rendelkező tagok, munkamenet nélkül. |

Alapértelmezés szerint csak a tulajdonos a már RaidProtecttet használó szervereken, és a hitelesített adminisztrátorok az újakon. A szerver tulajdonosa mindig megteheti, és csak ő módosíthatja ezt a beállítást.

A botok szerepköreinél a RaidProtect elutasítja az integráció által kezelt szerepköröket, a sajátjánál vagy a tiédnél magasabban lévőket, és azokat, amelyek **Adminisztrátor** jogosultságot adnak. A moderációs jogosultságú szerepkört elfogadja, figyelmeztetéssel: tartsd fenn megbízható botoknak.

### Bot engedélyezése {#bypass-bot}

<Command name="/bypass bot [bot]" />

Ez a parancs a [botok érkezésének kezelését](#bots) követi: alapértelmezés szerint a szerver tulajdonosának vagy egy hitelesített adminisztrátornak kell lenned. A `[bot]` helyére írd be az engedélyezendő botot: **egyszer** csatlakozhat a szerverhez a következő 10 percben, kirúgás nélkül. Bot nélkül a parancs felsorolja a jelenleg engedélyezett botokat. Minden engedélyezést rögzítünk a naplóidban.

:::info
A RaidProtectnek szüksége van a „**Tagok kirúgása**” jogosultságra és a botéhoz képest magasabb szerepkörre a bot kirúgásához. Ha nincs, a napló jelzi, és a bot marad.
:::

## <BotIcon name="Calendar" />Minimális fiókkor {#minage}

A raidek gyakran közvetlenül előtte létrehozott fiókokat használnak. Követelj meg minimális kort az új tagok Discord fiókjától: a túl friss fiókokat kirúgjuk vagy várakoztatjuk. A szűrő minden érkezéskor érvényes, nem csak raid alatt.

<SettingsPath to={['Érkezések', 'Minimális fiókkor']} />

1. A „**Minimális fiókkor**” mezőben válassz 2 órát, 12 órát, 1 napot vagy 2 napot, vagy egy „**Egyéni érték**” lehetőséget (például `0y 3d 1h`, legfeljebb 10 év).
2. A „**Művelet**” mezőben válaszd ki, mi történjen a túl friss fiókokkal.

A szűrő kikapcsolásához kattints a „**Visszaállítás**” gombra. A RaidProtectnek szüksége van a `KICK_MEMBERS` jogosultságra.

<Settings start="minage" />

### Műveletek {#minage-action}

| Művelet | Hatás egy túl friss fiókra |
|---|---|
| „**Kirúgás**” (alapértelmezett) | Minden próbálkozásnál kirúgjuk, amíg a fiókja túl friss. |
| „**Karantén a megkövetelt korig**” | Belép, de semmit sem lát a szerverből (a [Jail szerepkörön](./sanctions.mdx#jail) keresztül), és a megkövetelt kor elérésekor, a jelzett napon kiszabadul a karanténból. |
| „**Visszatartás belépéskor**” | Egy [captchán](./captcha.md) akad el, amelyet csak a kor elérése után tud megoldani. |

A fiók privát üzenetet kap azzal a dátummal, amikortól hozzáférhet a szerverhez. A kirúgásokat, karanténokat és kitiltásokat a naplócsatorna rögzíti.

Két művelet másik beállítást igényel:

- A „**Karantén a megkövetelt korig**” Jail szerepkört igényel, amelyet a „**Moderálás**” > „**Szankciók**” lapon állíthatsz be. Nélküle a RaidProtect felajánlja a beállítását, vagy helyette a „**Kitiltás a megkövetelt korig**” választását: a fiók kikerül a szerverről, a kitiltása pedig a megfelelő napon automatikusan feloldódik.
- A „**Visszatartás belépéskor**” aktív [captchát](./captcha.md) igényel.

### Túl friss fiók engedélyezése {#bypass-minage}

<Command name="/bypass minage [user]" />

A `[user]` helyére írd be a tag [azonosítóját](../guides/id.mdx): 10 perce van, hogy a szerverhez csatlakozzon anélkül, hogy a megkövetelt kor miatt blokkolnák. Felhasználó nélkül a parancs felsorolja a jelenleg engedélyezett felhasználókat.

A parancs egy túl friss fiók karanténját is feloldja. Az `/unjail` nem oldja fel: megmondja, melyik parancsot kell használni.

## Gyakori kérdések {#faq}

### Hogyan tehetek üdvözlő üzenetet a Discordra?

A RaidProtecttel add ki a `/settings` parancsot, nyisd meg az „**Érkezések**” lapot, és kattints a „**Beállítás**” gombra az „**Üdvözlő üzenet**” mellett. Válassz egy csatornát: az üzenet bekapcsol, alapértelmezett szöveggel és a tag nevével ellátott kártyával. Utána módosíthatod a [szöveget](#welcome-text), a [megjelenést](#welcome-look) és a [gombokat](#welcome-buttons).

### Hogyan adhatok automatikusan szerepkört az új tagoknak a Discordon?

A `/settings` parancsban nyisd meg az „**Érkezések**” lapot, kattints a „**Beállítás**” gombra az „**Automatikus szerepkörök**” mellett, és válaszd ki a szerepköröket. Minden új tag megkapja őket az érkezésekor, vagy a [captcha](./captcha.md) sikeres teljesítése után, ha be van kapcsolva.

### Miért nem megy ki az üdvözlő üzenet?

Ellenőrizd, hogy a kapcsoló be van-e kapcsolva, és ki van-e választva csatorna: ha a csatornát törölték, a beállítás kiürül. Captcha esetén az üzenet csak a captcha teljesítése után megy ki. Raid alatt vagy a [Join lock](./join-lock.mdx) idején is szünetel.

### Hogyan akadályozhatom meg botok hozzáadását egy Discord szerveren?

Kapcsold be a „**Nem engedélyezett botok kirúgása**” beállítást a [botok érkezésének](#bots) beállításai között: minden hozzáadott bot ki lesz rúgva, hacsak előtte nem engedélyezted a `/bypass bot [bot]` paranccsal.

### Ingyenes az üdvözlő üzenet?

Igen, a kártyával, 2 véletlenszerűen kiválasztott üzenettel és 2 gombbal. A [Premium](/premium) 4 üzenetre és 4 gombra bővít, és hozzáadja az üzenet színét és a kártya hátterének egyéni színét.

### Mikor kerül elküldésre az üdvözlő üzenet?

Amikor a tagot beengedik: az érkezésekor, ha a captcha nem vonatkozik rá, különben a captcha sikeres teljesítése után. Raid vagy Join lock alatt nem kerül elküldésre.

### Elhagyható az üdvözlőkártya?

Nem, az üdvözlőkártya minden üdvözlő üzenethez csatolva van. A hátterét viszont megváltoztathatod a [Megjelenés](#welcome-look) alatt: a RaidProtect színátmenete, egyszínű világos vagy sötét háttér, vagy a Premiummal egy általad választott szín.

### Hány automatikus szerepkört adhatok?

3 szerepkört az ingyenes verzióban és 10-et a Premiummal. A moderációs jogosultságot hordozó szerepköröket elutasítjuk.

### Az automatikus szerepköröket a captcha előtt kapják meg?

Nem. Ha a captcha vonatkozik a tagra, az automatikus szerepköreit a captcha sikeres teljesítése után kapja meg.

### Milyen minimális kort válasszak?

Néhány órától 1 napig terjedő érték elég ahhoz, hogy a raidre létrehozott fiókok többségét kiszűrje, a valódi tagokat pedig ne zavarja. A [`/setup` parancs](../setup.md) alapértelmezés szerint 6 órát állít be.

### Kitiltják a túl friss fiókot?

Nem, alapértelmezés szerint nem: minden próbálkozásnál kirúgjuk. Karanténba is teheted a megkövetelt korig, vagy a captcha mögött tarthatod. Az ideiglenes kitiltás csak tartalék megoldás, ha a Jail szerepkör nincs beállítva.
