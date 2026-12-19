---
title: Säkerhetskopior
description: "RaidProtects säkerhetskopior sparar strukturen på din Discord-server (kanaler, roller, behörigheter, inställningar, emojis) och återställer den med några klick efter en raid eller ett misstag."
---

En **säkerhetskopia** sparar strukturen på din server vid en viss tidpunkt: kategorier, kanaler, roller, kanalernas behörigheter, serverns inställningar, emojis, stickers och ljud. Efter en raid, ett kapat teamkonto eller ett misstag återställer du den från Discord: RaidProtect skapar om det som saknas, eller sätter tillbaka hela servern som den var.

## ⚙️ Öppna säkerhetskopiorna {#open}

1. Kör kommandot `/backup`, eller [kommandot `/settings`](../setup.md#settings) och sedan fliken ”**Verktyg**”.
2. I `/settings`, klicka på ”**Konfigurera**” bredvid ”**Säkerhetskopior**”.

Menyn listar serverns säkerhetskopior, med namn, datum, antal kanaler och roller, ID (till exempel `b_4J3`) och personen som skapade den. En ikon visas efter namnet på en säkerhetskopia när servern har ändrats sedan dess. Menyn visar också [vem som kan återställa](#access) och [återställningshistoriken](#history).

Att skapa och byta namn på en säkerhetskopia kräver behörigheten ”**Administratör**”. Att radera den är förbehållet dem som kan [återställa](#access) den.

## 💾 Skapa en säkerhetskopia {#create}

1. I `/backup`, klicka på ”**Skapa**”.
2. Ge den ett namn, eller lämna fältet tomt så heter den ”Säkerhetskopia”: datumet visas alltid bredvid.

En säkerhetskopia sparas tills du raderar den.

**Gränser:** 1 säkerhetskopia utan Premium, 5 med [Premium](/sv/premium). När gränsen är nådd raderar du en säkerhetskopia för att kunna skapa en ny.

| Sparas i en säkerhetskopia | Sparas inte |
| --- | --- |
| Kategorier och kanaler, med sina behörigheter (overrides) | Meddelanden |
| Roller, med sina behörigheter och sin ordning | Medlemmar och deras roller |
| Serverns inställningar (namn, aviseringar, systemkanaler…) | Serverns ägarskap |
| Emojis, stickers och ljud | Filer som Discord inte längre sparar |

RaidProtect kopierar inte bilderna: en emoji, en sticker, ett ljud eller serverns ikon kommer tillbaka så länge Discord sparar originalfilen. Annars säger återställningens resultat det.

## 🔎 Detaljerna för en säkerhetskopia {#card}

Klicka på ”**Öppna**” bredvid en säkerhetskopia för att se dess datum, personen som skapade den och innehållet (kategorier, kanaler, roller).

Delen ”**Från den här säkerhetskopian**” räknar vad som har ändrats på servern sedan dess: kanaler och roller som skapats, raderats eller ändrats, ändrade serverinställningar, ändrad ordning på kanaler eller roller, ändrade emojis, stickers och ljud.

Tre knappar:

- ”**Återställ**” öppnar [förhandsvisningen av återställningen](#restore), i läget ”**Återskapa och återställ**”. En medlem som inte kan återställa ser varför ovanför säkerhetskopian, och knappen är gråtonad.
- ”**Byt namn**” ändrar namnet.
- ”**Radera**” tar bort den, efter bekräftelse. En raderad säkerhetskopia går inte att få tillbaka. Bara de som kan återställa har den här knappen.

## ♻️ Återställa en säkerhetskopia {#restore}

En återställning börjar alltid med en **förhandsvisning**: RaidProtect jämför servern med säkerhetskopian och listar vad den tänker göra, utan att ändra något.

### Tre lägen {#modes}

Välj läge i förhandsvisningens meny ”**Läge**”:

| Läge | Vad RaidProtect gör |
| --- | --- |
| **Skapa om det som saknas** | Skapar om raderade kategorier, kanaler, roller, emojis, stickers och ljud. Inget raderas eller byter namn: det som skapats sedan säkerhetskopian behålls. |
| **Återskapa och återställ** | Skapar om det som saknas och återställer det som finns som det var i säkerhetskopian: namn, behörigheter, ordningen på kanaler och roller, serverns inställningar. Inget raderas. |
| **Ersätt servern** | Anpassar servern efter säkerhetskopian: skapar om det som saknas, återställer det som ändrats, raderar det som skapats sedan dess och återställer ordningen på kanaler och roller. Serverns ikon, banner och bilder kommer också tillbaka. |

För att ersätta servern skriver du av dess namn och klickar sedan på ”**Bekräfta**”, eller på ”**Behåll servern som den är**” för att avstå.

:::danger
En ersättning kan inte ångras. En raderad kanal förlorar sina meddelanden, och en raderad roll tas bort från sina medlemmar.
:::

### Återställa bara en del {#partial}

I förhandsvisningen begränsar menyn ”**Objekt**” återställningen till de roller, kanaler och kategorier du väljer. En kanal tar med sig sin kategori. Resten av servern berörs inte.

Emojis, stickers, ljud och serverns bilder kommer bara tillbaka med en fullständig återställning.

### Vad förhandsvisningen varnar för {#blocked}

Innan något startas säger förhandsvisningen vad som inte kan göras:

- en roll som ligger över RaidProtects roll kan varken skapas om, ändras eller raderas. Flytta upp RaidProtects roll och klicka sedan på ”**Uppdatera**”;
- en roll som ligger över din högsta roll kan du varken skapa om, ändra eller radera. Serverns ägare, eller en medlem som ligger högre, kan göra det;
- RaidProtects roller behåller sina nuvarande behörigheter och raderas aldrig;
- rollen för en bot, en integration eller boosts skapas inte om: bara Discord skapar den;
- en communityserver behåller alltid sin regelkanal och sin kanal för uppdateringar;
- RaidProtect ger inte en behörighet som den inte själv har, och tar inte bort en behörighet som den inte har;
- om kanaler ställer in ”**Hantera behörigheter**” i sina overrides behöver RaidProtect behörigheten ”**Administratör**”: Discord låter bara en administratör göra det. Ge den till RaidProtects roll i Serverinställningar > Roller och kör sedan förhandsvisningen igen.

Förhandsvisningen varnar också när en roll som skapas om eller ändras kommer att få farliga behörigheter, och särskilt när det är **alla medlemmar på servern** (@everyone) som får dem. Fortsätt bara om du vet var behörigheterna kommer ifrån.

Den säger också när en återskapad kanal blir tom, och vilka av RaidProtects inställningar som följer med det som skapas om.

### RaidProtects inställningar följer med {#rewire}

När en kanal eller roll som RaidProtect använder skapas om flyttas inställningen som pekade på den till den återskapade versionen: jail-rollen eller mute-rollen för [sanktioner](./sanctions.mdx), kanalerna för [loggarna](./logs.md), kanalen och rollen för [captchan](./captcha.md), roller och kanaler som [anti-spam](./anti-spam.mdx) och [automod](./automod.md) ignorerar, och andra. Resultatet anger hur många inställningar som följde med.

Om captchans kanal hade försvunnit stängdes captchan av: aktivera den igen i `/settings`.

### Under återställningen {#progress}

RaidProtect gör ungefär en ändring per sekund, steg för steg: roller, kategorier och kanaler, kanalernas behörigheter, ordning, serverns inställningar, sedan emojis, stickers och ljud. Återställningen fortsätter om du stänger meddelandet. Sammanfattningen kommer i meddelandet (inom 14 minuter) och i kanalen för [RaidProtect-loggar](./moderation.mdx#logs), med detaljer om vad som gjordes: roller och kanaler som skapats om, återställts eller raderats, återställd ordning…

- ”**Avbryt återställningen**” stoppar den. Det som redan är gjort blir kvar.
- Bara en återställning åt gången per server.
- Återställningarna går genom en gemensam kö, där Premium-servrar går före.
- Utan Premium, en återställning var 10:e minut. Med [Premium](/sv/premium) ingen väntan.

Om Discord nekar flera ändringar i rad (till exempel en behörighet som tagits från RaidProtect) stoppas återställningen. Resultatet listar misslyckandena och orsaken: åtgärda det som blockerar och starta sedan förhandsvisningen igen för att se vad som återstår.

## 🔐 Vem kan återställa {#access}

En återställning skapar, ändrar eller raderar kanaler och roller. Som standard kan **bara serverns ägare** starta en.

Ägaren kan öppna det för administratörerna via ”**Vem kan återställa**”, i `/backup`:

| Val | Vem återställer |
| --- | --- |
| **Bara ägaren** | Ingen annan än ägaren. Det är standardinställningen. |
| **Administratörer** | Ägaren och alla serverns administratörer. |

:::warning
Ett kapat administratörskonto skulle kunna ersätta servern med en säkerhetskopia. Öppna bara återställningen för administratörer du litar på.
:::

De som kan återställa en säkerhetskopia är också de enda som kan radera den.

## 📜 Återställningshistorik {#history}

Knappen ”**Historik**” i `/backup` visar serverns 10 senaste återställningar, från den senaste till den äldsta: säkerhetskopian och läget som användes, antalet ändringar och misslyckanden, personen som startade den och när.

Varje återställning har ett ID (till exempel `r_8KQ2ZD`), som återkommer som orsak till ändringarna i Discords granskningslogg.

[Serverloggarna](./logs.md) noterar varje säkerhetskopia som skapas eller raderas. Återställningar hamnar i kanalen för [RaidProtect-loggar](./moderation.mdx#logs).
