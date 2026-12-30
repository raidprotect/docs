---
title: "Benvenuto Discord e captcha: farli funzionare insieme"
sidebar_label: Processo di benvenuto e Captcha
description: "Il canale di verifica è invisibile ai nuovi membri? Imposta il Processo di benvenuto di Discord perché possano superare il captcha."
keywords: ["onboarding Discord", "domande di benvenuto", "canali predefiniti", "schermata di benvenuto"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Il **Processo di benvenuto** di Discord sceglie i canali che i nuovi membri vedono. Se `#verifica` non ne fa parte, non trovano il [captcha](../features/captcha.md) e restano bloccati all'ingresso. Nella maggior parte dei casi RaidProtect risolve il problema per te: inizia dal passaggio 1.

Il Processo di benvenuto si trova in **Impostazioni server** > **Processo di benvenuto**. Per il messaggio di benvenuto e i ruoli automatici di RaidProtect, consulta piuttosto la pagina [Arrivi e benvenuto](../features/onboarding.md).

## <BotIcon name="Settings" />Passaggio 1: lascia che RaidProtect corregga {#auto-fix}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Arrivi**”.
3. Clicca su “**Configurare**” accanto a “**Captcha**”.
4. Se un riquadro segnala che il canale di verifica **non è visibile per impostazione predefinita**, clicca su:
   - “**Sposta in** _categoria_” per mettere il canale in una categoria già visibile ai nuovi membri;
   - oppure “**Crea una nuova categoria**” perché creiamo noi una categoria «Benvenuto» aggiunta ai canali predefiniti.

Il canale mantiene i suoi permessi quando viene spostato.

<Settings start="captcha" />

La stessa schermata segnala le **falle** del ruolo `@Non verificato`: un ruolo assegnato dal Processo di benvenuto che aggira la verifica, o un canale ancora visibile ai membri in verifica. Il pulsante “**Correggi**” chiude i canali interessati. Vedi gli [avvisi della schermata Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Passaggio 2: verifica i permessi del canale {#permissions}

RaidProtect imposta da solo i permessi del canale `#verifica` e del ruolo `@Non verificato`. Se li hai modificati, verificali:

1. Fai clic destro sul canale `#verifica`, poi clicca su “**Modifica canale**”.
2. Apri la scheda “**Permessi**” e verifica che:
   - `@everyone` **non abbia** il permesso di vedere il canale;
   - `@Non verificato` **abbia** i permessi **vedere il canale** e **leggere la cronologia dei messaggi**;
   - `@Non verificato` **non possa** inviare messaggi. È normale: la verifica avviene con il pulsante “**Verifica**”.

## <BotIcon name="ChannelText" />Passaggio 3: verifica i canali predefiniti {#default-category}

Se preferisci correggere a mano, senza il passaggio 1:

1. Apri **Impostazioni server** > **Processo di benvenuto**.
2. Nella sezione **Canali predefiniti**, verifica che la categoria che contiene `#verifica` sia spuntata.
3. Se non lo è, spuntala o sposta `#verifica` in una categoria spuntata.
4. Salva le modifiche.

![Screenshot della verifica della categoria di benvenuto](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Passaggio 4: rilancia la verifica in RaidProtect {#refresh-config}

<SettingsPath to={['Arrivi', 'Captcha']} />

Se un riquadro è ancora mostrato, clicca su “**Aggiorna**”. Quando il riquadro scompare, il captcha funziona correttamente.

## <BotIcon name="User" />Passaggio 5: prova con un altro account {#test-account}

1. Unisciti al server con un altro account Discord.
2. Verifica che il canale `#verifica` sia visibile all'arrivo.
3. Clicca su “**Verifica**”, poi risolvi il puzzle.
4. Verifica che l'account abbia ora accesso agli altri canali.

## <BotIcon name="Warning" />Problemi frequenti e soluzioni {#common-issues}

| Problema | Soluzione |
|---------|----------|
| Il canale `#verifica` resta invisibile | Clicca su “**Sposta in** _categoria_” nella schermata Captcha, oppure metti il canale in una **categoria spuntata** del Processo di benvenuto. |
| Il ruolo `@Non verificato` non può scrivere | È normale: il membro clicca su “**Verifica**”. |
| Un membro non verificato vede altri canali | Clicca su “**Correggi**” nel riquadro di falla della schermata Captcha, e togli i ruoli che il Processo di benvenuto assegna all'arrivo. |
| Il captcha non funziona dopo una modifica | Clicca su “**Aggiorna**” nella schermata Captcha. |

Per gli altri problemi di captcha, consulta i [malfunzionamenti](./malfunctions.md#captcha).
