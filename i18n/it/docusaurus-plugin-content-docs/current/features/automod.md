---
title: "AutoMod Discord: filtrare link, parole e immagini"
heading: "AutoMod: filtrare link, parole e immagini"
sidebar_label: Automod
description: "Blocca link, parole vietate, inviti e immagini truffa sul tuo server Discord con l'AutoMod impostato da RaidProtect."
keywords: ["insulti", "parolacce", "parole vietate", "filtro parole", "bloccare una parola", "bloccare i link", "anti link", "inviti Discord", "pubblicità"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un link [truffa](/learn/discord-scams), un insulto o un invito a un altro server può essere pubblicato a qualsiasi ora, anche quando nessun moderatore è presente. L'**Automod** di RaidProtect elimina questi contenuti da solo, con i suoi filtri e quelli dell'**AutoMod di Discord**, riuniti in un'unica schermata. Ogni filtro ha la sua sanzione per l'autore del messaggio.

<InBrief>

- <BotIcon name="Filter" />**A cosa serve:** bloccare i link, i file, le parole, gli inviti e i nickname che non vuoi.
- <BotIcon name="ScamLens" />**Per impostazione predefinita:** il filtro [Immagini](#images) è attivo. Attivi gli altri in base alle tue esigenze.
- <BotIcon name="Settings" />**Dove impostarlo:** <SettingsPath to={['Protezione', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Come funziona l'Automod? {#working}

Due strumenti hanno quasi lo stesso nome:

- **L'AutoMod di Discord** è integrato in Discord. Blocca il messaggio **prima dell'invio**: nessuno lo vede. RaidProtect crea e imposta le sue regole per te.
- **L'Automod di RaidProtect** è la schermata che riunisce tutti i filtri. Per quelli che Discord non offre, RaidProtect legge il messaggio e lo elimina **subito dopo l'invio**.

Ecco i filtri, nell'ordine in cui la schermata li mostra:

| Filtro | Cosa colpisce | Chi lo applica |
| --- | --- | --- |
| [Immagini](#images) | Le immagini truffa note | RaidProtect |
| [File](#files) | Le estensioni rifiutate, come `.exe` | RaidProtect |
| [Link](#links) | Tutti i link, o solo quelli pericolosi | Discord per il blocco, RaidProtect per l'analisi |
| [Messaggi](#rules) | Le parole, le regex e le regole già pronte | Discord, e RaidProtect con <PremiumTag /> |
| [Altri server](#servers) | Gli inviti, i messaggi inoltrati e i tag di server | RaidProtect, o Discord se tutti gli inviti sono rifiutati |
| [Profili dei membri](#profile) | I nickname problematici | Discord, e RaidProtect con <PremiumTag /> |
| [Filtri di Discord](#discord) | Lo spam, lo spam di menzioni e le parole segnalate | Discord |

## <BotIcon name="Settings" />Configurare l'Automod {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Protezione**”.
3. Clicca su “**Configurare**” accanto a “**Automod**”.
4. Clicca su “**Configura**” accanto al filtro da impostare.

<Settings start="automod" />

Finché un filtro è disattivato, il fondo della sua schermata lo ricorda: “**Il filtro è disattivato**: le regole qui sopra non vengono applicate”, con un pulsante “**Attiva**”. Se esci dalla schermata di un filtro che hai modificato senza averlo attivato, RaidProtect ti propone di attivarlo prima di andare via (“**Lascia disattivato**” è preselezionato).

## <BotIcon name="ScamLens" />Immagini truffa {#images}

Il filtro **Immagini** è **attivo per impostazione predefinita**, senza configurare nulla.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens elimina le immagini truffa note (truffe crypto, falsi giveaway, false promozioni di casinò) e sanziona il loro autore. Scopri come funziona, la scelta della sanzione e il catalogo di immagini.

</FeatureCard>

## <BotIcon name="Rules" />Estensioni di file {#files}

Il filtro **Estensioni di file** elimina i file la cui estensione è rifiutata. Puoi bloccare alcune estensioni (blocklist) o autorizzarne solo alcune (allowlist), su tutto il server o canale per canale.

- Il tuo team (permessi **Gestire il server** o **Gestire i messaggi**) non viene mai colpito.
- Contano anche i file di un messaggio inoltrato.
- Un thread segue le regole del suo canale.

### Configurazione {#files-config}

<SettingsPath to={['Protezione', 'Automod', 'File']} />

1. Attiva il filtro con l'interruttore in alto a destra.
2. Sotto “**Tutto il server**”, scegli una modalità: “**Disattivato**”, “**Blocklist**” o “**Allowlist**”.
3. Seleziona dei **gruppi**: Eseguibili, Immagini, Video, Audio, Archivi, Documenti.
4. Se serve, scrivi altre estensioni separate da virgole, per esempio `exe, msi`. Il punto è facoltativo.

Una regola accetta al massimo 50 estensioni libere, oltre ai gruppi.

<Settings start="files" />

:::warning
Un'allowlist senza estensioni non accetta alcun file: ogni file inviato viene eliminato.
:::

### Regole per canale e per categoria {#files-channels}

Il selettore “**Aggiungi, modifica o rimuovi un canale**” serve a tutto:

- **Aggiungere una regola**: scegli “**Aggiungi un canale**”, poi un canale, un thread o una categoria. Una regola di categoria vale per tutti i suoi canali.
- **Modificare una regola**: scegli un canale già impostato.
- **Rimuovere una regola**: scegli la modalità “**Elimina**”.

Le regole si sommano: un'estensione che nessuna regola nomina passa attraverso tutte le regole. Se più regole nominano la stessa estensione, decide **la più precisa**: canale, poi categoria, poi server. Per esempio, un `.exe` consentito in un canale passa nonostante la blocklist del server.

| | Gratuito | <PremiumTag /> |
|---|---|---|
| **Regole per canale** | 1 (il primo canale configurato) | 20 canali o categorie |
| **Regola di categoria** | No | Sì |

Senza Premium, le regole in eccesso vengono conservate ma restano inattive.

### File corrotti {#files-disguised}

Un file rinominato per sembrare un'immagine o un video (un `.exe` rinominato in `.png`) viene riconosciuto: Discord non riesce a leggerlo come una vera immagine.

Un'allowlist lo rifiuta sempre. L'opzione “**Rifiuta sempre i file corrotti**” lo elimina anche in tutti i canali, anche senza allowlist.

### Sanzione {#files-sanction}

Ogni file rifiutato viene eliminato insieme al suo messaggio. In “**Sanzione dei messaggi eliminati**”, scegli inoltre una sanzione per il suo autore, oppure “**Solo messaggio eliminato**”. La sanzione si applica al massimo una volta al minuto e per membro.

Ogni messaggio eliminato viene annotato nei tuoi [log di moderazione](./moderation.mdx#logs), con il file, il canale e l'estensione in causa. Le sanzioni compaiono nella [cronologia delle sanzioni](./sanctions.mdx) con il motivo «File con un'estensione rifiutata».

### Eccezioni {#files-ignored}

In fondo alla schermata, clicca su “**Modifica**” accanto a “**Eccezioni**” per scegliere i ruoli e i membri i cui file passano sempre, al massimo 25 per ogni selettore. Per un canale, dagli piuttosto [la sua regola](#files-channels).

## <BotIcon name="Search" />Link {#links}

La schermata **Link** riunisce tutto ciò che riguarda i link pubblicati nei messaggi. Ci sono due modi:

- **[Bloccare i link](#links-block)**: tutti i link sono rifiutati, tranne quelli che autorizzi.
- **[Analizzare i link](#links-scan)**: i link passano, e RaidProtect elimina solo quelli problematici.

Puoi attivarli entrambi: l'analisi controlla allora ciò che il blocco lascia passare (ruoli e canali esentati, domini consentiti). Un'unica lista di [domini consentiti](#links-domains) vale per entrambi.

<SettingsPath to={['Protezione', 'Automod', 'Link']} />

<Settings start="links" />

### Bloccare i link {#links-block}

Discord rifiuta ogni messaggio che contiene un link, prima dell'invio, tranne verso i tuoi [domini consentiti](#links-domains) e i [siti di GIF](#links-gifs).

È la [regola già pronta](#rules-catalog) “**Link**” dei Messaggi: ha le stesse impostazioni (eccezioni, messaggio all'autore, sanzione) e parte verso Discord quando clicchi su “**Salva**”.

#### GIF {#links-gifs}

Una GIF scelta in Discord è in realtà un link. Per questo la regola lascia passare **Tenor**, **Klipy**, **Giphy** e **Imgur**. Per bloccare uno di questi siti, deselezionalo in “**Siti di GIF e immagini consentiti**” e salva.

### Analisi dei link {#links-scan}

RaidProtect segue ogni link pubblicato fino alla sua destinazione, anche se abbreviato o scritto senza `https://`, e lo confronta con elenchi di siti malevoli. Vengono controllati anche i messaggi modificati. L'analisi è disattivata per impostazione predefinita.

<SettingsPath to={['Protezione', 'Automod', 'Link', 'Analisi dei link']} />

1. Attiva l'analisi con l'interruttore in alto a destra.
2. In “**Link eliminati**”, seleziona ciò che RaidProtect elimina.
3. In “**Azione**”, scegli cosa succede dopo.

<Settings start="linkScan" />

| Tipo di link | Cosa contiene | All'inizio |
| --- | --- | --- |
| **Link pericolosi** | Phishing, truffe, virus o IP logger, che registrano l'indirizzo IP dei membri. | Eliminati |
| **Link sospetti** | Imitano un sito noto o reindirizzano in modo anomalo. Senza prove: il sito può essere onesto. | Segnalati |
| **Siti per adulti** | Pornografia ed erotismo. | Passano |
| **Siti scioccanti (gore)** | Violenza reale, ferite. | Passano |
| **Gioco d'azzardo** <PremiumTag /> | Casinò e scommesse online. | Passano |
| **Siti di incontri** <PremiumTag /> | Tinder, Badoo, Meetic e altri siti di incontri. | Passano |
| **Pirateria** <PremiumTag /> | Film, serie, giochi e software condivisi illegalmente. | Passano |
| **Link abbreviati e reindirizzamenti** <PremiumTag /> | bit.ly e altri, o link che porta a un altro sito. | Passano |

- Un link pericoloso o sospetto che **deselezioni** viene comunque segnalato al tuo team.
- I siti per adulti e i siti scioccanti restano consentiti nei **canali 18+**.
- Un **link abbreviato** viene sempre seguito: se porta a un sito pericoloso, viene trattato come un link pericoloso, senza Premium.

### Azione {#links-action}

L'azione vale per tutti i link selezionati:

- “**Solo eliminazione del messaggio**”: il messaggio sparisce, senza sanzione.
- “**Elimina e invia un avviso**”: il messaggio sparisce, e il tuo team sceglie la sanzione dall'[avviso](#links-alerts).
- **Una sanzione**: il messaggio sparisce e il suo autore viene sanzionato automaticamente, con la durata che scegli. Un membro riceve al massimo una sanzione al minuto.

L'autore di un messaggio eliminato ne viene informato nel canale con un breve messaggio, cancellato dopo 8 secondi. Puoi disattivarlo in “**Avvisi**”.

### Avvisi {#links-alerts}

Ogni avviso è una [segnalazione](./reports.md): mostra il link, l'indirizzo a cui porta e il motivo. Il tuo team la prende in carico, poi può:

- scegliere una sanzione;
- eliminare il messaggio con “**Elimina il messaggio**” (permesso **Gestire i messaggi**);
- lasciar passare il sito in futuro con “**Consenti questo dominio**” (permesso **Gestire il server**).

Gli avvisi arrivano nel tuo [canale delle segnalazioni](./reports.md#config-channel), o nei tuoi log di moderazione se non ne hai uno. Clicca su “**Modifica**” accanto a “**Avvisi**” per scegliere un altro canale, il ruolo da menzionare, o per non menzionare nessuno. Viene inviata al massimo una menzione ogni 5 minuti.

### Domini consentiti {#links-domains}

La stessa lista vale per il blocco e per l'analisi, sottodomini compresi. Scrivi i domini come `esempio.it`, uno per riga o separati da virgole. Ogni modifica si applica subito.

L'analisi non elimina mai un dominio consentito, ma resta attenta:

- se compare in un elenco di siti malevoli, ricevi un avviso;
- se reindirizza a un altro sito, viene controllata la destinazione.

**Limiti:** 25 domini, 100 con <PremiumTag />.

### Inviti {#links-invites}

Gli inviti Discord si impostano in [Altri server](#servers), e la schermata Link ricorda cosa succede loro. Quando “**Blocca i link**” è attivo:

- se Altri server li smista con una lista, il blocco li lascia passare e decidono le tue liste;
- altrimenti, vengono bloccati come gli altri link.

L'opzione “**Blocca anche gli inviti**”, nella regola Link, li rifiuta tutti, anche quelli che i tuoi elenchi accettano.

### Provare un link {#links-test}

In fondo alla schermata dell'analisi, clicca su “**Prova un link**” e incolla l'indirizzo: RaidProtect lo segue e ti dice cosa ne farebbe, senza eliminare nulla.

### Eccezioni {#links-ignored}

Per impostazione predefinita, l'analisi non controlla né il tuo team (permessi **Gestire il server** o **Gestire i messaggi**) né i bot. In “**Eccezioni**” puoi:

- includerli, tranne il proprietario del server;
- scegliere canali, ruoli e membri i cui link passano sempre.

Un bot non viene mai sanzionato, viene eliminato solo il suo messaggio.

### Impostazioni avanzate <span className="badge-premium">Premium</span> {#links-advanced}

Con <PremiumTag />, ogni tipo di link ha la sua azione: segnalare, eliminare, eliminare e avvisare, oppure eliminare e sanzionare. Scegli anche i temi consentiti nei canali 18+.

## <BotIcon name="Custom" />Messaggi {#rules}

Le regole **Messaggi** bloccano parole, regex (modelli di testo) o le [regole già pronte](#rules-catalog) di RaidProtect. Come i [Filtri di Discord](#discord), passano per l'AutoMod di Discord: il messaggio viene bloccato prima di essere inviato.

Discord accetta solo **6 regole di parole per server**. RaidProtect ci mette tutte le tue regole, fino a **25 regole**. “**Spazio su Discord**” mostra quante delle 6 sono usate, comprese quelle di altri amministratori o di altri bot. Con <PremiumTag />, RaidProtect [applica lui stesso](#rules-raidprotect) le regole che non ci stanno.

<SettingsPath to={['Protezione', 'Automod', 'Messaggi']} />

<Settings start="contentRules" />

### Aggiungere una regola {#rules-add}

Scegli il tipo di regola nel menu “**Aggiungi una regola…**”:

| Tipo | Cosa blocca la regola |
| --- | --- |
| **Elenco di parole** | I messaggi che contengono una delle parole o espressioni, una per riga. |
| **Regex** | I messaggi in cui una delle regex trova un passaggio, una regex per riga. Riservato agli esperti: una regex scritta male blocca messaggi normali. |
| **Menzioni** | Le menzioni di membri e ruoli scritte in un messaggio: tutte tranne quelle scelte, oppure solo quelle scelte. |
| **Regola già pronta** | Vedi [Regole già pronte](#rules-catalog). |

- **Caratteri jolly:** `parola*` blocca ciò che inizia con «parola», `*parola*` tutto ciò che la contiene.
- **Parole e regex insieme:** una regola di parole può ricevere anche regex, e viceversa. La sua schermata ha una riga “**Parole bloccate**” e una riga “**Regex**”, e blocca il messaggio appena una delle due trova qualcosa.
- **Menzioni:** il ping di una risposta passa sempre, e `@everyone` e `@here` non sono interessati.
- **Esempio:** è consigliato un messaggio da bloccare, per le [verifiche](#rules-checks).

Oltre 25 regole sui messaggi, eliminane una per aggiungerne un'altra.

<details>
<summary>Limiti delle regole e sintassi delle regex</summary>

| Elemento | Limite |
| --- | --- |
| **Parole bloccate** | 1 000 per regola, 60 caratteri al massimo ciascuna |
| **Regex** | 10 per regola, 260 caratteri al massimo ciascuna |
| **Membri e ruoli di una regola Menzioni** | 25 membri e 25 ruoli |
| **Parole consentite** | 100 per regola, 60 caratteri al massimo ciascuna |
| **Eccezioni** | 25 ruoli e 25 canali o categorie |
| **Esempi** | 10 messaggi da bloccare e 10 da lasciar passare |

Le regex si scrivono nel dialetto di Discord (Rust): senza asserzioni lookahead o lookbehind né backreference. Provale prima su [regex101](https://regex101.com/?flavor=rust). Una regex che Discord rifiuterebbe viene segnalata prima del salvataggio, con il passaggio in causa.

</details>

### Regole già pronte {#rules-catalog}

RaidProtect scrive e mantiene queste regole per te:

| Regola | Cosa blocca |
| --- | --- |
| **Emoji nativi** | Le emoji Unicode (😀, 🎉...), bandiere comprese. Le emoji personalizzate dei server passano, come quelle che aggiungi in “**Emoji consentiti**”. |
| **Alfabeti consentiti** | I messaggi scritti in un alfabeto diverso da quelli scelti (latino, cirillico, greco, ebraico, arabo, coreano, giapponese, cinese, thailandese, indiano). Cifre, punteggiatura ed emoji passano sempre. |
| **Zalgo** | Il testo sovraccarico di accenti impilati, che sborda sui messaggi vicini. |
| **Caratteri invisibili** | Gli spazi invisibili usati per aggirare i filtri o per inviare messaggi vuoti. |
| **Link** | I messaggi che contengono un link, compresi i link mascherati e i link scritti senza `https://` verso le estensioni di dominio più usate dalle truffe (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Inviti** | Tutti gli inviti Discord, tranne l'indirizzo personalizzato del tuo server. |
| **Formattazione** | La formattazione scelta: titoli grandi, testo piccolo, citazioni, elenchi, blocchi di codice, spoiler, link mascherati. |

Due di queste regole si attivano anche altrove nell'Automod:

- **Link**, dalla schermata [Link](#links-block). Segue i tuoi [domini consentiti](#links-domains) e lascia passare le [GIF](#links-gifs), a meno che tu non deselezioni il loro sito.
- **Inviti**, con la modalità “**Tutti rifiutati**” di [Altri server](#servers-working).

Quando una regola ha una nuova versione, la sua riga “**Versione**” lo dice. Senza Premium, clicca su “**Aggiorna**”. Con <PremiumTag />, passa da sola all'ultima versione.

### Impostazioni di una regola {#rules-settings}

Clicca su una regola in “**Modifica una regola…**” per impostare:

| Impostazione | Effetto |
| --- | --- |
| “**Parole consentite & Eccezioni**” | Le parole, i ruoli e i canali che la regola lascia passare. |
| “**Nome, messaggio e motivo**” | Il nome della regola, il messaggio mostrato all'autore del messaggio bloccato al posto di quello di Discord, e il motivo allegato alle sanzioni. |
| “**Sanzione**” | La sanzione di RaidProtect applicata quando la regola blocca un messaggio. Una nuova regola parte con un timeout di 10 minuti. “**Nessuna, solo messaggio bloccato**” non sanziona. |
| “**Esempi**” | Messaggi che la regola deve bloccare, e altri, simili, che deve lasciar passare. Quando un messaggio da lasciar passare viene bloccato, la schermata cita la parola o la regex in causa. |

- **Parole consentite:** non attivano mai la regola, anche se contengono una parola bloccata. I caratteri jolly `*` sono accettati. Le regole Zalgo, Caratteri invisibili e Formattazione non ne hanno.
- **Eccezioni:** scegli ruoli e canali o categorie, al massimo 25 per ciascuno. Una categoria copre tutti i suoi canali. Un singolo membro non può essere esentato. Discord accetta 20 ruoli per regola: oltre, la regola deve essere [applicata da RaidProtect](#rules-raidprotect).
- **Messaggio proprio di una regola:** le costa una delle 6 regole di Discord, condivisa solo con le regole che hanno lo stesso messaggio.
- **Più regole sullo stesso messaggio:** si applica la sanzione più pesante.

### Sapere dove viene applicata una regola {#rules-placement}

Sotto la descrizione della regola, una riga lo dice:

- “**Discord, regola « Messaggi »**”: la applica Discord.
- “**RaidProtect**”: la applica RaidProtect, con <PremiumTag />.
- “**Non applicata**”, con il motivo: le 6 regole di Discord sono piene, troppe eccezioni, oppure un modello che Discord non sa leggere.

Quando le 6 regole di Discord sono piene, i posti vanno alle regole più vecchie. Senza Premium, l'elenco lo segnala: disattiva una regola che può aspettare, e il suo posto passa alla successiva al salvataggio.

### Regole applicate da RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Una regola che non sta su Discord viene applicata da RaidProtect, con le stesse parole, le stesse eccezioni e la stessa sanzione. Succede quando:

- le 6 regole di parole di Discord sono piene;
- la regola esenta più di 20 ruoli;
- Discord non sa leggere il suo modello;
- una [regola di profilo](#profile-raidprotect) ha eccezioni proprie, oppure la regola di profilo del server appartiene a un amministratore o a un altro bot.

Discord blocca un messaggio prima dell'invio. RaidProtect, invece, lo elimina subito dopo, e controlla anche i messaggi modificati. I membri che hanno il permesso **Amministratore** o **Gestire il server** non vengono mai colpiti, come su Discord.

“**Budget di esecuzione**”, in cima all'elenco, mostra la quota già usata da queste regole. Una regola che lo farebbe superare viene rifiutata: alleggeriscila, oppure disattivane un'altra. Se una regola diventa troppo pesante da verificare, RaidProtect la sospende e la sua schermata lo dice: modifica il suo modello per riattivarla.

Se il server perde il Premium, queste regole vengono conservate ma non sono più applicate.

</PremiumCard>

### Verifiche prima del salvataggio {#rules-checks}

Prima di salvare, RaidProtect testa ogni regola:

- **Sui tuoi esempi**, a ogni modifica: deve bloccare i messaggi da bloccare e lasciar passare gli altri.
- **Su messaggi e nickname normali**, in più lingue. Se ne bloccasse una parte rilevante, RaidProtect ti avvisa con degli esempi, e rifiuta di salvarla oltre un certo limite.
- **Rispetto alle altre regole**: una regola che bloccherebbe tutti i messaggi, o che esiste già in doppio, viene rifiutata.

Una regola da correggere impedisce il salvataggio: la schermata dice quale e perché.

### Salvare {#rules-save}

Le tue modifiche restano in attesa finché non clicchi su “**Salva**”: partono poi verso Discord in un colpo solo. “**Annulla le modifiche**” torna all'ultima versione salvata. La schermata dell'Automod ricorda le modifiche non salvate, con chi le ha fatte.

:::warning
RaidProtect ha bisogno del permesso **Gestire il server** per creare le sue regole AutoMod, e di **Escludere temporaneamente i membri** per applicare le esclusioni.
:::

### Regole di altri amministratori {#rules-adopt}

RaidProtect non modifica le regole di parole create da un amministratore o da un altro bot. Sono elencate in “**Regole di altri amministratori**”.

Scegline una in “**Adotta una regola…**” per gestirla da RaidProtect: diventa una sola regola, con le sue parole, le sue regex, le sue eccezioni e il suo messaggio, e l'originale viene eliminata dopo la creazione delle regole di RaidProtect.

Se una regola adottata non trova posto su Discord, la schermata avvisa che l'originale verrà eliminata senza essere sostituita: falle spazio, oppure rimuovila per tenere l'originale.

## <BotIcon name="Invite" />Altri server {#servers}

Il filtro **Altri server** controlla ciò che rimanda ad altri server Discord: gli **inviti**, i **messaggi inoltrati**, i **link di canali** e i **link di eventi**, oltre ai **tag di server** mostrati dai tuoi membri. Blocca la pubblicità selvaggia e i server concorrenti o malevoli, senza toccare i tuoi partner.

### Come funziona? {#servers-working}

Tre comportamenti si impostano separatamente:

| Comportamento | Cosa succede se viene rifiutato |
|---|---|
| **Invito** | Il messaggio che contiene l'invito viene eliminato. |
| **Messaggio inoltrato o link di un canale** | Il messaggio inoltrato da quel server, o contenente un link a uno dei suoi canali o dei suoi eventi, viene eliminato. |
| **Tag del server visualizzato** | Il membro viene messo in **quarantena** con il [ruolo Jail](./sanctions.mdx#jail). Viene revocata non appena toglie il tag. |

Ognuno segue una di queste modalità:

| Modalità | Effetto |
|---|---|
| “**Disattivato**” | Non viene filtrato nulla. |
| “**Blocklist**” | I server dell'elenco sono rifiutati, gli altri passano. |
| “**Allowlist**” | Solo i server dell'elenco passano, tutti gli altri sono rifiutati. |
| “**Tutti rifiutati**”, solo per gli inviti | Discord rifiuta ogni invito prima dell'invio, senza considerare le tue liste. È la [regola già pronta](#rules-catalog) “**Inviti**”. |

**Cosa viene letto.** Contano anche i link d'invito `ptb.` e `canary.`. Gli inviti nascosti in un embed, in un componente o in un messaggio inoltrato vengono letti, come i messaggi modificati in un secondo momento.

**Cosa passa sempre.** Il tuo server, con qualsiasi suo invito, e gli inviti e i tag dei server di RaidProtect. Il tuo team (permessi **Gestire il server** o **Gestire i messaggi**) non viene mai colpito.

### Configurazione {#servers-config}

<SettingsPath to={['Protezione', 'Automod', 'Altri server']} />

Attiva il filtro con l'interruttore in alto a destra, poi scegli una modalità per ogni comportamento.

<Settings start="serverRefs" />

:::tip
Per autorizzare solo gli inviti dei tuoi partner, imposta “**Invito**” su “**Allowlist**” e aggiungi i tuoi partner all'allowlist. Un'allowlist vuota rifiuta tutti gli inviti verso altri server.
:::

### Elenchi di server {#servers-lists}

<SettingsPath to={['Protezione', 'Automod', 'Altri server', 'Liste']} />

Questa schermata riunisce, dall'alto in basso, la blocklist e i suoi due [interruttori](#servers-switches), l'allowlist e i suoi due interruttori, poi gli [inviti di amicizia e di gruppo](#servers-private). Ogni lista ha il suo selettore, “**Blocklist**” e “**Allowlist**”, con il numero di server che contiene.

1. Nel selettore dell'elenco, scegli “**Aggiungi server**”.
2. Incolla uno o più inviti ancora validi (per es. `discord.gg/esempio`), separati da virgole, spazi o a capo.

RaidProtect ne legge il nome e l'identificativo di ogni server. Un identificativo da solo non è accettato. Un invito non valido o scaduto viene segnalato senza bloccare gli altri. Un server già presente nell'altra lista cambia lista.

Per rimuovere dei server, selezionali nel selettore della loro lista.

**Limiti:** 25 server per lista, 50 per lista con <PremiumTag />. Un secondo selettore mostra il seguito della lista oltre i 25 server. Senza Premium, è disattivato e annuncia i 25 posti in più. Un server che torna al piano gratuito mantiene le sue voci.

#### Interruttori degli elenchi {#servers-switches}

Quattro interruttori completano le liste senza occupare posto. Ognuno si legge come una voce della sua lista: “**Includi**” la aggiunge, “**Rimuovi**” la toglie.

| Interruttore | Lista | Effetto sugli inviti |
|---|---|---|
| “**Server 18+**” | Blocklist | Rifiuta quelli verso un server che Discord segna come 18+. |
| “**Server con meno di 1 000 membri**” | Blocklist | Rifiuta quelli verso i piccoli server. |
| “**Server verificati**” | Allowlist | Accetta quelli verso un server verificato da Discord (marchi, editori, creator) e i server ufficiali di Discord, come Discord Town Hall e Discord Developers. |
| “**Server con più di 10 000 membri**” | Allowlist | Accetta quelli verso i grandi server. |

Gli interruttori della blocklist servono solo se “**Invito**” è in blocklist, e quelli dell'allowlist solo se è in allowlist. Un interruttore senza effetto lo segnala sotto il suo nome.

I messaggi inoltrati, i link di canale e i tag portano solo l'identificativo del server: le soglie di membri e il 18+ non li riguardano. I server verificati, invece, valgono anche per gli altri comportamenti impostati in allowlist.

Con <PremiumTag />, le due soglie di membri si personalizzano: il pulsante “**Configura**” sostituisce “**Includi**” e apre una finestra in cui selezioni l'interruttore e scrivi il numero di membri (fino a 1 000 000). Se lasci vuoto, la soglia riprende il valore predefinito, 1 000 per i piccoli server e 10 000 per i grandi.

#### Inviti di amicizia e di gruppo <span className="badge-premium">Premium</span> {#servers-private}

Un invito di amicizia o di gruppo privato non porta a nessun server. In fondo alla schermata delle liste, il selettore “**Inviti di amicizia e di gruppo**” ne decide la sorte a parte, non appena la modalità “**Invito**” non è su “**Disattivato**”:

- “**Segui la lista**” *(predefinito)*: passano con la blocklist e vengono eliminati con l'allowlist.
- “**Sempre consentiti**”: accettati, qualunque sia la lista.
- “**Sempre rimossi**”: eliminati, qualunque sia la lista.

Senza Premium, seguono sempre la lista.

### Sanzione {#servers-sanction}

Ogni messaggio rifiutato viene eliminato. In “**Sanzione dei messaggi eliminati**”, scegli inoltre una sanzione per il suo autore, oppure “**Solo messaggio eliminato**”. Per un timeout, un jail o un bando, scegli anche la sua durata.

La sanzione si applica al massimo una volta al minuto e per membro: un membro che incolla più inviti di fila viene sanzionato una sola volta.

Se l'[AutoMod di Discord](./anti-spam.mdx#automod) ha già bloccato il messaggio, non c'è niente da eliminare: applichiamo la nostra sanzione solo se è più pesante di quella di Discord.

### Eccezioni {#servers-ignored}

La schermata “**Eccezioni**” raggruppa ciò che il filtro lascia sempre passare, al massimo 25 per ogni selettore. I messaggi interessati non vengono né eliminati né sanzionati:

- “**Canali e categorie ignorati**”: tutti i messaggi di questi canali, dei loro thread e dei canali di queste categorie. Per esempio, il tuo canale di partnership. Si possono scegliere anche i canali annunci e i forum.
- “**Ruoli ignorati**”: tutti i messaggi di un membro che ha uno di questi ruoli.
- “**Membri ignorati**”: tutti i messaggi di questi membri. Comodo per un membro del tuo team che pubblica gli inviti dei tuoi partner senza avere il permesso Gestire i messaggi.

Il controllo del **tag del server** mostrato resta attivo nei canali ignorati: riguarda il membro, non il canale in cui scrive.

### Log {#servers-logs}

Ogni sanzione e ogni quarantena sono annotate nei tuoi [log di moderazione](./moderation.mdx#logs), con il server e il canale interessati. Viene annotato anche un messaggio eliminato senza sanzione (“**Solo messaggio eliminato**”).

Le sanzioni compaiono nella [cronologia delle sanzioni](./sanctions.mdx), con uno di questi motivi:

- «Invito a un server rifiutato»;
- «Invito di amicizia o di gruppo rifiutato» <PremiumTag />;
- «Messaggio inoltrato, link di un canale o di un evento di un server rifiutato»;
- «Tag di un server rifiutato».

## <BotIcon name="User" />Profili dei membri {#profile}

Le regole **Profili dei membri** individuano i nomi problematici: simboli per salire in cima all'elenco dei membri, lettere stilizzate, altri alfabeti, o parole e regex a tua scelta.

Il membro viene **messo in quarantena da Discord**: finché il suo nome corrisponde, non può più scrivere, reagire né entrare in un canale vocale. La quarantena viene tolta appena cambia nome.

Discord accetta solo **una regola di profilo per server**, con al massimo 10 regex e 1 000 parole. RaidProtect ci mette tutte le tue regole di profilo, fino a **10 regole**: “**Regola di profilo di Discord**” mostra lo spazio usato. Con <PremiumTag />, RaidProtect [applica lui stesso](#profile-raidprotect) quelle che non ci stanno.

<SettingsPath to={['Protezione', 'Automod', 'Profili dei membri']} />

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

Clicca su una regola in “**Modifica una regola…**” per impostare il suo nome, il suo motivo, le sue parole consentite e, per una regola di parole o di regex, i suoi esempi.

Una regola di parole o di regex può anche applicare una “**Sanzione aggiuntiva**” oltre alla quarantena, con il motivo come motivazione. “**Nessuna, solo la quarantena**” non sanziona. Le regole già pronte mettono in quarantena, senza sanzione.

Le regole di profilo passano per le stesse [verifiche](#rules-checks) e lo stesso [salvataggio](#rules-save) delle regole sui messaggi.

### Rinomina automatica <span className="badge-premium">Premium</span> {#profile-rename}

Con <PremiumTag />, RaidProtect può correggere da solo il nickname di un membro messo in quarantena, e questo toglie la quarantena. L'interruttore “**Rinomina automatica**” si trova nella schermata di ciascuna delle tre regole già pronte:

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

Con <PremiumTag />, una regola di profilo può avere i propri ruoli esentati, in più di quelli di tutte le regole: clicca su “**Modifica**” accanto a “**Parole consentite & Eccezioni**”, nella schermata della regola. Discord non sa farlo, quindi RaidProtect applica questa regola lui stesso, come quelle che non stanno nella regola di profilo di Discord.

Il nome dei membri viene controllato al loro arrivo e a ogni cambio. Un nome rifiutato mette il membro in quarantena con il [ruolo Jail](./sanctions.mdx#jail), e la quarantena viene tolta appena il suo nome non crea più problemi. Senza un ruolo Jail configurato, queste regole non mettono in quarantena nessuno: la schermata lo segnala.

### Regola di profilo di un amministratore {#profile-adopt}

Se un amministratore o un altro bot ha già creato la regola di profilo del server, occupa l'unico posto: le tue regole non ci entrano finché esiste. Con <PremiumTag />, [RaidProtect le applica](#profile-raidprotect) comunque.

Per riprenderla, scegli “**Adotta la regola…**”:

- le sue parole e regex diventano le tue regole;
- i suoi ruoli esentati diventano quelli di tutte le tue regole di profilo;
- l'originale viene eliminata al salvataggio, subito prima della creazione di quella di RaidProtect.

## <BotIcon name="Discord" />Filtri di Discord {#discord}

I **Filtri di Discord** sono i tre filtri dell'AutoMod di Discord, impostati da RaidProtect. Li applica Discord stesso: il messaggio viene bloccato prima di essere inviato, e nessuno lo vede.

- **Spam di menzioni**: blocca un messaggio che menziona troppi membri e ruoli insieme.
- **Spam**: blocca i messaggi che Discord riconosce come spam. Cosa sia spam lo decide Discord da solo.
- **Parole segnalate**: blocca le parole degli elenchi che Discord tiene aggiornati.

<SettingsPath to={['Protezione', 'Automod', 'Filtri di Discord']} />

Scegli un filtro, poi attivalo con il suo interruttore. Un filtro mai impostato parte disattivato. RaidProtect ha bisogno del permesso **Gestire il server** per creare e modificare le regole AutoMod di Discord.

### Spam di menzioni {#discord-mentions}

- “**Menzioni per messaggio**”: scegli al massimo 5, 10, 15, 20, 30 o 50 menzioni per messaggio (20 per impostazione predefinita), oppure clicca su “**Personalizzato**” per un numero qualsiasi da 1 a 50. Ogni membro e ogni ruolo contano una volta.
- “**Rilevamento dei raid di menzioni**”: Discord rileva anche le menzioni inviate a raffica su più messaggi. È attivo per impostazione predefinita.

### Parole segnalate {#discord-words}

- “**Elenchi di Discord**”: seleziona gli elenchi da bloccare, “**Volgarità**”, “**Contenuti sessuali**” e “**Insulti e ingiurie**”. Gli ultimi due sono selezionati per impostazione predefinita.
- “**Parole consentite**”: parole mai bloccate, anche se sono in un elenco. Una parola per riga o separate da virgole, al massimo 60 caratteri per parola e 1 000 parole. I caratteri jolly `*` di Discord sono accettati.
- “**Parole più bloccate**” <PremiumTag />: le 20 parole degli elenchi di Discord che hanno bloccato più messaggi negli ultimi 30 giorni. Scegli quelle da aggiungere alle tue parole consentite in “**Consenti**”. RaidProtect conserva solo la parola, mai il messaggio.

#### Parole consentite da RaidProtect {#discord-allowed-words}

Gli elenchi di Discord bloccano a torto alcune parole nella lingua del server. L'opzione “**Parole consentite da RaidProtect**” le lascia passare: in francese, un elenco autorizza «retard» e tutte le sue forme. Selezionala nella finestra delle parole consentite.

RaidProtect tiene aggiornati questi elenchi: seguono l'ultima versione con <PremiumTag />, o quando clicchi su “**Aggiorna le regole**” senza Premium.

### Impostazioni comuni {#discord-common}

Ogni filtro ha le sue impostazioni:

| Impostazione | Effetto |
|---|---|
| “**Eccezioni**” | I ruoli (al massimo 20) e i canali o le categorie (al massimo 25) che il filtro lascia passare. Una categoria copre tutti i suoi canali. Discord non permette di esentare un singolo membro. |
| “**Messaggio all'autore**” | Il messaggio che Discord mostra all'autore del messaggio bloccato. Lascia vuoto per non mostrarne nessuno. |
| “**Canale dell'avviso**” | Il canale in cui Discord pubblica un avviso con il messaggio bloccato. Senza canale, nessun avviso. |
| “**Sanzione**” | La sanzione di RaidProtect applicata quando Discord blocca un messaggio: avvertimento, timeout (10 minuti per impostazione predefinita), jail, espulsione, softban o bando. “**Nessuna, solo messaggio bloccato**” non sanziona. |

Le modifiche partono verso Discord quando salvi.

### Regole già create in Discord {#discord-existing}

Discord accetta un solo filtro per tipo su ogni server. Se ne hai già impostato uno nelle impostazioni del server, RaidProtect lo riprende con le sue impostazioni e il suo nome: lo modifica, non lo sostituisce mai.

## Domande frequenti {#faq}

### Come bloccare i link sul mio server Discord?

In `/settings` > Protezione > Automod > Link, attiva “**Blocca i link**”, aggiungi i tuoi [domini consentiti](#links-domains) e salva. Per lasciar passare i link ed eliminare solo quelli pericolosi, attiva piuttosto l'[analisi dei link](#links-scan).

### Come vietare delle parole su Discord?

Da `/settings` > Protezione > Automod > Messaggi, aggiungi una regola “**Elenco di parole**”, scrivi una parola per riga e salva. Discord blocca allora il messaggio prima dell'invio. Per insulti e contenuti sessuali, puoi anche attivare gli elenchi già pronti di Discord nelle [Parole segnalate](#discord-words).

### Come bloccare gli inviti verso altri server Discord?

Attiva il filtro [Altri server](#servers) e imposta “**Invito**” su “**Tutti rifiutati**”: Discord rifiuta allora ogni invito prima dell'invio. Per lasciar passare certi server, scegli “**Allowlist**” e aggiungili all'elenco.

### Qual è la differenza tra l'AutoMod di Discord e l'Automod di RaidProtect?

L'AutoMod di Discord è integrato in Discord e blocca un messaggio prima dell'invio. L'Automod di RaidProtect imposta questi filtri per te e ne aggiunge di suoi: immagini truffa, estensioni di file, analisi dei link e smistamento degli inviti. RaidProtect elimina allora il messaggio subito dopo l'invio.

### Perché l'AutoMod non blocca un messaggio?

Discord non colpisce mai i membri che hanno il permesso Amministratore o Gestire il server: prova con un account senza questi permessi. Verifica poi di aver cliccato su “**Salva**”, che il ruolo o il canale non siano nelle eccezioni, e che la regola non sia segnata “[**Non applicata**](#rules-placement)”.

### L'Automod di RaidProtect è gratuito?

Sì, tutti i filtri si usano gratuitamente. Il [Premium](/premium) aggiunge soprattutto limiti più alti (domini, server, regole per canale), altri tipi di link da eliminare, la rinomina automatica e le regole che non stanno su Discord.

### I miei partner possono ancora condividere il loro invito?

Sì. Aggiungili all'allowlist del filtro Altri server, oppure lasciali fuori dalla blocklist. Puoi anche [ignorare il canale](#servers-ignored) in cui pubblichi le tue partnership.

### Cosa succede quando un membro toglie il tag rifiutato?

La sua quarantena viene revocata automaticamente.

### I moderatori vengono filtrati?

No. I membri che hanno il permesso Gestire il server o Gestire i messaggi non vengono mai presi di mira dal filtro Altri server.
