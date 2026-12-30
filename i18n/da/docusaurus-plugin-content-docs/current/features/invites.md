---
title: "Discord-invitationer: overblik, grænse og oprydning"
heading: "Invitationer: følg, opret og ryd op i dem"
sidebar_label: Invitationer
description: "Se, hvem der inviterer på din Discord-server, opret skræddersyede invitationer, og hold dig under grænsen på 1.000 med kommandoen /invites."
keywords: ["hvem inviterede hvem", "invitationslinks", "invite tracker", "hvem oprettede invitationen", "tæl invitationer", "slet invitationer"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En Discord-server kan ikke have mere end **1.000 invitationer**: når tallet er nået, kan ingen oprette flere, hverken dine medlemmer eller dine partnere. RaidProtects kommando `/invites` viser dig, hvor din server står, hvem der opretter invitationerne, og hvilke der rent faktisk bruges. Den opretter også invitationer med indstillinger, som Discord ikke tilbyder i sin grænseflade.

<InBrief>

- <BotIcon name="Invite" />**Hvad den bruges til:** følge serverens invitationer, oprette skræddersyede og slette dem, der ikke bruges mere.
- <BotIcon name="Settings" />**Kommandoen:** `/invites`

</InBrief>

<Command name="/invites" />

Kun du ser svaret, og ingen bliver nævnt i det. RaidProtect har også brug for tilladelsen **Administrer server** for at læse invitationerne.

## <BotIcon name="Activity" />Statistik over invitationer {#stats}

Panelet »**Serverens invitationer**« viser serverens antal invitationer ud af 1.000. Når serveren nærmer sig grænsen eller har nået den, gør en boks opmærksom på det og minder om at slette unødvendige invitationer under Serverindstillinger > Invitationer.

<Settings start="invites" />

Nedenunder gennemgår afsnittet »**Statistik**«:

| Statistik | Hvad den viser |
|---|---|
| »**Udløb**« | Andelen af invitationer uden udløb som en måler, antallet af invitationer med og uden udløb og hvor mange der udløber inden for 24 timer. |
| »**Brug**« | Andelen af invitationer, der allerede er brugt, som en måler, det samlede antal anvendelser og antallet af invitationer, der aldrig er brugt. |
| »**Mest brugte**« | De 3 mest brugte invitationer med deres antal anvendelser og deres skaber. Det brugerdefinerede URL vises, så snart det er brugt mindst én gang. |
| »**Største skabere**« | De 3 medlemmer, der har bragt flest folk ind. Hver linje viser begge tal: det, der er rangeret efter, med fed, og det andet i parentes. Knappen ved siden af titlen rangerer enten »**Efter inviterede personer**« *(standard, summen af anvendelserne af deres invitationer)* eller »**Efter invitationer**« oprettet. |

### Diagram over 15 dage {#chart}

Et diagram viser de invitationer, der er oprettet hver dag de seneste 15 dage, med totalen, perioden og dagen med toppen. Det læses fra Discords auditlog, så invitationer, der siden er slettet, tæller også med. Uden tilladelsen **Se auditlog** kan RaidProtect kun se de invitationer, der stadig er aktive, og diagrammet angiver det.

:::tip
Mange invitationer uden udløb, som aldrig er brugt? Det er dem, der fylder grænsen op. Slet dem under Serverindstillinger > Invitationer, og opret hellere invitationer, der udløber. Den [automatiske grænse](#auto-limit) <PremiumTag /> klarer det for dig.
:::

## <BotIcon name="Invite" />Opret en invitation {#create}

Knappen »**Opret invitation**« ved siden af panelets titel åbner en editor. Indstil invitationen med menuerne, og klik derefter på »**Opret**«. Knappen er nedtonet, når serveren har nået 1.000 invitationer.

Du skal have tilladelsen **Opret invitation** i den valgte kanal, og det skal RaidProtect også.

| Indstilling | Valg |
|---|---|
| »**Kanal**« | Den kanal, hvor gæsterne ankommer: tekst-, opslags-, tale-, scene-, forum- eller mediekanal. |
| »**Udløb**« | 30 minutter, 1 time, 6 timer, 12 timer, 1 dag, 7 dage *(standard)* eller Aldrig, eller »**Tilpasset**«: en varighed fra 1 minut til 7 dage, for eksempel `2h30m` eller `3d`. |
| »**Maks. antal anvendelser**« | Ingen grænse *(standard)*, 1, 5, 10, 25, 50 eller 100 anvendelser, eller »**Tilpasset**«: et tal fra 1 til 100. |
| »**Roller givet ved ankomst**« | De roller, et medlem får, når vedkommende tilslutter sig via denne invitation. |
| »**Midlertidigt medlemskab**« | Når det er aktiveret, smides et medlem, der er kommet via denne invitation, ud, når vedkommende afbryder forbindelsen, medmindre vedkommende har fået en rolle i mellemtiden. |
| »**Brugerliste**« | Valgfri: kun disse brugere kan bruge invitationen. Den udfyldes, når du klikker på »**Opret**«. |

**Brugerliste:** i vinduet, der åbnes ved oprettelsen, indsætter du [ID'er](../guides/id.mdx) adskilt af kommaer eller vedhæfter en `.csv`- eller `.txt`-fil med ét ID pr. linje, også for brugere, der ikke er på serveren. Lad feltet stå tomt, så alle kan bruge den. Discord anvender listen i baggrunden: det kan tage et øjeblik, før den virker.

Når invitationen er oprettet, opsummerer RaidProtect dens indstillinger: kanal, udløb, anvendelser, roller og brugerliste.

:::warning Afviste roller
En invitation giver aldrig en rolle med en [følsom tilladelse](/learn/discord-permissions) (administrator, administration, moderering osv.), heller ikke når det er ejeren, der opretter den: [sikkerhedsauditten](./audit.md) ville straks advare om en sådan invitation. Editoren afviser rollen og nævner de tilladelser, der er årsagen.
:::

## <BotIcon name="Filter" />Automatisk grænse <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Den automatiske grænse holder serveren under Discords 1.000 invitationer. Et medlem, der vil have en ven ind i sin talekanal, dit team eller dine partnere kan altid oprette en invitation, uden at nogen behøver rydde op.

I panelet for `/invites` vælger du grænsen i menuen i afsnittet »**Automatisk grænse**«: »**Deaktiveret**« *(standard)*, højst 999, 990 eller 950 invitationer.

Over grænsen sletter hver ny invitation en gammel, uanset om den er oprettet med `/invites`, fra Discord eller af en anden bot:

- **De ældste og mindst brugte forsvinder først.** En invitation på 300 dage, som aldrig er brugt, forsvinder langt før en invitation på samme alder, der er brugt 50 gange.
- **Slettes aldrig:** det brugerdefinerede URL, en invitation på under en dag, RaidProtects invitation til din server og den, der lige er oprettet.

Hver sletning bliver noteret i Discords auditlog. Hvis du har en [log](./logs.md)kanal for serveren, opsummerer RaidProtect hver kørsel der: de slettede invitationer og hvor mange der stadig ligger over grænsen, fordi der ikke var invitationer gamle nok.

Overskrider serveren allerede den valgte grænse? Panelet viser det: ved næste oprettelse sletter RaidProtect de ældste og mindst brugte for at komme tilbage under den. Uden tilladelsen **Administrer server** kan den ikke slette nogen invitation, og panelet melder det.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Anti-spam for invitationer {#antispam}

Opretter et medlem mange invitationer på kort tid? Anti-spam kan tage sig af det. Indstillingen åbnes fra `/invites` eller fra anti-spam i `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Et medlem, der opretter for mange invitationer på kort tid, bliver sanktioneret, og de invitationer, vedkommende lige har oprettet i træk, bliver slettet.

</FeatureCard>

## <BotIcon name="Trash" />Prune af invitationer <span className="badge-experiment">Eksperiment</span> {#prune}

Prune er en stor oprydning af invitationer. Den testes på nogle få servere. Knappen »**Prune**« under panelet sletter på én gang de invitationer, der opfylder **alle** de valgte betingelser:

| Betingelse | Hvad den udvælger |
|---|---|
| »**Invitationens skaber**« | »**Har forladt serveren**«, »**Uden nogen rolle**« eller »**Uden nogen rolle fra en liste**«: vælg så rollerne. Som standard »**Uanset skaber**«. |
| »**Invitationens kanal**« | Kun invitationer til denne kanal. |
| »**Aldrig brugt**« | Invitationer, der aldrig er brugt. |
| »**Uden udløb**« | Invitationer, der aldrig udløber. |
| »**Midlertidigt medlemskab**« | Invitationer med midlertidigt medlemskab. |
| »**Alder og brug**« | Invitationer, der er ældre end et antal dage, eller som er brugt mere end et antal gange. |

»**Forhåndsvisning**« tæller de berørte invitationer og viser nogle af dem med deres skaber, deres anvendelser og deres kanal. Intet slettes, før du klikker på »**Slet N invitationer**«. Sletningen fortsætter, selv om du lukker beskeden: opsummeringen kommer i beskeden og i serverens logs. Det brugerdefinerede URL slettes aldrig.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Hyppighed | Én prune om ugen | Én prune om dagen |
| Invitationer pr. prune | Højst 100: de mindst brugte, derefter de ældste | Ingen grænse |

## Ofte stillede spørgsmål {#faq}

### Hvor mange invitationer kan en Discord-server have?

Højst 1.000. Kør `/invites` for at se, hvor mange din server allerede har, og hvor mange der aldrig er brugt.

### Hvordan ser jeg, hvem der inviterer flest på en Discord-server?

Kør `/invites`, og se på »**Største skabere**«: afsnittet viser de 3 medlemmer, der har bragt flest folk ind. Du kan også rangere dem efter antal oprettede invitationer.

### Hvordan opretter jeg en Discord-invitation, der giver en rolle?

I `/invites` skal du klikke på »**Opret invitation**«, vælge rollerne i »**Roller givet ved ankomst**« og derefter klikke på »**Opret**«. Roller med en følsom tilladelse afvises.

### Hvordan sletter jeg unødvendige Discord-invitationer?

I hånden under Serverindstillinger > Invitationer. Med [Premium](/premium) sletter den [automatiske grænse](#auto-limit) de ældste og mindst brugte, når serveren overskrider det valgte antal.

### Hvad sker der, når en server når 1.000 invitationer?

Discord afviser enhver ny invitation: hverken dine medlemmer, dit team eller dine partnere kan oprette flere, før du har slettet nogle. `/invites` advarer dig, når grænsen nærmer sig. Slet unødvendige invitationer under Serverindstillinger > Invitationer, eller aktivér den [automatiske grænse](#auto-limit), så du aldrig når den igen.

### Hvorfor viser diagrammet ikke slettede invitationer?

RaidProtect læser dem i Discords auditlog, hvilket kræver tilladelsen **Se auditlog**. Uden den tælles kun de invitationer, der stadig er aktive.

### Kan man forbeholde en invitation bestemte personer?

Ja: ved oprettelsen udfylder du brugerlisten med deres ID'er eller vedhæfter en fil. Kun disse brugere kan tilslutte sig med denne invitation.

### Forbliver et bandlyst medlems invitationer aktive?

Ja, så længe ingen sletter dem: de bliver ved med at bringe folk ind. RaidProtect kan [slette invitationerne fra et sanktioneret medlem](./sanctions.mdx#delete-invites), efter anmodning eller, med Premium, efter hver sanktion, du vælger.

### Hvordan kontrollerer jeg en invitation fra en anden server?

Brug [`/inviteinfo`](./utilities.mdx#inviteinfo): kommandoen analyserer en invitation, før du klikker på den.
