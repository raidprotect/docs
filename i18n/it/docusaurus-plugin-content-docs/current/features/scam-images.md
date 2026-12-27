---
title: "Anti-truffa Discord: bloccare le immagini di truffa"
heading: "Bloccare le immagini di truffa con ScamLens"
sidebar_label: Immagini di truffa
description: "ScamLens, l'anti-truffa di RaidProtect, elimina le immagini di truffa dal tuo server Discord e sanziona gli account hackerati. Attivo per impostazione predefinita."
keywords: ["truffa", "scam", "immagine falsa", "giveaway falso", "MrBeast", "crypto", "casinò", "phishing", "screenshot"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un membro del tuo server Discord pubblica all'improvviso un finto giveaway o la promozione di un casinò: spesso è un [account hackerato](/learn/token-grabber) che diffonde una truffa. **ScamLens**, l'anti-truffa di RaidProtect, analizza le immagini pubblicate, elimina le **immagini di truffa** note e sanziona l'account che le ha inviate.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**A cosa serve:** rimuovere le immagini di [truffa](/learn/discord-scams) (crypto, finti giveaway, false promozioni di casinò) prima che un membro ci caschi.
- <BotIcon name="Time" />**Per impostazione predefinita:** attivo non appena RaidProtect arriva sul tuo server, senza configurare nulla.
- <BotIcon name="Settings" />**Dove si regola:** <SettingsPath to={['Protezione', 'Automod', 'Immagini']} />

</InBrief>

## <BotIcon name="ScamLens" />Come funziona? {#working}

ScamLens confronta ogni immagine pubblicata con le truffe note. Le immagini aggiunte a un messaggio modificandolo vengono analizzate come quelle di un nuovo messaggio.

Il seguito dipende dal risultato:

| Risultato | Messaggio | Autore |
|---|---|---|
| **Corrispondenza certa** | Eliminato subito | Sanzionato. Il log della sanzione indica il canale coinvolto. |
| **Corrispondenza incerta** | Eliminato per precauzione | Nessuna sanzione immediata: [decide il tuo team](#incident). |
| **Truffa confermata più tardi** | Eliminato in quel momento | Nessuna sanzione automatica: [decide il tuo team](#confirmed-later). |

Il motivo della sanzione è «Truffa (Immagini Crypto) rilevata». Su un server <PremiumTag />, il membro sanzionato riceve anche un messaggio privato.

Il testo dei messaggi non serve a riconoscere una truffa. Serve solo a ritrovare le copie di un messaggio di truffa modificato: lo stesso testo pubblicato dallo stesso autore in altri canali viene eliminato insieme a lui.

ScamLens si occupa solo delle **immagini**. Gli altri tipi di spam sono gestiti dall'[Anti-spam](./anti-spam.mdx) e dall'[HoneyPot](./honeypot.md).

### Corrispondenza incerta {#incident}

I messaggi eliminati per precauzione dello stesso membro formano un **incidente**, descritto in un solo log di moderazione. Parte un minuto dopo il primo messaggio, a meno che il membro sia stato sanzionato nel frattempo. Poi si completa a ogni nuovo messaggio: canali coinvolti, immagini nascoste come spoiler.

I pulsanti “**Sanziona**” e “**Ignora**” del log lasciano decidere al tuo team, con il permesso `Escludere temporaneamente`. Se ScamLens conferma la truffa entro 15 minuti dall'ultimo messaggio, la sanzione viene applicata da sola e annotata nel log.

### Truffa confermata più tardi {#confirmed-later}

RaidProtect elimina il messaggio ma non sanziona da solo. Una scheda nei tuoi log di moderazione indica la sanzione prevista, con i pulsanti “**Sanziona**” e “**Ignora**”. Serve il permesso `Escludere temporaneamente` per decidere. Passate 24 ore dall'invio, non viene inviata nessuna scheda.

## <BotIcon name="Settings" />Configurare ScamLens {#config}

ScamLens è uno dei filtri dell'[Automod](./automod.md). Si regola nella schermata “**Filtro immagini**”.

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Protezione**”.
3. Clicca su “**Configurare**” accanto a “**Automod**”.
4. Clicca su “**Configurare**” accanto a “**Immagini**”.

<Settings start="imageFilter" />

### Attivare o disattivare ScamLens {#toggle}

Nella schermata “**Filtro immagini**”, clicca su “**Disattivare**” (o “**Attivare**”) in alto a destra. Ogni modifica viene registrata nei tuoi log.

### Scegliere la sanzione e la sua durata {#sanction}

| Selettore | Scelte possibili | “**Predefinito**” |
|---|---|---|
| “**Sanzione applicata**” | Bando, Softban, Jail, Espulsione, Timeout o Avvertimento | La sanzione del tuo [HoneyPot](./honeypot.md#sanction) se è attivo, altrimenti un'esclusione temporanea (Timeout) |
| “**Durata della sanzione**” | 5 minuti, 1 ora, 1 giorno oppure “**Valore personalizzato**” (per esempio `30m`, `2h`, `7d`) | La durata del tuo HoneyPot se è attivo, altrimenti **1 giorno** |

Una durata scelta qui è propria di ScamLens, indipendente dall'Anti-spam e dall'HoneyPot. Si applica anche alle sanzioni arrivate più tardi.

- Un **Jail** senza ruolo configurato diventa un **Timeout**.
- Se il tuo server ha un [ruolo Mute](./sanctions.mdx#mute), un timeout più lungo della tua [soglia di Mute](./sanctions.mdx#mute-threshold) passa da quel ruolo.
- Il messaggio pubblico che annuncia la sanzione segue l'impostazione “**Messaggio pubblico di sanzione**” dell'[Anti-spam](./anti-spam.mdx#public-message), disattivabile con il <PremiumTag />.

## <BotIcon name="Custom" />Catalogo di immagini <span className="badge-premium">Premium</span> {#catalog}

Il catalogo globale «Crypto Scam», gestito da noi, viene applicato su tutti i server.

<PremiumCard only compact>

Oltre a questo catalogo, puoi bloccare **le tue immagini**, qualunque sia il contenuto: screenshot di finto Nitro, visuali di una truffa che prende di mira la tua community, immagini vietate sul tuo server…

**Limiti:** 2 liste per server, 10 immagini per invio.

</PremiumCard>

### Creare una lista {#lists}

<SettingsPath to={['Protezione', 'Automod', 'Immagini', 'Catalogo di immagini']} />

1. Clicca su “**Crea una lista**” e dalle un nome.
2. Scegli il “**Canale di verifica**” della lista.
3. Clicca su “**Aggiungi immagini**” e invia fino a 10 immagini. Il risultato indica le immagini aggiunte, le varianti collegate, i doppioni ignorati e le immagini rifiutate.

Le immagini di una lista vengono eliminate non appena ricompaiono sul tuo server, e il loro autore riceve la [sanzione del filtro](#sanction), oppure [quella della lista](#list-sanction) se ne hai data una. Il motivo della sanzione indica la lista («Immagine della lista «_nome_»»). Senza sanzione, l'eliminazione viene annotata nei tuoi log di moderazione, con il canale e la lista.

### Sanzione di una lista {#list-sanction}

Ogni lista ha la propria schermata. Clicca su “**Regola**” accanto alla lista, poi scegli “**Sanzione di questa lista**” e, se serve, la sua durata. “**Come il filtro**” (predefinito) mantiene la sanzione del filtro Immagini.

### Eliminare una lista {#delete-list}

Nella schermata della lista, “**Elimina la lista**” la cancella dopo conferma. È definitivo: le sue immagini di riferimento non vengono più rilevate e la sua sanzione propria scompare. Le sanzioni già applicate restano. Una lista creata con il Premium si elimina anche dopo la fine dell'abbonamento.

### Canale di verifica {#review}

Quando un'immagine assomiglia a un'immagine della tua lista senza corrispondenza certa, la segnaliamo nel **canale di verifica** della lista (“Verifica richiesta: lista …”), con due pulsanti:

- “**Conferma, è vietato**”: l'immagine entra nel catalogo, il messaggio viene eliminato e il suo autore sanzionato.
- “**Scarta, è pulito**”: questa immagine non farà più scattare una verifica.

Serve il permesso `Gestire il server` per decidere. Senza canale di verifica, non vieni avvisato delle corrispondenze incerte.

## <BotIcon name="Activity" />Trasparenza {#reports}

Ogni truffa bloccata da ScamLens:

- compare nei [riepiloghi di Trasparenza](./transparency.md#recaps) del tuo server («X truffe bloccate da ScamLens»);
- viene conteggiata nel contatore degli account segnalati dell'[HoneyPot](./honeypot.md);
- rafforza la protezione di **tutti i server** che usano RaidProtect.

### I nostri rapporti mensili {#recaps}

Ogni mese pubblichiamo il **[Meteo delle minacce](/blog/tags/threats)**, un bilancio pubblico dell'attività di ScamLens. Cifre cumulate dal [lancio del 14 febbraio 2026](/blog/scamlens-early-activation), sull'insieme dei server protetti da RaidProtect:

| Rapporto | Immagini di truffa eliminate | Account hackerati identificati |
|---|---|---|
| [Bilancio a 1 mese](/blog/scamlens-1-month-recap) *(marzo 2026)* | 260.000 | 15.000 |
| [Aprile 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Maggio 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Giugno 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Domande frequenti {#faq}

### Come bloccare le immagini di truffa su Discord?

Aggiungi RaidProtect al tuo server: ScamLens è attivo non appena arriva. Elimina le immagini di truffa note e sanziona l'account che le pubblica, senza configurare nulla.

### Perché un membro del mio server pubblica immagini di casinò o di crypto?

Il suo account è spesso [hackerato](/learn/token-grabber): qualcun altro lo usa per diffondere la truffa. ScamLens elimina queste immagini e [sanziona l'account](#sanction).

### ScamLens è gratuito?

Sì. Il rilevamento delle immagini di truffa note, l'eliminazione e la sanzione sono gratuiti e attivi per impostazione predefinita. Solo il [catalogo di immagini](#catalog), per bloccare le tue immagini, è riservato ai server [Premium](/premium).

### Come bloccare un'immagine precisa sul mio server Discord?

Con il [Premium](/premium), crea una [lista di immagini](#lists) e aggiungici l'immagine. Viene eliminata non appena ricompare sul tuo server, e il suo autore riceve la sanzione che preferisci.

### Devo configurare ScamLens?

No. ScamLens è attivato per impostazione predefinita non appena RaidProtect arriva sul tuo server. Sei protetto immediatamente, senza configurare nulla.

### ScamLens blocca qualcosa oltre alle immagini?

No, ScamLens si occupa solo delle immagini. Per impostazione predefinita, blocca le immagini di truffa note. I server Premium possono anche aggiungervi le proprie immagini grazie al catalogo di immagini. Gli altri tipi di spam sono gestiti dall'[Anti-spam](./anti-spam.mdx) e dall'[HoneyPot](./honeypot.md).

### Quale sanzione viene applicata a un'immagine di truffa?

Per impostazione predefinita, ScamLens applica la sanzione e la durata del tuo [HoneyPot](./honeypot.md#sanction), oppure un Timeout di un giorno se l'HoneyPot non è attivo. Puoi scegliere un'altra sanzione e un'altra durata in `/settings`, scheda Protezione, modulo Automod, schermata Filtro immagini.

### Come disattivare ScamLens?

In `/settings`, scheda Protezione, clicca su “**Configurare**” accanto ad Automod, poi accanto a Immagini, e usa l'interruttore in alto a destra della schermata Filtro immagini.
