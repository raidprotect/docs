---
title: "Säkerhetskopia av Discord-server: skapa och återställ"
heading: "Säkerhetskopior: återställ din server efter ett problem"
sidebar_label: Säkerhetskopior
description: "Säkerhetskopiera din Discord-server med RaidProtect, återställ den efter en raid och ångra en medlems ändringar med några klick."
keywords: ["backup", "återställa server", "få tillbaka raderad kanal", "raderade kanaler", "nuke", "förstörd server", "illasinnad moderator", "kopiera server", "ångra"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

En raid, ett [kapat personalkonto](/learn/hacked-account) eller ett misstag? Med RaidProtects säkerhetskopior sätter du tillbaka din Discord-server som den var, utan att göra om allt för hand.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Vad de gör:** ger dig tillbaka dina kanaler, roller och deras behörigheter efter en raid eller ett misstag.
- <BotIcon name="Time" />**Som standard:** en automatisk säkerhetskopia låter dig gå tillbaka 2 dagar. Den startar vid ditt första `/backup`.
- <BotIcon name="Settings" />**Var du hittar dem:** `/backup`, eller <SettingsPath to={['Verktyg', 'Säkerhetskopior']} />

</InBrief>

| Din situation | Vad du gör |
| --- | --- |
| En medlem har [förstört allt](/learn/discord-nuke), eller en kanal har raderats av misstag | [Gå tillbaka](#undo): bara de ändringar du väljer ångras. |
| Hela servern är drabbad | [Återställ en säkerhetskopia](#restore): servern återgår till tillståndet en viss dag. |
| Du förbereder en stor ändring | [Skapa en säkerhetskopia](#create) innan du börjar. |

## <BotIcon name="Info" />Hur fungerar det? {#working}

RaidProtect sparar två saker åt dig:

- **Serverns tillstånd** för 2 dagar sedan: det är den [automatiska säkerhetskopian](#automatic). Den startar vid ditt första `/backup`.
- **Varje ändring som gjorts sedan dess**, med utförare och datum: det är det som låter dig [gå tillbaka](#undo). Inget att aktivera.

Du kan lägga till dina egna säkerhetskopior. RaidProtect återställer aldrig något av sig självt: en **förhandsvisning** visar vad som kommer att ändras, och ingenting rör sig förrän du har bekräftat.

<Command name="/backup" />

Allt sker i det här kommandot. Klicka på knapparna för att prova:

<Settings start="backup" />

## <BotIcon name="Backup" />Skapa en säkerhetskopia {#create}

1. I `/backup`, klicka på ”**Skapa**”.
2. Ge den ett namn och skicka.

Den sparas tills du raderar den. Du har rätt till **1 säkerhetskopia**, eller **5** med <PremiumTag />.

| Sparas | Sparas inte |
| --- | --- |
| Kategorier, kanaler och deras behörigheter | Meddelanden |
| Roller, deras behörigheter och deras ordning | Medlemmar och deras roller |
| Serverns inställningar | |
| Emojis, stickers och ljud | |

### Detaljerna för en säkerhetskopia {#card}

Klicka på ”**Öppna**” för att se vad en säkerhetskopia innehåller och vad som har ändrats på servern sedan dess. Menyn ”**…**” låter dig byta namn på den eller radera den.

## <BotIcon name="Time" />Den automatiska säkerhetskopian {#automatic}

Det finns en per server. Den flyttas fram varje dag, så att du alltid har ett färskt tillstånd till hands, även om du aldrig har skapat någon säkerhetskopia.

**Öppna `/backup` en gång redan nu**: det är det som startar den.

| | Utan Premium | <PremiumTag /> |
| --- | --- | --- |
| Du kan gå tillbaka | 2 dagar | 30 dagar |

- Den räknas inte mot din gräns för säkerhetskopior.
- Om RaidProtect blir utkastat under en raid finns den kvar när du bjuder in den igen. Det fungerar bara om `/backup` redan har öppnats en gång.
- Om den öppnas för första gången efter en raid visar den ändå servern från före ändringarna de senaste 2 dagarna (30 med Premium).

<details>
<summary>Varför visar menyn ”Under förberedelse”?</summary>

RaidProtect läser in din server, direkt efter att `/backup` öppnats för första gången. Vänta en stund och öppna sedan menyn igen.

</details>

## <BotIcon name="Rollback" />Gå tillbaka {#undo}

Att gå tillbaka ångrar **bara de ändringar du väljer**. Resten av servern rörs inte.

1. I `/backup`, öppna ”**Automatisk säkerhetskopia**”.
2. Filtrera vid behov efter medlem, period eller typ och klicka sedan på ”**Visa ändringarna**”.
3. Markera ändringarna som ska ångras. Med ett filter är de redan markerade.
4. Klicka på ”**Visa förhandsvisning**” för att se vad som kommer att ändras.
5. Klicka på ”**Gå tillbaka**”.

<Settings start="backupAuto" />

### Efter ett kapat konto {#undo-member}

1. **Ta bort medlemmens behörigheter, eller banna medlemmen.** Annars kan hen börja om medan RaidProtect lagar.
2. I ”**Filtrera efter medlem**”, välj medlemmens konto.
3. I ”**Filtrera efter period**”, ange när allt började.

Allt som hen har ändrat sedan dess är redan markerat: du behöver bara kontrollera förhandsvisningen.

### Filtren {#undo-filters}

De tre filtren kombineras. För en exakt period, klicka på ”**Välj datum…**” och skriv till exempel `14/12 18:00` eller `2026-12-14 18:00`.

Ett återgående ångrar **högst 500 ändringar**. Är det fler kör du ett till, eller [återställer en säkerhetskopia](#restore).

### Vad som kan ångras {#undo-kinds}

| Kan ångras | Kan inte ångras |
| --- | --- |
| Kanaler, kategorier och roller som skapats, raderats eller ändrats | Raderade meddelanden |
| Serverns inställningar | Medlemmar som kickats eller bannats |
| Emojis, stickers, ljud, webhooks och evenemang | Botar och integrationer som tagits bort |
| Roller som getts till eller tagits från en medlem, smeknamn | Inbjudningar, trådar och AutoMod-regler som raderats |
| Botar, inbjudningar, trådar och AutoMod-regler som lagts till | |

:::warning
En återskapad kanal kommer tillbaka **utan sina meddelanden**. En återskapad [webhook](/learn/discord-webhook) får en ny adress: ersätt den gamla överallt där du använde den.
:::

<details>
<summary>En markerad ändring finns inte i förhandsvisningen?</summary>

Förhandsvisningen anger hur många ändringar som lämnas utanför, och varför:

- servern är redan som förut;
- den ändrade kanalen eller rollen finns inte längre: markera också dess radering för att få tillbaka den;
- rollen ligger över RaidProtects: flytta upp RaidProtects roll och klicka sedan på ”**Uppdatera**”;
- det saknas information för att ångra den.

</details>

<details>
<summary>Listan med ändringar är tom?</summary>

RaidProtect läser ändringarna i Discords granskningslogg: den behöver behörigheten ”**Visa granskningslogg**”. Du behöver inte aktivera [loggarna](./logs.md).

</details>

## <BotIcon name="Refresh" />Återställ en säkerhetskopia {#restore}

1. I `/backup`, klicka på ”**Öppna**” bredvid en säkerhetskopia och sedan på ”**Återställ**”.
2. Välj ett [läge](#modes).
3. Läs förhandsvisningen och bekräfta.

<Settings start="backupRestore" />

### Vilket läge ska jag välja? {#modes}

| Läge | Återskapar det som saknas | Sätter tillbaka det som ändrats | Raderar det som är nytt |
| --- | :---: | :---: | :---: |
| **Återskapa det som saknas** | Ja | Nej | Nej |
| **Återskapa och återställ** | Ja | Ja | Nej |
| **Ersätt servern** | Ja | Ja | Ja |

Om du är osäker, behåll ”**Återskapa och återställ**”: ingenting raderas.

:::danger
”**Ersätt servern**” kan inte ångras. En raderad kanal förlorar sina meddelanden, och en raderad roll tas bort från sina medlemmar. RaidProtect ber dig därför skriva av serverns namn innan det börjar.
:::

### Återställa bara en del {#partial}

I förhandsvisningen låter menyn ”**Objekt**” dig välja bara vissa roller, kanaler eller kategorier. Serverns emojis, stickers, ljud och bilder kommer bara tillbaka med en fullständig återställning.

<details>
<summary>Förhandsvisningen säger att ett objekt inte kan återställas?</summary>

| Vad som blockerar | Vad du gör |
| --- | --- |
| Rollen ligger över RaidProtects roll | Flytta upp RaidProtects roll och klicka sedan på ”**Uppdatera**”. |
| Rollen ligger över din | Be ägaren, eller en medlem som ligger högre. |
| RaidProtect saknar behörigheten som ska ges tillbaka | Ge den till RaidProtects roll. |
| En kanal ställer in ”**Hantera behörigheter**” | Ge behörigheten ”**Administratör**” till RaidProtect: Discord kräver det. |
| Det är rollen för en bot eller för boostar | Ingenting: bara Discord kan återskapa den. |

RaidProtect raderar aldrig sina egna roller, och inte heller regelkanalen och uppdateringskanalen på en communityserver.

</details>

<details>
<summary>Förhandsvisningen nämner farliga behörigheter?</summary>

En roll kommer att få känsliga behörigheter, ibland till och med **alla medlemmar på servern** (`@everyone`). Fortsätt bara om du vet var de kommer ifrån.

</details>

<details>
<summary>En emoji eller en bild kom inte tillbaka?</summary>

RaidProtect kopierar inte bilderna. De kommer tillbaka så länge Discord behåller originalfilen. Annars säger resultatet det.

</details>

## <BotIcon name="Activity" />Under åtgärden {#progress}

RaidProtect gör ändringarna en i taget. Du kan stänga meddelandet: allt fortsätter, och sammanfattningen kommer i [RaidProtect-loggarna](./moderation.mdx#logs). Du kan också avbryta, men det som redan är gjort ligger kvar.

<details>
<summary>Varför startar det inte direkt?</summary>

Bara en åtgärd körs åt gången per server, och en kö delas av alla servrar. En server som redan har gjort många ändringar under en timme väntar också en stund: skärmen anger starttiden, och allt startar utan dig. [Premium](/premium)-servrar går före och går snabbare.

</details>

<details>
<summary>Det finns misslyckanden i resultatet?</summary>

Resultatet anger orsaken till varje misslyckande. Åtgärda det som blockerar och kör sedan förhandsvisningen igen: den visar bara det som återstår.

</details>

### Dina RaidProtect-inställningar följer med {#rewire}

Har en loggkanal eller en jail-roll raderats och sedan återskapats? RaidProtect använder den nya versionen, utan att något behöver ställas in. Enda undantaget: om [captchans](./captcha.md) kanal hade försvunnit, aktivera captchan igen i `/settings`.

## <BotIcon name="Key" />Vem kan återställa? {#access}

Som standard kan **bara serverns ägare** återställa, gå tillbaka eller radera en säkerhetskopia. Ägaren kan tillåta det för alla administratörer i `/backup` > ”**Vem kan återställa**”.

Administratörer kan alltid skapa en säkerhetskopia och se listan med ändringar.

:::warning
Ett kapat administratörskonto skulle kunna ersätta hela servern. Öppna återställningen bara om du litar på varje administratör.
:::

## <BotIcon name="AuditLogs" />Historik {#history}

Knappen ”**Historik**” i `/backup` visar de 10 senaste återställningarna och återgångarna: vem, när och resultatet. [Serverloggarna](./logs.md) noterar också varje säkerhetskopia som skapas eller raderas.

## Vanliga frågor {#faq}

### Hur återskapar jag en raderad Discord-kanal?

Kör `/backup` och öppna ”**Automatisk säkerhetskopia**”. Klicka på ”**Visa ändringarna**”, markera kanalens radering, kontrollera förhandsvisningen och klicka sedan på ”**Gå tillbaka**”. Kanalen återskapas med sina behörigheter, men utan sina meddelanden. Du kan gå tillbaka 2 dagar, 30 med [Premium](/premium). Som standard kan [bara serverns ägare](#access) göra det.

### Kan man få tillbaka meddelandena i en raderad Discord-kanal?

Nej. En säkerhetskopia innehåller serverns kanaler, roller, behörigheter och inställningar, aldrig meddelandena. En återskapad kanal kommer tillbaka tom.

### Hur gör jag en säkerhetskopia av min Discord-server?

Kör `/backup`, klicka på ”**Skapa**”, ge säkerhetskopian ett namn och skicka. Den sparas tills du raderar den. Dessutom uppdaterar RaidProtect en automatisk säkerhetskopia varje dag, så fort du har öppnat `/backup` en gång.

### Vad gör jag om ett personalkonto har kapats?

Ta först bort medlemmens behörigheter, eller banna hen. Öppna sedan ”**Automatisk säkerhetskopia**” i `/backup` och filtrera ändringarna på medlemmen: du kan [ångra allt hen har ändrat](#undo-member) utan att röra resten av servern.

### Är säkerhetskopiorna gratis?

Ja. Du har rätt till 1 säkerhetskopia som du skapar själv, utöver den automatiska som går tillbaka 2 dagar. Med [Premium](/premium) får du 5 säkerhetskopior och 30 dagar, och dina åtgärder går före i kön.
