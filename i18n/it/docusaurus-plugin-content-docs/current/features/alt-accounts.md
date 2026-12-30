---
title: "Doppi account Discord: individuarli e sanzionarli"
heading: "Doppi account: individuarli e sanzionarli"
sidebar_label: Doppi account
description: "Individua i doppi account sul tuo server Discord, collegali con /alt e impedisci a un membro bannato di tornare con un secondo account."
keywords: ["doppio account", "secondo account", "altro account", "multiaccount", "aggirare un ban", "bannato ritorna", "evasione del ban"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Banni un membro dal tuo server Discord e il giorno dopo torna con un secondo account. I **doppi account** di RaidProtect permettono al tuo team di dichiarare che più account appartengono alla stessa persona. Le [sanzioni](./sanctions.mdx) di uno si estendono così agli altri.

<ExperimentCard title="Identity Update">

L'**Identity Update** è un esperimento riservato ai server <PremiumTag />.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**A cosa serve:** collegare gli account della stessa persona, perché non aggiri le sue sanzioni.
- <BotIcon name="Alert" />**Predefinito:** al captcha, un probabile doppio account avvisa il tuo team; il bot collega da solo solo gli account con affidabilità “**Forte**”.
- <BotIcon name="Settings" />**Dove impostarlo:** <SettingsPath to={['Moderazione', 'Doppi account']} />

</InBrief>

## <BotIcon name="User" />Come funzionano i doppi account? {#working}

Un **gruppo** riunisce gli account che il tuo team considera la stessa persona. I gruppi sono propri del tuo server: nulla viene condiviso con altri server. Un account entra in un gruppo in due modi:

- **Dal tuo team**, con il [comando `/alt`](#alt).
- **Dal captcha**: l'[Activity del captcha](./captcha.md#activity-alts) può collegare da sola due account che sono certamente la stessa persona, oppure [avvisare il tuo team](#alerts) di un probabile collegamento. Si basa sul dispositivo, [mai sull'indirizzo IP](#ip).

Una volta collegati gli account:

- **Sanzioni condivise** <PremiumTag />: bando, espulsione, mute, imprigionamento e timeout si estendono agli altri account del gruppo, secondo la [modalità](#modes) che scegli per ogni sanzione. La sanzione resta a nome dell'account preso di mira, gli altri ne ricevono lo stato. Si estendono anche i timeout e i mute applicati dall'AutoMod di Discord.
- **Revoca comune**: revocare la sanzione di uno degli account, qualunque sia, la revoca per tutti.
- **Ricerca raggruppata**: [cercare le sanzioni](./sanctions.mdx#search) di un account mostra anche quelle degli altri account del gruppo.
- **Log**: i collegamenti, le rimozioni e i cambi di account principale sono registrati nei [log di moderazione](./moderation.mdx#logs). Il log di una sanzione cita gli account collegati con il loro nome utente e, nel formato embed, riporta un pulsante “**Account collegati**” che apre il pannello `/alt` del membro sanzionato.

Una sanzione non si estende **mai** agli account che moderano il server (amministrazione, gestione del server, ban, espulsione o esclusione dei membri), al proprietario né ai bot.

**Limiti:** nessuno sul numero di account per gruppo né sul numero di gruppi. Una sanzione si estende a **10 account collegati** alla volta: gli altri vengono sanzionati al loro prossimo messaggio o al loro arrivo, e il pulsante sotto la sanzione li sanziona subito.

## <BotIcon name="Invite" />Collegare account con /alt {#alt}

<Command name="/alt [membro] [altro]" />

<Settings start="alt:panel" />

- **Senza opzioni**, il comando mostra l'elenco dei gruppi di account collegati del server. Il pulsante “**Collega account**” collega due membri del server, oppure due account assenti tramite i loro ID.
- **Con `[membro]`**, mostra il gruppo di quell'account, o l'account da solo se non è collegato a nessun altro. Ogni account compare con il suo stato (bannato dal server, sul server, non sul server, in quarantena), con l'account principale in testa.
- **Con `[membro]` e `[altro]`**, collega direttamente i due account, dichiarati come la stessa persona.

Sostituisci `[membro]` e `[altro]` con la menzione o l'[ID](../guides/id.mdx) degli account desiderati. I bot non possono essere collegati. I pulsanti di `/alt` richiedono lo stesso permesso del comando.

Se uno degli account del gruppo è già bannato, gli account collegati condividono lo stesso ban <PremiumTag />. RaidProtect ti propone di “**Banna anche**” gli altri account, di “**Revoca il ban**” dell'account bannato per tutti, oppure di decidere “**Più tardi**”.

### Gestire un gruppo {#manage-group}

Dal pannello di un gruppo, “**Collega un membro**” aggiunge un account: un membro del server, oppure l'ID Discord di un account assente dal server. Ogni account ha anche il suo menu « ... »:

- “**Account principale**” ne fa l'account che resta quando [Un solo account per persona](#single-account) è attivo.
- “**Apri il suo /alt**” mostra il suo pannello.
- “**Rimuovi dal gruppo**” spezza il collegamento. Un account rimosso non è più trattato come la stessa persona, ma se è stato bannato con il gruppo, resta bannato.

Ritrovi anche gli account collegati di un membro nella [vista di moderazione `/modview`](./moderation.mdx#modview), con il pulsante “**Gestisci**”.

## <BotIcon name="Settings" />Configurazione dei doppi account {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Moderazione**”.
3. Clicca su “**Configurare**” accanto a “**Doppi account**”.

<Settings start="alts" />

La schermata si apre sull'impostazione [Un solo account per persona](#single-account), poi vengono le sanzioni degli account collegati.

### Sanzioni degli account collegati <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderazione', 'Doppi account', 'Sanzioni degli account collegati']} />

<PremiumCard only compact>

Per ogni sanzione, scegli come si estende al gruppo: clicca su “**Modifica**”, poi scegli una modalità per ciascuna. Il selettore “**Imposta tutto su…**” della schermata applica la stessa modalità a tutte le sanzioni in un colpo solo.

</PremiumCard>

<SettingsModal name="altsModes" />

| Modalità | Effetto | Sanzioni interessate |
|---|---|---|
| “**Subito**” *(predefinita)* | Bando: tutti gli account collegati vengono bannati subito, presenti o meno. Espulsione: vengono espulsi anche gli account collegati presenti sul server. Mute, imprigionamento e timeout: gli account presenti vengono sanzionati subito, gli altri al loro arrivo. | Tutte |
| “**Presenti subito, gli altri all'arrivo**” | Gli account presenti vengono bannati subito, gli account assenti lo sono se si uniscono al server durante il ban. | Bando |
| “**Trappola**” | Solo l'account preso di mira viene sanzionato. Un altro account del gruppo che arriva o scrive durante la sanzione viene scambiato per elusione e riceve la [sanzione di elusione](#evasion). | Tutte tranne l'espulsione |
| “**Disattivato**” | La sanzione riguarda solo l'account scelto. | Tutte |

### Sanzione di gruppo {#group-sanction}

Quando una sanzione si estende a più account, la cronologia ([`/sanctions`](./sanctions.mdx#search), `/modview`) mostra **una sola sanzione di gruppo**, per esempio “**Bando di gruppo**”. Elenca gli account interessati (“**Account**”) con lo stato di ciascuno.

- Annullare, eliminare o modificare (motivo, durata) la sanzione di gruppo agisce su tutti gli account insieme.
- Ogni account mantiene la propria riga, contrassegnata “Fa parte della sanzione di gruppo”. È l'unica che vede in `/mie-sanzioni`.

### Sanzione di elusione {#evasion}

<SettingsPath to={['Moderazione', 'Doppi account', 'Sanzione di elusione']} />

Si applica a un account collegato preso in modalità “**Trappola**”: arriva sul server o vi scrive durante la sanzione del suo gruppo. Clicca su “**Modifica**”, poi scegli la “**Sanzione**” e, se serve, la sua “**Durata**”:

- “**Resto della sanzione**” *(predefinita)*: l'account condivide la sanzione del gruppo fino alla fine, senza una sanzione a suo nome.
- **Una sanzione** (Bando, Espulsione, Mute, Imprigionamento o Timeout): viene applicata a suo nome, con la propria durata, e poi vale per tutto il gruppo. Un mute o un imprigionamento ritorna se l'account lascia il server e poi vi rientra. Lascia vuota la durata per una sanzione definitiva (es.: `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Un timeout richiede sempre una durata, di 28 giorni al massimo. Il mute e l'imprigionamento richiedono che il loro [ruolo](./sanctions.mdx#config) sia configurato.
:::

### Un solo account per persona {#single-account}

<SettingsPath to={['Moderazione', 'Doppi account', 'Un solo account per persona']} />

Clicca su “**Attiva**” perché solo l'**account principale** di ogni gruppo circoli sul server. Gli altri account vengono messi in **quarantena** con il [ruolo Jail](./sanctions.mdx#jail) (sanzione “**Quarantena**” nella cronologia). Ne escono da soli se diventano l'account principale o se vengono rimossi dal gruppo.

:::info
Questa impostazione richiede un [ruolo Jail](./sanctions.mdx#jail). Se manca, una finestra ti propone “**Attiva e configura il jail**”: l'impostazione viene attivata, e gli account secondari vengono messi in quarantena non appena il ruolo esiste.
:::

Per cambiare l'account principale di un gruppo, usa `/alt` con uno degli account, poi il selettore “**Modifica un account del gruppo**”.

RaidProtect ricorda se un collegamento viene dal tuo team o dal bot (il [captcha](./captcha.md#activity-alts)). Confermare a mano un collegamento posto dal bot lo rende un collegamento del tuo team, e un collegamento posto dal tuo team non torna mai a essere un collegamento del bot.

### Avvisi di doppio account {#alerts}

<SettingsPath to={['Moderazione', 'Doppi account', 'Avvisi di doppio account']} />

Il tuo team viene avvisato in due casi:

- **Al captcha**, quando un nuovo arrivato è probabilmente collegato a un membro del tuo server. Il tuo team sceglie se collegare o no. Un collegamento applicato d'ufficio non genera avvisi.
- **A una sanzione**, quando RaidProtect conosce probabili doppi account del membro sanzionato. Te li segnala nella conferma della sanzione o con un avviso “**Doppio account probabile: … (membro sanzionato)**”.

Clicca su “**Soglie**” o “**Canale e ruolo**” per impostare questi avvisi. Il riepilogo della riga descrive ogni soglia e indica il canale e il ruolo.

**Soglie:**

| Impostazione | Valori | Predefinito |
|---|---|---|
| “**Soglia di avviso**” | “**Mai**” (i dubbi restano nei log del captcha), “**Bassa**”, “**Probabile**” o “**Forte**”: la fiducia a partire dalla quale il team viene avvisato | Probabile |
| “**Soglia di collegamento automatico**” | “**Probabile**”, “**Forte**” o “**Mai automatico**”: la fiducia a partire dalla quale il captcha collega da solo. Il team e i gruppi già formati non vengono mai collegati automaticamente | Forte |

La soglia di avviso resta strettamente inferiore alla soglia di collegamento automatico.

**Canale e ruolo:**

- “**Canale di avviso**”: facoltativo. Senza un canale scelto, gli avvisi vanno nel canale delle [segnalazioni](./reports.md), poi nei log del captcha, senza menzione.
- “**Menzione**”: un ruolo, `@everyone` o `@here`. Il ruolo viene avvisato al primo sospetto, poi ogni 5 avvisi o ogni ora.
- “**Crea il canale**” e “**Crea il ruolo**”: RaidProtect crea un canale #avvisi-doppi-account, chiuso a `@everyone`, e un ruolo “Avvisi doppi account”. Una casella spuntata prevale sul canale o sul ruolo selezionato.

**Gestire un avviso:** ogni account probabile ha la sua riga e il suo menu « ... ». Scegli “**Collega**” o “**Mantieni non collegato**” per un dubbio, “**Scollega**” o “**Mantieni collegato**” per un collegamento applicato d'ufficio. Una scelta sostituisce il menu con l'esito e il nome di chi ha deciso; l'avviso è gestito quando tutte le sue righe lo sono.

## Domande frequenti {#faq}

### Come capire se un membro ha un doppio account su Discord?

Con il [captcha](./captcha.md#activity-alts) di RaidProtect, un nuovo arrivato probabilmente gestito dalla stessa persona di un membro del tuo server viene segnalato al tuo team. Per vedere gli account già collegati a un membro, usa `/alt` con la sua menzione o il suo [ID](../guides/id.mdx).

### Come impedire a un membro bannato di tornare con un altro account?

Collega i suoi account con `/alt`. In modalità “**Subito**”, bannare uno banna anche tutti gli altri, anche quelli che non sono sul server. L'estensione delle sanzioni è riservata ai server [Premium](/premium).

### Come vietare i doppi account su un server Discord?

Attiva [Un solo account per persona](#single-account): solo l'account principale di ogni gruppo mantiene l'accesso al server, gli altri vengono messi in quarantena con il ruolo Jail. L'impostazione agisce sugli account collegati, dal tuo team o dal captcha.

### I doppi account sono condivisi tra i server?

No. I gruppi sono propri del tuo server e nulla viene condiviso con altri server.

### RaidProtect usa l'indirizzo IP per individuare i doppi account? {#ip}

No. Non recuperiamo mai l'indirizzo IP: il bot non lo riceve da Discord, e l'[Activity del captcha](./captcha.md#privacy) passa dal proxy di Discord, che non lo trasmette. I doppi account vengono collegati dal tuo team con `/alt`, oppure individuati dalla verifica del dispositivo, fatta con il consenso del membro. Un collegamento che si basa solo sul dispositivo non viene mai applicato d'ufficio: viene proposto al tuo team. Per saperne di più, leggi il nostro articolo su [il captcha e la verifica su Discord](/learn/captcha-discord#alts).

### Cosa succede se tolgo il ban a uno degli account?

Revocare la sanzione di uno degli account la revoca per tutti gli account del gruppo.

### Posso collegare un account che non è sul mio server?

Sì. Nel pannello `/alt`, clicca su “**Collega un membro**” e inserisci il suo ID Discord.

### Chi può usare /alt?

I membri che hanno il permesso **Bannare i membri**.
