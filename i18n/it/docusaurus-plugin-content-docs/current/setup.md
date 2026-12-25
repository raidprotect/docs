---
title: "Installare RaidProtect sul tuo server Discord"
sidebar_label: Installazione
description: "Installa RaidProtect sul tuo server Discord in pochi minuti: l'assistente /setup attiva le protezioni consigliate, /settings regola il resto."
keywords: ["installare", "invitare il bot", "aggiungere il bot", "configurare", "iniziare", "primo utilizzo"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Installare RaidProtect su un server Discord","description":"Installare e configurare il bot di protezione RaidProtect con i comandi /setup e /settings.","step":[{"@type":"HowToStep","position":1,"name":"Avviare /setup","text":"Scrivi /setup in un canale in cui il bot è attivo per aprire l'assistente di installazione."},{"@type":"HowToStep","position":2,"name":"Scegliere le protezioni","text":"Scorri le sezioni Generale, Arrivi, Protezione e Moderazione. Le protezioni consigliate per il tuo server sono già spuntate: regolale."},{"@type":"HowToStep","position":3,"name":"Confermare il riepilogo","text":"Il bot mostra un riepilogo di ciò che creerà, modificherà e imposterà. Clicca su «Installa» per applicarlo."},{"@type":"HowToStep","position":4,"name":"Regolare con /settings","text":"Usa /settings in qualsiasi momento: la dashboard raggruppa le impostazioni in cinque schede, Generale, Arrivi, Protezione, Moderazione e Utilità."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Hai appena aggiunto RaidProtect al tuo server Discord? Bastano due comandi per configurarlo: [`/setup`](#install) installa in un colpo solo le protezioni consigliate, e [`/settings`](#settings) ti permette poi di regolare tutto, quando vuoi. Il bot non è ancora sul tuo server? [Invitalo](https://raidprotect.bot/invite) prima.

## <BotIcon name="Info" />Da dove iniziare {#etapes}

Per un server che parte da zero, segui quest'ordine:

1. **Controlla la posizione del bot.** RaidProtect ha bisogno del permesso **Amministratore** e di un ruolo al livello di quello degli amministratori: non può sanzionare i membri [posizionati sopra di lui](#hierarchy).
2. **Avvia [`/setup`](#install)** e scegli le protezioni da installare. RaidProtect crea il canale dei log, i canali e i ruoli necessari, dopo averti mostrato un riepilogo.
3. **Regola gli arrivi** nella scheda “**Arrivi**” di [`/settings`](#settings): il [captcha](./features/captcha.md), l'[Auto RaidMode](./features/raid-mode.md) e il [benvenuto dei nuovi membri](./features/onboarding.md).
4. **Regola le sanzioni** nella scheda “**Moderazione**”: i [ruoli di jail e di mute](./features/sanctions.mdx). Il [canale dei log](./features/moderation.mdx#logs) di RaidProtect si controlla nella scheda “**Utilità**”.
5. **Regola l'[anti-spam](./features/anti-spam.mdx)** nella scheda “**Protezione**”: un preset basta per iniziare.

:::info Community Discord
Solo alcune impostazioni richiedono la [modalità Community](./guides/community.md) di Discord, come il blocco degli inviti dell'Auto RaidMode e la [chiusura dei MP](./features/dm-lock.mdx). Il captcha funziona anche senza.
:::

## <BotIcon name="Succeed" />Installare le protezioni con /setup {#install}

<Command name="/setup" />

L'assistente ti guida sezione per sezione. Non viene creato né modificato nulla prima del riepilogo finale, tranne la lingua, che si applica non appena la scegli.

### Seguire l'assistente {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Esegui il comando `/setup`. Se mancano dei permessi a RaidProtect, o se dei ruoli sono posizionati sopra il suo, l'assistente te lo segnala. Quando compare il pulsante “**Verifica di nuovo**”, correggi e poi cliccaci.
2. Scorri le sezioni **Generale**, **Arrivi**, **Protezione** e **Moderazione** con “**Avanti**”. In ciascuna, spunta le protezioni volute. Per vedere tutto in una sola schermata, clicca su “**Vista condensata**”.
3. Clicca su “**Continua**” per mostrare il riepilogo di ciò che verrà creato, modificato o impostato.
4. Clicca su “**Installa**” per applicarlo.

L'assistente spunta già le protezioni consigliate per il tuo server, in base alla sua dimensione, al fatto che sia pubblico, community o abbia un tag, e ti dice perché. Ecco cosa propone ogni sezione, e con quale impostazione di partenza:

| Sezione | Protezione | Impostazione di partenza |
|---|---|---|
| **Generale** | [Lingua](./language.md) del server | Quella del tuo server Discord |
| | [Comandi tramite messaggio](./guides/prefix.md) | Prefisso `?` |
| **Arrivi** | [Auto RaidMode](./features/raid-mode.md) | 10 membri in 10 secondi |
| | [Captcha](./features/captcha.md) | Canale `#verifica` e ruolo `@Non verificato` |
| | [Età minima dell'account](./features/onboarding.md#minage) | 6 ore |
| | [Messaggio di benvenuto](./features/onboarding.md#welcome-message) | Nel canale che preferisci |
| **Protezione** | [Anti-spam](./features/anti-spam.mdx) | Attivato |
| | [Altri server](./features/automod.md#servers) | Elimina gli inviti verso altri server |
| | [HoneyPot](./features/honeypot.md) | Un canale trappola |
| | [Slowmode preventivo](./features/slowmode.md) <PremiumTag /> | Sul canale che preferisci |
| | [Chiusura dei MP](./features/dm-lock.mdx) | Attivata |
| **Moderazione** | [Segnalazioni](./features/reports.md) | Attivate |
| | [Ruolo del Tag](./features/tag-role.md) | Ruolo `@Tag` |

Il [DISCON](./features/discon.md) è spiegato anche nell'assistente: è sempre attivo, non c'è nulla da installare. I [ruoli automatici](./features/onboarding.md#autorole), invece, non ci sono: impostali nella scheda “**Arrivi**” di `/settings`.

### Cosa cambia RaidProtect sul tuo server {#changes}

Oltre alle protezioni scelte, l'installazione:

- **crea il canale `#raidprotect-logs`** se non esiste, visibile agli amministratori e alla persona che ha aggiunto il bot;
- **toglie a `@everyone` i permessi pericolosi**: Amministratore, Bannare i membri, Espellere i membri, Gestire il server, i canali, i ruoli, i messaggi, i webhook e i thread, Menzionare `@everyone`, Escludere temporaneamente i membri.

Alla fine, un'anteprima dell'[audit di sicurezza](./features/audit.md) ti mostra cosa si può ancora migliorare. Dei collegamenti rapidi ti permettono di testare il captcha, personalizzare il messaggio di benvenuto o aprire tutte le impostazioni.

### Rilanciare /setup più tardi {#rerun}

Puoi rilanciare `/setup` su un server già configurato, o per riprendere un passaggio fallito. Le protezioni attive sono già spuntate e non vengono rifatte: il pannello del captcha esistente e la chiusura dei MP già attiva vengono conservati.

:::warning Disattivare una protezione
Deselezionare una protezione in `/setup` non la disattiva. Per spegnerla, passa da [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Modificare la configurazione con /settings {#settings}

<Command name="/settings" />

Questo comando apre la dashboard di RaidProtect, in un messaggio temporaneo visibile solo a te.

### La dashboard {#menu}

Esplorala qui sotto, i pulsanti sono cliccabili:

<Settings start="home:arrivals" />

Ogni riga mostra il valore attuale dell'impostazione e un pulsante: “**Configurare**” apre una schermata dedicata, “**Modifica**” apre una finestra di inserimento. Ogni modifica si applica immediatamente.

| Scheda | Cosa ci imposti |
|---|---|
| **Generale** | [Lingua](./language.md), [comandi tramite messaggio](./guides/prefix.md), [permessi](./guides/prefix.md#permissions), [fuso orario](#timezone) del server e [gerarchia dei ruoli](#hierarchy) |
| **Arrivi** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [età minima dell'account](./features/onboarding.md#minage), [ruoli automatici](./features/onboarding.md#autorole) e [messaggio di benvenuto](./features/onboarding.md#welcome-message) |
| **Protezione** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtro immagini](./features/scam-images.md), [link](./features/automod.md#links), [altri server](./features/automod.md#servers) ed [estensioni di file](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [slowmode preventivo](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) e [chiusura dei MP](./features/dm-lock.mdx) |
| **Moderazione** | [Sanzioni](./features/sanctions.mdx), [politiche di moderazione](./features/sanctions.mdx#escalation), [doppi account](./features/alt-accounts.md) (Identity Update, sperimentazione riservata ai server Premium), [log del server](./features/logs.md), [segnalazioni](./features/reports.md) e [trasparenza](./features/transparency.md) |
| **Utilità** | [Backup](./features/backup.md), [ruolo del tag](./features/tag-role.md), [blocco dei canali](./features/channel-lock.md), [ruolo in servizio](./features/moderation.mdx#onduty), [log RaidProtect](./features/moderation.mdx#logs) e memorizzazione dei messaggi in cache |

Le schermate riservate al [Premium](/premium) restano consultabili. Dopo un aggiornamento, un badge **Novità** segnala per due settimane le impostazioni appena arrivate, e la loro scheda finché non l'hai aperta.

<details>
<summary>Un pulsante è disattivato o un'azione viene rifiutata</summary>

`/settings` si apre anche se RaidProtect non ha i permessi **Gestire i canali** o **Gestire i ruoli**. Ogni azione che ne ha bisogno (“**Crearne uno per me**”, attivare il captcha o scegliere il suo canale, canale dell'HoneyPot, del jail, delle segnalazioni) rifiuta allora indicando i permessi mancanti.

Nella schermata del captcha, il selettore del canale e i pulsanti “**Creare**” e “**Attivare**” sono disattivati finché RaidProtect non ha **Espellere i membri** e **Gestire i ruoli**.

</details>

### Gerarchia dei ruoli {#hierarchy}

Discord permette a un bot di gestire solo i ruoli posizionati sotto il suo ruolo più alto. Se un ruolo è sopra RaidProtect, il bot non può né assegnarlo, né toglierlo, né sanzionare un membro che lo porta. La schermata “**Gerarchia**” ti mostra i ruoli interessati:

<SettingsPath to={['Generale', 'Gerarchia']} />

Clicca su “**Verifica**”.

<Settings start="hierarchy" />

La schermata indica la posizione del ruolo più alto di RaidProtect, poi:

- **Impostazioni che non possono funzionare**: i ruoli sopra RaidProtect che però deve assegnare o rimuovere, come il ruolo jail o un ruolo automatico, con l'impostazione che li usa.
- **Ruoli sopra RaidProtect**: ognuno con il suo numero di membri. RaidProtect non può sanzionare questi membri.
- **Ruoli gestiti da un'integrazione**: quelli di un bot, dei boost o di un abbonamento. Nessuno li assegna a mano; sopra RaidProtect, gli impediscono solo di sanzionare i membri che li portano.

**Per correggere**, apri Impostazioni del server > Ruoli e trascina il ruolo di RaidProtect sopra i ruoli che deve gestire. Poi clicca su “**Ricontrolla**”. “**Come spostare RaidProtect più in alto**” ricorda questi passaggi.

:::info
Puoi spostare un ruolo solo sotto il tuo ruolo più alto, a meno che tu non sia il proprietario del server.
:::

### Fuso orario {#timezone}

<SettingsPath to={['Generale', 'Fuso orario']} />

Serve per tutto ciò che RaidProtect pubblica a un orario fisso, come i [riepiloghi di trasparenza](./features/transparency.md#recaps). Clicca su “**Modifica**”, poi scegli il tuo scostamento UTC, oppure inserisci un identificatore di fuso come `Europe/Rome` perché l'ora legale venga gestita automaticamente. Senza impostazione, il server è in UTC.

### Reimpostare un'impostazione {#reset}

Apri l'impostazione in `/settings`, poi clicca su “**Reimpostare**”. Viene reimpostata subito, senza conferma. Solo le azioni distruttive, come l'eliminazione del captcha, ti chiedono di confermare.

### Personalizzare il bot <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Il pulsante “**Personalizza**”, in fondo alla dashboard, cambia l'aspetto di RaidProtect sul tuo server: soprannome, avatar, banner, font, effetto e colori del soprannome.

Le immagini accettate sono in PNG, JPEG, GIF o WebP, fino a 10 MB. Se il Premium termina, l'avatar, il banner e lo stile del soprannome tornano a quelli di RaidProtect; il soprannome viene conservato.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Quale configurazione per il tuo server? {#quelle-config}

L'assistente `/setup` copre già l'essenziale. Per andare oltre, o per preparare l'installazione con un'IA, parti da ciò che ti preoccupa:

| Il tuo problema | Cosa impostare |
|---|---|
| Dei [raid](/learn/discord-raid): ondate di account che sbarcano all'improvviso | L'[Auto RaidMode](./features/raid-mode.md) blocca o filtra gli arrivi per la durata dell'attacco. Il [DISCON](./features/discon.md) ti permette di irrigidire tutto il server con un clic. |
| Dello [spam](/learn/spam-discord), pubblicità, link di truffa | L'[anti-spam](./features/anti-spam.mdx) sanziona automaticamente. L'[HoneyPot](./features/honeypot.md) intrappola gli account di spam. |
| Dei [bot](/learn/self-bot) che entrano in massa | Il [captcha](./features/captcha.md) fa dimostrare a ogni nuovo arrivato di essere umano. L'[età minima dell'account](./features/onboarding.md#minage) scarta gli account creati il giorno prima. |
| Truffe tramite immagini (finti giveaway, phishing) | Il [filtro immagini](./features/scam-images.md) le rileva e le elimina. |
| Un rischio di [nuke](/learn/discord-nuke) o account dello staff hackerati | Applica il [privilegio minimo](/learn/least-privilege) e usa l'[Authentication Manager](./features/authentication-manager.mdx). |
| Una community che può aiutarti a moderare | Attiva le [segnalazioni](./features/reports.md). |

Regola poi le [sanzioni](./features/sanctions.mdx) (espulsione, timeout, bando, jail) in base al tuo server.

Hai un problema di configurazione? Consulta i [malfunzionamenti](./guides/malfunctions.md) o unisciti al nostro [server di supporto](https://raidprotect.bot/discord).

## Domande frequenti {#faq}

### Come aggiungere RaidProtect a un server Discord?

[Invita RaidProtect](https://raidprotect.bot/invite) dal nostro sito ufficiale, concedigli il permesso Amministratore, poi esegui `/setup`. Circolano copie del bot con lo stesso nome: non passare da un altro link.

### Chi può usare /setup e /settings?

Entrambi i comandi sono riservati agli amministratori del server.

### Perché RaidProtect ha bisogno del permesso Amministratore?

Gli permette di moderare automaticamente tutti i tuoi canali. Posiziona anche il suo ruolo al livello di quello degli amministratori: Discord non gli permette di sanzionare un membro il cui ruolo è sopra il suo.

### Come disattivare una funzionalità di RaidProtect?

Apri `/settings`, vai nella scheda della funzionalità e disattivala. Rilanciare `/setup` e deselezionare la protezione non basta.
