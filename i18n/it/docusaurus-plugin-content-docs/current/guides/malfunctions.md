---
title: "RaidProtect non funziona: cosa fare?"
sidebar_label: Malfunzionamenti
description: "Errore di comando, anti-spam che non reagisce, captcha aggirato: le soluzioni ai problemi più comuni di RaidProtect su Discord."
keywords: ["non risponde", "non funziona", "non va più", "bug", "offline", "problema", "permesso mancante"]
---

RaidProtect mostra un errore, non sanziona uno spammer o lascia entrare membri senza captcha? Questa pagina raccoglie i problemi più comuni su un server Discord e come risolverli.

Verifica prima due cose, utili nella maggior parte dei casi qui sotto:
- RaidProtect ha il permesso **Amministratore**;
- il suo ruolo è posizionato allo stesso livello di quello degli amministratori. La schermata [“**Gerarchia**”](../setup.md#hierarchy) di `/settings` elenca i ruoli posizionati sopra di lui.

Se il tuo problema non è in questa pagina, o se la soluzione non basta, [contatta il nostro supporto](https://raidprotect.bot/discord).

## Il bot mostra un errore quando eseguo un comando {#commands}

Il messaggio di errore indica spesso cosa non va, ma può anche essere più generico. Prova in quest'ordine:

1. **Segui quanto indicato.** Se il bot ti chiede di fare qualcosa, fallo.
2. **Verifica i parametri del comando.** Guarda nell'[elenco dei comandi](../commands.mdx) come scriverlo. Le parentesi quadre (`[]`) non vanno digitate.
3. **Verifica i permessi del bot**: il permesso **Amministratore** e un ruolo allo stesso livello di quello degli amministratori.
4. **Riprova il comando.** Il problema può essere passeggero.

L'errore persiste? [Contatta il nostro supporto](https://raidprotect.bot/discord).

## Il canale dei log del bot non si è creato da solo {#logs}

RaidProtect ti avvisa delle sue azioni in un canale di log. Lo crea quando entra per la prima volta nel tuo server. Se il canale non esiste:

1. **Dai al bot il permesso Amministratore.** Apri le impostazioni dei ruoli del tuo server e concedilo al ruolo RaidProtect.
2. **Rilancia l'installazione** con il [comando `/setup`](../setup.md#install): il canale di log viene creato con essa.
3. **Scegli tu un canale** se niente funziona: <SettingsPath to={['Utilità', 'Log di RaidProtect']} />, pulsante “**Configurare**”.

In questa schermata scegli un canale generale e, se vuoi, un canale per la moderazione e un altro per il captcha. Se lasciati vuoti, questi due usano il canale generale.

## Un utente ha fatto spam, ma il bot non l'ha sanzionato {#anti-spam}

Inizia con una simulazione. Nella schermata “**Messaggi**” dell'[anti-spam](../features/anti-spam.mdx), clicca su “**Simula**”. Per un membro, un canale e un tipo di spam dati, RaidProtect ti dice se l'anti-spam scatterebbe e, in caso contrario, perché (modulo disattivato, canale o ruolo ignorato, membro sopra il bot…). Il [comando `/feedback`](../features/utilities.mdx#feedback) propone questa diagnosi anche quando segnali un bug dell'anti-spam.

Ecco le cause possibili:

- **Il bot chiede di smettere di fare spam, ma non sanziona.** Gli manca probabilmente un permesso: deve essere Amministratore, con un ruolo allo stesso livello di quello degli amministratori. La schermata [“**Gerarchia**”](../setup.md#hierarchy) di `/settings` elenca i ruoli posizionati sopra di lui.
- **Il canale è ignorato.** Verifica i canali ignorati nella configurazione dell'anti-spam. Anche un canale il cui nome contiene «spam» è ignorato, finché l'interruttore “**Ignora i canali «spam»**” è [attivo](../features/anti-spam.mdx#ignore).
- **Lo spammer fa parte dello staff.** I membri che hanno Amministratore, Gestire il server o Gestire i messaggi sono ignorati finché non hai ignorato tu stesso alcun ruolo né membro. Se provi l'anti-spam sul tuo server, rischia quindi di non rilevarti.
- **Lo spam è troppo breve.** L'anti-spam reagisce a un volume di messaggi, non a un messaggio isolato.
- **La sanzione è disattivata.** Verifica quella del [trigger](../features/anti-spam.mdx#triggers) interessato.

Se uno spam non viene ancora rilevato, [contattaci sul nostro server di supporto](https://raidprotect.bot/discord) con uno **screenshot del problema**.

## Gli utenti accedono al server senza superare il captcha {#captcha}

La causa si trova più spesso nella **configurazione del tuo server**:

- **Il captcha è attivo?** È una funzionalità facoltativa. Attivalo in <SettingsPath to={['Arrivi', 'Captcha']} />, seguendo la [pagina del captcha](../features/captcha.md#config).
- **Qual è il suo avvio?** Su “**Automatica**”, il captcha si applica solo durante un raid o con un livello [DISCON](../features/discon.md) alto: il resto del tempo, chi arriva entra direttamente. Scegli “**Permanente**” perché ogni nuovo arrivato passi il captcha.
- **Un altro bot dà un ruolo all'arrivo?** Questo ruolo può aprire i tuoi canali prima del captcha. Sostituiscilo con i [ruoli automatici di RaidProtect](../features/onboarding.md#autorole), assegnati dopo il captcha superato.
- **Un ruolo o un canale lo aggira?** La schermata del captcha segnala i canali ancora visibili al ruolo di verifica e i ruoli che danno accesso al server senza passarlo, con un pulsante per correggere.

Il canale di verifica non appare ai nuovi membri? Segui la guida [Benvenuto Discord e captcha](./onboarding.md).

## Il comando /snipe non trova alcun messaggio {#snipe}

Il [comando `/snipe`](../features/moderation.mdx#snipe) legge i messaggi che RaidProtect tiene in memoria, per 30 minuti (24 ore in [Premium](/premium)). Senza anti-spam né segnalazioni attivi, per impostazione predefinita non viene conservato niente.

Attiva “**Memorizzazione dei messaggi**” in <SettingsPath to={['Utilità', 'Memorizzazione dei messaggi']} />. Possono essere ritrovati solo i messaggi eliminati dopo la sua attivazione.

## Gli utenti possono ancora scrivere quando blocco un canale {#lock}

Il [comando `/lock`](../features/channel-lock.md#lock) **agisce solo sul ruolo `@everyone`**. Se un altro ruolo ha il permesso esplicito di scrivere in questo canale, i suoi membri possono ancora parlare.

Nei permessi del canale, rimetti “**Invia messaggi**” sulla barra obliqua (/) per questo ruolo, invece della spunta verde:

![Screenshot della configurazione del blocco canale](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
