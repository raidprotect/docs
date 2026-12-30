---
title: "Anmälan på Discord: låt dina medlemmar slå larm"
heading: "Anmälningar: låt dina medlemmar slå larm"
sidebar_label: Anmälningar
description: "Låt dina medlemmar anmäla ett meddelande eller en profil på din Discord-server. Dina moderatorer får en avisering och hanterar den från en enda kanal."
keywords: ["klagomål", "anmäla en medlem", "rapportera meddelande", "pinga mods", "larma moderatorer", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Dina moderatorer kan inte läsa alla kanaler på din Discord-server hela tiden, men dina medlemmar ser problemen. Med RaidProtects **anmälan** varnar de ditt team om ett misstänkt meddelande eller en misstänkt medlem, med ett högerklick, en knapp eller kommandot `/report`. Varje avisering kommer till en kanal där dina moderatorer kan hantera den och sanktionera.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Vad den gör:** samlar på ett ställe allt som dina medlemmar tycker är misstänkt.
- <BotIcon name="ChannelText" />**Som standard:** aviseringarna kommer till din allmänna loggkanal och omnämner `@here`.
- <BotIcon name="Settings" />**Var du ställer in den:** <SettingsPath to={['Moderering', 'Anmälningar']} />

</InBrief>

## <BotIcon name="Report" />Hur anmäler man ett meddelande eller en medlem? {#working}

När anmälningar är [aktiverade](#config) har dina medlemmar 4 sätt att anmäla. Efter ett högerklick eller kommandot öppnas ett fönster där orsaken anges.

1. **Högerklick på ett meddelande:** välj ”**Appar**” och sedan ”**Anmäl meddelande**”.
2. **Högerklick på en profil:** välj ”**Appar**” och sedan ”**Anmäl användare**”.
3. **Knapp på en informationspanel:** om funktionen ”Anmälan” är aktiverad på en [panel `/display public`](./display.mdx) visas knappen ”**Anmäl en medlem**” direkt under panelen.
4. **Kommandot `/report`:** det kan användas i vilken kanal som helst på servern.

<Command name="/report (member)" />

Ersätt `(member)` med den önskade användaren.

### Vad medlemmen kan anmäla {#content}

För en medlem, anmäld med högerklick på profilen eller med `/report`, frågar fönstret också vad som är problemet: profilbild, användarnamn, bio, aktivitet i röstkanaler eller aktivitet i direktmeddelanden.

Fönstret erbjuder också ”**Meddelanden på servern**”. Anmälans tråd tar då med kanalens senaste meddelanden, **även raderade meddelanden**: de markeras som raderade och den anmälda medlemmen visas i fetstil. RaidProtect går lika långt tillbaka som [meddelandena i minnet](./logs.md#cache): 30 minuter, eller 24 timmar på en <PremiumTag />-server.

:::info
Om du aktiverar anmälningar aktiveras också [cachning av meddelanden](./moderation.mdx#snipe): det är den som gör att det anmälda innehållet kan bifogas aviseringen.
:::

## <BotIcon name="Settings" />Ställ in anmälningar {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Anmälningar**”.
4. Klicka på ”**Aktivera**” till höger om skärmens rubrik för att slå på anmälningssystemet.

Alla inställningar nedan finns på den här skärmen.

<Settings start="reports" />

### Konfigurera kanalen {#config-channel}

<SettingsPath to={['Moderering', 'Anmälningar', 'Mottagning av anmälningar']} />

Klicka på ”**Ändra**” och välj sedan önskad kanal (_t.ex. #anmalningar eller #reports_). Du kan också kryssa i ”**Skapa en kanal åt mig**” så att RaidProtect skapar en privat kanal `anmalningar`.

Om du inte väljer någon kanal, eller väljer loggkanalen, följer anmälningarna din allmänna loggkanal.

<SettingsModal name="reportChannel" />

:::warning
Kanalen måste vara förbehållen moderatorer och administratörer för att anmälningarna ska hanteras på rätt sätt.
:::

### Konfigurera aviseringsrollen {#config-role}

<SettingsPath to={['Moderering', 'Anmälningar', 'Aviseringsroll']} />

Klicka på ”**Ändra**” och välj sedan rollen som ska omnämnas (_t.ex. @Moderator eller @Notifs reports_), eller kryssa i ett ”**Annat omnämnande**”: `@everyone`, `@here` eller ”**Skapa en roll åt mig**” (RaidProtect skapar rollen `Ny anmälan`).

Utan konfigurerad roll är det `@here` som nämns.

<SettingsModal name="reportRole" />

### Gruppering av anmälningar {#group}

<SettingsPath to={['Moderering', 'Anmälningar', 'Gruppering']} />

När flera anmälningar gäller samma medlem kan du få dem tillsammans eller var för sig. Klicka på ”**Aktivera**” eller ”**Avaktivera**”:

- **Aktiverad** *(standard)*: de grupperas i en enda avisering. Följande anmälningar läggs till i den, till exempel ”**3 meddelanden & 1 profil anmälda av 2 användare**”.
- **Avaktiverad**: varje anmälan skapar sin egen avisering.

<a id="config-notify"></a>

### Avisering av anmälaren {#notify}

<SettingsPath to={['Moderering', 'Anmälningar', 'Avisering av anmälaren']} />

Klicka på ”**Ändra**” för att välja vad medlemmen som gjorde anmälan får i DM när anmälan har hanterats:

| Nivå | Effekt |
|---|---|
| **Av** | Anmälare får ingen avisering. |
| **Endast hanterad** *(standard)* | Anmälaren får veta att anmälan har hanterats. |
| **Med utfall** | Anmälaren får veta om anmälan godkändes eller avslogs. |
| **Med moderator** | Anmälaren får också veta vilken moderator som hanterade anmälan. |

Anmälaren får bara ett enda meddelande per anmälan, även om den har grupperats med andra.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Betrodd roll <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderering', 'Anmälningar', 'Betrodd roll']} />

<PremiumCard only compact>

Den ”**Betrodda rollen**” låter dina mest pålitliga medlemmar agera direkt vid akuta fall. När en medlem med den här rollen gör en anmälan kan hen kryssa i ”**Förebyggande åtgärd**”: den anmälda användaren får en **förebyggande timeout på 24 timmar** i väntan på att en moderator hanterar anmälan.

Klicka på ”**Ändra**” och välj sedan rollen, eller kryssa i ”**Skapa en roll åt mig**” (RaidProtect skapar rollen `Betrodd anmälare`). Lämna fältet tomt för att stänga av den betrodda rollen.

Så fungerar den förebyggande timeouten:

- Den är **tyst**: den anmälda användaren får inget DM förrän en moderator har bekräftat sanktionen.
- Orsaken är ”**Förebyggande sanktion:**” följt av anmälans orsak.
- Om anmälan gäller ett meddelande raderas det.
- Aviseringen markeras som brådskande: omnämnandet föregås av ”**🛑 Brådskande anmälan**”.
- Sanktionen är knuten till anmälan: moderatorn som hanterar den kan bekräfta eller annullera den.

</PremiumCard>

### Anmälarnas rykte {#bad-reporters}

<SettingsPath to={['Moderering', 'Anmälningar', 'Falska anmälare']} />

Vissa medlemmar anmäler fel, om och om igen. Klicka på ”**Ändra**” för att öppna fönstret ”**Anmälarnas rykte**” och bestämma vad som händer när för många av deras anmälningar avslås:

| Inställning | Roll | Värden | Standard |
|---|---|---|---|
| **Tröskel** | Antal avslagna anmälningar före åtgärd | 3, 5, 6, 10 eller 15 | ”**Av**” |
| **Tidsfönster** | Beräkningsperiod | 7, 14, 30, 60 eller 90 dagar | 30 dagar |
| **Åtgärd** | Vad som händer när tröskeln nåtts | Se nedan | ”**Avisera moderatorerna**” |
| **Sanktion** | Sanktionen som tillämpas på den falska anmälaren | Varning, Timeout, Kick eller Ban | Varning |

De möjliga åtgärderna:

- ”**Avisera moderatorerna**”: en avisering skickas med knappen ”**Blockera anmälningar**” och en sanktionsknapp (t.ex. ”**Varna anmälaren**”).
- ”**Blockera automatiskt**”: medlemmen kan inte längre skicka anmälningar.
- ”**Straffa automatiskt**”: den inställda sanktionen tillämpas.
- ”**Blockera och straffa**”: kombinerar de två föregående åtgärderna.

<SettingsModal name="reportBad" />

Du kan också själv blockera en medlem från anmälningar när som helst med [kommandot `/block`](./utilities.mdx#block).

:::info
Om din server har en [Mute-roll](./sanctions.mdx#mute) går en timeout som är längre än din [Mute-tröskel](./sanctions.mdx#mute-threshold) via den rollen.
:::

## <BotIcon name="Sanctions" />Hantera anmälningar {#manage}

Varje anmälan kommer till den konfigurerade kanalen som en avisering med flera åtgärder:

- ”**Ta hand om**” visar för de andra moderatorerna att du hanterar den här anmälan. Knappen blir då ”**Hanteras**”.
- ”**Sanktionera den här medlemmen…**” är en meny som finns när anmälan har tagits över. Den tillämpar direkt en sanktion på den anmälda användaren, utan att du lämnar anmälningskanalen.
- ”**Löst**” markerar anmälan som godkänd, utan att sanktionera den anmälda användaren. Använd den om anmälan är befogad men situationen redan är löst: en tillsägelse, ett meddelande som författaren raderat osv.
- ”**Avvisa**” avfärdar en anmälan som inte är befogad. Avvisningar räknas i [anmälarnas rykte](#bad-reporters).

:::note
Se till att dina moderatorer vet hur de använder de här åtgärderna, och uppmuntra dina aktiva medlemmar att anmäla ansvarsfullt.
:::

## Vanliga frågor {#faq}

### Hur anmäler man en medlem eller ett meddelande?

En medlem kan högerklicka på ett meddelande eller en profil, välja ”**Appar**” och sedan ”**Anmäl meddelande**” eller ”**Anmäl användare**”. Hen kan också använda knappen på en informationspanel, eller kommandot `/report (member)` i vilken kanal som helst: orsaken skrivs sedan in i ett fönster.

### Hur lägger man till en anmälningsknapp på en Discord-server?

Skapa en [informationspanel](./display.mdx) med `/display public` och aktivera funktionen ”Anmälan”. Knappen ”**Anmäl en medlem**” visas under panelen, i den kanal du väljer.

### Vart kommer anmälningarna?

De skickas till den anmälningskanal du konfigurerar, eller annars till din allmänna loggkanal. Den här kanalen måste vara förbehållen moderatorer och administratörer för att anmälningarna ska hanteras på rätt sätt.

### Vilken roll omnämns vid varje anmälan?

Den aviseringsroll du konfigurerar, eller `@everyone`. Utan inställning nämner RaidProtect `@here`.

### Får medlemmen som anmäler veta hur det gick?

Ja, som standard: hen får ett DM när anmälan har hanterats. Du kan också låta hen få veta utfallet och moderatorns namn, eller inte skicka något alls, med inställningen [Avisering av anmälaren](#notify).

### Kan man se en anmäld medlems raderade meddelanden?

Ja, om anmälan gäller ”**Meddelanden på servern**”: tråden tar med kanalens senaste meddelanden, även raderade, upp till 30 minuter (24 timmar på en [Premium](/premium)-server).

### Hur begränsar man falska anmälningar?

Inställningen ”**Falska anmälare**” gäller medlemmar vars anmälningar ofta avslås. Du bestämmer en tröskel och ett tidsfönster och sedan en åtgärd: avisera moderatorerna, blockera anmälningar, sanktionera, eller båda. Du kan också blockera en medlem manuellt med [kommandot `/block`](./utilities.mdx#block).

### Är RaidProtects anmälningar gratis?

Ja. Bara den [betrodda rollen](#trusted-role) och minnet för meddelanden utökat till 24 timmar är förbehållna [Premium](/premium)-servrar.
