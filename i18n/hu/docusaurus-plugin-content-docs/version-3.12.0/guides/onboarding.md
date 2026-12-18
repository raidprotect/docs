---
title: Üdvözlési folyamat és Captcha
description: "Állítsd be a Discord üdvözlési folyamatát, hogy a RaidProtect captchája működjön: tedd láthatóvá az ellenőrzési csatornát az új tagok számára."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Ha az `#ellenőrzés` csatorna alapértelmezés szerint nem látható az új tagok számára, nem tudják megoldani a [captchát](../features/captcha.md), és elakadnak. Ez az útmutató a **Discord üdvözlési folyamatáról** szól (Szerverbeállítások > Üdvözlés). A RaidProtect üdvözlő üzenetéről és automatikus szerepköreiről az [Érkezések és üdvözlés](../features/onboarding.md) oldalon olvashatsz.

A legtöbb esetben a RaidProtect kijavítja a problémát helyetted: kezdd az 1. lépéssel.

## 1️⃣ Hagyd, hogy a RaidProtect kijavítsa {#auto-fix}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Captcha**” mellett.
4. Ha egy keret jelzi, hogy az ellenőrzési csatorna **alapértelmezés szerint nem látható**, kattints erre:
   - „**Áthelyezés ide:** _kategória_” a csatorna olyan kategóriába helyezéséhez, amely már látható az új tagoknak;
   - vagy „**Új kategória létrehozása**”, hogy mi hozzunk létre egy „Üdvözlés” kategóriát, amelyet hozzáadunk az alapértelmezett csatornákhoz.

A csatorna jogosultságai áthelyezéskor megmaradnak.

<Settings start="captcha" />

:::tip
Ugyanez a képernyő jelzi a `@Nem ellenőrzött` szerepkör **szivárgásait** is: a Discord üdvözlési folyamata által adott szerepköröket, amelyek megkerülik az ellenőrzést, és azokat a csatornákat, amelyek még láthatók az ellenőrzés alatt álló tagoknak. A „**Javítás**” gomb lezárja az érintett csatornákat. Lásd a [Captcha képernyő figyelmeztetéseit](../features/captcha.md#alerts).
:::

## 2️⃣ Ellenőrizd a csatorna jogosultságait {#permissions}

A RaidProtect maga állítja be az `#ellenőrzés` csatorna és a `@Nem ellenőrzött` szerepkör jogosultságait. Ha módosítottad őket, ellenőrizd:

1. Nyisd meg az `#ellenőrzés` csatorna beállításait (jobb klikk > **Csatorna szerkesztése**).
2. A **Jogosultságok** lapon:
   - Győződj meg róla, hogy az `@everyone` **nem** rendelkezik a csatorna megtekintésének jogosultságával.
   - Ellenőrizd, hogy a `@Nem ellenőrzött` szerepkör **rendelkezik** a **Csatorna megtekintése** és a **Korábbi üzenetek megtekintése** jogosultsággal.
   - A `@Nem ellenőrzött` szerepkör **nem küldhet** üzeneteket: az ellenőrzés az „**Ellenőrzés**” gombbal történik.

## 3️⃣ Ellenőrizd az üdvözlő kategóriát {#default-category}

Ha inkább kézzel javítanád:

1. Nyisd meg a **Szerverbeállítások** > **Üdvözlés** menüt.
2. Az **Alapértelmezett csatornák** szakaszban ellenőrizd, hogy az `#ellenőrzés` csatornát tartalmazó kategória be van jelölve mint az új tagok számára látható.
3. Szükség esetén helyezd át az `#ellenőrzés` csatornát egy bejelölt kategóriába.
4. Mentsd a módosításokat.

![Képernyőkép az üdvözlő kategória ellenőrzéséről](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Frissítsd a beállításokat a RaidProtectben {#refresh-config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Captcha**” mellett.
4. Ha még mindig látható egy keret, kattints a „**Frissítés**” gombra az ellenőrzés újraindításához. Amikor a keret eltűnik, a captcha megfelelően működik.

## 5️⃣ Próbáld ki egy tesztfiókkal {#test-account}

Annak megerősítéséhez, hogy minden jól van beállítva:

1. Csatlakozz a szerverhez egy másik Discord-fiókkal.
2. Ellenőrizd, hogy az `#ellenőrzés` csatorna látható az érkezéskor.
3. Kattints az „**Ellenőrzés**” gombra, majd old meg a kirakóst.
4. Az ellenőrzés után a fióknak hozzá kell férnie a többi csatornához.

## 🛠️ Gyakori problémák és megoldások {#common-issues}

| Probléma | Megoldás |
|---------|----------|
| 🔴 Az `#ellenőrzés` csatorna továbbra is láthatatlan | Kattints az „**Áthelyezés ide:** _kategória_” gombra a Captcha képernyőn, vagy helyezd a csatornát a Discord üdvözlési folyamatának egy **bejelölt kategóriájába**. |
| 🚫 A `@Nem ellenőrzött` szerepkör nem tud írni | Ez normális: a tag az „**Ellenőrzés**” gombra kattint. |
| 🔓 Egy nem ellenőrzött tag más csatornákat is lát | Kattints a „**Javítás**” gombra a Captcha képernyő szivárgást jelző keretében, és vedd el azokat a szerepköröket, amelyeket a Discord üdvözlési folyamata ad érkezéskor. |
| ❌ A captcha nem működik módosítás után | Kattints a „**Frissítés**” gombra a Captcha képernyőn (a `/settings` „**Érkezések**” lapján). |

---

✅ E lépések követésével az ellenőrzési rendszered teljesen működőképes lesz, hogy biztonságosan fogadhasd a tagokat, és hatékonyan kizárd a botokat és a raideket.
