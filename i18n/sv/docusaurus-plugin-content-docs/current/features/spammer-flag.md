---
title: Konton markerade av Discord
description: "RaidProtect sanktionerar konton som Discord markerar som spammare eller med ovanlig DM-aktivitet: karantän, kick eller ban, så fort kontot anländer."
---

Discord markerar vissa konton som spammare, men låter dem ändå gå med i servrar. RaidProtects funktion **Konton markerade av Discord**, förbehållen [Premium](/sv/premium)-servrar, tillämpar en sanktion på dessa konton: när de anländer och så fort en medlem som redan finns på servern markeras.

<PremiumCard only />

## ❓ Så fungerar det {#working}

RaidProtect läser de markeringar som Discord gör synliga, utan några extra förfrågningar. Det finns två markeringar, var och en med sin egen sanktion:

| Markering | Vad det är | Varaktighet |
|---|---|---|
| ”**Konto markerat som spammare**” | Discord döljer kontots meddelanden bakom en varning. | Markeringen finns kvar tills Discord tar bort den. |
| ”**Ovanlig DM-aktivitet**” | Kontot skickar privata meddelanden i bulk. | Discord tar bort den själv, ofta efter några timmar. |

:::info Endast beta
Markeringen ”**Ovanlig DM-aktivitet**” finns bara i betaversionen av RaidProtect.
:::

## 🛠️ Konfiguration {#config}

1. Använd [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Konton markerade av Discord**”.
4. Aktivera funktionen och välj sedan sanktionen för varje markering.

Att agera på markerade konton är förbehållet Premium-servrar: utan Premium kan skärmen visas, men ingen sanktion tillämpas.

### Sanktionerna {#actions}

| Sanktion | Effekt |
|---|---|
| ”**Gör ingenting**” | Markeringen ignoreras. |
| ”**Karantän**”, standard | Medlemmen får [jailrollen](./sanctions.mdx#jail). Karantänen hävs när Discord tar bort markeringen. |
| ”**Kick**” | Medlemmen kickas, och igen när hen kommer tillbaka om hen fortfarande är markerad. |
| ”**Ban**” | Permanent för markeringen som spammarkonto; för DM-aktivitet tills markeringen upphör. |

- **Karantänen kräver en jailroll** som konfigurerats på fliken ”**Moderering**” > ”**Sanktioner**”. Utan den vägrar RaidProtect att aktivera den och talar om det för dig.
- **`/unjail` hävar inte karantänen**: den upphör när Discord tar bort markeringen, eller när du avaktiverar funktionen.
- **Två markeringar samtidigt**: den tyngsta av de två sanktionerna tillämpas.

Sanktionerna visas i [`/sanctions`](./sanctions.mdx#search) med moderatorn ”**Discord-markering**”.

### Vilka som aldrig berörs {#exempt}

- **botarna**;
- **teamet**: medlemmar som har behörigheten ”**Hantera server**” eller ”**Hantera meddelanden**” (administratörer omfattas också).

RaidProtects roll måste ligga **över** medlemmens högsta roll, och RaidProtect måste ha motsvarande behörighet (”**Hantera roller**”, ”**Kicka medlemmar**” eller ”**Banna medlemmar**”). Annars tillämpas inte sanktionen.

## Vanliga frågor {#faq}

### Varför sanktioneras inte en markerad medlem?

Kontrollera att funktionen är aktiverad, att servern är Premium, att sanktionen inte är ”**Gör ingenting**” och att medlemmen varken är en bot eller en del av teamet. RaidProtects roll måste också ligga över medlemmens.

### En medlem är i karantän, hur släpper jag ut hen?

Inte med `/unjail`: karantänen hävs när Discord tar bort markeringen. Om du tror att det är ett misstag, avaktivera funktionen eller sätt markeringens sanktion på ”**Gör ingenting**”.

### Vad händer om min server förlorar Premium?

Ingen sanktion tillämpas längre, och pågående karantäner hävs vid nästa meddelande eller nästa uppdatering av medlemmen.
