---
title: "DISCON: het alarmniveau van je Discord-server"
heading: "DISCON: het alarmniveau van je server"
sidebar_label: DISCON
description: "Stel het gevarenniveau van je Discord-server met één klik in: DISCON heeft 5 niveaus die de beveiliging tijdens een raid aanscherpen en daarna weer terugdraaien."
keywords: ["alarmniveau", "noodgeval", "server wordt aangevallen", "paniekmodus", "gevaar", "DEFCON"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Tijdens een [raid](/learn/discord-raid) heeft je team geen tijd om `/settings` te openen om de Discord-verificatie te wijzigen, de captcha in te schakelen en DM's één voor één te sluiten. **DISCON** is het gevarenniveau van je Discord-server, naar het model van DEFCON: één klik op het paneel, en RaidProtect past in één keer alle beveiliging van het gekozen niveau toe. Een tweede klik om terug te gaan, en het maakt ongedaan wat het had ingeschakeld.

<InBrief>

- <BotIcon name="Alert" />**Waarvoor:** alle beveiliging van de server met één klik aanscherpen, en daarna weer normaal maken.
- <BotIcon name="Time" />**Standaard:** de server staat op niveau 5, “Alles in orde”.
- <BotIcon name="Settings" />**Waar instellen:** <SettingsPath to={['Bescherming', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Hoe werkt het? {#working}

- **Vijf niveaus**: van niveau 5 (rustig) tot niveau 1 (catastrofe). Hoe lager het niveau, hoe strenger de beveiliging.
- **Een paneel voor het team**: een bericht in een kanaal dat voor het staffteam is gereserveerd, met een knop per niveau. Eén klik wijzigt het niveau.
- **Effecten die voor jouw server zijn berekend**: wat een niveau doet, hangt af van je configuratie (captcha wel of niet ingesteld, Community-modus, actie van de Auto RaidMode). De niveauschaal die in de configuratie en op het paneel staat, beschrijft precies wat er bij jou gaat gebeuren.
- **Terug naar de vorige staat**: bij het terugschakelen schakelen we alleen uit wat DISCON zelf had ingeschakeld. Een captcha, het sluiten van DM's of een raidmodus die je met de hand had ingeschakeld, blijft staan.
- **Een wijziging altijd met de hand**: het niveau beweegt nooit uit zichzelf, je team beslist.

## <BotIcon name="Alert" />De vijf niveaus {#levels}

| Niveau | Naam | Wat we toepassen |
|---|---|---|
| 🔵 **DISCON 5** | Alles in orde | Gemiddeld verificatieniveau van Discord, verder niets. Dit is het standaardniveau. |
| 🟢 **DISCON 4** | Waakzaam | [Captcha](./captcha.md) ingeschakeld als die is ingesteld (kanaal en rol). Zonder captcha wordt in plaats daarvan het verificatieniveau van Discord op hoog gezet. |
| 🟡 **DISCON 3** | Alarm | Maximaal verificatieniveau van Discord, captcha ingeschakeld als die is ingesteld, [DM's sluiten](./dm-lock.mdx). De captcha geldt voor **alle** nieuwe leden. |
| 🔴 **DISCON 2** | Kritiek | Alles van niveau 3, plus de **bevroren captcha**: niemand komt binnen. Zonder captcha schakelen we in plaats daarvan de [RaidMode](./raid-mode.md) in. |
| ⚪ **DISCON 1** | Catastrofe | Alles van niveau 2, plus de **vergrendeling**: `@everyone` kan niet meer schrijven, reageren, praten in spraak of commando's gebruiken. |

### Verificatieniveau van Discord {#verification}

Elk niveau bepaalt het verificatieniveau van Discord van je server: gemiddeld bij niveau 5 en 4 (hoog bij niveau 4 als de captcha niet is ingesteld), maximaal van niveau 3 tot niveau 1.

### Captcha bij de ingang en bevroren captcha {#captcha}

- **Niveau 4**: we schakelen de captcha in als die is ingesteld, ook als je hem had uitgeschakeld, zonder het kanaal of de rol ervan aan te raken. Hij volgt dan je instelling voor de [activering](./captcha.md#trigger): bij **Automatisch** geldt hij buiten een raid nog voor niemand.
- **Niveau 3**: de captcha geldt voor alle nieuwe leden, ongeacht de activering (zie [voorrang op de triggers](#priority)).
- **Niveau 2 en 1**: we schakelen de captcha in en **bevriezen** hem. Nieuwkomers krijgen de verificatierol en wachten: ze kunnen de test niet doen zolang de server op niveau 2 of 1 staat. Zodra het alarm voorbij is, doen ze de captcha gewoon, zonder opnieuw te hoeven joinen. Bij het terugschakelen geven we de captcha de staat terug die hij had.

### DM's sluiten {#dm-lock}

Vanaf niveau 3 schakelen we het [sluiten van DM's](./dm-lock.mdx) in: oplichting loopt via DM's als de server dichtgaat. Daarvoor is de [Community-modus](../guides/community.md) nodig en de machtiging “**Server beheren**” voor RaidProtect. Zonder deze voorwaarden wordt het niveau toch toegepast en meldt een waarschuwing dat het blokkeren van DM's niet kon worden ingeschakeld.

### Vergrendeling van niveau 1 {#lockdown}

Bij niveau 1 halen we bij de rol `@everyone` de machtigingen om je te uiten weg: berichten verzenden (ook in threads), reacties toevoegen, threads maken, spraakberichten verzenden, bestanden bijvoegen, praten in spraak en app-commando's gebruiken. Ze worden identiek hersteld als je terugschakelt.

## <BotIcon name="Captcha" />Vereisten voor niveau 2 en 1 {#requirements}

Om ervoor te zorgen dat niveau 2 en 1 nieuwe leden echt bij de ingang tegenhouden, moet aan een van deze twee voorwaarden zijn voldaan:

- **Een ingestelde captcha** (verificatiekanaal en -rol): dit is de aanbevolen oplossing. De bevroren captcha houdt iedereen tegen en laat de legitieme leden binnen zodra de rust is teruggekeerd. [Stel de captcha in](./captcha.md#config).
- **Anders: de actie van de Auto RaidMode op “Nieuwkomers kicken”** <PremiumTag />: zonder captcha schakelen we de raidmodus in, en zijn actie bepaalt wat er met de nieuwkomers gebeurt. Met de actie “**Uitnodigingen blokkeren**” (standaardinstelling) kickt de raidmodus die DISCON opent niemand. Stel hem in via de [configuratie van de Auto RaidMode](./raid-mode.md#config).

Voor de vergrendeling van niveau 1 moet RaidProtect ook de rol `@everyone` kunnen wijzigen (machtiging “**Rollen beheren**”). Lukt dat niet, dan meldt een waarschuwing het je.

## <BotIcon name="Locking" />Wat niveau 1 niet vergrendelt {#lockdown-leaks}

De vergrendeling raakt alleen de rol `@everyone`. Een lid behoudt dus het woord als een andere bron het hem geeft:

- **Een rol die zonder moderator is verkregen** en zelf deze machtigingen heeft: rollen van de vragen van de Onboarding van Discord, [automatische rollen](./onboarding.md#autorole) van RaidProtect.
- **Een kanaalmachtiging** die voor een van deze rollen is ingesteld.
- **Een machtiging voor `@everyone` die op een kanaal is ingesteld** (bijvoorbeeld “Berichten verzenden” toegestaan in `#algemeen`).

De DISCON-configuratie toont deze toegangen in een oranje kader. Om ze uit te schakelen, haal je deze machtigingen weg bij de betrokken rollen en laat je ze bij `@everyone` op serverniveau staan: de machtiging van de server is genoeg, de machtiging op het kanaal is dan overbodig.

:::tip
De rollen van je team mogen hun eigen kanaalmachtigingen houden: daardoor kunnen ze tijdens de vergrendeling blijven modereren.
:::

## <BotIcon name="Filter" />Voorrang op de automatische triggers {#priority}

De [captcha](./captcha.md#trigger) heeft een instelling voor de activering (Automatisch, Slim, Altijd). Vanaf **niveau 3** gaat DISCON voor op die instelling: de captcha geldt voor **alle** nieuwkomers, zonder beoordeling per geval. DISCON is een beslissing van je team: die gaat voor op een automatische trigger.

Daarvoor moet de captcha [ingesteld](./captcha.md#config) zijn, met zijn kanaal en rol. Staat hij alleen uit, dan schakelen we hem in voor de duur van het alarm. Is hij nooit ingesteld, dan kan DISCON hem niet opleggen: de Discord-verificatie wordt aangescherpt en op niveau 2 en 1 neemt de [raidmodus](./raid-mode.md) het over.

## <BotIcon name="Settings" />DISCON instellen {#config}

1. Voer het [commando `/settings`](../setup.md#settings) uit.
2. Open het tabblad “**Bescherming**”.
3. Klik op “**Configureren**” naast “**DISCON**”.
4. Kies het kanaal van het paneel (tekst of spraak) in de kiezer, of klik op “**Paneelkanaal aanmaken**”.
5. Kies optioneel ([Premium](/premium)) een spraakkanaal voor de status, of klik op “**Statuskanaal aanmaken**”.

Onder de configuratie vind je het huidige niveau, de vijf niveauknoppen en de **niveauschaal**, die beschrijft wat elk niveau op jouw server gaat doen.

<Settings start="discon" />

### Kanaal van het paneel {#panel-channel}

De knoppen van het paneel vragen geen enkele machtiging: **de toegang tot het kanaal dient als controle**. Kies dus een kanaal dat voor je team is gereserveerd.

- Een kanaal dat voor de hele server zichtbaar is, wordt geweigerd: elk lid zou er het niveau kunnen wijzigen.
- Een spraakkanaal is ook goed: het paneel wordt dan geplaatst in het ingebouwde tekstkanaal ervan.
- “**Paneelkanaal aanmaken**” maakt een kanaal `#discon` aan dat onzichtbaar is voor `@everyone`. Open het daarna voor de rollen van je team.

### Spraakkanaal voor de status <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

Een spraakkanaal waarvan de naam het huidige niveau toont, in één oogopslag zichtbaar in de kanalenlijst: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Niemand kan er verbinding mee maken. “**Statuskanaal aanmaken**” maakt het naast het kanaal van het paneel aan, met dezelfde machtigingen.

Discord beperkt het hernoemen van een kanaal tot ongeveer 2 keer per 10 minuten. Wissel je sneller van niveau, dan kan de naam van het spraakkanaal achterlopen: vertrouw dan op het paneel.

</PremiumCard>

## <BotIcon name="Display" />Het DISCON-paneel {#panel}

Het paneel is een bericht dat in het gekozen kanaal wordt geplaatst. Het toont het huidige niveau, de legenda van de vijf niveaus met hun effecten op jouw server en vijf niveauknoppen. De kleur ervan volgt het huidige niveau.

Klik op de bijbehorende knop om van niveau te wisselen. Kan het niveau maar gedeeltelijk worden toegepast (captcha niet ingesteld, Community-modus ontbreekt, machtiging ontbreekt), dan meldt een waarschuwing, alleen voor jou zichtbaar, dat.

Het DISCON-paneel is ook de [gereserveerde plek van `/display staff`](./display.mdx#staff): je kunt er vanuit `/display staff` blokken aan toevoegen, maar het kanaal ervan stel je alleen in via de DISCON-configuratie.

## <BotIcon name="Logs" />DISCON-logs {#logs}

Elke niveauwijziging wordt vastgelegd in je [serverlogs](./moderation.mdx#logs), met het lid dat haar heeft uitgevoerd:

- “Het **gevarenniveau** is door @Moderator van 5 naar 3 verhoogd.”
- “Het **gevarenniveau** is door @Moderator van 3 naar 5 verlaagd.”

## Veelgestelde vragen {#faq}

### Hoe vergrendel je een hele Discord-server tijdens een raid?

Zet DISCON op niveau 1 via het paneel of via `/settings`. `@everyone` kan dan niet meer schrijven, reageren, praten in spraak of commando's gebruiken, en de machtigingen worden bij het terugschakelen identiek hersteld. Wil je maar bepaalde kanalen sluiten, gebruik dan [`/lock`](./channel-lock.md).

### Welk DISCON-niveau kies je?

Blijf op niveau 5 als alles in orde is en ga uit waakzaamheid naar niveau 4. Op niveau 3 doen alle nieuwkomers de captcha en zijn DM's gesloten. Op niveau 2 komt niemand meer binnen, als de captcha is ingesteld. Niveau 1 belet daarnaast `@everyone` te schrijven.

### Is DISCON gratis?

Ja, het paneel en de vijf niveaus zijn gratis. Het spraakkanaal voor de status is voorbehouden aan [Premium](/premium), net als de actie “**Nieuwkomers kicken**” van de Auto RaidMode, nuttig op niveau 2 en 1 als je geen captcha hebt.

### Wie kan het DISCON-niveau wijzigen?

Iedereen die het kanaal van het paneel ziet. De knoppen controleren geen enkele machtiging: het kanaal, dat voor het team is gereserveerd, dient als filter. Beheerders kunnen ook van niveau wisselen via `/settings`.

### Verandert het DISCON-niveau automatisch tijdens een raid?

Nee. De DISCON wordt altijd door je team aangestuurd. De [Auto RaidMode](./raid-mode.md) blijft de automatische bescherming tegen golven nieuwe leden.

### Wat gebeurt er als je terugschakelt naar niveau 5?

We zetten het gemiddelde verificatieniveau terug en maken ongedaan wat de DISCON had ingeschakeld: captcha, modus van de captcha, het sluiten van DM's, RaidMode en vergrendeling. Wat je zelf had ingeschakeld voordat je omhoogging, blijft staan.

### Werkt niveau 2 zonder captcha?

Ja, maar dan schakelt het de RaidMode in, die nieuwe leden alleen kickt als de actie van de Auto RaidMode “Nieuwkomers kicken” is. Stel de captcha in zodat niveau 2 iedereen tegenhoudt.

### Waarom kunnen sommige leden op niveau 1 nog schrijven?

De vergrendeling haalt het woord alleen bij de rol `@everyone` weg. Een rol die bij binnenkomst wordt gegeven of een kanaalmachtiging die de machtiging om te schrijven geeft, geeft die toch terug. De DISCON-configuratie toont deze toegangen zodat je ze kunt weghalen.

### Is het spraakkanaal voor de status verplicht?

Nee, het is optioneel en alleen voor Premium. Het paneel is genoeg om het niveau aan te sturen en te tonen.
