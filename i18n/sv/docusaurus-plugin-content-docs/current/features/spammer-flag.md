---
title: "Spammarkonton på Discord: blockera dem vid ankomst"
heading: "Blockera konton markerade av Discord"
sidebar_label: Konton markerade av Discord
description: "Sätt i karantän, kicka eller banna konton som Discord markerar som spammare, så fort de går med på din Discord-server."
keywords: ["misstänkt konto", "spammare", "spammarmärke", "flaggat konto", "spamkonto"]
---

Discord markerar vissa konton som spammare, men låter dem gå med på servrar. Med funktionen **Konton markerade av Discord** tillämpar RaidProtect en sanktion på de kontona: när de kommer, och så fort en medlem som redan finns markeras.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Vad den gör:** håller spammarkonton som Discord redan känner till borta innan de stör dina medlemmar.
- <BotIcon name="Sanctions" />**Som standard:** när funktionen är aktiverad sätts ett markerat konto i karantän.
- <BotIcon name="Settings" />**Var du ställer in den:** <SettingsPath to={['Ankomster', 'Konton markerade av Discord']} />

</InBrief>

## <BotIcon name="Warning" />Hur upptäcker RaidProtect markerade konton? {#working}

Discord sätter själv en markering på de här kontona. RaidProtect läser de markeringar som Discord gör synliga, utan extra förfrågningar. Det finns två, och du väljer en sanktion för vardera:

| Markering | Vad det är | Varaktighet |
|---|---|---|
| ”**Konto markerat som spammare**” | Discord döljer kontots meddelanden bakom en varning. | Markeringen finns kvar tills Discord tar bort den. |
| ”**Ovanlig DM-aktivitet**” | Kontot skickar privata meddelanden i bulk. | Discord tar bort den själv, ofta efter några timmar. |

<ExperimentCard title="Ovanlig DM-aktivitet">

Den här markeringen är ett experiment och finns bara i betaversionen av RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Ställ in sanktionerna {#config}

1. Använd [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Konton markerade av Discord**”.
4. Aktivera funktionen och välj sedan sanktionen för varje markering.

Utan Premium går skärmen att titta på, men ingen sanktion tillämpas.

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

### Behörigheter som krävs {#permissions}

RaidProtects roll måste ligga **över** medlemmens högsta roll, och RaidProtect måste ha den behörighet som motsvarar sanktionen. Annars tillämpas inte sanktionen.

| Sanktion | RaidProtects behörighet |
|---|---|
| Karantän | ”**Hantera roller**” |
| Kick | ”**Kicka medlemmar**” |
| Ban | ”**Banna medlemmar**” |

## Vanliga frågor {#faq}

### Hur blockerar jag spammarkonton på Discord?

Med en [Premium](/premium)-server, aktivera ”**Konton markerade av Discord**” i fliken ”**Ankomster**” i `/settings` och välj sedan karantän, kick eller ban. Sanktionen tillämpas så fort kontot kommer. För medlemmar som spammar utan att vara markerade av Discord, använd [antispam](./anti-spam.mdx).

### Varför markerar Discord ett konto som spammare?

Det är Discord som bestämmer det, inte RaidProtect. På ett konto som är markerat som spammare döljs meddelandena bakom en varning. Markeringen ”**Ovanlig DM-aktivitet**” gäller konton som skickar privata meddelanden i bulk.

### Kan RaidProtect ta bort en spammarkering?

Nej, bara Discord kan ta bort den. RaidProtect hävar karantänen när markeringen försvinner.

### Varför sanktioneras inte en markerad medlem?

Kontrollera att funktionen är aktiverad, att servern är Premium, att sanktionen inte är ”**Gör ingenting**” och att medlemmen varken är en bot eller en del av teamet. RaidProtects roll måste också ligga över medlemmens.

### En medlem är i karantän, hur släpper jag ut hen?

Inte med `/unjail`: karantänen hävs när Discord tar bort markeringen. Om du tror att det är ett misstag, avaktivera funktionen eller sätt markeringens sanktion på ”**Gör ingenting**”.

### Vad händer om min server förlorar Premium?

Ingen sanktion tillämpas längre, och pågående karantäner hävs vid nästa meddelande eller nästa uppdatering av medlemmen.
