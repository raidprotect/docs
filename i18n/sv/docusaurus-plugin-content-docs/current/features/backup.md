---
title: Säkerhetskopior
description: "Säkerhetskopiera din Discord-server med RaidProtect (kanaler, roller, behörigheter, inställningar, emojis), återställ den efter en raid och ångra en medlems ändringar med några klick."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En raid, ett kapat teamkonto eller ett misstag? Med `/backup` sätter du tillbaka servern som den var, utan att göra om allt för hand.

| Din situation | Vad du gör |
| --- | --- |
| En medlem har ställt till det, eller en kanal raderades av misstag | [Gå tillbaka](#undo): bara de ändringar du väljer ångras. |
| Hela servern är drabbad | [Återställ en säkerhetskopia](#restore): servern får tillbaka sitt tillstånd från en viss dag. |
| Du förbereder en stor ändring | [Skapa en säkerhetskopia](#create) innan du börjar. |

## ❓ Hur fungerar det? {#working}

RaidProtect sparar två saker åt dig:

- **Serverns tillstånd** för 2 dagar sedan: det är den [automatiska säkerhetskopian](#automatic). Den startar med din första `/backup`.
- **Varje ändring sedan dess**, med författare och datum: det gör det möjligt att [gå tillbaka](#undo). Du behöver inte aktivera något.

Du kan lägga till egna säkerhetskopior. RaidProtect återställer aldrig något på egen hand: en **förhandsvisning** visar vad som kommer att ändras, och ingenting rörs förrän du har bekräftat.

Allt sker i `/backup`, eller i `/settings` > Verktyg > Säkerhetskopior. Klicka på knapparna för att prova:

<Settings start="backup" />

## 💾 Skapa en säkerhetskopia {#create}

1. I `/backup`, klicka på ”**Skapa**”.
2. Ge den ett namn och skicka.

Den sparas tills du raderar den. Du har rätt till **1 säkerhetskopia**, eller **5** med <PremiumTag />

| Sparas | Sparas inte |
| --- | --- |
| Kategorier, kanaler och deras behörigheter | Meddelanden |
| Roller, deras behörigheter och deras ordning | Medlemmar och deras roller |
| Serverns inställningar | |
| Emojis, stickers och ljud | |

### Detaljerna för en säkerhetskopia {#card}

Klicka på ”**Öppna**” för att se vad en säkerhetskopia innehåller och vad som har ändrats på servern sedan dess. Menyn ”**…**” låter dig byta namn på den eller radera den.

## 🕒 Den automatiska säkerhetskopian {#automatic}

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

## ⏪ Gå tillbaka {#undo}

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

Allt medlemmen har ändrat sedan dess är redan markerat: du behöver bara kontrollera förhandsvisningen.

### Filtren {#undo-filters}

De tre filtren kombineras. För en exakt period, klicka på ”**Välj datum…**” och skriv bara `14/12 18:00` eller `2026-12-14 18:00`.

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
En kanal som skapas om kommer tillbaka **utan sina meddelanden**. En webhook som skapas om får en ny adress: ersätt den gamla överallt där du använde den.
:::

<details>
<summary>En markerad ändring finns inte i förhandsvisningen?</summary>

Förhandsvisningen säger hur många ändringar som lämnas utanför, och varför:

- servern är redan som förut;
- kanalen eller rollen som ändrades finns inte längre: markera också dess radering för att få tillbaka den;
- rollen ligger över RaidProtects roll: flytta upp RaidProtects roll och klicka sedan på ”**Uppdatera**”;
- det saknas information för att ångra den.

</details>

<details>
<summary>Listan med ändringar är tom?</summary>

RaidProtect läser ändringarna i Discords granskningslogg: den behöver behörigheten ”**Visa granskningslogg**”. Du behöver inte aktivera [loggarna](./logs.md).

</details>

## ♻️ Återställa en säkerhetskopia {#restore}

1. I `/backup`, klicka på ”**Öppna**” bredvid en säkerhetskopia och sedan på ”**Återställ**”.
2. Välj ett [läge](#modes).
3. Läs förhandsvisningen och bekräfta.

<Settings start="backupRestore" />

### Vilket läge ska du välja? {#modes}

| Läge | Återskapar det som saknas | Sätter tillbaka det som ändrats | Raderar det som är nytt |
| --- | :---: | :---: | :---: |
| **Återskapa det som saknas** | ✅ | ❌ | ❌ |
| **Återskapa och återställ** | ✅ | ✅ | ❌ |
| **Ersätt servern** | ✅ | ✅ | ✅ |

Är du osäker, behåll ”**Återskapa och återställ**”: ingenting raderas.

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
| Det är rollen för en bot eller för boosts | Inget: bara Discord kan skapa om den. |

RaidProtect raderar aldrig sina egna roller, och inte heller regelkanalen och uppdateringskanalen på en communityserver.

</details>

<details>
<summary>Förhandsvisningen nämner farliga behörigheter?</summary>

En roll kommer att få känsliga behörigheter, ibland till och med **alla medlemmar på servern** (@everyone). Fortsätt bara om du vet var de kommer ifrån.

</details>

<details>
<summary>En emoji eller en bild kom inte tillbaka?</summary>

RaidProtect kopierar inte bilderna. De kommer tillbaka så länge Discord behåller originalfilen. Annars säger resultatet det.

</details>

## ⏳ Under åtgärden {#progress}

RaidProtect gör ändringarna en i taget. Du kan stänga meddelandet: allt fortsätter, och sammanfattningen kommer i [RaidProtects loggar](./moderation.mdx#logs). Du kan också avbryta, men det som redan är gjort blir kvar.

<details>
<summary>Varför startar det inte direkt?</summary>

Bara en åtgärd körs åt gången per server, och en kö delas av alla servrar. En server som redan har gjort många ändringar den senaste timmen får också vänta lite: skärmen anger starttiden, och allt startar utan att du gör något. [Premium](/sv/premium)-servrar går före och går snabbare.

</details>

<details>
<summary>Det finns misslyckanden i resultatet?</summary>

Resultatet anger orsaken till varje misslyckande. Åtgärda det som blockerar och starta sedan om förhandsvisningen: den visar bara det som återstår.

</details>

### Dina RaidProtect-inställningar följer med {#rewire}

Raderades och skapades en loggkanal eller en jail-roll om? RaidProtect använder den nya versionen, utan att du ställer in något. Enda undantaget: om [captchans](./captcha.md) kanal hade försvunnit, aktivera captchan igen i `/settings`.

## 🔐 Vem kan återställa? {#access}

Som standard kan **bara serverns ägare** återställa, gå tillbaka eller radera en säkerhetskopia. Ägaren kan tillåta det för alla administratörer i `/backup` > ”**Vem kan återställa**”.

Administratörer kan alltid skapa en säkerhetskopia och se listan med ändringar.

:::warning
Ett kapat administratörskonto skulle kunna ersätta hela servern. Öppna återställningen bara om du litar på varje administratör.
:::

## 📜 Historik {#history}

Knappen ”**Historik**” i `/backup` visar de 10 senaste återställningarna och återgångarna: vem, när och resultatet. [Serverloggarna](./logs.md) noterar också varje säkerhetskopia som skapas eller raderas.
