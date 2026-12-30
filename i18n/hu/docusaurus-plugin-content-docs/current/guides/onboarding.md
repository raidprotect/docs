---
title: "Discord üdvözlési folyamat és captcha együtt"
sidebar_label: Üdvözlési folyamat és Captcha
description: "Nem látják az új tagok az ellenőrzési csatornát? Állítsd be a Discord üdvözlési folyamatát, hogy megoldhassák a captchát."
keywords: ["onboarding", "belépési kérdések", "alapértelmezett csatornák", "üdvözlőképernyő"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

A Discord **üdvözlési folyamata** határozza meg, mely csatornákat látják az új tagok. Ha az `#ellenorzes` nincs közöttük, nem találják a [captchát](../features/captcha.md), és elakadnak a bejáratnál. A legtöbb esetben a RaidProtect kijavítja a problémát helyetted: kezdd az 1. lépéssel.

A Discord üdvözlési folyamata a **Szerverbeállítások** > **Üdvözlés** menüben található. A RaidProtect üdvözlő üzenetéről és automatikus szerepköreiről az [Érkezések és üdvözlés](../features/onboarding.md) oldalon olvashatsz.

## <BotIcon name="Settings" />1. lépés: hagyd, hogy a RaidProtect kijavítsa {#auto-fix}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Captcha**” mellett.
4. Ha egy keret jelzi, hogy az ellenőrzési csatorna **alapértelmezés szerint nem látható**, kattints erre:
   - „**Áthelyezés ide:** _kategória_”: a csatorna egy olyan kategóriába kerül, amelyet az új tagok már látnak;
   - vagy „**Új kategória létrehozása**”: létrehozunk egy „Üdvözlet” kategóriát, amely hozzáadódik az alapértelmezett csatornákhoz.

A csatorna áthelyezéskor megtartja a jogosultságait.

<Settings start="captcha" />

Ugyanez a képernyő jelzi a `@Nem ellenőrzött` szerepkör **szivárgásait** is: egy üdvözlési folyamat által adott szerepkört, amely megkerüli az ellenőrzést, vagy egy csatornát, amelyet az ellenőrzés alatt álló tagok még látnak. A „**Javítás**” gomb lezárja az érintett csatornákat. Lásd a [Captcha képernyő figyelmeztetéseit](../features/captcha.md#alerts).

## <BotIcon name="Key" />2. lépés: a csatorna jogosultságainak ellenőrzése {#permissions}

A RaidProtect maga állítja be az `#ellenorzes` csatorna és a `@Nem ellenőrzött` szerepkör jogosultságait. Ha módosítottad őket, ellenőrizd:

1. Kattints jobb gombbal az `#ellenorzes` csatornára, majd a „**Csatorna szerkesztése**” lehetőségre.
2. Nyisd meg a „**Jogosultságok**” lapot, és ellenőrizd, hogy:
   - az `@everyone` **nem** láthatja a csatornát;
   - a `@Nem ellenőrzött` **rendelkezik** a **csatorna megtekintése** és a **korábbi üzenetek megtekintése** jogosultsággal;
   - a `@Nem ellenőrzött` **nem küldhet** üzenetet. Ez így van rendben: az ellenőrzés az „**Ellenőrzés**” gombbal történik.

## <BotIcon name="ChannelText" />3. lépés: az alapértelmezett csatornák ellenőrzése {#default-category}

Ha inkább kézzel javítanád, az 1. lépés nélkül:

1. Nyisd meg a **Szerverbeállítások** > **Üdvözlés** menüt.
2. Az **Alapértelmezett csatornák** szakaszban ellenőrizd, hogy az `#ellenorzes` csatornát tartalmazó kategória be van jelölve.
3. Ha nincs, jelöld be, vagy helyezd át az `#ellenorzes` csatornát egy bejelölt kategóriába.
4. Mentsd a módosításokat.

![Képernyőkép az üdvözlő kategória ellenőrzéséről](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />4. lépés: az ellenőrzés újraindítása a RaidProtectben {#refresh-config}

<SettingsPath to={['Érkezések', 'Captcha']} />

Ha még látható egy keret, kattints a „**Frissítés**” gombra. Amikor a keret eltűnik, a captcha megfelelően működik.

## <BotIcon name="User" />5. lépés: tesztelés egy másik fiókkal {#test-account}

1. Csatlakozz a szerverhez egy másik Discord-fiókkal.
2. Ellenőrizd, hogy az `#ellenorzes` csatorna látható érkezéskor.
3. Kattints az „**Ellenőrzés**” gombra, majd old meg a puzzle-t.
4. Ellenőrizd, hogy a fióknak most már hozzáférése van a többi csatornához.

## <BotIcon name="Warning" />Gyakori problémák és megoldások {#common-issues}

| Probléma | Megoldás |
|---------|----------|
| Az `#ellenorzes` csatorna láthatatlan marad | Kattints az „**Áthelyezés ide:** _kategória_” gombra a Captcha képernyőn, vagy helyezd a csatornát az üdvözlési folyamat egy **bejelölt kategóriájába**. |
| A `@Nem ellenőrzött` szerepkör nem írhat | Ez így van rendben: a tag az „**Ellenőrzés**” gombra kattint. |
| Egy nem ellenőrzött tag más csatornákat is lát | Kattints a „**Javítás**” gombra a Captcha képernyő szivárgást jelző keretében, és vedd el azokat a szerepköröket, amelyeket az üdvözlési folyamat ad érkezéskor. |
| A captcha egy módosítás után nem működik | Kattints a „**Frissítés**” gombra a Captcha képernyőn. |

Más captcha-problémák esetén lásd a [hibaelhárítást](./malfunctions.md#captcha).
