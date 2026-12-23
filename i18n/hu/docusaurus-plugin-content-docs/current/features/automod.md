---
title: Automod
description: "A RaidProtect Automodja beállítja a Discord AutoModját (említésspam, spam, megjelölt szavak, saját szavaid, regexek, kész szabályok, tagnevek), elemzi a hivatkozásokat, és automatikusan eltávolítja az átverős képeket, a tiltott kiterjesztésű fájlokat és a más Discord-szerverekre mutató hivatkozásokat: meghívókat, továbbított üzeneteket, csatorna- vagy eseményhivatkozásokat és szervercímkéket."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

A RaidProtect **Automodja** azokat a szűrőket fogja össze, amelyek a nemkívánatos tartalmat azonnal, a közzététele után automatikusan eltávolítják. Minden szűrőnek saját szankciója van az üzenet szerzőjére.

A szűrők ebben a sorrendben jelennek meg: Képek, Fájlok, Hivatkozások, Üzenetek, Más szerverek, Tagprofilok, majd a Discord szűrői.

Megnyitásához:

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Automod**” mellett.

<Settings start="automod" />

:::tip
Amíg egy szűrő ki van kapcsolva, a képernyője alja emlékeztet rá: „**A szűrő ki van kapcsolva**: a fenti szabályok nem érvényesek”, egy „**Bekapcsolás**” gombbal.
:::

## 🖼️ Átverős képek {#images}

A **Képek** szűrő törli az ismert átverős képeket (kriptoátverések, hamis nyereményjátékok, hamis kaszinóreklámok), és szankcionálja a szerzőjüket. **Alapértelmezetten aktív**, nem kell beállítani.

A részletek, a szankció és a képkatalógus az [Átverős képek](./scam-images.md) oldalon találhatók.

## 📎 Fájlkiterjesztések {#files}

A **Fájlkiterjesztések** szűrő törli azokat a fájlokat, amelyeknek a kiterjesztése tiltott. Letilthatsz bizonyos kiterjesztéseket (tiltólista), vagy csak bizonyosakat engedélyezhetsz (engedélyezőlista), az egész szerveren vagy csatornánként. A csapatodat (**Szerver kezelése** vagy **Üzenetek kezelése** jogosultság) sosem érinti.

A továbbított üzenetek fájljai is számítanak, a szál pedig a csatornája szabályait követi.

### Beállítás {#files-config}

1. Az Automodban kattints a „**Beállítás**” gombra a „**Fájlok**” mellett (a Fájlkiterjesztések szűrő).
2. Kapcsold be a szűrőt a jobb felső kapcsolóval.
3. A „**Az egész szerver**” alatt válassz módot: „**Kikapcsolva**”, „**Tiltólista**” vagy „**Engedélyezőlista**”.
4. Jelölj be **csoportokat** (Futtatható fájlok, Képek, Videók, Hang, Archívumok, Dokumentumok), és/vagy adj meg további, vesszővel elválasztott kiterjesztéseket, például `exe, msi`. A pont elhagyható. Egy szabály legfeljebb 50 szabad kiterjesztést fogad el, a csoportokon felül.

<Settings start="files" />

:::warning
A kiterjesztés nélküli engedélyezőlista egyetlen fájlt sem fogad el: minden elküldött fájl törlődik.
:::

### Csatornánkénti és kategóriánkénti szabályok {#files-channels}

A „**Csatorna hozzáadása, módosítása vagy eltávolítása**” választóban válaszd a „**Csatorna hozzáadása**” lehetőséget, hogy szabályt adj egy csatornának, szálnak vagy kategóriának, vagy egy már beállított csatornát, hogy módosítsd a szabályát. Szabály eltávolításához válaszd a „**Törlés**” módot. A kategóriaszabály a kategória összes csatornájára érvényes.

A szabályok összeadódnak, kivéve azt a kiterjesztést, amelyet több szabály is megnevez: ekkor a **legpontosabb** szabály dönt (csatorna, majd kategória, majd szerver). Például egy csatornában engedélyezett `.exe` átmegy a szerver tiltólistája ellenére. Az a kiterjesztés, amelyet egyetlen szabály sem nevez meg, minden szabályon átmegy.

| | Ingyenes | <span className="badge-premium">Prémium</span> |
|---|---|---|
| **Csatornánkénti szabályok** | 1 (az első beállított csatorna) | 20 csatorna vagy kategória |
| **Kategóriaszabály** | Nem | Igen |

Prémium nélkül a többletszabályok megmaradnak, de inaktívak.

### Sérült fájlok {#files-disguised}

Az a fájl, amelyet átneveztek, hogy képnek vagy videónak adja ki magát (egy `.png`-re átnevezett `.exe`), felismerésre kerül: a Discord nem tudja valódi képként beolvasni. Az engedélyezőlista mindig elutasítja. A „**A sérült fájlok mindig elutasítva**” beállítás minden csatornában is törli, engedélyezőlista nélkül is.

### Szankció {#files-sanction}

Minden elutasított fájl törlődik az üzenetével együtt. A „**A törölt üzenetek szankciója**” mezőben válassz mellé szankciót a szerzőjének, vagy a „**Csak az üzenet törlése**” lehetőséget. A szankció tagonként és percenként legfeljebb egyszer lép életbe.

Minden törölt üzenet bekerül a [moderációs naplóidba](./moderation.mdx#logs), a kiváltó fájllal, csatornával és kiterjesztéssel. A szankciók a [szankciótörténetben](./sanctions.mdx) jelennek meg az „Elutasított kiterjesztésű fájl” indokkal.

### Kivételek {#files-ignored}

A képernyő alján kattints a „**Szerkesztés**” gombra a „**Kivételek**” mellett, hogy kiválaszd azokat a szerepköröket és tagokat, akiknek a fájljai mindig átmennek, választónként legfeljebb 25-öt. Egy csatornának inkább adj [saját szabályt](#files-channels).

## 🌐 Hivatkozások {#links}

A **Hivatkozások** képernyőn együtt van minden, ami az üzenetekben közzétett hivatkozásokkal kapcsolatos: a blokkolásuk, az elemzésük, a meghívók szűrése és az engedélyezett domainek egyetlen, közös listája.

Két módszer közül választhatsz:

- **[Hivatkozások blokkolása](#links-block)**: minden hivatkozás elutasítva, kivéve azokat, amelyeket engedélyezel.
- **[Hivatkozások elemzése](#links-scan)**: a hivatkozások átmennek, a RaidProtect csak a problémásakat törli.

Mindkettőt bekapcsolhatod: ekkor az elemzés azt ellenőrzi, amit a blokkolás átenged (mentesített szerepkörök és csatornák, engedélyezett domainek).

A megnyitásához kattints az Automodban a „**Beállítás**” gombra a „**Hivatkozások**” mellett.

<Settings start="links" />

### Hivatkozások blokkolása {#links-block}

A Discord még küldés előtt elutasít minden hivatkozást tartalmazó üzenetet, kivéve, ha a hivatkozás az [engedélyezett domainjeidre](#links-domains) mutat. Ez az Üzenetek „**Hivatkozások**” nevű [kész szabálya](#rules-catalog): ugyanazok a beállításai (kivételek, üzenet a szerzőnek, szankció), és akkor megy el a Discordnak, amikor a „**Mentés**” gombra kattintasz.

A Discord választójából küldött GIF hivatkozásnak számít. Add hozzá a `tenor.com` domaint az engedélyezett domainekhez, hogy a GIF-ek átmenjenek.

### Hivatkozások elemzése {#links-scan}

A RaidProtect minden közzétett hivatkozást követ a céljáig, akkor is, ha rövidített vagy `https://` nélkül írták, és összeveti a rosszindulatú oldalak listáival. A szerkesztett üzeneteket is ellenőrzi. Az elemzés alapértelmezetten ki van kapcsolva:

1. A Hivatkozások képernyőn kattints a „**Beállítás**” gombra a „**Hivatkozások elemzése**” mellett.
2. Kapcsold be a jobb felső kapcsolóval.
3. A „**Törölt hivatkozások**” résznél jelöld be, mit töröljön a RaidProtect.
4. A „**Művelet**” résznél válaszd ki, mi történjen ezután.

<Settings start="linkScan" />

| Hivatkozástípus | Mit tartalmaz | Kezdetben |
| --- | --- | --- |
| **Veszélyes hivatkozások** | Adathalászat, átverés, vírus vagy IP-logger, amely rögzíti a tagok IP-címét. | Törlődnek |
| **Gyanús hivatkozások** | Ismert oldalt utánoznak, vagy szokatlan módon irányítanak át. Bizonyíték nincs: az oldal tisztességes is lehet. | Riasztást küld |
| **Felnőtteknek szóló oldalak** | Pornográfia és erotikus tartalmak. | Átmennek |
| **Sokkoló oldalak (gore)** | Valódi erőszak, sérülések. | Átmennek |
| **Szerencsejáték** <span className="badge-premium">Prémium</span> | Online kaszinók és fogadás. | Átmennek |
| **Társkereső oldalak** <span className="badge-premium">Prémium</span> | Tinder, Badoo, Meetic és más társkereső oldalak. | Átmennek |
| **Kalózkodás** <span className="badge-premium">Prémium</span> | Illegálisan megosztott filmek, sorozatok, játékok és szoftverek. | Átmennek |
| **Rövidített hivatkozások és átirányítások** <span className="badge-premium">Prémium</span> | bit.ly és hasonlók, vagy más oldalra vezető hivatkozás. | Átmennek |

Ha a veszélyes vagy a gyanús hivatkozásoknál kiveszed a jelölést, a csapatod továbbra is riasztást kap róluk. A felnőtteknek szóló és a sokkoló oldalak a 18+ csatornákban engedélyezettek maradnak. A rövidített hivatkozást a RaidProtect mindig követi: ha veszélyes oldalra vezet, veszélyes hivatkozásként kezeli, Prémium nélkül is.

### Művelet {#links-action}

A művelet minden bejelölt hivatkozásra érvényes:

- „**Csak az üzenet törlése**”: az üzenet eltűnik, szankció nélkül.
- „**Törlés és riasztás küldése**”: az üzenet eltűnik, a csapatod pedig a [riasztásból](#links-alerts) választ szankciót.
- **Szankció**: az üzenet eltűnik, a szerzője pedig automatikusan szankciót kap, az általad választott időtartammal. Egy tag percenként legfeljebb egy szankciót kap.

A törölt üzenet szerzőjét a csatornában egy rövid üzenet értesíti, amely 8 másodperc után törlődik. Ezt a „**Riasztások**” résznél kapcsolhatod ki.

### Riasztások {#links-alerts}

Minden riasztás egy [jelentés](./reports.md): megmutatja a hivatkozást, a címet, ahová vezet, és az indokot. A csapatod átveszi, szankciót választ, törli az üzenetet az „**Üzenet törlése**” gombbal, vagy a jövőben átengedi az oldalt a „**Domain engedélyezése**” gombbal.

Az üzenet törléséhez az **Üzenetek kezelése**, egy domain engedélyezéséhez a **Szerver kezelése** jogosultság szükséges.

A riasztások a [jelentéscsatornádba](./reports.md#config-channel) érkeznek, vagy ha nincs ilyen, a moderációs naplóidba. Kattints a „**Szerkesztés**” gombra a „**Riasztások**” mellett, ha másik csatornát vagy megemlítendő szerepkört választanál, vagy ha senkit sem szeretnél megemlíteni. Megemlítés legfeljebb 5 percenként történik.

### Engedélyezett domainek {#links-domains}

Egyetlen lista érvényes a blokkolásra és az elemzésre is, az aldomainekkel együtt. A domaineket `pelda.hu` formában írd be, soronként egyet vagy vesszővel elválasztva. Minden módosítás azonnal életbe lép.

Az engedélyezett domaint az elemzés soha nem törli. Ha szerepel egy rosszindulatú oldalakat tartalmazó listán, riasztást kapsz. Ha másik oldalra irányít át, a RaidProtect a céloldalt ellenőrzi.

**Korlátok:** 25 domain, [Prémiummal](/hu/premium) 100.

### Meghívók {#links-invites}

A Discord-meghívókat a [Más szerverek](#servers) résznél állíthatod be, a Hivatkozások képernyő pedig emlékeztet arra, mi történik velük. Amikor a „**Hivatkozások blokkolása**” aktív:

- ha a Más szerverek listával szűri őket, a blokkolás átengedi őket, és a listáid döntenek;
- egyébként ugyanúgy blokkolva vannak, mint a többi hivatkozás.

A Hivatkozások szabály „**A meghívókat is blokkolja**” beállítása mindet elutasítja, még azokat is, amelyeket a listáid elfogadnak.

### Hivatkozás tesztelése {#links-test}

Az elemzés képernyőjének alján kattints a „**Hivatkozás tesztelése**” gombra, és illeszd be a címet: a RaidProtect követi, és megmondja, mit tenne vele, anélkül hogy bármit törölne.

### Kivételek {#links-ignored}

Az elemzés alapértelmezetten sem a csapatodat (**Szerver kezelése** vagy **Üzenetek kezelése** jogosultság), sem a botokat nem ellenőrzi. A „**Kivételek**” résznél felveheted őket az ellenőrzésbe, a szerver tulajdonosa kivételével, és kiválaszthatod azokat a csatornákat, szerepköröket és tagokat, amelyek hivatkozásai mindig átmennek. Egy bot soha nem kap szankciót, csak az üzenete törlődik.

### Speciális beállítások <span className="badge-premium">Prémium</span> {#links-advanced}

A [Prémiummal](/hu/premium) minden hivatkozástípusnak saját művelete van: jelzés, törlés, törlés és riasztás, vagy törlés és szankció. A 18+ csatornákban engedélyezett témákat is te választod ki.

## ✉️ Üzenetek {#rules}

Az **Üzenetek** szabályai szavakat, regexeket vagy a RaidProtect [kész szabályait](#rules-catalog) blokkolják az üzenetekben. [A Discord szűrőihez](#discord) hasonlóan a Discord AutoModján keresztül futnak: az üzenet még elküldés előtt blokkolódik.

A Discord szerverenként csak 6 szószabályt fogad el. A RaidProtect ezekbe helyezi el az összes szabályodat, legfeljebb **25 szabályt**: a „**Hely a Discordnál**” megmutatja, hányat használsz a 6-ból, beleértve más adminisztrátorok vagy más botok szabályait is. A [Prémiummal](/hu/premium) a RaidProtect [maga alkalmazza](#rules-raidprotect) azokat a szabályokat, amelyek nem férnek el ott.

Megnyitásukhoz kattints a „**Beállítás**” gombra az „**Üzenetek**” mellett az Automodban.

<Settings start="contentRules" />

### Szabály hozzáadása {#rules-add}

Válaszd ki a szabály típusát a „**Szabály hozzáadása…**” menüben:

| Típus | Mit blokkol a szabály |
| --- | --- |
| **Szólista** | Azokat az üzeneteket, amelyek tartalmazzák valamelyik szót. Soronként egy szó vagy kifejezés, egyenként legfeljebb 60 karakter, és legfeljebb 1000 szó. A Discord helyettesítő karakterei használhatók: a `szó*` azt blokkolja, ami „szó”-val kezdődik, a `*szó*` mindent, ami tartalmazza. |
| **Regex** | Azokat az üzeneteket, amelyekben valamelyik regex egyezést talál. Soronként egy regex, legfeljebb 10, egyenként legfeljebb 260 karakter, a Discord dialektusában (Rust): előre- vagy visszatekintő feltételek és visszahivatkozások nélkül. Az olyan regexet, amelyet a Discord elutasítana, mentés előtt jelezzük, a hibás résszel együtt. Gyakorlottaknak való: egy rosszul megírt regex hétköznapi üzeneteket blokkol. Először próbáld ki a [regex101](https://regex101.com/?flavor=rust) oldalon. |
| **Említések** | Az üzenetben írt tag- és szerepkör-említéseket: a kiválasztottak kivételével mindet, vagy csak a kiválasztottakat (legfeljebb 25 tag és 25 szerepkör). A válasz pingje mindig átmegy, és az `@everyone` és `@here` nem tartozik ide. |
| **Kész szabály** | Lásd: [Kész szabályok](#rules-catalog). |

Egy szószabály regexeket is kaphat, és fordítva: a képernyőjén van egy „**Blokkolt szavak**” és egy „**Regex**” sor, és a szabály blokkolja az üzenetet, amint a kettő közül bármelyik talál valamit. Egy blokkolandó üzenetre mutató **példa** ajánlott: lásd: [Ellenőrzések](#rules-checks).

Egy szerveren legfeljebb 25 üzenetszabály lehet. Ha ezen felül szeretnél újat hozzáadni, törölj egy másikat.

### Kész szabályok {#rules-catalog}

Ezeket a szabályokat a RaidProtect írja és tartja karban helyetted:

| Szabály | Mit blokkol |
| --- | --- |
| **Natív emojik** | A Unicode-emojikat (😀, 🎉…), a zászlókkal együtt. A szerverek egyéni emojijai átmennek, ahogy azok is, amelyeket az „**Engedélyezett emojik**” közé felveszel. |
| **Engedélyezett ábécék** | A kiválasztottaktól eltérő ábécével írt üzeneteket (latin, cirill, görög, héber, arab, koreai, japán, kínai, thai, indiai). A számok, az írásjelek és az emojik mindig átmennek. |
| **Zalgo** | Az egymásra halmozott ékezetekkel túlterhelt szöveget, amely átlóg a szomszédos üzenetekre. |
| **Láthatatlan karakterek** | A láthatatlan szóközöket, amelyekkel a szűrőket kerülik meg vagy üres üzeneteket küldenek. |
| **Hivatkozások** | Azokat az üzeneteket, amelyek hivatkozást tartalmaznak, a rejtett hivatkozásokat és a `https://` nélkül írt, a csalások által leggyakrabban használt domainkiterjesztésekre (`.top`, `.cfd`, `.sbs`, `.xin`…) mutató hivatkozásokat is beleértve. A [Hivatkozások](#links-block) képernyőről is bekapcsolható, és az [engedélyezett domainjeidet](#links-domains) követi. |
| **Meghívók** | Az összes Discord-meghívót, a szervered egyéni címe kivételével. A [Más szerverek](#servers-working) „**Mind elutasítva**” módja is bekapcsolja. |
| **Formázás** | A kiválasztott formázást: nagy címsorok, kis szöveg, idézetek, listák, kódblokkok, spoilerek, rejtett hivatkozások. |

Ha egy szabálynak új verziója van, a „**Verzió**” sora jelzi. Prémium nélkül kattints a „**Frissítés**” gombra. A [Prémiummal](/hu/premium) magától frissül a legújabb verzióra.

### Egy szabály beállításai {#rules-settings}

Kattints egy szabályra a „**Szabály szerkesztése…**” menüben a beállításhoz:

| Beállítás | Hatás |
| --- | --- |
| „**Engedélyezett szavak és kivételek**” | Az engedélyezett szavak soha nem indítják el a szabályt, még ha blokkolt szót tartalmaznak is: legfeljebb 100, egyenként legfeljebb 60 karakter, a `*` helyettesítő karakter használható. A Zalgo, a Láthatatlan karakterek és a Formázás szabálynál nincsenek ilyenek. A kivételek azok a szerepkörök és csatornák vagy kategóriák (mindkettőből legfeljebb 25), amelyek üzenetei átmennek. Egy kategória az összes csatornáját lefedi. A Discord szabályonként 20 szerepkört fogad el: e fölött a szabályt a [RaidProtectnek kell alkalmaznia](#rules-raidprotect). Egyetlen tag nem lehet kivétel. |
| „**Név, üzenet és indok**” | A szabály neve, a blokkolt üzenet szerzőjének a Discord üzenete helyett megjelenített üzenet, és a szankciókhoz csatolt indok. A szabály saját üzenete elvesz egyet a Discord 6 szabályából, amelyen csak az azonos üzenetű szabályokkal osztozik. |
| „**Szankció**” | A RaidProtect-szankció, amely akkor kerül kiszabásra, amikor a szabály blokkol egy üzenetet. Egy új szabály 10 perces időkorláttal indul. A „**Nincs, csak az üzenet blokkolása**” nem szankcionál. Ha több szabály is blokkolja ugyanazt az üzenetet, a legsúlyosabb szankció érvényes. |
| „**Példák**” | Üzenetek, amelyeket a szabálynak blokkolnia kell, és más, hasonló üzenetek, amelyeket át kell engednie. Mindkét listában legfeljebb 10. Ha egy átengedendő üzenet blokkolódik, a képernyő megnevezi az ezt okozó szót vagy regexet. |

A szabály leírása alatt egy sor megmutatja, hol fut: „**Discord, „Üzenetek” szabály**”, Prémiummal „**RaidProtect**”, vagy „**Nincs alkalmazva**” az okkal együtt (a Discord 6 szabálya betelt, túl sok kivétel, egy minta, amelyet a Discord nem tud olvasni).

Ha a Discord 6 szabálya betelt, a helyek a legrégebbi szabályoké lesznek. Prémium nélkül a lista jelzi ezt: kapcsolj ki egy szabályt, amely várhat, és a helye mentéskor a következőre száll. Ha egy átvett szabály nem talál helyet, a képernyő figyelmeztet, hogy az eredetit a Discordról helyettesítés nélkül töröljük: csinálj neki helyet, vagy távolítsd el, hogy az eredeti megmaradjon.

### A RaidProtect által alkalmazott szabályok <span className="badge-premium">Prémium</span> {#rules-raidprotect}

A [Prémiummal](/hu/premium) a Discordnál el nem férő szabályt a RaidProtect alkalmazza, ugyanazokkal a szavakkal, ugyanazokkal a kivételekkel és ugyanazzal a szankcióval. Ez történik, ha:

- a Discord 6 szószabálya betelt;
- a szabály 20-nál több szerepkört vesz ki;
- a Discord nem tudja olvasni a mintáját;
- egy [profilszabálynak](#profile-raidprotect) saját kivételei vannak, vagy a szerver profilszabálya egy adminisztrátoré vagy egy másik boté.

A Discord még elküldés előtt blokkolja az üzenetet. A RaidProtect viszont közvetlenül utána törli, és a módosított üzeneteket is ellenőrzi. Az **Adminisztrátor** vagy a **Szerver kezelése** jogosultsággal rendelkező tagokra a szabályok soha nem vonatkoznak, ahogy a Discordnál sem.

A lista tetején a „**Futtatási keret**” megmutatja, mekkora részt használnak már ezek a szabályok. Az a szabály, amely miatt a keret túllépné a határt, elutasításra kerül: egyszerűsítsd, vagy kapcsolj ki egy másikat. Ha egy szabály ellenőrzése túl megterhelővé válik, a RaidProtect leállítja, és ezt a szabály képernyője jelzi: módosítsd a mintáját az újraindításhoz.

Ha a szerver elveszíti a Prémiumot, ezek a szabályok megmaradnak, de már nem lesznek alkalmazva.

### Ellenőrzések mentés előtt {#rules-checks}

Mentés előtt a RaidProtect minden szabályt tesztel:

- a példáit minden módosításkor újra lefuttatja: a szabálynak blokkolnia kell a blokkolandó üzeneteket, és át kell engednie a többit;
- kipróbálja hétköznapi üzeneteken és beceneveken, több nyelven. Ha ezek jelentős részét blokkolná, a RaidProtect példákkal figyelmeztet, és egy határ felett megtagadja a mentését;
- az a szabály, amely minden üzenetet blokkolna, vagy amely már kétszer létezik, elutasításra kerül.

A javítandó szabály megakadályozza a mentést: a képernyő megmondja, melyik és miért.

### Mentés {#rules-save}

A módosításaid függőben maradnak, amíg nem kattintasz a „**Mentés**” gombra: ekkor egyszerre mennek el a Discordnak. A „**Módosítások elvetése**” visszatér az utolsó mentett verzióhoz. Az Automod képernyője emlékeztet a nem mentett módosításokra, és arra is, ki végezte őket.

:::warning
A RaidProtectnek szüksége van a **Szerver kezelése** jogosultságra az AutoMod-szabályai létrehozásához, és a **Tagok időkorlátozása** jogosultságra az időkorlátok kiszabásához.
:::

### Más adminisztrátorok szabályai {#rules-adopt}

A RaidProtect nem módosítja az adminisztrátorok vagy más botok által létrehozott szószabályokat. Ezek a „**Más adminisztrátorok szabályai**” alatt jelennek meg.

Válassz ki egyet a „**Szabály átvétele…**” menüben, hogy a RaidProtectből kezeld: egyetlen szabály lesz belőle, a szavaival, regexeivel, kivételeivel és üzenetével, az eredetit pedig törli, miután a RaidProtect szabályai létrejöttek.

## 🔗 Más szerverek {#servers}

A **Más szerverek** szűrő azt ellenőrzi, ami más Discord-szerverekre mutat: a **meghívókat**, a **továbbított üzeneteket**, a **csatornahivatkozásokat** és az **eseményhivatkozásokat**, valamint a tagjaid által megjelenített **szervercímkéket**. Megállítja a vadreklámozást, valamint a versengő vagy rosszindulatú szervereket, a partnereidet pedig nem érinti.

### Hogyan működik? {#servers-working}

Három viselkedés állítható külön-külön, mindegyik az alábbi módok egyikére:

- „**Kikapcsolva**”: semmi sem kerül szűrésre.
- „**Tiltólista**”: a listán lévő szerverek elutasítva, a többi átmegy.
- „**Engedélyezőlista**”: csak a listán lévő szerverek mennek át, az összes többi elutasítva.
- „**Mind elutasítva**”, csak a meghívóknál: a Discord minden meghívót még küldés előtt elutasít, a listáid figyelembevétele nélkül. Ez a „**Meghívók**” nevű [kész szabály](#rules-catalog).

| Viselkedés | Mi történik elutasítás esetén |
|---|---|
| **Meghívó** | A meghívót tartalmazó üzenet törlődik. A `ptb.` és `canary.` linkek is számítanak, az embedbe, komponensbe vagy továbbított üzenetbe rejtett meghívókat pedig beolvassa, akárcsak az utólag szerkesztett üzeneteket. |
| **Továbbított üzenet vagy csatornahivatkozás** | Az arról a szerverről továbbított üzenet, vagy a csatornáira vagy eseményeire mutató hivatkozást tartalmazó üzenet törlődik. |
| **Megjelenített szervercímke** | A tag **karanténba** kerül a [Jail szerepkörrel](./sanctions.mdx#jail). A karantén megszűnik, amint eltávolítja a címkét. |

A saját szervered mindig átmegy, bármelyik meghívójával, a csapatodat pedig (**Szerver kezelése** vagy **Üzenetek kezelése** jogosultság) sosem érinti. A RaidProtect szervereinek meghívói és címkéi szintén mindig átmennek.

### Beállítás {#servers-config}

1. Az Automodban kattints a „**Beállítás**” gombra a „**Más szerverek**” mellett.
2. Kapcsold be a szűrőt a jobb felső kapcsolóval, majd válassz módot minden viselkedéshez.

<Settings start="serverRefs" />

#### Barát- és csoportmeghívók <span className="badge-premium">Prémium</span> {#servers-private}

A barát- vagy privát csoportmeghívó nem vezet semmilyen szerverre. A [listák](#servers-lists) képernyőjének alján a „**Barát- és csoportmeghívók**” választó külön szabályozza a sorsukat, amint a „**Meghívó**” mód nem „**Kikapcsolva**” állású:

- „**A lista követése**” *(alapértelmezett)*: tiltólistánál átmennek, engedélyezőlistánál törlődnek.
- „**Mindig engedélyezett**”: elfogadva, bármelyik lista esetén.
- „**Mindig törölve**”: törölve, bármelyik lista esetén.

Prémium nélkül mindig a listát követik.

:::tip
Ha úgy hagysz el egy módosított szűrőt, hogy nem kapcsoltad be, a RaidProtect felajánlja a bekapcsolást, mielőtt továbblépnél („**Maradjon kikapcsolva**” van előre kijelölve).
:::

### Szankció {#servers-sanction}

Minden elutasított üzenet törlődik. A „**A törölt üzenetek szankciója**” mezőben válassz mellé szankciót a szerzőjének, vagy a „**Csak az üzenet törlése**” lehetőséget. Időkorlát, némítás, Jail vagy kitiltás esetén válaszd ki az időtartamát is.

A szankció tagonként és percenként legfeljebb egyszer lép életbe: aki több meghívót másol be egymás után, azt csak egyszer szankcionálja.

Ha a [Discord AutoModja](./anti-spam.mdx#automod) már blokkolta az üzenetet, nincs mit törölni: a saját szankciónkat csak akkor alkalmazzuk, ha súlyosabb a Discordénál.

### Kivételek {#servers-ignored}

A „**Kivételek**” képernyő azt gyűjti össze, amit a szűrő mindig átenged, választónként legfeljebb 25 elemet:

- „**Figyelmen kívül hagyott csatornák és kategóriák**”: például a partnerségi csatornád. Ezekből a csatornákból, azok szálaiból és az ezekbe a kategóriákba tartozó csatornákból egyetlen üzenet sem törlődik, és nem is szankcionálódik. Hírcsatornák és fórumok is választhatók.
- „**Figyelmen kívül hagyott szerepkörök**”: az ilyen szerepkört viselő tag egyik üzenete sem törlődik, és nem is szankcionálódik.
- „**Figyelmen kívül hagyott tagok**”: ezeknek a tagoknak egyik üzenete sem törlődik, és nem is szankcionálódik. Hasznos egy csapattagnak, aki a partnereid meghívóit közzéteszi, de nincs meg az Üzenetek kezelése jogosultsága.

A megjelenített **szervercímke** ellenőrzése a figyelmen kívül hagyott csatornákban is aktív marad: a tagot célozza, nem azt a csatornát, ahová ír.

### Szerverlisták {#servers-lists}

A listáknak saját képernyőjük van: a szűrő képernyőjén kattints a „**Beállítás**” gombra a „**Listák**” mellett. Fentről lefelé ez tartalmazza a tiltólistát és annak két kapcsolóját, az engedélyezőlistát és annak két kapcsolóját, végül a [barát- és csoportmeghívókat](#servers-private).

Minden listának saját választója van, „**Tiltólista**” és „**Engedélyezőlista**”, a benne lévő szerverek számával. Egy második választó a lista 25 szerver utáni folytatását mutatja.

1. A lista választójában válaszd a „**Szerverek hozzáadása**” lehetőséget.
2. Illessz be egy vagy több még érvényes meghívót (pl. `discord.gg/példa`), vesszővel, szóközzel vagy új sorral elválasztva: mindegyik szerver nevét és azonosítóját kiolvassa belőle. Önmagában álló azonosítót nem fogad el. Az érvénytelen vagy lejárt meghívót jelzi, a többit nem akadályozza.

A már szereplő szerver egyszerűen listát vált. Szerverek eltávolításához jelöld ki őket a listájuk választójában.

**Korlátok:** listánként 25 szerver, [Prémiummal](/hu/premium) listánként 50. Prémium nélkül a második választó szürke, és a további 25 helyet hirdeti; az ingyenesre visszatérő szerver megtartja a bejegyzéseit.

#### A listák kapcsolói {#servers-switches}

Négy kapcsoló egészíti ki a listákat anélkül, hogy helyet foglalnának bennük. Mindegyik úgy olvasható, mint a listájának egy bejegyzése: a „**Felvétel**” hozzáadja, az „**Eltávolítás**” kiveszi. A tiltólista alatt:

- „**18+ szerverek**”: elutasítja a Discord által 18+ jelöléssel ellátott szerverre mutató meghívókat.
- „**1 000 tagnál kisebb szerverek**”: elutasítja a kis szerverekre mutató meghívókat.

Az engedélyezőlista alatt:

- „**Hitelesített szerverek**”: elfogadja a Discord által hitelesített szerverre (márkák, kiadók, alkotók) mutató meghívókat és a Discord hivatalos szervereit, például a Discord Town Hallt és a Discord Developerst.
- „**10 000 tagnál nagyobb szerverek**”: elfogadja a nagy szerverekre mutató meghívókat.

A tiltólista kapcsolói csak akkor számítanak, ha a „**Meghívó**” tiltólistán van, az engedélyezőlistáéi pedig csak akkor, ha engedélyezőlistán (a hitelesített szerverek az engedélyezőlistára állított többi viselkedésre is érvényesek). A hatástalan kapcsoló jelzi ezt a neve alatt. A továbbított üzenetek, csatornahivatkozások és címkék csak a szerver azonosítóját hordozzák: a tagszám-küszöbök és a 18+ rájuk nem vonatkoznak. A te szervered és a RaidProtecté mindig átmegy.

A [Prémiummal](/hu/premium) a két tagszám-küszöb testre szabható: a „**Beállítás**” gomb a „**Felvétel**” helyére lép, és olyan ablakot nyit, ahol bejelölöd a kapcsolót, és megadod a tagok számát (legfeljebb 1 000 000). Üresen hagyva a küszöb az alapértékét veszi fel: 1 000 a kis, 10 000 a nagy szervereknél.

:::tip
Ha csak a partnereid meghívóit akarod engedélyezni, állítsd a „**Meghívó**” módot „**Engedélyezőlista**” állásra, és vedd fel a partnereidet az engedélyezőlistára. Az üres engedélyezőlista minden más szerverre mutató meghívót elutasít.
:::

### Naplók {#servers-logs}

Minden szankció és minden karantén bekerül a [moderációs naplóidba](./moderation.mdx#logs), az érintett szerverrel és csatornával. A szankció nélkül törölt üzenet („**Csak az üzenet törlése**”) szintén bekerül. A szankciók a [szankciótörténetben](./sanctions.mdx) jelennek meg, a „Szerverre mutató meghívó elutasítva”, „Baráti vagy csoportos meghívó elutasítva” (Prémium), „Továbbított üzenet, szerver csatornájára vagy eseményére mutató hivatkozás elutasítva” vagy „Szervercímke elutasítva” indokkal.

## 👤 Tagprofilok {#profile}

A **Tagprofilok** szabályai a problémás neveket szúrják ki: szimbólumok a taglista elejére kerüléshez, stilizált betűk, más ábécék, illetve tetszőleges szavak és regexek. A tagot **a Discord karanténba teszi**: amíg a neve megfelel a szabálynak, nem írhat, nem reagálhat és nem csatlakozhat hangcsatornához. A karantén megszűnik, amint megváltoztatja a nevét.

A Discord szerverenként csak **egy profilszabályt** fogad el, legfeljebb 10 regexszel és 1000 szóval. A RaidProtect ebbe helyezi el az összes profilszabályodat, legfeljebb **10 szabályt**: a „**Profilszabály a Discordnál**” megmutatja a használt helyet. A [Prémiummal](/hu/premium) a RaidProtect [maga alkalmazza](#profile-raidprotect) azokat, amelyek nem férnek el benne.

Megnyitásukhoz kattints a „**Beállítás**” gombra a „**Tagprofilok**” mellett az Automodban.

<Settings start="profileRules" />

### Szabály hozzáadása {#profile-add}

Válaszd ki a szabály típusát a „**Szabály hozzáadása…**” menüben:

| Típus | Mit szúr ki a szabály |
| --- | --- |
| **Szólista** | Azokat a neveket, amelyek tartalmazzák valamelyik szót. Ugyanazok a korlátok és ugyanazok a helyettesítő karakterek, mint az [üzeneteknél](#rules-add). |
| **Regex** | Azokat a neveket, amelyekben valamelyik regex egyezést talál. Legfeljebb 10, a Discord dialektusában. |
| **Hoisting** | Azokat a neveket, amelyek szimbólummal (`!`, `.`, `(`…) kezdődnek, hogy a taglista elejére kerüljenek. |
| **Speciális karakterek a névben** | A stilizált betűs neveket (𝓐, Ⓐ, Ａ, ᴀ), amelyek kicsúsznak a keresésből és a szűrők alól. |
| **Engedélyezett ábécék a névben** | Azokat a neveket, amelyek a kiválasztottaktól eltérő ábécével íródtak (latin, cirill, görög, héber, arab, koreai, japán, kínai, thai, indiai). A számok, az írásjelek és az emojik mindig átmennek. |

Az utolsó három kész szabály, amelyet a RaidProtect ugyanúgy karbantart, mint az [üzenetekét](#rules-catalog).

### Mentesített szerepkörök és átnevezési szerepkör {#profile-common}

Két beállítás az összes profilszabályodra érvényes. A „**Tagprofilok**” képernyő tetején választhatod ki őket:

| Beállítás | Hatás |
| --- | --- |
| „**Kivett szerepkörök**” | Tagjaikat a nevük miatt soha nem teszik karanténba. Legfeljebb 20 szerepkör. |
| „**Átnevezési szerepkör**” | A karanténba tett tagok kapják meg, és a nevük kijavításakor azonnal visszavonódik. A **Becenév megváltoztatása** jogosultsággal maguk javíthatják ki a nevüket. A „**Hozz létre egyet nekem**” olyan szerepkört hoz létre, amelynek csak ez a jogosultsága van. |

:::warning
Az átnevezési szerepkör kiadásához a RaidProtectnek szüksége van a **Szerepkörök kezelése** jogosultságra, és a szerepkörének az átnevezési szerepkör fölött kell lennie. A moderálási jogosultságokkal rendelkező vagy egy integráció által kezelt szerepkört soha nem adja ki. A képernyő figyelmeztet, ha probléma van.
:::

### Egy szabály beállításai {#profile-settings}

Kattints egy szabályra a „**Szabály szerkesztése…**” menüben a nevének, az indokának, az engedélyezett szavainak és szó- vagy regexszabály esetén a példáinak beállításához. Egy szó- vagy regexszabály a karanténon felül „**Extra szankciót**” is kiszabhat, az indokkal mint megjegyzéssel. A „**Nincs, csak a karantén**” nem szankcionál. A kész szabályok karanténba tesznek, szankció nélkül.

A profilszabályok ugyanazokon az [ellenőrzéseken](#rules-checks) és ugyanazon a [mentésen](#rules-save) mennek át, mint az üzenetszabályok.

### Automatikus átnevezés <span className="badge-premium">Prémium</span> {#profile-rename}

A [Prémiummal](/hu/premium) a RaidProtect maga is kijavíthatja a karanténba tett tag becenevét, és ezzel a karantén megszűnik. Az „**Automatikus átnevezés**” kapcsoló a három kész szabály mindegyikének képernyőjén megtalálható:

| Szabály | Mit tesz a RaidProtect |
| --- | --- |
| **Hoisting** | Eltávolítja a becenév elején álló szimbólumokat. |
| **Speciális karakterek a névben** | A stilizált betűket hagyományos betűkre cseréli. |
| **Engedélyezett ábécék a névben** | Eltávolítja más ábécék betűit, vagy átveszi a tag egy másik nevét (a megjelenített nevét vagy a felhasználónevét). |

Egy tag csak akkor kap új nevet, ha a szabály karanténba tette. Ha nem található megfelelő név, helyette az [átnevezési szerepkört](#profile-common) kapja meg.

:::warning
Egy tag átnevezéséhez a RaidProtectnek szüksége van a **Becenevek kezelése** jogosultságra. Enélkül az átnevezés szünetel, és ezt a képernyő jelzi.
:::

### A RaidProtect által alkalmazott profilszabályok <span className="badge-premium">Prémium</span> {#profile-raidprotect}

A [Prémiummal](/hu/premium) egy profilszabálynak saját mentesített szerepkörei is lehetnek az összes szabályra érvényeseken felül: kattints a „**Szerkesztés**” gombra az „**Engedélyezett szavak és kivételek**” mellett, a szabály képernyőjén. A Discord erre nem képes, ezért ezt a szabályt a RaidProtect maga alkalmazza, akárcsak azokat, amelyek nem férnek el a Discord profilszabályában.

A tagok nevét érkezéskor és minden változtatáskor ellenőrzi. Az elutasított név miatt a tag a [Jail szerepkörrel](./sanctions.mdx#jail) karanténba kerül, amely megszűnik, amint a neve már nem problémás. Beállított Jail szerepkör nélkül ezek a szabályok senkit sem tesznek karanténba: a képernyő jelzi ezt.

### Egy adminisztrátor profilszabálya {#profile-adopt}

Ha egy adminisztrátor vagy egy másik bot már létrehozta a szerver profilszabályát, az foglalja el az egyetlen helyet: a te szabályaid nem férnek be, amíg létezik (a Prémiummal [a RaidProtect alkalmazza őket](#profile-raidprotect)). Válaszd ki a „**Szabály átvétele…**” menüben: a szavai és regexei a te szabályaiddá válnak, a mentesített szerepkörei az összes profilszabályodra érvényesek lesznek, az eredetit pedig mentéskor törli, közvetlenül a RaidProtect szabályának létrehozása előtt.

## 🛡️ A Discord szűrői {#discord}

A **Discord szűrői** a Discord AutoModjának három szűrője, a RaidProtectből beállítva. A Discord maga alkalmazza őket: az üzenet elküldése előtt blokkolja, így senki sem látja.

- **Említésspam**: blokkolja azt az üzenetet, amely egyszerre túl sok tagot és szerepkört említ.
- **Spam**: blokkolja azokat az üzeneteket, amelyeket a Discord spamként ismer fel. Hogy mi számít spamnek, azt a Discord egyedül dönti el.
- **Megjelölt szavak**: blokkolja a Discord által karbantartott listák szavait.

Megnyitásukhoz kattints a „**Beállítás**” gombra az Automodban az „**A Discord szűrői**” mellett, majd válassz egy szűrőt. Minden szűrőt egy kapcsolóval kapcsolhatsz be. Az eddig sosem beállított szűrő kikapcsolva indul.

:::warning
A RaidProtectnek szüksége van a **Szerver kezelése** jogosultságra a Discord AutoMod-szabályainak létrehozásához és módosításához.
:::

### Említésspam {#discord-mentions}

- „**Említések üzenetenként**”: válassz legfeljebb 5, 10, 15, 20, 30 vagy 50 említést üzenetenként (alapértelmezés: 20), vagy kattints az „**Egyéni**” gombra bármely 1 és 50 közötti számhoz. Minden tag és szerepkör egyszer számít.
- „**Említésraidek felismerése**”: a Discord a több üzenetben, sorozatban küldött említéseket is felismeri. Alapértelmezetten be van kapcsolva.

### Megjelölt szavak {#discord-words}

- „**A Discord listái**”: jelöld be a blokkolandó listákat: „**Durva szavak**”, „**Szexuális tartalom**” és „**Sértések és szidalmak**”. Az utolsó kettő alapértelmezetten be van jelölve.
- „**Engedélyezett szavak**”: soha nem blokkolt szavak, még ha szerepelnek is egy listán. Soronként egy szó vagy vesszővel elválasztva, szavanként legfeljebb 60 karakter, összesen legfeljebb 1000 szó. A Discord `*` joker karakterei használhatók.
- „**A RaidProtect által engedélyezett szavak**”: olyan szavak, amelyeket a Discord listái tévesen blokkolnak a szerver nyelvén. A francia nyelvhez egy lista engedélyezi a francia „retard” szót (jelentése „késés”) és minden alakját. Jelöld be az engedélyezett szavak ablakában. A RaidProtect naprakészen tartja ezeket a listákat: a [Prémiummal](/hu/premium) maguktól a legújabb verzióra váltanak, Prémium nélkül pedig akkor, amikor a „**Szabályok frissítése**” gombra kattintasz.
- „**Legtöbbet blokkolt szavak**” <span className="badge-premium">Prémium</span>: a Discord listáinak az a 20 szava, amely az elmúlt 30 napban a legtöbb üzenetet blokkolta. Válaszd ki őket az „**Engedélyezés**” menüben, hogy hozzáadd őket az engedélyezett szavaidhoz. A RaidProtect csak a szót őrzi meg, soha az üzenetet.

### Közös beállítások {#discord-common}

Minden szűrőnek saját beállításai vannak:

| Beállítás | Hatás |
|---|---|
| „**Kivételek**” | A szerepkörök (legfeljebb 20) és a csatornák vagy kategóriák (legfeljebb 25), amelyeket a szűrő átenged. Egy kategória az összes csatornáját lefedi. A Discord nem engedi, hogy egyetlen tagot kivegyél. |
| „**Üzenet a szerzőnek**” | Az üzenet, amelyet a Discord a blokkolt üzenet szerzőjének mutat. Hagyd üresen, ha nem akarsz üzenetet megjeleníteni. |
| „**Riasztás csatornája**” | A csatorna, ahová a Discord riasztást küld a blokkolt üzenettel. Csatorna nélkül nincs riasztás. |
| „**Szankció**” | A RaidProtect-szankció, amely akkor kerül kiszabásra, amikor a Discord blokkol egy üzenetet: figyelmeztetés, időkorlát (alapértelmezés: 10 perc), némítás, jail, kirúgás, softban vagy kitiltás. A „**Nincs, csak az üzenet blokkolása**” nem szankcionál. |

A módosítások mentéskor kerülnek a Discordhoz.

### A Discordban már létrehozott szabályok {#discord-existing}

A Discord szerverenként minden típusból csak egy szűrőt fogad el. Ha már beállítottál egyet a szerver beállításaiban, a RaidProtect átveszi a beállításaival és a nevével együtt: módosítja, soha nem cseréli le.

## Gyakori kérdések {#faq}

### Hogyan blokkolhatom a hivatkozásokat a Discord-szerveremen?

A `/settings` > Védelem > Automod > Hivatkozások képernyőn kapcsold be a „**Hivatkozások blokkolása**” beállítást, add hozzá az [engedélyezett domainjeidet](#links-domains), és mentsd el. Ha átengednéd a hivatkozásokat, és csak a veszélyeseket törölnéd, inkább a [hivatkozások elemzését](#links-scan) kapcsold be.

### A partnereim továbbra is megoszthatják a meghívójukat?

Igen. Vedd fel őket a Más szerverek szűrő engedélyezőlistájára, vagy hagyd őket a tiltólistán kívül. [Figyelmen kívül hagyhatod](#servers-ignored) azt a csatornát is, ahol a partnerségeidet közzéteszed.

### Mi történik, ha egy tag eltávolítja az elutasított címkét?

A karanténja automatikusan megszűnik.

### A moderátorokat is szűri?

Nem. A Más szerverek szűrő sosem érinti azokat a tagokat, akiknek megvan a Szerver kezelése vagy az Üzenetek kezelése jogosultságuk.
