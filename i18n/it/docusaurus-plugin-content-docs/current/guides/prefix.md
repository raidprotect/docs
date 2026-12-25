---
title: "Comandi con prefisso su Discord"
sidebar_label: Comandi tramite messaggio
description: "Scrivi ?ban o ?mute in un canale Discord: attiva i comandi con prefisso di RaidProtect, scegli il prefisso e imposta i permessi."
keywords: ["punto esclamativo", "senza slash", "vecchi comandi", "prefisso", "comandi testuali"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Preferisci scrivere `?ban` in un canale invece di compilare un comando slash? RaidProtect accetta anche i comandi con prefisso su Discord, chiamati **comandi tramite messaggio** nelle sue impostazioni.

<Anchor id="disabled" />Per impostazione predefinita sono disattivati e funzionano solo i comandi slash (`/`). Questi restano disponibili anche con un prefisso.

## <BotIcon name="Settings" />Scegliere il prefisso {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Nella scheda “**Generale**”, clicca su “**Modifica**” accanto a “**Comandi tramite messaggio**”.
3. Scegli un prefisso dall'elenco (`?`, `!`, `>` o `$`), oppure inserisci il tuo in “**Prefisso personalizzato**” (al massimo tre caratteri, ha la priorità sull'elenco).
4. Spunta “**Eliminazione all'invocazione**” se vuoi che RaidProtect elimini il messaggio che contiene il comando non appena l'ha letto.

Per disattivare i comandi tramite messaggio, scegli “**Disattivato**” nello stesso elenco.

<SettingsModal name="prefix" />

:::tip
Evita un prefisso già usato da un altro bot del tuo server: i loro comandi andrebbero in conflitto.
:::

## <BotIcon name="SupportsCommand" />Comandi disponibili con un prefisso {#activated}

La tabella usa il prefisso `?`: sostituiscilo con il tuo. Le [regole di scrittura](../commands.mdx#prefix) (ordine delle opzioni, durata, motivo) sono nell'elenco dei comandi.

| Comando | Altri nomi |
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

## <BotIcon name="Key" />Applicare i permessi dei comandi {#permissions}

In Discord, **Impostazioni server → Integrazioni → RaidProtect** ti permette di autorizzare o vietare ogni comando per ruolo, membro o canale. Ma Discord applica questi permessi solo ai comandi slash.

Un'opzione di RaidProtect li estende ai comandi tramite messaggio e alle sanzioni del menu “**Sanzionare**” (clic destro su un membro):

<SettingsPath to={['Generale', 'Permessi']} />

Clicca su “**Modifica**”, poi spunta “**Applica i permessi delle integrazioni**”.

<SettingsModal name="permissions" />

Un membro autorizzato a usare `/ban` potrà allora bannare dal menu “**Sanzionare**”, e un membro a cui `/ban` è vietato non potrà più usare `?ban`. L'opzione è disattivata per impostazione predefinita.

:::warning
Il menu **Integrazioni** di Discord è disponibile solo nell'app per PC e sul Web, non su mobile.
:::

## Domande frequenti {#faq}

### Come scrivere un comando con un prefisso su Discord?

Scrivi il prefisso, il nome del comando, poi le sue opzioni in ordine, senza il loro nome. Per esempio, `?warn @membro hai violato di nuovo la regola 3 del server`: tutto ciò che segue il membro diventa il motivo.

### Qual è la differenza tra un comando slash e un comando con prefisso?

Con un comando slash, Discord ti propone ogni opzione in un'interfaccia: non devi memorizzare niente. Un comando con prefisso si scrive in un messaggio normale: bisogna conoscere la sintassi, ma è più veloce da tastiera.

### Tutti i comandi di RaidProtect funzionano con un prefisso?

No, solo quelli della [tabella qui sopra](#activated). Gli altri, come `/sanctions`, `/modview`, `/snipe` o `/audit`, si usano solo in slash.
