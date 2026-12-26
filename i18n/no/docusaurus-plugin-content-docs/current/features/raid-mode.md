---
title: "Anti-raid for Discord: beskytt serveren din"
heading: "Anti-raid: blokker massive ankomster"
sidebar_label: Anti-raid
description: "Anti-raid i RaidProtect oppdager bølger av kontoer på Discord-serveren din og blokkerer dem automatisk. Innstillinger, kommandoer og vanlige spørsmål."
keywords: ["angrep", "raid", "masseinnmelding", "botraid", "server angrepet", "raidbeskyttelse", "anti-raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Et [Discord-raid](/learn/discord-raid) er en bølge av kontoer som blir med på serveren din i løpet av noen sekunder for å spamme den eller trakassere medlemmene dine. **Anti-raid** i RaidProtect oppdager bølgen og stanser den av seg selv, selv når ingen moderator er pålogget. Du velger hva boten gjør med de nyankomne: blokkere invitasjoner, kaste dem ut eller sende dem til [captchaen](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Hva den brukes til:** stanse en massiv tilstrømning av kontoer, og åpne serveren igjen når bølgen er over.
- <BotIcon name="Time" />**Som standard:** den utløses ved 10 ankomster på 10 sekunder og varer i 5 minutter.
- <BotIcon name="Settings" />**Hvor du stiller den inn:** <SettingsPath to={['Ankomster', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Hvordan fungerer anti-raid? {#raid-mode}

<Anchor id="working" />Under et raid kommer kontoene raskere enn moderatorene dine rekker å utestenge dem. RaidProtect behandler dem derfor ikke én og én: den setter serveren i **raidmodus**, som virker på alle ankomstene samtidig.

1. **Den oppdager bølgen.** **Auto RaidMode** teller ankomstene over 10 sekunder. Over terskelen din slår den på raidmodus.
2. **Den blokkerer de nyankomne.** Som standard stenger Discord invitasjonene. Du kan velge [en annen handling](#action).
3. **Den tar seg av bølgen.** Kontoene som allerede er kommet inn, kastes ut, eller sendes tilbake bak captchaen hvis du har valgt en captcha-handling.
4. **Den åpner serveren igjen.** Raidmodus slås av etter [varigheten du har valgt](#duration), maks 24 timer.

En melding i loggkanalen din varsler om hver aktivering og hver deaktivering. [Velkomstmeldingen](./onboarding.md#welcome-message) settes på pause i mellomtiden, for ikke å fylle velkomstkanalen.

## <BotIcon name="Settings" />Sett opp automatisk anti-raid {#config}

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Auto RaidMode**».
4. Slå den på med bryteren øverst til høyre.

Alle innstillingene nedenfor står på denne skjermen. RaidProtect trenger tillatelsen **Administrer server**.

<Settings start="antiraid" />

### Antall ankomster {#threshold}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Antall medlemmer / 10 sekunder']} />

Velg 10, 15, 20 eller 30 medlemmer på 10 sekunder, eller en «**Egendefinert verdi**». Mellom 10 og 20 passer for de fleste servere. Hvis mange medlemmer ofte kommer samtidig hos deg, bør du øke tallet: ellers kan en enkel kunngjøring eller et partnerskap utløse raidmodus uten at det er noe raid (en falsk positiv).

### Varighet {#duration}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Varighet før deaktivering']} />

Velg 1, 2, 5 eller 10 minutter, eller en «**Egendefinert verdi**» fra 10 sekunder til 24 timer (for eksempel `5m 30s`). Som standard varer raidmodus i 5 minutter.

### Handling under raidet {#action}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Handling under raidet']} />

| Handling | Hva som skjer med de nye kontoene | Tilgjengelighet |
|---|---|---|
| «**Blokker invitasjoner**» (standard) | Discord stenger invitasjonene til serveren, ingen kommer inn. | Gratis, krever fellesskap |
| «**Kast ut nyankomne**» | Hver nyankommen kastes ut, med en privat melding som ber vedkommende komme tilbake etter raidet. | <PremiumTag /> |
| «**Send til captcha**» | De nyankomne må bestå captchaen for å komme inn. | Gratis, krever aktiv captcha |
| «**Captcha på vent under raidet**» | De nyankomne venter til bølgen er over før de tar captchaen. | Gratis, krever aktiv captcha |

:::warning
«**Blokker invitasjoner**» krever Discords fellesskapsfunksjoner. [Sjekk at fellesskap er slått på på serveren din.](../guides/community.md) De andre handlingene fungerer uten.

Hvis du velger en captcha-handling mens captchaen ikke kan brukes, kaster RaidProtect ut bølgen og blokkerer deretter invitasjonene.
:::

:::tip
Med en captcha-handling setter du [utløsingen av captchaen](./captcha.md#trigger) på **Automatisk**: de nye medlemmene tar den da bare under et raid.
:::

#### Kast ut nyankomne <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Handlingen «**Kast ut nyankomne**» fungerer uten Discord-fellesskap. Den erstatter den gamle bryteren «**Utkastelsesmodus**». Hvis Premium utløper, går handlingen tilbake til «**Blokker invitasjoner**».

</PremiumCard>

### Lukk DM-er under et raid {#close-dm}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Lukk DM-er']} />

Raiderne bruker ofte anledningen til å sende [svindel](/learn/token-grabber) og phishing til medlemmene dine i private meldinger. Med dette alternativet stenges DM-ene mellom serverens medlemmer så snart Auto RaidMode slås på, og går tilbake til den forrige innstillingen når den slås av.

Det gjelder bare med handlingen «**Blokker invitasjoner**». For å stenge DM-er permanent bruker du [stenging av DM-er](./dm-lock.mdx).

## <BotIcon name="Alert" />Slå raidmodus på eller av manuelt {#enable}

Ser du et raid begynne under terskelen, eller venter du et angrep? Ikke vent på oppdagelsen.

<Command name="/raidmode [status] [duration]" />

- **Uten alternativ** viser kommandoen tilstanden til raidmodus, med en knapp for å slå den på eller av.
- <Anchor id="disable" />**`[status]`**: `True` for å slå den på, `False` for å slå den av.
- **`[duration]`**: for eksempel `30m` eller `2h`, maks 24 timer. Uten varighet gjelder den til Auto RaidMode.

Manuell raidmodus bruker den samme [handlingen](#action) som Auto RaidMode. Kommandoen kan også [brukes med prefiks](../guides/prefix.md).

For å stenge serveren for nye medlemmer i mer enn 24 timer bruker du heller [Join lock](./join-lock.mdx) med `/joinlock`.

## <BotIcon name="User" />La et medlem komme inn under et raid {#bypass-raid}

Venter du noen du stoler på? Gi dem 10 minutter til å bli med på serveren uten å bli kastet ut.

<Command name="/bypass raid [user]" />

Erstatt `[user]` med brukerens [ID](../guides/id.mdx). Uten bruker viser kommandoen listen over godkjente medlemmer, maks 7 samtidig.

:::warning
Denne kommandoen er bare nyttig med handlingen «**Kast ut nyankomne**». Hvis invitasjonene er blokkert, slipper Discord ingen inn. Med en captcha-handling bruker du [bypass av captchaen](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Avvis kontoer som er for nye {#minage}

Raid bruker ofte kontoer som ble opprettet samme dag. Du kan avvise dem hele året, ikke bare under en bølge.

<FeatureCard icon="Calendar" title="Minimumsalder på kontoen" to="/docs/features/onboarding#minage">

Velg alderen som kreves og hva som skjer med kontoer som er for unge: utkastelse, karantene til den påkrevde alderen, eller venting bak captchaen.

</FeatureCard>

### Godkjenn en ny konto {#bypass-minage}

<Command name="/bypass minage [user]" />

Alt er forklart i [bypass av minimumsalderen](./onboarding.md#bypass-minage).

## Ofte stilte spørsmål {#faq}

### Discord-serveren min blir raidet, hva gjør jeg?

Slå på raidmodus med en gang med `/raidmode` for å stanse ankomstene. Hvis raiderne som allerede er inne, spammer, kan du låse de berørte kanalene med [`/lock`](./channel-lock.md), eller sette [DISCON](./discon.md) på nivå 1 for å fjerne retten til å skrive fra `@everyone`. Når det har roet seg, utestenger du de gjenværende kontoene og reparerer berørte kanaler eller roller med [sikkerhetskopiene](./backup.md).

### Hvordan beskytter jeg Discord-serveren min mot raid?

Slå på Auto RaidMode, krev en [minimumsalder på kontoen](./onboarding.md#minage) og legg til en [captcha](./captcha.md) ved inngangen. [Anti-spam](./anti-spam.mdx) tar seg av meldingene til de som slipper gjennom likevel.

### Er anti-raid i RaidProtect gratis?

Ja. Den automatiske oppdagelsen, kommandoen `/raidmode`, blokkeringen av invitasjoner og de to captcha-handlingene er gratis. Bare handlingen «**Kast ut nyankomne**» er forbeholdt [Premium](/premium)-servere.

### Raidmodus slo seg på uten raid, hvordan unngår jeg det?

Mange medlemmer kom samtidig, for eksempel etter en kunngjøring. Slå den av med `/raidmode`, og øk deretter [antall ankomster](#threshold) i innstillingene til Auto RaidMode.

### Hva er forskjellen mellom anti-raid og anti-spam?

Anti-raid overvåker **ankomstene**: den stanser en bølge av kontoer som blir med på serveren. [Anti-spam](./anti-spam.mdx) overvåker **meldingene**: den sanksjonerer et medlem som sender for mange.

### Slår raidmodus seg på automatisk?

Ja. Som standard slår vi på raidmodus så snart 10 brukere blir med på serveren din i løpet av 10 sekunder. Denne terskelen kan justeres i innstillingene til Auto RaidMode.

### Hva gjør raidmodus med nye ankomster?

Det kommer an på handlingen du har valgt: blokkere invitasjoner (standard), kaste ut de nyankomne ([Premium](/premium)), sende dem til captchaen, eller la dem vente bak en captcha på vent til bølgen er over.

### Hvordan slår jeg på raidmodus manuelt?

En bruker med tillatelsen til å kaste ut medlemmer kjører kommandoen `/raidmode`. En melding publiseres da i loggkanalen for å melde fra om aktiveringen, og den valgte handlingen brukes på de nyankomne.

### Slår raidmodus seg av av seg selv?

Ja. Den slås av etter varigheten du valgte i `/raidmode`, eller ellers etter varigheten til Auto RaidMode (5 minutter som standard, maks 24 timer). Du kan stanse den tidligere med den samme kommandoen.

### Må jeg slå på Discord-fellesskap?

Bare for handlingen «**Blokker invitasjoner**», som bruker Discords stenging av invitasjoner. Handlingene «**Kast ut nyankomne**», «**Send til captcha**» og «**Captcha på vent under raidet**» fungerer uten.

### Kan jeg la et legitimt medlem bli med under et raid?

Ja, med kommandoen `/bypass raid [user]` når handlingen er «**Kast ut nyankomne**»: medlemmet har da 10 minutter på seg til å bli med uten å bli kastet ut (maks 7 brukere med bypass samtidig). Med captcha-handlingene bruker du `/bypass captcha [user]`.
