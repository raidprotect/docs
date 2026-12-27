---
title: "HoneyPot Discord: il canale trappola contro gli spammer"
heading: "HoneyPot: un canale trappola contro gli spammer"
sidebar_label: HoneyPot
description: "Crea un canale trappola sul tuo server Discord: gli account hackerati e i robot di spam che ci scrivono vengono sanzionati e i loro messaggi eliminati."
keywords: ["canale trappola", "trappola per bot", "canale esca", "barattolo di miele", "catturare spambot"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un [account hackerato](/learn/token-grabber) o un robot di spam pubblica spesso lo stesso messaggio in tutti i canali di un server Discord. L'**HoneyPot** di RaidProtect ne approfitta per catturarlo: è un canale trappola antispam in cui **[nessuno deve scrivere](/learn/honeypot-warming)**. I tuoi veri membri lo evitano, e chi ci scrive comunque viene sanzionato automaticamente.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**A cosa serve:** catturare gli [account hackerati](/learn/hacked-account) e i robot che inviano spam di link o di testo.
- <BotIcon name="Sanctions" />**Per impostazione predefinita:** una volta attivato, applica un softban immediato.
- <BotIcon name="Settings" />**Dove si regola:** <SettingsPath to={['Protezione', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Come funziona il canale trappola? {#working}

Quando attivi l'HoneyPot, RaidProtect crea un canale testuale **in cima al tuo server**, con un nome chiaro estratto a caso. Questo canale ha tre caratteristiche:

- **Tutti possono scriverci**, compresi i membri che non hanno ancora superato il captcha e quelli che hanno il [ruolo Jail](./sanctions.mdx#jail). È voluto: un account hackerato o un robot non deve poter evitare la trappola.
- **Un messaggio di avviso** (“NON INVIARE ALCUN MESSAGGIO QUI”) viene pubblicato alla creazione del canale, con un pulsante “**Translate**” perché ciascuno possa leggerlo nella propria lingua.
- **Un contatore di account segnalati** compare sotto forma di pulsante accanto a “**Translate**” fin dal primo account catturato.

Non appena un membro scrive in questo canale:

1. RaidProtect applica la **sanzione che hai scelto** (bando, softban, kick, timeout o jail), senza inviargli alcun messaggio privato.
2. I **messaggi inviati da questo membro negli ultimi 10 minuti** vengono eliminati su tutto il server, per fermare lo spam se si è già diffuso in altri canali.
3. L'azione viene aggiunta ai log di moderazione automatica (motivo: *Spam tramite account utente compromesso*).

Se hai scelto un [ritardo prima della sanzione](#grace), il membro ha prima la possibilità di dire che era un errore.

## <BotIcon name="Settings" />Configurare l'HoneyPot {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Protezione**”.
3. Clicca su “**Configurare**” accanto a “**HoneyPot**”.
4. Clicca su “**Attivare**” in alto a destra: RaidProtect crea il canale, imposta i permessi e pubblica il messaggio di avviso.

<Settings start="honeypot" />

Una volta creato il canale, puoi:

- **Rigenerare il canale** (pulsante accanto a “**Canale HoneyPot**”): elimina il vecchio canale e ne crea uno nuovo, con un nuovo nome. Utile se pensi che un membro abbia condiviso il nome del canale trappola per aiutare altri account a evitarlo.
- **Disattivare** (interruttore in alto a destra): elimina il canale e ferma la funzionalità.

:::warning Permessi richiesti
RaidProtect ha bisogno dei permessi `Gestire i canali` e `Bannare i membri`. Senza di essi, compare un riquadro di errore e i pulsanti restano disattivati.
:::

### Aprire la schermata con /honeypot {#command}

Il comando `/honeypot` apre direttamente questa schermata, senza passare da `/settings`.

<Command name="/honeypot" />

### Scegliere la sanzione {#sanction}

<SettingsPath to={['Protezione', 'HoneyPot', 'Sanzione applicata']} />

Per impostazione predefinita, l'HoneyPot applica un **Softban**. È un buon compromesso: ripulisce i messaggi ed espelle l'account hackerato, ma il suo legittimo proprietario può tornare dopo aver messo in sicurezza l'account. Sono disponibili altre [sanzioni](/learn/discord-sanctions):

| Sanzione | Effetto | Durate proposte | Disponibilità |
|---|---|---|---|
| **Bando** | Esclude il membro dal server ed elimina i suoi messaggi recenti. Temporaneo (1 giorno per impostazione predefinita). | Permanente, 1 giorno, 7 giorni, 30 giorni | Gratuita |
| **Softban** | Banna e poi sbanna: elimina i messaggi, ma il membro può tornare | Nessuna | Gratuita |
| **Espulsione (Kick)** | Esclude il membro, che può tornare liberamente | Nessuna | <PremiumTag /> |
| **Timeout** | Impedisce al membro di parlare per un tempo scelto (max 28 giorni senza ruolo Mute) | 5 minuti, 1 ora, 1 giorno, 28 giorni | <PremiumTag /> |
| **Jail** | Assegna il [ruolo Jail](./sanctions.mdx#jail) configurato sul tuo server | Permanente, 1 ora, 1 giorno, 7 giorni | <PremiumTag /> |

Per le sanzioni a durata, scegli la durata nel selettore “**Durata**” (1 giorno per impostazione predefinita), oppure “**Valore personalizzato**” per inserire la tua (per esempio `5m`, `1h`, `2d`; minimo 1 minuto). Il selettore è disattivato per il Softban e l'Espulsione.

Un Bando o un Jail **permanente** non si toglie da solo. Se cambi sanzione, la durata scelta viene mantenuta quando resta possibile (un permanente non passa a un Timeout).

Solo il **Bando** e il **Softban** permettono a Discord di eliminare nativamente i messaggi dell'account hackerato **ovunque sul server** in un colpo solo.

<PremiumCard only>

Per le altre sanzioni (Kick, Timeout, Jail), RaidProtect elimina da sé i messaggi.

</PremiumCard>

:::info Quando la sanzione cambia
- Un **Jail** senza ruolo configurato diventa un **Timeout**. Il selettore lo indica sotto la sanzione.
- Se il tuo server ha un [ruolo Mute](./sanctions.mdx#mute), un timeout più lungo della tua [soglia di Mute](./sanctions.mdx#mute-threshold) passa da quel ruolo.
- Se il tuo server perde il Premium, una sanzione Premium torna automaticamente a **Softban** al prossimo scatto.
:::

### Ritardo prima della sanzione {#grace}

<SettingsPath to={['Protezione', 'HoneyPot', 'Ritardo prima della sanzione']} />

Un membro in buona fede può scrivere per errore nell'HoneyPot. Il **ritardo prima della sanzione** gli lascia il tempo di segnalarlo prima di essere sanzionato. Scegli “**Sanzione immediata**” (predefinito) oppure “**Chiedi prima, sanzione dopo**” 30 secondi, 1 minuto, 2 minuti o 5 minuti.

Con un ritardo:

- il messaggio viene **rimosso** e il membro viene **menzionato** nel canale trappola, con il pulsante “**Era un errore**”;
- solo questo membro può cliccare sul pulsante. Se clicca in tempo, non viene applicata alcuna sanzione;
- senza clic prima della fine del ritardo, la sanzione scatta.

:::info
Un robot di spam pubblica in genere lo stesso testo ovunque. Un account che pubblica lo **stesso messaggio** altrove viene sanzionato **subito**, senza attendere.
:::

### Membri ignorati {#ignore}

<SettingsPath to={['Protezione', 'HoneyPot', 'Membri ignorati']} />

Scegli **chi non viene sanzionato** in caso di messaggio nell'HoneyPot:

- “**Nessuno (tranne i membri non moderabili)**” *(predefinito)*: tutti vengono sanzionati, anche lo staff. Solo i membri che il bot non può moderare (ruolo più alto di quello di RaidProtect) vengono automaticamente risparmiati.
- “**Staff (Admin / Gestire il server / Gestire i canali)**”: i membri con il permesso `Amministratore`, `Gestire il server` o `Gestire i canali` non vengono sanzionati.
- “**Membri ignorati dall'Antispam**”: RaidProtect riutilizza i ruoli e i membri ignorati dell'[Anti-spam](./anti-spam.mdx#ignore). Se questo elenco è vuoto, vengono ignorati i membri con il permesso `Amministratore`, `Gestire il server` o `Gestire i messaggi`.

In ogni caso, RaidProtect **non sanziona mai se stesso né gli altri bot**: i bot non fanno scattare l'HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot e ScamLens: chi fa cosa? {#scamlens-combo}

**[ScamLens](./scam-images.md)** è l'anti-truffa di RaidProtect. È attivo per impostazione predefinita sul tuo server, senza alcuna configurazione: analizza le immagini, elimina quelle che sono truffe note (crypto, falsi giveaway, false promo di casinò) e sanziona l'account compromesso, con un'affidabilità molto alta.

Per le truffe tramite immagini, ScamLens basta quindi ampiamente. L'HoneyPot lo completa se vuoi la massima sicurezza e bloccare gli **altri tipi di spam**. Quando sono attivi entrambi:

- **ScamLens passa per primo.** Se l'immagine pubblicata nell'HoneyPot è già nota, è ScamLens a eliminare il messaggio e a sanzionare l'account compromesso; la sanzione dell'HoneyPot non si applica in aggiunta. Se ScamLens elimina il messaggio senza sanzionare, l'HoneyPot sanziona subito, senza [ritardo](#grace).
- **L'HoneyPot prende il testimone** su tutto il resto: nuove immagini non ancora note, spam di link, menzioni di massa, raid testuali, robot.
- **Ogni nuova immagine catturata da un HoneyPot arricchisce ScamLens**, che potrà poi bloccarla su tutti i server protetti.
- **ScamLens segue il tuo HoneyPot**: finché non gli dai un'impostazione propria, applica la [sanzione e la durata](./scam-images.md#config) del tuo HoneyPot.

## Domande frequenti {#faq}

### Come bloccare i bot di spam su Discord?

Attiva l'HoneyPot in `/settings`, scheda Protezione: un robot che pubblica in tutti i canali scrive anche nel canale trappola e viene sanzionato automaticamente. L'[anti-spam](./anti-spam.mdx) si occupa dei membri che inviano troppi messaggi negli altri canali, e [ScamLens](./scam-images.md) delle immagini di truffa.

### Come creare un canale HoneyPot su Discord?

Non devi creare il canale tu. Esegui il comando `/honeypot`, poi clicca su “**Attivare**”: RaidProtect crea il canale trappola in cima al server, imposta i suoi permessi e vi pubblica il messaggio di avviso.

### L'HoneyPot è gratuito?

Sì. Il canale trappola è gratuito, con il Softban o il Bando come sanzione. L'Espulsione, il Timeout e il Jail sono riservati ai server [Premium](/premium).

### L'HoneyPot serve se ho già ScamLens?

Per le truffe tramite immagini, ScamLens basta ampiamente: è attivo per impostazione predefinita e le rileva, elimina e sanziona da solo. L'HoneyPot è soprattutto utile per bloccare gli altri tipi di spam, come lo spam di link, i raid testuali e i robot.

### Quale sanzione applica l'HoneyPot?

Per impostazione predefinita, un Softban. Puoi scegliere un'altra sanzione: Bando e Softban sono gratuiti, mentre Kick, Timeout e Jail sono riservati ai server Premium. Il Bando dell'HoneyPot dura 1 giorno per impostazione predefinita, una durata che puoi modificare.

### Un membro ha scritto per errore nell'HoneyPot, cosa fare?

Attiva il ritardo prima della sanzione: il messaggio viene rimosso, il membro viene menzionato e ha da 30 secondi a 5 minuti per cliccare su “**Era un errore**”. Se clicca in tempo, non viene sanzionato. Un account che ha pubblicato lo stesso messaggio altrove viene invece sanzionato subito.

### I membri dello staff vengono sanzionati se scrivono nell'HoneyPot?

Dipende dall'opzione “**Membri ignorati**”. Per impostazione predefinita, tutti vengono sanzionati, anche lo staff. RaidProtect non sanziona mai se stesso, e i bot non fanno mai scattare la trappola.

### Cosa succede ai messaggi di un account catturato dall'HoneyPot?

Oltre alla sanzione, i messaggi inviati da questo membro negli ultimi 10 minuti vengono eliminati su tutto il server, per fermare lo spam se si è già diffuso in altri canali.
