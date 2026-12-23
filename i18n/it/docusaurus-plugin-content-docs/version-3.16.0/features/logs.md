---
title: Log del server
description: "I log di RaidProtect tengono traccia di tutto ciò che succede sul tuo server Discord: canali, ruoli, membri, messaggi, vocale, emoji e reazioni, con l'autore di ogni azione."
---

I **log del server** tengono traccia di ciò che succede sul tuo server: chi ha creato un canale, modificato un ruolo, eliminato un messaggio o disconnesso un membro da un canale vocale. Ogni log inizia con il suo autore (“@moderatore ha creato il canale #generale.”) e mostra il prima e il dopo di una modifica.

## ⚙️ Configurare i log {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Moderazione**”.
3. Clicca su “**Configurare**” accanto a “**Log del server**”.
4. Scegli un canale per ogni famiglia. Il [formato dei log](#format) si imposta in alto nella stessa schermata.

Apri una famiglia per impostare i suoi tipi, con due elenchi:

- **Tipi inviati**: deseleziona un tipo per non inviarlo più da nessuna parte.
- **Tipi in un altro canale**: assegna un canale a parte a un tipo. Un tipo senza canale a parte segue il canale della sua famiglia.

**Limiti:** 3 canali di log diversi nella versione gratuita, 15 con il [Premium](/it/premium). Senza Premium, solo i primi 3 canali ricevono i log: gli altri vengono messi in pausa e le loro impostazioni vengono conservate.

I log di RaidProtect stesso (canali “**Generale**”, “**Moderazione**” e “**Captcha**”) si impostano a parte, nella scheda “**Utilità**” > “**Log RaidProtect**”: vedi i [log di moderazione](./moderation.mdx#logs).

## 📚 Famiglie di log {#families}

| Famiglia | Cosa viene registrato |
| --- | --- |
| **Tecnica (server, canali e ruoli)** | Modifiche del server. Categorie, canali, canali vocali e thread creati, modificati, eliminati, raggiunti, abbandonati o da cui viene rimosso un membro, permessi compresi, e nuovo ordine dei canali (con i canali spostati, 15 al massimo). Ruoli (e il loro nuovo ordine) e webhook. Bot aggiunti o rimossi con il loro ruolo, integrazioni, regole AutoMod di Discord (con le parole e le espressioni aggiunte o rimosse) ed eventi programmati. I membri interessati a un evento sono riservati al [Premium](/it/premium). |
| **Membri** | Arrivi (con l'età dell'account) e uscite (con la data di arrivo e i ruoli), inviti creati o eliminati, regolamento accettato, ruoli aggiunti o rimossi, nickname, avatar, membri inattivi rimossi e boost. |
| **Messaggi** | Messaggi eliminati, con chi li ha eliminati, messaggi modificati, eliminazioni in massa, messaggi fissati o non più fissati. |
| **Vocale** <span className="badge-premium">Premium</span> | Arrivi, uscite con la durata della sessione, cambi di canale, microfono, audio, videocamera e condivisione dello schermo. Le azioni del team (silenziare, disattivare l'audio, spostare, disconnettere) sono a parte, con il loro autore. Stage avviati, modificati o terminati, e membri che prendono la parola o alzano la mano. |
| **Emoji e reazioni** | Emoji, sticker e suoni della soundboard creati, modificati o eliminati. L'immagine dell'emoji appare accanto al log quando viene creata o modificata. Le reazioni aggiunte o rimosse sono riservate al [Premium](/it/premium) e deselezionate per impostazione predefinita. |

Un messaggio modificato mostra il prima e il dopo. Per un messaggio lungo, vengono mostrate solo le righe cambiate.

I membri menzionati in un log vengono mostrati con il loro nome, anche se non vedono il canale dei log o hanno appena lasciato il server. Non ricevono mai una notifica. Gli inviti vengono mostrati come codice, non come link cliccabile.

Quando l'autore di un'azione ha indicato un **motivo** (visibile nel registro di controllo di Discord), questo appare nel log. I log legati a un ruolo hanno un pulsante “**Ruolo**” che apre la sua scheda [`/roleinfo`](./utilities.mdx#roleinfo), quelli legati a un canale o a un thread un pulsante “**Canale**” verso [`/channel info`](./utilities.mdx#channel-info), e quelli legati a un'emoji un pulsante “**Emoji**” verso [`/emojis info`](./utilities.mdx#emojis-info).

I messaggi eliminati da RaidProtect stesso (anti-spam, HoneyPot, anti-truffa, `/clear`) restano nei log del modulo interessato, senza doppioni. Quando RaidProtect elimina un messaggio senza sanzione, durante il [ritardo prima della sanzione dell'HoneyPot](./honeypot.md#grace) per esempio, il log del messaggio eliminato termina con la causa: `Honeypot (periodo di tolleranza prima della sanzione)`.

## 🎨 Formato dei log {#format}

Scegli il formato in “**Formato dei log**”, in alto nella schermata dei log del server.

| Formato | Visualizzazione |
| --- | --- |
| **Predefinito** | L'ora, l'icona, le menzioni con il loro nome, poi il dettaglio. |
| **Riquadro** | Un riquadro colorato per log, con il suo titolo e il dettaglio. |
| **Compatto** <span className="badge-premium">Premium</span> | Una riga per log: l'ora, l'icona e le menzioni. |

Un server che perde il Premium torna al formato Predefinito. La sua scelta viene conservata per quando tornerà.

## 🔘 Pulsanti dei log {#buttons}

A seconda del tipo di log, vengono aggiunti dei pulsanti: “**Vedi il canale**”, “**Vedi il messaggio**”, “**Vedi l'evento**”, “**Vedi l'emoji**” (link) e “**Info membro**”. “**Info membro**” apre la scheda di moderazione del membro ([`/modview`](./moderation.mdx)) in una finestra che ne riprende i testi; la casella “**Inviami la scheda completa, con le sue azioni**”, in fondo alla finestra, rimanda l'intera scheda nella chat, con i suoi pulsanti. Serve avere accesso al comando `/modview`.

## 💾 Messaggi in memoria {#cache}

Per ritrovare il contenuto di un messaggio eliminato, RaidProtect conserva i messaggi recenti in memoria: **30 minuti** nella versione gratuita, **24 ore** con il [Premium](/it/premium). Oltre questo limite, il log indica che il contenuto non è stato conservato. La stessa finestra vale per [`/snipe`](./moderation.mdx#snipe), la parte snipe di `/modview` e la casella “**Messaggi sul server**” delle [segnalazioni](./reports.md).

Con il Premium, anche gli allegati dei messaggi eliminati vengono copiati nel log (10 MB per file, 100 MB per server, i più vecchi vengono sostituiti per primi).
