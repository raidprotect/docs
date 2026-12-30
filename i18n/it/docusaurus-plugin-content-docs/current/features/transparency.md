---
title: "Trasparenza della moderazione su Discord"
heading: "Trasparenza: mostrare la tua moderazione ai membri"
sidebar_label: Trasparenza
description: "Mostra ai tuoi membri come viene moderato il tuo server Discord: riepiloghi regolari, sanzioni pubblicate in un canale e comando /transparency."
keywords: ["sanzioni pubbliche", "annunciare i ban", "mostrare le sanzioni", "registro pubblico", "trasparenza"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Su un server Discord, i tuoi membri non vedono cosa fa il tuo team di moderazione. La **Trasparenza** di RaidProtect glielo mostra, senza che tu debba scrivere alcun resoconto.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**A cosa serve:** mostrare ai tuoi membri quante sanzioni vengono prese, quali, e da chi se lo desideri.
- <BotIcon name="Settings" />**Dove impostarlo:** <SettingsPath to={['Moderazione', 'Trasparenza']} />

</InBrief>

## <BotIcon name="Info" />Come funziona la Trasparenza? {#working}

Ha tre parti, che puoi combinare:

| Parte | Cosa vedono i tuoi membri |
|---|---|
| [Riepiloghi periodici](#recaps) | Un riassunto numerico della moderazione, pubblicato a intervalli regolari in un canale. |
| [Modlog pubblico](#modlog) | Ogni azione di moderazione, una per una, in un canale. |
| [Comando `/transparency`](#command) | L'ultimo rapporto, mostrato a richiesta. |

## <BotIcon name="Settings" />Configurare la Trasparenza {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Moderazione**”.
3. Clicca su “**Configurare**” accanto a “**Trasparenza**”.

La schermata ti dà accesso ai “**Riepiloghi periodici**”, al “**Modlog pubblico**” e all'interruttore del “**Comando /transparency**”.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Riepiloghi periodici {#recaps}

Un riepilogo è un riassunto numerico delle azioni di moderazione, pubblicato automaticamente in un canale alla frequenza scelta. Contiene:

- il **numero totale di azioni di moderazione** nel periodo;
- il dettaglio per tipo di sanzione (ban, softban, espulsioni, timeout, mute, imprigionamenti, avvertimenti e altre azioni);
- il numero di **truffe bloccate da [ScamLens](./scam-images.md)**;
- la ripartizione tra azioni **automatiche** e azioni **del team**.

### Creare un riepilogo {#create-recap}

<SettingsPath to={['Moderazione', 'Trasparenza', 'Riepiloghi periodici']} />

1. Clicca su “**Aggiungi**” accanto a uno slot libero.
2. Si apre la schermata del nuovo riepilogo: imposta la sua **frequenza**, il **canale** di pubblicazione, eventualmente un ruolo da **menzionare**, poi clicca su “**Attivare**” a destra del titolo.

Per tornare più tardi su un riepilogo, clicca su “**Modifica**” accanto a esso nell'elenco.

<Settings start="recaps" />

Un nuovo riepilogo viene creato disattivato. Per impostazione predefinita, è settimanale e pubblicato verso le 08:00 nel canale del modlog pubblico.

Le frequenze disponibili sono: **Settimanale**, **Ogni due settimane**, **Mensile**, **Trimestrale** e **Annuale**. Due riepiloghi con la stessa frequenza non possono essere pubblicati nello stesso canale.

Dalla schermata di un riepilogo, puoi anche:

- “**Rinomina**” il riepilogo (lascia vuoto il campo per riprendere il nome della frequenza);
- regolare il suo “**Orario**” di pubblicazione (vedi sotto);
- cliccare su “**Alimentare /transparency**” per renderlo la fonte del [comando `/transparency`](#command);
- eliminarlo con “**Elimina**”.

Hai diritto a **1 riepilogo**, oppure **5** con <PremiumTag /> (per esempio un riepilogo settimanale per il team e uno mensile pubblico).

### Orario di pubblicazione {#recap-schedule}

1. Nella schermata di un riepilogo, clicca su “**Orario**”.
2. Nella finestra, scegli l'“**Ora di pubblicazione**” (ora locale, da `00:00` a `23:00`).

<SettingsModal name="recapSchedule" />

| Versione | Momento di pubblicazione |
|---|---|
| Gratuita | In una fascia di 12 ore a partire dall'ora scelta |
| <PremiumTag /> | Verso l'ora scelta, con un'ora di approssimazione |

L'ora scelta segue il **fuso orario del server**, richiamato sotto la riga “**Orario**”. Si imposta una sola volta per tutto il server:

<SettingsPath to={['Generale', 'Fuso orario']} />

Clicca su “**Modifica**”, poi scegli il tuo scarto orario in “**Fuso (UTC)**”, oppure inserisci un “**Timezone personalizzato**” come `Europe/Paris`, che ha la priorità e gestisce automaticamente l'ora legale.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Modlog pubblico {#modlog}

Il modlog pubblico pubblica **ogni azione di moderazione** in un canale visibile ai tuoi membri, con solo le informazioni che scegli di mostrare.

<SettingsPath to={['Moderazione', 'Trasparenza', 'Modlog pubblico']} />

1. Seleziona un canale, oppure clicca su “**Crearne uno per me**” (RaidProtect crea il canale `public-modlog`, in sola lettura per `@everyone`).
2. In “**Informazioni mostrate**”, scegli: “**Motivo**”, “**Moderatore**”, “**Durata**”, “**Membro sanzionato**” (predefinito: Motivo e Durata).
3. In “**Sanzioni pubblicate**”, scegli: “**Manuali (team)**” e/o “**Automatiche (RaidProtect)**” (predefinito: entrambe).
4. Clicca su “**Attivare**” a destra del titolo della schermata.

<Settings start="modlog" />

Quando l'azione è automatica e la visualizzazione del moderatore è attiva, il modlog indica “RaidProtect” al posto del nome del moderatore.

I messaggi del modlog non notificano nessuno: né il membro sanzionato né il moderatore ricevono una menzione.

## <BotIcon name="Search" />Il comando `/transparency` {#command}

<Command name="/transparency" />

Qualsiasi membro può usarlo per consultare l'**ultimo rapporto di trasparenza**, quello dell'ultimo periodo concluso. Solo lui vede la risposta.

- Il comando deve essere attivato con l'interruttore “**Comando /transparency**” della schermata Trasparenza.
- Se hai più riepiloghi, il pulsante “**Alimentare /transparency**” su un riepilogo lo designa come la fonte usata dal comando. Questo riepilogo è contrassegnato da una ⭐ nell'elenco.

## Domande frequenti {#faq}

### Come mostrare le sanzioni ai propri membri su Discord?

Attiva il [modlog pubblico](#modlog): RaidProtect pubblica ogni azione di moderazione nel canale che preferisci, con le informazioni che spunti. Per mostrare solo dei numeri, programma invece un [riepilogo periodico](#recaps).

### La Trasparenza è gratuita?

Sì. La versione gratuita comprende 1 riepilogo, pubblicato in una fascia di 12 ore. Il [Premium](/premium) permette di programmarne 5, pubblicati con un'ora di approssimazione.

### Il membro sanzionato riceve una notifica dal modlog pubblico?

No. I messaggi del modlog non menzionano né il membro sanzionato né il moderatore.

### Quanti riepiloghi posso programmare?

Uno solo nella versione gratuita, fino a cinque con il [Premium](/premium).

### A che ora viene pubblicato il riepilogo?

All'ora che scegli, nel fuso orario del server impostato nella scheda “**Generale**” di `/settings`. Nella versione gratuita, la pubblicazione avviene in una fascia di 12 ore a partire da quell'ora; con il Premium, con un'ora di approssimazione.

### I miei membri vedono chi li ha sanzionati?

Solo se spunti “**Moderatore**” nelle informazioni mostrate del modlog pubblico. Per un'azione automatica, il modlog indica allora RaidProtect.
