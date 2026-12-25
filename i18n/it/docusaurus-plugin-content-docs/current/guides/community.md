---
title: "Attivare la community su un server Discord"
sidebar_label: Attivare la community
description: "Attiva la community sul tuo server Discord in quattro passaggi, per sbloccare la chiusura dei MP e il blocco degli inviti di RaidProtect."
keywords: ["server community", "attivare la community", "modalità community", "funzioni community"]
---

La community è una modalità di Discord che sblocca impostazioni di sicurezza aggiuntive sul tuo server. Alcune protezioni di RaidProtect si basano su di essa. Questa guida ti mostra come attivarla.

La community è necessaria per:
- la [Chiusura dei MP](../features/dm-lock.mdx);
- la [modalità raid](../features/raid-mode.md) e il [Join Lock](../features/join-lock.mdx), **solo** con l'azione durante il raid “**Bloccare gli inviti**” (l'impostazione predefinita).

Il [captcha](../features/captcha.md) e le altre azioni della modalità raid (“**Espellere chi arriva**”, “**Mandare al captcha**”, “**Captcha congelato durante il raid**”) funzionano senza la community.

## <BotIcon name="ServerOwner" />Prima di iniziare {#requirement}

Devi essere amministratore del server Discord.

## <BotIcon name="Succeed" />Attivare la community {#steps}

1. **Apri le impostazioni del tuo server.** Clicca sul nome del server in alto a sinistra, poi su “**Impostazioni server**”.

2. **Apri la scheda “Abilita la community”**, nella barra laterale, poi clicca su “**Inizia**”. Se la scheda si chiama “**Panoramica della community**”, è già attiva: non devi fare nulla.

   ![Screenshot dell'attivazione della community Discord](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Segui la procedura guidata di Discord**:
   - attiva la verifica via e-mail per tutti i membri;
   - attiva il filtro dei contenuti espliciti;
   - scegli un canale delle regole e un canale degli annunci;
   - accetta le linee guida per i server community.

4. **Clicca su “Termina la configurazione”.** Il badge “Community” appare allora sul tuo server.

## <BotIcon name="Settings" />Attivare le protezioni di RaidProtect {#use}

La community è attiva? Imposta ora le protezioni che ne avevano bisogno, con il [comando `/settings`](../setup.md#settings):

- **[Chiusura dei MP](../features/dm-lock.mdx)**: <SettingsPath to={['Protezione', 'Chiusura dei MP']} />, pulsante “**Modifica**”.
- **[Modalità raid](../features/raid-mode.md#config)**: <SettingsPath to={['Arrivi', 'Auto RaidMode']} />, pulsante “**Configurare**”.

Se un riquadro ti chiedeva di attivare la community, clicca su “**Aggiornare**”: scompare una volta attivata la community.

## Domande frequenti {#faq}

### Attivare la community rende pubblico il server Discord?

No. Discord lo precisa nella pagina di attivazione: la community non rende il tuo server visibile nelle ricerche di Scoperta server.

### Si può usare RaidProtect senza attivare la community?

Sì. Il [captcha](../features/captcha.md) funziona anche senza, e anche la [modalità raid](../features/raid-mode.md#action), se scegli un'azione diversa da “**Bloccare gli inviti**”. La [Chiusura dei MP](../features/dm-lock.mdx), invece, richiede sempre la community.
