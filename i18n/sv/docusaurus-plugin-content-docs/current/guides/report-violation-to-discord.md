---
title: "Anmäl ett meddelande eller konto till Discord"
heading: "Anmäl ett meddelande, ett konto eller en server till Discord"
sidebar_label: Anmäl ett regelbrott till Discord
description: "Anmäl ett meddelande, en profil eller en server till Discord, steg för steg: var du klickar, vilka bevis du sparar och vad som händer sedan."
keywords: ["anmäla till Discord", "kontakta Discord", "Trust and Safety", "trakasserier", "hot"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

Trakasserar en användare dina medlemmar, sprider olagligt innehåll eller publicerar privat information? Att banna användaren skyddar din server, men kontot finns kvar på andra ställen. Anmäl det till Discords **Trust & Safety**-team: om regelbrottet bekräftas riskerar användaren en varning, och i värsta fall att kontot raderas.

## <BotIcon name="Warning" />Vilka regelbrott ska anmälas? {#types-of-violations}

- **Anmäl till Discord:** beteenden som är **skadliga för communityn** (spam, spridning av olagligt innehåll osv.) och **allvarlig skada för en person** (doxxing, trakasserier).
- **Lös utan Discord:** vid mindre allvarliga beteenden kan du **banna** användaren från din server eller [blockera hen](https://support.discordapp.com/hc/sv-se/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9) på hela Discord.
- **Om du inte är moderator på servern:** meddela även serverns modereringsteam, som är skyldigt att agera.

Discords regler beskrivs i dess [Communityriktlinjer](https://discord.com/guidelines). [Användarvillkoren](https://discord.com/terms) är mer juridiska och svårare att läsa.

## <BotIcon name="Report" />Anmäl från Discord {#report-to-tns}

Det här är det snabbaste sättet: Discord får meddelandet direkt, med avsändare och datum.

<Figure caption="Anmälan görs från meddelandets meny.">
  <ReportScene />
</Figure>

### Ett meddelande {#report-message}

1. **Högerklicka** på meddelandet, eller **tryck länge** på mobil.
2. Välj ”**Anmäl meddelande**”.
3. Välj regelbrottet, beskriv det på nästa skärm och skicka.

:::warning
**Anmäl innan du raderar.** När meddelandet är borta kan du inte längre anmäla det. Att banna avsändaren och samtidigt radera hens senaste meddelanden har samma effekt.
:::

### En profil {#report-profile}

Bryter användarnamnet, profilbilden eller biografin mot reglerna? Öppna profilen, klicka på de **tre prickarna** och sedan ”**Anmäl profil**”. Markera det som är problemet.

### En server {#report-server}

På mobil trycker du på **servernamnet** och bläddrar ner till ”**Anmäl server**”. Hittar du inte alternativet, anmäl flera meddelanden från servern: det är de som visar regelbrottet.

## <BotIcon name="Search" />Spara bevis {#evidence}

<Anchor id="recover-evidences" />Spara **länken** till varje meddelande, särskilt vid upprepade händelser eller en polisanmälan: högerklicka på meddelandet och välj ”**Kopiera meddelandelänk**”. Anteckna också kontots [ID](./id.mdx), som är detsamma även när användaren byter namn.

En skärmbild ensam bevisar inte särskilt mycket för Discord, eftersom den är lätt att förfalska. Den är ändå användbar för ditt team.

:::danger
Vid omedelbar fara, kontakta först nödtjänsterna i ditt land. Discord kan inte ingripa i deras ställe.
:::

## <BotIcon name="Info" />Anmäl olagligt innehåll i Europeiska unionen {#dsa}

Bor du i Europeiska unionen kan du också anmäla olagligt innehåll med formuläret **[discord.com/report](https://discord.com/report)**. Det frågar efter meddelandelänken.

## <BotIcon name="Time" />Vad händer sedan? {#discord-response}

- **Din anmälan är anonym.** Discord berättar inte för personen vem som har anmält.
- **Tiden beror på hur allvarligt det är.** För det europeiska formuläret siktar Discord på 24 till 48 timmar för allvarliga fall och ungefär en vecka för de andra.
- **Du får inte alltid något svar.** Discord kan radera innehållet, varna eller stänga av kontot, utan att berätta detaljerna för dig.
- **Skicka inte samma anmälan tio gånger:** dubbletter gör handläggningen långsammare.

Skydda under tiden din server: [banna](../features/moderation.mdx#ban) kontot och spara spår med [loggarna](../features/logs.md).
