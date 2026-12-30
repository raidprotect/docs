---
title: "Dubbelkonton på Discord: upptäck och sanktionera"
heading: "Dubbelkonton: upptäck och sanktionera dem"
sidebar_label: Dubbelkonton
description: "Upptäck dubbelkonton på din Discord-server, länka dem med /alt och hindra en bannad medlem från att komma tillbaka med ett andra konto."
keywords: ["alt-konto", "andrakonto", "annat konto", "dubbelkonto", "kringgå en ban", "bannad användare tillbaka", "ban evasion"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Du bannar en medlem från din Discord-server, och dagen efter är hen tillbaka med ett andra konto. Med RaidProtects **dubbelkonton** kan ditt team ange att flera konton tillhör samma person. Det ena kontots [sanktioner](./sanctions.mdx) utökas då till de andra.

<ExperimentCard title="Identity Update">

**Identity Update** är ett experiment endast för <PremiumTag />-servrar.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Vad de gör:** länkar konton som tillhör samma person, så att hen inte kan kringgå sina sanktioner.
- <BotIcon name="Alert" />**Som standard:** vid captchan varnas ditt team för ett troligt dubbelkonto, och boten länkar själv bara konton med säkerheten ”**Stark**”.
- <BotIcon name="Settings" />**Var du ställer in det:** <SettingsPath to={['Moderering', 'Dubbelkonton']} />

</InBrief>

## <BotIcon name="User" />Hur fungerar dubbelkonton? {#working}

En **grupp** samlar de konton som ditt team ser som en och samma person. Grupperna är specifika för din server: inget delas med andra servrar. Ett konto kommer med i en grupp på två sätt:

- **Av ditt team**, med [kommandot `/alt`](#alt).
- **Av captchan**: [captchans Activity](./captcha.md#activity-alts) kan själv länka två konton som den är säker på att de är samma person, eller [varna ditt team](#alerts) för en trolig koppling. Den bygger på enheten, [aldrig på IP-adressen](#ip).

När kontona är länkade:

- **Delade sanktioner** <PremiumTag />: ban, kick, mute, jail och timeout utökas till gruppens andra konton, enligt det [läge](#modes) du väljer för varje sanktion. Sanktionen står kvar i det valda kontots namn, och de andra får dess status. Timeouts och mutes som Discords AutoMod ger utökas också.
- **Gemensam hävning**: om du häver sanktionen för ett av kontona, vilket som helst, hävs den för alla.
- **Gemensam sökning**: när du [söker efter sanktioner](./sanctions.mdx#search) för ett konto visas även sanktionerna för gruppens andra konton.
- **Loggar**: kopplingar, borttagningar och byten av huvudkonto registreras i [modereringsloggarna](./moderation.mdx#logs). En sanktions logg nämner de kopplade kontona med deras användarnamn och, i embed-format, har den en knapp ”**Kopplade konton**” som öppnar panelen `/alt` för den sanktionerade medlemmen.

En sanktion utökas **aldrig** till konton som modererar servern (administration, serverhantering, ban, kick eller timeout av medlemmar), till ägaren eller till botar.

**Gränser:** inga för antalet konton per grupp eller antalet grupper. En sanktion utökas till **10 länkade konton** åt gången: de följande sanktioneras vid sitt nästa meddelande eller när de går med, och knappen under sanktionen sanktionerar dem direkt.

## <BotIcon name="Invite" />Länka konton med /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Utan alternativ** visar kommandot listan över serverns grupper av länkade konton. Knappen ”**Koppla konton**” där länkar två medlemmar på servern, eller två konton som inte finns på den, via deras id.
- **Med `[user]`** visar det kontots grupp, eller bara kontot om det inte är länkat till något annat. Varje konto visas med sin status (bannat från servern, på servern, inte på servern, i karantän), med huvudkontot överst.
- **Med `[user]` och `[other]`** länkar det de två kontona direkt, som samma person.

Ersätt `[user]` och `[other]` med omnämnandet eller [id:t](../guides/id.mdx) för kontona du vill länka. Botar kan inte länkas. Knapparna i `/alt` kräver samma behörighet som kommandot.

Om ett av kontona i gruppen redan är bannat delar de länkade kontona samma ban <PremiumTag />. RaidProtect erbjuder dig att ”**Banna även**” de andra kontona, att ”**Häv bannet**” för det bannade kontot för alla, eller att bestämma ”**Senare**”.

### Hantera en grupp {#manage-group}

I en grupps panel lägger ”**Koppla en medlem**” till ett konto: en medlem på servern, eller Discord-id:t för ett konto som inte finns på servern. Varje konto har också sin meny ”...”:

- ”**Huvudkonto**” gör det till kontot som blir kvar när [Ett enda konto per person](#single-account) är aktivt.
- ”**Öppna dess /alt**” visar dess panel.
- ”**Ta bort från gruppen**” bryter kopplingen. Ett borttaget konto behandlas inte längre som samma person, men om det bannades med gruppen förblir det bannat.

Du hittar också en medlems kopplade konton i [modereringsvyn `/modview`](./moderation.mdx#modview), med knappen ”**Hantera**”.

## <BotIcon name="Settings" />Inställningar för dubbelkonton {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Dubbelkonton**”.

<Settings start="alts" />

Skärmen öppnas på inställningen [Ett enda konto per person](#single-account), och därefter kommer sanktionerna för länkade konton.

### Sanktioner för länkade konton <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderering', 'Dubbelkonton', 'Sanktioner för länkade konton']} />

<PremiumCard only compact>

Välj för varje sanktion hur den utökas till gruppen: klicka på ”**Ändra**” och välj sedan ett läge för var och en. Väljaren ”**Ställ in allt på…**” på skärmen använder samma läge för alla sanktioner på en gång.

</PremiumCard>

<SettingsModal name="altsModes" />

| Läge | Effekt | Berörda sanktioner |
|---|---|---|
| ”**Direkt**” *(standard)* | Ban: alla kopplade konton bannas direkt, närvarande eller inte. Kick: de kopplade konton som finns på servern kickas också. Mute, jail och timeout: konton som finns på servern sanktioneras direkt, de andra när de ansluter. | Alla |
| ”**Närvarande direkt, de andra när de kommer**” | Konton som finns på servern bannas direkt, frånvarande konton bannas om de går med på servern under bannet. | Ban |
| ”**Fälla**” | Bara det valda kontot sanktioneras. Ett annat konto i gruppen som ansluter eller skriver medan sanktionen pågår anses kringgå den och får [sanktionen för kringgående](#evasion). | Alla utom kick |
| ”**Av**” | Sanktionen gäller bara det valda kontot. | Alla |

### Gruppsanktion {#group-sanction}

När en sanktion utökas till flera konton visar historiken ([`/sanctions`](./sanctions.mdx#search), `/modview`) **en enda gruppsanktion**, till exempel ”**Gruppban**”. Den listar de berörda kontona (”**Konton**”) med status för vart och ett.

- Att avbryta, ta bort eller ändra (orsak, varaktighet) gruppsanktionen gäller alla konton samtidigt.
- Varje konto behåller sin egen rad, markerad ”Ingår i gruppsanktionen”. Det är den enda som kontot ser i `/my-sanctions`.

### Sanktion för kringgående {#evasion}

<SettingsPath to={['Moderering', 'Dubbelkonton', 'Sanktion för kringgående']} />

Den gäller ett länkat konto i läget ”**Fälla**”: det går med på servern eller skriver där medan gruppens sanktion pågår. Klicka på ”**Ändra**” och välj sedan ”**Sanktion**” och, om det behövs, ”**Varaktighet**”:

- ”**Resten av sanktionen**” *(standard)*: kontot delar gruppens sanktion till dess slut, utan någon sanktion i sitt eget namn.
- **En sanktion** (Ban, Kick, Mute, Jail eller Timeout): den läggs i kontots namn, med egen varaktighet, och gäller sedan hela gruppen. En mute eller en jail återkommer om kontot lämnar servern och går med igen. Lämna varaktigheten tom för en permanent sanktion (t.ex. `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
En timeout kräver alltid en varaktighet, på högst 28 dagar. Mute och jail kräver att deras [roll](./sanctions.mdx#config) är konfigurerad.
:::

### Ett enda konto per person {#single-account}

<SettingsPath to={['Moderering', 'Dubbelkonton', 'Ett enda konto per person']} />

Klicka på ”**Aktivera**” så att bara **huvudkontot** i varje grupp rör sig på servern. De andra kontona sätts i **karantän** med [jailrollen](./sanctions.mdx#jail) (sanktionen ”**Karantän**” i historiken). De lämnar karantänen av sig själva om de blir huvudkonto eller tas bort från gruppen.

:::info
Den här inställningen kräver en [Jail-roll](./sanctions.mdx#jail). Om det inte finns någon föreslår ett fönster ”**Aktivera och konfigurera jail**”: inställningen aktiveras, och de sekundära kontona sätts i karantän så snart rollen finns.
:::

Om du vill byta en grupps huvudkonto använder du `/alt` med ett av kontona och sedan väljaren ”**Ändra ett konto i gruppen**”.

RaidProtect kommer ihåg om en koppling kommer från ditt team eller från boten ([captchan](./captcha.md#activity-alts)). Om du manuellt bekräftar en koppling som boten har gjort blir den ett av ditt teams kopplingar, och en koppling som ditt team har gjort blir aldrig en av botens igen.

### Varningar om dubbelkonton {#alerts}

<SettingsPath to={['Moderering', 'Dubbelkonton', 'Varningar om dubbelkonton']} />

Ditt team varnas i två fall:

- **Vid captchan**, när en nyanländ troligen är kopplad till en medlem på din server. Ditt team väljer om kontona ska länkas. En koppling som läggs automatiskt ger ingen varning.
- **Vid en sanktion**, när RaidProtect känner till troliga dubbelkonton för den sanktionerade medlemmen. De anges i bekräftelsen av sanktionen eller i en varning ”**Troligt dubbelkonto: … (sanktionerad medlem)**”.

Klicka på ”**Trösklar**” eller ”**Kanal och roll**” för att ställa in varningarna. Sammanfattningen på raden beskriver varje tröskel och anger kanalen och rollen.

**Trösklar:**

| Inställning | Värden | Standard |
|---|---|---|
| ”**Varningströskel**” | ”**Aldrig**” (misstankarna stannar i captchans loggar), ”**Svag**”, ”**Sannolik**” eller ”**Stark**”: den säkerhet från vilken teamet varnas | Sannolik |
| ”**Tröskel för automatisk länk**” | ”**Sannolik**”, ”**Stark**” eller ”**Aldrig automatiskt**”: den säkerhet från vilken captchan länkar själv. Teamet och redan bildade grupper länkas aldrig automatiskt | Stark |

Varningströskeln förblir strikt lägre än tröskeln för automatisk länk.

**Kanal och roll:**

- ”**Varningskanal**”: valfri. Utan vald kanal hamnar varningarna i kanalen för [anmälningar](./reports.md), sedan i captchans loggar, utan omnämnande.
- ”**Omnämning**”: en roll, `@everyone` eller `@here`. Rollen får besked vid den första misstänkta, sedan var 5:e varning eller varje timme.
- ”**Skapa kanalen**” och ”**Skapa rollen**”: RaidProtect skapar en kanal #varningar-dubbelkonton, stängd för `@everyone`, och en roll ”Varningar dubbelkonton”. En ikryssad ruta går före den valda kanalen eller rollen.

**Hantera en varning:** varje troligt konto har sin rad och sin meny ”...”. Välj ”**Länka**” eller ”**Behåll avlänkad**” vid tvivel, ”**Avlänka**” eller ”**Behåll länkad**” för en koppling som lagts automatiskt. Ett val ersätter menyn med utfallet och namnet på den som avgjorde det. Varningen är hanterad när alla dess rader är det.

## Vanliga frågor {#faq}

### Hur vet jag om en medlem har ett dubbelkonto på Discord?

Med RaidProtects [captcha](./captcha.md#activity-alts) varnas ditt team för en nyanländ som troligen styrs av samma person som en medlem på din server. Om du vill se kontona som redan är länkade till en medlem använder du `/alt` med medlemmens omnämnande eller [id](../guides/id.mdx).

### Hur hindrar jag en bannad medlem från att komma tillbaka med ett annat konto?

Länka hens konton med `/alt`. I läget ”**Direkt**” bannar ett ban på ett konto även alla andra, också de som inte finns på servern. Utökningen av sanktioner är förbehållen [Premium](/premium)-servrar.

### Hur förbjuder jag dubbelkonton på en Discord-server?

Aktivera [Ett enda konto per person](#single-account): bara huvudkontot i varje grupp behåller åtkomsten till servern, och de andra sätts i karantän med jailrollen. Inställningen gäller konton som länkats av ditt team eller av captchan.

### Delas dubbelkonton mellan servrar?

Nej. Grupperna är specifika för din server och inget delas med andra servrar.

### Använder RaidProtect IP-adressen för att upptäcka dubbelkonton? {#ip}

Nej. Vi hämtar aldrig IP-adressen: boten får den inte från Discord, och [captchans Activity](./captcha.md#privacy) går via Discords proxy, som inte skickar vidare den. Dubbelkonton kopplas av ditt team med `/alt`, eller upptäcks av enhetskontrollen, som görs med medlemmens samtycke. En koppling som bara bygger på enheten tillämpas aldrig automatiskt: den föreslås för ditt team. Om du vill veta mer kan du läsa vår artikel om [captcha och verifiering på Discord](/learn/captcha-discord#alts).

### Vad händer när jag hävar bannet för ett av kontona?

Att häva sanktionen för ett av kontona hävar den för alla konton i gruppen.

### Kan jag länka ett konto som inte finns på min server?

Ja. I panelen `/alt` klickar du på ”**Koppla en medlem**” och anger kontots Discord-ID.

### Vem kan använda /alt?

Medlemmar som har behörigheten **Banna medlemmar**.
