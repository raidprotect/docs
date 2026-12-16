---
title: Beskedkommandoer
description: "Aktivér RaidProtects beskedkommandoer som supplement til slash-kommandoerne, vælg deres præfiks, og anvend Discords tilladelser på dem."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Præfiks deaktiveret (standard) {#disabled}

Som standard bruger RaidProtect kun slash-kommandoer (`/`). Det sikrer en intuitiv brug, der er i tråd med Discords standarder.

## Beskedkommandoer (valgfrit) {#activated}

Hvis du foretrækker at skrive visse kommandoer i en besked, så vælg et præfiks, fx `?`. Disse kommandoer kan så bruges med det:

- [`?raidmode`](../features/raid-mode.md) og [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) og [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) og [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) og [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) og [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) og [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Vælg præfikset {#config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. I fanen »**Generelt**« skal du klikke på »**Rediger**« ud for »**Beskedkommandoer**«.
3. Vælg et præfiks på listen (`?`, `!`, `>` eller `$`), eller skriv dit eget i »**Eget præfiks**« (højst tre tegn, har forrang over listen). Vælg »**Deaktiveret**« for at slå beskedkommandoer fra.
4. Sæt kryds i »**Sletning ved brug**«, hvis du vil have RaidProtect til at slette beskeden med kommandoen, så snart den har læst den.

<SettingsModal name="prefix" />

:::note
Slash-kommandoer (`/`) er stadig tilgængelige, selv med et præfiks.
Undgå præfikser, som andre bots allerede bruger, for at undgå konflikter mellem kommandoer.
:::

## 🔒 Anvend kommandotilladelser {#permissions}

Tilladelserne til RaidProtects kommandoer indstilles i Discord: **Serverindstillinger → Integrationer → RaidProtect**. Dér kan du tillade eller forbyde hver kommando pr. rolle, medlem eller kanal. Discord anvender dem kun på slash-kommandoer.

For at de også gælder for beskedkommandoer og for de sanktioner, som menuen »**Giv sanktion**« foreslår (højreklik på et medlem):

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. I fanen »**Generelt**« skal du klikke på »**Rediger**« ud for »**Tilladelser**«.
3. Sæt kryds i »**Anvend integrationernes tilladelser**«.

<SettingsModal name="permissions" />

Et medlem, der må bruge `/ban`, kan så bandlyse fra menuen »**Giv sanktion**«, og et medlem, der ikke må bruge `/ban`, kan ikke længere bruge `?ban`. Indstillingen er deaktiveret som standard.

:::warning
Discords menu **Integrationer** er kun tilgængelig i pc-appen og på nettet, ikke på mobil.
:::
