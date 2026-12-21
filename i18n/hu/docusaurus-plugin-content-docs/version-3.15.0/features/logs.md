---
title: A szerver naplói
description: "A RaidProtect naplói nyomon követnek mindent, ami a Discord-szervereden történik: csatornákat, szerepköröket, tagokat, üzeneteket, hangot, emojikat és reakciókat, minden művelet végrehajtójával együtt."
---

A **szerver naplói** nyomot hagynak arról, mi történik a szervereden: ki hozott létre egy csatornát, módosított egy szerepkört, törölt egy üzenetet, vagy szakított le egy tagot a hangcsatornáról. Minden napló a végrehajtójával kezdődik („@modi létrehozta a #általános csatornát.”), és megmutatja a módosítás előtti és utáni állapotot.

## ⚙️ A naplók beállítása {#config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Moderálás**” lapot.
3. Kattints a „**Beállítás**” gombra a „**A szerver naplói**” mellett.
4. Válassz egy csatornát minden naplócsaládhoz. A [naplók formátuma](#format) ugyanennek a képernyőnek a tetején állítható be.

Nyiss meg egy családot a típusainak beállításához, két listával:

- **Elküldött típusok**: vedd ki a jelölést egy típusról, és sehová sem lesz elküldve.
- **Másik csatornába küldött típusok**: adj egy típusnak külön csatornát. Az a típus, amelynek nincs külön csatornája, a családja csatornáját követi.

**Korlátok:** 3 különböző naplócsatorna az ingyenes verzióban, 15 a [Prémiummal](/hu/premium). Prémium nélkül csak az első 3 csatorna kapja a naplókat: a többi szünetel, a beállításaik pedig megmaradnak.

Maga a RaidProtect naplói (az „**Általános**”, a „**Moderáció**” és a „**Captcha**” csatorna) külön, az „**Eszközök**” lap „**RaidProtect-naplók**” menüpontjában állíthatók be: lásd a [moderációs naplókat](./moderation.mdx#logs).

## 📚 Naplócsaládok {#families}

| Család | Mit rögzít |
| --- | --- |
| **Technikai (szerver, csatornák és szerepkörök)** | A szerver módosításai. Kategóriák, csatornák, hangcsatornák és szálak létrehozása, módosítása, törlése, csatlakozás hozzájuk, kilépés belőlük, vagy egy tag eltávolítása belőlük, a jogosultságokkal együtt, valamint a csatornák új sorrendje (az áthelyezett csatornákkal, legfeljebb 15). Szerepkörök (és az új sorrendjük) és webhookok. Hozzáadott vagy eltávolított botok a szerepkörükkel, integrációk, a Discord AutoMod-szabályai (a hozzáadott vagy eltávolított szavakkal és kifejezésekkel) és az ütemezett események. Az eseményre jelentkezett tagok csak a [Prémiumban](/hu/premium) érhetők el. |
| **Tagok** | Érkezések (a fiók korával) és távozások (a csatlakozás dátumával és a szerepkörökkel), létrehozott vagy törölt meghívók, elfogadott szabályzat, hozzáadott vagy elvett szerepkörök, becenevek, avatarok, inaktivitás miatt eltávolított tagok és boostok. |
| **Üzenetek** | Törölt üzenetek, azzal együtt, hogy ki törölte őket, módosított üzenetek, tömeges törlések, kitűzött vagy a kitűzésből eltávolított üzenetek. |
| **Hang** <span className="badge-premium">Prémium</span> | Csatlakozások, kilépések a munkamenet hosszával, csatornaváltások, mikrofon, hang, kamera és képernyőmegosztás. A csapat műveletei (némítás, süketítés, áthelyezés, lecsatlakoztatás) külön szerepelnek, a végrehajtójukkal. Elindított, módosított vagy befejezett színpadok, valamint a felszólalóvá váló vagy jelentkező tagok. |
| **Emojik és reakciók** | Létrehozott, módosított vagy törölt emojik, matricák és soundboard-hangok. Emoji létrehozásakor vagy módosításakor a képe megjelenik a napló mellett. A hozzáadott vagy eltávolított reakciók csak a [Prémiumban](/hu/premium) érhetők el, és alapértelmezés szerint nincsenek bejelölve. |

A módosított üzenet megmutatja az előtte és az utána állapotot. Hosszú üzenetnél csak a módosult sorok jelennek meg.

A naplóban említett tagok a nevükkel jelennek meg, akkor is, ha nem látják a naplócsatornát, vagy épp most hagyták el a szervert. Soha nem kapnak értesítést. A meghívók kódként jelennek meg, nem kattintható hivatkozásként.

Ha a művelet végrehajtója megadott egy **indoklást** (a Discord auditnaplójában látható), az megjelenik a naplóban. A szerepkörhöz kapcsolódó naplókon van egy „**Szerepkör**” gomb, amely megnyitja a [`/roleinfo`](./utilities.mdx#roleinfo) adatlapját, a csatornához vagy szálhoz kapcsolódókon egy „**Csatorna**” gomb a [`/channel info`](./utilities.mdx#channel-info) parancshoz, az emojihoz kapcsolódókon pedig egy „**Emoji**” gomb az [`/emojis info`](./utilities.mdx#emojis-info) parancshoz.

A RaidProtect által törölt üzenetek (anti-spam, HoneyPot, csalásvédelem, `/clear`) az érintett modul naplóiban maradnak, duplikálás nélkül. Amikor a RaidProtect szankció nélkül töröl egy üzenetet, például a [HoneyPot szankció előtti késleltetése](./honeypot.md#grace) alatt, a törölt üzenet naplója az okkal végződik: `Honeypot (türelmi idő a szankció előtt)`.

## 🎨 A naplók formátuma {#format}

A formátumot a „**A naplók formátuma**” menüben választhatod ki, a szerver naplóinak képernyője tetején.

| Formátum | Megjelenés |
| --- | --- |
| **Alapértelmezett** | Az idő, az ikon, a névvel ellátott említések, majd a részletek. |
| **Keretes** | Naplónként egy színes keret, a címmel és a részletekkel. |
| **Kompakt** <span className="badge-premium">Prémium</span> | Naplónként egy sor: az idő, az ikon és az említések. |

Az a szerver, amely elveszíti a Prémiumot, visszatér az Alapértelmezett formátumra. A választása megmarad arra az esetre, ha visszatér.

## 🔘 A naplók gombjai {#buttons}

A napló típusától függően gombok kerülnek mellé: „**Csatorna megtekintése**”, „**Üzenet megtekintése**”, „**Esemény megtekintése**”, „**Emoji megtekintése**” (linkek) és „**Tag adatai**”. A „**Tag adatai**” megnyitja a tag moderációs adatlapját ([`/modview`](./moderation.mdx)) egy ablakban, amely átveszi a szövegeit. Az ablak alján lévő „**Teljes adatlap küldése nekem, a műveleteivel együtt**” jelölőnégyzet az egész adatlapot visszaküldi a csevegésbe, a gombjaival együtt. Hozzáférésed kell legyen a `/modview` parancshoz.

## 💾 Üzenetek a memóriában {#cache}

Egy törölt üzenet tartalmának visszaszerzéséhez a RaidProtect a friss üzeneteket a memóriájában tartja: **30 percig** az ingyenes verzióban, **24 óráig** a [Prémiummal](/hu/premium). Ezen túl a napló jelzi, hogy a tartalom nem maradt meg. Ugyanez az időtartam érvényes a [`/snipe`](./moderation.mdx#snipe) parancsra, a `/modview` snipe-részére és a [bejelentések](./reports.md) „**Üzenetek a szerveren**” jelölőnégyzetére.

A Prémiummal a törölt üzenetek mellékletei is bemásolódnak a naplóba (fájlonként 10 MB, szerverenként 100 MB, a legrégebbiek cserélődnek elsőként).
