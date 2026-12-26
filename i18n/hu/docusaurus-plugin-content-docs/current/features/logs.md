---
title: "Discord naplók: kövesd, mi történik a szervereden"
heading: "Naplók: ki mit csinált a szervereden"
sidebar_label: Szervernaplók
description: "Tudd meg, ki törölt üzenetet, hozott létre csatornát vagy módosított szerepkört a Discord-szervereden: a RaidProtect naplói rögzítik a műveletet és a végrehajtóját."
keywords: ["üzenetelőzmények", "törölt üzenet", "szerkesztett üzenet", "napló", "ki törölte", "megfigyelés", "hangcsatorna"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Eltűnt egy üzenet, átnevezték a csatornát, egy tag elvesztette a szerepkörét: ki tette? A RaidProtect **szervernaplói** nyomot őriznek arról, mi történik a Discord-szervereden: ki hozott létre csatornát, módosított szerepkört, törölt üzenetet vagy csatlakoztatott le egy tagot a hangcsatornáról. Minden napló a végrehajtóval kezdődik („@modo létrehozta a #általános csatornát.”), módosításnál pedig az előtte és az utána állapotot is mutatja.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Mire jó:** megtudhatod, ki mit csinált és mikor a szervereden.
- <BotIcon name="ChannelText" />**Hogyan van rendezve:** a naplók 5 családba vannak sorolva, és mindegyikhez választasz egy csatornát.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Moderálás', 'A szerver naplói']} />

</InBrief>

## <BotIcon name="Settings" />A naplók beállítása {#config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderálás**” lapot.
3. Kattints a „**Beállítás**” gombra a „**A szerver naplói**” mellett.
4. Válassz egy csatornát minden naplócsaládhoz. A [naplók formátuma](#format) ugyanennek a képernyőnek a tetején állítható be.

Minden család több naplótípust fog össze. Nyiss meg egy családot, hogy egyenként állítsd be őket, két listával:

- **Elküldött típusok**: vedd ki a jelölést egy típusról, és sehová sem lesz elküldve.
- **Másik csatornába küldött típusok**: adj egy típusnak külön csatornát. Az a típus, amelynek nincs külön csatornája, a családja csatornáját követi.

**3 különböző naplócsatornát** használhatsz, vagy **15**-öt a <PremiumTag /> segítségével. Premium nélkül csak az első 3 csatorna kap naplókat: a többi szünetel, a beállításaik megmaradnak.

Maguknak a RaidProtect naplóinak („**Általános**”, „**Moderáció**” és „**Captcha**” csatorna) beállítása külön van, itt: <SettingsPath to={['Eszközök', 'RaidProtect-naplók']} />. A [moderációs naplókkal](./moderation.mdx#logs) együtt magyarázzuk el őket.

## <BotIcon name="Filter" />Naplócsaládok {#families}

| Család | Mit rögzít |
| --- | --- |
| **Technikai (szerver, csatornák és szerepkörök)** | **Szerver:** a módosításai.<br />**Csatornák:** kategóriák, csatornák, hangcsatornák és szálak létrehozása, módosítása vagy törlése, a jogosultságokkal együtt. Szálhoz csatlakozás, kilépés, vagy egy tag eltávolítása belőle. A csatornák új sorrendje, az áthelyezett csatornákkal (legfeljebb 15).<br />**Szerepkörök és webhookok:** a módosításaik és a szerepkörök új sorrendje.<br />**Botok és integrációk:** hozzáadott vagy eltávolított botok a szerepkörükkel, integrációk.<br />**A Discord AutoModja:** a szabályai, a hozzáadott vagy eltávolított szavakkal és kifejezésekkel.<br />**Ütemezett események:** a módosításaik és az érdeklődő tagok <PremiumTag />. |
| **Tagok** | Érkezések (a fiók korával) és távozások (a csatlakozás dátumával és a szerepkörökkel), létrehozott vagy törölt meghívók, elfogadott szabályzat, hozzáadott vagy elvett szerepkörök, becenevek, avatarok, inaktivitás miatt eltávolított tagok és boostok. |
| **Üzenetek** | Törölt üzenetek, azzal együtt, hogy ki törölte őket, módosított üzenetek, tömeges törlések, kitűzött vagy a kitűzésből eltávolított üzenetek. |
| **Hang** <PremiumTag /> | Csatlakozások, kilépések a munkamenet hosszával, csatornaváltások, mikrofon, hang, kamera és képernyőmegosztás. A csapat műveletei (némítás, süketítés, áthelyezés, lecsatlakoztatás) külön szerepelnek, a végrehajtóval. Elindított, módosított vagy befejezett színpadi események, valamint a felszólaló vagy jelentkező tagok. |
| **Emojik és reakciók** | Létrehozott, módosított vagy törölt emojik, matricák és soundboard-hangok. Az emoji képe a napló mellett látható, amikor létrehozzák vagy módosítják. A hozzáadott vagy eltávolított reakciók <PremiumTag /> alapértelmezés szerint ki vannak pipálva. |

### Mit mutat egy napló {#content}

A módosított üzenet megmutatja az előtte és az utána állapotot. Hosszú üzenetnél csak a módosult sorok jelennek meg.

A naplóban említett tagok a nevükkel jelennek meg, akkor is, ha nem látják a naplócsatornát, vagy épp most hagyták el a szervert. Soha nem kapnak értesítést. A meghívók kódként jelennek meg, nem kattintható hivatkozásként.

Ha a művelet végrehajtója megadott egy **indoklást** (a Discord auditnaplójában látható), az megjelenik a naplóban.

### A RaidProtect által törölt üzenetek {#raidprotect-deletions}

A magától a RaidProtect által törölt üzenetek (anti-spam, HoneyPot, átverésszűrő, `/clear`) az érintett modul naplójában maradnak, duplikáció nélkül. Ha a RaidProtect szankció nélkül töröl egy üzenetet, például a [HoneyPot szankció előtti türelmi ideje](./honeypot.md#grace) alatt, a törölt üzenet naplója az ok megjelölésével végződik: `Honeypot (türelmi idő a szankció előtt)`.

## <BotIcon name="Custom" />A naplók formátuma {#format}

A formátumot a „**A naplók formátuma**” menüben választhatod ki, a szerver naplóinak képernyője tetején.

| Formátum | Megjelenés |
| --- | --- |
| **Alapértelmezett** | Az idő, az ikon, a névvel ellátott említések, majd a részletek. |
| **Keretes** | Naplónként egy színes keret, a címmel és a részletekkel. |
| **Kompakt** <PremiumTag /> | Naplónként egy sor: az idő, az ikon és az említések. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Az a szerver, amely elveszíti a Premiumot, visszatér az Alapértelmezett formátumra. A választása megmarad arra az esetre, ha visszatér.

## <BotIcon name="Search" />A naplók gombjai {#buttons}

A napló típusától függően gombok jelennek meg alatta:

| Gomb | Mit csinál |
| --- | --- |
| „**Csatorna megtekintése**”, „**Üzenet megtekintése**”, „**Esemény megtekintése**”, „**Emoji megtekintése**” | Hivatkozás az érintett elemre. |
| „**Szerepkör**” | Megnyitja a szerepkör [`/roleinfo`](./utilities.mdx#roleinfo) adatlapját. |
| „**Csatorna**” | Megnyitja a csatorna vagy a szál [`/channel info`](./utilities.mdx#channel-info) adatlapját. |
| „**Emoji**” | Megnyitja az emoji [`/emojis info`](./utilities.mdx#emojis-info) adatlapját. |
| „**Tag adatai**” | Egy ablakban megnyitja a tag moderációs adatlapját ([`/modview`](./moderation.mdx)). Hozzá kell férned a `/modview` parancshoz. |

A „**Tag adatai**” ablak az adatlap szövegeit veszi át. Ha az egész adatlapot a gombjaival együtt a csevegésben szeretnéd megkapni, pipáld be az ablak alján a „**Teljes adatlap küldése nekem, a műveleteivel együtt**” lehetőséget.

## <BotIcon name="Time" />Üzenetek a memóriában {#cache}

Egy törölt üzenet tartalmának visszakereséséhez a RaidProtect a friss üzeneteket a memóriában tartja: az ingyenes verzióban **30 percig**, a [Premiummal](/premium) **24 óráig**. Ehhez kapcsold be az „**Eszközök**” lapon az [üzenetek gyorsítótárazását](./utilities.mdx#message-cache). Ha az [anti-spam](./anti-spam.mdx) vagy a [jelentések](./reports.md) aktívak, már be van kapcsolva. Ezen túl a napló jelzi, hogy a tartalmat nem őriztük meg. Ugyanez az időtartam érvényes a [`/snipe`](./moderation.mdx#snipe) parancsra, a `/modview` snipe részére és a [jelentések](./reports.md) „**Üzenetek a szerveren**” jelölőnégyzetére.

A <PremiumTag /> esetén a törölt üzenetek mellékletei is bekerülnek a naplóba: fájlonként 10 MB, szerverenként 100 MB. A legrégebbiek cserélődnek ki először.

## Gyakori kérdések {#faq}

### Hogyan derítsem ki, ki törölt egy üzenetet a Discordon?

A [szervernaplókban](#config) válassz csatornát az „**Üzenetek**” családhoz. Minden törölt üzenet ide kerül, a törlő személlyel együtt. A tartalma megjelenik, ha az [üzenetek gyorsítótárazása](#cache) aktív, és az üzenet 30 percnél nem régebbi, a [Premiummal](/premium) pedig 24 óránál nem régebbi.

### Hogyan kapcsoljam be a naplókat egy Discord-szerveren?

Add ki a `/settings` parancsot, nyisd meg a „**Moderálás**” lapot, majd kattints a „**Beállítás**” gombra a „**A szerver naplói**” mellett. Ezután válassz egy csatornát minden naplócsaládhoz.

### Miért nem jelenik meg egy törölt üzenet tartalma a naplókban?

Vagy az [üzenetek gyorsítótárazása](#cache) ki volt kapcsolva, vagy az üzenet túl régi volt: a RaidProtect 30 percig őrzi őket, a [Premiummal](/premium) 24 óráig. A napló ilyenkor jelzi, hogy a tartalmát nem őriztük meg.

### Hogyan derítsem ki, ki csatlakoztatott le egy tagot a hangcsatornáról?

A „**Hang**” család, amely a [Premiumnak](/premium) van fenntartva, a csapat műveleteit rögzíti a végrehajtóval: tag némítása, süketítése, áthelyezése vagy lecsatlakoztatása.

### Ingyenesek a RaidProtect Discord-naplói?

Igen, 3 különböző naplócsatornával és 30 percnyi memóriában tartott üzenettel. A [Premium](/premium) 15 csatornára és 24 órára emel, és hozzáadja a hangnaplókat, a reakciókat, a Kompakt formátumot és a törölt mellékletek másolását.
