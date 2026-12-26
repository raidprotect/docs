---
title: "Segnalazione Discord: far avvisare i tuoi membri"
heading: "Segnalazioni: lascia che i tuoi membri ti avvisino"
sidebar_label: Segnalazioni
description: "Lascia che i tuoi membri segnalino un messaggio o un profilo sul tuo server Discord. I moderatori ricevono un avviso e lo gestiscono da un unico canale."
keywords: ["reclamo", "segnalare un membro", "segnalare un messaggio", "avvisare i moderatori", "segnalazioni"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

I tuoi moderatori non possono leggere tutti i canali del tuo server Discord in ogni momento, ma i tuoi membri vedono passare i problemi. Con la **segnalazione** di RaidProtect, avvisano il tuo team di un messaggio o di un membro sospetto, con un clic destro, un pulsante o il comando `/report`. Ogni avviso arriva in un canale dove i tuoi moderatori possono gestirlo e sanzionare.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**A cosa serve:** ricevere nello stesso posto tutto ciò che i tuoi membri ritengono sospetto.
- <BotIcon name="ChannelText" />**Predefinito:** gli avvisi arrivano nel tuo canale di log generale e menzionano `@here`.
- <BotIcon name="Settings" />**Dove impostarlo:** <SettingsPath to={['Moderazione', 'Segnalazioni']} />

</InBrief>

## <BotIcon name="Report" />Come segnalare un messaggio o un membro? {#working}

Una volta [attivate](#config) le segnalazioni, i tuoi membri hanno 4 metodi. Dopo un clic destro o il comando, si apre una finestra per indicare il motivo.

1. **Clic destro su un messaggio:** scegliere “**App**”, poi “**Segnala questo messaggio**”.
2. **Clic destro su un profilo:** scegliere “**App**”, poi “**Segnala l'utente**”.
3. **Pulsante di un pannello informativo:** se la funzionalità “Segnalazione” è attivata su un [pannello `/display public`](./display.mdx), un pulsante “**Segnalare un membro**” compare direttamente sotto il pannello.
4. **Comando `/report`:** si usa in qualsiasi canale del server.

<Command name="/report (membro)" />

Sostituisci `(membro)` con l'utente desiderato.

### Cosa può segnalare il membro {#content}

Per un membro, segnalato con un clic destro sul suo profilo o con `/report`, la finestra chiede anche cosa non va: foto profilo, nome utente, bio, attività in vocale o attività nei messaggi privati.

Propone inoltre “**Messaggi sul server**”. Il thread della segnalazione riprende allora gli ultimi messaggi del canale, **compresi i messaggi eliminati**: sono contrassegnati come eliminati, e il membro segnalato compare in grassetto. RaidProtect risale fin dove arrivano i [messaggi in memoria](./logs.md#cache): 30 minuti, o 24 ore su un server <PremiumTag />.

:::info
Attivare le segnalazioni attiva anche la [memorizzazione dei messaggi](./moderation.mdx#snipe): è lei che permette di allegare all'avviso il contenuto segnalato.
:::

## <BotIcon name="Settings" />Configurazione delle segnalazioni {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Moderazione**”.
3. Clicca su “**Configurare**” accanto a “**Segnalazioni**”.
4. Clicca su “**Attivare**” a destra del titolo della schermata per accendere il sistema di segnalazione.

Tutte le impostazioni qui sotto si trovano su questa schermata.

<Settings start="reports" />

### Configurare il canale {#config-channel}

<SettingsPath to={['Moderazione', 'Segnalazioni', 'Ricezione delle segnalazioni']} />

Clicca su “**Modifica**”, poi seleziona il canale desiderato (_es: #segnalazioni o #reports_). Puoi anche spuntare “**Crea un canale per me**” perché RaidProtect crei un canale privato `segnalazioni`.

Se non selezioni alcun canale, o il canale dei log, le segnalazioni seguono il tuo canale di log generale.

<SettingsModal name="reportChannel" />

:::warning
Il canale deve essere riservato ai moderatori e agli amministratori per garantire una corretta gestione delle segnalazioni.
:::

### Configurare il ruolo di notifica {#config-role}

<SettingsPath to={['Moderazione', 'Segnalazioni', 'Ruolo di notifica']} />

Clicca su “**Modifica**”, poi seleziona il ruolo da menzionare (_es: @Moderatore o @Notifiche reports_), oppure spunta un'“**Altra menzione**”: `@everyone`, `@here` o “**Crea un ruolo per me**” (RaidProtect crea il ruolo `Nuova segnalazione`).

Senza ruolo configurato, viene menzionato `@here`.

<SettingsModal name="reportRole" />

### Raggruppamento delle segnalazioni {#group}

<SettingsPath to={['Moderazione', 'Segnalazioni', 'Raggruppamento']} />

Quando più segnalazioni riguardano lo stesso membro, puoi riceverle insieme o separatamente. Clicca su “**Attivare**” o “**Disattivare**”:

- **Attivato** *(predefinito)*: vengono raggruppate in un unico avviso. Le segnalazioni successive vi si aggiungono, per esempio “**3 messaggi & 1 profilo segnalati da 2 utenti**”.
- **Disattivato**: ogni segnalazione crea un proprio avviso.

<a id="config-notify"></a>

### Notifica del segnalante {#notify}

<SettingsPath to={['Moderazione', 'Segnalazioni', 'Notifica del segnalante']} />

Clicca su “**Modifica**” per scegliere cosa riceve in MP il membro all'origine della segnalazione una volta gestita:

| Livello | Effetto |
|---|---|
| **Disattivato** | I segnalanti non ricevono alcuna notifica. |
| **Solo trattamento** *(predefinito)* | Si indica al segnalante che la sua segnalazione è stata gestita. |
| **Con l'esito** | Si indica se la segnalazione è stata accettata o rifiutata. |
| **Con il moderatore** | Si indica anche quale moderatore ha gestito la segnalazione. |

Il segnalante riceve un solo messaggio per segnalazione, anche se è stata raggruppata con altre.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Ruolo di fiducia <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderazione', 'Segnalazioni', 'Ruolo di fiducia']} />

<PremiumCard only compact>

Il “**Ruolo di fiducia**” permette ai tuoi membri più affidabili di agire subito in caso di urgenza. Quando un membro che ha questo ruolo fa una segnalazione, può spuntare “**Azione preventiva**”: l'utente segnalato riceve un **timeout preventivo di 24 ore**, in attesa che un moderatore gestisca la segnalazione.

Clicca su “**Modifica**”, poi seleziona il ruolo, oppure spunta “**Crea un ruolo per me**” (RaidProtect crea il ruolo `Segnalante di fiducia`). Lascia il campo vuoto per disattivare il ruolo di fiducia.

Funzionamento del timeout preventivo:

- È **silenzioso**: l'utente segnalato non riceve un MP finché un moderatore non ha confermato la sanzione.
- Il suo motivo è “**Sanzione preventiva:**” seguito dal motivo della segnalazione.
- Se la segnalazione riguarda un messaggio, questo viene eliminato.
- L'avviso è contrassegnato come urgente: la menzione è preceduta da “**🛑 Segnalazione urgente**”.
- La sanzione è legata alla segnalazione: il moderatore che la gestisce può confermarla o annullarla.

</PremiumCard>

### Reputazione dei segnalanti {#bad-reporters}

<SettingsPath to={['Moderazione', 'Segnalazioni', 'Falsi segnalanti']} />

Alcuni membri segnalano a torto, ancora e ancora. Clicca su “**Modifica**” per aprire la finestra “**Reputazione dei segnalanti**” e decidere cosa fare quando troppe loro segnalazioni vengono rifiutate:

| Impostazione | Ruolo | Valori | Predefinito |
|---|---|---|---|
| **Soglia** | Numero di segnalazioni rifiutate prima dell'azione | 3, 5, 6, 10 o 15 | “**Disattivato**” |
| **Finestra** | Periodo di calcolo | 7, 14, 30, 60 o 90 giorni | 30 giorni |
| **Azione** | Cosa succede una volta raggiunta la soglia | Vedi sotto | “**Notificare i moderatori**” |
| **Sanzione** | La sanzione applicata al falso segnalante | Avvertimento, Timeout, Espulsione o Ban | Avvertimento |

Le azioni possibili:

- “**Notificare i moderatori**”: viene inviato un avviso con il pulsante “**Bloccare le segnalazioni**” e un pulsante di sanzione (es.: “**Avvertire il segnalatore**”).
- “**Bloccare automaticamente**”: il membro non può più inviare segnalazioni.
- “**Sanzionare automaticamente**”: viene applicata la sanzione configurata.
- “**Bloccare e sanzionare**”: combina le due azioni precedenti.

<SettingsModal name="reportBad" />

Puoi anche bloccare tu stesso un membro dalle segnalazioni in qualsiasi momento con il [comando `/block`](./utilities.mdx#block).

:::info
Se il tuo server ha un [ruolo Mute](./sanctions.mdx#mute), un timeout più lungo della tua [soglia di Mute](./sanctions.mdx#mute-threshold) passa da quel ruolo.
:::

## <BotIcon name="Sanctions" />Gestire le segnalazioni {#manage}

Ogni segnalazione arriva nel canale configurato sotto forma di un avviso con diverse azioni:

- “**Prendere in carico**” indica agli altri moderatori che ti occupi di questa segnalazione. Il pulsante diventa allora “**Preso in carico**”.
- “**Sanzionare questo membro…**” è un menu, disponibile una volta presa in carico la segnalazione. Applica direttamente una sanzione all'utente segnalato, senza lasciare il canale delle segnalazioni.
- “**Risolto**” segna la segnalazione come accettata, senza sanzionare l'utente segnalato. Usalo se la segnalazione è valida ma la situazione è già risolta: richiamo all'ordine, messaggio eliminato dal suo autore…
- “**Rifiutare**” scarta una segnalazione non legittima. I rifiuti contano per la [reputazione dei segnalanti](#bad-reporters).

:::note
Assicurati che i tuoi moderatori sappiano usare queste azioni, e incoraggia i tuoi membri attivi a segnalare in modo responsabile.
:::

## Domande frequenti {#faq}

### Come segnalare un membro o un messaggio?

Un membro può fare clic destro su un messaggio o un profilo, scegliere “**App**” poi “**Segnala questo messaggio**” o “**Segnala l'utente**”. Può anche usare il pulsante di un pannello informativo, o il comando `/report (membro)` in qualsiasi canale: il motivo si inserisce poi in una finestra.

### Come aggiungere un pulsante di segnalazione su un server Discord?

Crea un [pannello informativo](./display.mdx) con `/display public` e attiva la funzionalità “Segnalazione”. Un pulsante “**Segnalare un membro**” compare sotto il pannello, nel canale che preferisci.

### Dove arrivano le segnalazioni?

Vengono inviate nel canale di segnalazione che configuri, o in mancanza nel tuo canale di log generale. Questo canale deve essere riservato ai moderatori e agli amministratori per garantire una gestione corretta delle segnalazioni.

### Quale ruolo viene menzionato a ogni segnalazione?

Il ruolo di notifica che configuri, o `@everyone`. Senza impostazione, RaidProtect menziona `@here`.

### Il membro che segnala viene informato dell'esito?

Sì, per impostazione predefinita: riceve un messaggio privato quando la sua segnalazione è stata gestita. Puoi anche indicargli l'esito e il nome del moderatore, o non inviare nulla, con l'impostazione [Notifica del segnalante](#notify).

### Si possono vedere i messaggi eliminati di un membro segnalato?

Sì, se la segnalazione riguarda i “**Messaggi sul server**”: il thread riprende gli ultimi messaggi del canale, compresi quelli eliminati, entro il limite di 30 minuti (24 ore su un server [Premium](/premium)).

### Come limitare le false segnalazioni?

L'impostazione “**Falsi segnalanti**” agisce sui membri le cui segnalazioni vengono rifiutate regolarmente. Definisci una soglia e una finestra di calcolo, poi un'azione: notificare i moderatori, bloccare le segnalazioni, sanzionare, o entrambe le cose. Puoi anche bloccare un membro manualmente con il [comando `/block`](./utilities.mdx#block).

### Le segnalazioni di RaidProtect sono gratuite?

Sì. Solo il [ruolo di fiducia](#trusted-role) e la memoria dei messaggi portata a 24 ore sono riservati ai server [Premium](/premium).
