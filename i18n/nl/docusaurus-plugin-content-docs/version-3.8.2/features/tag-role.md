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

## Veelgestelde vragen {#faq}

### Waarom heeft een lid met de tag de rol nog niet?

We merken de tag bij de eerstvolgende profielupdate van het lid. Zolang het lid niets wijzigt (bijnaam, avatar, rollen, tag...), wordt de rol niet gegeven. De support kan indien nodig een volledige synchronisatie starten.

### Waarom wordt mijn rol geweigerd?

De Tagrol kan geen rol zijn die RaidProtect al gebruikt, geen rol die door een app wordt beheerd, geen rol boven RaidProtect of boven jezelf en geen rol met gevoelige machtigingen. Onder de foutmelding haalt de knop “**Deze rechten verwijderen**” die machtigingen voor je van de rol af: je hebt de machtiging **Rollen beheren** nodig en een rol die hoger staat dan deze rol, en je kunt geen machtiging verwijderen die je zelf niet hebt. RaidProtect moet deze rol ook kunnen wijzigen.

### Wie kan de Tagrol instellen?

Beheerders via `/settings` en leden met de machtiging “Rollen beheren” met het commando `/tagrole`.
