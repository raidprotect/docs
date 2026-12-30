---
title: "Zaključavanje kanala na Discordu: naredbe /lock i /unlock"
heading: "Zaključavanje kanala ili kategorije"
sidebar_label: Zaključavanje kanala
description: "Zaključajte Discord kanal ili cijelu kategoriju naredbom /lock: nitko ne može pisati koliko god odredite ili do naredbe /unlock."
keywords: ["zabrana pisanja", "blokiranje kanala", "zatvaranje kanala", "lock", "unlock", "zaključavanje"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : za sada skriveno */}

Svađa koja eskalira, spam, objava koja mora ostati vidljiva? Naredbom `/lock` zaključavate Discord kanal: članovi ga i dalje mogu čitati, ali u njega više ne mogu pisati. Otvara se naredbom `/unlock` ili sam nakon trajanja koje odaberete.

<InBrief>

- <BotIcon name="Locking" />**Čemu služi:** sprječava članove da pišu u kanal ili kategoriju dok se stvari ne smire.
- <BotIcon name="Time" />**Prema zadanim postavkama:** kanal ostaje zaključan do naredbe `/unlock`, osim ako navedete trajanje.
- <BotIcon name="SupportsCommand" />**Naredbe:** `/lock` i `/unlock`

</InBrief>

## <BotIcon name="Locking" />Zaključavanje kanala {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect ulozi `@everyone` oduzima dopuštenje za slanje poruka u kanalu i njegovim nitima.

- **`[#channel]`**: spominjanje ili [ID](../guides/id.mdx) kanala. Bez kanala zaključavamo onaj u kojem pokrećete naredbu.
- **`[duration]`**: kanal se nakon tog vremena [otključava sam](#lock-duration).
- **`[reason]`**: zašto je kanal zaključan (*čišćenje chata*, *važna objava*…).
- **`--silent`**: u kanalu se ništa ne objavljuje, potvrdu primate samo Vi.

Naredba prihvaća tekstualne kanale, kanale obavijesti, glasovne kanale, forume, kanale za medije, pozornice i kategorije, ali ne i niti. Isti se kanal može zaključati samo jednom svakih 10 minuta.

:::warning
`/lock` djeluje samo na `@everyone`. Ako uloga koju svi imaju ima izričito dopuštenje za pisanje u tom kanalu, njezini će članovi i dalje moći razgovarati: oduzmite joj to dopuštenje.

Za uloge Vašeg tima, naprotiv, to je dopuštenje korisno: osoblje zadržava riječ tijekom `/lock`. [Revizija](./audit.md) ga više ne označava kao suvišno.
:::

### Privremeno zaključavanje {#lock-duration}

Dodajte `[duration]`, na primjer `15m`, `1h` ili `2d`, i RaidProtect **automatski otključava kanal**. Ne morate misliti na to. Trajanje ne smije premašiti najdulje trajanje sankcije.

### Zaključavanje kategorije {#lock-category}

Navedite kategoriju umjesto kanala: svi njezini vidljivi kanali (osim niti) zaključavaju se odjednom, a `/unlock` na kategoriji otključava ih zajedno.

Kanal koji je već zatvoren za pisanje (pravila, obavijesti) ostavlja se kakav jest, pri zaključavanju kao i pri otključavanju. Kad privremeno zaključavanje kategorije istekne, jedan redak zapisnika navodi kategoriju i broj otključanih kanala.

## <BotIcon name="Key" />Otključavanje kanala {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect ulozi `@everyone` vraća dopuštenja za slanje poruka onakva kakva su bila prije zaključavanja. Možete navesti `[reason]` (*rasprava ponovno otvorena*, *objava završena*…). Uz `--silent` u kanalu se ništa ne objavljuje.

`/lock` i `/unlock` mogu se koristiti i [putem prefiksa](../guides/prefix.md). Za izmjenu dopuštenja kanala RaidProtectu su potrebna dopuštenja „**Upravljanje kanalima**” i „**Upravljanje ulogama**”.

## <BotIcon name="Settings" />Prikaz lokota u nazivu kanala {#config}

S ovom opcijom `/lock` preimenuje kanal u `🔒-naziv-kanala`, a `/unlock` uklanja lokot. Vaši članovi stanje kanala vide izravno na popisu. Opcija je **prema zadanim postavkama isključena**.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Alati**”.
3. Kliknite „**Uključi**” (ili „**Isključi**”) pokraj „**Zaključavanje kanala**”.

<Settings start="home:utilities" />

Preimenovanje zahtijeva dopuštenje „**Upravljanje kanalima**”.

## Često postavljana pitanja {#faq}

### Kako zaključati kanal na Discordu?

Upišite `/lock` u kanal koji želite zatvoriti ili `/lock #kanal` iz drugog kanala. Članovi više ne mogu pisati u njega dok ne pokrenete `/unlock`. Potrebno je dopuštenje „**Upravljanje porukama**”.

### Kako privremeno zaključati Discord kanal?

Dodajte trajanje naredbi, na primjer `/lock #općenito 1h`. RaidProtect sam otključava kanal na kraju.

### Može li se zaključati i drugi kanal, a ne onaj u kojem se nalazim?

Da, navedite kanal kao prvi argument: `/lock #općenito 30m Raid u tijeku`.

### Kako zaključati više kanala odjednom?

Složite ih u kategoriju i zaključajte kategoriju naredbom `/lock`: svi njezini vidljivi kanali zaključavaju se odjednom. Za gašenje razgovora na cijelom poslužitelju tijekom napada radije prebacite [DISCON](./discon.md) na razinu 1.

### Zašto neki članovi i dalje mogu pisati u zaključanom kanalu?

Zaključavanje oduzima riječ samo ulozi `@everyone`. Uloga koja ima izričito dopuštenje za pisanje u tom kanalu zadržava ga.

### Kako dodati lokot u naziv zaključanih kanala?

U `/settings`, na kartici Alati, uključite „Zaključavanje kanala”. Opcija je prema zadanim postavkama isključena.
