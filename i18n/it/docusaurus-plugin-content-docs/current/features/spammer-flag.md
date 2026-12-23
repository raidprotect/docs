---
title: Account segnalati da Discord
description: "RaidProtect sanziona gli account che Discord segnala come spammer o con attività insolita nei MP: quarantena, espulsione o ban, fin dall'arrivo dell'account."
---

Discord segnala alcuni account come spammer, ma li lascia entrare nei server. La funzione **Account segnalati da Discord** di RaidProtect, riservata ai server [Premium](/it/premium), applica una sanzione a questi account: al loro arrivo, e non appena un membro già presente viene segnalato.

<PremiumCard only />

## ❓ Funzionamento {#working}

RaidProtect legge le segnalazioni che Discord rende visibili, senza richieste aggiuntive. Esistono due segnalazioni, ciascuna con la sua sanzione:

| Segnalazione | Cos'è | Durata |
|---|---|---|
| “**Account segnalato come spammer**” | Discord nasconde i messaggi dell'account dietro un avviso. | La segnalazione resta finché Discord non la rimuove. |
| “**Attività MP insolita**” | L'account invia messaggi privati in massa. | Discord la rimuove da solo, spesso in qualche ora. |

:::info Solo beta
La segnalazione “**Attività MP insolita**” è disponibile solo nella versione beta di RaidProtect.
:::

## 🛠️ Configurazione {#config}

1. Esegui il [comando `/settings`](../setup.md#settings).
2. Apri la scheda “**Arrivi**”.
3. Clicca su “**Configura**” accanto a “**Account segnalati da Discord**”.
4. Attiva la funzione, poi scegli la sanzione per ogni segnalazione.

Agire sugli account segnalati è riservato ai server Premium: senza Premium, la schermata resta consultabile, ma nessuna sanzione viene applicata.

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

Il ruolo di RaidProtect deve essere **sopra** il ruolo più alto del membro, e RaidProtect deve avere il permesso corrispondente (“**Gestire i ruoli**”, “**Espellere i membri**” o “**Bannare i membri**”). Altrimenti, la sanzione non viene applicata.

## Domande frequenti {#faq}

### Perché un membro segnalato non viene sanzionato?

Verifica che la funzione sia attivata, che il server sia Premium, che la sanzione non sia “**Non fare nulla**”, e che il membro non sia un bot né del team. Anche il ruolo di RaidProtect deve essere sopra il suo.

### Un membro è in quarantena, come liberarlo?

Non con `/unjail`: la quarantena si toglie quando Discord rimuove la segnalazione. Se pensi a un errore, disattiva la funzione o imposta la sanzione della segnalazione su “**Non fare nulla**”.

### Cosa succede se il mio server perde il Premium?

Nessuna sanzione viene più applicata, e le quarantene in corso vengono tolte al prossimo messaggio o al prossimo aggiornamento del membro.
