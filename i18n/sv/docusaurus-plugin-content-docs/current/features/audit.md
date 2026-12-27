---
title: "Säkerhetsgranskning av Discord-server med /audit"
heading: "Säkerhetsgranskning: hitta svagheterna på din server"
sidebar_label: Säkerhetsgranskning
description: "Kontrollera din Discord-servers säkerhet med /audit: ett betyg på 100, en lista över brister och en knapp som åtgärdar de flesta."
keywords: ["är servern säker", "säkerhetskontroll", "farliga behörigheter", "säkerhetshål", "skanna servern", "diagnos"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

En behörighet för mycket på `@everyone` eller en [oskyddad adminroll](/learn/least-privilege) räcker för att äventyra en Discord-server, och bristerna går lätt obemärkta förbi. RaidProtects **säkerhetsgranskning** analyserar serverns konfiguration, listar bristerna och låter dig åtgärda de flesta med ett klick.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Vad den gör:** hittar farliga inställningar på din server och åtgärdar dem.
- <BotIcon name="TrendingUp" />**Resultat:** ett betyg på 100 och ett omdöme, från S till E.
- <BotIcon name="SupportsCommand" />**Kommando:** `/audit`

</InBrief>

## <BotIcon name="Search" />Starta säkerhetsgranskningen {#working}

<Command name="/audit" />

Bara du ser rapporten (flyktigt svar). RaidProtect ger din server ett **totalbetyg på 100**, med en bokstav (från **S** till **E**) och ett omdöme:

| Poäng | Omdöme |
|---|---|
| 90 och mer | **Utmärkt** |
| 70 och mer | **Bra** |
| 40 och mer | **Kan förbättras** |
| Under 40 | **Kritisk** |

Rapporten är uppdelad i tre kategorier, var och en med egen poäng: **Serverkonfiguration**, **Roller** och **Kanaler**.

- ”**Detaljer**” visar resultatet av varje kontroll i en kategori.
- ”**Tillbaka**” går tillbaka till rapporten.
- ”**Uppdatera**” kör analysen igen efter dina ändringar.

### Kontroller som utförs {#checks}

**Vägledande** kontroller visas i rapporten men påverkar inte poängen.

| Kategori | Räknas i poängen | Vägledande |
|---|---|---|
| **Serverkonfiguration** | Verifieringsnivå, filter för explicit innehåll, tvåstegsverifiering (2FA) för moderering, standardnotiser, raidvarningar | Stängda DM (offentlig server), antal botar |
| **Roller** | Behörigheter för `@everyone`, roller man tar själv, roller som ges via inbjudningar, adminroller | Adminbotar |
| **Kanaler** | Kanalbehörigheter för `@everyone`, överflödiga kanalbehörigheter | Skrivrättigheter för teamroller, gamla [webhooks](/learn/discord-webhook) |

Några förtydliganden om kontrollerna:

- **Stängda DM (offentlig server)**: visas bara på community- eller offentliga servrar.
- **Roller man tar själv**: roller som en medlem får utan moderator. Rapporten anger källan: Discords välkomstflöde, RaidProtects [automatiska roll](./onboarding.md#autorole), boost, prenumeration, integration eller länkad roll.
- **Skrivrättigheter för teamroller**: en roll som har en modereringsbehörighet och som i vissa kanaler har skrivrättigheter (skriva, tala …) som redan täcks på annat håll. Vi behåller dem, eftersom de låter teamet fortsätta skriva under en [`/lock`](./channel-lock.md) eller på nivå 1 av [DISCON](./discon.md). Kontrollera att varje listad roll verkligen är en teamroll: annars undgår den låsningarna.

### När granskningen inte ser allt {#incomplete}

- **Saknad behörighet:** om RaidProtect saknar behörigheter för att fungera som det ska visas en varning bredvid poängen. En kontroll som kräver en behörighet som saknas (till exempel Hantera webhooks) markeras som ej bedömd.
- **Osynlig kanal:** om RaidProtect inte ser vissa kanaler visar rapporten en ruta ”**Ofullständig analys**”. De kanalerna analyseras inte och poängen gäller bara resten.

## <BotIcon name="Custom" />Åtgärda brister med ett klick {#fix}

De kontroller som kan åtgärdas automatiskt visar en knapp ”**Åtgärda**”:

| Kontroll | Åtgärd som tillämpas |
|---|---|
| Verifieringsnivå | Sätter serverns verifieringsnivå till **Medel** (”Medel” eller högre godkänns, ”Låg” ger en varning, ”Ingen” ett underkännande) |
| Filter för explicit innehåll | Aktiverar filtret för **alla medlemmar** |
| Standardnotiser | Sätter standardnotiserna till **Endast @omnämnanden** |
| Behörigheter för `@everyone` | Tar bort de känsliga behörigheterna från rollen `@everyone` |
| Överflödiga kanalbehörigheter | Öppnar listan över kanaler som ska rensas, sedan ”**Åtgärda allt**” |

För **adminroller** finns det ingen automatisk åtgärd: granskningen erbjuder dig att skydda dem med knapparna ”**Lägg till**” eller ”**Lägg till alla**”, som lägger till dem i [Authentication Manager](./authentication-manager.mdx).

:::warning
För att kunna tillämpa åtgärderna måste RaidProtect ha behörigheterna `Hantera server` och `Hantera roller`.
:::

### Överflödiga kanalbehörigheter {#redundant}

En kanalbehörighet är **överflödig** när den inte ändrar något: den är redan beviljad på servernivå, redan beviljad av kanalens `@everyone`-behörighet, eller är ett nekande utan effekt. Den dag du vill ändra den måste du ändra den på flera ställen för att det ska gälla på riktigt, och det är lätt att missa ett.

Listan beskriver, kanal för kanal, varje behörighet och varför den är överflödig:

- Knappen ”**Ignorera**” för en kanal tar bort den från listan, från poängen och från ”**Åtgärda allt**”. Du kan återställa den från ”**Ignorerade objekt**”.
- Att åtgärda en kategori åtgärdar också de kanaler som är synkade med den.
- Behörigheterna för en **Administratör**-roll listas separat, under ”**Utan effekt på en Administratör-roll**”: Discord ignorerar dem, och vi tar aldrig bort dem, eftersom de börjar gälla om rollen förlorar Administratör.

Analysen tar hänsyn till pågående låsningar, med [`/lock`](./channel-lock.md) eller [DISCON](./discon.md).

## <BotIcon name="Success" />Bortse från en medveten varning {#ignore}

Vissa varningar motsvarar medvetna val: en betrodd adminroll, en behörighet som du lämnat åt `@everyone` med full insikt, och så vidare.

1. Öppna ”**Detaljer**” för kategorin.
2. Klicka på ”**Markera som OK**”.
3. Välj objektet och sedan ”**Ignorera**”.

En ignorerad varning försvinner från rapporten och påverkar inte längre din poäng. Knappen ”**Ignorerade objekt**” visar listan när som helst: ”**Återställ**” lägger tillbaka ett i analysen, ”**Återställ alla**” lägger tillbaka alla.

## Vanliga frågor {#faq}

### Hur vet jag om min Discord-server är säker?

Kör kommandot `/audit` från RaidProtect. Det kontrollerar serverns konfiguration, roller och kanaler och ger sedan ett betyg på 100: från 90 är det utmärkt, under 40 är det kritiskt. Du behöver behörigheten `Administratör`.

### Hur gör jag min Discord-server säkrare?

Börja med [de viktigaste inställningarna](/learn/secure-discord-server), som granskningen delvis kontrollerar: verifieringsnivån ”**Medel**” eller högre, filtret för explicit innehåll aktivt för alla medlemmar, tvåstegsverifiering krävd för moderering och inga känsliga behörigheter på `@everyone`. Skydda sedan dina adminroller med [Authentication Manager](./authentication-manager.mdx).

### Vilka behörigheter ska man ta bort från `@everyone` på Discord?

Alla som används för att hantera eller moderera, eftersom varje medlem på servern får del av dem: Administratör, Hantera server, Hantera roller, Hantera kanaler, Hantera webhooks, Hantera meddelanden, Hantera trådar, Hantera smeknamn, Hantera uttryck, Hantera evenemang, Banna medlemmar, Kicka medlemmar, Tidsgränsa medlemmar, Visa granskningsloggen och Nämn `@everyone`. Det är principen om [minsta behörighet](/learn/least-privilege). Granskningen hittar dem i kontrollen ”**Behörigheter för `@everyone`**”, och knappen ”**Åtgärda**” tar bort dem. Den kontrollerar också behörigheter som getts till `@everyone` kanal för kanal.

### Varför visar granskningen ”Ofullständig analys”?

RaidProtect ser inte vissa av serverns kanaler. De analyseras inte och poängen gäller bara resten. Ge RaidProtect åtkomst till de kanalerna och klicka sedan på ”**Uppdatera**”.

### Varför räcker verifieringsnivån ”Medel”?

Nivån ”Medel” håller redan ute konton som skapades för mindre än 5 minuter sedan, vilket stoppar de flesta engångskonton. Det är därför den nivån som knappen ”**Åtgärda**” tillämpar.

### Varför tar granskningen inte bort kanalbehörigheterna från mina adminroller?

Discord ignorerar kanalbehörigheterna för en roll som har Administratör. Vi listar dem separat utan att ta bort dem: de börjar gälla igen om rollen förlorar Administratör.

### Kan jag utesluta en kanal från analysen av överflödiga behörigheter?

Ja: klicka på ”**Ignorera**” bredvid kanalen i listan över överflödiga behörigheter. Den räknas inte längre i poängen och du kan återställa den från de ignorerade objekten.
