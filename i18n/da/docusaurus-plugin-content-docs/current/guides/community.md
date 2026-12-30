---
title: "Aktivér Community på en Discord-server"
sidebar_label: Aktivér Community
description: "Aktivér Community på din Discord-server i fire trin for at låse op for RaidProtects lukning af DM og blokering af invitationer."
keywords: ["community-server", "aktivér community", "slå community til", "community-funktioner"]
---

Community er en tilstand i Discord, der låser op for flere sikkerhedsindstillinger på din server. Nogle af RaidProtects beskyttelser bygger på den. Denne guide viser, hvordan du aktiverer den.

Community er nødvendig til:
- [Lukning af DM](../features/dm-lock.mdx);
- [raidtilstand](../features/raid-mode.md) og [Join-lås](../features/join-lock.mdx), **kun** med handlingen under raidet »**Bloker invitationer**« (standardindstillingen).

[Captchaen](../features/captcha.md) og de andre handlinger i raidtilstand (»**Smid nyankomne ud**«, »**Send til captcha**«, »**Captcha på pause under raidet**«) fungerer uden Community.

## <BotIcon name="ServerOwner" />Før du går i gang {#requirement}

Du skal være administrator på Discord-serveren.

## <BotIcon name="Succeed" />Aktivér Community {#steps}

1. **Åbn din servers indstillinger.** Klik på serverens navn øverst til venstre, og klik derefter på »**Serverindstillinger**«.

2. **Åbn fanen »Aktivér community«** i sidepanelet, og klik derefter på »**Kom i gang**«. Hedder fanen »**Community-oversigt**«, er den allerede aktiveret: du har intet at gøre.

   ![Skærmbillede af aktivering af Discord Community](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Følg Discords guide**:
   - aktivér verificering via e-mail for alle medlemmer;
   - aktivér filteret for eksplicit indhold;
   - vælg en kanal til regler og en kanal til annonceringer;
   - accepter retningslinjerne for community-servere.

4. **Klik på »Afslut opsætning«.** Badget »Community« vises så på din server.

## <BotIcon name="Settings" />Aktivér RaidProtects beskyttelser {#use}

Er Community aktiv? Indstil nu de beskyttelser, der havde brug for den, med [kommandoen `/settings`](../setup.md#settings):

- **[Lukning af DM](../features/dm-lock.mdx)**: <SettingsPath to={['Beskyttelse', 'Lukning af DM']} />, knappen »**Rediger**«.
- **[Raidtilstand](../features/raid-mode.md#config)**: <SettingsPath to={['Ankomster', 'Auto RaidMode']} />, knappen »**Indstil**«.

Hvis en boks bad dig om at aktivere Community, skal du klikke på »**Opdatér**«: den forsvinder, når Community er aktiveret.

## Ofte stillede spørgsmål {#faq}

### Gør aktivering af Community Discord-serveren offentlig?

Nej. Discord præciserer det på aktiveringssiden: Community gør ikke din server synlig i søgningerne i Serveropdagelse.

### Kan man bruge RaidProtect uden at aktivere Community?

Ja. [Captchaen](../features/captcha.md) virker uden, og [raidtilstanden](../features/raid-mode.md#action) også, hvis du vælger en anden handling end »**Bloker invitationer**«. [Lukning af DM](../features/dm-lock.mdx) kræver derimod altid Community.
