---
title: "Lås en Discord-kanal: /lock och /unlock"
heading: "Lås en kanal eller en kategori"
sidebar_label: Kanallåsning
description: "Lås en Discord-kanal eller en hel kategori med /lock: ingen kan skriva där, så länge du väljer eller tills du kör /unlock."
keywords: ["hindra att skriva", "låsa kanal", "stänga en kanal", "lock", "unlock", "skrivskyddad"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : dold tills vidare */}

Ett gräl som hettar till, spam, ett inlägg som ska förbli synligt? Med `/lock` låser du en Discord-kanal: medlemmarna kan fortfarande läsa den men inte skriva. Den öppnas igen med `/unlock`, eller av sig själv efter den tid du valt.

<InBrief>

- <BotIcon name="Locking" />**Vad den gör:** hindrar medlemmar från att skriva i en kanal eller kategori medan du lugnar ner läget.
- <BotIcon name="Time" />**Som standard:** kanalen förblir låst till `/unlock`, om du inte anger en varaktighet.
- <BotIcon name="SupportsCommand" />**Kommandon:** `/lock` och `/unlock`

</InBrief>

## <BotIcon name="Locking" />Lås en kanal {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect tar bort behörigheten att skicka meddelanden från rollen `@everyone` i kanalen och dess trådar.

- **`[#channel]`**: omnämnandet eller [ID:t](../guides/id.mdx) för kanalen. Utan kanal låser vi den där du kör kommandot.
- **`[duration]`**: kanalen [låses upp av sig själv](#lock-duration) efter den tiden.
- **`[reason]`**: varför kanalen är låst (*chattrensning*, *viktigt meddelande* …).
- **`--silent`**: inget meddelas i kanalen, bara du får bekräftelsen.

Kommandot fungerar på textkanaler, nyhetskanaler, röstkanaler, forum, mediekanaler, scenkanaler och kategorier, men inte på trådar. Samma kanal kan bara låsas en gång var 10:e minut.

:::warning
`/lock` påverkar bara `@everyone`. Om en roll som alla har uttryckligen får skriva i kanalen kan dess medlemmar fortfarande chatta: ta bort den behörigheten från rollen.

För ditt teams roller är den behörigheten tvärtom användbar: personalen kan fortsätta skriva under en `/lock`. [Granskningen](./audit.md) flaggar den inte längre som överflödig.
:::

### Tillfällig låsning {#lock-duration}

Lägg till en `[duration]`, till exempel `15m`, `1h` eller `2d`, så **låser RaidProtect upp kanalen automatiskt**. Du behöver inte tänka på det. Varaktigheten kan inte överstiga den längsta tillåtna varaktigheten för en sanktion.

### Lås en kategori {#lock-category}

Ange en kategori i stället för en kanal: alla dess synliga kanaler (utom trådar) låses på en gång, och `/unlock` på kategorin låser upp dem tillsammans.

En kanal som redan är stängd för skrivning (regler, meddelanden) lämnas som den är, både vid låsning och upplåsning. När en tillfällig kategorilåsning löper ut skrivs en enda loggrad som nämner kategorin och antalet upplåsta kanaler.

## <BotIcon name="Key" />Lås upp en kanal {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect återställer `@everyone`s behörigheter att skicka meddelanden som de var före låsningen. Du kan ange en `[reason]` (*diskussionen öppnad igen*, *meddelandet klart* …). Med `--silent` meddelas inget i kanalen.

`/lock` och `/unlock` kan också [användas med prefix](../guides/prefix.md). För att ändra kanalens behörigheter behöver RaidProtect ”**Hantera kanaler**” och ”**Hantera roller**”.

## <BotIcon name="Settings" />Visa ett hänglås i kanalnamnet {#config}

Med det här alternativet döper `/lock` om kanalen till `🔒-kanalnamn` och `/unlock` tar bort hänglåset. Dina medlemmar ser kanalens status direkt i listan. Det är **inaktiverat som standard**.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Verktyg**”.
3. Klicka på ”**Aktivera**” (eller ”**Stäng av**”) bredvid ”**Kanallåsning**”.

<Settings start="home:utilities" />

Namnbytet kräver behörigheten ”**Hantera kanaler**”.

## Vanliga frågor {#faq}

### Hur låser jag en kanal på Discord?

Skriv `/lock` i kanalen som ska stängas, eller `/lock #kanal` från en annan kanal. Medlemmarna kan inte skriva där förrän du kör `/unlock`. Du behöver behörigheten ”**Hantera meddelanden**”.

### Hur låser jag en Discord-kanal tillfälligt?

Lägg till en varaktighet i kommandot, till exempel `/lock #allmänt 1h`. RaidProtect låser upp kanalen av sig själv när tiden gått.

### Kan man låsa en annan kanal än den man befinner sig i?

Ja, ange kanalen som första argument: `/lock #allmänt 30m Raid pågår`.

### Hur låser jag flera kanaler på en gång?

Lägg dem i en kategori och lås kategorin med `/lock`: alla dess synliga kanaler låses på en gång. För att tysta hela servern under en attack, sätt i stället [DISCON](./discon.md) på nivå 1.

### Varför kan vissa medlemmar fortfarande skriva i en låst kanal?

Låsningen tar bara bort skrivrätten från rollen `@everyone`. En roll som har en uttrycklig behörighet att skriva i kanalen behåller den.

### Hur lägger jag till ett hänglås i namnet på låsta kanaler?

Aktivera ”Kanallåsning” i `/settings`, fliken Verktyg. Alternativet är inaktiverat som standard.
