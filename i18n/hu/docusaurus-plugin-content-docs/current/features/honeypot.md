---
title: "HoneyPot Discord: csapdacsatorna a spammerek ellen"
heading: "HoneyPot: csapdacsatorna a spammerek ellen"
sidebar_label: HoneyPot
description: "Hozz létre csapdacsatornát a Discord szervereden: a feltört fiókok és spambotok, amelyek írnak bele, szankciót kapnak, az üzeneteik pedig törlődnek."
keywords: ["csapdacsatorna", "botcsapda", "csali", "mézesmadzag"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Egy [feltört fiók](/learn/token-grabber) vagy egy spambot gyakran ugyanazt az üzenetet posztolja a Discord szerver összes csatornájába. A RaidProtect **HoneyPotja** ezt használja ki, hogy elkapja őket: ez egy antispam csapdacsatorna, ahová **[senkinek nem szabad írnia](/learn/honeypot-warming)**. A valódi tagjaid elkerülik, akik mégis írnak bele, automatikusan szankciót kapnak.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Mire jó:** [feltört fiókok](/learn/hacked-account) és botok elkapása, amelyek linkeket vagy szöveget spamelnek.
- <BotIcon name="Sanctions" />**Alapértelmezés:** bekapcsolás után azonnali softbant alkalmaz.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Védelem', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Hogyan működik a csapdacsatorna? {#working}

Amikor bekapcsolod a HoneyPotot, a RaidProtect létrehoz egy szöveges csatornát **a szervered legtetején**, egy véletlenszerűen választott, egyértelmű névvel. Ennek a csatornának három jellemzője van:

- **Mindenki írhat bele**, azok a tagok is, akik még nem oldották meg a captchát, és azok is, akiknél ott van a [Jail-szerepkör](./sanctions.mdx#jail). Ez szándékos: egy feltört fiók vagy egy bot nem kerülheti el a csapdát.
- A csatorna létrehozásakor egy **figyelmeztető üzenet** („NE KÜLDJ IDE ÜZENETET”) kerül ki egy „**Fordítás**” gombbal, hogy mindenki a saját nyelvén elolvashassa.
- Az első elkapott fióktól kezdve egy **megjelölt fiókokat számláló** gomb jelenik meg a „**Fordítás**” mellett.

Amint egy tag ír ebbe a csatornába:

1. A RaidProtect alkalmazza **az általad választott szankciót** (kitiltás, softban, kirúgás, időkorlát vagy jail), anélkül hogy privát üzenetet küldene a tagnak.
2. A tag **az elmúlt 10 percben küldött üzenetei** törlődnek az egész szerveren, hogy megállítsák a spamet, ha az már elterjedt más csatornákban.
3. A művelet bekerül az automatikus moderáció naplóiba (indok: *Spam feltört felhasználói fiókból*).

Ha [szankció előtti késleltetést](#grace) választottál, a tagnak előbb lehetősége van jelezni, hogy tévedés volt.

## <BotIcon name="Settings" />A HoneyPot beállítása {#config}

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

### A képernyő megnyitása a /honeypot paranccsal {#command}

A `/honeypot` parancs közvetlenül ezt a képernyőt nyitja meg, a `/settings` megkerülésével.

<Command name="/honeypot" />

### A szankció kiválasztása {#sanction}

<SettingsPath to={['Védelem', 'HoneyPot', 'Alkalmazott szankció']} />

Alapértelmezés szerint a HoneyPot **softbant** alkalmaz. Ez jó kompromisszum: kitakarítja az üzeneteket és kiteszi a feltört fiókot, de a jogos tulajdonosa visszatérhet, ha biztonságossá tette a fiókot. További [szankciók](/learn/discord-sanctions) is elérhetők:

| Szankció | Hatás | Választható időtartamok | Elérhetőség |
|---|---|---|---|
| **Kitiltás** | Kizárja a tagot a szerverről, és törli a legutóbbi üzeneteit. Ideiglenes (alapból 1 nap). | Végleges, 1 nap, 7 nap, 30 nap | Ingyenes |
| **Softban** | Kitiltja, majd feloldja a tiltást: törli az üzeneteket, de a tag visszatérhet | Nincs | Ingyenes |
| **Kirúgás (Kick)** | Kizárja a tagot, aki szabadon visszatérhet | Nincs | <PremiumTag /> |
| **Időkorlát** | Megakadályozza, hogy a tag beszéljen a választott ideig (Mute szerepkör nélkül legfeljebb 28 napig) | 5 perc, 1 óra, 1 nap, 28 nap | <PremiumTag /> |
| **Jail** | Megadja a szervereden beállított [Jail szerepkört](./sanctions.mdx#jail) | Végleges, 1 óra, 1 nap, 7 nap | <PremiumTag /> |

Az időtartamos szankcióknál válaszd ki az időtartamot az „**Időtartam**” választóban (alapból 1 nap), vagy az „**Egyéni érték**” lehetőséggel add meg a sajátodat (például `5m`, `1h`, `2d`; legalább 1 perc). A választó Softbannál és Kirúgásnál szürke.

A **végleges** Kitiltás vagy Jail nem oldódik fel magától. Ha szankciót váltasz, a választott időtartam megmarad, amikor lehetséges (egy végleges szankció nem válhat Időkorláttá).

Csak a **kitiltás** és a **softban** teszi lehetővé, hogy a Discord natívan, egyetlen lépésben törölje a feltört fiók üzeneteit **az egész szerveren**.

<PremiumCard only>

A többi szankciónál (kirúgás, időkorlát, jail) magának a RaidProtectnek kell törölnie az üzeneteket.

</PremiumCard>

:::info Amikor a szankció változik
- A szerepkör nélküli **Jail** **időkorláttá** válik. A választó ezt jelzi a szankció alatt.
- Ha a szervereden van [Mute szerepkör](./sanctions.mdx#mute), a [mute küszöbnél](./sanctions.mdx#mute-threshold) hosszabb időkorlát ezen a szerepkörön át megy.
- Ha a szerver elveszíti a Premiumot, a Premium szankció a következő kiváltáskor automatikusan visszaáll **Softbanra**.
:::

### Szankció előtti késleltetés {#grace}

<SettingsPath to={['Védelem', 'HoneyPot', 'Szankció előtti késleltetés']} />

A jóhiszemű tagok véletlenül is írhatnak a HoneyPotba. A **szankció előtti késleltetés** időt ad nekik, hogy jelezzék ezt, mielőtt szankciót kapnak. Válaszd az „**Azonnali szankció**” lehetőséget (alapértelmezett), vagy az „**Előbb kérdés, szankció … után**” lehetőséget 30 másodperc, 1, 2 vagy 5 perc.

Késleltetéssel:

- az üzenet **törlődik**, a tag pedig **meg van említve** a csapdacsatornában, a „**Tévedés volt**” gombbal;
- csak ez a tag kattinthat a gombra. Ha időben kattint, nem kap szankciót;
- ha a késleltetés lejártáig nem kattint, a szankció életbe lép.

:::info
A spambotok általában ugyanazt a szöveget posztolják mindenhová. Aki **ugyanazt az üzenetet** máshol is elküldi, **azonnal** szankciót kap, várakozás nélkül.
:::

### Figyelmen kívül hagyott tagok {#ignore}

<SettingsPath to={['Védelem', 'HoneyPot', 'Figyelmen kívül hagyott tagok']} />

Válaszd ki, **kit nem szankcionál** a HoneyPotba írt üzenet esetén:

- „**Senki (a nem moderálható tagokat kivéve)**” *(alapértelmezett)*: mindenki szankciót kap, a csapat tagjai is. Csak azokat kíméli automatikusan, akiket a bot nem tud moderálni (a RaidProtectnél magasabb szerepkörű tagok).
- „**Csapat (Admin / Szerver kezelése / Csatornák kezelése)**”: az `Adminisztrátor`, `Szerver kezelése` vagy `Csatornák kezelése` jogosultsággal rendelkező tagok nem kapnak szankciót.
- „**Az Anti-spam által figyelmen kívül hagyott tagok**”: a RaidProtect újrahasznosítja az [Anti-spam](./anti-spam.mdx#ignore) figyelmen kívül hagyott szerepköreit és tagjait. Ha ez a lista üres, az `Adminisztrátor`, `Szerver kezelése` vagy `Üzenetek kezelése` jogosultsággal rendelkező tagok maradnak figyelmen kívül.

Minden esetben a RaidProtect **soha nem szankcionálja saját magát, sem más botokat**: a botok nem váltják ki a HoneyPotot.

## <BotIcon name="ScamLens" />HoneyPot és ScamLens: ki mit csinál? {#scamlens-combo}

A **[ScamLens](./scam-images.md)** a RaidProtect csalás elleni védelme. Alapból aktív a szervereden, beállítás nélkül: elemzi a képeket, törli az ismert csalásokat (kripto, hamis giveaway-ek, hamis kaszinóakciók), és nagyon megbízhatóan szankcionálja a feltört fiókot.

A képes csalások ellen tehát a ScamLens bőven elég. A HoneyPot kiegészíti, ha maximális biztonságot szeretnél, és **a többi spamtípust** is blokkolnád. Ha mindkettő aktív:

- **A ScamLens megy előre.** Ha a HoneyPotba posztolt kép már ismert, a ScamLens törli az üzenetet és szankcionálja a feltört fiókot; a HoneyPot szankciója nem érvényesül még egyszer. Ha a ScamLens szankció nélkül törli az üzenetet, a HoneyPot azonnal szankcionál, [késleltetés](#grace) nélkül.
- **A HoneyPot átveszi** mindent, ami marad: új, még nem ismert képeket, linkspamet, tömeges megemlítéseket, szöveges raideket, botokat.
- **Minden új, HoneyPot által elkapott kép gazdagítja a ScamLenst**, amely ezután az összes védett szerveren blokkolhatja.
- **A ScamLens követi a HoneyPotodat**: amíg nem adsz neki saját beállítást, a HoneyPot [szankcióját és időtartamát](./scam-images.md#config) alkalmazza.

## Gyakori kérdések {#faq}

### Hogyan blokkolhatom a spambotokat Discordon?

Kapcsold be a HoneyPotot a `/settings` Védelem lapján: egy robot, amely minden csatornába posztol, a csapdacsatornába is ír, és automatikusan szankciót kap. Az [antispam](./anti-spam.mdx) a többi csatornában túl sok üzenetet küldő tagokat kezeli, a [ScamLens](./scam-images.md) pedig a csalós képeket.

### Hogyan hozhatok létre HoneyPot csatornát Discordon?

Nem neked kell létrehoznod a csatornát. Futtasd a `/honeypot` parancsot, majd kattints a „**Bekapcsolás**” gombra: a RaidProtect létrehozza a csapdacsatornát a szerver tetején, beállítja a jogosultságait, és kiposztolja a figyelmeztető üzenetet.

### Ingyenes a HoneyPot?

Igen. A csapdacsatorna ingyenes, Softban vagy Kitiltás szankcióval. A Kirúgás, az Időkorlát és a Jail [Premium](/premium) szervereknek van fenntartva.

### Hasznos a HoneyPot, ha már van ScamLensem?

A képes átverések ellen a ScamLens bőven elég: alapból aktív, és magától felismeri, törli és szankcionálja őket. A HoneyPot főleg a többi spamtípus blokkolására hasznos, például a linkspamre, a szöveges raidekre és a botokra.

### Milyen szankciót alkalmaz a HoneyPot?

Alapból Softbant. Választhatsz másik szankciót is: a kitiltás és a softban ingyenes, a kirúgás, az időkorlát és a jail viszont Premium szerverek számára fenntartott. A HoneyPot kitiltása alapból 1 napig tart, ezt az időtartamot módosíthatod.

### Egy tag véletlenül írt a HoneyPotba, mit tegyek?

Kapcsold be a szankció előtti késleltetést: az üzenet törlődik, a tag meg van említve, és 30 másodperctől 5 percig van ideje arra, hogy a „**Tévedés volt**” gombra kattintson. Ha időben kattint, nem kap szankciót. Aki viszont ugyanazt az üzenetet máshol is posztolta, azonnal szankciót kap.

### A stábtagok szankciót kapnak, ha a HoneyPotba írnak?

A „**Figyelmen kívül hagyott tagok**” beállítástól függ. Alapból mindenki szankciót kap, a stáb is. A RaidProtect sosem szankcionálja saját magát, és a botok sosem váltják ki a csapdát.

### Mi történik egy, a HoneyPotba esett fiók üzeneteivel?

A szankción felül a tag az utolsó 10 percben küldött üzenetei törlődnek az egész szerveren, hogy megállítsák a spamet, ha az már elterjedt más csatornákban.
