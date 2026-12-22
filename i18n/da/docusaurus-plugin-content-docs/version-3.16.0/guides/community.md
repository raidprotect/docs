---
title: Aktivér Community
description: "Aktivér Discord Community på din server for at åbne for de sikkerhedsindstillinger, RaidProtect har brug for: Lukning af DM, raidtilstand og mere."
---

Når du aktiverer Community, bliver flere avancerede sikkerhedsindstillinger fra Discord tilgængelige, som nogle af RaidProtects funktioner har brug for:
- [Lukning af DM](../features/dm-lock.mdx) (**DM Lock**)
- [raidtilstand](../features/raid-mode.md) og [Join-lås](../features/join-lock.mdx), **kun** med handlingen under raidet »**Bloker invitationer**« (standardindstillingen).

[Captchaen](../features/captcha.md) og de andre handlinger i raidtilstand (»**Smid nyankomne ud**«, »**Send til captcha**«, »**Captcha på pause under raidet**«) fungerer uden Community.

## 🚦 Forudsætninger {#requirement}

- Være administrator på Discord-serveren.

## 🚩 Aktivér community-funktionerne {#steps}

1. **Åbn din servers indstillinger**
   - Klik på serverens navn øverst til venstre > »Serverindstillinger«.

2. **Gå til afsnittet »Community«**
   - I sidepanelet skal du gå til fanen **Aktivér community** og derefter klikke på **Kom i gang**.

:::note
Hvis Community allerede er aktiveret på din server, hedder afsnittet **Community-oversigt**.
:::

3. **Følg aktiveringsguiden**
   - Aktivér verificering via e-mail for alle medlemmer.
   - Aktivér filteret for eksplicit indhold.
   - Indstil en kanal til regler og en kanal til annonceringer.
   - Accepter retningslinjerne for community-servere.

4. **Afslut opsætningen**
   - Klik på »Afslut opsætning«. Badget »Community« vises på din server, når aktiveringen er gennemført.

![Skærmbillede af aktivering af Discord Community](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 Brug modulerne DM Lock og raidtilstand efter aktiveringen {#use}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. For [Lukning af DM](../features/dm-lock.mdx) skal du åbne fanen »**Beskyttelse**« og klikke på »**Rediger**« ud for »**Lukning af DM**«.
3. For [raidtilstand](../features/raid-mode.md#config) skal du åbne fanen »**Ankomster**« og klikke på »**Indstil**« ud for »**Auto RaidMode**«.

Hvis en boks bad dig om at aktivere Community, skal du klikke på »**Opdatér**«: den forsvinder, når Community er aktiveret.
