---
title: "Spammerkonti på Discord: bloker dem ved ankomsten"
heading: "Bloker konti markeret af Discord"
sidebar_label: Konti markeret af Discord
description: "Sæt i karantæne, smid ud eller bandlys de konti, som Discord markerer som spammere, så snart de tilmelder sig din Discord-server."
keywords: ["mistænkelig konto", "spammer", "spammermærke", "markeret konto", "spamkonto"]
---

Discord markerer visse konti som spammere, men lader dem tilmelde sig servere. Med funktionen **Konti markeret af Discord** giver RaidProtect disse konti en sanktion: når de kommer, og så snart et medlem, der allerede er på serveren, bliver markeret.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Hvad den bruges til:** at holde spammerkonti, som Discord allerede kender, væk, før de generer dine medlemmer.
- <BotIcon name="Sanctions" />**Som standard:** når funktionen er aktiveret, sættes en markeret konto i karantæne.
- <BotIcon name="Settings" />**Hvor du indstiller den:** <SettingsPath to={['Ankomster', 'Konti markeret af Discord']} />

</InBrief>

## <BotIcon name="Warning" />Hvordan opdager RaidProtect de markerede konti? {#working}

Discord sætter selv en markering på disse konti. RaidProtect læser de markeringer, som Discord gør synlige, uden ekstra forespørgsler. Der findes to, og du vælger en sanktion til hver:

| Markering | Hvad det er | Varighed |
|---|---|---|
| »**Konto markeret som spammer**« | Discord skjuler kontoens beskeder bag en advarsel. | Markeringen består, indtil Discord fjerner den. |
| »**Usædvanlig DM-aktivitet**« | Kontoen sender private beskeder i massevis. | Discord fjerner den selv, ofte efter få timer. |

<ExperimentCard title="Usædvanlig DM-aktivitet">

Denne markering er et eksperiment, som kun er tilgængeligt i betaversionen af RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Indstil sanktionerne {#config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ud for »**Konti markeret af Discord**«.
4. Aktivér funktionen, og vælg derefter sanktionen for hver markering.

Uden Premium kan skærmen stadig ses, men ingen sanktion anvendes.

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

### Nødvendige tilladelser {#permissions}

RaidProtects rolle skal stå **over** medlemmets højeste rolle, og RaidProtect skal have den tilladelse, der svarer til sanktionen. Ellers anvendes sanktionen ikke.

| Sanktion | RaidProtects tilladelse |
|---|---|
| Karantæne | »**Administrer roller**« |
| Udsmidning | »**Smid medlemmer ud**« |
| Bandlysning | »**Bandlys medlemmer**« |

## Ofte stillede spørgsmål {#faq}

### Hvordan blokerer man spammerkonti på Discord?

Med en [Premium](/premium)-server skal du aktivere »**Konti markeret af Discord**« under fanen »**Ankomster**« i `/settings` og derefter vælge karantæne, udsmidning eller bandlysning. Sanktionen anvendes, så snart kontoen kommer. For medlemmer, der spammer uden at være markeret af Discord, skal du bruge [anti-spam](./anti-spam.mdx).

### Hvorfor markerer Discord en konto som spammer?

Det er Discord, der afgør det, ikke RaidProtect. En konto markeret som spammer får sine beskeder skjult bag en advarsel. Markeringen »**Usædvanlig DM-aktivitet**« rammer konti, der sender private beskeder i massevis.

### Kan RaidProtect fjerne en spammarkering?

Nej, kun Discord kan fjerne den. RaidProtect ophæver karantænen, når markeringen forsvinder.

### Hvorfor bliver et markeret medlem ikke sanktioneret?

Kontrollér, at funktionen er aktiveret, at serveren er Premium, at sanktionen ikke er »**Gør ingenting**«, og at medlemmet hverken er en bot eller en del af teamet. RaidProtects rolle skal også være over medlemmets.

### Et medlem er i karantæne, hvordan løslader jeg det?

Ikke med `/unjail`: karantænen ophæves, når Discord fjerner markeringen. Hvis du tror, det er en fejl, så deaktivér funktionen, eller sæt markeringens sanktion til »**Gør ingenting**«.

### Hvad sker der, hvis min server mister Premium?

Der anvendes ikke længere nogen sanktioner, og igangværende karantæner ophæves ved næste besked eller næste opdatering af medlemmet.
