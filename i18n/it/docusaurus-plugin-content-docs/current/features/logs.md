---
title: "Log Discord: tieni traccia di tutto ciò che succede"
heading: "Log: sapere chi ha fatto cosa sul tuo server"
sidebar_label: Log del server
description: "Scopri chi ha eliminato un messaggio, creato un canale o cambiato un ruolo sul tuo server Discord: i log di RaidProtect annotano ogni azione e il suo autore."
keywords: ["cronologia messaggi", "messaggio eliminato", "messaggio modificato", "registro", "chi ha cancellato", "sorvegliare", "canale vocale"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Un messaggio è sparito, un canale ha cambiato nome, un membro ha perso il suo ruolo: chi è stato? I **log del server** di RaidProtect conservano traccia di ciò che succede sul tuo server Discord: chi ha creato un canale, cambiato un ruolo, eliminato un messaggio o disconnesso un membro da un vocale. Ogni log inizia con il suo autore («@modo ha creato il canale #generale.») e mostra il prima e il dopo di una modifica.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**A cosa serve:** sapere chi ha fatto cosa, e quando, sul tuo server.
- <BotIcon name="ChannelText" />**Come è organizzato:** i log sono suddivisi in 5 famiglie, e scegli un canale per ciascuna.
- <BotIcon name="Settings" />**Dove impostarlo:** <SettingsPath to={['Moderazione', 'Log del server']} />

</InBrief>

## <BotIcon name="Settings" />Configurare i log {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Moderazione**”.
3. Clicca su “**Configurare**” accanto a “**Log del server**”.
4. Scegli un canale per ogni famiglia. Il [formato dei log](#format) si imposta in alto nella stessa schermata.

Ogni famiglia riunisce più tipi di log. Apri una famiglia per impostarli uno per uno, con due elenchi:

- **Tipi inviati**: deseleziona un tipo per non inviarlo più da nessuna parte.
- **Tipi in un altro canale**: assegna un canale a parte a un tipo. Un tipo senza canale a parte segue il canale della sua famiglia.

Puoi usare **3 canali di log diversi**, oppure **15** con <PremiumTag />. Senza Premium, solo i primi 3 canali ricevono i log: gli altri sono messi in pausa e le loro impostazioni vengono conservate.

I log di RaidProtect stesso (canali “**Generale**”, “**Moderazione**” e “**Captcha**”) si impostano a parte, in <SettingsPath to={['Utilità', 'Log RaidProtect']} />. Sono spiegati con i [log di moderazione](./moderation.mdx#logs).

## <BotIcon name="Filter" />Famiglie di log {#families}

| Famiglia | Cosa viene registrato |
| --- | --- |
| **Tecnica (server, canali e ruoli)** | **Server:** le sue modifiche.<br />**Canali:** categorie, canali, canali vocali e thread creati, modificati o eliminati, permessi compresi. Thread raggiunti, abbandonati o da cui viene rimosso un membro. Nuovo ordine dei canali, con i canali spostati (15 al massimo).<br />**Ruoli e webhook:** le loro modifiche, e il nuovo ordine dei ruoli.<br />**Bot e integrazioni:** bot aggiunti o rimossi con il loro ruolo, integrazioni.<br />**AutoMod di Discord:** le sue regole, con le parole ed espressioni aggiunte o rimosse.<br />**Eventi programmati:** le loro modifiche, e i membri interessati <PremiumTag />. |
| **Membri** | Arrivi (con l'età dell'account) e uscite (con la data di arrivo e i ruoli), inviti creati o eliminati, regolamento accettato, ruoli aggiunti o rimossi, nickname, avatar, membri inattivi rimossi e boost. |
| **Messaggi** | Messaggi eliminati, con chi li ha eliminati, messaggi modificati, eliminazioni in massa, messaggi fissati o non più fissati. |
| **Vocale** <PremiumTag /> | Arrivi, uscite con la durata della sessione, cambi di canale, microfono, audio, videocamera e condivisione dello schermo. Le azioni dello staff (silenziare, disattivare l'audio, spostare, disconnettere) sono a parte, con il loro autore. Conferenze avviate, modificate o terminate, e membri che prendono la parola o alzano la mano. |
| **Emoji e reazioni** | Emoji, sticker e suoni della soundboard creati, modificati o eliminati. L'immagine dell'emoji appare accanto al log quando viene creata o modificata. Le reazioni aggiunte o rimosse <PremiumTag /> sono deselezionate per impostazione predefinita. |

### Cosa mostra un log {#content}

Un messaggio modificato mostra il prima e il dopo. Per un messaggio lungo, vengono mostrate solo le righe cambiate.

I membri menzionati in un log vengono mostrati con il loro nome, anche se non vedono il canale dei log o hanno appena lasciato il server. Non ricevono mai una notifica. Gli inviti vengono mostrati come codice, non come link cliccabile.

Quando l'autore di un'azione ha dato un **motivo** (visibile nel registro di controllo di Discord), compare nel log.

### Messaggi eliminati da RaidProtect {#raidprotect-deletions}

I messaggi eliminati da RaidProtect stesso (anti-spam, HoneyPot, anti-truffa, `/clear`) restano nei log del modulo interessato, senza doppioni. Quando RaidProtect elimina un messaggio senza sanzione, per esempio durante il [ritardo prima della sanzione dell'HoneyPot](./honeypot.md#grace), il log del messaggio eliminato termina con la causa: `Honeypot (periodo di tolleranza prima della sanzione)`.

## <BotIcon name="Custom" />Formato dei log {#format}

Scegli il formato in “**Formato dei log**”, in alto nella schermata dei log del server.

| Formato | Visualizzazione |
| --- | --- |
| **Predefinito** | L'ora, l'icona, le menzioni con il loro nome, poi il dettaglio. |
| **Riquadro** | Un riquadro colorato per log, con il suo titolo e il dettaglio. |
| **Compatto** <PremiumTag /> | Una riga per log: l'ora, l'icona e le menzioni. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Un server che perde il Premium torna al formato Predefinito. La sua scelta viene conservata per quando tornerà.

## <BotIcon name="Search" />Pulsanti dei log {#buttons}

A seconda del tipo di log, sotto compaiono dei pulsanti:

| Pulsante | Cosa fa |
| --- | --- |
| “**Vedi il canale**”, “**Vedi il messaggio**”, “**Vedi l'evento**”, “**Vedi l'emoji**” | Un link all'elemento interessato. |
| “**Ruolo**” | Apre la scheda [`/roleinfo`](./utilities.mdx#roleinfo) del ruolo. |
| “**Canale**” | Apre la scheda [`/channel info`](./utilities.mdx#channel-info) del canale o del thread. |
| “**Emoji**” | Apre la scheda [`/emojis info`](./utilities.mdx#emojis-info) dell'emoji. |
| “**Info membro**” | Apre la scheda di moderazione del membro ([`/modview`](./moderation.mdx)) in una finestra. Serve avere accesso al comando `/modview`. |

La finestra “**Info membro**” riprende i testi della scheda. Per ricevere la scheda intera in chat, con i suoi pulsanti, spunta “**Inviami la scheda completa, con le sue azioni**” in fondo alla finestra.

## <BotIcon name="Time" />Messaggi in memoria {#cache}

Per ritrovare il contenuto di un messaggio eliminato, RaidProtect conserva i messaggi recenti in memoria: **30 minuti** nella versione gratuita, **24 ore** con il [Premium](/premium). Attiva per questo la [cache dei messaggi](./utilities.mdx#message-cache) nella scheda “**Utilità**”. Lo è già se l'[anti-spam](./anti-spam.mdx) o le [segnalazioni](./reports.md) sono attivi. Oltre, il log indica che il contenuto non è stato conservato. La stessa durata vale per [`/snipe`](./moderation.mdx#snipe), la parte snipe di `/modview` e la casella “**Messaggi sul server**” delle [segnalazioni](./reports.md).

Con <PremiumTag />, anche gli allegati dei messaggi eliminati vengono copiati nel log: 10 MB per file, 100 MB per server. I più vecchi vengono sostituiti per primi.

## Domande frequenti {#faq}

### Come sapere chi ha eliminato un messaggio su Discord?

Nei [log del server](#config), scegli un canale per la famiglia “**Messaggi**”. Ogni messaggio eliminato vi viene annotato, con la persona che lo ha eliminato. Il suo contenuto è mostrato se la [cache dei messaggi](#cache) è attiva e se il messaggio ha meno di 30 minuti, o meno di 24 ore con il [Premium](/premium).

### Come attivare i log su un server Discord?

Esegui `/settings`, apri la scheda “**Moderazione**”, poi clicca su “**Configurare**” accanto a “**Log del server**”. Scegli poi un canale per ogni famiglia di log.

### Perché il contenuto di un messaggio eliminato non compare nei log?

O la [cache dei messaggi](#cache) era disattivata, o il messaggio era troppo vecchio: RaidProtect li conserva 30 minuti, o 24 ore con il [Premium](/premium). Il log indica allora che il suo contenuto non è stato conservato.

### Come sapere chi ha disconnesso un membro da un canale vocale?

La famiglia “**Vocale**”, riservata al [Premium](/premium), annota le azioni dello staff con il loro autore: silenziare, disattivare l'audio, spostare o disconnettere un membro.

### I log Discord di RaidProtect sono gratuiti?

Sì, con 3 canali di log diversi e 30 minuti di messaggi in memoria. Il [Premium](/premium) passa a 15 canali e 24 ore, e aggiunge i log vocali, le reazioni, il formato Compatto e la copia degli allegati eliminati.
