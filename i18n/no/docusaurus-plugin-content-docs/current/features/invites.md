---
title: "Discord-invitasjoner: oversikt, grense og opprydding"
heading: "Invitasjoner: følg dem, lag dem og rydd opp"
sidebar_label: Invitasjoner
description: "Se hvem som inviterer til Discord-serveren din, lag skreddersydde invitasjoner og hold deg under grensen på 1 000 med kommandoen /invites."
keywords: ["hvem inviterte hvem", "invitasjonslenker", "invite tracker", "hvem laget invitasjonen", "telle invitasjoner", "slette invitasjoner"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En Discord-server kan ikke ha mer enn **1 000 invitasjoner**: når tallet er nådd, kan ingen opprette flere, verken medlemmene dine eller partnerne dine. Kommandoen `/invites` i RaidProtect viser deg hvor serveren står, hvem som oppretter invitasjonene og hvilke som faktisk brukes. Den oppretter også invitasjoner med innstillinger som Discord ikke tilbyr i sitt grensesnitt.

<InBrief>

- <BotIcon name="Invite" />**Hva den brukes til:** følge med på invitasjonene på serveren, opprette skreddersydde og slette dem som ikke brukes lenger.
- <BotIcon name="Settings" />**Kommandoen:** `/invites`

</InBrief>

<Command name="/invites" />

Bare du ser svaret, og ingen nevnes i det. RaidProtect trenger også tillatelsen **Administrer server** for å lese invitasjonene.

## <BotIcon name="Activity" />Statistikk over invitasjoner {#stats}

Panelet «**Serverinvitasjoner**» viser antall invitasjoner på serveren av 1 000. Når serveren nærmer seg grensen eller har nådd den, varsler en merknad om det og minner deg på å slette unødvendige invitasjoner i Serverinnstillinger > Invitasjoner.

<Settings start="invites" />

Under det går delen «**Statistikk**» nærmere inn på:

| Statistikk | Hva den viser |
|---|---|
| «**Utløp**» | Andelen invitasjoner uten utløp, som et målebånd, antall invitasjoner med og uten utløp, og hvor mange som utløper innen 24 timer. |
| «**Bruk**» | Andelen invitasjoner som allerede er brukt, som et målebånd, totalt antall bruk og antall invitasjoner som aldri er brukt. |
| «**Mest brukte**» | De 3 mest brukte invitasjonene, med antall bruk og oppretteren. Den egendefinerte URL-en vises der så snart den er brukt minst én gang. |
| «**Toppoppretttere**» | De 3 medlemmene som har fått flest folk til serveren. Hver linje viser begge tallene: tallet rangeringen bygger på står med fet skrift, det andre i parentes. Knappen ved siden av tittelen rangerer enten «**Etter inviterte personer**» *(standard, summen av bruken av invitasjonene deres)* eller «**Etter invitasjoner**» opprettet. |

### Graf over 15 dager {#chart}

En graf viser invitasjonene som er opprettet hver dag de siste 15 dagene, med totalen, perioden og dagen med toppen. Den leses fra Discords revisjonslogg, så invitasjoner som er slettet siden, teller også. Uten tillatelsen **Se revisjonsloggen** ser RaidProtect bare invitasjoner som fortsatt er aktive, og grafen sier fra om det.

:::tip
Mange invitasjoner uten utløp som aldri er brukt? Det er de som fyller opp grensen. Slett dem i Serverinnstillinger > Invitasjoner, og lag heller invitasjoner som utløper. Den [automatiske grensen](#auto-limit) <PremiumTag /> gjør dette for deg.
:::

## <BotIcon name="Invite" />Opprett en invitasjon {#create}

Knappen «**Opprett en invitasjon**» ved siden av tittelen på panelet åpner en editor. Still inn invitasjonen med menyene, og klikk deretter på «**Opprett**». Knappen er nedtonet når serveren har nådd 1 000 invitasjoner.

Du trenger tillatelsen **Opprett invitasjon** i den valgte kanalen, og RaidProtect trenger den også.

| Innstilling | Valg |
|---|---|
| «**Kanal**» | Kanalen de inviterte kommer til: tekstkanal, kunngjøringskanal, talekanal, scenekanal, forum eller media. |
| «**Utløp**» | 30 minutter, 1 time, 6 timer, 12 timer, 1 dag, 7 dager *(standard)* eller Aldri, eller «**Egendefinert**»: en varighet fra 1 minutt til 7 dager, for eksempel `2h30m` eller `3d`. |
| «**Maks antall bruk**» | Ingen grense *(standard)*, 1, 5, 10, 25, 50 eller 100 bruk, eller «**Egendefinert**»: et tall fra 1 til 100. |
| «**Roller gitt ved ankomst**» | Rollene et medlem får når det blir med via denne invitasjonen. |
| «**Midlertidig medlemskap**» | Når det er slått på, kastes et medlem som kom via denne invitasjonen ut når det kobler fra, med mindre det har fått en rolle i mellomtiden. |
| «**Brukerliste**» | Valgfri: bare disse brukerne kan bruke invitasjonen. Den fylles ut når du klikker på «**Opprett**». |

**Brukerliste:** i vinduet som åpnes ved opprettelsen limer du inn [ID-er](../guides/id.mdx) adskilt med komma, eller legger ved en `.csv`- eller `.txt`-fil med én ID per linje, også for brukere som ikke er på serveren. La feltet stå tomt for at alle skal kunne bruke den. Discord bruker listen i bakgrunnen: det kan ta litt tid før den virker.

Når invitasjonen er opprettet, oppsummerer RaidProtect innstillingene: kanal, utløp, bruk, roller og brukerliste.

:::warning Avviste roller
En invitasjon gir aldri en rolle med en [sensitiv tillatelse](/learn/discord-permissions) (administrator, administrasjon, moderering …), selv om det er eieren som oppretter den: [sikkerhetsrevisjonen](./audit.md) ville straks varslet om en slik invitasjon. Editoren avviser rollen og nevner tillatelsene det gjelder.
:::

## <BotIcon name="Filter" />Automatisk grense <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Den automatiske grensen holder serveren under Discords grense på 1 000 invitasjoner. Medlemmet som vil hente en venn inn i talekanalen sin, teamet ditt eller partnerne dine kan alltid opprette en invitasjon, uten at noen må rydde opp.

I panelet til `/invites` velger du grensen i menyen i delen «**Automatisk grense**»: «**Deaktivert**» *(standard)*, høyst 999, 990 eller 950 invitasjoner.

Utover grensen sletter hver nye invitasjon en eldre, enten den er opprettet med `/invites`, fra Discord eller av en annen bot:

- **De eldste og minst brukte går først.** En invitasjon på 300 dager som aldri er brukt, går lenge før en invitasjon på samme alder som er brukt 50 ganger.
- **Slettes aldri:** den egendefinerte URL-en, en invitasjon som er yngre enn én dag, RaidProtects invitasjon til serveren din og den som nettopp er opprettet.

Hver sletting føres inn i Discords revisjonslogg. Hvis du har en kanal for serverens [logger](./logs.md), oppsummerer RaidProtect hver runde der: invitasjonene som er slettet, og hvor mange som fortsatt ligger over grensen fordi ingen invitasjoner er gamle nok.

Går serveren allerede over den valgte grensen? Panelet sier fra: ved neste opprettelse sletter RaidProtect de eldste og minst brukte for å komme tilbake under den. Uten tillatelsen **Administrer server** kan boten ikke slette noen invitasjoner, og panelet sier fra om det.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Antispam for invitasjoner {#antispam}

Oppretter et medlem mange invitasjoner på kort tid? Antispam kan ta seg av det. Innstillingen åpnes fra `/invites` eller fra antispam i `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Et medlem som oppretter for mange invitasjoner på kort tid, sanksjoneres, og invitasjonene medlemmet nettopp har opprettet på rad, slettes.

</FeatureCard>

## <BotIcon name="Trash" />Prune av invitasjoner <span className="badge-experiment">Eksperiment</span> {#prune}

Prune er en stor opprydding av invitasjoner. Den testes på noen få servere. Knappen «**Prune**» under panelet sletter på én gang invitasjonene som oppfyller **alle** de valgte vilkårene:

| Vilkår | Hva det fanger opp |
|---|---|
| «**Invitasjonens oppretter**» | «**Har forlatt serveren**», «**Uten noen rolle**» eller «**Uten noen rolle fra en liste**»: da velger du rollene. Som standard «**Uansett oppretter**». |
| «**Invitasjonens kanal**» | Bare invitasjoner til denne kanalen. |
| «**Aldri brukt**» | Invitasjoner som aldri er brukt. |
| «**Uten utløp**» | Invitasjoner som aldri utløper. |
| «**Midlertidig medlemskap**» | Invitasjoner med midlertidig medlemskap. |
| «**Alder og bruk**» | Invitasjoner som er eldre enn et antall dager, eller brukt mer enn et antall ganger. |

«**Forhåndsvis**» teller invitasjonene det gjelder og viser noen av dem, med oppretteren, bruken og kanalen. Ingenting slettes før du klikker på «**Slett N invitasjoner**». Slettingen fortsetter selv om du lukker meldingen: oppsummeringen kommer i meldingen og i serverens logger. Den egendefinerte URL-en slettes aldri.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Hyppighet | Én prune i uken | Én prune om dagen |
| Invitasjoner per prune | Høyst 100: de minst brukte, deretter de eldste | Ingen grense |

## Ofte stilte spørsmål {#faq}

### Hvor mange invitasjoner kan en Discord-server ha?

Maks 1 000. Skriv `/invites` for å se hvor mange serveren din allerede har, og hvor mange som aldri er brukt.

### Hvordan ser jeg hvem som inviterer flest på en Discord-server?

Skriv `/invites` og se på «**Toppoppretttere**»: delen viser de 3 medlemmene som har fått flest folk til serveren. Du kan også rangere dem etter antall opprettede invitasjoner.

### Hvordan oppretter jeg en Discord-invitasjon som gir en rolle?

I `/invites` klikker du på «**Opprett en invitasjon**», velger rollene i «**Roller gitt ved ankomst**» og klikker deretter på «**Opprett**». Roller med en sensitiv tillatelse avvises.

### Hvordan sletter jeg unødvendige Discord-invitasjoner?

Manuelt, i Serverinnstillinger > Invitasjoner. Med [Premium](/premium) sletter den [automatiske grensen](#auto-limit) de eldste og minst brukte når serveren går over det valgte antallet.

### Hva skjer når en server når 1 000 invitasjoner?

Discord avslår alle nye invitasjoner: verken medlemmene dine, teamet ditt eller partnerne dine kan opprette flere før du har slettet noen. `/invites` varsler deg når grensen nærmer seg. Slett unødvendige invitasjoner i Serverinnstillinger > Invitasjoner, eller slå på den [automatiske grensen](#auto-limit) så du aldri når den.

### Hvorfor viser ikke grafen slettede invitasjoner?

RaidProtect leser dem fra Discords revisjonslogg, noe som krever tillatelsen **Se revisjonsloggen**. Uten den telles bare invitasjoner som fortsatt er aktive.

### Kan jeg reservere en invitasjon for bestemte personer?

Ja: ved opprettelsen fyller du ut brukerlisten med ID-ene deres, eller legger ved en fil. Bare disse brukerne kan bli med via denne invitasjonen.

### Forblir invitasjonene til et utestengt medlem aktive?

Ja, så lenge ingen sletter dem: de fortsetter å hente inn folk. RaidProtect kan [slette invitasjonene til et sanksjonert medlem](./sanctions.mdx#delete-invites), på forespørsel eller, med Premium, etter hver sanksjon du velger.

### Hvordan sjekker jeg en invitasjon fra en annen server?

Bruk [`/inviteinfo`](./utilities.mdx#inviteinfo): kommandoen analyserer en invitasjon før du klikker på den.
