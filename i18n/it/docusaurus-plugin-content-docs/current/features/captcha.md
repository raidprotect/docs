---
title: "Captcha Discord: verificare i nuovi membri"
heading: "Captcha: verificare i nuovi membri"
sidebar_label: Captcha (Verifica)
description: "Aggiungi un captcha all'ingresso del tuo server Discord: ogni nuovo membro dimostra di essere umano e raid e selfbot restano fuori."
keywords: ["verifica", "verificare i membri", "umano o bot", "bot in entrata", "selfbot", "anti bot"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

I [raid](/learn/discord-raid) e i [selfbot](/learn/self-bot) fanno entrare account automatici sul tuo server Discord. Il **captcha** di RaidProtect li ferma all'ingresso: ogni nuovo membro deve risolvere un piccolo puzzle prima di accedere ai tuoi canali. È facoltativo, e scegli tu quando imporlo: a ogni arrivo, solo durante un raid, o anche per gli account sospetti.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**A cosa serve:** far entrare gli umani e bloccare gli account automatici prima del loro primo messaggio.
- <BotIcon name="Time" />**Predefinito:** una volta attivato, si applica a ogni arrivo, con 3 tentativi e 30 secondi per risolvere il puzzle.
- <BotIcon name="Settings" />**Dove impostarlo:** <SettingsPath to={['Arrivi', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Come funziona il captcha? {#working}

Un raid si basa quasi sempre su account usa e getta, creati in serie, che entrano tutti in pochi secondi. Un umano risolve un piccolo puzzle senza sforzo; uno script non ci riesce, o si fa notare. Il captcha ferma quindi questi account **prima** che possano scrivere un solo messaggio.

Si basa su un ruolo **@Non verificato** e un canale **#verifica**. Quando un utente entra nel tuo server:

1. **Aspetta all'ingresso.** Gli diamo il ruolo **@Non verificato**, che limita il suo accesso al solo canale **#verifica**. Viene menzionato lì, poi la menzione viene eliminata: così ritrova il canale.
2. **Supera la prova.** Clicca sul pulsante “**Verifica**” del messaggio “**Sistema di verifica**” e risolve un puzzle nell'[Activity RaidProtect](#activity), senza lasciare Discord. Se hai scelto il [tastierino in Discord](#keypad), digita invece un codice mostrato in un'immagine.
3. **Se riesce, entra.** Il ruolo **@Non verificato** viene tolto e il membro accede al server. A quel punto riceve i suoi [ruoli automatici](./onboarding.md#autorole) e il suo [messaggio di benvenuto](./onboarding.md#welcome-message).
4. **Se esaurisce i tentativi, viene sanzionato.** In base alla [tua impostazione](#difficulty), viene espulso, messo in jail o bloccato per qualche minuto prima di poter riprovare. Un [secondo fallimento in meno di 24 ore](#lock) blocca il captcha per 24 ore.

**Un membro che non tenta il captcha non viene espulso per impostazione predefinita.** Resta sul server, senza accesso, finché non viene verificato. Puoi impostare un [tempo prima dell'espulsione](#timeout).

**Il messaggio “Sistema di verifica”** è lo stesso per tutti i nuovi arrivati, e nessuno può scrivere in **#verifica**. Il suo pulsante “**Translate**” lo traduce nella lingua del membro. Se il messaggio viene eliminato, RaidProtect lo ripubblica da solo al prossimo arrivo, all'apertura della schermata Captcha o con `/display`.

**Nei log**, ogni arrivo viene registrato con la data di creazione dell'account, insieme a successi, fallimenti e tempi scaduti. Il log di un successo indica la prova superata (“**Puzzle dell'Activity**”, “**Tastierino in Discord**” o “**Codice inserito**”) e il tempo impiegato.

:::warning
RaidProtect imposta da solo i permessi del ruolo **@Non verificato**. Puoi rinominare il ruolo e il canale, ma non eliminarli. RaidProtect ha bisogno dei permessi `KICK_MEMBERS` e `MANAGE_ROLES`, e deve essere posizionato sopra il ruolo **@Non verificato**.
:::

### Il puzzle nell'Activity {#activity}

Il pulsante “**Verifica**” apre l'**Activity RaidProtect**: il membro risolve un piccolo puzzle direttamente in Discord, sia da computer sia da mobile, nei colori del tuo server e con i link dei canali del tuo [Processo di benvenuto](../guides/onboarding.md). Su un server [Premium](/premium) che ha un'icona, questa compare al posto del logo RaidProtect. Una volta verificato, vi scopre la sua [scheda di benvenuto](./onboarding.md#welcome-message).

L'Activity sceglie a caso una delle sue due prove, tra quelle selezionate nella [Difficoltà](#difficulty):

- **Trascinare il pezzo:** il membro trascina il logo (o l'icona del tuo server) fino al suo posto.
- **Collegare i punti:** il membro traccia una linea che collega i punti in ordine (da 1 a 4, per esempio), senza sollevare il dito.

Durante un raid, o per un membro che ha appena fallito, l'Activity può proporre una prova più impegnativa. Ogni prova verifica anche il gesto del membro: un tracciato troppo perfetto, riprodotto o generato da uno script viene individuato, anche quando il pezzo arriva al posto giusto.

<details>
<summary>Tutti i casi: puzzle fallito, robot, revisione del team, consenso rifiutato</summary>

- **Puzzle fallito:** ogni fallimento consuma un tentativo, e la sanzione prevista scatta quando i tentativi sono esauriti. L'Activity comunica prima l'esito al membro, poi la sanzione viene applicata.
- **Successo:** il membro viene verificato quando lascia la schermata di successo. Se clicca su “**Verifica**” nel frattempo, la sua convalida si applica subito invece di rilanciare l'Activity.
- **Robot:** un captcha risolto da un automa viene sanzionato subito, come all'esaurimento dei tentativi: espulsione, jail o blocco secondo la tua impostazione.
- **Revisione da parte del tuo team:** in caso di dubbio, il membro resta bloccato all'ingresso, senza un tempo che scorre, e il tuo team riceve un rapporto automatico del captcha. Arriva nel canale delle [segnalazioni](./reports.md), in mancanza nei [log del captcha](#logs), in mancanza nei log del server. Una volta preso in carico, il rapporto propone “**Lascia entrare**”, “**Collega a un altro membro**” (con l'[Identity Update](#activity-alts)) e “**Rifiuta**”, che applica la tua azione di fallimento del captcha (espulsione, jail o blocco): il menu delle sanzioni non compare.
- **Jail dopo tentativi esauriti:** questo jail non ha durata e apre anche un rapporto di revisione. “**Lascia entrare**” toglie il jail e convalida il membro; altrimenti sanzionalo.
- **Consenso rifiutato:** se il passaggio di [consenso](#consent) viene mostrato e il membro rifiuta che il suo dispositivo venga verificato, subisce l'azione di fallimento come dopo dei tentativi esauriti (espulsione, jail o blocco).

</details>

### Se l'Activity non si apre {#fallback}

Su alcuni dispositivi l'Activity non si avvia. Dopo qualche secondo, il membro riceve allora un pulsante “**Verifica nel browser**”: la stessa verifica si apre nel suo browser, dove accede con Discord. Il link passa dal proxy di Discord, quindi nemmeno qui RaidProtect vede il suo indirizzo IP. Se nemmeno la pagina si apre, un nuovo clic su “**Verifica**” rinvia lo stesso link.

### Il tastierino in Discord {#keypad}

Alcuni membri esitano ad aprire un'Activity, che scambiano per una truffa. Puoi proporre loro invece un codice da digitare su un tastierino, in un messaggio Discord: nel selettore “**[Stato](#display-mode)**”, scegli “**Tastierino in Discord (sconsigliato)**”.

- Il pulsante “**Verifica**” invia al membro, in un messaggio effimero, un'immagine con un codice di 5 caratteri (cifre e lettere dalla A alla F) e un tastierino di 16 tasti, mescolati a ogni captcha. “**Cancella**” ricomincia l'inserimento.
- Il codice viene valutato una volta completo. Un codice sbagliato costa un tentativo, con gli stessi [tentativi e la stessa azione di fallimento](#difficulty) del puzzle.
- In caso di successo, il membro vede tra quanto tempo accede al server (una quindicina di secondi) e può cliccare su “**Ricevi le notifiche delle sanzioni**” per aggiungere RaidProtect al suo account: verrà avvisato di una sanzione anche dopo aver lasciato il server.
- Il messaggio “**Sistema di verifica**” resta lo stesso, e il [test del team](#test-mode) propone il tastierino: viene mostrato solo il risultato, non viene applicato nulla.

:::warning Perché sconsigliato?
Il tastierino non individua i doppi account, e un bot lo risolve più facilmente dell'Activity. La schermata Captcha lo ricorda sotto lo stato. Mantieni l'Activity, a meno che i tuoi membri non la rifiutino davvero.
:::

Passare dall'Activity al tastierino, o viceversa, lascia al suo posto il messaggio del captcha. Il [consenso dell'Activity](#consent) non si applica al tastierino: il suo selettore scompare dalla schermata.

### Privacy: nessun indirizzo IP {#privacy}

RaidProtect non recupera l'indirizzo IP dei membri che superano il captcha, e l'Activity lo mostra lei stessa al membro.

Per individuare gli automi e i doppi account, l'Activity verifica il dispositivo del membro. Ciò che rileviamo serve a riconoscere un dispositivo già visto, non a sapere chi lo usa. Il passaggio che informa il membro e gli chiede il consenso si imposta con il [consenso](#consent).

<details>
<summary>Cosa rileva RaidProtect, e cosa non rileva</summary>

- **In Discord, senza sito esterno:** l'Activity si apre in Discord, e i suoi scambi passano dal proxy di Discord, che non ci trasmette l'indirizzo IP del membro. Non lo vediamo mai, quindi non possiamo né conservarlo né confrontarlo. Vale anche per la [verifica nel browser](#fallback). Nemmeno il bot lo riceve: Discord non lo fornisce a nessun bot.
- **Il tuo team vede solo il risultato:** successo, fallimento, revisione o collegamento di doppi account, mai le caratteristiche del dispositivo.

</details>

Un membro può chiedere la cancellazione dei suoi dati di verifica scrivendo a [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Deve allora rifare il captcha, e le sue sanzioni restano.

Per capire i diversi modi di verificare i membri, leggi il nostro articolo sul [captcha e la verifica su Discord](/learn/captcha-discord).

### Doppi account individuati dal captcha <span className="badge-experiment">Sperimentazione</span> {#activity-alts}

Con l'[Identity Update](./alt-accounts.md), l'Activity individua anche i nuovi arrivati probabilmente gestiti dalla stessa persona di un membro del tuo server:

<details>
<summary>Collegamento sicuro, collegamento probabile, collegamento non applicato: cosa succede in ogni caso</summary>

- **Collegamento sicuro:** gli account vengono collegati automaticamente in [`/alt`](./alt-accounts.md#alt). I log del captcha lo segnalano, con “**Scollega**” e “**Mantenuto collegato**” nel menu “...” dell'account. Se il gruppo è sanzionato, o se [Un solo account per persona](./alt-accounts.md#single-account) trattiene i suoi account secondari, il nuovo arrivato riceve la sanzione del gruppo o passa in quarantena.
- **Collegamento probabile:** se [Un solo account per persona](./alt-accounts.md#single-account) è attivo, il membro passa in revisione. “**Collega a un altro membro**” li collega in `/alt` e lo lascia entrare; se non è stato individuato nessun account, una finestra ti chiede di scegliere il membro (“**Account già sul server**”). Altrimenti il membro entra, e il tuo team riceve un [avviso di doppio account](./alt-accounts.md#alerts): ogni account probabile ha la sua riga, con “**Collega**” e “**Mantenuto non collegato**” nel suo menu “...”. Una scelta decide la riga e nomina chi l'ha fatto; l'avviso è gestito quando tutte le sue righe lo sono.
- **Collegamento sicuro non applicato:** nulla viene collegato automaticamente se un account del gruppo fa parte del team del server, se il nuovo arrivato è collegato a più gruppi `/alt`, o se i due account hanno già ciascuno il proprio gruppo (due gruppi non vengono mai uniti automaticamente). Il collegamento ti viene allora proposto allo stesso modo.

</details>

Ti vengono mostrati solo gli account del tuo server: non viene detto nulla degli altri server. La fiducia a partire dalla quale il team viene avvisato, e quella a partire dalla quale il captcha collega da solo, si impostano negli [avvisi di doppio account](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

L'**Identity Update** è un esperimento riservato ai server <PremiumTag />.

</ExperimentCard>

## <BotIcon name="Settings" />Come configurare il captcha? {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Arrivi**”.
3. Clicca su “**Configurare**” accanto a “**Captcha**”.
4. Scegli il canale in cui verranno svolti i captcha, oppure usa il pulsante “**Crearne uno per me**”.
5. Clicca su “**Attivare**”. Il ruolo **@Non verificato** viene creato e i suoi permessi vengono impostati in tutti i canali.

Il captcha parte con attivazione **Permanente**, con 3 tentativi, 30 secondi per risolvere il puzzle e nessun tempo prima dell'espulsione. Poi cambi ogni impostazione su questa stessa schermata. Le sezioni qui sotto la seguono dall'alto in basso.

<Settings start="captcha" />

### Stato {#display-mode}

<SettingsPath to={['Arrivi', 'Captcha', 'Stato']} />

Il selettore “**Stato**” accende o spegne il captcha:

| Scelta | Effetto |
|---|---|
| “**Attivato**” | Il messaggio “**Sistema di verifica**” viene pubblicato nel canale, e i nuovi arrivati superano il captcha secondo la sua [attivazione](#trigger). |
| “**Tastierino in Discord (sconsigliato)**” | Come “**Attivato**”, ma la prova è un codice da digitare su un [tastierino in Discord](#keypad), senza Activity. |
| “**Disattivato**” | Nessuna verifica: i nuovi arrivati accedono direttamente al server. La tua configurazione viene mantenuta. |
| “**Eliminare**” | Cancella la configurazione e il ruolo di verifica. RaidProtect ti chiede una conferma. |

:::tip
Perché il captcha sia discreto fuori dai raid, imposta piuttosto la sua [attivazione](#trigger) su **Automatica** anziché disattivarlo.
:::

### Attivazione {#trigger}

<SettingsPath to={['Arrivi', 'Captcha', 'Attivazione']} />

Il selettore “**Attivazione**” sceglie quando i nuovi arrivati superano il captcha:

| Attivazione | Quando si applica il captcha |
|---|---|
| **Permanente**, predefinita | A ogni arrivo, senza condizioni. |
| **Automatica** | Solo durante un raid o un livello DISCON elevato. Gli altri nuovi arrivati entrano direttamente. |
| **Intelligente** | Come Automatica, più gli account che sembrano sospetti. |

Con **Automatica**, il captcha si impone durante un raid solo se l'[Auto RaidMode](./raid-mode.md#action) è impostato su “**Mandare al captcha**” o “**Captcha congelato durante il raid**”, e durante un'allerta [DISCON](./discon.md) a partire dal livello 3.

L'attivazione **Intelligente** valuta il profilo di ogni nuovo arrivato. Un membro approvato a mano dal tuo team non è mai considerato sospetto.

### Canale e ruolo {#channel}

- **Canale di verifica:** il pulsante “**Modifica**” cambia il canale in cui viene pubblicato il messaggio “**Sistema di verifica**”. Vi compare un'icona di avviso quando il canale ha un problema, vedi gli [avvisi della schermata](#alerts). La stessa schermata sceglie anche il canale dei [log del captcha](#logs).
- **Ruolo dei membri in verifica:** il ruolo **@Non verificato**, creato all'attivazione. Non si cambia dalla schermata, ma puoi rinominarlo nelle impostazioni del server.

### Difficoltà {#difficulty}

<SettingsPath to={['Arrivi', 'Captcha', 'Difficoltà']} />

Clicca su “**Modifica**” accanto alla riga “**Difficoltà**”, che riassume queste impostazioni, per cambiarle in una finestra.

<SettingsModal name="captchaDifficulty" />

| Impostazione | Valori | Predefinito |
|---|---|---|
| “**Tentativi**” | da 1 a 10 tentativi | 3 tentativi |
| “**Tentativi esauriti**” | “**Tentativi esauriti: Espellere**”, “**Tentativi esauriti: Jail**” o “**Tentativi esauriti: Blocca 10 min**” | Espellere |
| “**Tempo di risoluzione**” | Disattivato, 15, 30 o 45 secondi, 1, 2, 3 o 5 minuti: il tempo concesso per risolvere il puzzle, conteggiato dalla prima prova | 30 secondi |
| “**Prove proposte**” | “**Puzzle**” (trascinare il pezzo al suo posto) e “**Collegare i punti**”, almeno una: ogni nuova prova viene scelta a caso tra quelle selezionate. Solo con l'Activity | Entrambe |

Quando i tentativi sono esauriti:

- “**Tentativi esauriti: Espellere**” fa uscire il membro dal server.
- “**Tentativi esauriti: Jail**” mette il membro in [jail](./sanctions.mdx#jail). Serve per questo un ruolo di Jail, configurato nella scheda “**Moderazione**” > “**Sanzioni**”.
- “**Tentativi esauriti: Blocca 10 min**” tiene il membro sul server: aspetta 10 minuti, poi ricomincia con tentativi nuovi.

In tutti e tre i casi, un secondo ciclo di tentativi esauriti in meno di 24 ore fa scattare il [blocco di 24 ore](#lock).

:::tip Esempio di impostazione
Per un server community aperto a tutti, mantieni l'attivazione **Permanente**, 3 tentativi e 30 secondi, con “**Tentativi esauriti: Blocca 10 min**”: un vero membro che sbaglia riprova subito, mentre uno script perde tempo. Per un server più chiuso, in cui si entra soprattutto su invito, preferisci l'attivazione **Automatica**: il captcha si impone solo durante un raid o un'allerta DISCON elevata, secondo l'[Auto RaidMode](./raid-mode.md#action).
:::

### Promemoria ai non verificati <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Un membro che non ha risolto il captcha spesso se ne dimentica. RaidProtect glielo ricorda: nei giorni scelti, menziona il ruolo **@Non verificato** nel canale del captcha, poi elimina il suo messaggio da uno a due secondi dopo. Ogni membro che non l'ha risolto riceve una notifica che lo riporta al captcha, senza che il canale conservi tracce.

In <SettingsPath to={['Arrivi', 'Captcha', 'Promemoria ai non verificati']} />, clicca su “**Promemoria**” per impostarlo in una finestra:

| Impostazione | Valori |
|---|---|
| “**Frequenza**” | “**Ogni giorno**”, oppure un giorno ogni 2-7 |
| “**Fascia, nel fuso orario del server**” | una fascia di 3 ore, da “**Tra le 0 e le 3**” a “**Tra le 21 e le 0**” |
| “**Tranne questi giorni**” | i giorni della settimana in cui il promemoria non parte, ad esempio il fine settimana |

L'orario di invio cambia ogni giorno all'interno della fascia, secondo il [fuso orario del server](./transparency.md#recap-schedule). Non viene inviato nulla se nessun membro ha il ruolo **@Non verificato**. Se RaidProtect non può scrivere nel canale del captcha, la riga “**Promemoria ai non verificati**” mostra un avviso e indica i permessi mancanti.

</PremiumCard>

### Blocco di 24 h al secondo fallimento {#lock}

Ogni ciclo di tentativi esauriti viene registrato sul membro, anche se poi lascia il server; viene conteggiato anche un membro che se ne va dopo un tentativo fallito. Un **secondo fallimento in meno di 24 ore** blocca il captcha per 24 ore: il membro non può più riprovare, nemmeno lasciando il server e rientrando.

- Con l'azione “**Blocca**”, il blocco viene prolungato fino alla fine del blocco di 24 h, e il log di fallimento lo indica.
- Un captcha superato cancella il blocco.
- Nessuna impostazione da fare: il blocco si applica a ogni server che usa il captcha, e riguarda solo quel server.

### Tempo prima dell'espulsione {#timeout}

<SettingsPath to={['Arrivi', 'Captcha', "Tempo prima dell'espulsione"]} />

Questo tempo viene conteggiato dall'arrivo del membro: se non viene verificato in tempo, subisce la tua azione di fallimento (espulsione, jail o blocco). La scadenza viene mantenuta anche se il bot si riavvia.

Scegli “**Disattivato**” (predefinito), 5, 15 o 30 minuti, 1 ora, oppure un “**Valore personalizzato**” da 30 secondi a 1 ora, fino a 24 ore con il <PremiumTag />. Un tempo da 15 a 30 minuti lascia a un vero membro il tempo di tornare su Discord e superare il captcha, e fa uscire gli account che non torneranno mai.

:::warning
Con il tempo disattivato, gli account non verificati restano sul server e possono scrivere nei MP ai tuoi membri. Imposta un tempo, oppure chiudi i MP con la [Chiusura dei MP](./dm-lock.mdx). Oltre i 15 minuti, la schermata ti chiede anche di attivare la Chiusura dei MP: per tutto questo tempo, gli account non verificati restano sul server.
:::

### Consenso dell'Activity {#consent}

<SettingsPath to={['Arrivi', 'Captcha', "Consenso dell'Activity"]} />

Prima del puzzle, l'Activity può mostrare un passaggio che informa il membro sui dati rilevati e gli chiede il consenso. Il selettore “**Consenso dell'Activity**” sceglie a chi viene mostrato:

| Scelta | A chi viene mostrato il passaggio |
|---|---|
| “**Membri del SEE**”, predefinito | Ai membri dello Spazio economico europeo, e a quelli il cui paese è sconosciuto, trattati come membri del SEE. |
| “**Tutti**” | A tutti i membri, qualunque sia il loro paese. |

Un membro che rifiuta subisce la tua azione di fallimento, come dopo dei tentativi esauriti.

### Log {#logs}

Se il tuo server è popolare, i log del captcha possono ingombrare il tuo canale di log principale. Per inviarli in un altro canale, apri <SettingsPath to={['Arrivi', 'Captcha', 'Canale di verifica']} />, clicca su “**Modifica**”, poi scegline uno in “**Log del captcha**”, sotto il canale di verifica. Senza un canale scelto, vanno nel canale dei log del server. Ritrovi questa impostazione anche nella scheda “**Utilità**” > “**Log di RaidProtect**”, alla riga “**Captcha**”.

Il canale del captcha non può ricevere log, perché i membri non verificati vi hanno accesso: RaidProtect rifiuta di sceglierlo come canale dei log, e rifiuta un canale che riceve log come canale del captcha.

### Avvisi della schermata Captcha {#alerts}

RaidProtect individua da solo i problemi di permessi, un canale di verifica invisibile nel [Processo di benvenuto](../guides/onboarding.md) di Discord e le falle del ruolo **@Non verificato**. La schermata Captcha li mostra in riquadri e propone di correggerli:

<details>
<summary>I quattro avvisi possibili e come risolverli</summary>

- **Canale invisibile all'arrivo:** il canale di verifica non è in nessun canale predefinito del Processo di benvenuto Discord. Clicca su “**Sposta in** _categoria_” o “**Crea una nuova categoria**” perché lo correggiamo, oppure segui la [guida al Processo di benvenuto](../guides/onboarding.md).
- **Falle del ruolo @Non verificato:** ruoli assegnati dal Processo di benvenuto Discord insieme a **@Non verificato** aggirano la verifica, il ruolo **@Non verificato** porta dei permessi, `@everyone` ha il permesso `ADMINISTRATOR`, oppure dei canali restano visibili ai membri in verifica (o in jail). Il pulsante “**Correggi**” chiude i canali interessati. Se è voluto, “**Segna come OK**” mantiene l'avviso spento, come le eccezioni dell'[audit](./audit.md#ignore).
- **Livello di verifica Alto:** questo livello Discord fa attendere 10 minuti prima di poter scrivere. Il captcha filtra già l'ingresso: il livello consigliato con il captcha è **Medio**.
- **Permessi mancanti:** RaidProtect ha bisogno di `KICK_MEMBERS` e `MANAGE_ROLES`.

</details>

Una volta risolto il problema, clicca su “**Aggiornare**”.

### Provare il captcha {#test-mode}

Non c'è nulla da attivare: un membro del tuo team già verificato (il proprietario, oppure un membro con il permesso **Amministratore** o **Gestire il server**) può sempre cliccare su “**Verifica**” per rifare il captcha. I tentativi e il tempo di risoluzione si applicano come per un nuovo arrivato. Nulla viene applicato: il log del captcha (“**Test del team**”) dice cosa sarebbe stato fatto.

Il pulsante “**Testa il captcha**”, in cima alla schermata Captcha, apre anch'esso l'Activity allo stesso modo (stesso permesso richiesto), anche prima di aver scelto un canale di verifica.

## <BotIcon name="Role" />Dare un ruolo dopo il captcha {#autorole}

<Anchor id="additional-features" />Quando il captcha è attivo, i [ruoli automatici](./onboarding.md#autorole) vengono dati dopo il suo superamento. Si impostano in <SettingsPath to={['Arrivi', 'Ruoli automatici']} /> e non più nel captcha. Puoi sceglierne più d'uno, e la tua vecchia impostazione vi è stata ripresa automaticamente.

Mettici il ruolo che apre i tuoi canali. Se i tuoi canali sono riservati a questo ruolo, un account che non è stato verificato non li vede.

## <BotIcon name="User" />Rimandare un membro al captcha {#reverify}

Un account ti sembra sospetto dopo il suo arrivo, o è entrato prima che attivassi il captcha? Rimandalo al captcha:

<Command name="/reverify (member) [reason]" />

Puoi anche fare clic destro sul membro: **App** → **Invia al captcha**.

Il membro perde i suoi ruoli, riceve **@Non verificato** e rifà la verifica come un nuovo arrivato. Se la supera, i suoi ruoli gli vengono restituiti. Se fallisce, si applica la tua regola di fallimento (espulsione, jail o blocco), così come il [tempo prima dell'espulsione](#timeout). Il rinvio viene registrato nella sua fedina come sanzione “**Rinvio al captcha**”.

RaidProtect ha bisogno dei permessi **Gestire i ruoli** ed **Espellere i membri**. Il rinvio viene rifiutato per:

- il proprietario del server;
- un membro il cui ruolo più alto è al tuo livello o sopra;
- un membro già in verifica;
- un membro in jail: togli prima il suo jail, altrimenti superare il captcha gli restituirebbe l'accesso che il jail gli toglie.

## <BotIcon name="Key" />Far entrare un membro senza captcha {#bypass}

Un partner, un ospite o un moderatore appena reclutato deve entrare senza aspettare? Esentalo dal captcha:

<Command name="/bypass captcha [utente]" />

Sostituisci `[utente]` con il suo [ID](../guides/id.mdx). Ha 10 minuti per entrare nel server senza risolvere il captcha: avvisalo. Se è già presente, il captcha viene risolto automaticamente. Senza utente, il comando mostra l'elenco degli utenti esentati in questo momento.

## <BotIcon name="AntiraidWhite" />Usare il captcha con l'anti-raid {#raid}

Il captcha lavora con le altre protezioni degli arrivi:
- **[Auto RaidMode](./raid-mode.md#action):** con l'azione “**Mandare al captcha**”, i nuovi arrivati di un'ondata passano il captcha invece di essere espulsi. Con “**Captcha congelato durante il raid**”, aspettano dietro il captcha e lo superano dopo l'ondata.
- **[Età minima dell'account](./onboarding.md#minage):** l'azione “**Trattenere all'ingresso**” blocca un account troppo recente su un captcha che potrà risolvere solo una volta raggiunta l'età.
- **[DISCON](./discon.md#captcha):** dal livello 4, il captcha viene attivato se è configurato, anche se lo avevi disattivato. A partire dal livello 3, si impone a tutti i nuovi arrivati, qualunque sia la sua attivazione.

## Domande frequenti {#faq}

### Come mettere un captcha sul proprio server Discord?

Aggiungi RaidProtect al tuo server, poi usa `/settings`, apri la scheda “**Arrivi**” e clicca su “**Configurare**” accanto a “**Captcha**”. Scegli un canale di verifica, o lascia che RaidProtect ne crei uno, poi clicca su “**Attivare**”. Il ruolo **@Non verificato** e i suoi permessi vengono creati per te.

### Il captcha di RaidProtect è gratuito?

Sì. Il [Premium](/premium) aggiunge delle opzioni: il [promemoria ai non verificati](#reminder), un [tempo prima dell'espulsione](#timeout) fino a 24 ore e l'icona del tuo server nell'Activity.

### Perché i nuovi membri non vedono il canale di verifica?

Controlla che il canale faccia parte dei canali predefiniti del Processo di benvenuto di Discord. Se non è così, la schermata Captcha mostra un [avviso](#alerts) e ti propone di spostarlo in una categoria o di crearne una. Puoi anche seguire la [guida al Processo di benvenuto](../guides/onboarding.md).

### Il captcha raccoglie l'indirizzo IP dei membri?

No. L'Activity si apre in Discord e passa dal suo proxy, che non ci trasmette l'indirizzo IP. Vale anche per la verifica nel browser. Vedi [Privacy](#privacy).

### Come far passare il captcha a un membro già presente?

Usa `/reverify (member)`, oppure un clic destro sul membro e poi **App** → **Invia al captcha**. Perde i suoi ruoli per il tempo della verifica e li ritrova se la supera.

### Quanto tempo si ha per risolvere il captcha?

Il membro ha 3 tentativi per impostazione predefinita (da 1 a 10) e 30 secondi per impostazione predefinita per risolvere il puzzle (disattivabile, fino a 5 minuti), conteggiati dalla prima prova. Nessun tempo di espulsione viene applicato per impostazione predefinita, ma puoi impostarne uno fino a 1 ora (24 ore con il [Premium](/premium)).

### Cosa succede se un membro fallisce il captcha?

Quando esaurisce i tentativi, viene espulso dal server, oppure messo in jail o bloccato 10 minuti prima di poter riprovare, se l'hai scelto. Se fallisce una seconda volta in meno di 24 ore, il captcha viene bloccato per 24 ore e non può più riprovare, nemmeno lasciando il server e rientrando. Un successo cancella il blocco. Vedi il [blocco di 24 ore](#lock).

### I membri non verificati vengono espulsi automaticamente?

Non su un captcha nuovo: il tempo prima dell'espulsione è disattivato per impostazione predefinita. I membri non verificati restano sul server senza accesso ai canali. Imposta un tempo prima dell'espulsione, oppure chiudi i MP del server, per evitare che scrivano in privato ai tuoi membri. Con il Premium, il [promemoria ai non verificati](#reminder) ricorda loro di verificarsi.

### E se un membro non riesce ad aprire l'Activity?

Riceve un link per fare la stessa verifica nel suo browser, accedendo con Discord. Vedi [Se l'Activity non si apre](#fallback).

### I miei membri rifiutano di aprire l'Activity, cosa fare?

Imposta lo stato del captcha su “**Tastierino in Discord (sconsigliato)**”: la prova diventa un codice da digitare su un tastierino, senza lasciare Discord. Il tastierino è meno sicuro dell'Activity e non individua i doppi account. Vedi [Il tastierino in Discord](#keypad).

### Si può attivare il captcha solo durante un raid?

Sì. Imposta la sua attivazione su **Automatica** e l'azione dell'Auto RaidMode su “**Mandare al captcha**” o “**Captcha congelato durante il raid**”. Il resto del tempo, chi arriva entra direttamente.

### Serve attivare la community Discord per usare il captcha?

No, il captcha funziona senza la community. Se è attivata, verifica che il canale di verifica faccia parte dei canali predefiniti del [Processo di benvenuto](../guides/onboarding.md).

### Si può esentare un membro dal captcha?

Sì, con il comando `/bypass captcha [utente]`. Il membro ha 10 minuti per unirsi senza risolvere il captcha, e se è già presente, il captcha viene risolto automaticamente.

### Si può rinominare il ruolo @Non verificato e il canale #verifica?

Sì, puoi rinominarli liberamente. Non eliminarli, perché RaidProtect ne ha bisogno per far funzionare il captcha e ne configura automaticamente i permessi.
