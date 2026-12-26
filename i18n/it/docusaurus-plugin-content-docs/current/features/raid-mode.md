---
title: "Anti-raid Discord: proteggere il tuo server"
heading: "Anti-raid: bloccare gli arrivi in massa"
sidebar_label: Anti-raid
description: "L'anti-raid di RaidProtect rileva le ondate di account sul tuo server Discord e le blocca in automatico. Impostazioni, comandi e domande frequenti."
keywords: ["attacco", "raid", "ingressi di massa", "raid di bot", "server attaccato", "protezione dai raid", "anti raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Un [raid Discord](/learn/discord-raid) è un'ondata di account che entrano nel tuo server in pochi secondi per fare spam o molestare i tuoi membri. L'**anti-raid** di RaidProtect individua questa ondata e la ferma da solo, anche quando nessun moderatore è connesso. Scegli tu cosa fa il bot con chi arriva: bloccare gli inviti, espellerli o mandarli al [captcha](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**A cosa serve:** fermare un arrivo massiccio di account, poi riaprire il server a ondata passata.
- <BotIcon name="Time" />**Per impostazione predefinita:** scatta a 10 arrivi in 10 secondi e dura 5 minuti.
- <BotIcon name="Settings" />**Dove si regola:** <SettingsPath to={['Arrivi', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Come funziona l'anti-raid? {#raid-mode}

<Anchor id="working" />Durante un raid, gli account arrivano più in fretta di quanto i tuoi moderatori riescano a bannarli. RaidProtect non li tratta quindi uno per uno: porta il server in **modalità raid**, che agisce su tutti gli arrivi insieme.

1. **Rileva l'ondata.** L'**Auto RaidMode** conta gli arrivi su 10 secondi. Sopra la tua soglia, attiva la modalità raid.
2. **Blocca chi arriva.** Per impostazione predefinita, Discord chiude gli inviti. Puoi scegliere [un'altra azione](#action).
3. **Tratta l'ondata.** Gli account già entrati vengono espulsi, oppure rimandati dietro il captcha se hai scelto un'azione captcha.
4. **Riapre il server.** La modalità raid si spegne dopo la [durata scelta](#duration), al massimo 24 ore.

Un messaggio nel tuo canale di log annuncia ogni attivazione e ogni disattivazione. Il [messaggio di benvenuto](./onboarding.md#welcome-message) viene messo in pausa nel frattempo, per non riempire il canale di benvenuto.

## <BotIcon name="Settings" />Configurare l'anti-raid automatico {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Arrivi**”.
3. Clicca su “**Configurare**” accanto a “**Auto RaidMode**”.
4. Attivalo con l'interruttore in alto a destra.

Tutte le impostazioni qui sotto si trovano in questa schermata. RaidProtect ha bisogno del permesso **Gestire il server**.

<Settings start="antiraid" />

### Numero di arrivi {#threshold}

<SettingsPath to={['Arrivi', 'Auto RaidMode', 'Numero di membri / 10 secondi']} />

Scegli 10, 15, 20 o 30 membri in 10 secondi, oppure un “**Valore personalizzato**”. Un valore tra 10 e 20 va bene per la maggior parte dei server. Se da te arrivano spesso molti membri insieme, alza questo numero: altrimenti un semplice annuncio o una partnership può far scattare la modalità raid senza che ci sia un raid (un falso positivo).

### Durata {#duration}

<SettingsPath to={['Arrivi', 'Auto RaidMode', 'Durata prima della disattivazione']} />

Scegli 1, 2, 5 o 10 minuti, oppure un “**Valore personalizzato**” da 10 secondi a 24 ore (per esempio `5m 30s`). Per impostazione predefinita, la modalità raid dura 5 minuti.

### Azione durante il raid {#action}

<SettingsPath to={['Arrivi', 'Auto RaidMode', 'Azione durante il raid']} />

| Azione | Cosa succede ai nuovi account | Disponibilità |
|---|---|---|
| “**Bloccare gli inviti**” (predefinita) | Discord chiude gli inviti del server, nessuno entra. | Gratuita, community richiesta |
| “**Espellere chi arriva**” | Ogni nuovo arrivato viene espulso, con un messaggio privato che lo invita a tornare dopo il raid. | <PremiumTag /> |
| “**Mandare al captcha**” | Chi arriva deve superare il captcha per entrare. | Gratuita, captcha attivo richiesto |
| “**Captcha congelato durante il raid**” | Chi arriva aspetta la fine dell'ondata prima di passare il captcha. | Gratuita, captcha attivo richiesto |

:::warning
“**Bloccare gli inviti**” richiede le funzioni community di Discord. [Verifica che la community sia attivata sul tuo server.](../guides/community.md) Le altre azioni funzionano senza.

Se scegli un'azione captcha ma il captcha non è utilizzabile, RaidProtect espelle l'ondata e poi blocca gli inviti.
:::

:::tip
Con un'azione captcha, imposta l'[attivazione del captcha](./captcha.md#trigger) su **Automatica**: i tuoi nuovi membri lo passano allora solo durante un raid.
:::

#### Espellere chi arriva <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

L'azione “**Espellere chi arriva**” funziona senza la community Discord. Sostituisce il vecchio interruttore “**Modalità espulsione**”. Se il Premium scade, l'azione torna a “**Bloccare gli inviti**”.

</PremiumCard>

### Chiudere i MP durante un raid {#close-dm}

<SettingsPath to={['Arrivi', 'Auto RaidMode', 'Chiudere i MP']} />

I raider approfittano spesso del loro passaggio per inviare [truffe](/learn/token-grabber) e phishing ai tuoi membri in messaggio privato. Con questa opzione, i MP tra i membri del server si chiudono non appena l'Auto RaidMode si attiva, e tornano all'impostazione precedente alla fine.

Si applica solo con l'azione “**Bloccare gli inviti**”. Per chiudere i MP in modo permanente, usa la [Chiusura dei MP](./dm-lock.mdx).

## <BotIcon name="Alert" />Attivare o fermare la modalità raid a mano {#enable}

Vedi iniziare un raid sotto la soglia, o ti aspetti un attacco? Non aspettare il rilevamento.

<Command name="/raidmode [status] [duration]" />

- **Senza opzioni**, il comando mostra lo stato della modalità raid, con un pulsante per attivarla o fermarla.
- <Anchor id="disable" />**`[status]`**: `True` per attivarla, `False` per fermarla.
- **`[duration]`**: per esempio `30m` o `2h`, al massimo 24 ore. Senza durata, si applica quella dell'Auto RaidMode.

La modalità raid manuale applica la stessa [azione](#action) dell'Auto RaidMode. Il comando è anche [utilizzabile tramite prefisso](../guides/prefix.md).

Per chiudere il server ai nuovi membri per più di 24 ore, usa invece il [Join Lock](./join-lock.mdx) con `/joinlock`.

## <BotIcon name="User" />Lasciare entrare un membro durante un raid {#bypass-raid}

Aspetti una persona di fiducia? Dai a questa persona 10 minuti per entrare nel server senza essere espulsa.

<Command name="/bypass raid [utente]" />

Sostituisci `[utente]` con il suo [ID](../guides/id.mdx). Senza utente, il comando mostra l'elenco dei membri autorizzati, al massimo 7 contemporaneamente.

:::warning
Questo comando serve solo con l'azione “**Espellere chi arriva**”. Se gli inviti sono bloccati, Discord non lascia entrare nessuno. Con un'azione captcha, usa il [bypass del captcha](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Rifiutare gli account troppo recenti {#minage}

I raid usano spesso account creati lo stesso giorno. Puoi rifiutarli tutto l'anno, non solo durante un'ondata.

<FeatureCard icon="Calendar" title="Età minima dell'account" to="/docs/features/onboarding#minage">

Scegli l'età richiesta e cosa succede agli account troppo giovani: espulsione, quarantena fino all'età richiesta, oppure attesa dietro il captcha.

</FeatureCard>

### Autorizzare un account recente {#bypass-minage}

<Command name="/bypass minage [utente]" />

Trovi tutto nel [bypass dell'età minima](./onboarding.md#bypass-minage).

## Domande frequenti {#faq}

### Il mio server Discord subisce un raid, cosa fare?

Attiva subito la modalità raid con `/raidmode` per fermare gli arrivi. Se i raider già entrati fanno spam, blocca i canali colpiti con [`/lock`](./channel-lock.md), oppure porta il [DISCON](./discon.md) al livello 1 per togliere a `@everyone` il diritto di scrivere. Tornata la calma, banna gli account rimasti e ripara i canali o i ruoli colpiti con i [backup](./backup.md).

### Come proteggere il proprio server Discord dai raid?

Attiva l'Auto RaidMode, richiedi un'[età minima dell'account](./onboarding.md#minage) e aggiungi un [captcha](./captcha.md) all'ingresso. L'[anti-spam](./anti-spam.mdx) si occupa dei messaggi di chi passa comunque.

### L'anti-raid di RaidProtect è gratuito?

Sì. Il rilevamento automatico, il comando `/raidmode`, il blocco degli inviti e le due azioni captcha sono gratuiti. Solo l'azione “**Espellere chi arriva**” è riservata ai server [Premium](/premium).

### La modalità raid si è attivata senza un raid, come evitarlo?

Molti membri sono arrivati insieme, per esempio dopo un annuncio. Fermala con `/raidmode`, poi aumenta il [numero di arrivi](#threshold) nelle impostazioni dell'Auto RaidMode.

### Qual è la differenza tra anti-raid e anti-spam?

L'anti-raid sorveglia gli **arrivi**: ferma un'ondata di account che entrano nel server. L'[anti-spam](./anti-spam.mdx) sorveglia i **messaggi**: sanziona un membro che ne invia troppi.

### La modalità raid si attiva automaticamente?

Sì. Per impostazione predefinita, attiviamo la modalità raid non appena 10 utenti si uniscono al tuo server in 10 secondi. Questa soglia è configurabile nelle impostazioni dell'Auto RaidMode.

### Cosa fa la modalità raid ai nuovi arrivati?

Dipende dall'azione scelta: bloccare gli inviti (predefinita), espellere chi arriva ([Premium](/premium)), mandarlo al captcha, oppure farlo aspettare dietro un captcha congelato fino alla fine dell'ondata.

### Come attivare la modalità raid manualmente?

Un utente che dispone del permesso di espulsione esegue il comando `/raidmode`. Un messaggio viene allora pubblicato nel canale dei log per segnalare l'attivazione, e l'azione scelta si applica a chi arriva.

### La modalità raid si disattiva da sola?

Sì. Si spegne dopo la durata scelta in `/raidmode`, o in mancanza dopo la durata dell'Auto RaidMode (5 minuti per impostazione predefinita, massimo 24 ore). Puoi fermarla prima con lo stesso comando.

### Serve attivare la community Discord?

Solo per l'azione “**Bloccare gli inviti**”, che usa la chiusura degli inviti di Discord. Le azioni “**Espellere chi arriva**”, “**Mandare al captcha**” e “**Captcha congelato durante il raid**” funzionano senza.

### Si può lasciare entrare un membro legittimo durante un raid?

Sì, con il comando `/bypass raid [utente]` quando l'azione è “**Espellere chi arriva**”: il membro ha allora 10 minuti per unirsi senza essere espulso (7 utenti in bypass al massimo contemporaneamente). Con le azioni captcha, usa `/bypass captcha [utente]`.
