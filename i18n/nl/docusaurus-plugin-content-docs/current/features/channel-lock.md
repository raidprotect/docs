---
title: "Discord-kanaal vergrendelen: /lock en /unlock"
heading: "Een kanaal of categorie vergrendelen"
sidebar_label: Kanaalvergrendeling
description: "Vergrendel een Discord-kanaal of een hele categorie met /lock: niemand kan er nog schrijven, zo lang als jij kiest of tot /unlock."
keywords: ["typen verbieden", "kanaal op slot", "kanaal sluiten", "lock", "unlock", "alleen lezen"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : voorlopig verborgen */}

Een ruzie die uit de hand loopt, spam, een aankondiging die zichtbaar moet blijven? Met `/lock` vergrendel je een Discord-kanaal: leden kunnen het nog lezen, maar er niet meer in schrijven. Het gaat weer open met `/unlock`, of vanzelf na de duur die je kiest.

<InBrief>

- <BotIcon name="Locking" />**Waarvoor:** voorkomen dat leden in een kanaal of categorie schrijven, zolang het duurt om de rust te herstellen.
- <BotIcon name="Time" />**Standaard:** het kanaal blijft vergrendeld tot `/unlock`, tenzij je een duur opgeeft.
- <BotIcon name="SupportsCommand" />**De commando's:** `/lock` en `/unlock`

</InBrief>

## <BotIcon name="Locking" />Een kanaal vergrendelen {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect haalt bij de rol `@everyone` de machtiging weg om berichten te sturen in het kanaal en in zijn threads.

- **`[#channel]`**: de vermelding of de [ID](../guides/id.mdx) van het kanaal. Zonder kanaal vergrendelen we het kanaal waar je het commando uitvoert.
- **`[duration]`**: het kanaal wordt na deze tijd [vanzelf ontgrendeld](#lock-duration).
- **`[reason]`**: waarom het kanaal is vergrendeld (*chat opruimen*, *belangrijke aankondiging*…).
- **`--silent`**: er wordt niets aangekondigd in het kanaal, alleen jij krijgt de bevestiging.

Het commando accepteert tekst-, aankondigings-, spraak-, forum-, media- en stagekanalen en categorieën, maar geen threads. Eenzelfde kanaal kan maar één keer per 10 minuten worden vergrendeld.

:::warning
`/lock` werkt alleen op `@everyone`. Heeft een rol die iedereen heeft de expliciete machtiging om in dit kanaal te schrijven, dan kunnen zijn leden nog steeds praten: haal die machtiging bij die rol weg.

Voor de rollen van je team is die machtiging juist nuttig: het team houdt het woord tijdens een `/lock`. De [audit](./audit.md) meldt haar niet meer als overbodig.
:::

### Tijdelijke vergrendeling {#lock-duration}

Voeg een `[duration]` toe, bijvoorbeeld `15m`, `1h` of `2d`, en RaidProtect **ontgrendelt het kanaal automatisch**. Daar hoef je niet aan te denken. De duur mag de maximale duur van een sanctie niet overschrijden.

### Een categorie vergrendelen {#lock-category}

Geef een categorie in plaats van het kanaal: al zijn zichtbare kanalen (behalve threads) worden in één keer vergrendeld, en `/unlock` op de categorie ontgrendelt ze samen.

Een kanaal dat al voor schrijven is gesloten (regels, aankondigingen) blijft zoals het is, bij het vergrendelen en bij het ontgrendelen. Verloopt een tijdelijke vergrendeling van een categorie, dan noemt één logregel de categorie en het aantal ontgrendelde kanalen.

## <BotIcon name="Key" />Een kanaal ontgrendelen {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect geeft `@everyone` de machtigingen om berichten te sturen terug zoals ze vóór de vergrendeling waren. Je kunt een `[reason]` opgeven (*gesprek heropend*, *aankondiging afgelopen*…). Met `--silent` wordt er niets aangekondigd in het kanaal.

`/lock` en `/unlock` zijn ook [te gebruiken met een prefix](../guides/prefix.md). Om de machtigingen van het kanaal te wijzigen heeft RaidProtect “**Kanalen beheren**” en “**Rollen beheren**” nodig.

## <BotIcon name="Settings" />Een slotje in de kanaalnaam tonen {#config}

Met deze optie hernoemt `/lock` het kanaal naar `🔒-kanaalnaam` en haalt `/unlock` het slotje weer weg. Je leden zien de status van het kanaal direct in de lijst. De optie staat **standaard uit**.

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Hulpmiddelen**”.
3. Klik op “**Inschakelen**” (of “**Uitschakelen**”) naast “**Kanaalvergrendeling**”.

<Settings start="home:utilities" />

Het hernoemen vereist de machtiging “**Kanalen beheren**”.

## Veelgestelde vragen {#faq}

### Hoe vergrendel ik een kanaal op Discord?

Typ `/lock` in het kanaal dat je wilt sluiten, of `/lock #kanaal` vanuit een ander kanaal. Leden kunnen er niet meer in schrijven tot je `/unlock` gebruikt. Je hebt de machtiging “**Berichten beheren**” nodig.

### Hoe vergrendel ik een Discord-kanaal tijdelijk?

Voeg een duur toe aan het commando, bijvoorbeeld `/lock #algemeen 1h`. RaidProtect ontgrendelt het kanaal aan het einde vanzelf.

### Kan ik een ander kanaal vergrendelen dan dat waarin ik zit?

Ja, geef het kanaal op als eerste argument: `/lock #algemeen 30m Raid bezig`.

### Hoe vergrendel ik meerdere kanalen tegelijk?

Zet ze in een categorie en vergrendel de categorie met `/lock`: al zijn zichtbare kanalen worden in één keer vergrendeld. Om iedereen op de hele server het woord te ontnemen tijdens een aanval, zet je liever [DISCON](./discon.md) op niveau 1.

### Waarom kunnen sommige leden nog schrijven in een vergrendeld kanaal?

De vergrendeling neemt het schrijfrecht alleen af van de rol `@everyone`. Een rol met een expliciete machtiging om in dit kanaal te schrijven behoudt die.

### Hoe voeg ik een slotje toe aan de naam van vergrendelde kanalen?

Schakel in `/settings`, tabblad Hulpmiddelen, “Kanaalvergrendeling” in. De optie staat standaard uit.
