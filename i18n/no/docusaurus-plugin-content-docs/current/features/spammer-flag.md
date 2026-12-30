---
title: "Spammerkontoer på Discord: stopp dem ved inngangen"
heading: "Blokker kontoer flagget av Discord"
sidebar_label: Kontoer flagget av Discord
description: "Sett kontoer som Discord flagger som spammere i karantene, kast dem ut eller bann dem så snart de blir med på Discord-serveren din."
keywords: ["mistenkelig konto", "spammer", "spammermerke", "flagget konto", "spamkonto"]
---

Discord flagger noen kontoer som spammere, men lar dem likevel bli med på servere. Med funksjonen **Kontoer flagget av Discord** gir RaidProtect disse kontoene en sanksjon: når de kommer, og så snart et medlem som allerede er der, blir flagget.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Hva den brukes til:** holde spammerkontoer som Discord allerede kjenner, unna før de plager medlemmene dine.
- <BotIcon name="Sanctions" />**Som standard:** når funksjonen er slått på, settes en flagget konto i karantene.
- <BotIcon name="Settings" />**Hvor du stiller den inn:** <SettingsPath to={['Ankomster', 'Kontoer flagget av Discord']} />

</InBrief>

## <BotIcon name="Warning" />Hvordan oppdager RaidProtect flaggede kontoer? {#working}

Det er Discord selv som setter et flagg på disse kontoene. RaidProtect leser flaggene som Discord gjør synlige, uten ekstra forespørsler. Det finnes to, og du velger en sanksjon for hvert:

| Flagg | Hva det er | Varighet |
|---|---|---|
| «**Konto flagget som spammer**» | Discord skjuler kontoens meldinger bak en advarsel. | Flagget blir stående til Discord fjerner det. |
| «**Uvanlig DM-aktivitet**» | Kontoen sender private meldinger i massevis. | Discord fjerner det selv, ofte etter noen timer. |

<ExperimentCard title="Uvanlig DM-aktivitet">

Dette flagget er et eksperiment, bare tilgjengelig i betaversjonen av RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Sett opp sanksjonene {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Kontoer flagget av Discord**».
4. Slå på funksjonen, og velg deretter sanksjonen for hvert flagg.

Uten Premium kan skjermen fortsatt åpnes, men ingen sanksjon brukes.

### Sanksjonene {#actions}

| Sanksjon | Effekt |
|---|---|
| «**Ikke gjør noe**» | Flagget ignoreres. |
| «**Karantene**», standard | Medlemmet får [jail-rollen](./sanctions.mdx#jail). Karantenen oppheves når Discord fjerner flagget. |
| «**Utkastelse**» | Medlemmet kastes ut, og på nytt ved retur hvis det fortsatt er flagget. |
| «**Utestengelse**» | Permanent for flagget som spammer; for DM-aktivitet frem til flagget fjernes. |

- **Karantenen krever en jail-rolle** som er satt opp under fanen «**Moderering**» > «**Sanksjoner**». Uten den nekter RaidProtect å slå den på, og sier fra.
- **`/unjail` opphever ikke karantenen**: den tar slutt når Discord fjerner flagget, eller når du slår av funksjonen.
- **To flagg samtidig**: den strengeste av de to sanksjonene brukes.

Sanksjonene vises i [`/sanctions`](./sanctions.mdx#search) med moderatoren «**Discord-flagg**».

### Hvem som aldri blir rammet {#exempt}

- **botene**;
- **teamet**: medlemmene som har tillatelsen «**Administrer server**» eller «**Administrer meldinger**» (administratorer er også dekket).

### Nødvendige tillatelser {#permissions}

Rollen til RaidProtect må stå **over** den høyeste rollen til medlemmet, og RaidProtect må ha tillatelsen som svarer til sanksjonen. Ellers brukes ikke sanksjonen.

| Sanksjon | Tillatelse for RaidProtect |
|---|---|
| Karantene | «**Administrer roller**» |
| Utkastelse | «**Kast ut medlemmer**» |
| Utestengelse | «**Utesteng medlemmer**» |

## Ofte stilte spørsmål {#faq}

### Hvordan blokkerer jeg spammerkontoer på Discord?

Med en [Premium](/premium)-server slår du på «**Kontoer flagget av Discord**» i fanen «**Ankomster**» i `/settings`, og velger deretter karantene, utkastelse eller utestengelse. Sanksjonen brukes så snart kontoen kommer. For medlemmer som spammer uten å være flagget av Discord, bruker du [anti-spam](./anti-spam.mdx).

### Hvorfor flagger Discord en konto som spammer?

Det er Discord som bestemmer det, ikke RaidProtect. En konto som er flagget som spammer, får meldingene sine skjult bak en advarsel. Flagget «**Uvanlig DM-aktivitet**» gjelder kontoer som sender private meldinger i massevis.

### Kan RaidProtect fjerne et spamflagg?

Nei, bare Discord kan fjerne det. RaidProtect opphever karantenen når flagget forsvinner.

### Hvorfor blir ikke et flagget medlem sanksjonert?

Kontroller at funksjonen er slått på, at serveren er Premium, at sanksjonen ikke er «**Ikke gjør noe**», og at medlemmet verken er en bot eller en del av teamet. RaidProtects rolle må også stå over medlemmets.

### Et medlem er i karantene, hvordan slipper jeg det ut?

Ikke med `/unjail`: karantenen oppheves når Discord fjerner flagget. Hvis du tror det er en feil, slår du av funksjonen eller setter sanksjonen for flagget til «**Ikke gjør noe**».

### Hva skjer hvis serveren min mister Premium?

Ingen sanksjon brukes lenger, og karantener som pågår, oppheves ved neste melding eller neste oppdatering av medlemmet.
