---
title: "Tagrol Discord: beloon wie je servertag draagt"
heading: "Tagrol: beloon wie je tag draagt"
sidebar_label: Tagrol
description: "Geef automatisch een rol aan leden die de tag van je Discord-server dragen, en daarna andere rollen aan wie hem lang blijft dragen."
keywords: ["servertag", "clantag", "tagrol", "tag dragen", "beloning"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Een lid dat [de tag van je server](https://support.discord.com/hc/nl/articles/31444248479639) op zijn Discord-profiel toont, vertegenwoordigt je community. De **Tagrol** van RaidProtect geeft hem daarvoor automatisch een rol. Zo bedank je je trouwste leden en [moedig je anderen aan hetzelfde te doen](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Waarvoor:** een rol geven aan leden die de servertag dragen, en hem weghalen bij wie de tag weghaalt.
- <BotIcon name="Settings" />**Waar instellen:** `/tagrole`, of <SettingsPath to={['Hulpmiddelen', 'Tagrol']} />

</InBrief>

## <BotIcon name="TagWhite" />Hoe werkt de Tagrol? {#working}

Wanneer een lid de servertag aan zijn Discord-profiel toevoegt, geeft RaidProtect hem de rol die je hebt gekozen. Haalt hij de tag weg, dan wordt de rol weggehaald.

We zien de wijziging bij de volgende update van het profiel van het lid: bijnaam, avatar, banner, rollen, tag… Een lid dat de tag al droeg vóór je instelling, krijgt de rol dus bij zijn volgende profielwijziging.

De Tagrol heeft geen effect als je server de functie Tag van Discord nog niet heeft, of als die niet is ingeschakeld.

## <BotIcon name="Settings" />De Tagrol instellen {#config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Hulpmiddelen**”.
3. Klik op “**Configureren**” naast “**Tagrol**”.
4. Kies een bestaande rol in de keuzelijst of klik op “**Maak er een voor mij aan**”: we maken dan een rol `Tag` zonder enige machtiging.

Om de Tagrol uit te schakelen, klik je op “**Resetten**”. Elke wijziging van de configuratie wordt in je serverlogs vastgelegd.

<Settings start="tagrole" />

### Commando /tagrole {#command}

<Command name="/tagrole" />

Het opent direct het configuratiescherm van de Tagrol, zonder via `/settings` te gaan.

### Geweigerde rollen {#refused-roles}

De Tagrol wordt automatisch aan elk lid gegeven. Daarom weigeren we rollen die problemen kunnen opleveren.

- **Een rol die RaidProtect al gebruikt**: de jailrol, de muterol, de verificatierol van de captcha of een automatische rol.
- **Een beheerde rol** van een app of van de serverboost: Discord verbiedt het om die handmatig toe te wijzen. Maak in plaats daarvan een gewone rol.
- **Een rol boven de rol van RaidProtect**: sleep de rol van RaidProtect erboven in **Serverinstellingen > Rollen**.
- **Een rol boven je hoogste rol** (behalve voor de servereigenaar).
- **Een rol met [gevoelige machtigingen](/learn/discord-permissions)**: Beheerder, Bannen, Kicken, Server beheren, kanalen, berichten, rollen, webhooks, expressies, evenementen of threads. De knop “**Deze rechten verwijderen**” onder de foutmelding haalt ze voor je weg.

### Waarschuwingskaders {#warnings}

Het configuratiescherm waarschuwt je als de Tagrol niet kan werken:

- **Ontbrekende machtiging**: RaidProtect heeft de machtiging “**Rollen beheren**” nodig. Er verschijnt ook een waarschuwing ⚠️ naast “**Tagrol**” in het tabblad Hulpmiddelen van `/settings`.
- **Servertag niet ingeschakeld**: je server heeft de functie [Servertag](https://support.discord.com/hc/nl/articles/31444248479639) niet ingeschakeld, dus de Tagrol heeft voorlopig geen effect.

Klik na het oplossen op “**Vernieuwen**” om opnieuw te controleren.

### Wanneer de Tagrol is opgeschort {#suspended}

Als RaidProtect de tagrol niet meer kan geven (machtiging “**Rollen beheren**” ingetrokken, rol boven die van RaidProtect geplaatst of een moderatiemachtiging gekregen), wordt de Tagrol opgeschort. De instelling blijft bewaard, het scherm en je logs zeggen waarom, en hij hervat vanzelf zodra het probleem is opgelost. Als de rol is verwijderd, kies je een andere.

## <BotIcon name="TrendingUp" />Niveaus {#tiers}

Met niveaus beloon je leden die de servertag houden: na een draagtijd van jouw keuze krijgen ze andere rollen.

Om ze in te stellen, gebruik je `/tagrole` (of open je de Tagrol in `/settings`) en open je daarna de regel “**Niveaus**”.

- **Tagrol**: het eerste niveau, gegeven zodra het lid de tag toont.
- **Volgende niveaus**: voeg een rol toe in de keuzelijst en kies dan de draagtijd met “**Draagtijden aanpassen**”. `0` geeft de rol zodra het lid de tag toont. Schrijf anders een duur met de eenheden `m` (minuten), `h` (uren), `d` (dagen), `w` (weken), `mo` (maanden) of `y` (jaar), tot 1 jaar (voorbeelden: `1h`, `7d`, `1mo`). Haal een rol uit de keuzelijst om zijn niveau te verwijderen.
- **Niveaus cumuleren of vervangen**: het lid behoudt elk bereikt niveau, of alleen het hoogste. De tagrol blijft in beide gevallen behouden.
- **Uitstel**: als het lid de tag terugzet voor het einde van deze termijn, behoudt het zijn rollen en zijn anciënniteit. Anders verliest het alle niveaurollen en begint het opnieuw. Mogelijke keuzes: geen, 30 seconden, 1, 5, 15 of 30 minuten, 1 uur.
- **Aankondiging van niveaus** <PremiumTag />: een bericht in het kanaal van je keuze dat het lid vermeldt als het een niveau bereikt. Het bericht kun je aanpassen met variabelen zoals `{user.mention}`, `{role.mention}` of `{duration}`.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Niveaus, naast de tagrol | 1 | 4 |
| Uitstel | Tot 1 minuut | Tot 1 uur |
| Aankondiging van niveaus | Nee | Ja |

Niveaus boven de gratis limiet blijven bewaard als de server Premium verliest, maar ze worden niet meer toegepast tot hij terugkomt: het scherm toont het betreffende niveau.

Een verwijderd niveau blijft staan bij de leden die het al hebben: haal de rol zo nodig weg via Discord.

Een lid dat de tagrol al heeft op het moment dat je de niveaus inschakelt, krijgt **30 dagen geleende anciënniteit**: het wordt beschouwd als drager van de tag sinds 30 dagen.

Het scherm waarschuwt je ook als een niveaurol niet kan worden gegeven: rol **verwijderd** op Discord (verwijder dat niveau), rol **beheerd door een app** of door de serverboost, rol **boven de rol van RaidProtect**, of ontbrekende machtiging “**Rollen beheren**”.

### Anciënniteit van een lid {#seniority}

De anciënniteit telt vanaf het moment waarop RaidProtect het lid met de tag ziet. Een lid dat de server verlaat, verliest haar.

De knop “**Anciënniteit van een lid**” stelt deze anciënniteit met de hand in: kies het lid en sinds wanneer het de tag toont (`0` laat hem opnieuw vanaf nu beginnen). Het krijgt de niveaus die deze anciënniteit bereikt en verliest de andere. Het lid moet de servertag tonen.

## Veelgestelde vragen {#faq}

### Hoe geef ik een rol aan leden die de tag van mijn Discord-server dragen?

Gebruik `/tagrole` en kies dan een bestaande rol of klik op “**Maak er een voor mij aan**”. RaidProtect geeft die rol daarna aan elk lid dat de servertag toont, en haalt hem weg bij wie de tag weghaalt.

### Wat gebeurt er als een lid de tag weghaalt?

Het verliest de rol. Met uitstel behoudt het zijn rollen en zijn anciënniteit als het de tag terugzet voor het einde van de termijn. Anders begint het opnieuw.

### Is de Tagrol gratis?

Ja, met 1 niveau naast de tagrol en tot 1 minuut uitstel. [Premium](/premium) biedt 4 niveaus en 1 uur, en voegt de aankondiging van niveaus in een kanaal toe.

### Waarom heeft een lid met de tag de rol nog niet?

We merken de tag bij de eerstvolgende profielupdate van het lid. Zolang het lid niets wijzigt (bijnaam, avatar, rollen, tag...), wordt de rol niet gegeven. De support kan indien nodig een volledige synchronisatie starten.

### Waarom wordt mijn rol geweigerd?

De Tagrol kan geen rol zijn die RaidProtect al gebruikt, geen rol die door een app wordt beheerd, geen rol boven RaidProtect of boven jou, en geen rol met gevoelige machtigingen. Onder de foutmelding haalt de knop “**Deze rechten verwijderen**” ze voor je van de rol weg: je hebt de machtiging **Rollen beheren** nodig en een rol die hoger staat dan deze, en je kunt geen machtiging weghalen die je zelf niet hebt. RaidProtect moet die rol ook kunnen wijzigen.

### Hoe werken de niveaus van de Tagrol?

De tagrol is het eerste niveau. Elke volgende rol wordt gegeven na een draagtijd van de tag die je kiest, tot 1 jaar. Als een lid de tag weghaalt en hem terugzet voor het einde van het uitstel, behoudt het zijn rollen en zijn anciënniteit; anders begint het opnieuw. Gratis servers hebben 1 niveau naast de tagrol en maximaal 1 minuut uitstel, Premium-servers 4 niveaus en 1 uur. Zie [Niveaus](#tiers).

### Wie kan de Tagrol instellen?

Beheerders via `/settings` en leden met de machtiging “Rollen beheren” met het commando `/tagrole`.
