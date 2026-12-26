---
title: "Messaggio di benvenuto Discord e ruoli automatici"
heading: "Arrivi: accogliere e filtrare i nuovi membri"
sidebar_label: Arrivi e accoglienza
description: "Accogli i nuovi membri del tuo server Discord con un messaggio e una scheda, dai loro un ruolo automatico e filtra gli account recenti."
keywords: ["benvenuto", "messaggio di benvenuto", "messaggio di addio", "ruolo automatico", "autorole", "età dell'account", "account recenti", "nuovi account", "foto profilo"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Un nuovo membro che arriva sul tuo server Discord deve sentirsi atteso e ricevere il ruolo giusto, senza che nessuno del team se ne occupi. RaidProtect gli invia un **messaggio di benvenuto** con una scheda a suo nome e gli dà i suoi **ruoli automatici**. Controlla anche i **bot** aggiunti e tiene lontani gli **account creati per l'occasione**, spesso usati nei [raid](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**A cosa serve:** accogliere ogni nuovo membro, dargli i suoi ruoli e rifiutare gli account troppo recenti.
- <BotIcon name="Time" />**Predefinito:** nessun messaggio di benvenuto finché non scegli un canale.
- <BotIcon name="Settings" />**Dove impostarlo:** <SettingsPath to={['Arrivi']} />, accanto al [captcha](./captcha.md) e all'[Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Cosa succede quando arriva un membro? {#working}

RaidProtect verifica prima l'account, poi lo accoglie. Un account rifiutato non riceve quindi né ruolo automatico né messaggio di benvenuto.

1. **Controlla l'arrivo.** La [modalità raid](./raid-mode.md#action), l'[età minima dell'account](#minage) e poi il [captcha](./captcha.md) si applicano, se sono attivi.
2. **Accoglie il membro.** Una volta ammesso, il membro riceve i suoi [ruoli automatici](#autorole) e il suo [messaggio di benvenuto](#welcome-message).

## <BotIcon name="ChannelText" />Messaggio di benvenuto {#welcome-message}

Il messaggio di benvenuto viene inviato nel canale che scegli quando un membro viene ammesso sul server. Contiene il tuo testo, se ne hai scritto uno, e una **scheda di benvenuto** generata per ogni membro: il suo avatar, «Benvenuto su» seguito dal nome del server, e il suo numero di membro, bot esclusi.

<Settings start="welcome" />

### Attivare il messaggio di benvenuto {#welcome-config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Arrivi**”.
3. Clicca su “**Configurare**” accanto a “**Messaggio di benvenuto**”.
4. In “**Canale di benvenuto**”, scegli il canale testuale in cui verrà inviato il messaggio. Scegliere un canale attiva il messaggio.

Il canale di benvenuto non può essere quello del captcha, del jail, dell'HoneyPot o del DISCON. Se il canale viene eliminato, l'impostazione viene svuotata.

L'interruttore in alto a destra della schermata attiva o disattiva il messaggio di benvenuto. Un'anteprima del messaggio viene mostrata sotto la schermata e si aggiorna a ogni modifica.

Il pulsante “**Rimuovi il canale**”, mostrato sotto il selettore quando un canale è scelto, lo rimuove: il messaggio non viene più pubblicato in pubblico, resta attiva solo la carta di benvenuto dell'[Activity del captcha](./captcha.md#activity).

:::info
Per individuare i bot, RaidProtect ha bisogno del permesso **Gestire il server**. Senza, la schermata del messaggio di benvenuto ti avvisa, e il numero della scheda come `{server.human_count}` contano anche i bot.
:::

### Testo e variabili {#welcome-text}

<SettingsPath to={['Arrivi', 'Messaggio di benvenuto', 'Contenuto del messaggio', 'Testo']} />

Scrivi il tuo messaggio in “**Messaggio 1**” (400 caratteri al massimo per messaggio), poi conferma. Lascia tutti i campi vuoti per inviare solo la scheda: il messaggio parte allora senza testo, e la scheda e i [pulsanti](#welcome-buttons) compaiono da soli, senza la barra colorata.

<SettingsModal name="welcomeText" />

**Più messaggi scelti a caso:** compila anche “**Messaggio 2**” per variare l'accoglienza. Ogni nuovo arrivato riceve uno dei messaggi compilati, scelto a caso, e l'anteprima della schermata mostra il primo. Hai 2 messaggi nella versione gratuita, 4 con il [Premium](/premium) (“**Messaggio 3 (Premium)**” e “**Messaggio 4 (Premium)**”).

Finché non hai mai impostato un testo, il messaggio usa quello predefinito, “Benvenuto `{user.mention}` su **`{server.name}`**! 🎉”, nella lingua del server. Puoi usare queste variabili:

| Variabile | Sostituita da |
|---|---|
| `{user.mention}` | La menzione del membro |
| `{user.name}` | Il suo nome utente |
| `{user.displayname}` | Il suo nome visualizzato |
| `{user.id}` | Il suo [ID](../guides/id.mdx) |
| `{user.created}` | La data di creazione del suo account, in forma relativa (per esempio “3 anni fa”) |
| `{server.name}` | Il nome del server |
| `{server.member_count}` | Il numero di membri del server |
| `{server.human_count}` | Il numero di membri del server, bot esclusi |
| `{server.id}` | L'ID del server |

:::tip
`{user.created}` aiuta il tuo team a individuare a colpo d'occhio un account creato il giorno stesso, per esempio: “Benvenuto `{user.mention}`, account creato `{user.created}`.”
:::

### Aspetto {#welcome-look}

<SettingsPath to={['Arrivi', 'Messaggio di benvenuto', 'Contenuto del messaggio', 'Aspetto']} />

Il pulsante “**Aspetto**” apre una finestra con due impostazioni:

<SettingsModal name="welcomeLook" />

| Impostazione | Scelte |
|---|---|
| “**Formato del messaggio**” | “**Embed**” *(predefinito)*: il formato classico, il testo e la scheda in un embed. “**Componenti V2**”: il testo, la scheda e i pulsanti in un unico blocco, con il nuovo layout di Discord. |
| “**Sfondo della card**” | “**RaidProtect**” *(predefinito)*: il gradiente RaidProtect. “**Tinta unita chiara**” o “**Tinta unita scura**”: uno sfondo a tinta unita, senza gradiente. “**Colore personalizzato**” (<PremiumTag />): il colore che preferisci, con il selettore di colori “**Colore dello sfondo (premium)**”. |

Senza Premium, un colore personalizzato non viene salvato, ma le altre tue scelte sì.

### Opzioni {#welcome-mention}

<SettingsPath to={['Arrivi', 'Messaggio di benvenuto', 'Opzioni']} />

La riga “**Opzioni**” riassume le opzioni del messaggio. Clicca su “**Imposta**” per cambiarle in una finestra:

<SettingsModal name="welcomeOptions" />

- “**Menziona il membro**”, spuntata per impostazione predefinita: la sua menzione lo notifica quando il suo messaggio di benvenuto viene pubblicato. Menziona solo chi arriva, mai `@everyone` né i ruoli.
- “**Elimina il benvenuto se il membro se ne va presto**”, non spuntata per impostazione predefinita: se il membro lascia il server entro 30 minuti (24 ore con il [Premium](/premium)), il suo messaggio di benvenuto viene eliminato. Le partenze di gruppo, ad esempio dopo un raid, vengono trattate insieme.

### Pulsanti {#welcome-buttons}

<SettingsPath to={['Arrivi', 'Messaggio di benvenuto', 'Gestisci i pulsanti']} />

Puoi aggiungere sotto il messaggio dei pulsanti che portano a un canale del server, per esempio “Leggi il regolamento”. Scegli “**Aggiungi pulsante**”, dagli un nome e scegli il canale da collegare.

Puoi anche dargli un'**emoji**: un'emoji standard, oppure un'emoji di questo server (`<:nom:id>`, `:nom:` o il suo ID). Un'emoji non valida non impedisce il salvataggio: il pulsante viene creato senza emoji.

Per modificare o eliminare un pulsante, selezionalo nella stessa lista.

Se il tuo server ha una guida del server (Server Guide) con delle azioni, “**Gestisci i pulsanti**” propone anche “**Aggiungi dalla guida del server**” (« Riprende le azioni della guida del tuo server »). Una finestra “**Pulsanti della guida del server**” elenca le azioni della guida: ogni azione selezionata diventa un pulsante verso il suo canale, con il suo titolo e la sua emoji. Un pulsante già presente per lo stesso canale viene sostituito. Il totale resta entro il limite qui sotto: oltre, non viene salvato nulla e un messaggio indica il massimo.

**Limiti:** 2 pulsanti nella versione gratuita, 4 pulsanti nella versione [premium](/premium). Se il Premium scade, restano visualizzati solo i primi 2 pulsanti.

### Colore <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Dai il tuo colore al messaggio di benvenuto: la barra a sinistra e la scheda prendono la stessa tinta.

In “**Contenuto del messaggio**”, clicca su “**Colore**”, poi prendi un colore dall'elenco o scegli il tuo con “**Colore personalizzato**”.

Senza scelta, il messaggio prende il colore del tuo [bot personalizzato](/premium), altrimenti quello predefinito.

</PremiumCard>

### Afflussi e raid {#welcome-raid}

- **Raggruppamento:** quando molti membri arrivano contemporaneamente, gli arrivi vengono raggruppati per non inondare il canale.
- **Pausa durante un raid:** finché la [modalità raid](./raid-mode.md) di RaidProtect o il [Join Lock](./join-lock.mdx) è attivo, nessun messaggio di benvenuto viene inviato.

## <BotIcon name="Role" />Ruoli automatici {#autorole}

I ruoli automatici vengono assegnati a ogni nuovo membro fin dal suo arrivo, o dopo il superamento del [captcha](./captcha.md) se è attivo. Sostituiscono il vecchio ruolo automatico del captcha, la cui impostazione è stata ripresa automaticamente.

<SettingsPath to={['Arrivi', 'Ruoli automatici']} />

Seleziona uno o più ruoli. Per togliere tutti i ruoli automatici, clicca su “**Reimpostare**”.

<Settings start="autorole" />

**Limiti:** 3 ruoli nella versione gratuita, 10 ruoli nella versione [premium](/premium).

**Scegli ruoli senza permessi:** un ruolo dato all'arrivo non dovrebbe concedere alcun potere. RaidProtect rifiuta:

- i ruoli gestiti da un'integrazione;
- i ruoli posti sopra il suo o il tuo;
- i ruoli che danno un permesso di moderazione;
- il ruolo non verificato del captcha.

Ti avvisa se un ruolo scelto ottiene permessi più tardi. Quando un ruolo scelto porta permessi rifiutati, il riquadro di errore propone un pulsante “**Rimuovi questi permessi**” (“**Correggi @ruolo**” se i ruoli sono più di uno) che li toglie al posto tuo. Le condizioni sono le stesse del [Ruolo Tag](./tag-role.md): permesso **Gestire i ruoli**, ruolo posto più in alto, e nessun permesso che tu stesso non hai.

:::warning
Se il tuo server usa un altro bot per il suo ruolo automatico, rischia di assegnare il ruolo prima del captcha. Sostituiscilo con i ruoli automatici di RaidProtect.
:::

## <BotIcon name="Bots" />Arrivo dei bot {#bots}

L'**antibot** di RaidProtect controlla i bot che entrano nel tuo server.

<SettingsPath to={['Arrivi', 'Bot']} />

- **Ruoli dei bot:** dati a ogni bot fin dal suo arrivo, **al posto dei** [ruoli automatici](#autorole). Senza un ruolo scelto, i bot ricevono i ruoli automatici. **Limiti:** 1 ruolo nella versione gratuita, 15 con il [Premium](/premium).
- **Espelli i bot non autorizzati:** ogni bot aggiunto viene espulso, a meno che non sia stato [autorizzato](#bypass-bot) prima. Disattivato per impostazione predefinita.
- **Gestione dell'arrivo dei bot:** chi può attivare o disattivare l'espulsione, e autorizzare un bot con `/bypass bot`.

| Gestione dell'arrivo dei bot | Chi può farlo |
|---|---|
| “**Solo il proprietario**” | Il proprietario del server. |
| “**Amministratori autenticati**” | I membri con il permesso Amministratore e una sessione [Authentication Manager](./authentication-manager.mdx) aperta sul server. |
| “**Amministratori**” | I membri con il permesso Amministratore, senza sessione. |

Per impostazione predefinita, è solo il proprietario sui server che avevano già RaidProtect, e gli amministratori autenticati sui nuovi. Il proprietario del server può sempre farlo, e solo lui cambia questa impostazione.

Per i ruoli dei bot, RaidProtect rifiuta i ruoli gestiti da un'integrazione, quelli posti sopra il suo o il tuo e quelli che danno il permesso **Amministratore**. Un ruolo con un permesso di moderazione viene accettato, con un avviso: riservalo ai bot di fiducia.

### Autorizzare un bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

Questo comando segue la [gestione dell'arrivo dei bot](#bots): per impostazione predefinita, bisogna essere il proprietario del server o un amministratore autenticato. Sostituisci `[bot]` con il bot da autorizzare: potrà entrare nel server **una volta**, nei 10 minuti successivi, senza essere espulso. Senza bot, il comando elenca i bot attualmente autorizzati. Ogni autorizzazione viene annotata nei tuoi log.

:::info
RaidProtect ha bisogno del permesso “**Espellere i membri**” e di un ruolo sopra quello del bot per espellerlo. Altrimenti, il log lo indica e il bot resta.
:::

## <BotIcon name="Calendar" />Età minima dell'account {#minage}

I raid usano spesso account creati poco prima. Richiedi un'età minima per gli account Discord dei nuovi membri: gli account troppo recenti vengono espulsi o messi in attesa. Il filtro si applica a ogni arrivo, non solo durante un raid.

<SettingsPath to={['Arrivi', "Età minima dell'account"]} />

1. In “**Età minima dell'account**”, scegli 2 ore, 12 ore, 1 giorno o 2 giorni, oppure un “**Valore personalizzato**” (per esempio `0y 3d 1h`, 10 anni al massimo).
2. In “**Azione**”, scegli cosa succede agli account troppo recenti.

Per disattivare il filtro, clicca su “**Reimpostare**”. RaidProtect ha bisogno del permesso `KICK_MEMBERS`.

<Settings start="minage" />

### Azioni {#minage-action}

| Azione | Effetto su un account troppo recente |
|---|---|
| “**Espellere**” (predefinita) | Viene espulso a ogni tentativo finché il suo account è troppo recente. |
| “**Quarantena fino all'età richiesta**” | Entra senza vedere nulla del server (tramite il [ruolo Jail](./sanctions.mdx#jail)), ed esce dalla sua quarantena non appena ha l'età richiesta, alla data indicata. |
| “**Trattenere all'ingresso**” | Viene bloccato su un [captcha](./captcha.md) che può risolvere solo una volta raggiunta l'età. |

L'account riceve un messaggio privato con la data in cui avrà accesso al server. Le espulsioni, le quarantene e i bandi sono registrati nel canale dei log.

Due azioni richiedono un'altra impostazione:

- “**Quarantena fino all'età richiesta**” richiede un Ruolo Jail, configurato nella scheda “**Moderazione**” > “**Sanzioni**”. Senza, RaidProtect ti propone di configurarlo o di scegliere invece “**Bannare fino all'età richiesta**”: l'account esce dal server e il suo bando viene revocato automaticamente alla data giusta.
- “**Trattenere all'ingresso**” richiede un [captcha](./captcha.md) attivo.

### Autorizzare un account troppo recente {#bypass-minage}

<Command name="/bypass minage [utente]" />

Sostituisci `[utente]` con l'[ID](../guides/id.mdx) del membro: ha 10 minuti per entrare nel server senza essere bloccato dall'età richiesta. Senza utente, il comando mostra l'elenco degli utenti autorizzati al momento.

Il comando revoca anche la quarantena di un account troppo recente. `/unjail` non la revoca: indica il comando da usare.

## Domande frequenti {#faq}

### Come mettere un messaggio di benvenuto su Discord?

Con RaidProtect, esegui `/settings`, apri la scheda “**Arrivi**” e clicca su “**Configurare**” accanto a “**Messaggio di benvenuto**”. Scegli un canale: il messaggio è attivato, con un testo predefinito e una scheda a nome del membro. Puoi poi cambiare il [testo](#welcome-text), l'[aspetto](#welcome-look) e i [pulsanti](#welcome-buttons).

### Come dare un ruolo automaticamente ai nuovi membri su Discord?

In `/settings`, apri la scheda “**Arrivi**”, clicca su “**Configurare**” accanto a “**Ruoli automatici**” e seleziona i ruoli. Ogni nuovo membro li riceve fin dal suo arrivo, o dopo il superamento del [captcha](./captcha.md) se è attivo.

### Perché il messaggio di benvenuto non viene inviato?

Verifica che l'interruttore sia attivo e che un canale sia scelto: se il canale è stato eliminato, l'impostazione viene svuotata. Con un captcha, il messaggio parte solo dopo il superamento del captcha. Viene anche messo in pausa durante un raid o un [Join Lock](./join-lock.mdx).

### Come impedire l'aggiunta di bot su un server Discord?

Attiva “**Espelli i bot non autorizzati**” nelle impostazioni dell'[arrivo dei bot](#bots): ogni bot aggiunto viene espulso, a meno che tu non lo abbia autorizzato prima con `/bypass bot [bot]`.

### Il messaggio di benvenuto è gratuito?

Sì, con la scheda, 2 messaggi estratti a sorte e 2 pulsanti. Il [Premium](/premium) passa a 4 messaggi e 4 pulsanti, e aggiunge il colore del messaggio e un colore personalizzato per lo sfondo della scheda.

### Quando viene inviato il messaggio di benvenuto?

Quando il membro viene ammesso: fin dal suo arrivo se il captcha non si applica, altrimenti dopo il superamento del captcha. Non viene inviato durante un raid o un Join Lock.

### Si può togliere la scheda di benvenuto?

No, la scheda di benvenuto è allegata a ogni messaggio di benvenuto. Puoi invece cambiarne lo sfondo nell'[Aspetto](#welcome-look): il gradiente RaidProtect, uno sfondo a tinta unita chiaro o scuro, o un colore a tua scelta con il Premium.

### Quanti ruoli automatici si possono assegnare?

3 ruoli nella versione gratuita e 10 con il Premium. I ruoli che portano un permesso di moderazione vengono rifiutati.

### I ruoli automatici vengono assegnati prima del captcha?

No. Quando il captcha si applica al membro, i suoi ruoli automatici gli vengono assegnati dopo il superamento del captcha.

### Quale età minima scegliere?

Un valore da alcune ore a 1 giorno basta a scartare la maggior parte degli account creati per un raid, senza disturbare i veri membri. Il [comando `/setup`](../setup.md) imposta 6 ore per impostazione predefinita.

### Un account troppo recente viene bannato?

No, non per impostazione predefinita: viene espulso a ogni tentativo. Puoi anche metterlo in quarantena fino all'età richiesta o trattenerlo dietro il captcha. Il bando temporaneo è solo un ripiego quando il ruolo Jail non è configurato.
