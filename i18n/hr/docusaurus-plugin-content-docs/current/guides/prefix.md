---
title: "Naredbe s prefiksom na Discordu"
sidebar_label: Naredbe porukama
description: "Utipkajte ?ban ili ?mute u Discord kanal: uključite RaidProtectove naredbe s prefiksom, odaberite prefiks i postavite dopuštenja."
keywords: ["uskličnik", "bez slasha", "stare naredbe", "prefiks"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Radije tipkate `?ban` u kanal nego da ispunjavate slash naredbu? RaidProtect prihvaća i naredbe s prefiksom na Discordu, u svojim postavkama nazvane **naredbe porukama**.

<Anchor id="disabled" />Prema zadanim postavkama isključene su i rade samo slash naredbe (`/`). One ostaju dostupne i uz prefiks.

## <BotIcon name="Settings" />Odabir prefiksa {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Na kartici „**Općenito**” kliknite „**Uredi**” pokraj „**Naredbe porukama**”.
3. Odaberite prefiks s popisa (`?`, `!`, `>` ili `$`) ili upišite vlastiti u „**Vlastiti prefiks**” (najviše tri znaka, ima prednost pred popisom).
4. Označite „**Brisanje pri pozivu**” ako želite da RaidProtect izbriše poruku koja sadrži naredbu čim je pročita.

Za isključivanje naredbi porukama odaberite „**Isključeno**” na istom popisu.

<SettingsModal name="prefix" />

:::tip
Izbjegavajte prefiks koji već koristi neki drugi bot na vašem poslužitelju: njihove bi se naredbe sukobljavale.
:::

## <BotIcon name="SupportsCommand" />Naredbe dostupne s prefiksom {#activated}

Tablica koristi prefiks `?`: zamijenite ga svojim. [Pravila pisanja](../commands.mdx#prefix) (redoslijed opcija, trajanje, razlog) nalaze se u popisu naredbi.

| Naredba | Ostali nazivi |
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

## <BotIcon name="Key" />Primjena dopuštenja naredbi {#permissions}

U Discordu **Postavke poslužitelja → Integracije → RaidProtect** omogućuje vam da svaku naredbu dopustite ili zabranite po ulozi, članu ili kanalu. No Discord ta dopuštenja primjenjuje samo na slash naredbe.

Opcija RaidProtecta proširuje ih na naredbe porukama i na sankcije iz izbornika „**Sankcioniraj**” (desni klik na člana):

<SettingsPath to={['Općenito', 'Dopuštenja']} />

Kliknite „**Izmijeni**”, a zatim označite „**Primijeni dopuštenja integracija**”.

<SettingsModal name="permissions" />

Član kojem je dopušteno koristiti `/ban` tada će moći banirati iz izbornika „**Sankcioniraj**”, a član kojem je `/ban` zabranjen više neće moći koristiti `?ban`. Opcija je prema zadanim postavkama isključena.

:::warning
Discordov izbornik **Integracije** dostupan je samo u aplikaciji za računalo i na webu, ne na mobitelu.
:::

## Često postavljana pitanja {#faq}

### Kako napisati naredbu s prefiksom na Discordu?

Utipkajte prefiks, naziv naredbe, a zatim njezine opcije redom, bez njihovih naziva. Na primjer, `?warn @član opet si prekršio pravilo 3 poslužitelja`: sve što slijedi nakon člana postaje razlog.

### Koja je razlika između slash naredbe i naredbe s prefiksom?

Uz slash naredbu Discord vam u sučelju nudi svaku opciju: ne morate ništa pamtiti. Naredba s prefiksom piše se u običnoj poruci: treba znati sintaksu, ali je brža na tipkovnici.

### Rade li sve RaidProtectove naredbe s prefiksom?

Ne, samo one iz [gornje tablice](#activated). Ostale, poput `/sanctions`, `/modview`, `/snipe` ili `/audit`, koriste se samo kao slash naredbe.
