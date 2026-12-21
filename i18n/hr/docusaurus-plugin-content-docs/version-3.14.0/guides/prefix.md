---
title: Naredbe porukama
description: "Uključite RaidProtectove naredbe porukama kao dopunu slash naredbama, odaberite njihov prefiks i primijenite na njih Discordova dopuštenja."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Prefiks je isključen (zadano) {#disabled}

Prema zadanim postavkama RaidProtect koristi samo slash naredbe (`/`). To jamči intuitivno korištenje, usklađeno s Discordovim standardima.

## Naredbe porukama (opcionalno) {#activated}

Ako neke naredbe radije tipkate u poruci, odaberite prefiks, na primjer `?`. Tada se uz njega mogu koristiti ove naredbe:

- [`?raidmode`](../features/raid-mode.md) i [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) i [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) i [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) i [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) i [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) i [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Odabir prefiksa {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Na kartici „**Općenito**” kliknite „**Uredi**” pokraj „**Naredbe porukama**”.
3. Odaberite prefiks s popisa (`?`, `!`, `>` ili `$`) ili upišite vlastiti u „**Vlastiti prefiks**” (najviše tri znaka, ima prednost pred popisom). Odaberite „**Isključeno**” da isključite naredbe porukama.
4. Označite „**Brisanje pri pozivu**” ako želite da RaidProtect izbriše poruku koja sadrži naredbu čim je pročita.

<SettingsModal name="prefix" />

:::note
Slash naredbe (`/`) ostaju dostupne i uz prefiks.
Izbjegavajte prefikse koje već koriste drugi botovi kako biste izbjegli sukobe naredbi.
:::

## 🔒 Primjena dopuštenja naredbi {#permissions}

Dopuštenja RaidProtectovih naredbi podešavaju se na Discordu: **Postavke poslužitelja → Integracije → RaidProtect**. Ondje svaku naredbu možete dopustiti ili zabraniti po ulozi, članu ili kanalu. Discord ih primjenjuje samo na slash naredbe.

Da bi se primjenjivala i na naredbe porukama te na sankcije koje nudi izbornik „**Sankcioniraj**” (desni klik na člana):

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Na kartici „**Općenito**” kliknite „**Uredi**” pokraj „**Dopuštenja**”.
3. Označite „**Primijeni dopuštenja integracija**”.

<SettingsModal name="permissions" />

Član kojem je dopušteno koristiti `/ban` tada će moći banirati iz izbornika „**Sankcioniraj**”, a član kojem je `/ban` zabranjen više neće moći koristiti `?ban`. Opcija je prema zadanim postavkama isključena.

:::warning
Discordov izbornik **Integracije** dostupan je samo u aplikaciji za računalo i na webu, ne na mobitelu.
:::
