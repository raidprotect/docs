---
title: Kanaalvergrendeling
description: "Het commando /lock van RaidProtect vergrendelt een kanaal in een oogwenk, zodat er geen berichten meer kunnen worden verstuurd, tijdelijk of tot het wordt ontgrendeld."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : voorlopig verborgen */}

Soms moet je een kanaal tijdelijk vergrendelen om te voorkomen dat gebruikers er berichten in versturen. Met het vergrendelcommando is dat kinderspel!

## 🔒 Een kanaal vergrendelen {#lock}

Gebruik het commando: ```/lock [#channel] [duration] [reason] [--silent]```

Dit commando haalt bij de rol **@everyone** in het betreffende kanaal de machtigingen om berichten te versturen en om berichten in threads te versturen weg, zodat geen enkele gebruiker er nog kan posten.

- Vervang `[#channel]` door de vermelding of de [ID](../guides/id.mdx) van het kanaal dat je wilt vergrendelen. Zonder kanaal vergrendelen we het kanaal waarin je het commando uitvoert. Tekstkanalen, aankondigingskanalen, spraakkanalen, forums, mediakanalen, stagekanalen en categorieën worden geaccepteerd; threads niet.
- Vervang `[reason]` om aan te geven waarom het kanaal is vergrendeld (bijv. *chat opruimen*, *belangrijke aankondiging*, enz.).
- Voeg `--silent` toe om niets in het kanaal aan te kondigen: alleen jij krijgt de bevestiging.

:::info
Hetzelfde kanaal kan maar één keer per 10 minuten worden vergrendeld.
:::

### Een categorie vergrendelen {#lock-category}

Als je een categorie vergrendelt, worden ook alle zichtbare kanalen erin (behalve threads) in één keer vergrendeld, en `/unlock` op de categorie ontgrendelt ze samen. Een kanaal waarin al niet geschreven kan worden (regels, aankondigingen) blijft ongemoeid, zowel bij het vergrendelen als bij het ontgrendelen. Wanneer een tijdelijke vergrendeling van een categorie verloopt, noemt één enkele logregel de categorie en het aantal ontgrendelde kanalen.

### Tijdelijke vergrendeling {#lock-duration}

Met de parameter `[duration]` wordt het kanaal **automatisch ontgrendeld** na de opgegeven duur (bijv. `15m`, `1h`, `2d`). Handig om snel de rust te herstellen zonder eraan te hoeven denken het kanaal handmatig vrij te geven. De duur is begrensd tot de maximale duur van een sanctie.

## 🔓 Een kanaal ontgrendelen {#unlock}

Gebruik het commando: ```/unlock [#channel] [reason] [--silent]```

Dit commando zet bij de rol **@everyone** de machtigingen om berichten te versturen terug zoals ze vóór de vergrendeling waren, zodat gebruikers er weer kunnen posten. Vervang `[reason]` om aan te geven waarom het kanaal is ontgrendeld (bijv. *discussie heropend*, *aankondiging afgelopen*, enz.). Met `--silent` wordt niets in het kanaal aangekondigd.

:::warning
Om de vergrendeling goed te laten werken, mag geen rol die voor iedereen openstaat een expliciete machtiging hebben om in dit kanaal te schrijven. Anders kunnen de leden met die rollen nog steeds chatten. De toestemmingen die je voor de rollen van je team hebt ingesteld zijn daarentegen nuttig: ze laten het team tijdens een `/lock` aan het woord, en de [audit](./audit.md) meldt ze niet meer als overbodig.
:::
:::info
De commando's `lock` en `unlock` zijn [te gebruiken met een prefix](../guides/prefix.md). Ze vereisen de machtiging “**Berichten beheren**”. RaidProtect heeft de machtigingen “**Kanalen beheren**” en “**Rollen beheren**” nodig om de machtigingen van het kanaal te wijzigen.
:::

## ✏️ Het slotje instellen {#config}

Je kunt kiezen of vergrendelde kanalen worden hernoemd met een slotje: `/lock` hernoemt het kanaal dan naar `🔒-naam-van-het-kanaal`, en `/unlock` haalt het voorvoegsel weg. Zo zie je de status van het kanaal direct in de kanalenlijst. Deze optie staat **standaard uit**.

Zo schakel je het slotje in of uit:
1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Hulpmiddelen**”.
3. Klik op “**Inschakelen**” (of “**Uitschakelen**”) naast “**Kanaalvergrendeling**”. De knop werkt als een schakelaar, één klik is genoeg.

<Settings start="home:utilities" />

:::info
Het hernoemen vereist de machtiging “**Kanalen beheren**”.
:::

## Veelgestelde vragen {#faq}

### Kan ik een ander kanaal vergrendelen dan het kanaal waarin ik me bevind?

Ja, geef het kanaal op als eerste argument: `/lock #algemeen 30m Raid bezig`.

### Waarom kunnen sommige leden nog schrijven in een vergrendeld kanaal?

De vergrendeling neemt het schrijfrecht alleen af van de rol @everyone. Een rol met een expliciete machtiging om in dit kanaal te schrijven behoudt die.

### Hoe voeg ik een slotje toe aan de naam van vergrendelde kanalen?

Schakel in `/settings`, tabblad Hulpmiddelen, “Kanaalvergrendeling” in. De optie staat standaard uit.
