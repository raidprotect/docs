---
title: "Discord-sikkerhedskopi af server: opret og gendan"
heading: "Sikkerhedskopier: gendan din server efter et problem"
sidebar_label: Sikkerhedskopier
description: "Tag en sikkerhedskopi af din Discord-server, gendan den efter et raid, og fortryd et medlems ændringer med få klik. Kanaler, roller og indstillinger."
keywords: ["backup", "gendan server", "gendan slettet kanal", "slettede kanaler", "nuke", "server ødelagt", "ondsindet moderator", "kopiér server", "fortryd"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Et raid, en [kapret staff-konto](/learn/hacked-account) eller en fejl? Med RaidProtects sikkerhedskopi sætter du din Discord-server tilbage, som den var, uden at gøre alt om i hånden.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Hvad den bruges til:** at få dine kanaler, roller og deres tilladelser tilbage efter et raid eller en fejl.
- <BotIcon name="Time" />**Som standard:** en automatisk sikkerhedskopi lader dig gå 2 dage tilbage. Den starter ved din første `/backup`.
- <BotIcon name="Settings" />**Hvor du finder den:** `/backup`, eller <SettingsPath to={['Værktøjer', 'Sikkerhedskopier']} />

</InBrief>

| Din situation | Hvad du skal gøre |
| --- | --- |
| Et medlem har [ødelagt alt](/learn/discord-nuke), eller en kanal er slettet ved en fejl | [Gå tilbage](#undo): kun de valgte ændringer fortrydes. |
| Hele serveren er ramt | [Gendan en sikkerhedskopi](#restore): serveren vender tilbage til tilstanden på en bestemt dag. |
| Du forbereder en stor ændring | [Opret en sikkerhedskopi](#create), før du går i gang. |

## <BotIcon name="Info" />Hvordan virker den? {#working}

RaidProtect gemmer to ting for dig:

- **Serverens tilstand** for 2 dage siden: det er den [automatiske sikkerhedskopi](#automatic). Den starter ved din første `/backup`.
- **Hver ændring siden da**, med ophavsmand og dato: det er det, der gør det muligt at [gå tilbage](#undo). Intet at aktivere.

Du kan tilføje dine egne sikkerhedskopier. RaidProtect gendanner aldrig noget af sig selv: en **forhåndsvisning** viser, hvad der kommer til at ændre sig, og intet rykker sig, før du har bekræftet.

<Command name="/backup" />

Det hele foregår i denne kommando. Klik på knapperne for at prøve:

<Settings start="backup" />

## <BotIcon name="Backup" />Opret en sikkerhedskopi {#create}

1. Klik på »**Opret**« i `/backup`.
2. Giv den et navn, og send.

Den gemmes, indtil du sletter den. Du har ret til **1 sikkerhedskopi**, eller **5** med <PremiumTag />.

| Gemt | Ikke gemt |
| --- | --- |
| Kategorier, kanaler og deres tilladelser | Beskederne |
| Roller, deres tilladelser og deres rækkefølge | Medlemmerne og deres roller |
| Serverindstillinger | |
| Emojis, stickers og lyde | |

### Detaljer om en sikkerhedskopi {#card}

Klik på »**Åbn**« for at se, hvad en sikkerhedskopi indeholder, og hvad der er ændret på serveren siden da. Menuen »**…**« bruger du til at omdøbe eller slette den.

## <BotIcon name="Time" />Den automatiske sikkerhedskopi {#automatic}

Der er én pr. server. Den rykker frem hver dag, så du altid har en frisk tilstand ved hånden, selv om du aldrig har oprettet en sikkerhedskopi.

**Åbn `/backup` én gang lige nu**: det er det, der starter den.

| | Uden Premium | <PremiumTag /> |
| --- | --- | --- |
| Du kan gå tilbage til | 2 dage | 30 dage |

- Den tæller ikke med i din grænse for sikkerhedskopier.
- Hvis RaidProtect bliver smidt ud under et raid, finder du den igen, når du inviterer botten på ny. Det virker kun, hvis `/backup` allerede har været åbnet én gang.
- Åbnes den først efter et raid, viser den stadig serveren fra før ændringerne de seneste 2 dage (30 med Premium).

<details>
<summary>Hvorfor viser menuen »Under forberedelse«?</summary>

RaidProtect læser din server, lige efter at `/backup` er blevet åbnet for første gang. Vent et øjeblik, og åbn så menuen igen.

</details>

## <BotIcon name="Rollback" />Gå tilbage {#undo}

Når du går tilbage, fortrydes **kun de ændringer, du vælger**. Resten af serveren rører sig ikke.

1. Åbn den »**Automatisk sikkerhedskopi**« i `/backup`.
2. Filtrer om nødvendigt efter medlem, periode eller type, og klik derefter på »**Se ændringerne**«.
3. Markér de ændringer, der skal fortrydes. Med et filter er de allerede markeret.
4. Klik på »**Se forhåndsvisningen**« for at kontrollere, hvad der kommer til at ændre sig.
5. Klik på »**Gå tilbage**«.

<Settings start="backupAuto" />

### Efter en kapret konto {#undo-member}

1. **Fjern medlemmets tilladelser, eller udeluk medlemmet.** Ellers kan medlemmet begynde forfra, mens RaidProtect reparerer.
2. Vælg medlemmets konto under »**Filtrer efter medlem**«.
3. Angiv under »**Filtrer efter periode**«, hvornår det hele begyndte.

Alt, hvad medlemmet har ændret siden da, er allerede afkrydset: du skal bare tjekke forhåndsvisningen.

### Filtrene {#undo-filters}

De tre filtre kan kombineres. Til en præcis periode klikker du på »**Vælg datoer…**« og skriver for eksempel `14/12 18:00` eller `2026-12-14 18:00`.

Når du går tilbage, fortrydes der **højst 500 ændringer**. Ud over det starter du en ny omgang eller [gendanner en sikkerhedskopi](#restore).

### Hvad der kan fortrydes {#undo-kinds}

| Kan fortrydes | Kan ikke fortrydes |
| --- | --- |
| Oprettede, slettede eller ændrede kanaler, kategorier og roller | Slettede beskeder |
| Serverindstillinger | Smidte ud eller udelukkede medlemmer |
| Emojis, stickers, lyde, webhooks og begivenheder | Fjernede bots og integrationer |
| Roller givet til eller fjernet fra et medlem, kaldenavne | Slettede invitationer, tråde og AutoMod-regler |
| Tilføjede bots, invitationer, tråde og AutoMod-regler | |

:::warning
En genoprettet kanal kommer tilbage **uden sine beskeder**. En genoprettet [webhook](/learn/discord-webhook) skifter adresse: erstat den gamle overalt, hvor du brugte den.
:::

<details>
<summary>Mangler en markeret ændring i forhåndsvisningen?</summary>

Forhåndsvisningen siger, hvor mange ændringer der er udeladt, og hvorfor:

- serveren er allerede, som den var;
- den ændrede kanal eller rolle findes ikke længere: afkryds også dens sletning for at få den tilbage;
- rollen står over RaidProtects: flyt RaidProtects rolle op, og klik derefter på »**Opdatér**«;
- der mangler oplysninger til at fortryde den.

</details>

<details>
<summary>Er listen over ændringer tom?</summary>

RaidProtect læser ændringerne i Discords auditlog: botten skal have tilladelsen »**Se auditlog**«. Du behøver ikke aktivere [logs](./logs.md).

</details>

## <BotIcon name="Refresh" />Gendan en sikkerhedskopi {#restore}

1. Klik i `/backup` på »**Åbn**« ud for en sikkerhedskopi og derefter på »**Gendan**«.
2. Vælg en [tilstand](#modes).
3. Læs forhåndsvisningen, og bekræft.

<Settings start="backupRestore" />

### Hvilken tilstand skal jeg vælge? {#modes}

| Tilstand | Genopretter det, der mangler | Sætter det ændrede tilbage | Sletter det, der er nyt |
| --- | :---: | :---: | :---: |
| **Genopret det, der mangler** | Ja | Nej | Nej |
| **Genopret og sæt tilbage** | Ja | Ja | Nej |
| **Erstat serveren** | Ja | Ja | Ja |

Er du i tvivl, så behold »**Genopret og sæt tilbage**«: intet slettes.

:::danger
»**Erstat serveren**« kan ikke fortrydes. En slettet kanal mister sine beskeder, og en slettet rolle fjernes fra sine medlemmer. RaidProtect beder dig derfor skrive serverens navn af, før det går i gang.
:::

### Gendan kun en del {#partial}

I forhåndsvisningen kan du i menuen »**Elementer**« vælge kun bestemte roller, kanaler eller kategorier. Serverens emojis, stickers, lyde og billeder kommer kun tilbage ved en fuld gendannelse.

<details>
<summary>Siger forhåndsvisningen, at et element ikke kan gendannes?</summary>

| Hvad der blokerer | Hvad du skal gøre |
| --- | --- |
| Rollen ligger over RaidProtects rolle | Flyt RaidProtects rolle op, og klik derefter på »**Opdatér**«. |
| Rollen ligger over din | Spørg ejeren eller et medlem, der står højere. |
| RaidProtect har ikke den tilladelse, der skal gives tilbage | Giv den til RaidProtects rolle. |
| En kanal indstiller »**Administrer tilladelser**« | Giv RaidProtect tilladelsen »**Administrator**«: det kræver Discord. |
| Det er rollen for en bot eller for boosts | Intet: kun Discord kan genoprette den. |

RaidProtect sletter aldrig sine egne roller, og heller ikke regelkanalen og opdateringskanalen på en fællesskabsserver.

</details>

<details>
<summary>Taler forhåndsvisningen om farlige tilladelser?</summary>

En rolle får følsomme tilladelser, nogle gange endda **alle serverens medlemmer** (`@everyone`). Fortsæt kun, hvis du ved, hvor de kommer fra.

</details>

<details>
<summary>Er en emoji eller et billede ikke kommet tilbage?</summary>

RaidProtect kopierer ikke billeder. De kommer tilbage, så længe Discord beholder den oprindelige fil. Ellers fortæller resultatet det.

</details>

## <BotIcon name="Activity" />Mens handlingen kører {#progress}

RaidProtect foretager ændringerne én ad gangen. Du kan lukke beskeden: alt fortsætter, og resuméet kommer i [RaidProtects logs](./moderation.mdx#logs). Du kan også annullere, men det, der allerede er gjort, forbliver.

<details>
<summary>Hvorfor starter det ikke med det samme?</summary>

Kun én handling kører ad gangen pr. server, og en kø deles mellem alle servere. En server, der allerede har foretaget mange ændringer på en time, venter også lidt: skærmen angiver starttidspunktet, og alt starter uden dig. [Premium](/premium)-servere springer foran i køen og er hurtigere.

</details>

<details>
<summary>Er der fejl i resultatet?</summary>

Resultatet angiver årsagen til hver fejl. Ret det, der blokerer, og start derefter forhåndsvisningen igen: den viser kun det, der er tilbage at gøre.

</details>

### Dine RaidProtect-indstillinger følger med {#rewire}

Er en logkanal eller en jail-rolle blevet slettet og derefter genoprettet? RaidProtect bruger den nye version, uden at du skal indstille noget. Eneste undtagelse: hvis [captchaens](./captcha.md) kanal var forsvundet, skal du aktivere captchaen igen i `/settings`.

## <BotIcon name="Key" />Hvem kan gendanne? {#access}

Som standard kan **kun serverens ejer** gendanne, gå tilbage eller slette en sikkerhedskopi. Ejeren kan tillade det for alle administratorer i `/backup` > »**Hvem kan gendanne**«.

Administratorer kan altid oprette en sikkerhedskopi og se listen over ændringer.

:::warning
En kapret administratorkonto kunne erstatte hele serveren. Åbn kun for gendannelse, hvis du har tillid til hver eneste administrator.
:::

## <BotIcon name="AuditLogs" />Historik {#history}

Knappen »**Historik**« i `/backup` viser de seneste 10 gendannelser og tilbagegange: hvem, hvornår og resultatet. [Serverens logs](./logs.md) noterer også hver sikkerhedskopi, der oprettes eller slettes.

## Ofte stillede spørgsmål {#faq}

### Hvordan får man en slettet Discord-kanal tilbage?

Kør `/backup`, og åbn den »**Automatisk sikkerhedskopi**«. Klik på »**Se ændringerne**«, afkryds kanalens sletning, tjek forhåndsvisningen, og klik derefter på »**Gå tilbage**«. Kanalen genoprettes med sine tilladelser, men uden sine beskeder. Du kan gå 2 dage tilbage, 30 med [Premium](/premium). Som standard kan [kun serverens ejer](#access) gøre det.

### Kan man få beskederne fra en slettet Discord-kanal tilbage?

Nej. En sikkerhedskopi indeholder serverens kanaler, roller, tilladelser og indstillinger, aldrig beskederne. En genoprettet kanal kommer tilbage tom.

### Hvordan laver man en sikkerhedskopi af sin Discord-server?

Kør `/backup`, klik på »**Opret**«, giv sikkerhedskopien et navn, og send. Den gemmes, indtil du sletter den. Derudover opdaterer RaidProtect en automatisk sikkerhedskopi hver dag, så snart du har åbnet `/backup` én gang.

### Hvad skal man gøre, hvis en staff-konto er blevet kapret?

Fjern først medlemmets tilladelser, eller bandlys medlemmet. Åbn derefter den »**Automatisk sikkerhedskopi**« i `/backup`, og filtrer ændringerne på det medlem: du kan [fortryde alt, hvad medlemmet har ændret](#undo-member) uden at røre resten af serveren.

### Er serversikkerhedskopi gratis?

Ja. Du har ret til 1 sikkerhedskopi oprettet af dig, ud over den automatiske sikkerhedskopi, der går 2 dage tilbage. Med [Premium](/premium) får du 5 sikkerhedskopier og 30 dage, og dine handlinger springer foran i køen.
