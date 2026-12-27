---
title: "Backup del server Discord: creare e ripristinare"
heading: "Backup: ripristinare il tuo server dopo un problema"
sidebar_label: Backup
description: "Fai il backup del tuo server Discord con RaidProtect (canali, ruoli, permessi), ripristinalo dopo un raid e annulla le modifiche di un membro in pochi clic."
keywords: ["backup", "ripristinare il server", "recuperare canale eliminato", "canali cancellati", "nuke", "server distrutto", "moderatore traditore", "copiare un server", "annullare"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Un raid, un [account dello staff violato](/learn/hacked-account) o un errore di manovra? Con il backup di RaidProtect rimetti il tuo server Discord com'era prima, senza rifare tutto a mano.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**A cosa serve:** ritrovare i tuoi canali, i tuoi ruoli e i loro permessi dopo un raid o un errore.
- <BotIcon name="Time" />**Predefinito:** un backup automatico ti permette di tornare indietro fino a 2 giorni. Parte al tuo primo `/backup`.
- <BotIcon name="Settings" />**Dove trovarlo:** `/backup`, oppure <SettingsPath to={['Utilità', 'Backup']} />

</InBrief>

| La tua situazione | Cosa fare |
| --- | --- |
| Un membro ha [rotto tutto](/learn/discord-nuke), o un canale è stato eliminato per errore | [Torna indietro](#undo): solo le modifiche scelte vengono annullate. |
| Tutto il server è colpito | [Ripristina un backup](#restore): il server torna allo stato di un giorno preciso. |
| Prepari un grosso cambiamento | [Crea un backup](#create) prima di iniziare. |

## <BotIcon name="Info" />Come funziona? {#working}

RaidProtect conserva due cose per te:

- **Lo stato del server** di 2 giorni fa: è il [backup automatico](#automatic). Parte al tuo primo `/backup`.
- **Ogni modifica fatta da allora**, con il suo autore e la sua data: è ciò che permette di [tornare indietro](#undo). Non c'è nulla da attivare.

Puoi aggiungere i tuoi backup. RaidProtect non ripristina mai nulla da solo: un'**anteprima** mostra cosa cambierà, e nulla si muove finché non hai confermato.

<Command name="/backup" />

Tutto avviene in questo comando. Clicca sui pulsanti per provare:

<Settings start="backup" />

## <BotIcon name="Backup" />Creare un backup {#create}

1. In `/backup`, clicca su “**Crea**”.
2. Dagli un nome, poi invia.

Viene conservato finché non lo elimini. Hai diritto a **1 backup**, oppure **5** con <PremiumTag />.

| Salvato | Non salvato |
| --- | --- |
| Categorie, canali e i loro permessi | I messaggi |
| Ruoli, i loro permessi e il loro ordine | I membri e i loro ruoli |
| Impostazioni del server | |
| Emoji, sticker e suoni | |

### Il dettaglio di un backup {#card}

Clicca su “**Apri**” per vedere cosa contiene un backup, e cosa è cambiato sul server da allora. Il menu “**…**” permette di rinominarlo o eliminarlo.

## <BotIcon name="Time" />Il backup automatico {#automatic}

Ce n'è uno per server. Avanza ogni giorno, così hai sempre uno stato recente a portata di mano, anche se non hai mai creato un backup.

**Apri `/backup` una volta, subito**: è ciò che lo fa partire.

| | Senza Premium | <PremiumTag /> |
| --- | --- | --- |
| Puoi tornare indietro fino a | 2 giorni | 30 giorni |

- Non conta nel tuo limite di backup.
- Se RaidProtect viene espulso durante un raid, lo ritrovi reinvitandolo. Funziona solo se `/backup` era già stato aperto una volta.
- Aperto per la prima volta dopo un raid, mostra comunque il server di prima delle modifiche degli ultimi 2 giorni (30 con il Premium).

<details>
<summary>Perché il menu mostra “In preparazione”?</summary>

RaidProtect sta leggendo il tuo server, subito dopo la prima apertura di `/backup`. Aspetta qualche istante, poi riapri il menu.

</details>

## <BotIcon name="Rollback" />Tornare indietro {#undo}

Il ritorno indietro annulla **solo le modifiche che scegli**. Il resto del server non si muove.

1. In `/backup`, apri il “**Backup automatico**”.
2. Se serve, filtra per membro, per periodo o per tipo, poi clicca su “**Vedi le modifiche**”.
3. Seleziona le modifiche da annullare. Con un filtro, lo sono già.
4. Clicca su “**Vedi l'anteprima**” per controllare cosa cambierà.
5. Clicca su “**Torna indietro**”.

<Settings start="backupAuto" />

### Dopo un account hackerato {#undo-member}

1. **Togli i permessi al membro, oppure bannalo.** Altrimenti può ricominciare mentre RaidProtect ripara.
2. In “**Filtra per membro**”, scegli il suo account.
3. In “**Filtra per periodo**”, indica quando è iniziato tutto.

Tutto ciò che ha cambiato da allora è già spuntato: resta solo da controllare l'anteprima.

### I filtri {#undo-filters}

I tre filtri si combinano. Per un periodo preciso, clicca su “**Scegli delle date…**” e scrivi per esempio `14/12 18:00` o `3 ore fa`.

Un ritorno indietro annulla **al massimo 500 modifiche**. Oltre, lanciane un secondo, oppure [ripristina un backup](#restore).

### Cosa si annulla {#undo-kinds}

| Si annulla | Non si annulla |
| --- | --- |
| Canali, categorie e ruoli creati, eliminati o modificati | Messaggi eliminati |
| Impostazioni del server | Membri espulsi o bannati |
| Emoji, sticker, suoni, webhook ed eventi | Bot e integrazioni rimossi |
| Ruoli dati o tolti a un membro, nickname | Inviti, thread e regole AutoMod eliminati |
| Bot, inviti, thread e regole AutoMod aggiunti | |

:::warning
Un canale ricreato torna **senza i suoi messaggi**. Un [webhook](/learn/discord-webhook) ricreato cambia indirizzo: sostituisci il vecchio ovunque lo usavi.
:::

<details>
<summary>Una modifica selezionata non è nell'anteprima?</summary>

L'anteprima dice quante modifiche vengono lasciate da parte, e perché:

- il server è già com'era prima;
- il canale o il ruolo modificato non esiste più: spunta anche la sua eliminazione per ritrovarlo;
- il ruolo è sopra quello di RaidProtect: alza il ruolo di RaidProtect, poi clicca su “**Aggiorna**”;
- mancano delle informazioni per annullarla.

</details>

<details>
<summary>L'elenco delle modifiche è vuoto?</summary>

RaidProtect legge le modifiche nel registro delle azioni di Discord: gli serve il permesso “**Vedere i log di audit**”. Non hai bisogno di attivare i [log](./logs.md).

</details>

## <BotIcon name="Refresh" />Ripristinare un backup {#restore}

1. In `/backup`, clicca su “**Apri**” accanto a un backup, poi su “**Ripristina**”.
2. Scegli una [modalità](#modes).
3. Leggi l'anteprima, poi conferma.

<Settings start="backupRestore" />

### Quale modalità scegliere? {#modes}

| Modalità | Ricrea ciò che manca | Rimette ciò che è cambiato | Elimina ciò che è nuovo |
| --- | :---: | :---: | :---: |
| **Ricrea ciò che manca** | Sì | No | No |
| **Ricrea e ripristina** | Sì | Sì | No |
| **Sostituisci il server** | Sì | Sì | Sì |

Nel dubbio, tieni “**Ricrea e ripristina**”: non viene eliminato nulla.

:::danger
“**Sostituisci il server**” non si annulla. Un canale eliminato perde i suoi messaggi, e un ruolo eliminato viene tolto ai suoi membri. RaidProtect ti chiede quindi di ricopiare il nome del server prima di iniziare.
:::

### Ripristinare solo una parte {#partial}

Nell'anteprima, il menu “**Elementi**” permette di scegliere solo alcuni ruoli, canali o categorie. Le emoji, gli sticker, i suoni e le immagini del server tornano solo con un ripristino completo.

<details>
<summary>L'anteprima dice che un elemento non può essere ripristinato?</summary>

| Cosa blocca | Cosa fare |
| --- | --- |
| Il ruolo è sopra quello di RaidProtect | Alza il ruolo di RaidProtect, poi clicca su “**Aggiornare**”. |
| Il ruolo è sopra il tuo | Chiedi al proprietario, o a un membro posto più in alto. |
| RaidProtect non ha il permesso da ridare | Dallo al ruolo di RaidProtect. |
| Un canale imposta “**Gestire i permessi**” | Dai il permesso “**Amministratore**” a RaidProtect: Discord lo richiede. |
| È il ruolo di un bot o dei boost | Niente: solo Discord può ricrearlo. |

RaidProtect non elimina mai i propri ruoli, né il canale delle regole e quello degli aggiornamenti di un server community.

</details>

<details>
<summary>L'anteprima parla di permessi pericolosi?</summary>

Un ruolo sta per ricevere permessi sensibili, a volte anche **tutti i membri del server** (`@everyone`). Continua solo se sai da dove vengono.

</details>

<details>
<summary>Un'emoji o un'immagine non è tornata?</summary>

RaidProtect non copia le immagini. Tornano finché Discord conserva il file originale. Altrimenti, il risultato te lo dice.

</details>

## <BotIcon name="Activity" />Durante l'operazione {#progress}

RaidProtect fa le modifiche una alla volta. Puoi chiudere il messaggio: tutto continua, e il riepilogo arriva nei [log di RaidProtect](./moderation.mdx#logs). Puoi anche annullare, ma ciò che è già stato fatto resta.

<details>
<summary>Perché non parte subito?</summary>

Una sola operazione alla volta gira per server, e una coda d'attesa è condivisa tra tutti i server. Anche un server che ha già fatto molte modifiche in un'ora aspetta un po': la schermata indica l'ora di partenza, e tutto parte senza di te. I server [Premium](/premium) passano avanti e vanno più veloci.

</details>

<details>
<summary>Ci sono errori nel risultato?</summary>

Il risultato indica il motivo di ogni errore. Correggi ciò che blocca, poi rilancia l'anteprima: mostra solo ciò che resta da fare.

</details>

### Le tue impostazioni RaidProtect seguono {#rewire}

Un canale di log o un ruolo di jail eliminato, poi ricreato? RaidProtect usa la nuova versione, senza nulla da impostare. Unica eccezione: se il canale del [captcha](./captcha.md) era scomparso, riattiva il captcha in `/settings`.

## <BotIcon name="Key" />Chi può ripristinare? {#access}

Per impostazione predefinita, **solo il proprietario del server** può ripristinare, tornare indietro o eliminare un backup. Può autorizzare tutti gli amministratori in `/backup` > “**Chi può ripristinare**”.

Gli amministratori possono sempre creare un backup e vedere l'elenco delle modifiche.

:::warning
Un account amministratore hackerato potrebbe sostituire tutto il server. Apri il ripristino solo se ti fidi di ogni amministratore.
:::

## <BotIcon name="AuditLogs" />Cronologia {#history}

Il pulsante “**Cronologia**” di `/backup` mostra gli ultimi 10 ripristini e ritorni indietro: chi, quando e il risultato. Anche i [log del server](./logs.md) registrano ogni backup creato o eliminato.

## Domande frequenti {#faq}

### Come recuperare un canale Discord eliminato?

Usa `/backup` e apri il “**Backup automatico**”. Clicca su “**Vedi le modifiche**”, spunta l'eliminazione del canale, controlla l'anteprima, poi clicca su “**Torna indietro**”. Il canale viene ricreato con i suoi permessi, ma senza i suoi messaggi. Puoi tornare indietro fino a 2 giorni, 30 con il [Premium](/premium). Per impostazione predefinita, [solo il proprietario del server](#access) può farlo.

### Si possono recuperare i messaggi di un canale Discord eliminato?

No. Un backup contiene i canali, i ruoli, i permessi e le impostazioni del server, mai i messaggi. Un canale ricreato torna vuoto.

### Come fare il backup del proprio server Discord?

Usa `/backup`, clicca su “**Crea**”, dai un nome al backup, poi invia. Viene conservato finché non lo elimini. Inoltre, RaidProtect aggiorna un backup automatico ogni giorno, non appena hai aperto `/backup` una volta.

### Cosa fare se un account dello staff è stato violato?

Togli prima i permessi al membro, oppure bannalo. In `/backup`, apri poi il “**Backup automatico**” e filtra le modifiche su quel membro: puoi [annullare tutto ciò che ha cambiato](#undo-member) senza toccare il resto del server.

### Il backup del server è gratuito?

Sì. Hai diritto a 1 backup creato da te, oltre al backup automatico che arriva fino a 2 giorni indietro. Con il [Premium](/premium) passi a 5 backup e a 30 giorni, e le tue operazioni passano avanti nella coda d'attesa.
