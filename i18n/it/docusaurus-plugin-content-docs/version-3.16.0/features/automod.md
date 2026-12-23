---
title: Automod
description: "L'Automod di RaidProtect imposta l'AutoMod di Discord (spam di menzioni, spam, parole segnalate, le tue parole, regex, regole già pronte, nomi dei membri), analizza i link e rimuove automaticamente le immagini di truffa, i file con estensioni rifiutate e i riferimenti ad altri server Discord: inviti, messaggi inoltrati, link di canali o di eventi e tag di server."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

L'**Automod** di RaidProtect raggruppa i filtri che rimuovono automaticamente un contenuto indesiderato non appena viene pubblicato. Ogni filtro ha la propria sanzione per l'autore del messaggio.

I filtri sono mostrati nell'ordine Immagini, File, Link, Messaggi, Altri server, Profili dei membri, poi Filtri di Discord.

Per aprirlo:

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Protezione**”.
3. Clicca su “**Configurare**” accanto a “**Automod**”.

<Settings start="automod" />

:::tip
Finché un filtro è disattivato, il fondo della sua schermata lo ricorda: “**Il filtro è disattivato**: le regole qui sopra non vengono applicate”, con un pulsante “**Attiva**”.
:::

## 🖼️ Immagini di truffa {#images}

Il filtro **Immagini** elimina le immagini di truffa note (truffe crypto, finti giveaway, false promozioni di casinò) e sanziona il loro autore. È **attivo per impostazione predefinita**, senza configurare nulla.

Tutti i dettagli, la sanzione e il catalogo di immagini sono nella pagina [Immagini di truffa](./scam-images.md).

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

## 🌐 Link {#links}

La schermata **Link** riunisce tutto ciò che riguarda i link pubblicati nei messaggi: bloccarli, analizzarli, filtrare gli inviti, e un solo elenco di domini consentiti.

Ci sono due modi di procedere:

- **[Bloccare i link](#links-block)**: tutti i link vengono rifiutati, tranne quelli che consenti.
- **[Analizzare i link](#links-scan)**: i link passano, e RaidProtect elimina solo quelli che creano problemi.

Puoi attivarli entrambi: l'analisi controlla allora ciò che il blocco lascia passare (ruoli e canali esentati, domini consentiti).

Per aprirla, clicca su “**Configurare**” accanto a “**Link**” nell'Automod.

<Settings start="links" />

### Bloccare i link {#links-block}

Discord rifiuta qualsiasi messaggio che contiene un link, prima dell'invio, tranne verso i tuoi [domini consentiti](#links-domains). È la [regola già pronta](#rules-catalog) “**Link**” dei Messaggi: ha le stesse impostazioni (eccezioni, messaggio all'autore, sanzione) e parte verso Discord quando clicchi su “**Salva**”.

Una GIF del selettore di Discord conta come un link. Aggiungi `tenor.com` ai domini consentiti per lasciar passare le GIF.

### Analisi dei link {#links-scan}

RaidProtect segue ogni link pubblicato fino alla sua destinazione, anche se abbreviato o scritto senza `https://`, e lo confronta con elenchi di siti malevoli. Vengono controllati anche i messaggi modificati. L'analisi è disattivata per impostazione predefinita:

1. Nella schermata Link, clicca su “**Configurare**” accanto a “**Analisi dei link**”.
2. Attivala con l'interruttore in alto a destra.
3. In “**Link eliminati**”, spunta ciò che RaidProtect elimina.
4. In “**Azione**”, scegli cosa succede dopo.

<Settings start="linkScan" />

| Tipo di link | Cosa contiene | All'inizio |
| --- | --- | --- |
| **Link pericolosi** | Phishing, truffe, virus o IP logger, che registrano l'indirizzo IP dei membri. | Eliminati |
| **Link sospetti** | Imitano un sito noto o reindirizzano in modo anomalo. Senza prove: il sito può essere onesto. | Segnalati |
| **Siti per adulti** | Pornografia ed erotismo. | Passano |
| **Siti scioccanti (gore)** | Violenza reale, ferite. | Passano |
| **Gioco d'azzardo** <span className="badge-premium">Premium</span> | Casinò e scommesse online. | Passano |
| **Siti di incontri** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic e altri siti di incontri. | Passano |
| **Pirateria** <span className="badge-premium">Premium</span> | Film, serie, giochi e software condivisi illegalmente. | Passano |
| **Link abbreviati e reindirizzamenti** <span className="badge-premium">Premium</span> | bit.ly e simili, o link che porta a un altro sito. | Passano |

Un link pericoloso o sospetto che deselezioni resta segnalato al tuo team. I siti per adulti e i siti scioccanti restano consentiti nei canali 18+. Un link abbreviato viene sempre seguito: se porta a un sito pericoloso, viene trattato come un link pericoloso, senza Premium.

### Azione {#links-action}

L'azione vale per tutti i link spuntati:

- “**Solo eliminazione del messaggio**”: il messaggio sparisce, senza sanzione.
- “**Elimina e invia un avviso**”: il messaggio sparisce, e il tuo team sceglie la sanzione dall'[avviso](#links-alerts).
- **Una sanzione**: il messaggio sparisce e il suo autore viene sanzionato automaticamente, con la durata che preferisci. Un membro riceve al massimo una sanzione al minuto.

L'autore di un messaggio eliminato ne viene informato nel canale con un breve messaggio, cancellato dopo 8 secondi. Puoi disattivarlo in “**Avvisi**”.

### Avvisi {#links-alerts}

Ogni avviso è una [segnalazione](./reports.md): mostra il link, l'indirizzo a cui porta e il motivo. Il tuo team lo prende in carico, sceglie una sanzione, elimina il messaggio con “**Elimina il messaggio**”, oppure lascia passare il sito in futuro con “**Consenti questo dominio**”.

Per eliminare il messaggio serve il permesso **Gestire i messaggi**, per consentire un dominio serve **Gestire il server**.

Gli avvisi arrivano nel tuo [canale delle segnalazioni](./reports.md#config-channel), o nei tuoi log di moderazione se non ne hai uno. Clicca su “**Modifica**” accanto a “**Avvisi**” per scegliere un altro canale, il ruolo da menzionare, o per non menzionare nessuno. Viene inviata al massimo una menzione ogni 5 minuti.

### Domini consentiti {#links-domains}

Un solo elenco vale per il blocco e per l'analisi, sottodomini compresi. Scrivi i domini come `esempio.it`, uno per riga o separati da virgole. Ogni modifica si applica subito.

Un dominio consentito non viene mai eliminato dall'analisi. Se compare in un elenco di siti malevoli, ricevi un avviso. Se reindirizza a un altro sito, viene controllata la destinazione.

**Limiti:** 25 domini, 100 con il [Premium](/it/premium).

### Inviti {#links-invites}

Gli inviti Discord si impostano in [Altri server](#servers), e la schermata Link ricorda cosa succede loro. Quando “**Blocca i link**” è attivo:

- se Altri server li filtra con un elenco, il blocco li lascia passare e decidono i tuoi elenchi;
- altrimenti, vengono bloccati come gli altri link.

L'opzione “**Blocca anche gli inviti**”, nella regola Link, li rifiuta tutti, anche quelli che i tuoi elenchi accettano.

### Provare un link {#links-test}

In fondo alla schermata dell'analisi, clicca su “**Prova un link**” e incolla l'indirizzo: RaidProtect lo segue e ti dice cosa ne farebbe, senza eliminare nulla.

### Eccezioni {#links-ignored}

Per impostazione predefinita, l'analisi non controlla né il tuo team (permessi **Gestire il server** o **Gestire i messaggi**) né i bot. In “**Eccezioni**”, puoi includerli, escluso il proprietario del server, e scegliere canali, ruoli e membri i cui link passano sempre. Un bot non viene mai sanzionato, viene eliminato solo il suo messaggio.

### Impostazioni avanzate <span className="badge-premium">Premium</span> {#links-advanced}

Con il [Premium](/it/premium), ogni tipo di link ha la propria azione: segnalare, eliminare, eliminare e avvisare, oppure eliminare e sanzionare. Scegli anche i temi consentiti nei canali 18+.

## ✉️ Messaggi {#rules}

Le regole **Messaggi** bloccano parole, regex o le [regole già pronte](#rules-catalog) di RaidProtect nei messaggi. Come i [Filtri di Discord](#discord), passano dall'AutoMod di Discord: il messaggio viene bloccato prima di essere inviato.

Discord accetta solo 6 regole di parole per server. RaidProtect ci sistema tutte le tue regole, fino a **25 regole**: “**Spazio su Discord**” mostra quante delle 6 sono usate, comprese quelle di altri amministratori o di altri bot. Con il [Premium](/it/premium), RaidProtect [applica direttamente](#rules-raidprotect) le regole che non ci stanno.

Per aprirle, clicca su “**Configurare**” accanto a “**Messaggi**” nell'Automod.

<Settings start="contentRules" />

### Aggiungere una regola {#rules-add}

Scegli il tipo di regola nel menu “**Aggiungi una regola…**”:

| Tipo | Cosa blocca la regola |
| --- | --- |
| **Elenco di parole** | I messaggi che contengono una delle parole. Una parola o un'espressione per riga, 60 caratteri al massimo ciascuna e 1.000 parole al massimo. I caratteri jolly di Discord sono accettati: `parola*` blocca ciò che inizia con «parola», `*parola*` tutto ciò che lo contiene. |
| **Regex** | I messaggi in cui una delle regex trova un passaggio. Una regex per riga, 10 al massimo, 260 caratteri al massimo ciascuna, nel dialetto di Discord (Rust): senza asserzioni in avanti o all'indietro né riferimenti all'indietro. Una regex che Discord rifiuterebbe viene segnalata prima del salvataggio, con il passaggio che causa il problema. Riservato a chi ha esperienza: una regex scritta male blocca messaggi normali. Provala prima su [regex101](https://regex101.com/?flavor=rust). |
| **Menzioni** | Le menzioni di membri e di ruoli scritte in un messaggio: tutte tranne quelle scelte, oppure solo quelle scelte (25 membri e 25 ruoli al massimo). Il ping di una risposta passa sempre, e `@everyone` e `@here` non sono interessati. |
| **Regola già pronta** | Vedi [Regole già pronte](#rules-catalog). |

Una regola di parole può ricevere anche delle regex, e viceversa: la sua schermata ha una riga “**Parole bloccate**” e una riga “**Regex**”, e blocca il messaggio non appena una delle due trova qualcosa. Si consiglia un **esempio** di messaggio da bloccare: vedi [Verifiche](#rules-checks).

Un server ha al massimo 25 regole sui messaggi. Per aggiungerne una oltre, elimina un'altra.

### Regole già pronte {#rules-catalog}

RaidProtect scrive e mantiene queste regole per te:

| Regola | Cosa blocca |
| --- | --- |
| **Emoji nativi** | Le emoji Unicode (😀, 🎉...), bandiere comprese. Le emoji personalizzate dei server passano, come quelle che aggiungi in “**Emoji consentiti**”. |
| **Alfabeti consentiti** | I messaggi scritti in un alfabeto diverso da quelli scelti (latino, cirillico, greco, ebraico, arabo, coreano, giapponese, cinese, thailandese, indiano). Cifre, punteggiatura ed emoji passano sempre. |
| **Zalgo** | Il testo sovraccarico di accenti impilati, che sborda sui messaggi vicini. |
| **Caratteri invisibili** | Gli spazi invisibili usati per aggirare i filtri o per inviare messaggi vuoti. |
| **Link** | I messaggi che contengono un link, compresi i link mascherati e i link scritti senza `https://` verso le estensioni di dominio più usate dalle truffe (`.top`, `.cfd`, `.sbs`, `.xin`…). Si attiva anche dalla schermata [Link](#links-block) e segue i tuoi [domini consentiti](#links-domains). |
| **Inviti** | Tutti gli inviti Discord, tranne l'indirizzo personalizzato del tuo server. Si attiva anche con la modalità “**Tutti rifiutati**” di [Altri server](#servers-working). |
| **Formattazione** | La formattazione scelta: titoli grandi, testo piccolo, citazioni, elenchi, blocchi di codice, spoiler, link mascherati. |

Quando una regola ha una nuova versione, la sua riga “**Versione**” lo indica. Senza Premium, clicca su “**Aggiorna**”. Con il [Premium](/it/premium), passa da sola all'ultima versione.

### Impostazioni di una regola {#rules-settings}

Clicca su una regola in “**Modifica una regola…**” per impostare:

| Impostazione | Effetto |
| --- | --- |
| “**Parole consentite & Eccezioni**” | Le parole consentite non fanno mai scattare la regola, anche se contengono una parola bloccata: 100 al massimo, 60 caratteri al massimo ciascuna, caratteri jolly `*` accettati. Le regole Zalgo, Caratteri invisibili e Formattazione non ne hanno. Le eccezioni sono i ruoli e i canali o le categorie (25 al massimo per ciascuno) i cui messaggi passano. Una categoria copre tutti i suoi canali. Discord accetta 20 ruoli per regola: oltre, la regola deve essere [applicata da RaidProtect](#rules-raidprotect). Non si può esentare un singolo membro. |
| “**Nome, messaggio e motivo**” | Il nome della regola, il messaggio mostrato all'autore del messaggio bloccato al posto di quello di Discord, e il motivo allegato alle sanzioni. Un messaggio proprio della regola le costa una delle 6 regole di Discord, condivisa solo con le regole che hanno lo stesso messaggio. |
| “**Sanzione**” | La sanzione RaidProtect applicata quando la regola blocca un messaggio. Una nuova regola parte con un'esclusione temporanea di 10 minuti. “**Nessuna, solo messaggio bloccato**” non sanziona. Se più regole bloccano lo stesso messaggio, si applica la sanzione più pesante. |
| “**Esempi**” | Messaggi che la regola deve bloccare, e altri, simili, che deve lasciar passare. 10 al massimo in ogni elenco. Quando un messaggio da lasciar passare viene bloccato, la schermata cita la parola o la regex responsabile. |

Sotto la descrizione della regola, una riga dice dove gira: “**Discord, regola « Messaggi »**”, “**RaidProtect**” con il Premium, oppure “**Non applicata**” con il motivo (le 6 regole di Discord sono piene, troppe eccezioni, un motivo che Discord non sa leggere).

Quando le 6 regole di Discord sono piene, i posti vanno alle regole più vecchie. Senza Premium, l'elenco lo segnala: disattiva una regola che può aspettare, e il suo posto passa alla successiva al salvataggio. Se una regola adottata non trova posto, la schermata avvisa che l'originale sarà eliminata da Discord senza essere sostituita: falle spazio, oppure toglila per tenere l'originale.

### Regole applicate da RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Con il [Premium](/it/premium), una regola che non ci sta su Discord viene applicata da RaidProtect, con le stesse parole, le stesse eccezioni e la stessa sanzione. Succede quando:

- le 6 regole di parole di Discord sono piene;
- la regola esenta più di 20 ruoli;
- Discord non sa leggere il suo pattern;
- una [regola di profilo](#profile-raidprotect) ha eccezioni proprie, oppure la regola di profilo del server appartiene a un amministratore o a un altro bot.

Discord blocca un messaggio prima dell'invio. RaidProtect, invece, lo elimina subito dopo, e controlla anche i messaggi modificati. I membri che hanno il permesso **Amministratore** o **Gestire il server** non vengono mai colpiti, come su Discord.

“**Budget di esecuzione**”, in cima all'elenco, mostra la parte già usata da queste regole. Una regola che lo farebbe superare viene rifiutata: alleggeriscila, oppure disattivane un'altra. Se una regola diventa troppo pesante da verificare, RaidProtect la interrompe e la sua schermata lo dice: modifica il suo pattern per riattivarla.

Se il server perde il Premium, queste regole vengono conservate ma non sono più applicate.

### Verifiche prima del salvataggio {#rules-checks}

Prima di salvare, RaidProtect mette alla prova ogni regola:

- i suoi esempi vengono riprovati a ogni modifica: deve bloccare i messaggi da bloccare e lasciar passare gli altri;
- viene provata su messaggi e nickname comuni, in diverse lingue. Se ne bloccasse una parte notevole, RaidProtect ti avvisa con degli esempi, e si rifiuta di salvarla oltre un certo limite;
- una regola che bloccherebbe tutti i messaggi, o che esiste già in doppio, viene rifiutata.

Una regola da correggere impedisce il salvataggio: la schermata dice quale e perché.

### Salvare {#rules-save}

Le tue modifiche restano in sospeso finché non clicchi su “**Salva**”: partono allora verso Discord tutte insieme. “**Annulla le modifiche**” torna all'ultima versione salvata. La schermata dell'Automod ricorda le modifiche non salvate, con chi le ha fatte.

:::warning
RaidProtect ha bisogno del permesso **Gestire il server** per creare le sue regole AutoMod, e di **Escludere temporaneamente i membri** per applicare le esclusioni.
:::

### Regole di altri amministratori {#rules-adopt}

RaidProtect non modifica le regole di parole create da un amministratore o da un altro bot. Sono elencate in “**Regole di altri amministratori**”.

Scegline una in “**Adotta una regola…**” per gestirla da RaidProtect: diventa una sola regola, con le sue parole, regex, eccezioni e il suo messaggio, e l'originale viene eliminata una volta create le regole di RaidProtect.

## 🔗 Altri server {#servers}

Il filtro **Altri server** controlla ciò che rimanda ad altri server Discord: gli **inviti**, i **messaggi inoltrati**, i **link di canali** e i **link di eventi**, oltre ai **tag di server** mostrati dai tuoi membri. Blocca la pubblicità selvaggia e i server concorrenti o malevoli, senza toccare i tuoi partner.

### Come funziona? {#servers-working}

Tre comportamenti si regolano separatamente, ciascuno su una di queste modalità:

- “**Disattivato**”: nulla viene filtrato.
- “**Blocklist**”: i server dell'elenco vengono rifiutati, gli altri passano.
- “**Allowlist**”: passano solo i server dell'elenco, tutti gli altri vengono rifiutati.
- “**Tutti rifiutati**”, solo per gli inviti: Discord rifiuta qualsiasi invito prima dell'invio, senza tenere conto dei tuoi elenchi. È la [regola già pronta](#rules-catalog) “**Inviti**”.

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

## 👤 Profili dei membri {#profile}

Le regole **Profili dei membri** individuano i nomi che creano problemi: simboli per salire in cima all'elenco dei membri, lettere stilizzate, altri alfabeti, oppure parole e regex a tua scelta. Il membro viene **messo in quarantena da Discord**: finché il suo nome corrisponde, non può più scrivere, reagire né entrare in un canale vocale. La quarantena viene tolta appena cambia nome.

Discord accetta solo **una regola di profilo per server**, con al massimo 10 regex e 1 000 parole. RaidProtect ci sistema tutte le tue regole di profilo, fino a **10 regole**: “**Regola di profilo di Discord**” mostra lo spazio usato. Con il [Premium](/it/premium), RaidProtect [applica direttamente](#profile-raidprotect) quelle che non ci stanno.

Per aprirle, clicca su “**Configura**” accanto a “**Profili dei membri**” nell'Automod.

<Settings start="profileRules" />

### Aggiungere una regola {#profile-add}

Scegli il tipo di regola nel menu “**Aggiungi una regola…**”:

| Tipo | Cosa individua la regola |
| --- | --- |
| **Elenco di parole** | I nomi che contengono una delle parole. Stessi limiti e stessi caratteri jolly dei [messaggi](#rules-add). |
| **Regex** | I nomi in cui una delle regex trova un passaggio. 10 al massimo, nel dialetto di Discord. |
| **Hoisting** | I nomi che iniziano con un simbolo (`!`, `.`, `(`…) per salire in cima all'elenco dei membri. |
| **Caratteri speciali nel nome** | I nomi in lettere stilizzate (𝓐, Ⓐ, Ａ, ᴀ), che sfuggono alla ricerca e ai filtri. |
| **Alfabeti consentiti nel nome** | I nomi scritti in un alfabeto diverso da quelli scelti (latino, cirillico, greco, ebraico, arabo, coreano, giapponese, cinese, thai, indiano). Cifre, punteggiatura ed emoji passano sempre. |

Le ultime tre sono regole già pronte, mantenute da RaidProtect come quelle dei [messaggi](#rules-catalog).

### Ruoli esentati e ruolo di rinomina {#profile-common}

Due impostazioni valgono per tutte le tue regole di profilo. Si scelgono in cima alla schermata “**Profili dei membri**”:

| Impostazione | Effetto |
| --- | --- |
| “**Ruoli esentati**” | I loro membri non vengono mai messi in quarantena per il nome. 20 ruoli al massimo. |
| “**Ruolo di rinomina**” | Dato ai membri messi in quarantena, tolto appena il loro nome è corretto. Con il permesso **Cambiare nickname**, possono correggere il nome da soli. “**Crearne uno per me**” crea un ruolo che ha solo questo permesso. |

:::warning
Per dare il ruolo di rinomina, RaidProtect ha bisogno del permesso **Gestire i ruoli**, e il suo ruolo deve essere posto sopra il ruolo di rinomina. Un ruolo che ha permessi di moderazione, o gestito da un'integrazione, non viene mai dato. La schermata avvisa se c'è un problema.
:::

### Impostazioni di una regola {#profile-settings}

Clicca su una regola in “**Modifica una regola…**” per impostarne il nome, il motivo, le parole consentite e, per una regola di parole o di regex, gli esempi. Una regola di parole o di regex può anche applicare una “**Sanzione aggiuntiva**” alla quarantena, con il motivo come giustificazione. “**Nessuna, solo la quarantena**” non sanziona. Le regole già pronte mettono in quarantena, senza sanzione.

Le regole di profilo passano per le stesse [verifiche](#rules-checks) e lo stesso [salvataggio](#rules-save) delle regole sui messaggi.

### Rinomina automatica <span className="badge-premium">Premium</span> {#profile-rename}

Con il [Premium](/it/premium), RaidProtect può correggere da solo il nickname di un membro messo in quarantena, e questo toglie la quarantena. L'interruttore “**Rinomina automatica**” si trova nella schermata di ognuna delle tre regole già pronte:

| Regola | Cosa fa RaidProtect |
| --- | --- |
| **Hoisting** | Rimuove i simboli all'inizio del nickname. |
| **Caratteri speciali nel nome** | Sostituisce le lettere stilizzate con lettere normali. |
| **Alfabeti consentiti nel nome** | Rimuove le lettere degli altri alfabeti, oppure riprende un altro nome del membro (il nome visualizzato o il nome utente). |

Un membro viene rinominato solo dopo essere stato messo in quarantena dalla regola. Se non si trova nessun nome corretto, riceve invece il [ruolo di rinomina](#profile-common).

:::warning
RaidProtect ha bisogno del permesso **Gestire i nickname** per rinominare un membro. Senza, la rinomina è in pausa e la schermata lo dice.
:::

### Regole di profilo applicate da RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Con il [Premium](/it/premium), una regola di profilo può avere i propri ruoli esentati, oltre a quelli di tutte le regole: clicca su “**Modifica**” accanto a “**Parole consentite & Eccezioni**”, nella schermata della regola. Discord non sa farlo, quindi RaidProtect applica direttamente questa regola, come quelle che non ci stanno nella regola di profilo di Discord.

Il nome dei membri viene controllato al loro arrivo e a ogni cambiamento. Un nome rifiutato mette il membro in quarantena con il [ruolo Jail](./sanctions.mdx#jail), che viene tolta appena il suo nome non crea più problemi. Senza un ruolo Jail configurato, queste regole non mettono nessuno in quarantena: la schermata lo segnala.

### Regola di profilo di un amministratore {#profile-adopt}

Se un amministratore o un altro bot ha già creato la regola di profilo del server, occupa l'unico posto: le tue regole non ci entrano finché esiste (con il Premium, [le applica RaidProtect](#profile-raidprotect)). Sceglila in “**Adotta la regola…**”: le sue parole e regex diventano le tue regole, i suoi ruoli esentati diventano quelli di tutte le tue regole di profilo, e l'originale viene eliminata al salvataggio, subito prima della creazione di quella di RaidProtect.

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
- “**Parole consentite da RaidProtect**”: parole che gli elenchi di Discord bloccano a torto nella lingua del server. Per il francese, un elenco consente “retard” (che in francese significa “ritardo”) e tutte le sue forme. Selezionalo nella finestra delle parole consentite. RaidProtect tiene aggiornati questi elenchi: seguono l'ultima versione con il [Premium](/it/premium), oppure quando clicchi su “**Aggiorna le regole**” senza Premium.
- “**Parole più bloccate**” <span className="badge-premium">Premium</span>: le 20 parole degli elenchi di Discord che hanno bloccato più messaggi negli ultimi 30 giorni. Scegliile in “**Consenti**” per aggiungerle alle tue parole consentite. RaidProtect conserva solo la parola, mai il messaggio.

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

## Domande frequenti {#faq}

### Come bloccare i link sul mio server Discord?

In `/settings` > Protezione > Automod > Link, attiva “**Blocca i link**”, aggiungi i tuoi [domini consentiti](#links-domains) e salva. Per lasciar passare i link ed eliminare solo quelli pericolosi, attiva piuttosto l'[analisi dei link](#links-scan).

### I miei partner possono ancora condividere il loro invito?

Sì. Aggiungili all'allowlist del filtro Altri server, oppure lasciali fuori dalla blocklist. Puoi anche [ignorare il canale](#servers-ignored) in cui pubblichi le tue partnership.

### Cosa succede quando un membro toglie il tag rifiutato?

La sua quarantena viene revocata automaticamente.

### I moderatori vengono filtrati?

No. I membri che hanno il permesso Gestire il server o Gestire i messaggi non vengono mai presi di mira dal filtro Altri server.
