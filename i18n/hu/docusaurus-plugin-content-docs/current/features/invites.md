---
title: "Discord meghívók: követés, korlát és takarítás"
heading: "Meghívók: követés, létrehozás és rendrakás"
sidebar_label: Meghívók
description: "Nézd meg, ki hív embereket a Discord szerveredre, készíts egyedi meghívókat, és maradj az 1000-es korlát alatt a /invites paranccsal."
keywords: ["ki hívta meg", "meghívólinkek", "meghívó készítője", "meghívószámláló"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Egy Discord szerveren legfeljebb **1000 meghívó** lehet: ha elérted ezt a számot, senki sem hozhat létre újat, sem a tagjaid, sem a partnereid. A RaidProtect `/invites` parancsa megmutatja, hol tart a szervered, ki hozza létre a meghívókat, és melyiket használják valóban. Olyan beállításokkal is készít meghívót, amelyeket a Discord a saját felületén nem kínál.

<InBrief>

- <BotIcon name="Invite" />**Mire jó:** a szerver meghívóinak követése, egyedi meghívók létrehozása, és a feleslegesek törlése.
- <BotIcon name="Settings" />**A parancs:** `/invites`

</InBrief>

<Command name="/invites" />

A választ csak te látod, és senkit sem említ meg. A RaidProtectnek is szüksége van a **Szerver kezelése** jogosultságra a meghívók olvasásához.

## <BotIcon name="Activity" />Meghívó-statisztikák {#stats}

A „**A szerver meghívói**” panel megmutatja a szerver meghívóinak számát az 1000-ből. Ha a szerver közeledik a korláthoz vagy elérte, egy figyelmeztetés jelzi ezt, és emlékeztet, hogy töröld a felesleges meghívókat a Szerverbeállítások > Meghívások részen.

<Settings start="invites" />

Alatta a „**Statisztikák**” szakasz részletezi:

| Statisztika | Mit mutat |
|---|---|
| „**Lejárat**” | A lejárat nélküli meghívók arányát mérőn, a lejárattal és a lejárat nélküli meghívók számát, és hogy hány jár le 24 órán belül. |
| „**Felhasználások**” | Az már felhasznált meghívók arányát mérőn, a felhasználások összesített számát és a soha nem használt meghívók számát. |
| „**Legtöbbet használtak**” | A 3 legtöbbet használt meghívó a felhasználásaik számával és a létrehozójukkal. Az egyedi URL akkor szerepel itt, ha legalább egyszer használták. |
| „**Legaktívabb létrehozók**” | A 3 tag, aki a legtöbb embert hozta. Minden sor mindkét számot megadja: félkövéren a rangsorolás alapja, zárójelben a másik. A cím melletti gomb vagy a „**Meghívott személyek szerint**” *(alapértelmezett, a meghívóik felhasználásainak összege)*, vagy a létrehozott „**Meghívók szerint**” rangsorol. |

### 15 napos grafikon {#chart}

Egy grafikon megmutatja az elmúlt 15 napban naponta létrehozott meghívókat, az összeggel, az időszakkal és a csúcsnappal. A Discord auditnaplójából olvassuk, így a közben törölt meghívók is beleszámítanak. Az **Auditnapló megtekintése** jogosultság nélkül a RaidProtect csak a még aktív meghívókat látja, és a grafikon ezt jelzi.

:::tip
Rengeteg lejárat nélküli, soha nem használt meghívó van? Ezek töltik meg a korlátot. Töröld őket a Szerverbeállítások > Meghívások részen, és inkább lejáró meghívókat hozz létre. Az [automatikus korlát](#auto-limit) <PremiumTag /> ezt helyetted elvégzi.
:::

## <BotIcon name="Invite" />Meghívó létrehozása {#create}

A panel címe melletti „**Meghívó létrehozása**” gomb megnyit egy szerkesztőt. Állítsd be a meghívót a menüivel, majd kattints a „**Létrehozás**” gombra. A gomb szürke, ha a szerver elérte az 1000 meghívót.

Szükséged van a **Meghívó létrehozása** jogosultságra a kiválasztott csatornában, és a RaidProtectnek is.

| Beállítás | Lehetőségek |
|---|---|
| „**Csatorna**” | A csatorna, ahová a meghívottak érkeznek: szöveges, hírcsatorna, hang-, színpad-, fórum- vagy médiacsatorna. |
| „**Lejárat**” | 30 perc, 1 óra, 6 óra, 12 óra, 1 nap, 7 nap *(alapértelmezett)* vagy Soha, illetve „**Egyéni**”: 1 perc és 7 nap közötti időtartam, például `2h30m` vagy `3d`. |
| „**Max. felhasználások száma**” | Nincs korlát *(alapértelmezett)*, 1, 5, 10, 25, 50 vagy 100 felhasználás, illetve „**Egyéni**”: egy szám 1 és 100 között. |
| „**Érkezéskor kapott szerepkörök**” | A szerepkörök, amelyeket az ezzel a meghívóval csatlakozó tag megkap. |
| „**Ideiglenes tagság**” | Bekapcsolva az ezzel a meghívóval érkező tagot kirúgjuk, amikor kilép a hangcsatornából, kivéve ha közben szerepkört kapott. |
| „**Felhasználók listája**” | Opcionális: csak ezek a felhasználók használhatják a meghívót. A „**Létrehozás**” gombra kattintva töltheted ki. |

**Felhasználók listája:** a létrehozáskor megnyíló ablakban illessz be vesszővel elválasztott [azonosítókat](../guides/id.mdx), vagy csatolj egy `.csv` vagy `.txt` fájlt soronként egy azonosítóval, akár a szerveren nem lévő felhasználókét is. Hagyd üresen, hogy bárki használhassa. A Discord a háttérben alkalmazza a listát: eltarthat egy pillanatig, mire életbe lép.

A meghívó létrehozása után a RaidProtect összefoglalja a beállításait: csatorna, lejárat, felhasználások, szerepkörök és felhasználói lista.

:::warning Elutasított szerepkörök
A meghívó sosem ad [érzékeny jogosultsággal](/learn/discord-permissions) (adminisztrátori, kezelési, moderációs…) rendelkező szerepkört, még akkor sem, ha a tulajdonos hozza létre: a [biztonsági audit](./audit.md) azonnal jelezné az ilyen meghívót. A szerkesztő elutasítja a szerepkört, és megnevezi az érintett jogosultságokat.
:::

## <BotIcon name="Filter" />Automatikus korlát <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Az automatikus korlát a szervert a Discord 1000 meghívós határa alatt tartja. Az a tag, aki egy barátját a hangcsatornájába akarja hívni, a csapatod és a partnereid mindig létrehozhatnak meghívót, anélkül hogy bárkinek takarítania kellene.

A `/invites` panelen válaszd ki a korlátot az „**Automatikus korlát**” szakasz választójában: „**Kikapcsolva**” *(alapértelmezett)*, legfeljebb 999, 990 vagy 950 meghívó.

A korlát felett minden új meghívó töröl egy régit, akár a `/invites` paranccsal, akár a Discordból, akár egy másik bottal hozták létre:

- **A legrégebbiek és a legkevésbé használtak mennek először.** Egy 300 napos, soha nem használt meghívó jóval előbb törlődik, mint egy ugyanilyen idős, 50-szer használt.
- **Soha nem törlődik:** az egyedi URL, az egy napnál fiatalabb meghívó, a RaidProtect meghívója a szerveredhez, és az éppen létrehozott meghívó.

Minden törlés bekerül a Discord auditnaplójába. Ha van a szervernek [naplócsatornája](./logs.md), a RaidProtect ott összefoglalja minden futást: a törölt meghívókat, és hogy hány maradt a korlát felett, mert nem volt elég régi meghívó.

Már túllépi a szerver a választott korlátot? A panel jelzi: a következő létrehozáskor a RaidProtect törli a legrégebbieket és a legkevésbé használtakat, hogy visszatérjen alá. A **Szerver kezelése** jogosultság nélkül nem tud meghívót törölni, és a panel ezt jelzi.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Meghívók antispamja {#antispam}

Egy tag rövid idő alatt sok meghívót hoz létre? Az antispam kezelheti. A beállítás a `/invites` parancsból vagy a `/settings` antispam részéből nyílik meg.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Az a tag, aki rövid idő alatt túl sok meghívót hoz létre, szankciót kap, és az egymás után éppen létrehozott meghívói törlődnek.

</FeatureCard>

## <BotIcon name="Trash" />Meghívók prune-ja <span className="badge-experiment">Kísérlet</span> {#prune}

A prune a meghívók nagytakarítása. Néhány szerveren tesztelés alatt áll. A panel alatti „**Prune**” gomb egyszerre törli azokat a meghívókat, amelyek **minden** kiválasztott feltételnek megfelelnek:

| Feltétel | Mit tart meg |
|---|---|
| „**A meghívó létrehozója**” | „**Elhagyta a szervert**”, „**Nincs szerepköre**” vagy „**Egyik listázott szerepkör sincs**”: ilyenkor válaszd ki a szerepköröket. Alapból „**A létrehozó mindegy**”. |
| „**A meghívó csatornája**” | Csak az ehhez a csatornához tartozó meghívók. |
| „**Soha nem használt**” | A soha nem használt meghívók. |
| „**Lejárat nélküli**” | A soha le nem járó meghívók. |
| „**Ideiglenes**” | Az ideiglenes tagságot adó meghívók. |
| „**Kor és használat**” | Az adott napszámnál régebbi, vagy az adott számnál többször használt meghívók. |

Az „**Előnézet**” megszámolja az érintett meghívókat, és néhányat megmutat a létrehozójukkal, felhasználásaikkal és csatornájukkal. Semmi nem törlődik, amíg nem kattintasz a „**N meghívó törlése**” gombra. A törlés akkor is folytatódik, ha bezárod az üzenetet: az összefoglaló az üzenetben és a szerver naplóiban érkezik meg. Az egyedi URL sosem törlődik.

| | Ingyenes | <PremiumTag /> |
|---|---|---|
| Gyakoriság | Hetente egy prune | Naponta egy prune |
| Meghívók prune-onként | Legfeljebb 100: a legkevésbé használtak, majd a legrégebbiek | Korlát nélkül |

## Gyakori kérdések {#faq}

### Hány meghívója lehet egy Discord szervernek?

Legfeljebb 1000. Futtasd a `/invites` parancsot, hogy lásd, mennyi van már, és hányat nem használtak soha.

### Honnan tudom, ki hívja a legtöbb embert egy Discord szerveren?

Futtasd a `/invites` parancsot, és nézd a „**Legaktívabb létrehozók**” szakaszt: a 3 tagot mutatja, aki a legtöbb embert hozta. Rangsorolhatod őket a létrehozott meghívók száma szerint is.

### Hogyan hozhatok létre szerepkört adó Discord meghívót?

A `/invites` parancsban kattints a „**Meghívó létrehozása**” gombra, válaszd ki a szerepköröket az „**Érkezéskor kapott szerepkörök**” mezőben, majd kattints a „**Létrehozás**” gombra. Az érzékeny jogosultságot hordozó szerepköröket elutasítja.

### Hogyan törölhetem a felesleges Discord meghívókat?

Kézzel, a Szerverbeállítások > Meghívások részen. A [Premiummal](/premium) az [automatikus korlát](#auto-limit) törli a legrégebbieket és a legkevésbé használtakat, ha a szerver túllépi a választott számot.

### Mi történik, ha a szerver eléri az 1000 meghívót?

A Discord minden új meghívót elutasít: sem a tagjaid, sem a csapatod, sem a partnereid nem hozhatnak létre újat, amíg nem töröltél néhányat. A `/invites` figyelmeztet, amikor közeledik a korlát. Töröld a felesleges meghívókat a Szerverbeállítások > Meghívások részen, vagy kapcsold be az [automatikus korlátot](#auto-limit), hogy soha többé ne érd el.

### Miért nem mutatja a grafikon a törölt meghívókat?

A RaidProtect a Discord auditnaplójából olvassa őket, ami az **Auditnapló megtekintése** jogosultságot igényli. Nélküle csak a még aktív meghívókat számoljuk.

### Le lehet foglalni egy meghívót bizonyos emberek számára?

Igen: létrehozáskor töltsd ki a felhasználók listáját az azonosítóikkal, vagy csatolj egy fájlt. Csak ezek a felhasználók csatlakozhatnak ezzel a meghívóval.

### A kitiltott tag meghívói aktívak maradnak?

Igen, amíg valaki nem törli őket: továbbra is hoznak embereket. A RaidProtect [törölheti a szankcionált tag meghívóit](./sanctions.mdx#delete-invites), kérésre, vagy Premiummal a tetszőleges szankciók után.

### Hogyan ellenőrizhetek egy másik szerver meghívóját?

Használd az [`/inviteinfo`](./utilities.mdx#inviteinfo) parancsot: elemzi a meghívót, mielőtt rákattintanál.
