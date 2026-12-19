---
title: Backup
description: "I backup di RaidProtect salvano la struttura del tuo server Discord (canali, ruoli, permessi, impostazioni, emoji) e la ripristinano in pochi clic dopo un raid o un errore."
---

Un **backup** salva la struttura del tuo server in un dato momento: categorie, canali, ruoli, permessi dei canali, impostazioni del server, emoji, sticker e suoni. Dopo un raid, un account dello staff hackerato o un errore di manipolazione, lo ripristini da Discord: RaidProtect ricrea ciò che manca, oppure riporta tutto il server com'era.

## ⚙️ Aprire i backup {#open}

1. Esegui il comando `/backup`, oppure il [comando `/settings`](../setup.md#settings) e poi la scheda “**Utilità**”.
2. In `/settings`, clicca su “**Configurare**” accanto a “**Backup**”.

Il menu elenca i backup del server, con il nome di ciascuno, la data, il numero di canali e di ruoli, l'identificatore (come `b_4J3`) e la persona che lo ha creato. Un'icona segue il nome di un backup quando il server è cambiato da allora. Il menu indica anche [chi può ripristinare](#access) e la [cronologia dei ripristini](#history).

Creare e rinominare un backup richiede il permesso “**Amministratore**”. Eliminarlo è riservato a chi può [ripristinarlo](#access).

## 💾 Creare un backup {#create}

1. In `/backup`, clicca su “**Creare**”.
2. Dagli un nome, oppure lascia il campo vuoto per chiamarlo “Backup”: la data compare sempre accanto.

Un backup viene conservato finché non lo elimini.

**Limiti:** 1 backup senza Premium, 5 con il [Premium](/it/premium). Raggiunto il limite, elimina un backup per crearne un altro.

| Salvato in un backup | Non salvato |
| --- | --- |
| Categorie e canali, con i loro permessi (override) | I messaggi |
| Ruoli, con i loro permessi e il loro ordine | I membri e i loro ruoli |
| Impostazioni del server (nome, notifiche, canali di sistema...) | La proprietà del server |
| Emoji, sticker e suoni | I file che Discord non conserva più |

RaidProtect non copia le immagini: un'emoji, uno sticker, un suono o l'icona del server tornano finché Discord conserva il file originale. In caso contrario, il risultato del ripristino lo segnala.

## 🔎 Il dettaglio di un backup {#card}

Clicca su “**Aprire**” accanto a un backup per vedere la data, la persona che lo ha creato e il contenuto (categorie, canali, ruoli).

La parte “**Da questo backup**” conta ciò che è cambiato sul server da allora: canali e ruoli creati, eliminati o modificati, impostazioni del server modificate, ordine dei canali o dei ruoli cambiato, emoji, sticker e suoni modificati.

Tre pulsanti:

- “**Ripristinare**” apre l'[anteprima del ripristino](#restore), in modalità “**Ricrea e ripristina**”. Un membro che non può ripristinare vede il motivo sopra il backup, e il pulsante è disattivato.
- “**Rinominare**” ne cambia il nome.
- “**Eliminare**” lo rimuove, dopo una conferma. Un backup eliminato non si recupera. Solo chi può ripristinare ha questo pulsante.

## ♻️ Ripristinare un backup {#restore}

Un ripristino inizia sempre con un'**anteprima**: RaidProtect confronta il server con il backup ed elenca ciò che farà, senza modificare nulla.

### Tre modalità {#modes}

Scegli la modalità nel menu “**Modalità**” dell'anteprima:

| Modalità | Cosa fa RaidProtect |
| --- | --- |
| **Ricreare ciò che manca** | Ricrea le categorie, i canali, i ruoli, le emoji, gli sticker e i suoni eliminati. Nulla viene eliminato o rinominato: ciò che è stato creato dopo il backup viene conservato. |
| **Ricrea e ripristina** | Ricrea ciò che manca e rimette ciò che esiste come nel backup: nomi, permessi, ordine dei canali e dei ruoli, impostazioni del server. Nulla viene eliminato. |
| **Sostituire il server** | Allinea il server al backup: ricrea ciò che manca, ripristina ciò che è stato modificato, elimina ciò che è stato creato da allora e ristabilisce l'ordine dei canali e dei ruoli. Tornano anche l'icona, il banner e le immagini del server. |

Per sostituire il server, riscrivi il suo nome, poi clicca su “**Confermare**”, oppure su “**Mantieni il server così com'è**” per rinunciare.

:::danger
Una sostituzione non si annulla. Un canale eliminato perde i suoi messaggi, e un ruolo eliminato viene tolto ai suoi membri.
:::

### Ripristinare solo una parte {#partial}

Nell'anteprima, il menu “**Elementi**” limita il ripristino ai ruoli, canali e categorie che scegli. Un canale porta con sé la sua categoria. Il resto del server non viene toccato.

Le emoji, gli sticker, i suoni e le immagini del server tornano solo con un ripristino completo.

### Cosa segnala l'anteprima {#blocked}

Prima di avviare qualsiasi cosa, l'anteprima dice ciò che non si potrà fare:

- un ruolo posto sopra il ruolo di RaidProtect non può essere ricreato, modificato né eliminato. Sposta in alto il ruolo di RaidProtect, poi clicca su “**Aggiornare**”;
- un ruolo posto sopra il tuo ruolo più alto non può essere ricreato, modificato né eliminato da te. Può farlo il proprietario del server, o un membro posto più in alto;
- i ruoli di RaidProtect mantengono i loro permessi attuali e non vengono mai eliminati;
- il ruolo di un bot, di un'integrazione o dei boost non viene ricreato: solo Discord lo crea;
- un server community mantiene sempre il suo canale delle regole e quello degli aggiornamenti;
- RaidProtect non concede un permesso che non ha esso stesso, e non toglie un permesso che non ha;
- se dei canali impostano “**Gestisci permessi**” nei loro override, RaidProtect ha bisogno del permesso “**Amministratore**”: Discord lo consente solo a un amministratore. Assegnalo al ruolo di RaidProtect in Impostazioni server > Ruoli, poi riavvia l'anteprima.

L'anteprima avvisa anche quando un ruolo ricreato o modificato sta per ricevere permessi pericolosi, e soprattutto quando a riceverli sono **tutti i membri del server** (@everyone). Continua solo se sai da dove vengono questi permessi.

Dice anche quando un canale ricreato sarà vuoto e quali impostazioni di RaidProtect seguiranno ciò che viene ricreato.

### Le impostazioni di RaidProtect seguono {#rewire}

Quando un canale o un ruolo usato da RaidProtect viene ricreato, l'impostazione che lo puntava passa alla versione ricreata: ruolo di jail o di mute delle [sanzioni](./sanctions.mdx), canali dei [log](./logs.md), canale e ruolo del [captcha](./captcha.md), ruoli e canali ignorati dall'[anti-spam](./anti-spam.mdx) e dall'[automod](./automod.md), e le altre. Il risultato indica quante impostazioni hanno seguito.

Se il canale del captcha era sparito, il captcha è stato disattivato: riattivalo in `/settings`.

### Durante il ripristino {#progress}

RaidProtect fa circa una modifica al secondo, passo dopo passo: ruoli, categorie e canali, permessi dei canali, ordine, impostazioni del server, poi emoji, sticker e suoni. Il ripristino continua se chiudi il messaggio. Il riepilogo arriva nel messaggio (14 minuti al massimo) e nel canale dei [log di RaidProtect](./moderation.mdx#logs), con il dettaglio di ciò che è stato fatto: ruoli e canali ricreati, ripristinati o eliminati, ordine ristabilito...

- “**Annullare il ripristino**” lo interrompe. Ciò che è già fatto resta.
- Un solo ripristino alla volta per server.
- I ripristini passano in una coda comune, dove i server Premium hanno la precedenza.
- Senza Premium, un ripristino ogni 10 minuti. Con il [Premium](/it/premium), nessuna attesa.

Se Discord rifiuta più modifiche di seguito (un permesso tolto a RaidProtect, per esempio), il ripristino si ferma. Il risultato elenca i fallimenti e il loro motivo: correggi ciò che blocca, poi rilancia l'anteprima per ritrovare ciò che resta.

## 🔐 Chi può ripristinare {#access}

Un ripristino ricrea, modifica o elimina canali e ruoli. Per impostazione predefinita, **solo il proprietario del server** può avviarne uno.

Il proprietario può aprirlo agli amministratori da “**Chi può ripristinare**”, in `/backup`:

| Scelta | Chi ripristina |
| --- | --- |
| **Solo il proprietario** | Nessun altro oltre al proprietario. È l'impostazione predefinita. |
| **Gli amministratori** | Il proprietario e tutti gli amministratori del server. |

:::warning
Un account amministratore hackerato potrebbe sostituire il server con un backup. Apri il ripristino solo ad amministratori di fiducia.
:::

Chi può ripristinare un backup è anche l'unico a poterlo eliminare.

## 📜 Cronologia dei ripristini {#history}

Il pulsante “**Cronologia**” di `/backup` mostra gli ultimi 10 ripristini del server, dal più recente al più vecchio: il backup e la modalità usati, il numero di modifiche fatte e di fallimenti, la persona che lo ha avviato e quando.

Ogni ripristino ha un identificatore (come `r_8KQ2ZD`), ripreso nel motivo delle modifiche del registro di controllo di Discord.

I [log del server](./logs.md) annotano ogni backup creato o eliminato. I ripristini vanno nel canale dei [log di RaidProtect](./moderation.mdx#logs).
