---
title: Preventivni slowmode
description: "RaidProtectov preventivni slowmode automatski prilagođava usporeni način kanala Vašeg Discord poslužitelja kako bi protok poruka ostao čitljiv."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtectov **preventivni slowmode**, rezerviran za [Premium](/hr/premium) poslužitelje, automatski prilagođava [usporeni način](./moderation.mdx#slowmode) Vaših kanala kako bi se održao **protok poruka** u minuti. Kad kanal poludi (objava, prijenos uživo, priljev novih članova, početak [raida](/hr/learn/discord-raid)), povećavamo usporeni način; kad se smiri, ponovno ga spuštamo. Vaši moderatori više ne moraju pratiti chat kako bi ga ručno podešavali.

<PremiumCard only />

## ❓ Kako to funkcionira? {#working}

- **Protok poruka**: za svaki regulirani kanal birate koliko poruka u minuti smije primiti (prema zadanim postavkama 30). Iznad toga usporeni način sam raste.
- **Granice**: usporeni način uvijek ostaje između **minimalnog slowmodea** i **maksimalnog slowmodea** koje ste odredili za kanal.
- **Neprekidno prilagođavanje**: usporeni način prilagođavamo stvarnom protoku, a raste odmah kad kanal poludi.
- **Postupno spuštanje**: kad se kanal smiri, usporeni način postupno se vraća prema minimumu.
- **Zapisnik revizije**: svaka promjena nosi razlog „Automatski slowmode”.

## 🛠️ Postavljanje preventivnog slowmodea {#config}

### Dodavanje reguliranog kanala {#add}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**”.
3. Kliknite „**Postavi**” pokraj „**Preventivni slowmode**”.
4. Kliknite „**Dodaj**” pokraj slobodnog mjesta.
5. Odaberite kanal (tekstualni kanal, kanal obavijesti, glasovni kanal ili pozornicu: usporeni način glasovnog kanala regulira njegov ugrađeni tekstualni kanal).

<Settings start="slowmode" />

**Ograničenja:** 6 reguliranih kanala po poslužitelju.

:::warning Potrebna dopuštenja
RaidProtect mora imati dopuštenje `Upravljanje kanalima` u svakom reguliranom kanalu.
:::

### Podešavanje kanala {#channel}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**”.
3. Kliknite „**Postavi**” pokraj „**Preventivni slowmode**”.
4. Kliknite „**Uredi**” pokraj kanala.
5. Odaberite „**Protok poruka**”, „**Minimalni slowmode**” i „**Maksimalni slowmode**”.

<Settings start="slowmodeChannel" />

| Postavka | Ponuđene vrijednosti | Zadano |
|---|---|---|
| **Protok poruka** | od 5 do 120 poruka u minuti | 30 poruka / min |
| **Minimalni slowmode** | od 0 do 10 sekundi | 0 sekundi (bez minimuma) |
| **Maksimalni slowmode** | od 5 sekundi do 10 minuta | 2 minute |

Za vrijednost koje nema na popisu kliknite „**Prilagodi**” i upišite vlastite vrijednosti (na primjer `40` poruka u minuti, minimum od `0s`, maksimum od `2m 30s`). Usporeni način ne može prijeći 6 sati, što je Discordovo ograničenje.

<SettingsModal name="slowmodeCustom" />

Sa zaslona kanala možete i:
- isključiti ili ponovno pokrenuti regulaciju prekidačem gore desno. Isključivanje regulacije vraća usporeni način kanala na 0;
- kliknuti „**Primijeni na sve regulirane kanale**” da ove postavke prepišete na sve svoje regulirane kanale;
- kliknuti „**Izbriši**” da oslobodite mjesto.

## 🕒 Preventivni slowmode i naredba /slowmode {#manual}

Ako moderator koristi [naredbu `/slowmode`](./moderation.mdx#slowmode) na reguliranom kanalu, primjenjuje se njegova ručna vrijednost, a **automatska regulacija se za taj kanal isključuje**. Poruka na to upozorava. Da biste ponovno pokrenuli regulaciju, ponovno je uključite sa zaslona kanala u `/settings`.

## Često postavljana pitanja {#faq}

### Po čemu se preventivni slowmode razlikuje od anti-spama?

[Anti-spam](./anti-spam.mdx) sankcionira članove koji spamaju. Preventivni slowmode ne sankcionira nikoga: usporava cijeli kanal kad ukupni protok postane previsok, kako bi razgovor ostao čitljiv.

### Koliko se kanala može regulirati?

Do 6 kanala po poslužitelju, svaki sa svojim protokom poruka i granicama.

### Je li preventivni slowmode besplatan?

Ne, rezerviran je za Premium poslužitelje.

### Što se događa ako usporeni način podesim ručno?

Naredba /slowmode primjenjuje Vašu vrijednost i isključuje automatsku regulaciju tog kanala. Možete je ponovno uključiti u /settings, na kartici Zaštita, Preventivni slowmode.
