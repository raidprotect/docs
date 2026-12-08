---
title: Inviti
description: "Il comando /invites di RaidProtect mostra gli inviti del tuo server Discord rispetto al limite di 1.000, con le loro statistiche, e crea inviti avanzati."
---

Discord non accetta più di **1.000 inviti** per server: raggiunto questo numero, nessuno può più crearne, né i tuoi membri né i tuoi partner. Il comando `/invites` ti mostra a che punto è il tuo server, chi crea gli inviti e quali servono davvero, e crea inviti con impostazioni che Discord non propone nella sua interfaccia.

Usa il comando: ```/invites```

La risposta è effimera: la vedi solo tu, e non vi viene menzionato nessuno. Il comando richiede per impostazione predefinita il permesso **Gestire il server**, e anche RaidProtect ne ha bisogno per leggere gli inviti.

## 📊 Statistiche degli inviti {#stats}

Il pannello “**Inviti del server**” mostra il numero di inviti del server su 1.000. Quando il server si avvicina al limite, o lo ha raggiunto, un riquadro lo segnala e ricorda di eliminare gli inviti inutili in Impostazioni server > Inviti.

Sotto, la sezione “**Statistiche**” riporta nel dettaglio:

| Statistica | Cosa mostra |
|---|---|
| “**Scadenza**” | La quota di inviti senza scadenza, in un indicatore, il numero di inviti con e senza scadenza, e quanti scadono entro 24 ore. |
| “**Utilizzi**” | La quota di inviti già usati, in un indicatore, il totale degli utilizzi e il numero di inviti mai usati. |
| “**I più usati**” | I 3 inviti più usati, con il loro numero di utilizzi e il loro creatore. |
| “**Creatori principali**” | I 3 membri che hanno fatto arrivare più persone. Ogni riga riporta le due cifre: in grassetto quella della classifica, tra parentesi l'altra. Il pulsante accanto al titolo ordina “**Per persone invitate**” *(predefinito, la somma degli utilizzi dei loro inviti)* oppure “**Per inviti**” creati. |

### Grafico su 15 giorni {#chart}

Un grafico mostra gli inviti creati ogni giorno negli ultimi 15 giorni, con il totale, il periodo e il giorno del picco. Viene letto nel registro di controllo di Discord, quindi contano anche gli inviti eliminati nel frattempo. Senza il permesso **Visualizza registro audit**, RaidProtect vede solo gli inviti ancora attivi, e il grafico lo indica.

:::tip
Molti inviti senza scadenza e mai usati? Sono loro a riempire il limite. Eliminali in Impostazioni server > Inviti, e crea piuttosto inviti che scadono.
:::

## ➕ Creare un invito {#create}

Il pulsante “**Crea un invito**”, accanto al titolo del pannello, apre un editor. Imposta l'invito con i suoi menu, poi clicca su “**Crea**”.

| Impostazione | Scelte |
|---|---|
| “**Canale**” | Il canale in cui arrivano gli invitati: testuale, annunci, vocale, stage, forum o media. |
| “**Scadenza**” | 30 minuti, 1 ora, 6 ore, 12 ore, 1 giorno, 7 giorni *(predefinito)* o Mai, oppure “**Personalizzata**”: una durata da 1 minuto a 7 giorni, per esempio `2h30m` o `3d`. |
| “**Numero massimo di utilizzi**” | Nessun limite *(predefinito)*, 1, 5, 10, 25, 50 o 100 utilizzi, oppure “**Personalizzato**”: un numero da 1 a 100. |
| “**Ruoli assegnati all'arrivo**” | I ruoli che riceve un membro che entra tramite questo invito. |
| “**Iscrizione temporanea**” | Se attivata, un membro arrivato tramite questo invito viene espulso quando si disconnette, a meno che nel frattempo abbia ricevuto un ruolo. |
| “**Elenco degli utenti**” | Facoltativo: solo questi utenti potranno usare l'invito. Si compila cliccando su “**Crea**”. |

**Elenco degli utenti:** nella finestra che si apre alla creazione, incolla degli [ID](../guides/id.mdx) separati da virgole, oppure allega un file `.csv` o `.txt` con un ID per riga, anche per utenti assenti dal server. Lascia vuoto perché tutti possano usarlo. Discord applica l'elenco in background: può volerci qualche istante prima che abbia effetto.

Una volta creato l'invito, RaidProtect ne riepiloga le impostazioni: canale, scadenza, utilizzi, ruoli ed elenco degli utenti.

:::warning Ruoli rifiutati
Un invito non assegna mai un ruolo che ha un permesso sensibile (amministratore, gestione, moderazione…), nemmeno se a crearlo è il proprietario: l'[audit di sicurezza](./audit.md) segnalerebbe subito un invito del genere. L'editor rifiuta il ruolo e nomina i permessi in questione.
:::

:::info
Per creare un invito ti serve il permesso **Crea invito** nel canale scelto, e serve anche a RaidProtect. Il pulsante è disattivato quando il server ha raggiunto 1.000 inviti.
:::

## Domande frequenti {#faq}

### Cosa succede quando un server raggiunge 1.000 inviti?

Discord rifiuta ogni nuovo invito: né i tuoi membri, né il tuo team, né i tuoi partner possono più crearne finché non ne hai eliminati. `/invites` ti avvisa quando ti avvicini al limite.

### Perché il grafico non mostra gli inviti eliminati?

RaidProtect li legge nel registro di controllo di Discord, il che richiede il permesso **Visualizza registro audit**. Senza, vengono contati solo gli inviti ancora attivi.

### Si può riservare un invito ad alcune persone?

Sì: alla creazione, compila l'elenco degli utenti con i loro ID, oppure allega un file. Solo questi utenti potranno entrare con questo invito.

### Come verificare un invito di un altro server?

Usa [`/inviteinfo`](./utilities.mdx#inviteinfo): il comando analizza un invito prima che tu ci clicchi sopra.
