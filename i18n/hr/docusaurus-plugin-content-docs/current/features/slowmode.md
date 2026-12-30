---
title: "Automatski slowmode na Discordu: usporite kanal"
heading: "Preventivni slowmode: usporite kanal koji izmiče kontroli"
sidebar_label: Preventivni slowmode
description: "Preventivni slowmode sam podešava usporeni način vaših Discord kanala: raste kad poruke stižu prebrzo, a u mirnijem razdoblju se spušta."
keywords: ["spori način", "slowmode", "usporiti chat", "previše poruka", "prebrz kanal"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Najava, prijenos uživo, nalet novih članova ili početak [raida](/learn/discord-raid), i kanal se pomiče prebrzo da bi se mogao čitati. **Preventivni slowmode** RaidProtecta tada automatski prilagođava [usporeni način](./moderation.mdx#slowmode) vaših Discord kanala: raste kad se kanal pretrpa, a spušta se kad se smiri. Vaši moderatori ne moraju ga više podešavati ručno.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Čemu služi:** da kanal ostane čitljiv kad stiže mnogo poruka, bez sankcioniranja ikoga.
- <BotIcon name="Filter" />**Zadano:** 30 poruka u minuti, s usporenim načinom između 0 sekundi i 2 minute.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Zaštita', 'Preventivni slowmode']} />

</InBrief>

## <BotIcon name="Time" />Kako radi preventivni slowmode? {#working}

Fiksni usporeni način smeta svima kad je kanal miran, a može biti nedovoljan kad se kanal pretrpa. RaidProtect ga zato prilagođava broju stvarno poslanih poruka.

1. **Vi određujete protok.** Za svaki regulirani kanal birate koliko poruka u minuti smije primiti (zadano 30).
2. **Usporeni način raste.** Čim kanal premaši taj protok, odmah povećavamo razmak između dviju poruka istog člana.
3. **Spušta se.** Kad se kanal smiri, usporeni način postupno se vraća prema minimumu.

Usporeni način uvijek ostaje između **minimalnog slowmodea** i **maksimalnog slowmodea** koje ste odredili za kanal. U Discordovu zapisniku revizije svaka promjena nosi razlog „Automatski slowmode”.

## <BotIcon name="Settings" />Podešavanje preventivnog slowmodea {#config}

### Dodavanje reguliranog kanala {#add}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**”.
3. Kliknite „**Postavi**” pokraj „**Preventivni slowmode**”.
4. Kliknite „**Dodaj**” pokraj slobodnog mjesta.
5. Odaberite kanal: tekstualni, kanal za najave, glasovni ili kanal za konferencije.

<Settings start="slowmode" />

Na poslužitelju možete regulirati **6 kanala**. Za glasovni kanal usporeni način primjenjuje se na njegov ugrađeni tekstualni kanal.

:::warning Potrebno dopuštenje
RaidProtect mora imati dopuštenje `Upravljanje kanalima` u svakom reguliranom kanalu.
:::

### Podešavanje kanala {#channel}

<SettingsPath to={['Zaštita', 'Preventivni slowmode']} />

Kliknite „**Izmijeni**” pokraj kanala, zatim odaberite „**Protok poruka**”, „**Minimalni slowmode**” i „**Maksimalni slowmode**”.

<Settings start="slowmodeChannel" />

| Postavka | Ponuđene vrijednosti | Zadano |
|---|---|---|
| **Protok poruka** | od 5 do 120 poruka u minuti | 30 poruka / min |
| **Minimalni slowmode** | od 0 do 10 sekundi | 0 sekundi (bez minimuma) |
| **Maksimalni slowmode** | od 5 sekundi do 10 minuta | 2 minute |

Za vrijednost koje nema na popisu kliknite „**Prilagodi**” i upišite vlastite vrijednosti (na primjer `40` poruka u minuti, minimum od `0s`, maksimum od `2m 30s`). Usporeni način ne može prijeći 6 sati, što je Discordovo ograničenje.

<SettingsModal name="slowmodeCustom" />

Sa zaslona kanala možete i:

- **isključiti ili ponovno pokrenuti regulaciju** prekidačem gore desno. Isključivanjem se usporeni način kanala vraća na 0;
- **kopirati ove postavke** na sve regulirane kanale pomoću „**Primijeni na sve regulirane kanale**”;
- **osloboditi mjesto** pomoću „**Obriši**”.

## <BotIcon name="ChannelText" />Ručno podešavanje usporenog načina naredbom /slowmode {#manual}

Ako moderator upotrijebi [naredbu `/slowmode`](./moderation.mdx#slowmode) na reguliranom kanalu, primjenjuje se njegova vrijednost, a **automatska regulacija se za taj kanal isključuje**. O tome stiže poruka. Da biste je ponovno pokrenuli, uključite je na zaslonu kanala u `/settings`.

## Često postavljana pitanja {#faq}

### Kako postaviti automatski slowmode na Discordu?

Uz [Premium](/premium) poslužitelj otvorite `/settings`, karticu „**Zaštita**”, pa „**Preventivni slowmode**” i [dodajte kanal](#add). RaidProtect zatim prilagođava usporeni način prema broju poruka u minuti.

### Je li preventivni slowmode besplatan?

Ne, rezerviran je za [Premium](/premium) poslužitelje. To se ne odnosi na [naredbu `/slowmode`](./moderation.mdx#slowmode), kojom se usporeni način kanala podešava ručno.

### Koliko najviše može trajati slowmode na Discordu?

6 sati između dviju poruka: to je Discordovo ograničenje. S preventivnim slowmodeom maksimum birate za svaki kanal, a zadano su 2 minute.

### Koja je razlika između preventivnog slowmodea i anti-spama?

[Anti-spam](./anti-spam.mdx) sankcionira članove koji spamaju. Preventivni slowmode ne sankcionira nikoga: usporava cijeli kanal kad ukupni protok postane previsok, kako bi razgovor ostao čitljiv.

### Koliko se kanala može regulirati?

Do 6 kanala po poslužitelju, svaki sa svojim protokom poruka, minimumom i maksimumom.

### Što se događa ako ručno podesim usporeni način?

Naredba `/slowmode` primjenjuje vašu vrijednost i isključuje automatsku regulaciju tog kanala. Možete je ponovno uključiti u `/settings`, kartica „**Zaštita**”, „**Preventivni slowmode**”.
