---
title: "Præfikskommandoer på Discord"
sidebar_label: Beskedkommandoer
description: "Skriv ?ban eller ?mute i en Discord-kanal: slå RaidProtects præfikskommandoer til, vælg præfikset og indstil tilladelserne."
keywords: ["udråbstegn", "uden slash", "gamle kommandoer", "præfiks", "tekstkommandoer"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Foretrækker du at skrive `?ban` i en kanal frem for at udfylde en slash-kommando? RaidProtect accepterer også præfikskommandoer på Discord, som i indstillingerne kaldes **beskedkommandoer**.

<Anchor id="disabled" />Som standard er de slået fra, og kun slash-kommandoer (`/`) virker. De er stadig tilgængelige, selv med et præfiks.

## <BotIcon name="Settings" />Vælg præfikset {#config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. I fanen »**Generelt**« skal du klikke på »**Rediger**« ud for »**Beskedkommandoer**«.
3. Vælg et præfiks på listen (`?`, `!`, `>` eller `$`), eller skriv dit eget i »**Eget præfiks**« (højst tre tegn, har forrang over listen).
4. Sæt kryds i »**Sletning ved brug**«, hvis du vil have RaidProtect til at slette beskeden med kommandoen, så snart den har læst den.

Hvis du vil slå beskedkommandoerne fra, skal du vælge »**Deaktiveret**« på samme liste.

<SettingsModal name="prefix" />

:::tip
Undgå et præfiks, som en anden bot på din server allerede bruger: deres kommandoer ville komme i konflikt.
:::

## <BotIcon name="SupportsCommand" />Kommandoer med et præfiks {#activated}

Tabellen bruger præfikset `?`: erstat det med dit eget. [Skrivereglerne](../commands.mdx#prefix) (rækkefølge af indstillinger, varighed, årsag) står i kommandolisten.

| Kommando | Andre navne |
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

## <BotIcon name="Key" />Anvend kommandotilladelser {#permissions}

I Discord kan du under **Serverindstillinger → Integrationer → RaidProtect** tillade eller forbyde hver kommando pr. rolle, medlem eller kanal. Men Discord anvender kun disse tilladelser på slash-kommandoer.

En indstilling i RaidProtect udvider dem til beskedkommandoerne og til sanktionerne i menuen »**Giv sanktion**« (højreklik på et medlem):

<SettingsPath to={['Generelt', 'Tilladelser']} />

Klik på »**Rediger**«, og sæt derefter kryds i »**Anvend integrationernes tilladelser**«.

<SettingsModal name="permissions" />

Et medlem, der må bruge `/ban`, kan så bandlyse fra menuen »**Giv sanktion**«, og et medlem, der ikke må bruge `/ban`, kan ikke længere bruge `?ban`. Indstillingen er deaktiveret som standard.

:::warning
Discords menu **Integrationer** er kun tilgængelig i pc-appen og på nettet, ikke på mobil.
:::

## Ofte stillede spørgsmål {#faq}

### Hvordan skriver man en præfikskommando på Discord?

Skriv præfikset, kommandoens navn og derefter dens indstillinger i rækkefølge uden deres navn. For eksempel `?warn @medlem du har igen overtrådt regel 3 på serveren`: alt, hvad der står efter medlemmet, bliver årsagen.

### Hvad er forskellen på en slash-kommando og en præfikskommando?

Med en slash-kommando foreslår Discord hver indstilling i en grænseflade: du behøver ikke huske noget. En præfikskommando skrives i en almindelig besked: du skal kende syntaksen, men den er hurtigere på tastaturet.

### Virker alle RaidProtects kommandoer med et præfiks?

Nej, kun dem i [tabellen ovenfor](#activated). De andre, som `/sanctions`, `/modview`, `/snipe` eller `/audit`, bruges kun som slash-kommandoer.
