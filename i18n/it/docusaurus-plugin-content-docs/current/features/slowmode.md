---
title: "Slowmode automatico Discord: rallentare un canale"
heading: "Slowmode preventivo: rallentare un canale fuori controllo"
sidebar_label: Slowmode preventivo
description: "Lo slowmode preventivo regola da solo la modalità lenta dei canali Discord: sale quando i messaggi si susseguono troppo in fretta e scende con la calma."
keywords: ["modalità lenta", "slowmode", "rallentare la chat", "troppi messaggi", "chat troppo veloce"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Un annuncio, una live, un afflusso di nuovi membri o l'inizio di un [raid](/learn/discord-raid), e il canale scorre troppo veloce per essere letto. Lo **slowmode preventivo** di RaidProtect regola allora automaticamente la [modalità lenta](./moderation.mdx#slowmode) dei canali del tuo server Discord: sale quando un canale si scatena e scende quando si calma. I tuoi moderatori non devono più impostarla a mano.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**A cosa serve:** mantenere leggibile un canale quando arrivano molti messaggi, senza sanzionare nessuno.
- <BotIcon name="Filter" />**Predefinito:** 30 messaggi al minuto, con una modalità lenta tra 0 secondi e 2 minuti.
- <BotIcon name="Settings" />**Dove impostarlo:** <SettingsPath to={['Protezione', 'Slowmode preventivo']} />

</InBrief>

## <BotIcon name="Time" />Come funziona lo slowmode preventivo? {#working}

Una modalità lenta fissa dà fastidio a tutti quando il canale è calmo e può non bastare quando si scatena. RaidProtect la adatta quindi al numero di messaggi realmente inviati.

1. **Imposti un ritmo.** Per ogni canale regolato, scegli quanti messaggi al minuto può ricevere (30 per impostazione predefinita).
2. **La modalità lenta sale.** Appena il canale supera questo ritmo, aumentiamo subito l'intervallo tra due messaggi dello stesso membro.
3. **Poi scende.** Quando il canale si calma, la modalità lenta torna a poco a poco verso il minimo.

La modalità lenta resta sempre tra lo **slowmode minimo** e lo **slowmode massimo** che hai impostato per il canale. Nel registro di controllo di Discord, ogni modifica riporta il motivo «Slowmode automatico».

## <BotIcon name="Settings" />Configurare lo slowmode preventivo {#config}

### Aggiungere un canale regolato {#add}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Protezione**”.
3. Clicca su “**Configurare**” accanto a “**Slowmode preventivo**”.
4. Clicca su “**Aggiungi**” accanto a uno slot libero.
5. Scegli il canale: testuale, annunci, vocale o stage.

<Settings start="slowmode" />

Puoi regolare **6 canali** per server. Per un canale vocale, la modalità lenta si applica al suo canale testuale integrato.

:::warning Permesso richiesto
RaidProtect deve avere il permesso `Gestire i canali` in ogni canale regolato.
:::

### Regolare un canale {#channel}

<SettingsPath to={['Protezione', 'Slowmode preventivo']} />

Clicca su “**Modifica**” accanto al canale, poi scegli il “**Ritmo dei messaggi**”, lo “**Slowmode minimo**” e lo “**Slowmode massimo**”.

<Settings start="slowmodeChannel" />

| Impostazione | Valori proposti | Predefinito |
|---|---|---|
| **Ritmo dei messaggi** | da 5 a 120 messaggi al minuto | 30 messaggi / min |
| **Slowmode minimo** | da 0 a 10 secondi | 0 secondi (nessun minimo) |
| **Slowmode massimo** | da 5 secondi a 10 minuti | 2 minuti |

Per un valore che non è nell'elenco, clicca su “**Personalizza**” e inserisci i tuoi valori (per esempio `40` messaggi al minuto, un minimo di `0s`, un massimo di `2m 30s`). La modalità lenta non può superare le 6 ore, il limite di Discord.

<SettingsModal name="slowmodeCustom" />

Dalla schermata di un canale, puoi anche:

- **disattivare o riattivare la regolazione** con l'interruttore in alto a destra. Disattivarla riporta la modalità lenta del canale a 0;
- **copiare queste impostazioni** su tutti i tuoi canali regolati con “**Applica a tutti i canali regolati**”;
- **liberare lo slot** con “**Elimina**”.

## <BotIcon name="ChannelText" />Impostare la modalità lenta a mano con /slowmode {#manual}

Se un moderatore usa il [comando `/slowmode`](./moderation.mdx#slowmode) su un canale regolato, il suo valore viene applicato e la **regolazione automatica viene disattivata** per quel canale. Un messaggio lo segnala. Per riattivarla, riattivala dalla schermata del canale in `/settings`.

## Domande frequenti {#faq}

### Come mettere uno slowmode automatico su Discord?

Con un server [Premium](/premium), apri `/settings`, scheda “**Protezione**”, poi “**Slowmode preventivo**”, e [aggiungi un canale](#add). RaidProtect regola poi la modalità lenta in base al numero di messaggi al minuto.

### Lo slowmode preventivo è gratuito?

No, è riservato ai server [Premium](/premium). Il [comando `/slowmode`](./moderation.mdx#slowmode), che imposta a mano la modalità lenta di un canale, non è interessato.

### Qual è la durata massima dello slowmode su Discord?

6 ore tra due messaggi: è il limite di Discord. Con lo slowmode preventivo, scegli il massimo di ogni canale, 2 minuti per impostazione predefinita.

### Che differenza c'è tra lo slowmode preventivo e l'anti-spam?

L'[anti-spam](./anti-spam.mdx) sanziona i membri che fanno spam. Lo slowmode preventivo non sanziona nessuno: rallenta un intero canale quando il flusso globale diventa troppo alto, per mantenere una discussione leggibile.

### Quanti canali si possono regolare?

Fino a 6 canali per server, ciascuno con il proprio ritmo di messaggi, minimo e massimo.

### Cosa succede se imposto la modalità lenta a mano?

Il comando `/slowmode` applica il tuo valore e disattiva la regolazione automatica di quel canale. Puoi riattivarla in `/settings`, scheda “**Protezione**”, “**Slowmode preventivo**”.
