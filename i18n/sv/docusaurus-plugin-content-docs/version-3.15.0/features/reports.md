---
title: Anmälningar
description: "RaidProtects anmälningssystem låter din community lyfta misstänkta innehåll och medlemmar, med en tydlig hantering för dina moderatorer."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

RaidProtects anmälningssystem låter din community med några klick lyfta alla misstänkta meddelanden eller medlemmar till dina moderatorer, via högerklick, en särskild knapp eller kommandot `/report`. Det kan konfigureras så att ditt team hanterar anmälningarna så effektivt som möjligt.

## ❓ Hur fungerar anmälningar? {#working}
Medlemmar kan anmäla innehåll på 4 huvudsakliga sätt.

1. **Högerklick på ett meddelande**
En medlem kan högerklicka på ett meddelande som hen anser bryter mot reglerna, välja **`Appar`** och sedan klicka på **`Anmäl meddelande`**. Ett fönster öppnas där medlemmen anger orsaken till anmälan.

2. **Högerklick på en profil**
På samma sätt kan en medlem högerklicka på en profil som hen anser vara problematisk, välja **`Appar`** och sedan klicka på **`Anmäl användare`**. Ett fönster öppnas då där medlemmen kan ange vad som anmäls (profilbild, användarnamn, bio, aktivitet i röstkanaler, aktivitet i direktmeddelanden) och orsaken. Fönstret erbjuder också ”**Meddelanden på servern**”: anmälans tråd tar då med kanalens senaste meddelanden, **även raderade meddelanden** (markerade som raderade, med den anmälda medlemmen i fetstil), inom tidsfönstret för [meddelanden i minnet](./logs.md#cache) (30 minuter, 24 timmar med Premium).

3. **Knapp på en informationspanel**
Om funktionen ”Anmälningar” är aktiverad på en [informationspanel (`/display public`)](./display.mdx) finns en knapp ”**Anmäl en medlem**” direkt under panelen, så att medlemmar snabbt kan anmäla en användare.

4. **Slash-kommando**
Medlemmar kan också anmäla en användare med kommandot **`/report`** i vilken kanal som helst på servern.

Använd kommandot: ```/report (member)```

Ersätt `(member)` med den användare du vill anmäla. Orsaken skrivs sedan in i ett fönster, som vid högerklick på en profil.

:::info
När du aktiverar anmälningar aktiveras också [cachelagringen av meddelanden](./moderation.mdx#snipe): RaidProtect sparar meddelanden i minnet i 30 minuter (24 timmar med [Premium](/sv/premium)) för att kunna bifoga det anmälda innehållet till aviseringen.
:::

## 🚩 Konfigurera anmälningar {#config}

Anmälningarna kommer till en **anmälningskanal**. Om du inte väljer någon skickas de till din allmänna loggkanal. Alla inställningar finns på en och samma skärm:

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Anmälningar**”.
4. Klicka på ”**Aktivera**” till höger om skärmens rubrik för att slå på anmälningssystemet.

<Settings start="reports" />

### Konfigurera kanalen {#config-channel}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Anmälningar**”.
4. Klicka på ”**Ändra**” bredvid ”**Mottagning av anmälningar**”.
5. Välj önskad kanal i fönstret (_t.ex. #anmalningar eller #reports_), eller kryssa i ”**Skapa en kanal åt mig**” så att RaidProtect skapar en privat kanal `anmalningar`.

Om du inte väljer någon kanal, eller väljer loggkanalen, följer anmälningarna din allmänna loggkanal.

<SettingsModal name="reportChannel" />

### Konfigurera aviseringsrollen {#config-role}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Anmälningar**”.
4. Klicka på ”**Ändra**” bredvid ”**Aviseringsroll**”.
5. Välj önskad roll i fönstret (_t.ex. @Moderator eller @Anmälningsavisering_), eller kryssa i en ”**Annan omnämning**”: `@everyone`, `@here` eller ”**Skapa en roll åt mig**” (RaidProtect skapar rollen `Ny anmälan`).

Utan konfigurerad roll är det `@here` som nämns.

<SettingsModal name="reportRole" />

:::warning
Kanalen måste vara förbehållen moderatorer och administratörer för att anmälningarna ska hanteras på rätt sätt.
:::

### Gruppering av anmälningar {#group}

Omkopplaren ”**Gruppering**” avgör hur flera anmälningar som gäller samma medlem presenteras:

- **Aktiverad** *(standard)*: anmälningar som gäller samma medlem grupperas i en enda avisering.
- **Avaktiverad**: varje anmälan skapar en egen separat avisering.

Klicka på ”**Aktivera**” eller ”**Avaktivera**” bredvid ”**Gruppering**” på skärmen Anmälningar.

<a id="config-notify"></a>

### Avisering av anmälaren {#notify}

Knappen ”**Ändra**” bredvid ”**Avisering av anmälaren**” öppnar ett fönster där du väljer vad medlemmen som gjorde anmälan får i DM när anmälan har hanterats:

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

Den ”**Betrodda rollen**” låter dina mest pålitliga medlemmar agera direkt vid en nödsituation: när en medlem som har den här rollen gör en anmälan kan hen kryssa i alternativet ”**Förebyggande åtgärd**” för att ge den anmälda användaren en **förebyggande timeout på 24 timmar**, i väntan på att en moderator hanterar anmälan.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Moderering**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Anmälningar**”.
4. Klicka på ”**Ändra**” bredvid ”**Betrodd roll**”.
5. Välj rollen i fönstret, eller kryssa i ”**Skapa en roll åt mig**” (RaidProtect skapar rollen `Betrodd anmälare`). Lämna fältet tomt för att stänga av den betrodda rollen.

Så fungerar den förebyggande timeouten:

- Den förebyggande timeouten är **tyst**: den anmälda användaren får inget DM förrän en moderator har bekräftat sanktionen.
- Orsaken är ”**Förebyggande sanktion:**” följt av anmälans orsak.
- Om anmälan gäller ett meddelande raderas det.
- Aviseringen markeras som brådskande: omnämnandet föregås av ”**🛑 Brådskande anmälan**”.
- Sanktionen är knuten till anmälan: moderatorn som hanterar den kan bekräfta eller annullera den.

:::info
Den här funktionen är förbehållen [**Premium**](/sv/premium)-servrar.
:::

### Anmälarnas rykte {#bad-reporters}

Knappen ”**Ändra**” bredvid ”**Falska anmälare**” öppnar fönstret ”**Anmälarnas rykte**”, där du kan agera mot medlemmar vars anmälningar regelbundet avslås:

- **Tröskel**: antal avslagna anmälningar före åtgärd (3, 5, 6, 10 eller 15; ”**Av**” som standard).
- **Tidsfönster**: beräkningsperiod (7, 14, 30, 60 eller 90 dagar; 30 dagar som standard).
- **Åtgärd** när tröskeln nås:
  - ”**Avisera moderatorerna**” *(standard)*: en avisering skickas med knappen ”**Blockera anmälningar**” och en sanktionsknapp (t.ex. ”**Varna anmälaren**”).
  - ”**Blockera automatiskt**”: medlemmen kan inte längre skicka anmälningar.
  - ”**Straffa automatiskt**”: den konfigurerade sanktionen tillämpas.
  - ”**Blockera och straffa**”: kombinerar de två föregående åtgärderna.
- **Sanktion**: den sanktion som tillämpas på den falska anmälaren (Varning som standard, Timeout, Mute, Kick eller Ban).

<SettingsModal name="reportBad" />

:::info
Utan konfigurerad [Mute-roll](./sanctions.mdx#mute) faller sanktionen Mute tillbaka på en timeout.
:::

:::tip
Du kan också när som helst blockera en medlem från att anmäla manuellt med [kommandot `/block`](./utilities.mdx#block).
:::

## Hantera anmälningar {#manage}

Varje anmälan kommer till den konfigurerade kanalen som en avisering med flera åtgärder:

- **🙋 Ta hand om:** Klicka på ”**Ta hand om**” för att visa de andra moderatorerna att du tar dig an anmälan. Knappen blir då ”**Hanteras**”.

- **✅ Löst:** Om anmälan är giltig men ingen sanktion behövs (situationen har lösts på annat sätt: en tillsägelse, ett meddelande som författaren raderat...), klicka på ”**Löst**”. Anmälan markeras som godkänd, utan att den anmälda användaren sanktioneras. Om du vill sanktionera använder du i stället menyn ”**Sanktionera den här medlemmen…**” nedan.

- **❌ Avvisa:** Om anmälan inte är befogad, klicka på ”**Avvisa**”. Avvisade anmälningar räknas in i [anmälarnas rykte](#bad-reporters).

- **⚖️ Sanktionera:** Menyn ”**Sanktionera den här medlemmen…**”, som finns när anmälan har tagits över, låter dig tillämpa en sanktion direkt på den anmälda användaren, utan att lämna anmälningskanalen.

När [grupperingen](#group) är aktiverad läggs de följande anmälningarna som gäller samma medlem till i den befintliga aviseringen (till exempel ”**3 meddelanden & 1 profil anmäld av 2 användare**”) i stället för att skapa en ny.

:::note
Se till att dina moderatorer är väl utbildade i att använda den här funktionen och uppmuntra dina aktiva medlemmar att använda den ansvarsfullt!
:::

## Vanliga frågor {#faq}

### Hur anmäler jag en medlem eller ett meddelande?

En medlem kan högerklicka på ett meddelande eller en profil, välja ”Appar” och sedan ”Anmäl meddelande” eller ”Anmäl användare”. Hen kan också använda knappen på en informationspanel, eller kommandot `/report (member)` i vilken kanal som helst: orsaken skrivs sedan in i ett fönster.

### Vart kommer anmälningarna?

De skickas till den anmälningskanal du konfigurerar, eller annars till din allmänna loggkanal. Den här kanalen måste vara förbehållen moderatorer och administratörer för att anmälningarna ska hanteras på rätt sätt.

### Vilken roll nämns vid varje anmälan?

Den aviseringsroll du konfigurerar, eller `@everyone`. Utan inställning nämner RaidProtect `@here`.

### Hur begränsar jag falska anmälningar?

Inställningen ”Falska anmälare” verkar på medlemmar vars anmälningar regelbundet avslås. Du anger en tröskel och ett beräkningsfönster, och sedan en åtgärd: avisera moderatorerna, blockera anmälningar, sanktionera, eller både och. Du kan också blockera en medlem manuellt med [kommandot `/block`](./utilities.mdx#block).
