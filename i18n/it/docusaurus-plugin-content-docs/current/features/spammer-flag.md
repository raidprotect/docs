---
title: "Account spammer su Discord: bloccarli all'arrivo"
heading: "Bloccare gli account segnalati da Discord"
sidebar_label: Account segnalati da Discord
description: "Metti in quarantena, espelli o banna gli account che Discord segnala come spammer, non appena entrano nel tuo server Discord."
keywords: ["account sospetto", "spammer", "badge spammer", "account segnalato", "account di spam"]
---

Discord segnala alcuni account come spammer, ma li lascia entrare nei server. Con la funzione **Account segnalati da Discord**, RaidProtect applica una sanzione a questi account: al loro arrivo, e non appena un membro già presente viene segnalato.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**A cosa serve:** tenere lontani gli account spammer già noti a Discord prima che disturbino i tuoi membri.
- <BotIcon name="Sanctions" />**Per impostazione predefinita:** una volta attivata la funzione, un account segnalato viene messo in quarantena.
- <BotIcon name="Settings" />**Dove si regola:** <SettingsPath to={['Arrivi', 'Account segnalati da Discord']} />

</InBrief>

## <BotIcon name="Warning" />Come fa RaidProtect a riconoscere gli account segnalati? {#working}

È Discord stesso a mettere una segnalazione su questi account. RaidProtect legge le segnalazioni che Discord rende visibili, senza richieste aggiuntive. Ne esistono due, e scegli una sanzione per ciascuna:

| Segnalazione | Cos'è | Durata |
|---|---|---|
| “**Account segnalato come spammer**” | Discord nasconde i messaggi dell'account dietro un avviso. | La segnalazione resta finché Discord non la rimuove. |
| “**Attività MP insolita**” | L'account invia messaggi privati in massa. | Discord la rimuove da solo, spesso in qualche ora. |

<ExperimentCard title="Attività MP insolita">

Questa segnalazione è una sperimentazione, disponibile solo sulla versione beta di RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Configurare le sanzioni {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Arrivi**”.
3. Clicca su “**Configura**” accanto a “**Account segnalati da Discord**”.
4. Attiva la funzione, poi scegli la sanzione per ogni segnalazione.

Senza Premium, la schermata resta consultabile, ma nessuna sanzione viene applicata.

### Le sanzioni {#actions}

| Sanzione | Effetto |
|---|---|
| “**Non fare nulla**” | La segnalazione viene ignorata. |
| “**Quarantena**”, predefinita | Il membro riceve il [ruolo jail](./sanctions.mdx#jail). La quarantena viene tolta quando Discord rimuove la segnalazione. |
| “**Espulsione**” | Il membro viene espulso, e di nuovo al suo ritorno se è ancora segnalato. |
| “**Ban**” | Definitivo per la segnalazione di account spammer; per l'attività MP, fino alla fine della segnalazione. |

- **La quarantena richiede un ruolo jail** configurato nella scheda “**Moderazione**” > “**Sanzioni**”. Senza, RaidProtect rifiuta di attivarla e te lo dice.
- **`/unjail` non toglie la quarantena**: finisce quando Discord rimuove la segnalazione, o quando disattivi la funzione.
- **Due segnalazioni contemporanee**: si applica la più pesante delle due sanzioni.

Le sanzioni compaiono in [`/sanctions`](./sanctions.mdx#search) con il moderatore “**Segnalazione Discord**”.

### Chi non viene mai colpito {#exempt}

- i **bot**;
- il **team**: i membri che hanno il permesso “**Gestire il server**” o “**Gestire i messaggi**” (sono coperti anche gli amministratori).

### Permessi necessari {#permissions}

Il ruolo di RaidProtect deve trovarsi **sopra** il ruolo più alto del membro, e RaidProtect deve avere il permesso che corrisponde alla sanzione. In caso contrario, la sanzione non viene applicata.

| Sanzione | Permesso di RaidProtect |
|---|---|
| Quarantena | “**Gestire i ruoli**” |
| Espulsione | “**Espellere i membri**” |
| Bando | “**Bannare i membri**” |

## Domande frequenti {#faq}

### Come bloccare gli account spammer su Discord?

Con un server [Premium](/premium), attiva “**Account segnalati da Discord**” nella scheda “**Arrivi**” di `/settings`, poi scegli la quarantena, l'espulsione o il bando. La sanzione si applica non appena l'account arriva. Per i membri che fanno spam senza essere segnalati da Discord, usa l'[anti-spam](./anti-spam.mdx).

### Perché Discord segnala un account come spammer?

Lo decide Discord, non RaidProtect. Un account segnalato come spammer ha i messaggi nascosti dietro un avviso. La segnalazione “**Attività MP insolita**” riguarda gli account che inviano messaggi privati in massa.

### RaidProtect può togliere una segnalazione di spam?

No, solo Discord può toglierla. RaidProtect toglie la quarantena quando la segnalazione scompare.

### Perché un membro segnalato non viene sanzionato?

Verifica che la funzione sia attivata, che il server sia Premium, che la sanzione non sia “**Non fare nulla**”, e che il membro non sia un bot né del team. Anche il ruolo di RaidProtect deve essere sopra il suo.

### Un membro è in quarantena, come liberarlo?

Non con `/unjail`: la quarantena si toglie quando Discord rimuove la segnalazione. Se pensi a un errore, disattiva la funzione o imposta la sanzione della segnalazione su “**Non fare nulla**”.

### Cosa succede se il mio server perde il Premium?

Nessuna sanzione viene più applicata, e le quarantene in corso vengono tolte al prossimo messaggio o al prossimo aggiornamento del membro.
