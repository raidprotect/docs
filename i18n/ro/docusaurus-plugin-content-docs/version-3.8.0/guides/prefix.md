---
title: Comenzi prin mesaje
description: "Activează comenzile prin mesaje ale RaidProtect pe lângă comenzile Slash, alege prefixul lor și aplică-le permisiunile din Discord."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Prefix dezactivat (implicit) {#disabled}

Implicit, RaidProtect folosește doar comenzile Slash (`/`). Aceasta garantează o utilizare intuitivă și coerentă cu standardele Discord.

## Comenzi prin mesaje (opțional) {#activated}

Dacă preferi să tastezi unele comenzi într-un mesaj, alege un prefix, de exemplu `?`. Aceste comenzi devin apoi utilizabile cu el:

- [`?raidmode`](../features/raid-mode.md) și [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) și [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) și [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) și [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) și [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) și [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Alege prefixul {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. În fila „**General**”, apasă „**Modifică**” lângă „**Comenzi prin mesaje**”.
3. Alege un prefix din listă (`?`, `!`, `>` sau `$`) sau introdu-l pe al tău în „**Prefix personalizat**” (cel mult trei caractere, are prioritate față de listă). Alege „**Dezactivat**” pentru a opri comenzile prin mesaje.
4. Bifează „**Ștergere la invocare**” dacă vrei ca RaidProtect să șteargă mesajul care conține comanda imediat ce l-a citit.

<SettingsModal name="prefix" />

:::note
Comenzile Slash (`/`) rămân disponibile chiar și cu un prefix.
Evită prefixele deja folosite de alți boți, ca să eviți conflictele de comenzi.
:::

## 🔒 Aplică permisiunile comenzilor {#permissions}

Permisiunile comenzilor RaidProtect se setează în Discord: **Setări server → Integrări → RaidProtect**. Poți permite sau interzice acolo fiecare comandă pe rol, membru sau canal. Discord le aplică doar comenzilor Slash.

Pentru ca ele să se aplice și comenzilor prin mesaje, precum și sancțiunilor propuse de meniul „**Sancționează**” (clic dreapta pe un membru):

1. Rulează [comanda `/settings`](../setup.md#settings).
2. În fila „**General**”, apasă „**Modifică**” lângă „**Permisiuni**”.
3. Bifează „**Aplică permisiunile integrărilor**”.

<SettingsModal name="permissions" />

Un membru care are voie să folosească `/ban` va putea atunci să dea ban din meniul „**Sancționează**”, iar un membru căruia `/ban` îi este interzis nu va mai putea folosi `?ban`. Opțiunea este dezactivată implicit.

:::warning
Meniul **Integrări** din Discord este disponibil doar în aplicația pentru PC și pe Web, nu pe mobil.
:::
