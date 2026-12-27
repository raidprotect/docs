---
title: "Discord szervercímke szerepkör: jutalmazd a címke viselőit"
heading: "Címkeszerepkör: jutalmazd a címkédet viselőket"
sidebar_label: Szervercímke szerepkör
description: "Adj automatikusan szerepkört azoknak a tagoknak, akik a Discord-szervered címkéjét viselik, és további szerepköröket azoknak, akik sokáig megtartják."
keywords: ["szervercímke", "szerver jelvény", "tag viselése", "jutalom"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Az a tag, aki a Discord-profilján megjeleníti [a szervered címkéjét](https://support.discord.com/hc/en-us/articles/31444248479639), a közösségedet képviseli. A RaidProtect **Szervercímke szerepköre** cserébe automatikusan szerepkört ad neki. Így megköszönheted a leghűségesebb tagjaidnak, és [másokat is erre ösztönözhetsz](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Mire jó:** szerepkört ad azoknak a tagoknak, akik a szerver címkéjét viselik, és elveszi azoktól, akik leveszik.
- <BotIcon name="Settings" />**Hol állítható:** `/tagrole`, vagy <SettingsPath to={['Eszközök', 'Szervercímke szerepkör']} />

</InBrief>

## <BotIcon name="TagWhite" />Hogyan működik a Szervercímke szerepkör? {#working}

Amikor egy tag felteszi a szerver címkéjét a Discord-profiljára, a RaidProtect megadja neki az általad kiválasztott szerepkört. Ha leveszi a címkét, a szerepkört is elveszíti.

A változást a tag profiljának következő frissítésekor látjuk: becenév, avatar, borító, szerepkörök, címke… Az a tag, aki már a beállításod előtt viselte a címkét, ezért a profilja következő módosításakor kapja meg a szerepkört.

A Szervercímke szerepkörnek nincs hatása, ha a szervered még nem rendelkezik a Discord címke funkciójával, vagy az nincs bekapcsolva.

## <BotIcon name="Settings" />A Szervercímke szerepkör beállítása {#config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Eszközök**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Szervercímke szerepkör**” mellett.
4. Válassz ki egy meglévő szerepkört a választóval, vagy kattints a „**Hozz létre egyet nekem**” gombra: egy `Tag` szerepkört hozunk létre, jogosultságok nélkül.

A Szervercímke szerepkör kikapcsolásához kattints a „**Visszaállítás**” gombra. Minden beállításmódosítás bekerül a szervernaplóidba.

<Settings start="tagrole" />

### A /tagrole parancs {#command}

<Command name="/tagrole" />

Közvetlenül a Szervercímke szerepkör beállítóképernyőjét nyitja meg, a `/settings` megkerülésével.

### Elutasított szerepkörök {#refused-roles}

A Szervercímke szerepkört automatikusan megkapja bármelyik tag, ezért elutasítjuk azokat a szerepköröket, amelyek gondot okozhatnak.

- **A RaidProtect által már használt szerepkör**: jail szerepkör, némítási szerepkör, a captcha ellenőrzési szerepköre vagy automatikus szerepkör.
- **Kezelt szerepkör**, amelyet egy alkalmazás vagy a szerverboost kezel: a Discord tiltja a kézi kiosztását. Hozz létre helyette egy hagyományos szerepkört.
- **A RaidProtect szerepköre fölött lévő szerepkör**: húzd a RaidProtect szerepkörét fölé a **Szerverbeállítások > Szerepkörök** menüben.
- **A legmagasabb szerepköröd fölött lévő szerepkör** (a szerver tulajdonosát kivéve).
- **[Érzékeny jogosultságokkal](/learn/discord-permissions) rendelkező szerepkör**: Adminisztrátor, Kitiltás, Kirúgás, Szerver kezelése, a csatornák, üzenetek, szerepkörök, webhookok, kifejezések, események vagy témák kezelése. A hiba alatti „**Jogosultságok elvétele**” gomb helyetted elveszi ezeket.

### Figyelmeztető keretek {#warnings}

A beállítási képernyő figyelmeztet, ha a Szervercímke szerepkör nem tud működni:

- **Hiányzó jogosultság**: a RaidProtectnek szüksége van a „**Szerepkörök kezelése**” jogosultságra. A `/settings` Eszközök lapján a „**Szervercímke szerepkör**” mellett is megjelenik egy ⚠️ figyelmeztetés.
- **A szervercímke nincs bekapcsolva**: a szervered nem kapcsolta be a [Szervercímke](https://support.discord.com/hc/en-us/articles/31444248479639) funkciót, ezért a Szervercímke szerepkörnek egyelőre nincs hatása.

A javítás után kattints a „**Frissítés**” gombra az újbóli ellenőrzéshez.

### Mikor van felfüggesztve a Szervercímke szerepkör {#suspended}

Ha a RaidProtect már nem tudja kiosztani a címke szerepkörét („**Szerepkörök kezelése**” jogosultság elvéve, a szerepkör az övé fölé került, vagy moderációs jogosultságot kapott), a Szervercímke szerepkör felfüggesztésre kerül. A beállítás megmarad, a képernyő és a naplóid megmondják az okot, és a hiba javítása után magától újraindul. Ha a szerepkört törölték, válassz egy másikat.

## <BotIcon name="TrendingUp" />Szintek {#tiers}

A szintek azokat a tagokat jutalmazzák, akik megtartják a szerver címkéjét: egy általad választott viselési idő után további szerepköröket kapnak.

A beállításhoz használd a `/tagrole` parancsot (vagy nyisd meg a Szervercímke szerepkört a `/settings` alatt), majd nyisd meg a „**Szintek**” sort.

- **A címke szerepköre**: az első szint, amit a tag azonnal megkap, amint megjeleníti a címkét.
- **További szintek**: adj hozzá egy szerepkört a választóval, majd a „**Viselési idők módosítása**” gombbal add meg a viselési idejét. A `0` azonnal megadja a szerepkört, amint a tag megjeleníti a címkét. Egyébként írj be egy időtartamot `m` (perc), `h` (óra), `d` (nap), `w` (hét), `mo` (hónap) vagy `y` (év) egységgel, legfeljebb 1 évig (példák: `1h`, `7d`, `1mo`). Egy szint törléséhez vedd ki a szerepkört a választóból.
- **Szintek halmozása vagy cseréje**: a tag megtartja az összes elért szintet, vagy csak a legmagasabbat. A címke szerepköre mindkét esetben megmarad.
- **Türelmi idő**: ha a tag az idő lejárta előtt visszateszi a címkét, megtartja a szerepköreit és a régiségét. Ellenkező esetben elveszíti az összes szint-szerepkört, és előlről kezd. Lehetséges értékek: nincs, 30 másodperc, 1, 5, 15 vagy 30 perc, 1 óra.
- **Szintek bejelentése** <PremiumTag />: egy üzenet az általad választott csatornában, amely megemlíti a tagot, amikor szintet lép. Az üzenetet változókkal szabhatod testre, például `{user.mention}`, `{role.mention}` vagy `{duration}`.

| | Ingyenes | <PremiumTag /> |
|---|---|---|
| Szintek a címke szerepköre mellett | 1 | 4 |
| Türelmi idő | Legfeljebb 1 perc | Legfeljebb 1 óra |
| Szintek bejelentése | Nem | Igen |

Az ingyenes határt meghaladó szintek megmaradnak, ha a szerver elveszíti a Premiumot, de a visszatéréséig nem érvényesülnek: a képernyő jelzi az érintett szintet.

A törölt szint szerepköre megmarad azokon a tagokon, akik már megkapták: ha kell, vedd el a Discordon.

Az a tag, akinek már megvan a címke szerepköre, amikor bekapcsolod a szinteket, **30 nap kölcsönzött régiséget** kap: úgy számít, mintha 30 napja viselné a címkét.

A képernyő azt is jelzi, ha egy szint szerepköre nem adható ki: a Discordon **törölt** szerepkör (töröld a szintet), **alkalmazás által kezelt** vagy a szerverboost által kezelt szerepkör, a **RaidProtect szerepköre fölött lévő** szerepkör, vagy hiányzó „**Szerepkörök kezelése**” jogosultság.

### A tag régisége {#seniority}

A régiség attól a pillanattól számít, amikor a RaidProtect a tagot a címkével látja. Aki elhagyja a szervert, elveszíti.

A „**Egy tag régisége**” gombbal kézzel állíthatod ezt a régiséget: válaszd ki a tagot és azt, mióta viseli a címkét (a `0` mostantól újraindítja). Megkapja a régiség által elért szinteket, a többit elveszíti. A tagnak viselnie kell a szerver címkéjét.

## Gyakori kérdések {#faq}

### Hogyan adjak szerepkört azoknak a tagoknak, akik a Discord-szerverem címkéjét viselik?

Add ki a `/tagrole` parancsot, majd válassz egy meglévő szerepkört, vagy kattints a „**Hozz létre egyet nekem**” gombra. A RaidProtect ezután megadja ezt a szerepkört minden tagnak, aki megjeleníti a szerver címkéjét, és elveszi azoktól, akik leveszik.

### Mi történik, ha egy tag leveszi a címkét?

Elveszíti a szerepkört. Türelmi idővel megtartja a szerepköreit és a régiségét, ha az idő lejárta előtt visszateszi a címkét. Ellenkező esetben előlről kezd.

### Ingyenes a Szervercímke szerepkör?

Igen, a címke szerepkörén kívül 1 szinttel és legfeljebb 1 perc türelmi idővel. A [Premium](/premium) 4 szintre és 1 órára emel, és hozzáadja a szintek bejelentését egy csatornában.

### Miért nincs még szerepköre annak a tagnak, akinél ott van a címke?

A címkét a tag profiljának következő frissítésekor észleljük. Amíg nem módosít semmit (becenév, avatar, szerepkörök, címke…), a szerepkör nem kerül kiosztásra. A támogatás szükség esetén teljes szinkronizálást indíthat.

### Miért utasítják el a szerepkörömet?

A Szervercímke szerepkör nem lehet olyan szerepkör, amelyet a RaidProtect már használ, sem alkalmazás által kezelt szerepkör, sem a RaidProtect vagy a te szerepköröd fölött lévő szerepkör, sem érzékeny jogosultságokkal rendelkező szerepkör. A hiba alatt a „**Jogosultságok elvétele**” gomb helyetted elveszi ezeket a szerepkörről: ehhez szükséged van a **Szerepkörök kezelése** jogosultságra és egy ennél magasabb szerepkörre, és olyan jogosultságot sem vehetsz el, amellyel te magad sem rendelkezel. A RaidProtectnek is módosítania kell tudnia ezt a szerepkört.

### Hogyan működnek a Szervercímke szerepkör szintjei?

A címke szerepköre az első szint. Minden további szerepkört a címke általad választott viselési ideje után kap meg a tag, legfeljebb 1 évig. Ha egy tag leveszi a címkét, majd a türelmi idő vége előtt visszateszi, megtartja a szerepköreit és a régiségét, különben előlről kezdi. Az ingyenes szervereken a címke szerepkörén kívül 1 szint és legfeljebb 1 perc türelmi idő van, a Premium szervereken 4 szint és 1 óra. Lásd a [Szinteket](#tiers).

### Ki állíthatja be a Szervercímke szerepkört?

Az adminisztrátorok a `/settings` parancsból, a „Szerepkörök kezelése” jogosultsággal rendelkező tagok pedig a `/tagrole` paranccsal.
