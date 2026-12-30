---
title: "Ruolo del tag Discord: premia chi porta il tuo tag"
heading: "Ruolo del tag: premiare chi porta il tuo tag"
sidebar_label: Ruolo del Tag
description: "Dai automaticamente un ruolo ai membri che portano il tag del tuo server Discord, poi altri ruoli a chi lo tiene a lungo."
keywords: ["tag del server", "tag clan", "ruolo del tag", "indossare il tag", "ricompensa"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Un membro che mostra [il tag del tuo server](https://support.discord.com/hc/it/articles/31444248479639-Tag-del-server) sul suo profilo Discord rappresenta la tua community. Il **Ruolo del Tag** di RaidProtect gli dà automaticamente un ruolo in cambio. Ringrazi così i tuoi membri più fedeli e [incoraggi gli altri a fare lo stesso](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**A cosa serve:** dare un ruolo ai membri che portano il tag del server e toglierlo a chi lo rimuove.
- <BotIcon name="Settings" />**Dove si regola:** `/tagrole`, oppure <SettingsPath to={['Utilità', 'Ruolo del Tag']} />

</InBrief>

## <BotIcon name="TagWhite" />Come funziona il Ruolo del Tag? {#working}

Quando un membro aggiunge il tag del server al suo profilo Discord, RaidProtect gli dà il ruolo che hai scelto. Se toglie il tag, il ruolo gli viene tolto.

Vediamo il cambiamento al prossimo aggiornamento del profilo del membro: soprannome, avatar, banner, ruoli, tag… Un membro che portava già il tag prima della tua impostazione riceve quindi il ruolo alla sua prossima modifica del profilo.

Il Ruolo del Tag non ha alcun effetto se il tuo server non ha ancora la funzionalità Tag di Discord, o se non è attivata.

## <BotIcon name="Settings" />Configurare il Ruolo del Tag {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Utilità**”.
3. Clicca su “**Configurare**” accanto a “**Ruolo del Tag**”.
4. Seleziona un ruolo esistente tramite il selettore oppure clicca su “**Crearne uno per me**”: creiamo un ruolo `Tag` senza alcun permesso.

Per disattivare il Ruolo del Tag, clicca su “**Reimpostare**”. Ogni modifica della configurazione viene registrata nei log del tuo server.

<Settings start="tagrole" />

### Comando /tagrole {#command}

<Command name="/tagrole" />

Apre direttamente la schermata di configurazione del Ruolo del Tag, senza passare da `/settings`.

### Ruoli rifiutati {#refused-roles}

Il Ruolo del Tag viene dato automaticamente a qualsiasi membro: rifiutiamo quindi i ruoli che potrebbero creare problemi.

- **Un ruolo già usato da RaidProtect**: ruolo di jail, ruolo di mute, ruolo di verifica del captcha o ruolo automatico.
- **Un ruolo gestito** da un'applicazione o dal boost del server: Discord vieta di assegnarlo manualmente. Crea invece un ruolo normale.
- **Un ruolo posizionato sopra il ruolo di RaidProtect**: trascina il ruolo di RaidProtect più in alto in **Impostazioni del server > Ruoli**.
- **Un ruolo posizionato sopra il tuo ruolo più alto** (tranne per il proprietario del server).
- **Un ruolo con [permessi sensibili](/learn/discord-permissions)**: Amministratore, Bannare, Espellere, Gestire il server, i canali, i messaggi, i ruoli, i webhook, le espressioni, gli eventi o i thread. Il pulsante “**Rimuovi questi permessi**”, sotto l'errore, li toglie al posto tuo.

### Riquadri di avviso {#warnings}

La schermata di configurazione ti avvisa quando il Ruolo del Tag non può funzionare:

- **Permesso mancante**: RaidProtect ha bisogno del permesso “**Gestire i ruoli**”. Un avviso ⚠️ compare anche accanto a “**Ruolo del Tag**” nella scheda Utilità di `/settings`.
- **Tag del server non attivato**: il tuo server non ha attivato la funzionalità [Tag del Server](https://support.discord.com/hc/it/articles/31444248479639-Tag-del-server), il Ruolo del Tag non ha quindi alcun effetto per il momento.

Dopo la correzione, clicca su “**Aggiornare**” per verificare di nuovo.

### Quando il Ruolo del Tag è sospeso {#suspended}

Se RaidProtect non può più dare il ruolo del tag (permesso “**Gestire i ruoli**” tolto, ruolo posizionato sopra il suo o che ha ricevuto un permesso di moderazione), il Ruolo del Tag viene sospeso. La sua impostazione viene conservata, la schermata e i tuoi log ne spiegano il motivo, e riprende da solo una volta risolto il problema. Se il ruolo è stato eliminato, scegline un altro.

## <BotIcon name="TrendingUp" />Livelli {#tiers}

I livelli premiano i membri che tengono il tag del server: dopo un tempo di porto a tua scelta, ricevono altri ruoli.

Per impostarli, usa `/tagrole` (o apri il Ruolo del Tag in `/settings`), poi apri la riga “**Livelli**”.

- **Ruolo del tag**: il primo livello, dato non appena il membro mostra il tag.
- **Livelli successivi**: aggiungi un ruolo nel selettore, poi scegli il suo tempo di porto con “**Modifica i tempi di porto**”. `0` dà il ruolo non appena il membro mostra il tag. Altrimenti, scrivi una durata con le unità `m` (minuti), `h` (ore), `d` (giorni), `w` (settimane), `mo` (mesi) o `y` (anno), fino a 1 anno (esempi: `1h`, `7d`, `1mo`). Rimuovi un ruolo dal selettore per eliminarne il livello.
- **Livelli cumulati o sostituiti**: il membro mantiene ogni livello raggiunto, oppure solo il più alto. Il ruolo del tag resta assegnato in entrambi i casi.
- **Tempo di tolleranza**: se il membro rimette il tag prima della fine di questo termine, mantiene i suoi ruoli e la sua anzianità. Altrimenti perde tutti i ruoli di livello e riparte da zero. Scelte possibili: nessuno, 30 secondi, 1, 5, 15 o 30 minuti, 1 ora.
- **Annuncio dei livelli** <PremiumTag />: un messaggio nel canale che preferisci, che menziona il membro quando raggiunge un livello. Il messaggio si personalizza con variabili come `{user.mention}`, `{role.mention}` o `{duration}`.

| | Gratuito | <PremiumTag /> |
|---|---|---|
| Livelli, oltre al ruolo del tag | 1 | 4 |
| Tempo di tolleranza | Fino a 1 minuto | Fino a 1 ora |
| Annuncio dei livelli | No | Sì |

I livelli oltre il limite gratuito vengono conservati se il server perde il Premium, ma non si applicano più fino al suo ritorno: la schermata segnala il livello interessato.

Un livello eliminato resta ai membri che lo hanno già: togli il ruolo da Discord se serve.

Un membro che ha già il ruolo del tag nel momento in cui attivi i livelli riceve **30 giorni di anzianità prestata**: è considerato come se portasse il tag da 30 giorni.

La schermata ti avvisa anche quando un ruolo di livello non può essere dato: ruolo **eliminato** su Discord (elimina questo livello), ruolo **gestito da un'applicazione** o dal boost del server, ruolo **sopra il ruolo di RaidProtect**, o permesso “**Gestire i ruoli**” mancante.

### Anzianità di un membro {#seniority}

L'anzianità conta dal momento in cui RaidProtect vede il membro con il tag. Un membro che lascia il server la perde.

Il pulsante “**Anzianità di un membro**” imposta questa anzianità a mano: scegli il membro e da quanto tempo mostra il tag (`0` la fa ripartire da adesso). Riceve i livelli raggiunti da questa anzianità e perde gli altri. Il membro deve mostrare il tag del server.

## Domande frequenti {#faq}

### Come dare un ruolo ai membri che portano il tag del mio server Discord?

Esegui `/tagrole`, poi scegli un ruolo esistente o clicca su “**Crearne uno per me**”. RaidProtect dà poi questo ruolo a ogni membro che mostra il tag del server, e lo toglie a chi lo rimuove.

### Cosa succede se un membro toglie il tag?

Perde il ruolo. Con un tempo di tolleranza, mantiene i suoi ruoli e la sua anzianità se rimette il tag prima della fine del termine. Altrimenti riparte da zero.

### Il Ruolo del Tag è gratuito?

Sì, con 1 livello oltre al ruolo del tag e fino a 1 minuto di tempo di tolleranza. Il [Premium](/premium) porta a 4 livelli e 1 ora, e aggiunge l'annuncio dei livelli in un canale.

### Perché un membro con il tag non ha ancora il ruolo?

Rileviamo il tag al prossimo aggiornamento del profilo del membro. Finché non modifica nulla (soprannome, avatar, ruoli, tag…), il ruolo non viene assegnato. Il supporto può avviare una sincronizzazione completa se serve.

### Perché il mio ruolo è rifiutato?

Il Ruolo del Tag non può essere un ruolo già usato da RaidProtect, un ruolo gestito da un'applicazione, un ruolo posizionato sopra RaidProtect o sopra di te, né un ruolo con permessi sensibili. Sotto l'errore, il pulsante “**Rimuovi questi permessi**” li toglie dal ruolo al posto tuo: ti servono il permesso **Gestire i ruoli** e un ruolo più alto di questo, e non puoi togliere un permesso che non hai tu stesso. RaidProtect deve inoltre poter modificare questo ruolo.

### Come funzionano i livelli del Ruolo del Tag?

Il ruolo del tag è il primo livello. Ogni ruolo successivo viene dato dopo un tempo di porto del tag che scegli tu, fino a 1 anno. Se un membro toglie il tag e lo rimette prima della fine del tempo di tolleranza, mantiene i suoi ruoli e la sua anzianità; altrimenti riparte da zero. I server gratuiti hanno 1 livello oltre al ruolo del tag e 1 minuto di tolleranza al massimo, i server Premium 4 livelli e 1 ora. Vedi [Livelli](#tiers).

### Chi può configurare il Ruolo del Tag?

Gli amministratori da `/settings`, e i membri che hanno il permesso “Gestire i ruoli” con il comando `/tagrole`.
