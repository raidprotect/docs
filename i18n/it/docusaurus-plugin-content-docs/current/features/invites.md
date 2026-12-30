---
title: "Inviti Discord: tracciamento, limite e pulizia"
heading: "Inviti: tracciarli, crearli e fare ordine"
sidebar_label: Inviti
description: "Scopri chi invita sul tuo server Discord, crea inviti su misura e resta sotto il limite di 1.000 con il comando /invites."
keywords: ["chi ha invitato", "link di invito", "creatore dell'invito", "contatore inviti", "invite tracker", "eliminare inviti"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un server Discord non può avere più di **1.000 inviti**: raggiunto questo numero, nessuno può più crearne, né i tuoi membri né i tuoi partner. Il comando `/invites` di RaidProtect ti mostra a che punto è il tuo server, chi crea gli inviti e quali servono davvero. Crea anche inviti con impostazioni che Discord non offre nella sua interfaccia.

<InBrief>

- <BotIcon name="Invite" />**A cosa serve:** tracciare gli inviti del server, crearne su misura ed eliminare quelli che non servono più.
- <BotIcon name="Settings" />**Il comando:** `/invites`

</InBrief>

<Command name="/invites" />

Solo tu vedi la risposta, e nessuno vi viene menzionato. Anche RaidProtect ha bisogno del permesso **Gestire il server** per leggere gli inviti.

## <BotIcon name="Activity" />Statistiche degli inviti {#stats}

Il pannello “**Inviti del server**” mostra il numero di inviti del server su 1.000. Quando il server si avvicina al limite, o lo ha raggiunto, un riquadro lo segnala e ricorda di eliminare gli inviti inutili in Impostazioni server > Inviti.

<Settings start="invites" />

Sotto, la sezione “**Statistiche**” riporta nel dettaglio:

| Statistica | Cosa mostra |
|---|---|
| “**Scadenza**” | La quota di inviti senza scadenza, in un indicatore, il numero di inviti con e senza scadenza, e quanti scadono entro 24 ore. |
| “**Utilizzi**” | La quota di inviti già usati, in un indicatore, il totale degli utilizzi e il numero di inviti mai usati. |
| “**I più usati**” | I 3 inviti più usati, con il loro numero di utilizzi e il loro creatore. L'URL personalizzato vi compare non appena è stato usato almeno una volta. |
| “**Creatori principali**” | I 3 membri che hanno fatto arrivare più persone. Ogni riga riporta le due cifre: in grassetto quella della classifica, tra parentesi l'altra. Il pulsante accanto al titolo ordina “**Per persone invitate**” *(predefinito, la somma degli utilizzi dei loro inviti)* oppure “**Per inviti**” creati. |

### Grafico su 15 giorni {#chart}

Un grafico mostra gli inviti creati ogni giorno negli ultimi 15 giorni, con il totale, il periodo e il giorno del picco. Viene letto nel registro di controllo di Discord, quindi contano anche gli inviti eliminati nel frattempo. Senza il permesso **Visualizza registro audit**, RaidProtect vede solo gli inviti ancora attivi, e il grafico lo indica.

:::tip
Molti inviti senza scadenza e mai usati? Sono loro a riempire il limite. Eliminali in Impostazioni server > Inviti, e crea piuttosto inviti che scadono. Il [limite automatico](#auto-limit) <PremiumTag /> se ne occupa per te.
:::

## <BotIcon name="Invite" />Creare un invito {#create}

Il pulsante “**Crea un invito**”, accanto al titolo del pannello, apre un editor. Imposta l'invito con i suoi menu, poi clicca su “**Crea**”. Il pulsante è disattivato quando il server ha raggiunto 1.000 inviti.

Ti serve il permesso **Creare invito** nel canale scelto, e serve anche a RaidProtect.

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
Un invito non assegna mai un ruolo che ha un [permesso sensibile](/learn/discord-permissions) (amministratore, gestione, moderazione…), nemmeno se a crearlo è il proprietario: l'[audit di sicurezza](./audit.md) segnalerebbe subito un invito del genere. L'editor rifiuta il ruolo e nomina i permessi in questione.
:::

## <BotIcon name="Filter" />Limite automatico <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Il limite automatico mantiene il server sotto i 1.000 inviti di Discord. Il membro che vuole far venire un amico nel suo canale vocale, il tuo team o i tuoi partner possono sempre creare un invito, senza che nessuno debba fare pulizia.

Nel pannello di `/invites`, scegli il limite nel selettore della sezione “**Limite automatico**”: “**Disattivato**” *(predefinito)*, al massimo 999, 990 o 950 inviti.

Oltre il limite, ogni nuovo invito ne elimina uno vecchio, che sia stato creato con `/invites`, da Discord o da un altro bot:

- **Partono prima i più vecchi e i meno usati.** Un invito vecchio di 300 giorni e mai usato parte ben prima di un invito della stessa età usato 50 volte.
- **Non vengono mai eliminati**: l'URL personalizzato, un invito di meno di un giorno, l'invito di RaidProtect per il tuo server, e quello appena creato.

Ogni eliminazione viene annotata nel registro di controllo di Discord. Se hai un canale di [log](./logs.md) del server, RaidProtect vi riepiloga ogni passaggio: gli inviti eliminati, e quanti restano sopra il limite per mancanza di inviti abbastanza vecchi.

Il server supera già il limite scelto? Il pannello lo indica: alla prossima creazione, RaidProtect eliminerà i più vecchi e i meno usati per rientrarci. Senza il permesso **Gestire il server**, non può eliminare nessun invito, e il pannello lo segnala.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Anti-spam degli inviti {#antispam}

Un membro crea molti inviti in poco tempo? L'anti-spam può occuparsene. L'impostazione si apre da `/invites` o dall'anti-spam di `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Un membro che crea troppi inviti in poco tempo viene sanzionato, e gli inviti che ha appena creato di seguito vengono eliminati.

</FeatureCard>

## <BotIcon name="Trash" />Prune degli inviti <span className="badge-experiment">Sperimentazione</span> {#prune}

Il prune è una grande pulizia degli inviti. È in test su alcuni server. Il pulsante “**Prune**”, sotto il pannello, elimina in una volta gli inviti che soddisfano **tutte** le condizioni scelte:

| Condizione | Cosa seleziona |
|---|---|
| “**Creatore dell'invito**” | “**Ha lasciato il server**”, “**Senza alcun ruolo**”, o “**Senza alcun ruolo di un elenco**”: scegli allora i ruoli. Per impostazione predefinita, “**Qualsiasi creatore**”. |
| “**Canale dell'invito**” | Solo gli inviti verso questo canale. |
| “**Mai usato**” | Gli inviti che non sono mai stati usati. |
| “**Senza scadenza**” | Gli inviti che non scadono mai. |
| “**Temporaneo**” | Gli inviti con iscrizione temporanea. |
| “**Età e utilizzi**” | Gli inviti più vecchi di un numero di giorni, o usati più di un numero di volte. |

“**Anteprima**” conta gli inviti interessati e ne mostra alcuni, con il loro creatore, i loro utilizzi e il loro canale. Nulla viene eliminato prima del clic su “**Elimina N inviti**”. L'eliminazione continua anche se chiudi il messaggio: il riepilogo arriva nel messaggio e nei log del server. L'URL personalizzato non viene mai eliminato.

| | Gratuito | <PremiumTag /> |
|---|---|---|
| Frequenza | Un prune a settimana | Un prune al giorno |
| Inviti per prune | 100 al massimo: i meno usati, poi i più vecchi | Senza limite |

## Domande frequenti {#faq}

### Quanti inviti può avere un server Discord?

1.000 al massimo. Esegui `/invites` per vedere quanti ne ha già il tuo server, e quanti non sono mai serviti.

### Come sapere chi invita più persone su un server Discord?

Esegui `/invites` e guarda “**Creatori principali**”: la sezione mostra i 3 membri che hanno fatto arrivare più persone. Puoi anche ordinarli per numero di inviti creati.

### Come creare un invito Discord che dà un ruolo?

In `/invites`, clicca su “**Crea un invito**”, scegli i ruoli in “**Ruoli assegnati all'arrivo**”, poi clicca su “**Crea**”. I ruoli che portano un permesso sensibile vengono rifiutati.

### Come eliminare gli inviti Discord inutili?

A mano, in Impostazioni server > Inviti. Con il [Premium](/premium), il [limite automatico](#auto-limit) elimina i più vecchi e i meno usati quando il server supera il numero scelto.

### Cosa succede quando un server raggiunge 1.000 inviti?

Discord rifiuta ogni nuovo invito: né i tuoi membri, né il tuo team, né i tuoi partner possono più crearne finché non ne hai eliminati. `/invites` ti avvisa quando ti avvicini al limite. Elimina gli inviti inutili in Impostazioni server > Inviti, oppure attiva il [limite automatico](#auto-limit) per non raggiungerlo mai più.

### Perché il grafico non mostra gli inviti eliminati?

RaidProtect li legge nel registro di controllo di Discord, il che richiede il permesso **Visualizza registro audit**. Senza, vengono contati solo gli inviti ancora attivi.

### Si può riservare un invito ad alcune persone?

Sì: alla creazione, compila l'elenco degli utenti con i loro ID, oppure allega un file. Solo questi utenti potranno entrare con questo invito.

### Gli inviti di un membro bannato restano attivi?

Sì, finché nessuno li elimina: continuano a far entrare persone. RaidProtect può [eliminare gli inviti di un membro sanzionato](./sanctions.mdx#delete-invites), su richiesta o, con Premium, dopo ogni sanzione di tua scelta.

### Come verificare un invito di un altro server?

Usa [`/inviteinfo`](./utilities.mdx#inviteinfo): il comando analizza un invito prima che tu ci clicchi sopra.
