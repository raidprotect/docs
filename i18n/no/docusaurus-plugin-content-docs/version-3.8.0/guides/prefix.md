---
title: Meldingskommandoer
description: "Slå på RaidProtects meldingskommandoer som supplement til skråstrekkommandoene, velg prefikset og bruk Discords tillatelser på dem."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Prefiks slått av (standard) {#disabled}

Som standard bruker RaidProtect bare skråstrekkommandoer (`/`). Det gir en intuitiv bruk som stemmer med Discords standarder.

## Meldingskommandoer (valgfritt) {#activated}

Hvis du heller vil skrive noen kommandoer i en melding, velg et prefiks, for eksempel `?`. Disse kommandoene kan da brukes med det:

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

## 💬 Velg prefikset {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. I fanen «**Generelt**» klikker du på «**Endre**» ved siden av «**Meldingskommandoer**».
3. Velg et prefiks fra listen (`?`, `!`, `>` eller `$`), eller skriv inn ditt eget i «**Eget prefiks**» (maks. tre tegn, går foran listen). Velg «**Deaktivert**» for å slå av meldingskommandoene.
4. Kryss av for «**Sletting ved bruk**» hvis du vil at RaidProtect skal slette meldingen som inneholder kommandoen, så snart den har lest den.

<SettingsModal name="prefix" />

:::note
Skråstrekkommandoene (`/`) er fortsatt tilgjengelige selv med et prefiks.
Unngå prefikser som allerede brukes av andre boter, for å unngå kommandokonflikter.
:::

## 🔒 Bruk kommandotillatelser {#permissions}

Tillatelsene til RaidProtect-kommandoene settes i Discord: **Serverinnstillinger → Integrasjoner → RaidProtect**. Der kan du tillate eller forby hver kommando per rolle, medlem eller kanal. Discord bruker dem bare på skråstrekkommandoer.

For at de også skal gjelde meldingskommandoer og sanksjonene som tilbys i menyen «**Sanction User**» (høyreklikk på et medlem):

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. I fanen «**Generelt**» klikker du på «**Endre**» ved siden av «**Tillatelser**».
3. Kryss av for «**Bruk tillatelsene fra integrasjoner**».

<SettingsModal name="permissions" />

Et medlem som har lov til å bruke `/ban`, kan da utestenge fra menyen «**Sanction User**», og et medlem som ikke har lov til å bruke `/ban`, kan ikke lenger bruke `?ban`. Alternativet er slått av som standard.

:::warning
Menyen **Integrasjoner** i Discord er bare tilgjengelig i PC-appen og på nettet, ikke på mobil.
:::
