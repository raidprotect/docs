---
title: Kanallås
description: "Kommandoen /lock i RaidProtect låser en kanal på et øyeblikk, så det ikke kan sendes meldinger, midlertidig eller til den låses opp."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : skjult for øyeblikket */}

Noen ganger er det nødvendig å låse en kanal midlertidig, så brukerne ikke kan sende meldinger der. Med låsekommandoen er det en lek!

## 🔒 Lås en kanal {#lock}

Bruk kommandoen: ```/lock [#channel] [duration] [reason] [--silent]```

Denne kommandoen fjerner tillatelsene til å sende meldinger og sende meldinger i tråder fra rollen **@everyone** i den aktuelle kanalen, slik at ingen brukere kan skrive der.

- Erstatt `[#channel]` med omtalen eller [ID-en](../guides/id.mdx) til kanalen som skal låses. Uten kanal låser vi den du kjører kommandoen i. Tekstkanaler, kunngjøringskanaler, talekanaler, forumkanaler, mediekanaler, Stage-kanaler og kategorier godtas, tråder godtas ikke.
- Erstatt `[reason]` for å oppgi hvorfor kanalen er låst (f.eks. *opprydding i chatten*, *viktig kunngjøring* osv.).
- Legg til `--silent` for ikke å varsle noe i kanalen: bare du får bekreftelsen.

:::info
En og samme kanal kan bare låses én gang hvert 10. minutt.
:::

### Lås en kategori {#lock-category}

Når du låser en kategori, låses også alle de synlige kanalene i den (unntatt tråder) på én gang, og `/unlock` på kategorien låser dem opp samtidig. En kanal som allerede er stengt for skriving (regler, kunngjøringer), blir latt være som den er, både ved låsing og opplåsing. Når en midlertidig kategorilås utløper, nevner én enkelt loggline kategorien og antall kanaler som ble låst opp.

### Midlertidig lås {#lock-duration}

Parameteren `[duration]` gjør at **kanalen låses opp automatisk** etter den oppgitte varigheten (f.eks. `15m`, `1h`, `2d`). Nyttig for å roe ned raskt uten å måtte huske å låse opp kanalen manuelt. Varigheten er begrenset til maksimal varighet for en sanksjon.

## 🔓 Lås opp en kanal {#unlock}

Bruk kommandoen: ```/unlock [#channel] [reason] [--silent]```

Denne kommandoen gir rollen **@everyone** tilbake tillatelsene til å sende meldinger slik de var før låsingen, så brukerne kan skrive der igjen. Erstatt `[reason]` for å oppgi hvorfor kanalen er låst opp (f.eks. *diskusjonen er åpnet igjen*, *kunngjøringen er ferdig* osv.). Med `--silent` varsles ingenting i kanalen.

:::warning
For at låsingen skal fungere som den skal, må ingen rolle som er åpen for alle ha uttrykkelig tillatelse til å skrive i kanalen. Ellers kan medlemmer med disse rollene fortsatt snakke. Tillatelsene du har satt for rollene til teamet ditt, er derimot nyttige: de lar staben fortsette å skrive under en `/lock`, og [revisjonen](./audit.md) markerer dem ikke lenger som overflødige.
:::
:::info
Kommandoene `lock` og `unlock` kan [brukes med prefiks](../guides/prefix.md). De krever tillatelsen «**Administrer meldinger**». RaidProtect trenger tillatelsene «**Administrer kanaler**» og «**Administrer roller**» for å endre tillatelsene i kanalen.
:::

## ✏️ Oppsett av hengelåsen {#config}

Du kan velge om låste kanaler skal få nytt navn med en hengelås: `/lock` gir da kanalen navnet `🔒-kanalnavn`, og `/unlock` fjerner prefikset. Da ser du statusen til kanalen rett i kanallisten. Dette alternativet er **slått av som standard**.

Slik slår du hengelåsen på eller av:
1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Verktøy**».
3. Klikk på «**Aktiver**» (eller «**Deaktiver**») ved siden av «**Kanallås**». Knappen fungerer som en bryter, ett klikk er nok.

<Settings start="home:utilities" />

:::info
Navnendringen krever tillatelsen «**Administrer kanaler**».
:::

## Ofte stilte spørsmål {#faq}

### Kan man låse en annen kanal enn den man er i?

Ja, oppgi kanalen som første argument: `/lock #generelt 30m Raid pågår`.

### Hvorfor kan noen medlemmer fortsatt skrive i en låst kanal?

Låsingen fjerner bare skrivetillatelsen for rollen @everyone. En rolle som har uttrykkelig tillatelse til å skrive i kanalen, beholder den.

### Hvordan legger jeg en hengelås til navnet på låste kanaler?

Slå på «Kanallås» i `/settings`, fanen Verktøy. Alternativet er slått av som standard.
