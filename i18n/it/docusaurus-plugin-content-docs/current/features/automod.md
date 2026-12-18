---
title: Automod
description: "L'Automod di RaidProtect imposta i filtri dell'AutoMod di Discord (spam di menzioni, spam, parole segnalate) e rimuove automaticamente le immagini di truffa, i file con estensioni rifiutate e i riferimenti ad altri server Discord: inviti, messaggi inoltrati, link di canali o di eventi e tag di server."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

L'**Automod** di RaidProtect raggruppa i filtri che rimuovono automaticamente un contenuto indesiderato non appena viene pubblicato. Ogni filtro ha la propria sanzione per l'autore del messaggio.

I filtri sono mostrati nell'ordine File, Immagini, poi Altri server.

Per aprirlo:

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Protezione**”.
3. Clicca su “**Configurare**” accanto a “**Automod**”.

<Settings start="automod" />

:::tip
Finché un filtro è disattivato, il fondo della sua schermata lo ricorda: “**Il filtro è disattivato**: le regole qui sopra non vengono applicate”, con un pulsante “**Attiva**”.
:::

## 🛡️ Filtri di Discord {#discord}

I **Filtri di Discord** sono i tre filtri dell'AutoMod di Discord, impostati da RaidProtect. Li applica Discord stesso: il messaggio viene bloccato prima di essere inviato, e nessuno lo vede.

- **Spam di menzioni**: blocca un messaggio che menziona troppi membri e ruoli insieme.
- **Spam**: blocca i messaggi che Discord riconosce come spam. Cosa sia spam lo decide Discord da solo.
- **Parole segnalate**: blocca le parole degli elenchi che Discord tiene aggiornati.

Per aprirli, clicca su “**Configurare**” accanto a “**Filtri di Discord**” nell'Automod, poi scegli un filtro. Ogni filtro si attiva con il suo interruttore. Un filtro mai impostato parte disattivato.

:::warning
RaidProtect ha bisogno del permesso **Gestire il server** per creare e modificare le regole AutoMod di Discord.
:::

### Spam di menzioni {#discord-mentions}

- “**Menzioni per messaggio**”: scegli al massimo 5, 10, 15, 20, 30 o 50 menzioni per messaggio (20 per impostazione predefinita), oppure clicca su “**Personalizzato**” per un numero qualsiasi da 1 a 50. Ogni membro e ogni ruolo contano una volta.
- “**Rilevamento dei raid di menzioni**”: Discord rileva anche le menzioni inviate a raffica su più messaggi. È attivo per impostazione predefinita.

### Parole segnalate {#discord-words}

- “**Elenchi di Discord**”: seleziona gli elenchi da bloccare, “**Volgarità**”, “**Contenuti sessuali**” e “**Insulti e ingiurie**”. Gli ultimi due sono selezionati per impostazione predefinita.
- “**Parole consentite**”: parole mai bloccate, anche se sono in un elenco. Una parola per riga o separate da virgole, al massimo 60 caratteri per parola e 1 000 parole. I caratteri jolly `*` di Discord sono accettati.

### Impostazioni comuni {#discord-common}

Ogni filtro ha le sue impostazioni:

| Impostazione | Effetto |
|---|---|
| “**Eccezioni**” | I ruoli (al massimo 20) e i canali o le categorie (al massimo 25) che il filtro lascia passare. Una categoria copre tutti i suoi canali. Discord non permette di esentare un singolo membro. |
| “**Messaggio all'autore**” | Il messaggio che Discord mostra all'autore del messaggio bloccato. Lascia vuoto per non mostrarne nessuno. |
| “**Canale dell'avviso**” | Il canale in cui Discord pubblica un avviso con il messaggio bloccato. Senza canale, nessun avviso. |
| “**Sanzione**” | La sanzione di RaidProtect applicata quando Discord blocca un messaggio: avvertimento, timeout (10 minuti per impostazione predefinita), mute, jail, espulsione, softban o bando. “**Nessuna, solo messaggio bloccato**” non sanziona. |

Le modifiche partono verso Discord quando salvi.

### Regole già create in Discord {#discord-existing}

Discord accetta un solo filtro per tipo su ogni server. Se ne hai già impostato uno nelle impostazioni del server, RaidProtect lo riprende con le sue impostazioni e il suo nome: lo modifica, non lo sostituisce mai.

## 🖼️ Immagini di truffa {#images}

Il filtro **Immagini** elimina le immagini di truffa note (truffe crypto, finti giveaway, false promozioni di casinò) e sanziona il loro autore. È **attivo per impostazione predefinita**, senza configurare nulla.

Tutti i dettagli, la sanzione e il catalogo di immagini sono nella pagina [Immagini di truffa](./scam-images.md).

## 🔗 Altri server {#servers}

Il filtro **Altri server** controlla ciò che rimanda ad altri server Discord: gli **inviti**, i **messaggi inoltrati**, i **link di canali** e i **link di eventi**, oltre ai **tag di server** mostrati dai tuoi membri. Blocca la pubblicità selvaggia e i server concorrenti o malevoli, senza toccare i tuoi partner.

### Come funziona? {#servers-working}

Tre comportamenti si regolano separatamente, ciascuno su una di queste modalità:

- “**Disattivato**”: nulla viene filtrato.
- “**Blocklist**”: i server dell'elenco vengono rifiutati, gli altri passano.
- “**Allowlist**”: passano solo i server dell'elenco, tutti gli altri vengono rifiutati.

| Comportamento | Cosa succede se viene rifiutato |
|---|---|
| **Invito** | Il messaggio contenente l'invito viene eliminato. Contano anche i link `ptb.` e `canary.`, e gli inviti nascosti in un embed, in un componente o in un messaggio inoltrato vengono letti, come i messaggi modificati in seguito. |
| **Messaggio inoltrato o link di un canale** | Il messaggio inoltrato da quel server, o contenente un link a uno dei suoi canali o dei suoi eventi, viene eliminato. |
| **Tag del server visualizzato** | Il membro viene messo in **quarantena** con il [ruolo Jail](./sanctions.mdx#jail). Viene revocata non appena toglie il tag. |

Il tuo server passa sempre, con qualsiasi dei suoi inviti, e il tuo team (permessi **Gestire il server** o **Gestire i messaggi**) non viene mai preso di mira. Anche gli inviti e i tag dei server di RaidProtect passano sempre.

### Configurazione {#servers-config}

1. Nell'Automod, clicca su “**Configurare**” accanto a “**Altri server**”.
2. Attiva il filtro con l'interruttore in alto a destra, poi scegli una modalità per ogni comportamento.

<Settings start="serverRefs" />

#### Inviti di amicizia e di gruppo <span className="badge-premium">Premium</span> {#servers-private}

Un invito di amicizia o di gruppo privato non porta a nessun server. In fondo alla schermata degli [elenchi](#servers-lists), il selettore “**Inviti di amicizia e di gruppo**” ne regola la sorte a parte, non appena la modalità “**Invito**” non è su “**Disattivato**”:

- “**Segui la lista**” *(predefinito)*: passano con la blocklist e vengono eliminati con l'allowlist.
- “**Sempre consentiti**”: accettati, qualunque sia la lista.
- “**Sempre rimossi**”: eliminati, qualunque sia la lista.

Senza Premium, seguono sempre la lista.

:::tip
Se lasci la schermata di un filtro che hai modificato senza averlo attivato, RaidProtect ti propone di attivarlo prima di uscire (“**Lascia disattivato**” è preselezionato).
:::

### Sanzione {#servers-sanction}

Ogni messaggio rifiutato viene eliminato. In “**Sanzione dei messaggi eliminati**”, scegli inoltre una sanzione per il suo autore, oppure “**Solo messaggio eliminato**”. Per un timeout, un mute, un jail o un bando, scegli anche la sua durata.

La sanzione si applica al massimo una volta al minuto e per membro: un membro che incolla più inviti di fila viene sanzionato una sola volta.

Se l'[AutoMod di Discord](./anti-spam.mdx#automod) ha già bloccato il messaggio, non c'è niente da eliminare: applichiamo la nostra sanzione solo se è più pesante di quella di Discord.

### Eccezioni {#servers-ignored}

La schermata “**Eccezioni**” raggruppa ciò che il filtro lascia sempre passare, 25 al massimo per ogni selettore:

- “**Canali e categorie ignorati**”: per esempio il tuo canale delle partnership. Nessun messaggio di questi canali, dei loro thread o dei canali di queste categorie viene eliminato o sanzionato. Possono essere scelti anche i canali annunci e i forum.
- “**Ruoli ignorati**”: nessun messaggio di un membro che ha uno di questi ruoli viene eliminato o sanzionato.
- “**Membri ignorati**”: nessun messaggio di questi membri viene eliminato o sanzionato. Comodo per un membro del tuo team che pubblica gli inviti dei tuoi partner senza avere il permesso Gestire i messaggi.

Il controllo del **tag del server** mostrato resta attivo nei canali ignorati: riguarda il membro, non il canale in cui scrive.

### Elenchi di server {#servers-lists}

Gli elenchi hanno una schermata propria: nella schermata del filtro, clicca su “**Configurare**” accanto a “**Liste**”. Riunisce, dall'alto in basso, la blocklist e i suoi due interruttori, l'allowlist e i suoi due interruttori, poi gli [inviti di amicizia e di gruppo](#servers-private).

Ogni elenco ha il suo selettore, “**Blocklist**” e “**Allowlist**”, con il numero di server che contiene. Un secondo selettore mostra il seguito dell'elenco oltre i 25 server.

1. Nel selettore dell'elenco, scegli “**Aggiungi server**”.
2. Incolla uno o più inviti ancora validi (ad es. `discord.gg/esempio`), separati da virgole, spazi o a capo: il nome e l'ID di ogni server ne vengono letti. Un ID da solo non è accettato. Un invito non valido o scaduto viene segnalato senza bloccare gli altri.

Un server già presente cambia semplicemente elenco. Per rimuovere dei server, selezionali nel selettore del loro elenco.

**Limiti:** 25 server per elenco, 50 per elenco con il [Premium](/it/premium). Senza Premium, il secondo selettore è disattivato e annuncia i 25 posti in più; un server che torna al gratuito mantiene le sue voci.

#### Interruttori degli elenchi {#servers-switches}

Quattro interruttori completano gli elenchi senza occuparvi posto. Ognuno si legge come una voce del suo elenco: “**Includi**” la aggiunge, “**Rimuovi**” la toglie. Sotto la blocklist:

- “**Server 18+**”: rifiuta gli inviti verso un server che Discord segna come 18+.
- “**Server con meno di 1.000 membri**”: rifiuta gli inviti verso i piccoli server.

Sotto l'allowlist:

- “**Server verificati**”: accetta gli inviti verso un server verificato da Discord (marchi, editori, creator) e i server ufficiali di Discord, come Discord Town Hall e Discord Developers.
- “**Server con più di 10.000 membri**”: accetta gli inviti verso i grandi server.

Gli interruttori della blocklist servono solo se “**Invito**” è in blocklist, e quelli dell'allowlist solo se è in allowlist (i server verificati valgono anche per gli altri comportamenti impostati in allowlist). Un interruttore senza effetto lo segnala sotto il suo nome. I messaggi inoltrati, i link di canale e i tag portano solo l'ID del server: le soglie di membri e il 18+ non li riguardano. Il tuo server e quelli di RaidProtect passano sempre.

Con il [Premium](/it/premium), le due soglie di membri si personalizzano: il pulsante “**Configura**” sostituisce “**Includi**” e apre una finestra in cui spunti l'interruttore e inserisci il numero di membri (fino a 1.000.000). Se lasciata vuota, la soglia riprende il suo valore predefinito, 1.000 per i piccoli server e 10.000 per i grandi.

:::tip
Per autorizzare solo gli inviti dei tuoi partner, imposta “**Invito**” su “**Allowlist**” e aggiungi i tuoi partner all'allowlist. Un'allowlist vuota rifiuta tutti gli inviti verso altri server.
:::

### Log {#servers-logs}

Ogni sanzione e ogni quarantena vengono registrate nei tuoi [log di moderazione](./moderation.mdx#logs), con il server e il canale interessati. Viene registrato anche un messaggio eliminato senza sanzione (“**Solo messaggio eliminato**”). Le sanzioni compaiono nella [cronologia delle sanzioni](./sanctions.mdx), con i motivi “Invito a un server rifiutato”, “Invito di amicizia o di gruppo rifiutato” (Premium), “Messaggio inoltrato o link di un canale di un server rifiutato” o “Tag di un server rifiutato”.

## 📎 Estensioni dei file {#files}

Il filtro **Estensioni dei file** elimina i file la cui estensione è rifiutata. Puoi bloccare alcune estensioni (blocklist) o autorizzarne solo alcune (allowlist), su tutto il server o canale per canale. Il tuo team (permessi **Gestire il server** o **Gestire i messaggi**) non viene mai preso di mira.

Contano anche i file di un messaggio inoltrato, e un thread segue le regole del suo canale.

### Configurazione {#files-config}

1. Nell'Automod, clicca su “**Configurare**” accanto a “**File**” (il filtro Estensioni dei file).
2. Attiva il filtro con l'interruttore in alto a destra.
3. Sotto “**Tutto il server**”, scegli una modalità: “**Disattivato**”, “**Blocklist**” o “**Allowlist**”.
4. Spunta dei **gruppi** (Eseguibili, Immagini, Video, Audio, Archivi, Documenti) e/o inserisci altre estensioni separate da virgole, per esempio `exe, msi`. Il punto è facoltativo. Una regola accetta al massimo 50 estensioni libere, oltre ai gruppi.

<Settings start="files" />

:::warning
Un'allowlist senza estensioni non accetta alcun file: ogni file inviato viene eliminato.
:::

### Regole per canale e per categoria {#files-channels}

Nel selettore “**Aggiungi, modifica o rimuovi un canale**”, scegli “**Aggiungi un canale**” per dare una regola a un canale, a un thread o a una categoria, oppure un canale già impostato per cambiarne la regola. Per rimuovere una regola, scegli la modalità “**Elimina**”. Una regola di categoria vale per tutti i suoi canali.

Le regole si sommano, tranne per un'estensione nominata da più regole: decide la regola **più precisa** (canale, poi categoria, poi server). Per esempio, un `.exe` autorizzato in un canale passa nonostante la blocklist del server. Un'estensione che nessuna regola nomina passa attraverso tutte le regole.

| | Gratuito | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Regole per canale** | 1 (il primo canale configurato) | 20 canali o categorie |
| **Regola di categoria** | No | Sì |

Senza Premium, le regole in eccesso vengono conservate ma restano inattive.

### File corrotti {#files-disguised}

Un file rinominato per spacciarsi per un'immagine o un video (un `.exe` rinominato in `.png`) viene riconosciuto: Discord non sa leggerlo come una vera immagine. Un'allowlist lo rifiuta sempre. L'opzione “**Rifiuta sempre i file corrotti**” lo elimina anche in tutti i canali, anche senza allowlist.

### Sanzione {#files-sanction}

Ogni file rifiutato viene eliminato insieme al suo messaggio. In “**Sanzione dei messaggi eliminati**”, scegli inoltre una sanzione per il suo autore, oppure “**Solo messaggio eliminato**”. La sanzione si applica al massimo una volta al minuto e per membro.

Ogni messaggio eliminato viene registrato nei tuoi [log di moderazione](./moderation.mdx#logs), con il file, il canale e l'estensione in questione. Le sanzioni compaiono nella [cronologia delle sanzioni](./sanctions.mdx) con il motivo “File con un'estensione rifiutata”.

### Eccezioni {#files-ignored}

In fondo alla schermata, clicca su “**Modifica**” accanto a “**Eccezioni**” per scegliere i ruoli e i membri i cui file passano sempre, al massimo 25 per ogni selettore. Per un canale, dagli piuttosto [la sua regola](#files-channels).

## Domande frequenti {#faq}

### I miei partner possono ancora condividere il loro invito?

Sì. Aggiungili all'allowlist del filtro Altri server, oppure lasciali fuori dalla blocklist. Puoi anche [ignorare il canale](#servers-ignored) in cui pubblichi le tue partnership.

### Cosa succede quando un membro toglie il tag rifiutato?

La sua quarantena viene revocata automaticamente.

### I moderatori vengono filtrati?

No. I membri che hanno il permesso Gestire il server o Gestire i messaggi non vengono mai presi di mira dal filtro Altri server.
