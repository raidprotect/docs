---
title: "A RaidProtect nem működik: mit tegyek?"
sidebar_label: Hibaelhárítás
description: "Parancshiba, nem reagáló antispam, megkerült captcha: megoldások a RaidProtect leggyakoribb problémáira a Discordon."
keywords: ["nem válaszol", "nem működik", "leállt", "bug", "offline", "probléma", "hiányzó jogosultság"]
---

A RaidProtect hibát jelez, nem szankcionál egy spammelőt, vagy captcha nélkül enged be tagokat? Ez az oldal a Discord szervereken leggyakrabban előforduló problémákat gyűjti össze, és megmutatja, hogyan oldhatod meg őket.

Először ellenőrizd ezt a két dolgot, a lenti esetek többségében számítanak:
- a RaidProtect rendelkezik az **Adminisztrátor** jogosultsággal;
- a szerepköre az adminisztrátorokéval azonos szinten van. A `/settings` parancs [„**Hierarchia**”](../setup.md#hierarchy) képernyője felsorolja a nála magasabban lévő szerepköröket.

Ha a problémád nincs ezen az oldalon, vagy a megoldás nem elég, [fordulj a támogatásunkhoz](https://raidprotect.bot/discord).

## A bot hibát jelez, amikor parancsot futtatok {#commands}

A hibaüzenet gyakran megmondja, mi a baj, de lehet általánosabb is. Próbáld ebben a sorrendben:

1. **Kövesd az utasítást.** Ha a bot kér tőled valamit, tedd meg.
2. **Ellenőrizd a parancs paramétereit.** A [parancslistában](../commands.mdx) megnézheted, hogyan kell beírni. A szögletes zárójeleket (`[]`) nem kell begépelni.
3. **Ellenőrizd a bot jogosultságait**: az **Adminisztrátor** jogosultságot, és hogy a szerepköre az adminisztrátorokéval azonos szinten legyen.
4. **Futtasd újra a parancsot.** A probléma lehet átmeneti.

A hiba továbbra is fennáll? [Fordulj a támogatásunkhoz](https://raidprotect.bot/discord).

## A bot naplócsatornája nem jött létre magától {#logs}

A RaidProtect egy naplócsatornában tájékoztat a tevékenységéről. Akkor hozza létre, amikor először csatlakozik a szerveredhez. Ha a csatorna nem létezik:

1. **Add meg a botnak az Adminisztrátor jogosultságot.** Nyisd meg a szervered szerepkör-beállításait, és add meg a RaidProtect szerepkörnek.
2. **Futtasd újra a telepítést** a [`/setup` paranccsal](../setup.md#install): a naplócsatorna vele együtt jön létre.
3. **Válassz magad egy csatornát**, ha semmi sem segít: <SettingsPath to={['Eszközök', 'RaidProtect-naplók']} />, „**Beállítás**” gomb.

Ezen a képernyőn egy általános csatornát választhatsz, és ha szeretnél, egyet a moderációnak, egyet pedig a captchának. Ha üresen hagyod őket, ez a kettő az általános csatornát használja.

## Egy felhasználó spamelt, de a bot nem szankcionálta {#anti-spam}

Kezdd egy szimulációval. Az [antispam](../features/anti-spam.mdx) „**Üzenetek**” képernyőjén kattints a „**Szimuláció**” gombra. Egy adott taghoz, csatornához és spamtípushoz a RaidProtect megmondja, hogy az antispam beavatkozna-e, és ha nem, miért nem (kikapcsolt modul, figyelmen kívül hagyott csatorna vagy szerepkör, a botnál magasabban lévő tag...). A [`/feedback` parancs](../features/utilities.mdx#feedback) is felkínálja ezt a diagnosztikát, amikor antispam hibát jelentesz.

Lehetséges okok:

- **A bot leállításra szólít fel, de nem szankcionál.** Valószínűleg egy jogosultság hiányzik: Adminisztrátornak kell lennie, az adminisztrátorokéval azonos szintű szerepkörrel. A `/settings` parancs [„**Hierarchia**”](../setup.md#hierarchy) képernyője felsorolja a nála magasabban lévő szerepköröket.
- **A csatorna figyelmen kívül van hagyva.** Ellenőrizd az antispam beállításaiban a figyelmen kívül hagyott csatornákat. Az a csatorna is kimarad, amelynek a nevében szerepel a „spam” szó, amíg a „**A „spam” csatornák figyelmen kívül hagyása**” kapcsoló [be van kapcsolva](../features/anti-spam.mdx#ignore).
- **A spammelő a stábhoz tartozik.** Azok a tagok, akik rendelkeznek az Adminisztrátor, Szerver kezelése vagy Üzenetek kezelése jogosultsággal, figyelmen kívül maradnak, amíg te magad nem hagytál ki egyetlen szerepkört vagy tagot sem. Ha a saját szervereden próbálod ki az antispamot, ezért előfordulhat, hogy téged nem észlel.
- **A spam túl rövid.** Az antispam az üzenetek mennyiségére reagál, nem egyetlen üzenetre.
- **A szankció ki van kapcsolva.** Ellenőrizd az érintett [kiváltó](../features/anti-spam.mdx#triggers) szankcióját.

Ha egy spamet továbbra sem észlel, [írj nekünk a támogatói szerverünkön](https://raidprotect.bot/discord) egy **képernyőképpel a problémáról**.

## A felhasználók a captcha megoldása nélkül hozzáférnek a szerverhez {#captcha}

Az ok leggyakrabban **a szervered beállításaiban** keresendő:

- **Be van kapcsolva a captcha?** Ez egy opcionális funkció. Kapcsold be itt: <SettingsPath to={['Érkezések', 'Captcha']} />, a [captcha oldalát](../features/captcha.md#config) követve.
- **Mi a kiváltója?** „**Automatikus**” módban a captcha csak raid vagy magas [DISCON](../features/discon.md) szint alatt él: egyébként az érkezők közvetlenül belépnek. Válaszd a „**Mindig**” lehetőséget, hogy minden érkező captchát oldjon meg.
- **Ad-e egy másik bot szerepkört érkezéskor?** Ez a szerepkör megnyithatja a csatornáidat a captcha előtt. Cseréld le a [RaidProtect automatikus szerepköreire](../features/onboarding.md#autorole), amelyeket a captcha sikeres megoldása után kapnak meg.
- **Megkerüli egy szerepkör vagy csatorna?** A captcha képernyő jelzi azokat a csatornákat, amelyeket az ellenőrző szerepkör még lát, és azokat a szerepköröket, amelyek a captcha nélkül adnak hozzáférést a szerverhez, javítás gombbal.

Az ellenőrző csatorna nem jelenik meg az új tagoknak? Kövesd a [Discord üdvözlés és captcha](./onboarding.md) útmutatót.

## A /snipe parancs nem talál üzenetet {#snipe}

A [`/snipe` parancs](../features/moderation.mdx#snipe) azokat az üzeneteket olvassa, amelyeket a RaidProtect 30 percig (24 óráig [Premium](/premium) esetén) a memóriában tart. Antispam vagy bejelentések nélkül alapból semmi sem tárolódik.

Kapcsold be az „**Üzenetek gyorsítótárazása**” funkciót itt: <SettingsPath to={['Eszközök', 'Üzenetek gyorsítótárazása']} />. Csak a bekapcsolás után törölt üzenetek kereshetők vissza.

## A felhasználók még mindig írhatnak, amikor lezárok egy csatornát {#lock}

A [`/lock` parancs](../features/channel-lock.md#lock) **kizárólag az `@everyone` szerepkörre hat**. Ha egy másik szerepkör kifejezetten írhat az adott csatornában, a tagjai továbbra is beszélhetnek.

A csatorna jogosultságaiban állítsd az „**Üzenetek küldése**” jogosultságot a ferde vonalra (/) ennél a szerepkörnél, a zöld pipa helyett:

![A csatornazár beállításának képernyőképe](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
