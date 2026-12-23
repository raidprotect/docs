---
title: Konti markeret af Discord
description: "RaidProtect sanktionerer konti, som Discord markerer som spammere eller med usædvanlig DM-aktivitet: karantæne, udsmidning eller bandlysning, så snart kontoen ankommer."
---

Discord markerer visse konti som spammere, men lader dem stadig tilslutte sig servere. RaidProtects funktion **Konti markeret af Discord**, som er forbeholdt [Premium](/da/premium)-servere, anvender en sanktion på disse konti: når de ankommer, og så snart et medlem, der allerede er på serveren, bliver markeret.

<PremiumCard only />

## ❓ Sådan fungerer det {#working}

RaidProtect læser de markeringer, som Discord gør synlige, uden en ekstra forespørgsel. Der findes to markeringer, hver med sin egen sanktion:

| Markering | Hvad det er | Varighed |
|---|---|---|
| »**Konto markeret som spammer**« | Discord skjuler kontoens beskeder bag en advarsel. | Markeringen består, indtil Discord fjerner den. |
| »**Usædvanlig DM-aktivitet**« | Kontoen sender private beskeder i massevis. | Discord fjerner den selv, ofte efter få timer. |

:::info Kun beta
Markeringen »**Usædvanlig DM-aktivitet**« findes kun i betaversionen af RaidProtect.
:::

## 🛠️ Opsætning {#config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ud for »**Konti markeret af Discord**«.
4. Aktivér funktionen, og vælg derefter sanktionen for hver markering.

Det er forbeholdt Premium-servere at handle på markerede konti: uden Premium kan skærmen stadig ses, men der anvendes ingen sanktion.

### Sanktionerne {#actions}

| Sanktion | Effekt |
|---|---|
| »**Gør ingenting**« | Markeringen ignoreres. |
| »**Karantæne**«, som standard | Medlemmet får [jail-rollen](./sanctions.mdx#jail). Karantænen ophæves, når Discord fjerner markeringen. |
| »**Udsmidning**« | Medlemmet smides ud, og igen ved tilbagekomst, hvis det stadig er markeret. |
| »**Bandlysning**« | Permanent for markeringen som spammer; for DM-aktivitet indtil markeringens udløb. |

- **Karantæne kræver en jail-rolle**, der er indstillet under fanen »**Moderering**« > »**Sanktioner**«. Uden den nægter RaidProtect at aktivere den og fortæller dig det.
- **`/unjail` ophæver ikke karantænen**: den ophører, når Discord fjerner markeringen, eller når du deaktiverer funktionen.
- **To markeringer på samme tid**: den tungeste af de to sanktioner anvendes.

Sanktionerne vises i [`/sanctions`](./sanctions.mdx#search) med moderatoren »**Discord-markering**«.

### Hvem der aldrig rammes {#exempt}

- **bots**;
- **teamet**: medlemmer med tilladelsen »**Administrer server**« eller »**Administrer beskeder**« (administratorer er også dækket).

RaidProtects rolle skal være **over** medlemmets højeste rolle, og RaidProtect skal have den tilsvarende tilladelse (»**Administrer roller**«, »**Smid medlemmer ud**« eller »**Bandlys medlemmer**«). Ellers anvendes sanktionen ikke.

## Ofte stillede spørgsmål {#faq}

### Hvorfor bliver et markeret medlem ikke sanktioneret?

Kontrollér, at funktionen er aktiveret, at serveren er Premium, at sanktionen ikke er »**Gør ingenting**«, og at medlemmet hverken er en bot eller en del af teamet. RaidProtects rolle skal også være over medlemmets.

### Et medlem er i karantæne, hvordan løslader jeg det?

Ikke med `/unjail`: karantænen ophæves, når Discord fjerner markeringen. Hvis du tror, det er en fejl, så deaktivér funktionen, eller sæt markeringens sanktion til »**Gør ingenting**«.

### Hvad sker der, hvis min server mister Premium?

Der anvendes ikke længere nogen sanktioner, og igangværende karantæner ophæves ved næste besked eller næste opdatering af medlemmet.
