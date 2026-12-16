---
title: Tagrol
description: "De Tagrol van RaidProtect geeft automatisch een rol aan leden die de tag van je Discord-server dragen en beloont hun betrokkenheid."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Met de Tagrol geef je automatisch een rol aan leden die [de tag van je server](https://support.discord.com/hc/nl/articles/31444248479639) aan hun Discord-profiel toevoegen. Door deze leden een rol te geven, waardeer je hun betrokkenheid en moedig je ze aan om je server actief te vertegenwoordigen. Het is een eenvoudige maar doeltreffende manier om de gezamenlijke identiteit te versterken en tegelijk de trouwste ambassadeurs van je community te belonen.

## ❓ Werking van de Tagrol {#working}

De werking is eenvoudig. Zodra een lid de servertag aan zijn Discord-profiel toevoegt, geeft RaidProtect automatisch een specifieke rol.
Als het lid de tag weghaalt, wordt de rol ook weggehaald.

We merken de wijziging bij de eerstvolgende profielupdate van het lid (bijnaam, avatar, banner, rollen, tag...).

:::info
Als de tag niet is ingeschakeld of je server de functie nog niet heeft, heeft de Tagrol geen effect.
:::

## 🎖️ De Tagrol instellen {#config}

Het instellen kost maar een paar klikken:
1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Hulpmiddelen**”.
3. Klik op “**Configureren**” naast “**Tagrol**”.
4. Kies een bestaande rol in de keuzelijst of klik op “**Maak er een voor mij aan**”: we maken dan een rol `Tag` zonder enige machtiging.
5. Je kunt de Tagrol op elk moment uitschakelen met de knop “**Resetten**”.

Elke wijziging in de configuratie van de Tagrol wordt vastgelegd in je serverlogs.

<Settings start="tagrole" />

:::tip
Je leden krijgen de rol bij hun volgende profielwijziging (bijnaam, avatar, banner, rollen, tag...).
:::

### Commando /tagrole {#command}

Gebruik het commando: ```/tagrole```

Het opent direct het configuratiescherm van de Tagrol, zonder via `/settings` te gaan. Het is voorbehouden aan leden met de machtiging “**Rollen beheren**”.

### Geweigerde rollen {#refused-roles}

De Tagrol wordt automatisch aan elk lid gegeven. Daarom weigeren we rollen die problemen kunnen opleveren.

- **Een rol die RaidProtect al gebruikt**: de jailrol, de muterol, de verificatierol van de captcha of een automatische rol.
- **Een beheerde rol** van een app of van de serverboost: Discord verbiedt het om die handmatig toe te wijzen. Maak in plaats daarvan een gewone rol.
- **Een rol boven de rol van RaidProtect**: sleep de rol van RaidProtect erboven in **Serverinstellingen > Rollen**.
- **Een rol boven je hoogste rol** (behalve voor de servereigenaar).
- **Een rol met gevoelige machtigingen**: Beheerder, Bannen, Kicken, Server beheren, kanalen, berichten, rollen, webhooks, expressies, evenementen of threads beheren.

### Waarschuwingskaders {#warnings}

Het configuratiescherm waarschuwt je als de Tagrol niet kan werken:

- **Ontbrekende machtiging**: RaidProtect heeft de machtiging “**Rollen beheren**” nodig. Er verschijnt ook een waarschuwing ⚠️ naast “**Tagrol**” in het tabblad Hulpmiddelen van `/settings`.
- **Servertag niet ingeschakeld**: je server heeft de functie [Servertag](https://support.discord.com/hc/nl/articles/31444248479639) niet ingeschakeld, dus de Tagrol heeft voorlopig geen effect.

Klik na het oplossen op “**Vernieuwen**” om opnieuw te controleren.

## 🪜 Niveaus {#tiers}

Niveaus belonen leden die de servertag blijven dragen: na een draagtijd die je zelf kiest, krijgen ze andere rollen.

Om ze in te stellen, gebruik je `/tagrole` (of open je de Tagrol in `/settings`) en open je daarna de regel “**Niveaus**”.

- **Tagrol**: het eerste niveau, gegeven zodra het lid de tag toont.
- **Volgende niveaus**: voeg een rol toe in de keuzelijst en kies daarna de draagtijd met “**Draagtijden wijzigen**”. `0` geeft de rol zodra het lid de tag toont. Schrijf anders een duur met de eenheden `m` (minuten), `h` (uren), `d` (dagen), `w` (weken), `mo` (maanden) of `y` (jaar), tot 1 jaar (voorbeelden: `1h`, `7d`, `1mo`). Haal een rol uit de keuzelijst om zijn niveau te verwijderen.
- **Opgetelde of vervangen niveaus**: het lid behoudt elk bereikt niveau, of alleen het hoogste. De tagrol blijft in beide gevallen behouden.
- **Uitstel**: zet het lid de tag terug voor het einde van dit uitstel, dan behoudt het zijn rollen en zijn anciënniteit. Anders verliest het alle niveaurollen en begint het opnieuw. Mogelijke keuzes: geen, 30 seconden, 1, 5, 15 of 30 minuten, 1 uur.
- <span className="badge-premium">Premium</span> **Niveaumelding**: een bericht in het kanaal van je keuze dat het lid vermeldt wanneer het een niveau bereikt. Het bericht pas je aan met variabelen zoals `{user.mention}`, `{role.mention}` of `{duration}`.

| | Gratis | Premium |
|---|---|---|
| Niveaus, naast de tagrol | 1 | 4 |
| Uitstel | Tot 1 minuut | Tot 1 uur |
| Niveaumelding | ❌ | ✅ |

Niveaus boven de gratis limiet blijven bewaard als de server Premium verliest, maar worden niet meer toegepast tot Premium terugkomt: het scherm meldt het betrokken niveau.

Een lid dat al de tagrol heeft op het moment dat je de niveaus inschakelt, krijgt **30 dagen geleende anciënniteit**: het wordt beschouwd alsof het de tag al 30 dagen draagt.

Het scherm waarschuwt je ook wanneer een niveaurol niet kan worden gegeven: rol **verwijderd** op Discord (verwijder dit niveau), rol **beheerd door een applicatie** of door de serverboost, rol **boven de rol van RaidProtect**, of de machtiging “**Rollen beheren**” ontbreekt.

### Anciënniteit van een lid {#seniority}

De anciënniteit telt vanaf het moment waarop RaidProtect het lid met de tag ziet. Een lid dat de server verlaat, verliest haar.

De knop “**Anciënniteit van een lid**” stelt deze anciënniteit handmatig in: kies het lid en sinds hoelang het de tag toont (`0` laat het opnieuw vanaf nu beginnen). Het krijgt de niveaus die deze anciënniteit haalt en verliest de andere. Het lid moet de servertag tonen.

:::info
Als RaidProtect de tagrol niet meer kan geven (machtiging “**Rollen beheren**” ingetrokken, rol boven die van de bot geplaatst of die een moderatiemachtiging heeft gekregen), wordt de Tagrol opgeschort: de instelling blijft bewaard, het scherm en je logs leggen uit waarom, en hij hervat vanzelf zodra het probleem is opgelost. Als de rol is verwijderd, kies je een andere. Een verwijderd niveau blijft staan bij de leden die het al hebben: haal de rol zo nodig weg via Discord.
:::

## Veelgestelde vragen {#faq}

### Waarom heeft een lid met de tag de rol nog niet?

We merken de tag bij de eerstvolgende profielupdate van het lid. Zolang het lid niets wijzigt (bijnaam, avatar, rollen, tag...), wordt de rol niet gegeven. De support kan indien nodig een volledige synchronisatie starten.

### Waarom wordt mijn rol geweigerd?

De Tagrol kan geen rol zijn die RaidProtect al gebruikt, geen rol die door een app wordt beheerd, geen rol boven RaidProtect of boven jezelf en geen rol met gevoelige machtigingen. Onder de foutmelding haalt de knop “**Deze rechten verwijderen**” die machtigingen voor je van de rol af: je hebt de machtiging **Rollen beheren** nodig en een rol die hoger staat dan deze rol, en je kunt geen machtiging verwijderen die je zelf niet hebt. RaidProtect moet deze rol ook kunnen wijzigen.

### Hoe werken de niveaus van de Tagrol?

De tagrol is het eerste niveau. Elke volgende rol wordt gegeven na een draagtijd van de tag die je kiest, tot 1 jaar. Als een lid de tag weghaalt en hem terugzet voor het einde van het uitstel, behoudt het zijn rollen en zijn anciënniteit; anders begint het opnieuw. Gratis servers hebben 1 niveau naast de tagrol en maximaal 1 minuut uitstel, Premium-servers 4 niveaus en 1 uur. Zie [Niveaus](#tiers).

### Wie kan de Tagrol instellen?

Beheerders via `/settings` en leden met de machtiging “Rollen beheren” met het commando `/tagrole`.
