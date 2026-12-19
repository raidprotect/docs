---
title: Hibaelhárítás
description: "Gondod van a RaidProtecttel? Itt megtalálod a leggyakoribb hibák megoldását, hogy a botod újra rendben működjön."
---

Gondod van a RaidProtecttel? A megoldás valószínűleg itt van.

Néha előfordul, hogy nem minden működik a vártnak megfelelően. Itt van a **leggyakoribb probléma**, amivel találkozhatsz, és a megoldásuk. 🤗 

Ha ez az oldal nem ad választ a problémádra, [**fordulj bátran a támogatásunkhoz**](https://raidprotect.bot/discord), szívesen segítünk!

## A bot hibát jelez, amikor parancsot futtatok {#commands}

Ha a parancs nem fut le sikeresen, **a RaidProtect a várt eredmény helyett hibát jeleníthet meg**. A legtöbb esetben az üzenet útmutatást ad, de előfordulhat, hogy csak általánosabb üzenetet kapsz. Így oldhatod meg a problémát a legtöbb esetben. 🧐 

- **Tedd, amit írnak.** Egyes hibák világosan elmagyarázzák a problémát. Ha a bot kér tőled valamit, tedd meg.

- **Ellenőrizd a parancs paramétereit.** Lehet, hogy a parancsot egyszerűen rosszul írtad be, nézd meg a súgóban, hogyan kell használni. Ne feledd, hogy a szögletes zárójeleket ([]) nem kell beírni.

- **Ellenőrizd a bot jogosultságait.** Rendelkeznie kell az **Adminisztrátor** jogosultsággal, és a szerepkörök sorrendjében az adminisztrátorok szintjén kell lennie.

- **Próbáld újra a parancsot.** Néha a probléma magától megoldódik, anélkül hogy tudnánk, miért.

Ha ezeket a tippeket követve is hibát kapsz, [fordulj a támogatásunkhoz](https://raidprotect.bot/discord), hogy segíthessünk. 🤝 

## A bot naplócsatornája nem jött létre magától {#logs}

Hogy értesítsen a műveleteiről, a RaidProtectnek szüksége van egy naplócsatornára. Ez a csatorna automatikusan létrejön, amikor a bot először csatlakozik, de néha egyáltalán nem jön létre csatorna. Így háríthatod el a problémát. ⚙️ 

- **Győződj meg róla, hogy a bot Adminisztrátor.** A bot megfelelő működéséhez szükséges, hogy megkapja az Adminisztrátor jogosultságot. Ha ez nincs meg, nyisd meg a szerepkörök beállításait, és add meg ezt a jogosultságot a RaidProtect szerepkörnek. Utána már csak kézzel kell inicializálnod a botot, hogy minden működjön (lásd közvetlenül lent)!

- **Ellenőrizd, hogy a bot megfelelően inicializálva van-e.** Ez normál esetben automatikusan megtörténik, de az inicializálást kikényszerítheted a [`/setup` paranccsal](../setup.md#install). A naplócsatornának automatikusan létre kell jönnie.

- **Állíts be kézzel egy csatornát.** Ha semmi sem működik, semmi gond, magad is kiválaszthatod a naplócsatornát! Futtasd a [`/settings` parancsot](../setup.md#settings), nyisd meg az „**Eszközök**” lapot, majd kattints a „**Beállítás**” gombra a „**RaidProtect-naplók**” mellett. Választhatsz egy általános csatornát, és ha szeretnéd, egy külön moderációs és egy külön captcha-csatornát: ha üresen hagyod, ez a kettő az általános csatornára esik vissza.

## Egy felhasználó spamelt, de a bot nem szankcionálta {#anti-spam}

Az [Anti-spam](../features/anti-spam.mdx) a RaidProtect egyik fő funkciója, és bosszantó, ha nem működik. De nyugodj meg, legtöbbször nem történt semmi komoly. 😇 

- **Ha az Anti-spam felszólít a spam abbahagyására, de nem szankcionál**, az valószínűleg jogosultsághiány miatt van. Ne feledd, a botnak rendelkeznie kell az Adminisztrátor jogosultsággal, és a szerepkörök sorrendjében az adminisztrátorok szintjén kell lennie. A `/settings` [„**Hierarchia**”](../setup.md#hierarchy) képernyője felsorolja a nála magasabban lévő szerepköröket.

- **Ellenőrizd az Anti-spam beállításait.** Elég ostobaság, de van, aki elfelejti, hogy figyelmen kívül hagyott egy csatornát. Az a csatorna is mindig figyelmen kívül marad, amelynek a nevében szerepel a „spam” szó.

- **Indíts szimulációt.** Az Anti-spam „**Üzenetek**” képernyőjén a „**Szimuláció**” gomb megmondja egy adott tagra, csatornára és spamtípusra, hogy az Anti-spam működésbe lépne-e, és ha nem, miért nem (kikapcsolt modul, figyelmen kívül hagyott csatorna vagy szerepkör, a botnál magasabban lévő tag…). A [`/feedback` parancs](../features/utilities.mdx#feedback) is felkínálja ezt a diagnosztikát, amikor Anti-spam hibát jelentesz.

- **Ellenőrizd a spamelő jogosultságait.** A csapat tagjai (Adminisztrátor, Szerver kezelése, Üzenetek kezelése) figyelmen kívül maradnak, amíg te magad nem hagytál figyelmen kívül egyetlen szerepkört vagy tagot sem. Ha a saját szervereden teszteled az Anti-spamet, előfordulhat tehát, hogy nem észlel téged.

- **Elég hosszú a spam?** Az Anti-spam üzenetmennyiségre reagál, nem egyetlen üzenetre. Ne siess, és ellenőrizd, hogy az érintett [kiváltó](../features/anti-spam.mdx#triggers) szankciója nincs kikapcsolva.

Ha ennek ellenére egy spamet még mindig nem észlel, [keress minket a támogatói szerverünkön](https://raidprotect.bot/discord), és csatolj egy **képernyőképet a problémáról**.

## A felhasználók a captcha megoldása nélkül hozzáférnek a szerverhez {#captcha}

Ez a probléma viszonylag gyakori, de **a szervered beállításától** függ. Nézzük, hogyan háríthatod el. 🏥 

- **Van automatikus szerepköröd?** Ha beállítottál egy (nem RaidProtect) botot, hogy szerepkört adjon az új érkezőknek a szervereden, az zavarhatja a captchát. Cseréld le a [RaidProtect automatikus szerepköreire](../features/onboarding.md#autorole), amelyeket a captcha sikeres megoldása után kap meg a tag.

- **Bekapcsoltad a captchát?** Ez egy opcionális funkció: kapcsold be a [`/settings`](../setup.md#settings) „**Érkezések**” lapján. További információért olvasd el a [captchának szentelt oldalt](../features/captcha.md#config).

- **Mi az indítása?** „**Automatikus**” beállításnál a captcha csak raid alatt vagy magas [DISCON](../features/discon.md) szintnél érvényes: a többi időben az érkezők közvetlenül belépnek. Válaszd a „**Mindig**” lehetőséget, hogy minden érkező megoldja a captchát.

- **Kerüli-e meg egy szerepkör vagy csatorna?** A captcha képernyője jelzi azokat a csatornákat, amelyeket az ellenőrző szerepkör még lát, és azokat a szerepköröket, amelyek a captcha megoldása nélkül adnak hozzáférést a szerverhez, egy javító gombbal.

## A /snipe parancs nem talál üzenetet {#snipe}

A [`/snipe` parancs](../features/moderation.mdx#snipe) azokat az üzeneteket olvassa, amelyeket a RaidProtect a memóriájában tart 30 percig (Prémiummal 24 óráig, lásd [Prémium](/hu/premium)). Aktív Anti-spam vagy jelentések nélkül ez a gyorsítótárazás alapból ki van kapcsolva: kapcsold be az „**Üzenetek gyorsítótárazása**” beállítást a [`/settings`](../setup.md#settings) „**Eszközök**” lapján. Csak a bekapcsolása után törölt üzenetek kereshetők vissza.

## A felhasználók még mindig írhatnak, amikor lezárok egy csatornát {#lock}

A lezáró parancs varázslatosnak tűnik, de neki is vannak gyengéi. Ahogy [ebben a dokumentációban is jeleztük](../features/channel-lock.md#lock), a parancs **csak az @everyone szerepkörre hat**. Ez azt jelenti, hogy ha a lezárni kívánt csatornán egy szerepkör kifejezetten megkapta a beszélési jogosultságot, az ennek ellenére beszélhet. Mivel egy kép többet mond ezer szónál, így néz ez ki a gyakorlatban. 🔍 

![A csatornazár beállításának képernyőképe](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
