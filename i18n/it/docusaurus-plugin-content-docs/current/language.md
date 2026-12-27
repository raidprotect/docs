---
title: "Cambiare la lingua di RaidProtect"
sidebar_label: Lingua
description: "Cambia la lingua di RaidProtect sul tuo server Discord: 30 lingue, tra cui l'italiano, oppure quella del tuo server seguita in automatico."
keywords: ["tradurre", "inglese", "francese", "cambiare lingua", "in italiano"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect parla tutte le lingue di Discord. Scegli quella che i tuoi membri vedono nei suoi messaggi pubblici, oppure lascia che segua la lingua del tuo server.

- **Messaggi pubblici** (log, captcha, segnalazioni…): sono mostrati nella lingua scelta per il server.
- **Messaggi privati o temporanei**: sono mostrati nella lingua di chi usa il bot, che può [sceglierla da sé](#me).

## <BotIcon name="Settings" />Cambiare la lingua del bot {#change}

1. Esegui il [comando `/settings`](./setup.md#settings).
2. Nella scheda “**Generale**”, clicca su “**Modifica**” accanto a “**Lingua**”.
3. Scegli la lingua desiderata, poi conferma. Le lingue con alfabeto latino sono nel primo elenco, le altre nel secondo, “**Altre lingue**”.

<SettingsModal name="lang" />

La modifica è immediata e compare nei log del server.

### Seguire la lingua del server {#follow}

La prima opzione, “**Segui la lingua del server**”, riprende la lingua principale definita nelle impostazioni Community di Discord. È l'impostazione predefinita.

## <BotIcon name="User" />Scegliere la lingua delle tue risposte {#me}

<Command name="/me" />

Per impostazione predefinita, RaidProtect ti risponde nella lingua della tua app Discord. Per cambiarla, usa `/me` e scegli una lingua dall'elenco. Vale per le tue risposte su tutti i server, e non cambia nulla per gli altri membri.

Per tornare all'impostazione iniziale, scegli “**Segui la lingua di Discord**”.

## <BotIcon name="Language" />Lingue disponibili {#supported}

| Elenco | Lingue |
|---|---|
| **Alfabeto latino** | Francese, inglese, spagnolo, tedesco, portoghese brasiliano, italiano, turco, vietnamita, indonesiano, ceco, danese, croato, lituano, ungherese, olandese, norvegese, polacco, rumeno, finlandese, svedese |
| “**Altre lingue**” | Giapponese, cinese semplificato, cinese tradizionale, coreano, russo, ucraino, bulgaro, greco, hindi, thailandese |

Un membro che usa l'inglese britannico o lo spagnolo dell'America Latina riceve l'inglese o lo spagnolo.

Manca una lingua? [Suggeriscila o vota](https://suggestions.raidprotect.bot) per quelle già proposte.

## Domande frequenti {#faq}

### Come mettere RaidProtect in italiano?

In `/settings`, scheda “**Generale**”, clicca su “**Modifica**” accanto a “**Lingua**”, poi scegli l'italiano. Puoi anche scegliere la lingua durante l'installazione, con `/setup`.

### Perché il bot mi risponde in una lingua diversa da quella del server?

Le risposte private o temporanee sono mostrate nella lingua di chi usa il bot, non in quella del server. Solo i messaggi pubblici seguono la lingua scelta in `/settings`. Per scegliere la tua, usa [`/me`](#me).
