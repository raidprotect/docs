---
title: Säkerhetsgranskning
description: "RaidProtects kommando /audit analyserar säkerheten på din Discord-server, hittar luckor i konfigurationen och erbjuder dig att åtgärda dem med ett klick."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Kommandot `/audit` analyserar konfigurationen av din Discord-server och hittar säkerhetsluckor: alltför generösa behörigheter, otillräcklig verifieringsnivå, [oskyddade adminroller](/sv/learn/least-privilege) med mera. Därefter erbjuder det dig att åtgärda de flesta problemen med ett klick.

Använd kommandot: ```/audit```

:::info
Kommandot är reserverat för medlemmar med behörigheten `Administratör`. Rapporten syns bara för dig (efemärt svar).
:::

## ❓ Så fungerar granskningen {#working}

RaidProtect ger din server en **totalpoäng av 100**, tillsammans med ett betyg (från **S** till **E**) och ett omdöme: **Utmärkt** (90 och uppåt), **Bra** (70 och uppåt), **Kan förbättras** (40 och uppåt) eller **Kritisk** (under 40).

Rapporten är indelad i tre kategorier, var och en med sin egen poäng:

- **Serverkonfiguration**
- **Roller**
- **Kanaler**

Klicka på knappen ”**Detaljer**” för en kategori för att se resultatet av varje kontroll, och sedan på ”**Tillbaka**” för att gå tillbaka till rapporten. Knappen ”**Uppdatera**” kör analysen igen efter dina ändringar.

### Kontroller som utförs {#checks}

| Kategori | Kontroll |
|---|---|
| Serverkonfiguration | **Verifieringsnivå** |
| Serverkonfiguration | **Filter för explicit innehåll** |
| Serverkonfiguration | **Tvåfaktorsautentisering (2FA) för moderering** |
| Serverkonfiguration | **Standardnotiser** |
| Serverkonfiguration | **Raidvarningar** |
| Serverkonfiguration | **DM Lock (offentlig server)** * |
| Serverkonfiguration | **Antal bottar** * |
| Roller | **Behörigheter för @everyone** |
| Roller | **Självtilldelade roller** |
| Roller | **Roller som ges av inbjudningar** |
| Roller | **Adminroller** |
| Roller | **Adminbottar** * |
| Kanaler | **Kanalbehörigheter för @everyone** |
| Kanaler | **Överflödiga kanalbehörigheter** |
| Kanaler | **Talbehörigheter för teamroller** * |
| Kanaler | **Gamla webhooks** * |

Kontrollerna som är markerade med `*` är **vägledande**: de visas i rapporten men påverkar inte poängen. **DM Lock (offentlig server)** visas bara på community-servrar eller offentliga servrar.

Några förtydliganden om kontrollerna:

- **Självtilldelade roller:** det gäller roller som en medlem får utan moderator, med deras källa: Discords introduktion, RaidProtects [automatiska roll](./onboarding.md#autorole), boost, prenumeration, integration eller länkad roll.
- **Talbehörigheter för teamroller:** en roll som har en modereringsbehörighet och som i vissa kanaler har talbehörigheter (skriva, tala …) som redan täcks på annat håll. Vi behåller dem, eftersom de låter teamet få ordet under ett [`/lock`](./channel-lock.md) eller på nivå 1 av [DISCON](./discon.md). Kontrollera bara att varje roll i listan verkligen är en teamroll: annars undgår den låsningarna.

Om RaidProtect saknar behörigheter för att fungera som det ska visas en särskild varning utöver poängen. En kontroll som kräver en behörighet som saknas (till exempel Hantera webhooks) markeras som ej utvärderad.

:::info
Om RaidProtect inte ser vissa kanaler på din server visar rapporten en ruta ”**Ofullständig analys**”: de kanalerna analyseras inte och poängen gäller bara resten.
:::

## 🔧 Åtgärda luckor med ett klick {#fix}

De kontroller som kan åtgärdas automatiskt visar en knapp ”**Åtgärda**”:

| Kontroll | Åtgärd som tillämpas |
|---|---|
| Verifieringsnivå | Sätter serverns verifieringsnivå till **Medel** (”Medel” eller högre godkänns, ”Låg” ger en varning, ”Ingen” ett underkännande) |
| Filter för explicit innehåll | Aktiverar filtret för **alla medlemmar** |
| Standardnotiser | Sätter standardnotiserna till **Endast @omnämnanden** |
| Behörigheter för @everyone | Tar bort de känsliga behörigheterna från rollen @everyone |
| Överflödiga kanalbehörigheter | Öppnar listan över kanaler som ska rensas, sedan ”**Åtgärda allt**” |

För **adminroller** finns det ingen automatisk åtgärd: granskningen erbjuder dig att skydda dem med knapparna ”**Lägg till**” eller ”**Lägg till alla**”, som lägger till dem i [Authentication Manager](./authentication-manager.mdx).

:::warning
För att kunna tillämpa åtgärderna måste RaidProtect ha behörigheterna `Hantera server` och `Hantera roller`.
:::

### Överflödiga kanalbehörigheter {#redundant}

En kanalbehörighet är **överflödig** när den inte ändrar något: den är redan beviljad på servernivå, redan beviljad av kanalens @everyone-behörighet, eller är ett nekande utan effekt. Då måste den ändras på flera ställen för att verkligen gälla, vilket skapar blinda fläckar.

Listan beskriver, kanal för kanal, varje behörighet och varför den är överflödig:

- Knappen ”**Ignorera**” för en kanal tar bort den från listan, från poängen och från ”**Åtgärda allt**”. Du kan återställa den från ”**Ignorerade objekt**”.
- Att åtgärda en kategori åtgärdar också de kanaler som är synkade med den.
- Behörigheterna för en **Administratör**-roll listas separat, under ”**Utan effekt på en Administratör-roll**”: Discord ignorerar dem, och vi tar aldrig bort dem, eftersom de börjar gälla om rollen förlorar Administratör.

Analysen tar hänsyn till pågående låsningar, med [`/lock`](./channel-lock.md) eller [DISCON](./discon.md).

## ✅ Bortse från en avsiktlig varning {#ignore}

Vissa varningar motsvarar medvetna val: en betrodd adminroll, en behörighet som med flit lämnats åt `@everyone` och så vidare. Knappen ”**Markera som OK**”, som finns i detaljerna för en kategori, låter dig välja ett objekt och sedan ”**Ignorera**” det.

En ignorerad varning försvinner från rapporten och påverkar inte längre din poäng. Du kan när som helst titta på listan över ignorerade objekt (knappen ”**Ignorerade objekt**”) och återställa vilket som helst av dem med ”**Återställ**” eller ”**Återställ alla**”.

## Vanliga frågor {#faq}

### Varför räcker verifieringsnivån ”Medel”?

Nivån ”Medel” håller redan ute konton som skapades för mindre än 5 minuter sedan, vilket stoppar de flesta engångskonton. Det är därför den nivån som knappen ”**Åtgärda**” tillämpar.

### Varför tar granskningen inte bort kanalbehörigheterna från mina adminroller?

Discord ignorerar kanalbehörigheterna för en roll som har Administratör. Vi listar dem separat utan att ta bort dem: de börjar gälla igen om rollen förlorar Administratör.

### Kan jag utesluta en kanal från analysen av överflödiga behörigheter?

Ja: klicka på ”**Ignorera**” bredvid kanalen i listan över överflödiga behörigheter. Den räknas inte längre i poängen och du kan återställa den från de ignorerade objekten.
