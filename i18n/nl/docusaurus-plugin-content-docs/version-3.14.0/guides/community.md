---
title: Community inschakelen
description: "Schakel Community van Discord in op je server om de beveiligingsinstellingen vrij te spelen die RaidProtect nodig heeft: DM's sluiten, raidmodus en meer."
---

Door Community in te schakelen komen verschillende geavanceerde beveiligingsinstellingen van Discord beschikbaar, die sommige functies van RaidProtect nodig hebben:
- [DM's sluiten](../features/dm-lock.mdx) (**DM Lock**);
- de [raidmodus](../features/raid-mode.md) en de [Joinlock](../features/join-lock.mdx), **alleen** met de actie tijdens de raid “**Uitnodigingen blokkeren**” (de standaardinstelling).

De [captcha](../features/captcha.md) en de andere acties van de raidmodus (“**Nieuwkomers kicken**”, “**Naar de captcha sturen**”, “**Captcha bevroren tijdens de raid**”) werken zonder Community.

## 🚦 Vereisten {#requirement}

- Beheerder zijn van de Discord-server.

## 🚩 De communityfuncties inschakelen {#steps}

1. **Open de instellingen van je server**
   - Klik linksboven op de naam van de server > “Serverinstellingen”.

2. **Ga naar het gedeelte “Community”**
   - Ga in de zijbalk naar het tabblad **Community inschakelen** en klik op **Aan de slag**.

:::note
Als Community al is ingeschakeld op je server, heet dit gedeelte **Community-overzicht**.
:::

3. **Volg de installatiewizard**
   - Schakel e-mailverificatie in voor alle leden.
   - Schakel het filter voor expliciete inhoud in.
   - Stel een regelskanaal en een aankondigingskanaal in.
   - Accepteer de richtlijnen voor communityservers.

4. **Rond de configuratie af**
   - Klik op “Instelling voltooien”. De badge “Community” verschijnt op je server zodra de activering is afgerond.

![Schermafbeelding van het inschakelen van Discord Community](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 De modules DM Lock en raidmodus gebruiken na het inschakelen {#use}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open voor [DM's sluiten](../features/dm-lock.mdx) het tabblad “**Bescherming**” en klik op “**Bewerken**” naast “**DM's sluiten**”.
3. Open voor de [raidmodus](../features/raid-mode.md#config) het tabblad “**Aankomsten**” en klik op “**Configureren**” naast “**Auto RaidMode**”.

Als een kader je vroeg om Community in te schakelen, klik dan op “**Vernieuwen**”: het verdwijnt zodra Community is ingeschakeld.
