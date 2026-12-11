---
title: Ruolo del Tag
description: "Il Ruolo del Tag di RaidProtect assegna automaticamente un ruolo ai membri che mostrano il tag del tuo server Discord, e premia il loro impegno."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Il Ruolo del Tag permette di assegnare automaticamente un ruolo ai membri che aggiungono [il tag del tuo server](https://support.discord.com/hc/it/articles/31444248479639-Tag-del-server) al loro profilo Discord. Assegnando un ruolo a questi membri, valorizzi il loro impegno e li incoraggi a rappresentare attivamente il tuo server. È un modo semplice ma efficace per rafforzare l'identità collettiva, premiando al tempo stesso gli ambasciatori più fedeli della tua community.

## ❓ Funzionamento del Ruolo del Tag {#working}

Il funzionamento è semplice. Non appena un membro aggiunge il tag del server al suo profilo Discord, RaidProtect gli assegna automaticamente un ruolo specifico.
Se il membro toglie il tag, il ruolo gli viene tolto.

Rileviamo il cambiamento al prossimo aggiornamento del profilo del membro (soprannome, avatar, banner, ruoli, tag…).

:::info
Se il Tag non è attivato o il tuo server non dispone ancora della funzionalità, il Ruolo del Tag non avrà alcun effetto.
:::

## 🎖️ Configurazione del Ruolo del Tag {#config}

La configurazione si fa in pochi clic:
1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Utilità**”.
3. Clicca su “**Configurare**” accanto a “**Ruolo del Tag**”.
4. Seleziona un ruolo esistente tramite il selettore oppure clicca su “**Crearne uno per me**”: creiamo un ruolo `Tag` senza alcun permesso.
5. Puoi in qualsiasi momento disattivare il Ruolo del Tag cliccando sul pulsante “**Reimpostare**”.

Ogni cambiamento di configurazione del Ruolo del Tag viene registrato nei log del tuo server.

<Settings start="tagrole" />

:::tip
I tuoi membri avranno il ruolo alla loro prossima modifica del profilo (Soprannome, Avatar, Banner, Ruoli, Tag…).
:::

### Comando /tagrole {#command}

Usa il comando: ```/tagrole```

Apre direttamente la schermata di configurazione del Ruolo del Tag, senza passare da `/settings`. È riservato ai membri che hanno il permesso “**Gestire i ruoli**”.

### Livelli <span className="badge-premium">Premium</span> {#tiers}

I livelli sono disponibili gratuitamente con limiti ridotti; il [Premium](/it/premium) li estende (vedi [Limiti](#tiers-limits)).

Nella schermata di configurazione (`/tagrole` o `/settings` › **Utilità**), la riga “**Livelli**” permette di premiare la fedeltà: più a lungo un membro porta il tag, più ruoli ottiene.

- **Livello 1**: il ruolo del tag. Il suo tempo di porto è regolabile con “**Modifica i tempi di porto**”, il che evita che un membro metta il tag per qualche secondo, prenda il ruolo e se ne vada.
- **Livelli successivi**: aggiungi dei ruoli nel selettore “**Livelli successivi**”, poi scegli il tempo di porto di ciascuno. Rimuovi un ruolo dal selettore per eliminare il suo livello.
- **Tempo di porto**: `0` dà il ruolo non appena il membro mostra il tag. Altrimenti, scrivi una durata con le unità `m` (minuti), `h` (ore), `d` (giorni), `w` (settimane), `mo` (mesi) o `y` (anno), fino a 1 anno (esempi: `1h`, `7d`, `1mo`).

Quando il membro toglie il tag, tutti i ruoli di livello gli vengono rimossi.

#### Tempo di tolleranza {#tiers-grace}

Il tempo di tolleranza lascia un margine a un membro che toglie il tag per errore. Se lo rimette **prima della fine del tempo**, mantiene i suoi ruoli e la sua anzianità. Altrimenti, perde tutti i suoi ruoli di livello e riparte da zero.

Scelte possibili: Nessuno, 30 secondi, 1, 5, 15 o 30 minuti, 1 ora.

#### Limiti {#tiers-limits}

| | Gratuito | Premium |
|---|---|---|
| Ruoli di livello (ruolo del tag compreso) | 2 | 5 |
| Tempo di tolleranza | 1 minuto al massimo | 1 ora al massimo |

Senza Premium, oltre il limite, le impostazioni vengono conservate ma non si applicano: il livello interessato è segnalato nella schermata e torna attivo con il Premium.

#### Membri che portano già il tag {#tiers-backfill}

Un membro che ha già il ruolo del tag quando attivi i livelli riceve **30 giorni di anzianità prestata**: è considerato come se portasse il tag da 30 giorni.

#### Avvisi {#tiers-warnings}

La schermata ti avvisa quando un ruolo di livello non può essere dato, indicando il blocco:

- il ruolo è stato **eliminato** su Discord (elimina questo livello);
- il ruolo è **gestito da un'applicazione** o dal boost del server;
- il ruolo è **sopra il ruolo di RaidProtect**;
- il permesso “**Gestire i ruoli**” manca a RaidProtect.

### Ruoli rifiutati {#refused-roles}

Il Ruolo del Tag viene dato automaticamente a qualsiasi membro: rifiutiamo quindi i ruoli che potrebbero creare problemi.

- **Un ruolo già usato da RaidProtect**: ruolo di jail, ruolo di mute, ruolo di verifica del captcha o ruolo automatico.
- **Un ruolo gestito** da un'applicazione o dal boost del server: Discord vieta di assegnarlo manualmente. Crea invece un ruolo normale.
- **Un ruolo posizionato sopra il ruolo di RaidProtect**: trascina il ruolo di RaidProtect più in alto in **Impostazioni del server > Ruoli**.
- **Un ruolo posizionato sopra il tuo ruolo più alto** (tranne per il proprietario del server).
- **Un ruolo con permessi sensibili**: Amministratore, Bannare, Espellere, Gestire il server, i canali, i messaggi, i ruoli, i webhook, le espressioni, gli eventi o i thread.

### Riquadri di avviso {#warnings}

La schermata di configurazione ti avvisa quando il Ruolo del Tag non può funzionare:

- **Permesso mancante**: RaidProtect ha bisogno del permesso “**Gestire i ruoli**”. Un avviso ⚠️ compare anche accanto a “**Ruolo del Tag**” nella scheda Utilità di `/settings`.
- **Tag del server non attivato**: il tuo server non ha attivato la funzionalità [Tag del Server](https://support.discord.com/hc/it/articles/31444248479639-Tag-del-server), il Ruolo del Tag non ha quindi alcun effetto per il momento.

Dopo la correzione, clicca su “**Aggiornare**” per verificare di nuovo.

## Domande frequenti {#faq}

### Perché un membro con il tag non ha ancora il ruolo?

Rileviamo il tag al prossimo aggiornamento del profilo del membro. Finché non modifica nulla (soprannome, avatar, ruoli, tag…), il ruolo non viene assegnato. Il supporto può avviare una sincronizzazione completa se serve.

### Perché il mio ruolo è rifiutato?

Il Ruolo del Tag non può essere un ruolo già usato da RaidProtect, un ruolo gestito da un'applicazione, un ruolo posizionato sopra RaidProtect o sopra di te, né un ruolo con permessi sensibili. Sotto l'errore, il pulsante “**Rimuovi questi permessi**” li toglie al ruolo al posto tuo: serve il permesso **Gestire i ruoli** e un ruolo più alto di questo, e non puoi togliere un permesso che non hai tu stesso. RaidProtect deve anche poter modificare questo ruolo.

### Come funzionano i livelli del Ruolo del Tag?

Il ruolo del tag è il primo livello. Ogni ruolo successivo viene dato dopo un tempo di porto del tag che scegli tu, fino a 1 anno. Se un membro toglie il tag e lo rimette prima della fine del tempo di tolleranza, mantiene i suoi ruoli e la sua anzianità; altrimenti riparte da zero. I server gratuiti hanno 2 ruoli di livello e 1 minuto di tolleranza al massimo, i server Premium 5 ruoli e 1 ora. Vedi [Livelli](#tiers).

### Chi può configurare il Ruolo del Tag?

Gli amministratori da `/settings`, e i membri che hanno il permesso “Gestire i ruoli” con il comando `/tagrole`.
