---
title: DISCON
description: "Met de DISCON van RaidProtect stel je het gevarenniveau van je Discord-server met één klik in: 5 niveaus die de beveiliging aanscherpen tijdens een raid."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

De **DISCON** is het gevarenniveau van je server, naar het voorbeeld van DEFCON. Tijdens een [raid](/nl/learn/discord-raid) hoeft je team niet meer `/settings` te openen om het verificatieniveau van Discord te wijzigen, de captcha in te schakelen en DM's één voor één te sluiten: met één klik op het DISCON-paneel passen we in één keer alle beveiligingen van het gekozen niveau toe. Met een tweede klik maken we ongedaan wat we hadden ingeschakeld.

## ❓ Hoe werkt het? {#working}

- **Vijf niveaus**: van niveau 5 (rustig) tot niveau 1 (catastrofe). Hoe lager het niveau, hoe strenger de beveiliging.
- **Een paneel voor het team**: een bericht in een kanaal dat voor de staff is gereserveerd, met een knop per niveau. Eén klik is genoeg om van niveau te wisselen.
- **Effecten die voor jouw server zijn berekend**: wat een niveau doet, hangt af van je configuratie (captcha wel of niet ingesteld, Community-modus, actie van de Auto RaidMode). De niveauschaal die in de configuratie en op het paneel staat, beschrijft precies wat er bij jou gaat gebeuren.
- **Een nette terugkeer**: als je terugschakelt, zetten we alleen uit wat de DISCON zelf had ingeschakeld. Een captcha, het sluiten van DM's of een RaidMode die je met de hand had ingeschakeld, blijven staan.
- **Een handmatige wijziging**: het niveau verandert nooit vanzelf, je team beslist.

## 🚦 De vijf niveaus {#levels}

| Niveau | Naam | Wat we toepassen |
|---|---|---|
| 🔵 **DISCON 5** | Alles in orde | Gemiddeld verificatieniveau van Discord, verder niets. Dit is het standaardniveau. |
| 🟢 **DISCON 4** | Waakzaam | [Captcha](./captcha.md) ingeschakeld als die is ingesteld (kanaal en rol). Zonder captcha wordt in plaats daarvan het verificatieniveau van Discord op hoog gezet. |
| 🟡 **DISCON 3** | Alarm | Maximaal verificatieniveau van Discord, captcha ingeschakeld als die is ingesteld, [DM's sluiten](./dm-lock.mdx). De captcha geldt voor **alle** nieuwe leden. |
| 🔴 **DISCON 2** | Kritiek | Alles van niveau 3, plus de **bevroren captcha**: niemand komt binnen. Zonder captcha schakelen we in plaats daarvan de [RaidMode](./raid-mode.md) in. |
| ⚪ **DISCON 1** | Catastrofe | Alles van niveau 2, plus de **vergrendeling**: @everyone kan niet meer schrijven, reageren, praten in spraak of commando's gebruiken. |

### Verificatieniveau van Discord {#verification}

Elk niveau bepaalt het verificatieniveau van Discord van je server: gemiddeld bij niveau 5 en 4 (hoog bij niveau 4 als de captcha niet is ingesteld), maximaal van niveau 3 tot niveau 1.

### Captcha bij de ingang en bevroren captcha {#captcha}

- **Niveau 4**: we schakelen de captcha in als die is ingesteld, ook als je hem had uitgeschakeld, zonder het kanaal of de rol ervan aan te raken. Hij volgt dan je instelling voor de [activering](./captcha.md#trigger): bij **Automatisch** geldt hij buiten een raid nog voor niemand.
- **Niveau 3**: de captcha geldt voor alle nieuwe leden, ongeacht de activering (zie [voorrang op de triggers](#priority)).
- **Niveau 2 en 1**: we schakelen de captcha in en **bevriezen** hem. Nieuwe leden krijgen de verificatierol en wachten achter de deur: ze kunnen de opdracht niet oplossen zolang het niveau geldt. Zodra het niveau weer is verlaagd, doorlopen ze de captcha gewoon, zonder opnieuw te hoeven joinen. Als je terugschakelt, zetten we de captcha terug in de staat van voorheen.

### DM's sluiten {#dm-lock}

Vanaf niveau 3 schakelen we het [sluiten van DM's](./dm-lock.mdx) in: oplichting loopt via DM's als de server dichtgaat. Daarvoor is de [Community-modus](../guides/community.md) nodig en de machtiging “**Server beheren**” voor RaidProtect. Zonder deze voorwaarden wordt het niveau toch toegepast en meldt een waarschuwing dat het blokkeren van DM's niet kon worden ingeschakeld.

### Vergrendeling van niveau 1 {#lockdown}

Bij niveau 1 halen we bij de rol **@everyone** de machtigingen om je te uiten weg: berichten verzenden (ook in threads), reacties toevoegen, threads maken, spraakberichten verzenden, bestanden bijvoegen, praten in spraak en app-commando's gebruiken. Ze worden identiek hersteld als je terugschakelt.

## 🧩 Voorwaarden voor niveau 2 en 1 {#requirements}

Om ervoor te zorgen dat niveau 2 en 1 nieuwe leden echt bij de ingang tegenhouden, moet aan een van deze twee voorwaarden zijn voldaan:

- **Een ingestelde captcha** (verificatiekanaal en -rol): dit is de aanbevolen oplossing. De bevroren captcha houdt iedereen tegen en laat de legitieme leden binnen zodra de rust is teruggekeerd. [Stel de captcha in](./captcha.md#config).
- **Anders de actie van de Auto RaidMode op “Nieuwkomers kicken”**: zonder captcha schakelen we de RaidMode in, en zijn actie bepaalt wat er met nieuwe leden gebeurt. Met de actie “**Uitnodigingen blokkeren**” (standaardinstelling) kickt de RaidMode die de DISCON opent niemand. Stel haar in bij de [configuratie van de Auto RaidMode](./raid-mode.md#config).

Voor de vergrendeling van niveau 1 moet RaidProtect ook de rol @everyone kunnen wijzigen (machtiging “**Rollen beheren**”). Lukt dat niet, dan meldt een waarschuwing het je.

## 🔓 Wat niveau 1 niet vergrendelt {#lockdown-leaks}

De vergrendeling raakt alleen de rol **@everyone**. Een lid behoudt dus het woord als een andere bron het hem geeft:

- **Een rol die zonder moderator is verkregen** en zelf deze machtigingen heeft: rollen van de vragen van de Onboarding van Discord, [automatische rollen](./onboarding.md#autorole) van RaidProtect.
- **Een kanaalmachtiging** die voor een van deze rollen is ingesteld.
- **Een machtiging voor @everyone die op een kanaal is ingesteld** (bijvoorbeeld “Berichten verzenden” toegestaan in `#algemeen`).

De DISCON-configuratie toont deze toegangen in een oranje kader. Om ze uit te schakelen, haal je deze machtigingen weg bij de betrokken rollen en laat je ze bij @everyone op serverniveau staan: de machtiging van de server is genoeg, de machtiging op het kanaal is dan overbodig.

:::tip
De rollen van je team mogen hun eigen kanaalmachtigingen houden: daardoor kunnen ze tijdens de vergrendeling blijven modereren.
:::

## ⚖️ Voorrang op de automatische triggers {#priority}

De [captcha](./captcha.md#trigger) heeft een instelling voor de activering (Automatisch, Slim, Altijd). Vanaf **niveau 3** gaat de DISCON voor op die instelling: de captcha geldt voor **alle** nieuwe leden, zonder beoordeling per geval. De DISCON is een beslissing van je team, een automatische trigger discussieert daar niet over.

Daarvoor moet de captcha zijn [ingesteld](./captcha.md#config), met kanaal en rol. Is hij gewoon uitgeschakeld, dan schakelen we hem in voor de duur van het alarm. Is hij nooit ingesteld, dan kan de DISCON hem niet opleggen: het verificatieniveau van Discord wordt aangescherpt en bij niveau 2 en 1 neemt de [RaidMode](./raid-mode.md) het over.

## 🛠️ De DISCON instellen {#config}

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Configureren**” naast “**DISCON**”.
4. Kies het kanaal van het paneel (tekst of spraak) in de kiezer, of klik op “**Paneelkanaal aanmaken**”.
5. Kies optioneel ([Premium](/nl/premium)) een spraakkanaal voor de status, of klik op “**Statuskanaal aanmaken**”.

Onder de configuratie vind je het huidige niveau, de vijf niveauknoppen en de **niveauschaal**, die beschrijft wat elk niveau op jouw server gaat doen.

<Settings start="discon" />

### Kanaal van het paneel {#panel-channel}

De knoppen van het paneel vragen geen enkele machtiging: **de toegang tot het kanaal dient als controle**. Kies dus een kanaal dat voor je team is gereserveerd.

- Een kanaal dat voor de hele server zichtbaar is, wordt geweigerd: elk lid zou er het niveau kunnen wijzigen.
- Een spraakkanaal is ook goed: het paneel wordt dan geplaatst in het ingebouwde tekstkanaal ervan.
- “**Paneelkanaal aanmaken**” maakt een kanaal `#discon` aan dat onzichtbaar is voor @everyone. Open het daarna voor de rollen van je team.

### Spraakkanaal voor de status <span className="badge-premium">Premium</span> {#voice}

Een spraakkanaal waarvan de naam het huidige niveau toont, in één oogopslag zichtbaar in de kanalenlijst: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Niemand kan er verbinding mee maken. “**Statuskanaal aanmaken**” maakt het naast het kanaal van het paneel aan, met dezelfde machtigingen.

:::info
Discord beperkt het hernoemen van een kanaal tot ongeveer 2 keer per 10 minuten. Als je sneller van niveau wisselt, kan de naam van het spraakkanaal achterlopen: het paneel blijft de referentie.
:::

## 📟 Het DISCON-paneel {#panel}

Het paneel is een bericht dat in het gekozen kanaal wordt geplaatst. Het toont het huidige niveau, de legenda van de vijf niveaus met hun effecten op jouw server en vijf niveauknoppen. De kleur ervan volgt het huidige niveau.

Om van niveau te wisselen, klik je gewoon op de bijbehorende knop. Als het niveau maar gedeeltelijk kan worden toegepast (captcha niet ingesteld, Community-modus ontbreekt, machtiging ontbreekt), meldt een tijdelijke waarschuwing dat.

Het DISCON-paneel is ook de [gereserveerde plek van `/display staff`](./display.mdx#staff): je kunt er vanuit `/display staff` blokken aan toevoegen, maar het kanaal ervan stel je alleen in via de DISCON-configuratie.

## 📑 Logs van de DISCON {#logs}

Elke niveauwijziging wordt vastgelegd in je [serverlogs](./moderation.mdx#logs), met het lid dat haar heeft uitgevoerd:

- “Het **gevarenniveau** is door @Moderator van 5 naar 3 verhoogd.”
- “Het **gevarenniveau** is door @Moderator van 3 naar 5 verlaagd.”

## Veelgestelde vragen {#faq}

### Wie kan het DISCON-niveau wijzigen?

Iedereen die het kanaal van het paneel ziet. De knoppen controleren geen enkele machtiging: het kanaal, dat voor het team is gereserveerd, dient als filter. Beheerders kunnen ook van niveau wisselen via `/settings`.

### Verandert het DISCON-niveau automatisch tijdens een raid?

Nee. De DISCON wordt altijd door je team aangestuurd. De [Auto RaidMode](./raid-mode.md) blijft de automatische bescherming tegen golven nieuwe leden.

### Wat gebeurt er als je terugschakelt naar niveau 5?

We zetten het gemiddelde verificatieniveau terug en maken ongedaan wat de DISCON had ingeschakeld: captcha, modus van de captcha, het sluiten van DM's, RaidMode en vergrendeling. Wat je zelf had ingeschakeld voordat je omhoogging, blijft staan.

### Werkt niveau 2 zonder captcha?

Ja, maar dan schakelt het de RaidMode in, die nieuwe leden alleen kickt als de actie van de Auto RaidMode “Nieuwkomers kicken” is. Stel de captcha in zodat niveau 2 iedereen tegenhoudt.

### Waarom kunnen sommige leden op niveau 1 nog schrijven?

De vergrendeling haalt het woord alleen bij de rol @everyone weg. Een rol die bij binnenkomst wordt gegeven of een kanaalmachtiging die de machtiging om te schrijven geeft, geeft die toch terug. De DISCON-configuratie toont deze toegangen zodat je ze kunt weghalen.

### Is het spraakkanaal voor de status verplicht?

Nee, het is optioneel en alleen voor Premium. Het paneel is genoeg om het niveau aan te sturen en te tonen.
