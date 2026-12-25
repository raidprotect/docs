---
title: "Prefikskommandoer på Discord"
sidebar_label: Meldingskommandoer
description: "Skriv ?ban eller ?mute i en Discord-kanal: slå på prefikskommandoene til RaidProtect, velg prefiks og sett opp tillatelsene."
keywords: ["utropstegn", "uten slash", "gamle kommandoer", "prefiks", "tekstkommandoer"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Foretrekker du å skrive `?ban` i en kanal i stedet for å fylle ut en skråstrekkommando? RaidProtect godtar også prefikskommandoer på Discord, som heter **meldingskommandoer** i innstillingene.

<Anchor id="disabled" />Som standard er de slått av, og bare skråstrekkommandoer (`/`) fungerer. Skråstrekkommandoene er fortsatt tilgjengelige selv med et prefiks.

## <BotIcon name="Settings" />Velg prefiks {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. I fanen «**Generelt**» klikker du på «**Endre**» ved siden av «**Meldingskommandoer**».
3. Velg et prefiks i listen (`?`, `!`, `>` eller `$`), eller skriv inn ditt eget i «**Eget prefiks**» (maks tre tegn, har forrang over listen).
4. Kryss av for «**Sletting ved bruk**» hvis du vil at RaidProtect skal slette meldingen som inneholder kommandoen, så snart den har lest den.

Hvis du vil slå av meldingskommandoene, velger du «**Deaktivert**» i samme liste.

<SettingsModal name="prefix" />

:::tip
Unngå et prefiks som allerede brukes av en annen bot på serveren din: kommandoene deres ville kollidere.
:::

## <BotIcon name="SupportsCommand" />Kommandoer som er tilgjengelige med prefiks {#activated}

Tabellen bruker prefikset `?`: bytt det ut med ditt eget. [Skrivereglene](../commands.mdx#prefix) (rekkefølge på valgene, varighet, årsak) står i kommandolisten.

| Kommando | Andre navn |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Bruk kommandotillatelsene {#permissions}

I Discord kan du under **Serverinnstillinger → Integrasjoner → RaidProtect** tillate eller forby hver kommando per rolle, medlem eller kanal. Men Discord bruker disse tillatelsene bare på skråstrekkommandoer.

Et valg i RaidProtect utvider dem til meldingskommandoene og til sanksjonene i menyen «**Sanction User**» (høyreklikk på et medlem):

<SettingsPath to={['Generelt', 'Tillatelser']} />

Klikk på «**Endre**», og kryss deretter av for «**Bruk tillatelsene fra integrasjoner**».

<SettingsModal name="permissions" />

Et medlem som har lov til å bruke `/ban`, kan da utestenge fra menyen «**Sanction User**», og et medlem som ikke har lov til å bruke `/ban`, kan ikke lenger bruke `?ban`. Alternativet er slått av som standard.

:::warning
Menyen **Integrasjoner** i Discord er bare tilgjengelig i PC-appen og på nettet, ikke på mobil.
:::

## Ofte stilte spørsmål {#faq}

### Hvordan skriver jeg en kommando med prefiks på Discord?

Skriv prefikset, navnet på kommandoen og deretter valgene i rekkefølge, uten navnene deres. For eksempel `?warn @medlem du har brutt regel 3 på serveren igjen`: alt som står etter medlemmet, blir årsaken.

### Hva er forskjellen mellom en skråstrekkommando og en prefikskommando?

Med en skråstrekkommando viser Discord deg hvert valg i et grensesnitt: du trenger ikke huske noe. En prefikskommando skrives i en vanlig melding: du må kunne syntaksen, men den går raskere på tastaturet.

### Fungerer alle RaidProtect-kommandoene med prefiks?

Nei, bare de i [tabellen over](#activated). De andre, som `/sanctions`, `/modview`, `/snipe` eller `/audit`, brukes bare som skråstrekkommandoer.
