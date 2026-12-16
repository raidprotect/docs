---
title: Invitationer
description: "RaidProtects kommando /invites viser din Discord-servers invitationer set i forhold til grænsen på 1.000 med statistik, opretter avancerede invitationer og holder serveren under grænsen."
---

Discord tillader ikke mere end **1.000 invitationer** pr. server: når tallet er nået, kan ingen oprette flere, hverken dine medlemmer eller dine partnere. Kommandoen `/invites` viser dig, hvor din server står, hvem der opretter invitationerne, og hvilke der rent faktisk bruges, og opretter invitationer med indstillinger, som Discord ikke tilbyder i sin grænseflade.

Brug kommandoen: ```/invites```

Svaret er skjult: kun du kan se det, og intet i det omtaler nogen. Kommandoen kræver som standard tilladelsen **Administrer server**, og RaidProtect har også brug for den for at læse invitationerne.

## 📊 Statistik over invitationer {#stats}

Panelet »**Serverens invitationer**« viser serverens antal invitationer ud af 1.000. Når serveren nærmer sig grænsen eller har nået den, gør en boks opmærksom på det og minder om at slette unødvendige invitationer under Serverindstillinger > Invitationer.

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
Mange invitationer uden udløb, som aldrig er brugt? Det er dem, der fylder grænsen op. Slet dem under Serverindstillinger > Invitationer, og opret hellere invitationer, der udløber. Den [automatiske grænse](#auto-limit) klarer det for dig.
:::

## ➕ Opret en invitation {#create}

Knappen »**Opret en invitation**« ved siden af panelets titel åbner en editor. Indstil invitationen med menuerne, og klik derefter på »**Opret**«.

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
En invitation giver aldrig en rolle med en følsom tilladelse (administrator, administration, moderering osv.), heller ikke når det er ejeren, der opretter den: [sikkerhedsauditten](./audit.md) ville straks advare om en sådan invitation. Editoren afviser rollen og nævner de tilladelser, der er årsagen.
:::

:::info
For at oprette en invitation skal du have tilladelsen **Opret invitation** i den valgte kanal, og det skal RaidProtect også. Knappen er nedtonet, når serveren har nået 1.000 invitationer.
:::

## 🔢 Automatisk grænse <span className="badge-premium">Premium</span> {#auto-limit}

Når de 1.000 invitationer er nået, kan ingen oprette flere: hverken medlemmet, der vil have en ven med i sin talekanal, eller dit team eller dine partnere. Den automatiske grænse holder serveren under Discords 1.000: alle kan altid oprette en invitation, når de har brug for det, uden at nogen skal rydde op.

I panelet for `/invites` vælger du grænsen i menuen i afsnittet »**Automatisk grænse**«: »**Deaktiveret**« *(standard)*, højst 999, 990 eller 950 invitationer.

Over grænsen sletter hver ny invitation en gammel, uanset om den er oprettet med `/invites`, fra Discord eller af en anden bot:

- **de ældste og de mindst brugte forsvinder først.** En invitation på 300 dage, der aldrig er brugt, forsvinder længe før en invitation af samme alder, der er brugt 50 gange.
- **slettes aldrig:** det brugerdefinerede URL, en invitation på under en dag, RaidProtects invitation til din server og den, der lige er oprettet.

Hver sletning bliver noteret i Discords auditlog. Hvis du har en [log](./logs.md)kanal for serveren, opsummerer RaidProtect hver kørsel der: de slettede invitationer og hvor mange der stadig ligger over grænsen, fordi der ikke var invitationer gamle nok.

:::tip
Overskrider serveren allerede den valgte grænse? Panelet angiver det: ved næste oprettelse sletter RaidProtect de ældste og mindst brugte for at komme tilbage under den.
:::

:::warning
Uden tilladelsen **Administrer server** kan RaidProtect ikke slette nogen invitation, og panelet melder det.
:::

## 🛡️ Anti-spam for invitationer {#antispam}

Et medlem, der opretter for mange invitationer på kort tid, sanktioneres, og invitationerne fra udbruddet slettes. Indstillingen åbnes fra `/invites` eller fra antispam i `/settings`: se [Anti-spam for invitationer](./anti-spam.mdx#invites).

## 🧹 Prune af invitationer <span className="badge-experiment">Eksperiment</span> {#prune}

Prune er i test på nogle få servere. Knappen »**Prune**« under panelet sletter på én gang de invitationer, der opfylder **alle** de valgte betingelser:

| Betingelse | Hvad den udvælger |
|---|---|
| »**Invitationens skaber**« | »**Har forladt serveren**«, »**Uden nogen rolle**« eller »**Uden nogen rolle fra en liste**«: vælg så rollerne. Som standard »**Uanset skaber**«. |
| »**Invitationens kanal**« | Kun invitationer til denne kanal. |
| »**Aldrig brugt**« | Invitationer, der aldrig er brugt. |
| »**Uden udløb**« | Invitationer, der aldrig udløber. |
| »**Midlertidigt medlemskab**« | Invitationer med midlertidigt medlemskab. |
| »**Alder og brug**« | Invitationer, der er ældre end et antal dage, eller som er brugt mere end et antal gange. |

»**Forhåndsvisning**« tæller de berørte invitationer og viser nogle af dem med deres skaber, deres anvendelser og deres kanal. Intet slettes, før du klikker på »**Slet N invitationer**«. Sletningen fortsætter, selv om du lukker beskeden: opsummeringen kommer i beskeden og i serverens logs. Det brugerdefinerede URL slettes aldrig.

| | Gratis | <span className="badge-premium">Premium</span> |
|---|---|---|
| Hyppighed | Én prune om ugen | Én prune om dagen |
| Invitationer pr. prune | Højst 100: de mindst brugte, derefter de ældste | Ingen grænse |

## Ofte stillede spørgsmål {#faq}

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
