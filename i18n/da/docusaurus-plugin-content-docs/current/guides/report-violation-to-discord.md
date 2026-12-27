---
title: "Anmeld en besked eller en konto til Discord"
heading: "Anmeld en besked, en konto eller en server til Discord"
sidebar_label: Anmeld en overtrædelse til Discord
description: "Anmeld en besked, en profil eller en server til Discord, trin for trin: hvor du skal klikke, hvilke beviser du skal gemme, og hvad der sker bagefter."
keywords: ["anmeld til Discord", "kontakt Discord", "Trust and Safety", "chikane", "trusler"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

Chikanerer en bruger dine medlemmer, deler ulovligt indhold eller offentliggør private oplysninger? At bandlyse vedkommende beskytter din server, men kontoen er stadig aktiv andre steder. Anmeld brugeren til Discords **Trust & Safety**-team: hvis overtrædelsen viser sig at være reel, risikerer vedkommende en advarsel og i værste fald, at kontoen bliver slettet.

## <BotIcon name="Warning" />Hvilke overtrædelser skal man anmelde? {#types-of-violations}

- **Anmeld til Discord:** adfærd, der er **skadelig for fællesskabet** (spam, promovering af ulovligt indhold osv.), og **groft krænkende handlinger mod en person** (doxxing, chikane).
- **Løs uden Discord:** ved mindre alvorlig adfærd kan du **bandlyse** brugeren fra din server eller [blokere](https://support.discordapp.com/hc/da/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9) vedkommende på hele Discord.
- **Hvis du ikke er moderator på serveren:** giv også serverens modereringsteam besked. Det har pligt til at handle.

Discords regler er beskrevet i dets [Retningslinjer for community](https://discord.com/guidelines). Dets [Servicevilkår](https://discord.com/terms) er mere juridiske og sværere at læse.

## <BotIcon name="Report" />Anmeld fra Discord {#report-to-tns}

Det er den hurtigste metode: Discord modtager beskeden direkte, med afsender og dato.

<Figure caption="Anmeldelsen foretages fra beskedens menu.">
  <ReportScene />
</Figure>

### En besked {#report-message}

1. **Højreklik** på beskeden, eller **tryk længe** på mobil.
2. Vælg »**Anmeld besked**«.
3. Vælg overtrædelsen, uddyb den på næste skærmbillede, og send.

:::warning
**Anmeld, før du sletter.** Når beskeden er slettet, kan du ikke længere anmelde den. Hvis du bandlyser afsenderen og sletter vedkommendes seneste beskeder, har det samme virkning.
:::

### En profil {#report-profile}

Overtræder brugernavnet, avataren eller bioen reglerne? Åbn profilen, klik på de **tre prikker**, og vælg derefter »**Anmeld profil**«. Sæt kryds ved det, der er problemet.

### En server {#report-server}

På mobil skal du trykke på **servernavnet** og derefter rulle ned til »**Anmeld server**«. Hvis du ikke kan finde muligheden, så anmeld flere af serverens beskeder: det er dem, der viser overtrædelsen.

## <BotIcon name="Search" />Gem beviser {#evidence}

<Anchor id="recover-evidences" />Gem **linket** til hver besked, især ved gentagne hændelser eller en klage: højreklik på beskeden, og vælg derefter »**Kopiér beskedlink**«. Notér også kontoens [ID](./id.mdx), som forbliver det samme, når brugeren skifter navn.

Et skærmbillede alene beviser ikke meget over for Discord, for det er nemt at forfalske. Det er stadig nyttigt for dit hold.

:::danger
Ved umiddelbar fare skal du først kontakte nødtjenesterne i dit land. Discord kan ikke gribe ind i stedet for dem.
:::

## <BotIcon name="Info" />Anmeld ulovligt indhold i Den Europæiske Union {#dsa}

Hvis du bor i Den Europæiske Union, kan du også anmelde ulovligt indhold med formularen **[discord.com/report](https://discord.com/report)**. Den beder om beskedens link.

## <BotIcon name="Time" />Og bagefter? {#discord-response}

- **Din anmeldelse er anonym.** Discord fortæller det ikke til den person, der er blevet anmeldt.
- **Tiden afhænger af alvoren.** Ved den europæiske formular sigter Discord mod 24 til 48 timer for alvorlige tilfælde og omkring en uge for de andre.
- **Du får ikke altid et svar.** Discord kan slette indholdet, advare eller suspendere kontoen uden at give dig detaljerne.
- **Send ikke den samme anmeldelse ti gange:** dubletter forsinker behandlingen.

I mellemtiden kan du beskytte din server: [bandlys](../features/moderation.mdx#ban) kontoen, og gem et spor med [logs](../features/logs.md).
