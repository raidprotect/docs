---
title: HoneyPot
description: "A RaidProtect HoneyPotja egy spamellenes csapdacsatorna, amely automatikusan felismeri és szankcionálja a feltört fiókokat és a spambotokat a Discord-szervereden."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

A RaidProtect **HoneyPotja** (más néven csapdacsatorna) egy spamellenes funkció: egy olyan csatorna, ahová **[senkinek sem szabad írnia](/hu/learn/honeypot-warming)**. Mivel az igazi tagok tudják, hogy kerülniük kell ezt a csatornát, itt csak a **[feltört fiókok](/hu/learn/token-grabber)** vagy a spambotok posztolnak: a RaidProtect automatikusan szankcionálja őket.

:::info
**A ScamLens alapból megvan neked.** A [ScamLens](./scam-images.md) átverés elleni védelme külön beállítás nélkül aktív a szervereden: az **átverős képekre** specializálódott, felismeri és törli őket, a feltört fiókot pedig nagyon megbízhatóan szankcionálja. A képes átverések ellen tehát a ScamLens bőven elég. A HoneyPot főleg akkor hasznos, ha maximális biztonságot szeretnél, és a **többi spamtípust** is blokkolnád: linkspamet, szöveges raideket, botokat.
:::

## ❓ Hogyan működik? {#working}

Amikor bekapcsolod a HoneyPotot, a RaidProtect létrehoz egy szöveges csatornát **a szervered legtetején**, egy véletlenszerűen választott, egyértelmű névvel. Ennek a csatornának három jellemzője van:
- **Mindenki írhat bele**, azok a tagok is, akik még nem oldották meg a captchát, és azok is, akiknél ott van a [Jail-szerepkör](./sanctions.mdx#jail). Ez szándékos: egy feltört fiók vagy egy bot nem kerülheti el a csapdát.
- A csatorna létrehozásakor egy **figyelmeztető üzenet** („NE KÜLDJ IDE ÜZENETET”) kerül ki egy „**Fordítás**” gombbal, hogy mindenki a saját nyelvén elolvashassa.
- Az első elkapott fióktól kezdve egy **megjelölt fiókokat számláló** gomb jelenik meg a „**Fordítás**” mellett.

Amint egy tag ír ebbe a csatornába:
- a RaidProtect alkalmazza **az általad választott szankciót** (kitiltás, softban, kirúgás, időkorlát, jail vagy némítás), privát üzenet küldése nélkül.
- A tag **az utolsó 10 percben küldött üzenetei** törlődnek az egész szerveren, hogy megállítsák a spamet, ha az már elterjedt más csatornákban.
- A művelet bekerül az automatikus moderáció naplóiba (indok: *Spam feltört felhasználói fiókból*).

Ha [szankció előtti késleltetést](#grace) választottál, a tagnak előbb lehetősége van jelezni, hogy tévedés volt.

## 🛠️ A HoneyPot beállítása {#config}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra a „**HoneyPot**” mellett.
4. Kattints a jobb felső sarokban a „**Bekapcsolás**” gombra: a RaidProtect létrehozza a csatornát, beállítja a jogosultságokat, és kiposztolja a figyelmeztető üzenetet.

<Settings start="honeypot" />

A csatorna létrehozása után lehetőséged van:
- **A csatorna újragenerálására** (a „**HoneyPot csatorna**” melletti gomb): törli a régi csatornát, és újat hoz létre új névvel. Hasznos, ha úgy gondolod, hogy egy tag megosztotta a csapdacsatorna nevét, hogy más fiókok elkerülhessék.
- **Kikapcsolásra** (kapcsoló a jobb felső sarokban): törli a csatornát, és leállítja a funkciót.

:::warning Szükséges jogosultságok
A RaidProtectnek szüksége van a `Csatornák kezelése` és a `Tagok kitiltása` jogosultságra. Ezek nélkül hibaüzenet jelenik meg, a gombok pedig szürkék maradnak.
:::

### A szankció kiválasztása {#sanction}

Alapértelmezés szerint a HoneyPot **Softbant** alkalmaz. Az „**Alkalmazott szankció**” választóban több [szankció](/hu/learn/discord-sanctions) is elérhető:

| Szankció | Hatás | Elérhetőség |
|---|---|---|
| **Kitiltás** | Kizárja a tagot a szerverről, és törli a legutóbbi üzeneteit. Ideiglenes (alapból 1 nap). | Ingyenes |
| **Softban** | Kitiltja, majd feloldja a tiltást: az üzenetek törlődnek, de a tag visszajöhet | Ingyenes |
| **Kirúgás (Kick)** | Kizárja a tagot, aki szabadon visszatérhet | Prémium |
| **Időkorlát** | Megakadályozza, hogy a tag megszólaljon a választott ideig (legfeljebb 28 nap) | Prémium |
| **Jail** | Megadja a szervereden beállított [Jail-szerepkört](./sanctions.mdx#jail) | Prémium |
| **Némítás** | Megadja a szervereden beállított [némítási szerepkört](./sanctions.mdx#mute) | Prémium |

Az időtartammal járó szankcióknál (kitiltás, időkorlát, jail, némítás) válassz időtartamot az „**Időtartam**” választóban (alapból 1 nap), vagy az „**Egyéni érték**” lehetőséggel add meg a sajátodat (például `5m`, `1h`, `2d`; legalább 1 perc). A választó szürke marad a softbannál és a kirúgásnál, mert ezeknek nincs időtartamuk.

A választó javaslatai a szankciótól függnek:

| Szankció | Javasolt értékek |
|---|---|
| **Kitiltás** | Végleges, 1 nap, 7 nap, 30 nap |
| **Jail** | Végleges, 1 óra, 1 nap, 7 nap |
| **Némítás** | 5 perc, 1 óra, 1 nap, 7 nap |
| **Időkorlát** | 5 perc, 1 óra, 1 nap, 28 nap |

A kitiltás és a jail lehet **végleges**: a szankció nem szűnik meg magától. Szankcióváltáskor a kiválasztott időtartam megmarad, ha az még lehetséges (a végleges nem megy át időkorlátba vagy némításba, az időkorlát pedig 28 nap alatt marad).

:::tip
A **Softban** jó kompromisszum: kitakarítja az üzeneteket, és kizárja a feltört fiókot, de a jogos tulajdonos visszatérhet, miután biztonságossá tette a fiókját.
:::

:::info
Csak a **kitiltás** és a **softban** teszi lehetővé, hogy a Discord natívan, egyetlen lépésben törölje a feltört fiók üzeneteit **az egész szerveren**.  
A többi szankciónál (kirúgás, időkorlát, jail, némítás) magának a RaidProtectnek kell törölnie az üzeneteket: ezek a [Prémium](/hu/premium) szerverek számára fenntartott szankciók.
:::

:::info
- A szerepkör nélküli **Jail** vagy **némítás** **időkorláttá** válik. A választó ezt jelzi a szankció alatt.
- Ha a szerver elveszíti a Prémiumot, a Prémium szankció a következő kiváltáskor automatikusan visszaáll **Softbanra**.
:::

### Szankció előtti késleltetés {#grace}

Egy jóhiszemű tag tévedésből is írhat a HoneyPotba. A **szankció előtti késleltetés** időt ad neki, hogy jelezze ezt, mielőtt szankciót kapna.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra a „**HoneyPot**” mellett.
4. A „**Szankció előtti késleltetés**” alatt válaszd az „**Azonnali szankció**” (alapértelmezett) vagy az „**Előbb kérdés, szankció utána**” lehetőséget 30 másodperccel, 1 perccel, 2 perccel vagy 5 perccel.

Késleltetéssel:
- az üzenet **törlődik**, a tag pedig **meg lesz említve** a csapdacsatornában, a „**Tévedés volt**” gombbal;
- csak ez a tag kattinthat a gombra. Ha időben rákattint, nem kap szankciót;
- ha a késleltetés lejártáig nem kattint, a szankció életbe lép.

:::info
A spambotok általában ugyanazt a szöveget posztolják mindenhová. Aki **ugyanazt az üzenetet** máshol is elküldi, **azonnal** szankciót kap, várakozás nélkül.
:::

### Figyelmen kívül hagyott tagok {#ignore}

A „**Figyelmen kívül hagyott tagok**” választóban eldöntheted, **kit ne szankcionáljon** a bot, ha üzenetet küld a HoneyPotba:
- „**Senki (a nem moderálható tagokat kivéve)**” *(alapértelmezett)*: mindenki szankciót kap, a csapat tagjai is. Csak azokat kíméli automatikusan, akiket a bot nem tud moderálni (a RaidProtectnél magasabb szerepkörű tagok).
- „**Csapat (Admin / Szerver kezelése / Csatornák kezelése)**”: az `Adminisztrátor`, `Szerver kezelése` vagy `Csatornák kezelése` jogosultsággal rendelkező tagok nem kapnak szankciót.
- „**Az Anti-spam által figyelmen kívül hagyott tagok**”: a RaidProtect újrahasznosítja az [Anti-spam](./anti-spam.mdx#ignore) figyelmen kívül hagyott szerepköreit és tagjait. Ha ez a lista üres, az `Adminisztrátor`, `Szerver kezelése` vagy `Üzenetek kezelése` jogosultsággal rendelkező tagok maradnak figyelmen kívül.

:::info
A RaidProtect minden esetben **sosem szankcionálja saját magát vagy a többi botot**. A botok nem váltják ki a HoneyPotot.
:::

## ℹ️ A /honeypot parancs {#command}

A `/honeypot` parancs közvetlenül a HoneyPot beállítási képernyőjét nyitja meg, a `/settings` megkerülésével. A `Szerver kezelése` jogosultságot kéri.

Használd a parancsot: ```/honeypot```

## 🤝 HoneyPot és ScamLens, együtt jobb {#scamlens-combo}

A RaidProtect már tartalmazza a **[ScamLenst](./scam-images.md)**, amely elemzi a képeket, és törli azokat, amelyek ismert átverések (kripto, hamis nyereményjátékok, hamis kaszinóakciók).

A kettő kéz a kézben működik:
- **A ScamLens megy előre.** Ha a HoneyPotban közzétett kép már ismert, a ScamLens törli az üzenetet, és szankcionálja a feltört fiókot; a HoneyPot szankciója nem érvényesül mellette. Ha a ScamLens szankció nélkül törli az üzenetet, a HoneyPot azonnal, [késleltetés](#grace) nélkül szankcionál.
- **A HoneyPot átveszi** mindent, ami marad: új, még nem ismert képeket, linkspamet, tömeges megemlítéseket, szöveges raideket, botokat.
- **Minden új, HoneyPot által elkapott kép gazdagítja a ScamLenst**, amely ezután az összes védett szerveren blokkolhatja.
- **A ScamLens követi a HoneyPotodat**: amíg nem adsz neki saját beállítást, a HoneyPot [szankcióját és időtartamát](./scam-images.md#config) alkalmazza.

A ScamLens alapból már aktív a szervereden. **A HoneyPot bekapcsolása nem tör el semmit**: csak kiegészíti a már meglévőt, és segít a RaidProtectnek jobban védeni az egész közösséget.

## Gyakori kérdések {#faq}

### Hasznos a HoneyPot, ha már van ScamLensem?

A képes átverések ellen a ScamLens bőven elég: alapból aktív, és magától felismeri, törli és szankcionálja őket. A HoneyPot főleg a többi spamtípus blokkolására hasznos, például a linkspamre, a szöveges raidekre és a botokra.

### Milyen szankciót alkalmaz a HoneyPot?

Alapból Softbant. Választhatsz másik szankciót is: a kitiltás és a softban ingyenes, a kirúgás, az időkorlát, a jail és a némítás viszont Prémium szerverek számára fenntartott. A HoneyPot kitiltása alapból 1 napig tart, ezt az időtartamot módosíthatod.

### Egy tag tévedésből írt a HoneyPotba, mit tegyek?

Kapcsold be a szankció előtti késleltetést: az üzenet törlődik, a tag meg lesz említve, és 30 másodperc és 5 perc között rákattinthat a „Tévedés volt” gombra. Ha időben kattint, nem kap szankciót. Aki ugyanazt az üzenetet máshol is elküldte, az viszont azonnal szankciót kap.

### A csapat tagjai is szankciót kapnak, ha a HoneyPotba írnak?

Ez a „Figyelmen kívül hagyott tagok” beállítástól függ. Alapból mindenki szankciót kap, a csapat tagjai is. A RaidProtect sosem szankcionálja saját magát, a botok pedig soha nem váltják ki a csapdát.

### Mi lesz a HoneyPot által elkapott fiók üzeneteivel?

A szankción felül a tag az utolsó 10 percben küldött üzenetei törlődnek az egész szerveren, hogy megállítsák a spamet, ha az már elterjedt más csatornákban.
