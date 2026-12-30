---
title: "Bloccare un canale Discord: /lock e /unlock"
heading: "Bloccare un canale o una categoria"
sidebar_label: Blocco dei canali
description: "Blocca un canale Discord o un'intera categoria con /lock: nessuno può più scrivere, per il tempo che scegli o fino a /unlock."
keywords: ["impedire di scrivere", "bloccare un canale", "chiudere un canale", "lock", "unlock", "sola lettura"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : masquée pour le moment */}

Una discussione che degenera, spam, un annuncio da lasciare in vista? Con `/lock` blocchi un canale Discord: i membri possono ancora leggerlo, ma non più scriverci. Si riapre con `/unlock`, oppure da solo dopo il tempo che scegli.

<InBrief>

- <BotIcon name="Locking" />**A cosa serve:** impedire ai membri di scrivere in un canale o in una categoria, il tempo di far tornare la calma.
- <BotIcon name="Time" />**Per impostazione predefinita:** il canale resta bloccato fino a `/unlock`, a meno che tu non indichi una durata.
- <BotIcon name="SupportsCommand" />**I comandi:** `/lock` e `/unlock`

</InBrief>

## <BotIcon name="Locking" />Bloccare un canale {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect toglie al ruolo `@everyone` il permesso di inviare messaggi nel canale e nei suoi thread.

- **`[#channel]`**: la menzione o l'[ID](../guides/id.mdx) del canale. Senza canale, blocchiamo quello in cui esegui il comando.
- **`[duration]`**: il canale si [sblocca da solo](#lock-duration) dopo questo tempo.
- **`[reason]`**: perché il canale è bloccato (*pulizia della chat*, *annuncio importante*…).
- **`--silent`**: nel canale non viene annunciato nulla, solo tu ricevi la conferma.

Il comando accetta canali testuali, di annunci, vocali, forum, media, stage e le categorie, ma non i thread. Lo stesso canale può essere bloccato una sola volta ogni 10 minuti.

:::warning
`/lock` agisce solo su `@everyone`. Se un ruolo che hanno tutti ha il permesso esplicito di scrivere in quel canale, i suoi membri potranno continuare a discutere: togli a quel ruolo questo permesso.

Per i ruoli del tuo team, invece, questo permesso è utile: lo staff mantiene la parola durante un `/lock`. L'[audit](./audit.md) non lo segnala più come ridondante.
:::

### Blocco temporaneo {#lock-duration}

Aggiungi una `[duration]`, ad esempio `15m`, `1h` o `2d`, e RaidProtect **sblocca il canale automaticamente**. Non devi pensarci. La durata non può superare la durata massima di una sanzione.

### Bloccare una categoria {#lock-category}

Indica una categoria al posto del canale: tutti i suoi canali visibili (thread esclusi) vengono bloccati in un colpo solo, e `/unlock` sulla categoria li sblocca insieme.

Un canale già chiuso alla scrittura (regole, annunci) viene lasciato com'è, sia al blocco sia allo sblocco. Quando un blocco temporaneo di categoria scade, una sola riga di log indica la categoria e il numero di canali sbloccati.

## <BotIcon name="Key" />Sbloccare un canale {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect ripristina per `@everyone` i permessi di invio messaggi com'erano prima del blocco. Puoi indicare un `[reason]` (*discussione riaperta*, *annuncio terminato*…). Con `--silent`, nel canale non viene annunciato nulla.

`/lock` e `/unlock` sono [utilizzabili anche tramite prefisso](../guides/prefix.md). Per modificare i permessi del canale, RaidProtect ha bisogno di “**Gestire i canali**” e “**Gestire i ruoli**”.

## <BotIcon name="Settings" />Mostrare un lucchetto nel nome del canale {#config}

Con questa opzione, `/lock` rinomina il canale in `🔒-nome-del-canale` e `/unlock` toglie il lucchetto. I tuoi membri vedono lo stato del canale direttamente nell'elenco. È **disattivata per impostazione predefinita**.

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Utilità**”.
3. Clicca su “**Attivare**” (o “**Disattivare**”) accanto a “**Blocco canale**”.

<Settings start="home:utilities" />

La ridenominazione richiede il permesso “**Gestire i canali**”.

## Domande frequenti {#faq}

### Come si blocca un canale su Discord?

Scrivi `/lock` nel canale da chiudere, oppure `/lock #canale` da un altro canale. I membri non possono più scriverci finché non esegui `/unlock`. Serve il permesso “**Gestire i messaggi**”.

### Come bloccare un canale Discord temporaneamente?

Aggiungi una durata al comando, ad esempio `/lock #generale 1h`. RaidProtect sblocca il canale da solo alla fine.

### Si può bloccare un canale diverso da quello in cui ci si trova?

Sì, indica il canale come primo argomento: `/lock #generale 30m Raid in corso`.

### Come bloccare più canali contemporaneamente?

Mettili in una categoria e blocca la categoria con `/lock`: tutti i suoi canali visibili vengono bloccati in un colpo solo. Per togliere la parola a tutto il server durante un attacco, porta invece il [DISCON](./discon.md) al livello 1.

### Perché alcuni membri possono ancora scrivere in un canale bloccato?

Il blocco toglie la parola solo al ruolo `@everyone`. Un ruolo che ha un permesso esplicito di scrivere in quel canale lo mantiene.

### Come aggiungere un lucchetto al nome dei canali bloccati?

In `/settings`, scheda Utilità, attiva “Blocco canale”. L'opzione è disattivata per impostazione predefinita.
