---
title: "Audit di sicurezza Discord: controlla il tuo server"
heading: "Audit di sicurezza: trovare le falle del tuo server"
sidebar_label: Audit di sicurezza
description: "Controlla la sicurezza del tuo server Discord con /audit: un punteggio su 100, l'elenco delle falle e un pulsante per correggere la maggior parte."
keywords: ["server sicuro", "controllo sicurezza", "permessi pericolosi", "vulnerabilità", "falle", "diagnosi"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Un permesso di troppo a `@everyone` o un [ruolo amministratore non protetto](/learn/least-privilege) bastano a mettere in pericolo un server Discord, e queste falle passano facilmente inosservate. L'**audit di sicurezza** di RaidProtect analizza la configurazione del tuo server, elenca le falle e ti propone di correggere la maggior parte con un clic.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**A cosa serve:** individuare le impostazioni pericolose del tuo server e correggerle.
- <BotIcon name="TrendingUp" />**Risultato:** un punteggio su 100 e un grado, da S a E.
- <BotIcon name="SupportsCommand" />**Comando:** `/audit`

</InBrief>

## <BotIcon name="Search" />Avviare l'audit di sicurezza {#working}

<Command name="/audit" />

Solo tu vedi il rapporto (risposta effimera). RaidProtect assegna al tuo server un **punteggio globale su 100**, accompagnato da un grado (da **S** a **E**) e da una valutazione:

| Punteggio | Valutazione |
|---|---|
| 90 e oltre | **Eccellente** |
| 70 e oltre | **Buono** |
| 40 e oltre | **Da migliorare** |
| Meno di 40 | **Critico** |

Il rapporto è suddiviso in tre categorie, ciascuna con il proprio punteggio: **Configurazione del server**, **Ruoli** e **Canali**.

- “**Dettagli**” mostra il risultato di ogni verifica di una categoria.
- “**Indietro**” torna al rapporto.
- “**Aggiornare**” rilancia l'analisi dopo le tue modifiche.

### Verifiche effettuate {#checks}

Le verifiche **indicative** compaiono nel rapporto, ma non influenzano il punteggio.

| Categoria | Contano nel punteggio | Indicative |
|---|---|---|
| **Configurazione del server** | Livello di verifica, filtro dei contenuti espliciti, autenticazione a due fattori (2FA) per la moderazione, notifiche predefinite, avvisi di raid | DM Lock (server pubblico), numero di bot |
| **Ruoli** | Permessi di `@everyone`, ruoli auto-assegnabili, ruoli concessi da inviti, ruoli amministratori | Bot amministratori |
| **Canali** | Permessi di canale per `@everyone`, permessi di canale ridondanti | Permessi di espressione dei ruoli del team, [webhook](/learn/discord-webhook) vecchi |

Alcune precisazioni su queste verifiche:

- **DM Lock (server pubblico)**: compare solo sui server community o pubblici.
- **Ruoli auto-assegnabili**: sono i ruoli che un membro ottiene senza moderatore. Il rapporto indica la loro fonte: benvenuto di Discord, [ruolo automatico](./onboarding.md#autorole) di RaidProtect, boost, abbonamento, integrazione o ruolo collegato.
- **Permessi di espressione dei ruoli del team**: un ruolo che porta un permesso di moderazione e che ha, su alcuni canali, dei permessi di espressione (scrivere, parlare…) già coperti altrove. Li manteniamo, perché lasciano la parola al team durante un [`/lock`](./channel-lock.md) o al livello 1 di [DISCON](./discon.md). Verifica che ogni ruolo elencato sia davvero un ruolo del team: altrimenti sfugge ai blocchi.

### Quando l'audit non vede tutto {#incomplete}

- **Permesso mancante:** se a RaidProtect mancano dei permessi per funzionare correttamente, viene mostrato un avviso oltre al punteggio. Una verifica che richiede un permesso assente (per esempio Gestire i webhook) viene segnalata come non valutata.
- **Canale invisibile:** se RaidProtect non vede alcuni canali, il rapporto mostra un riquadro “**Analisi incompleta**”. Questi canali non vengono analizzati e il punteggio riguarda solo il resto.

## <BotIcon name="Custom" />Correggere le falle con un clic {#fix}

Le verifiche che possono essere corrette automaticamente mostrano un pulsante “**Correggi**”:

| Verifica | Correzione applicata |
|---|---|
| Livello di verifica | Porta il livello di verifica del server a **Medio** (“Medio” o superiore è convalidato, “Basso” dà un avvertimento, “Nessuno” un fallimento) |
| Filtro dei contenuti espliciti | Attiva il filtro per **tutti i membri** |
| Notifiche predefinite | Porta le notifiche predefinite a **solo @menzioni** |
| Permessi di `@everyone` | Toglie i permessi sensibili dal ruolo `@everyone` |
| Permessi di canale ridondanti | Apre l'elenco dei canali da ripulire, poi “**Correggi tutto**” |

Per i **ruoli amministratori**, non esiste una correzione automatica: l'audit ti propone di proteggerli con i pulsanti “**Integra**” o “**Integra tutto**”, che li aggiungono all'[Authentification Manager](./authentication-manager.mdx).

:::warning
Per applicare le correzioni, RaidProtect deve disporre dei permessi `Gestire il server` e `Gestire i ruoli`.
:::

### Permessi di canale ridondanti {#redundant}

Un permesso di canale è **ridondante** quando non cambia nulla: è già concesso a livello di server, già concesso dal permesso `@everyone` del canale, oppure è un rifiuto senza effetto. Il giorno in cui vuoi cambiarlo, va modificato in più punti perché abbia davvero effetto, ed è facile dimenticarne uno.

L'elenco dettaglia, canale per canale, ogni permesso e la ragione per cui è ridondante:

- Il pulsante “**Ignora**” di un canale lo toglie dall'elenco, dal punteggio e da “**Correggi tutto**”. Puoi ripristinarlo dagli “**Elementi ignorati**”.
- Correggere una categoria corregge anche i canali sincronizzati con essa.
- I permessi di un ruolo **Amministratore** sono elencati a parte, in “**Nessun effetto su un ruolo Amministratore**”: Discord li ignora, e non li rimuoviamo mai, perché si applicheranno se quel ruolo perde Amministratore.

L'analisi tiene conto dei blocchi in corso, tramite [`/lock`](./channel-lock.md) o tramite il [DISCON](./discon.md).

## <BotIcon name="Success" />Ignorare un avviso voluto {#ignore}

Alcuni avvisi corrispondono a scelte consapevoli: un ruolo amministratore di fiducia, un permesso lasciato a `@everyone` a ragion veduta, ecc.

1. Apri i “**Dettagli**” della categoria.
2. Clicca su “**Segna come OK**”.
3. Scegli l'elemento, poi “**Ignora**”.

Un avviso ignorato sparisce dal rapporto e non pesa più sul tuo punteggio. Il pulsante “**Elementi ignorati**” ne mostra l'elenco in qualsiasi momento: “**Ripristina**” ne rimette uno nell'analisi, “**Ripristina tutto**” li rimette tutti.

## Domande frequenti {#faq}

### Come capire se il mio server Discord è ben protetto?

Avvia il comando `/audit` di RaidProtect. Verifica la configurazione del server, i ruoli e i canali, poi dà un punteggio su 100: da 90 è eccellente, sotto 40 è critico. Serve il permesso `Amministratore`.

### Come mettere in sicurezza il proprio server Discord?

Parti dalle [impostazioni essenziali](/learn/secure-discord-server), che l'audit verifica in parte: un livello di verifica “**Medio**” o superiore, il filtro dei contenuti espliciti attivo per tutti i membri, l'autenticazione a due fattori richiesta per la moderazione e nessun permesso sensibile su `@everyone`. Proteggi poi i tuoi ruoli amministratori con l'[Authentication Manager](./authentication-manager.mdx).

### Quali permessi togliere a `@everyone` su Discord?

Tutti quelli che servono a gestire o a moderare, perché ogni membro del server ne approfitta: Amministratore, Gestire il server, Gestire i ruoli, Gestire i canali, Gestire i webhook, Gestire i messaggi, Gestire i thread, Gestire i nickname, Gestire le espressioni, Gestire gli eventi, Bannare i membri, Espellere i membri, Escludere temporaneamente, Visualizzare il registro audit e Menzionare `@everyone`. È il principio del [privilegio minimo](/learn/least-privilege). L'audit li individua nella verifica “**Permessi di `@everyone`**”, e il pulsante “**Correggi**” li toglie. Verifica anche i permessi dati a `@everyone` canale per canale.

### Perché l'audit mostra «Analisi incompleta»?

RaidProtect non vede alcuni canali del tuo server. Non vengono analizzati e il punteggio riguarda solo il resto. Dai a RaidProtect l'accesso a questi canali, poi clicca su “**Aggiornare**”.

### Perché il livello di verifica «Medio» basta?

Il livello “Medio” scarta già gli account creati meno di 5 minuti fa, il che blocca la maggior parte degli account usa e getta. È quindi il livello che il pulsante “**Correggi**” applica.

### Perché l'audit non toglie i permessi di canale dei miei ruoli amministratori?

Discord ignora i permessi di canale di un ruolo che ha Amministratore. Li elenchiamo a parte senza toglierli: riprenderanno effetto se quel ruolo perde Amministratore.

### Posso escludere un canale dall'analisi dei permessi ridondanti?

Sì: clicca su “**Ignora**” accanto al canale nell'elenco dei permessi ridondanti. Non conta più nel punteggio e puoi ripristinarlo dagli elementi ignorati.
