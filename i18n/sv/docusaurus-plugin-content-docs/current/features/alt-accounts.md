---
title: Dubbelkonton
description: "RaidProtects dubbelkonton kopplar ihop en och samma persons konton på din Discord-server: om du bannar ett konto bannas de andra också, så att ingen kan kringgå det."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Med **dubbelkonton** kan ditt team deklarera att flera Discord-konton tillhör en och samma person. [Sanktionerna](./sanctions.mdx) som drabbar ett av kontona gäller då även de andra: en bannad medlem kommer inte tillbaka med ett andra konto för att kringgå sin sanktion.

<ExperimentCard title="Identity Update">

Dubbelkonton ingår i **Identity Update**, som är under testning och redan tillgänglig i beta.

</ExperimentCard>

## ❓ Hur fungerar det? {#working}

- **En grupp per person**: en grupp samlar de konton som ditt team anser tillhöra en och samma person. Grupperna är specifika för din server: inget delas med andra servrar.
- **Delade sanktioner** ([Premium](/sv/premium)): ban, kick, mute, jail och timeout gäller även gruppens övriga konton, enligt det [läge](#modes) du väljer för varje sanktion. Sanktionen står kvar i det valda kontots namn, de andra får dess status. Den gäller aldrig konton som modererar servern (administration, serverhantering, ban, kick eller timeout av medlemmar), ägaren eller botar. Utan Premium går konton att koppla och granska, men ingen sanktion sprids: sanktionens logg nämner då medlemmens andra konton.
- **Gemensam hävning**: att häva sanktionen för ett av kontona, vilket som helst, hävar den för alla, med eller utan Premium.
- **Gemensam sökning**: när du [söker efter sanktioner](./sanctions.mdx#search) för ett konto visas även sanktionerna för gruppens andra konton.
- **Discords AutoMod**: timeouts och mutes som Discords AutoMod ger gäller också de kopplade kontona.
- **Upptäckta av captchan**: [captchans Activity](./captcha.md#activity-alts) kan själv koppla ihop två konton som med säkerhet är samma person, eller [varna ditt team](#alerts) om en trolig koppling. Den utgår från enheten, [aldrig från IP-adressen](#ip).
- **Loggar**: kopplingar, borttagningar och byten av huvudkonto registreras i [modereringsloggarna](./moderation.mdx#logs). En sanktions logg nämner de kopplade kontona med deras användarnamn och, i embed-format, har den en knapp ”**Kopplade konton**” som öppnar panelen `/alt` för den sanktionerade medlemmen.

**Gränser:** ingen gräns för antalet konton per grupp eller antalet grupper. En sanktion gäller **10 kopplade konton** på en gång: de följande sanktioneras vid sitt nästa meddelande eller när de ansluter, och knappen under sanktionen sanktionerar dem direkt.

## 🔗 Koppla konton med /alt {#alt}

Använd kommandot: ```/alt [user] [other]```

- Utan alternativ: visar serverns lista över grupper av kopplade konton. Knappen ”**Koppla konton**” kopplar där ihop två medlemmar på servern, eller två konton som inte finns på servern via deras ID.
- Med `[user]`: visar det kontots grupp, eller bara kontot om det inte är kopplat till något annat. Varje konto visas med sin status (bannad från servern, på servern, inte på servern, i karantän), med huvudkontot först.
- Med `[user]` och `[other]`: kopplar direkt ihop de två kontona, som deklareras vara samma person.

Om ett av gruppens konton redan är bannat ([Premium](/sv/premium)) delar de kopplade kontona samma ban: RaidProtect föreslår att du ”**Banna även**” de andra kontona, ”**Häv bannet**” för det bannade kontot för alla, eller bestämmer ”**Senare**”.

Ersätt `[user]` och `[other]` med omnämnandet eller [ID:t](../guides/id.mdx) för de konton du vill ha. Botar kan inte kopplas.

Från en grupps panel:

- ”**Koppla en medlem**” lägger till ett konto i gruppen: en medlem på servern, eller Discord-ID:t för ett konto som inte finns på servern.
- Varje konto har sin egen meny ”...”: ”**Huvudkonto**” gör det till kontot som stannar när [Ett enda konto per person](#single-account) är aktivt, ”**Öppna dess /alt**” visar dess panel och ”**Ta bort från gruppen**” bryter kopplingen. Ett borttaget konto behandlas inte längre som samma person, men om det bannades tillsammans med gruppen förblir det bannat.

Du hittar också en medlems kopplade konton i [modereringsvyn `/modview`](./moderation.mdx#modview), med knappen ”**Hantera**”.

:::info
Kommandot `/alt` och dess knappar kräver behörigheten **Banna medlemmar**.
:::

## 🛠️ Konfigurera dubbelkonton {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Dubbelkonton**”.

<Settings start="alts" />

Skärmen öppnas med den gratis inställningen [Ett enda konto per person](#single-account), därefter kommer sanktionerna för kopplade konton, markerade Premium där de är det.

### Sanktioner för länkade konton <span className="badge-premium">Premium</span> {#modes}

För varje sanktion väljer du hur den ska gälla gruppen:

1. Klicka på ”**Ändra**” bredvid ”**Sanktioner för länkade konton**” på skärmen Dubbelkonton.
2. Välj ett läge för varje sanktion i fönstret.

Väljaren ”**Ställ in allt på…**” på skärmen tillämpar samma läge på alla sanktioner på en gång.

<SettingsModal name="altsModes" />

| Läge | Effekt | Berörda sanktioner |
|---|---|---|
| ”**Direkt**” *(standard)* | Ban: alla kopplade konton bannas direkt, närvarande eller inte. Kick: de kopplade konton som finns på servern kickas också. Mute, jail och timeout: konton som finns på servern sanktioneras direkt, de andra när de ansluter. | Alla |
| ”**Närvarande direkt, de andra när de kommer**” | Konton som finns på servern bannas direkt, frånvarande konton bannas om de går med på servern under bannet. | Ban |
| ”**Fälla**” | Bara det valda kontot sanktioneras. Ett annat konto i gruppen som ansluter eller skriver medan sanktionen pågår anses kringgå den och får [sanktionen för kringgående](#evasion). | Alla utom kick |
| ”**Av**” | Sanktionen gäller bara det valda kontot. | Alla |

### Gruppsanktion {#group-sanction}

När en sanktion gäller flera konton visas den i historiken ([`/sanctions`](./sanctions.mdx#search), `/modview`) som **en enda gruppsanktion** (till exempel ”**Gruppban**”), som listar de berörda kontona (”**Konton**”) med var och ens status. Varje konto behåller sin egen rad, markerad ”Ingår i gruppsanktionen”. Att annullera, radera eller ändra (orsak, varaktighet) gruppsanktionen påverkar alla konton på en gång. Ett konto ser bara sin egen rad i `/my-sanctions`.

### Sanktion för kringgående {#evasion}

Sanktionen för kringgående tillämpas på ett kopplat konto som fångas i läget ”**Fälla**”: det ansluter till servern eller skriver där medan gruppens sanktion pågår.

1. Klicka på ”**Ändra**” bredvid ”**Sanktion för kringgående**” på skärmen Dubbelkonton.
2. Välj ”**Sanktion**” och, vid behov, dess ”**Varaktighet**” i fönstret.

<SettingsModal name="altsEvasion" />

- ”**Resten av sanktionen**” *(standard)*: kontot delar gruppens sanktion till dess slut, utan någon sanktion i sitt eget namn.
- **En sanktion** (Ban, Kick, Mute, Jail eller Timeout): den läggs i kontots namn, med egen varaktighet, och gäller sedan hela gruppen. En mute eller en jail återkommer om kontot lämnar servern och går med igen. Lämna varaktigheten tom för en permanent sanktion (t.ex. `1h`, `3d`, `2w`).

:::info
En timeout kräver alltid en varaktighet, på högst 28 dagar. Mute och jail kräver att deras [roll](./sanctions.mdx#config) är konfigurerad.
:::

### Ett enda konto per person {#single-account}

Med den här inställningen, som är gratis precis som upptäckten via captchan, rör sig bara varje grupps **huvudkonto** på servern. De andra kontona sätts i **karantän** med [jail-rollen](./sanctions.mdx#jail) (sanktionen ”**Karantän**” i historiken). De kommer ut av sig själva om de blir huvudkonto eller tas bort från gruppen.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Dubbelkonton**”.
4. Klicka på ”**Aktivera**” bredvid ”**Ett enda konto per person**”.

:::info
Den här inställningen kräver en [Jail-roll](./sanctions.mdx#jail). Om det inte finns någon föreslår ett fönster ”**Aktivera och konfigurera jail**”: inställningen aktiveras, och de sekundära kontona sätts i karantän så snart rollen finns.
:::

Om du vill byta en grupps huvudkonto använder du `/alt` med ett av kontona och sedan väljaren ”**Ändra ett konto i gruppen**”.

RaidProtect kommer ihåg om en koppling kommer från ditt team eller från boten ([captchan](./captcha.md#activity-alts)). Om du manuellt bekräftar en koppling som boten har gjort blir den ett av ditt teams kopplingar, och en koppling som ditt team har gjort blir aldrig en av botens igen.

### Varningar om dubbelkonton {#alerts}

Vid captchan varnar en nykomling som sannolikt hör ihop med en medlem på din server ditt team, som sedan kopplar eller inte. En koppling som görs automatiskt varnar inte. En medlem som du sanktionerar och vars troliga dubbelkonton RaidProtect känner till meddelas du också om, i sanktionens bekräftelse eller genom en varning ”**Trolig dubbelkonto: … (bestraffad medlem)**”.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Dubbelkonton**”.
4. På raden ”**Varningar om dubbelkonton**” klickar du på ”**Trösklar**” eller ”**Kanal och roll**”. Radens sammanfattning beskriver varje tröskel och nämner kanalen och rollen.

**Trösklar:**

| Inställning | Värden | Standard |
|---|---|---|
| ”**Varningströskel**” | ”**Aldrig**” (misstankarna stannar i captchans loggar), ”**Svag**”, ”**Sannolik**” eller ”**Stark**”: den säkerhet från vilken teamet varnas | Sannolik |
| ”**Tröskel för automatisk länk**” | ”**Sannolik**”, ”**Stark**” eller ”**Aldrig automatiskt**”: den säkerhet från vilken captchan länkar själv. Teamet och redan bildade grupper länkas aldrig automatiskt | Stark |

Varningströskeln förblir strikt lägre än tröskeln för automatisk länk.

**Kanal och roll:** välj ”**Varningskanal**” (valfritt: annars kanalen för [anmälningar](./reports.md), sedan captchans loggar, utan omnämnande) och ”**Omnämning**”: en roll, @everyone eller @here. Rutorna ”**Skapa kanalen**” och ”**Skapa rollen**” låter RaidProtect skapa en kanal #varningar-dubbelkonton, stängd för @everyone, och en roll ”Varningar dubbelkonton”. En ikryssad ruta går före den valda kanalen eller rollen. Rollen meddelas vid första misstänkta, sedan var 5:e varning eller varje timme.

I en varning har varje trolig konto sin rad och sin meny ”...”: ”**Länka**” eller ”**Behåll avlänkad**” för en misstanke, ”**Avlänka**” eller ”**Behåll länkad**” för en koppling som gjorts automatiskt. Ett val ersätter menyn med utfallet och namnet på den som avgjorde. Varningen är hanterad när alla dess rader är det.

## Vanliga frågor {#faq}

### Delas dubbelkonton mellan servrar?

Nej. Grupperna är specifika för din server och inget delas med andra servrar.

### Använder RaidProtect IP-adressen för att upptäcka dubbelkonton? {#ip}

Nej. Vi hämtar aldrig IP-adressen: boten får den inte från Discord, och [captchans Activity](./captcha.md#privacy) går via Discords proxy, som inte skickar vidare den. Dubbelkonton kopplas av ditt team med `/alt`, eller upptäcks av enhetskontrollen, som görs med medlemmens samtycke. En koppling som bara bygger på enheten tillämpas aldrig automatiskt: den föreslås för ditt team. Om du vill veta mer kan du läsa vår artikel om [captcha och verifiering på Discord](/sv/learn/captcha-discord#alts).

### Vad händer när jag hävar bannet för ett av kontona?

Att häva sanktionen för ett av kontona hävar den för alla konton i gruppen.

### Kan jag koppla ett konto som inte finns på min server?

Ja. I panelen `/alt` klickar du på ”**Koppla en medlem**” och anger kontots Discord-ID.

### Vem kan använda /alt?

Medlemmar som har behörigheten **Banna medlemmar**.
