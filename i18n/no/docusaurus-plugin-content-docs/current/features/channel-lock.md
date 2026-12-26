---
title: "Låse en Discord-kanal: /lock og /unlock"
heading: "Lås en kanal eller en kategori"
sidebar_label: Kanallås
description: "Lås en Discord-kanal eller en hel kategori med /lock: ingen får skrive der, så lenge du vil eller til du bruker /unlock."
keywords: ["nekte å skrive", "låse kanal", "stenge en kanal", "lock", "unlock", "skrivebeskyttet"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : skjult for øyeblikket */}

Et krangel som eskalerer, spam, en kunngjøring som skal bli stående? Med `/lock` låser du en Discord-kanal: medlemmene kan fortsatt lese den, men ikke skrive. Den åpnes igjen med `/unlock`, eller av seg selv etter tiden du velger.

<InBrief>

- <BotIcon name="Locking" />**Hva den brukes til:** hindre medlemmene i å skrive i en kanal eller kategori, mens du får ro igjen.
- <BotIcon name="Time" />**Som standard:** kanalen forblir låst til `/unlock`, med mindre du oppgir en varighet.
- <BotIcon name="SupportsCommand" />**Kommandoene:** `/lock` og `/unlock`

</InBrief>

## <BotIcon name="Locking" />Låse en kanal {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect fjerner tillatelsen til å sende meldinger for rollen `@everyone`, i kanalen og i trådene.

- **`[#channel]`**: omtalen eller [ID-en](../guides/id.mdx) til kanalen. Uten kanal låser vi den du kjører kommandoen i.
- **`[duration]`**: kanalen [låses opp av seg selv](#lock-duration) etter denne tiden.
- **`[reason]`**: hvorfor kanalen er låst (*rydding av chatten*, *viktig kunngjøring* …).
- **`--silent`**: ingenting kunngjøres i kanalen, bare du får bekreftelsen.

Kommandoen fungerer på tekstkanaler, kunngjøringskanaler, talekanaler, forum, mediekanaler, scenekanaler og kategorier, men ikke på tråder. En kanal kan bare låses én gang hvert 10. minutt.

:::warning
`/lock` virker bare på `@everyone`. Hvis en rolle som alle har, uttrykkelig har tillatelse til å skrive i kanalen, kan medlemmene fortsatt snakke: fjern tillatelsen fra den rollen.

For teamets roller er denne tillatelsen derimot nyttig: staben beholder ordet under en `/lock`. [Revisjonen](./audit.md) melder den ikke lenger som overflødig.
:::

### Midlertidig lås {#lock-duration}

Legg til en `[duration]`, for eksempel `15m`, `1h` eller `2d`, så **låser RaidProtect opp kanalen automatisk**. Du trenger ikke tenke på det. Varigheten kan ikke overstige den lengste varigheten for en sanksjon.

### Lås en kategori {#lock-category}

Oppgi en kategori i stedet for en kanal: alle de synlige kanalene (unntatt tråder) låses på én gang, og `/unlock` på kategorien låser dem opp sammen.

En kanal som allerede er stengt for skriving (regler, kunngjøringer), blir latt være som den er, både ved låsing og opplåsing. Når en midlertidig kategorilås utløper, nevner én enkelt loggslinje kategorien og antall kanaler som er låst opp.

## <BotIcon name="Key" />Låse opp en kanal {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect gir `@everyone` tillatelsene til å sende meldinger tilbake slik de var før låsingen. Du kan oppgi en `[reason]` (*diskusjonen er åpnet igjen*, *kunngjøringen er ferdig* …). Med `--silent` kunngjøres ingenting i kanalen.

`/lock` og `/unlock` kan også [brukes med prefiks](../guides/prefix.md). For å endre tillatelsene i kanalen trenger RaidProtect «**Administrer kanaler**» og «**Administrer roller**».

## <BotIcon name="Settings" />Vise en hengelås i kanalnavnet {#config}

Med dette alternativet gir `/lock` kanalen navnet `🔒-kanalnavn`, og `/unlock` fjerner hengelåsen. Medlemmene ser tilstanden til kanalen rett i listen. Det er **slått av som standard**.

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Verktøy**».
3. Klikk på «**Aktiver**» (eller «**Deaktiver**») ved siden av «**Kanallås**».

<Settings start="home:utilities" />

Navnendringen krever tillatelsen «**Administrer kanaler**».

## Ofte stilte spørsmål {#faq}

### Hvordan låser jeg en kanal på Discord?

Skriv `/lock` i kanalen som skal stenges, eller `/lock #kanal` fra en annen kanal. Medlemmene kan ikke skrive der før du bruker `/unlock`. Du trenger tillatelsen «**Administrer meldinger**».

### Hvordan låser jeg en Discord-kanal midlertidig?

Legg en varighet til kommandoen, for eksempel `/lock #generelt 1h`. RaidProtect låser opp kanalen av seg selv til slutt.

### Kan jeg låse en annen kanal enn den jeg er i?

Ja, oppgi kanalen som første argument: `/lock #generelt 30m Raid pågår`.

### Hvordan låser jeg flere kanaler samtidig?

Legg dem i en kategori og lås kategorien med `/lock`: alle de synlige kanalene låses på én gang. For å stoppe all skriving på hele serveren under et angrep kan du heller sette [DISCON](./discon.md) på nivå 1.

### Hvorfor kan noen medlemmer fortsatt skrive i en låst kanal?

Låsingen fjerner bare skrivetillatelsen for rollen `@everyone`. En rolle som har uttrykkelig tillatelse til å skrive i kanalen, beholder den.

### Hvordan legger jeg en hengelås i navnet på låste kanaler?

Slå på «Kanallås» i `/settings`, fanen Verktøy. Alternativet er slått av som standard.
