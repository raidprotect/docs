---
title: "De community inschakelen op een Discord-server"
sidebar_label: Community inschakelen
description: "Schakel de community op je Discord-server in vier stappen in, om het sluiten van DM's en het blokkeren van uitnodigingen van RaidProtect te ontgrendelen."
keywords: ["communityserver", "community inschakelen", "community aanzetten", "communityfuncties"]
---

De community is een modus van Discord die extra beveiligingsinstellingen op je server ontgrendelt. Sommige beveiligingen van RaidProtect steunen erop. Deze gids laat zien hoe je haar inschakelt.

De community is nodig voor:
- het [sluiten van DM's](../features/dm-lock.mdx);
- de [raidmodus](../features/raid-mode.md) en de [Joinlock](../features/join-lock.mdx), **alleen** met de actie tijdens de raid “**Uitnodigingen blokkeren**” (de standaardinstelling).

De [captcha](../features/captcha.md) en de andere acties van de raidmodus (“**Nieuwkomers kicken**”, “**Naar de captcha sturen**”, “**Captcha bevroren tijdens de raid**”) werken zonder Community.

## <BotIcon name="ServerOwner" />Voor je begint {#requirement}

Je moet beheerder zijn van de Discord-server.

## <BotIcon name="Succeed" />De community inschakelen {#steps}

1. **Open de instellingen van je server.** Klik linksboven op de naam van de server en dan op “**Serverinstellingen**”.

2. **Open het tabblad “Community inschakelen”** in de zijbalk en klik dan op “**Aan de slag**”. Heet het tabblad “**Overzicht van de community**”, dan is ze al ingeschakeld: je hoeft niets te doen.

   ![Schermafbeelding van het inschakelen van de Discord-community](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Volg de assistent van Discord**:
   - schakel de verificatie per e-mail in voor alle leden;
   - schakel het filter voor expliciete inhoud in;
   - kies een regelkanaal en een aankondigingskanaal;
   - accepteer de richtlijnen voor communityservers.

4. **Klik op “Instellingen voltooien”.** De badge “Community” verschijnt dan op je server.

## <BotIcon name="Settings" />De beveiliging van RaidProtect inschakelen {#use}

Is de community actief? Stel nu de beveiliging in die haar nodig had, met het [commando `/settings`](../setup.md#settings):

- **[Sluiten van DM's](../features/dm-lock.mdx)**: <SettingsPath to={['Bescherming', "DM's sluiten"]} />, knop “**Bewerken**”.
- **[Raidmodus](../features/raid-mode.md#config)**: <SettingsPath to={['Aankomsten', 'Auto RaidMode']} />, knop “**Configureren**”.

Als een kader je vroeg om Community in te schakelen, klik dan op “**Vernieuwen**”: het verdwijnt zodra Community is ingeschakeld.

## Veelgestelde vragen {#faq}

### Maakt het inschakelen van de community de Discord-server openbaar?

Nee. Discord vermeldt dat op de pagina om haar in te schakelen: de community maakt je server niet zichtbaar in de zoekresultaten van Serververkenning.

### Kan ik RaidProtect gebruiken zonder de community in te schakelen?

Ja. De [captcha](../features/captcha.md) werkt zonder, en de [raidmodus](../features/raid-mode.md#action) ook, als je een andere actie kiest dan “**Uitnodigingen blokkeren**”. Het [sluiten van DM's](../features/dm-lock.mdx) vraagt wel altijd om de community.
