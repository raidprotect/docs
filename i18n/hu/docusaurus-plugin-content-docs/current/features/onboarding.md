---
title: Érkezések és üdvözlés
description: "A RaidProtect üdvözlése köszönti a Discord-szervered új tagjait, kiosztja nekik a szerepköreiket, és kiszűri a túl friss fiókokat."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

A RaidProtect **üdvözlése** az érkezésüktől fogva gondoskodik a Discord-szervered új tagjairól: egy **üdvözlő üzenettel** és a nevükre szóló kártyával, **automatikus szerepkörökkel**, valamint a **fiók minimális korával**, amely távol tartja az alkalomra létrehozott, gyakran a [raidek](/hu/learn/discord-raid) során használt fiókokat. Ez a három beállítás a `/settings` „**Érkezések**” lapján található, a [captcha](./captcha.md) és az [Auto RaidMode](./raid-mode.md) mellett.

## ❓ Hogyan működik? {#working}

Amikor egy felhasználó csatlakozik a szerveredhez, a [RaidMode](./raid-mode.md#action), a [fiók minimális kora](#minage), majd a [captcha](./captcha.md) lép érvénybe, mielőtt beengednék. Beengedése után megkapja az [automatikus szerepköreit](#autorole) és az [üdvözlő üzenetét](#welcome-message).

## 👋 Üdvözlő üzenet {#welcome-message}

Az üdvözlő üzenet az általad választott csatornába kerül, amikor egy tagot beengednek a szerverre. Tartalmaz egy minden taghoz külön előállított **üdvözlőkártyát** (az avatarját, az „Üdv itt:” felirat után a szerver nevét, valamint a tagsorszámát a botok nélkül számolva), előtte a saját szöveged, ha írtál ilyet. A botok felismeréséhez a RaidProtectnek **Szerver kezelése** jogosultságra van szüksége: nélküle az üdvözlő üzenet képernyője figyelmeztet, és a kártyán lévő sorszám, valamint a `{server.human_count}` a botokat is beleszámolja.

<Settings start="welcome" />

### Az üdvözlő üzenet bekapcsolása {#welcome-config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Üdvözlő üzenet**” mellett.
4. Az „**Üdvözlő csatorna**” mezőben válaszd ki azt a szöveges csatornát, ahová az üzenet kerül. A csatorna kiválasztása bekapcsolja az üzenetet.

A „**Csatorna eltávolítása**” gomb, amely a választó alatt jelenik meg, ha ki van választva egy csatorna, eltávolítja azt: az üzenet ilyenkor nem kerül ki nyilvánosan, csak a [captcha Activityjének](./captcha.md#activity) üdvözlőkártyája marad aktív.

A képernyő jobb felső sarkában lévő kapcsoló be- vagy kikapcsolja az üdvözlő üzenetet. Az üzenet előnézete a képernyő alatt jelenik meg, és minden módosításkor frissül.

:::info
Az üdvözlő csatorna nem lehet a captcha, a jail, a HoneyPot vagy a DISCON csatornája. Ha a csatornát törlik, a beállítás kiürül.
:::

### Szöveg és változók {#welcome-text}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Üdvözlő üzenet**” mellett.
4. Az „**Az üzenet tartalma**” alatt kattints a „**Szöveg**” gombra.
5. Írd meg az üzenetedet az „**1. üzenet**” mezőben (üzenetenként legfeljebb 400 karakter), majd erősítsd meg. Hagyd üresen az összes mezőt, ha csak a kártyát szeretnéd elküldeni: az üzenet ilyenkor szöveg nélkül megy el, a kártya és a [gombok](#welcome-buttons) pedig egyedül jelennek meg, a színsáv nélkül.

<SettingsModal name="welcomeText" />

**Több, véletlenszerűen kiválasztott üzenet:** a „**2. üzenet**” mezőt is töltsd ki, hogy változatosabb legyen az üdvözlés. Minden érkező a kitöltött üzenetek egyikét kapja, véletlenszerűen kiválasztva, a képernyő előnézete pedig az elsőt mutatja. Az ingyenes verzióban 2 üzeneted lehet, a [Prémiummal](/hu/premium) 4 („**3. üzenet (Prémium)**” és „**4. üzenet (Prémium)**”).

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

Az „**Az üzenet tartalma**” alatti „**Megjelenés**” gomb egy két beállítást tartalmazó ablakot nyit meg:

<SettingsModal name="welcomeLook" />

| Beállítás | Lehetőségek |
|---|---|
| „**Az üzenet formája**” | „**Embed**” *(alapértelmezett)*: a klasszikus forma, a szöveg és a kártya egy embedben. „**V2 komponensek**”: a szöveg, a kártya és a gombok egyetlen blokkban, a Discord új elrendezésével. |
| „**A kártya háttere**” | „**RaidProtect**” *(alapértelmezett)*: a RaidProtect színátmenete. „**Egyszínű világos**” vagy „**Egyszínű sötét**”: egyszínű háttér, színátmenet nélkül. „**Egyéni szín**” (**Prémium**): az általad választott szín, az „**A háttér színe (prémium)**” színválasztójával. |

Prémium nélkül az egyéni szín nem kerül mentésre, de a többi választásod igen.

### Beállítások {#welcome-mention}

A „**Beállítások**” sor összefoglalja az üzenet beállításait. A „**Módosítás**” gombra kattintva egy ablakban módosíthatod őket:

<SettingsModal name="welcomeOptions" />

- „**A tag megemlítése**”, alapértelmezés szerint bejelölve: a megemlítés értesíti a tagot, amikor az üdvözlő üzenete megérkezik. Csak az érkezőket említi meg, soha nem az @everyone-t vagy a szerepköröket.
- „**Üdvözlés törlése, ha a tag hamar elmegy**”, alapértelmezés szerint nincs bejelölve: ha a tag 30 percen belül (a [Prémiummal](/hu/premium) 24 órán belül) elhagyja a szervert, az üdvözlő üzenete törlődik. A csoportos távozásokat, például egy raid után, együtt kezeljük.

### Gombok {#welcome-buttons}

Az üzenet alá gombokat adhatsz, amelyek a szerver egy csatornájára visznek, például „Szabályok elolvasása”.

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Üdvözlő üzenet**” mellett.
4. A „**Gombok kezelése**” alatt válaszd a „**Gomb hozzáadása**” lehetőséget.
5. Adj nevet a gombnak, válaszd ki a csatolandó csatornát, és ha szeretnéd, egy **emojit**: szabványos emojit vagy e szerver emojiját (`<:név:azonosító>`, `:név:` vagy az azonosítója). Az érvénytelen emoji nem akadályozza a mentést: a gomb emoji nélkül jön létre.

Egy gomb módosításához vagy törléséhez válaszd ki ugyanabban a listában.

Ha a szerveredhez tartozik szerverútmutató (Server Guide) műveletekkel, a „**Gombok kezelése**” a „**Hozzáadás a szerverútmutatóból**” lehetőséget is felkínálja („Átveszi a szerverútmutató műveleteit”). A „**A szerverútmutató gombjai**” ablak felsorolja az útmutató műveleteit: minden bejelölt művelet gombbá válik, amely a csatornájára visz, a címkéjével és az emojijával. Az ugyanahhoz a csatornához már meglévő gomb lecserélődik. Az összeg a lenti korláton belül marad: ezen túl semmi sem kerül mentésre, és egy üzenet jelzi a maximumot.

**Korlátok:** 2 gomb az ingyenes verzióban, 4 gomb a [prémium](/hu/premium) verzióban. Ha a Prémium lejár, csak az első 2 gomb marad látható.

### Szín <span className="badge-premium">Prémium</span> {#welcome-color}

A [Prémiummal](/hu/premium) kattints a „**Szín**” gombra az „**Az üzenet tartalma**” alatt, hogy kiválaszd az üzenet bal oldali sávjának színét: egy RaidProtect-színt a listából, vagy bármilyen színt az „**Egyéni szín**” színválasztóval. Ha módosítod, felülírja a listából választott színt. Ha nem választasz, az üzenet átveszi a bot becenevének színét, ha [személyre szabtad](/hu/premium), különben az alapértelmezett színt. Az üdvözlőkártya ugyanezzel a színnel van árnyalva.

### Hullámok és raidek {#welcome-raid}

- **Csoportosítás:** ha sok tag érkezik egyszerre, az érkezéseket csoportosítjuk, hogy ne öntsék el a csatornát.
- **Szünet raid alatt:** amíg a RaidProtect [RaidModeja](./raid-mode.md) vagy a [Join lock](./join-lock.mdx) aktív, nem kerül elküldésre üdvözlő üzenet.

## 🏷️ Automatikus szerepkörök {#autorole}

Az automatikus szerepköröket minden új tag megkapja az érkezésekor, vagy a [captcha](./captcha.md) sikeres teljesítése után, ha az aktív. Felváltják a captcha korábbi automatikus szerepkörét, amelynek beállítását automatikusan átvettük.

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Automatikus szerepkörök**” mellett.
4. Válassz ki egy vagy több szerepkört.

Az összes automatikus szerepkör eltávolításához kattints a „**Visszaállítás**” gombra.

<Settings start="autorole" />

**Korlátok:** 3 szerepkör az ingyenes verzióban, 10 szerepkör a [prémium](/hu/premium) verzióban.

:::warning
Jogosultság nélküli szerepköröket válassz: az érkezéskor kapott szerepkör ne adjon semmilyen hatalmat. A RaidProtect elutasítja az integráció által kezelt szerepköröket, a sajátja vagy a te szerepköröd fölött lévőket, a moderációs jogosultságot adókat és a captcha nem ellenőrzött szerepkörét. Figyelmeztet, ha egy kiválasztott szerepkör később jogosultságokat kap. Ha egy kiválasztott szerepkör elutasított jogosultságokat hordoz, a hibaüzenet felkínálja a „**Jogosultságok elvétele**” gombot („**@szerepkör javítása**”, ha több szerepkör van), amely helyetted elveszi őket, ugyanazokkal a feltételekkel, mint a [Szervercímke-szerepkörnél](./tag-role.md): **Szerepkörök kezelése** jogosultság, magasabban lévő szerepkör, és nem lehet olyan jogosultság, amellyel te magad sem rendelkezel.
:::
:::info
Ha a szervered másik botot használ az automatikus szerepkörhöz, az a captcha előtt kioszthatja a szerepkört. Cseréld le a RaidProtect automatikus szerepköreire.
:::

## 🤖 Botok érkezése {#bots}

Ez a RaidProtect **antibotja**: a szerveredhez csatlakozó botokat ellenőrzi.

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Botok**” mellett.

- **Botok szerepkörei**: minden bot megkapja az érkezésekor, az [automatikus szerepkörök](#autorole) **helyett**. Ha nincs kiválasztott szerepkör, a botok az automatikus szerepköröket kapják. **Korlátok:** 1 szerepkör az ingyenes verzióban, 15 a [Prémiummal](/hu/premium).
- **Nem engedélyezett botok kirúgása**: minden hozzáadott bot kirúgásra kerül, kivéve, ha előtte [engedélyezték](#bypass-bot). Alapértelmezés szerint ki van kapcsolva.
- **Botok érkezésének kezelése**: ki kapcsolhatja be vagy ki a kirúgást, és ki engedélyezhet egy botot a `/bypass bot` paranccsal: „**Csak a tulajdonos**”, „**Hitelesített adminisztrátorok**” (**Adminisztrátor** jogosultság és egy nyitott [Authentication Manager](./authentication-manager.mdx) munkamenet a szerveren) vagy „**Adminisztrátorok**” (elég az **Adminisztrátor** jogosultság). A szerver tulajdonosa mindig megteheti, és csak ő módosítja ezt a beállítást. Alapértelmezés: csak a tulajdonos azokon a szervereken, amelyeken már volt RaidProtect, hitelesített adminisztrátorok az újakon.

A RaidProtect elutasítja az integráció által kezelt szerepköröket, a sajátja vagy a te szerepköröd fölött lévőket, valamint azokat, amelyek **Adminisztrátor** jogosultságot adnak. A moderációs jogosultságú szerepkört elfogadja, figyelmeztetéssel: tartsd fenn a megbízható botoknak.

### Bot engedélyezése {#bypass-bot}

Használd a parancsot: ```/bypass bot [bot]```

Cseréld le a `[bot]` helyét az engedélyezendő botra: a következő 10 percben **egyszer** csatlakozhat a szerverhez kirúgás nélkül. Bot megadása nélkül a parancs felsorolja a jelenleg engedélyezett botokat. Minden engedélyezés bekerül a naplóidba.

:::info
A RaidProtectnek szüksége van a „**Tagok kirúgása**” jogosultságra és a botéhoz képest magasabb szerepkörre a bot kirúgásához. Ha nincs, a napló jelzi, és a bot marad.
:::

## 🎂 A fiók minimális kora {#minage}

A biztonság erősítéséhez megkövetelhetsz egy minimális kort az új tagok Discord-fiókjától. A raid előtt közvetlenül létrehozott fiókok nem jutnak át az ajtón. A szűrő minden érkezésnél érvényesül.

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Minimális fiókkor**” mellett.
4. A „**Minimális fiókkor**” mezőben válassz 2 órát, 12 órát, 1 napot vagy 2 napot, vagy egy „**Egyéni érték**” lehetőséget (például `0y 3d 1h`, legfeljebb 10 év).
5. A „**Művelet**” mezőben válaszd ki, mi történjen a túl friss fiókokkal.

A szűrő kikapcsolásához kattints a „**Visszaállítás**” gombra. A RaidProtectnek szüksége van a `KICK_MEMBERS` jogosultságra.

<Settings start="minage" />

### Műveletek {#minage-action}

| Művelet | Hatás egy túl friss fiókra |
|---|---|
| „**Kirúgás**” (alapértelmezett) | Minden próbálkozásnál kirúgjuk, amíg a fiókja túl friss. |
| „**Karantén a megkövetelt korig**” | Belép, de semmit sem lát a szerverből (a [Jail szerepkörön](./sanctions.mdx#jail) keresztül), és a megkövetelt kor elérésekor, a jelzett napon kiszabadul a karanténból. |
| „**Visszatartás belépéskor**” | Egy [captchán](./captcha.md) akad el, amelyet csak a kor elérése után tud megoldani. |

A fiók privát üzenetet kap azzal a dátummal, amikortól hozzáférhet a szerverhez. A kirúgásokat, karanténokat és kitiltásokat a naplócsatorna rögzíti.

:::info
- A „**Karantén a megkövetelt korig**” Jail szerepkört igényel, amelyet a „**Moderálás**” > „**Szankciók**” lapon kell beállítani. Nélküle a RaidProtect felajánlja a beállítását, vagy a „**Kitiltás a megkövetelt korig**” lehetőségre való visszalépést: a fiók kikerül a szerverről, és a kitiltása a megfelelő napon automatikusan feloldódik.
- A „**Visszatartás belépéskor**” aktív [captchát](./captcha.md) igényel.
:::

### 🎫 A minimális kor megkerülése {#bypass-minage}

Használd a parancsot: ```/bypass minage [user]```

Cseréld le a `[user]` helyét a kívánt [azonosítóra](../guides/id.mdx): az illető 10 percet kap, hogy a megkövetelt kor miatti blokkolás nélkül csatlakozzon a szerverhez. A parancsot felhasználó megadása nélkül is használhatod, hogy megtudd a megkerülésre jogosult felhasználók aktuális listáját. Egy túl friss fiók karanténját is feloldja. Az `/unjail` nem oldja fel: megmutatja, melyik parancsot kell használni.

## Gyakori kérdések {#faq}

### Mikor kerül elküldésre az üdvözlő üzenet?

Amikor a tagot beengedik: az érkezésekor, ha a captcha nem vonatkozik rá, különben a captcha sikeres teljesítése után. Raid vagy Join lock alatt nem kerül elküldésre.

### Elhagyható az üdvözlőkártya?

Nem, az üdvözlőkártya minden üdvözlő üzenethez csatolva van. A hátterét viszont megváltoztathatod a [Megjelenés](#welcome-look) alatt: a RaidProtect színátmenete, egyszínű világos vagy sötét háttér, vagy a Prémiummal egy általad választott szín.

### Hány automatikus szerepkört adhatok?

3 szerepkört az ingyenes verzióban és 10-et a Prémiummal. A moderációs jogosultságot hordozó szerepköröket elutasítjuk.

### Az automatikus szerepköröket a captcha előtt kapják meg?

Nem. Ha a captcha vonatkozik a tagra, az automatikus szerepköreit a captcha sikeres teljesítése után kapja meg.

### Milyen minimális kort válasszak?

Néhány órától 1 napig terjedő érték elég ahhoz, hogy a raidre létrehozott fiókok többségét kiszűrje, a valódi tagokat pedig ne zavarja. A [`/setup` parancs](../setup.md) alapértelmezés szerint 6 órát állít be.

### Kitiltják a túl friss fiókot?

Nem, alapértelmezés szerint nem: minden próbálkozásnál kirúgjuk. Karanténba is teheted a megkövetelt korig, vagy a captcha mögött tarthatod. Az ideiglenes kitiltás csak tartalék megoldás, ha a Jail szerepkör nincs beállítva.
