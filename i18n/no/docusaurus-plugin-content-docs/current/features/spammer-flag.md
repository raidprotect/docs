---
title: Kontoer flagget av Discord
description: "RaidProtect sanksjonerer kontoene som Discord flagger som spammere eller med uvanlig DM-aktivitet: karantene, utkastelse eller utestengelse, så snart kontoen ankommer."
---

Discord flagger enkelte kontoer som spammere, men lar dem likevel bli med på servere. Funksjonen **Kontoer flagget av Discord** i RaidProtect, forbeholdt [Premium](/no/premium)-servere, bruker en sanksjon på disse kontoene: når de ankommer, og så snart et medlem som allerede er på serveren, blir flagget.

<PremiumCard only />

## ❓ Slik fungerer det {#working}

RaidProtect leser flaggene som Discord gjør synlige, uten ekstra forespørsel. Det finnes to flagg, hver med sin sanksjon:

| Flagg | Hva det er | Varighet |
|---|---|---|
| «**Konto flagget som spammer**» | Discord skjuler kontoens meldinger bak en advarsel. | Flagget blir stående til Discord fjerner det. |
| «**Uvanlig DM-aktivitet**» | Kontoen sender private meldinger i massevis. | Discord fjerner det selv, ofte etter noen timer. |

:::info Bare beta
Flagget «**Uvanlig DM-aktivitet**» er bare tilgjengelig i betaversjonen av RaidProtect.
:::

## 🛠️ Konfigurasjon {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Kontoer flagget av Discord**».
4. Slå på funksjonen, og velg deretter sanksjonen for hvert flagg.

Å handle mot flaggede kontoer er forbeholdt Premium-servere: uten Premium kan skjermen fortsatt vises, men ingen sanksjon brukes.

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

RaidProtects rolle må stå **over** medlemmets høyeste rolle, og RaidProtect må ha den tilsvarende tillatelsen («**Administrer roller**», «**Kast ut medlemmer**» eller «**Utesteng medlemmer**»). Ellers brukes ikke sanksjonen.

## Ofte stilte spørsmål {#faq}

### Hvorfor blir ikke et flagget medlem sanksjonert?

Kontroller at funksjonen er slått på, at serveren er Premium, at sanksjonen ikke er «**Ikke gjør noe**», og at medlemmet verken er en bot eller en del av teamet. RaidProtects rolle må også stå over medlemmets.

### Et medlem er i karantene, hvordan slipper jeg det ut?

Ikke med `/unjail`: karantenen oppheves når Discord fjerner flagget. Hvis du tror det er en feil, slår du av funksjonen eller setter sanksjonen for flagget til «**Ikke gjør noe**».

### Hva skjer hvis serveren min mister Premium?

Ingen sanksjon brukes lenger, og karantener som pågår, oppheves ved neste melding eller neste oppdatering av medlemmet.
