---
title: "Promjena jezika RaidProtecta na Discord poslužitelju"
sidebar_label: Jezik
description: "Promijenite jezik RaidProtecta na svom Discord poslužitelju: 30 jezika, među njima hrvatski, ili automatsko praćenje jezika poslužitelja."
keywords: ["prijevod", "engleski", "hrvatski", "promjena jezika"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect govori sve jezike Discorda. Birate jezik koji Vaši članovi vide u javnim porukama bota ili mu dopuštate da prati jezik Vašeg poslužitelja.

- **Javne poruke** (zapisnici, captcha, prijave…): prikazuju se na jeziku odabranom za poslužitelj.
- **Privatne ili privremene poruke**: prikazuju se na jeziku osobe koja koristi bota, koji ta osoba može [sama odabrati](#me).

## <BotIcon name="Settings" />Promjena jezika bota {#change}

1. Izvršite [naredbu `/settings`](./setup.md#settings).
2. Na kartici „**Općenito**“ kliknite „**Uredi**“ pokraj „**Jezik**“.
3. Odaberite željeni jezik i potvrdite. Jezici s latinicom nalaze se na prvom popisu, ostali na drugom, „**Ostali jezici**“.

<SettingsModal name="lang" />

Promjena je trenutačna i pojavljuje se u zapisnicima poslužitelja.

### Praćenje jezika poslužitelja {#follow}

Prva opcija, „**Prati jezik poslužitelja**“, preuzima glavni jezik određen u postavkama zajednice na Discordu. To je zadana postavka.

## <BotIcon name="User" />Odabir jezika vaših odgovora {#me}

<Command name="/me" />

RaidProtect vam prema zadanim postavkama odgovara na jeziku vaše Discord aplikacije. Da biste ga promijenili, pokrenite `/me` i odaberite jezik s popisa. Primjenjuje se na vaše odgovore na svim poslužiteljima i ne mijenja ništa za ostale članove.

Da biste se vratili na početnu postavku, odaberite „**Prati jezik Discorda**“.

## <BotIcon name="Language" />Dostupni jezici {#supported}

| Popis | Jezici |
|---|---|
| **Latinica** | Francuski, engleski, španjolski, njemački, brazilski portugalski, talijanski, turski, vijetnamski, indonezijski, češki, danski, hrvatski, litavski, mađarski, nizozemski, norveški, poljski, rumunjski, finski, švedski |
| „**Ostali jezici**“ | Japanski, pojednostavljeni kineski, tradicionalni kineski, korejski, ruski, ukrajinski, bugarski, grčki, hindski, tajlandski |

Član koji koristi britanski engleski ili latinoamerički španjolski dobiva engleski ili španjolski.

Nedostaje Vam neki jezik? [Predložite ga ili glasajte](https://suggestions.raidprotect.bot) za one koji su već predloženi.

## Česta pitanja {#faq}

### Kako postaviti RaidProtect na hrvatski?

U `/settings`, na kartici „**Općenito**“, kliknite „**Uredi**“ pokraj „**Jezik**“ i odaberite hrvatski. Jezik možete odabrati i tijekom instalacije naredbom `/setup`.

### Zašto mi bot odgovara na drugom jeziku od onog poslužitelja?

Privatni ili privremeni odgovori prikazuju se na jeziku osobe koja koristi bota, a ne na jeziku poslužitelja. Samo javne poruke slijede jezik odabran u `/settings`. Svoj jezik odaberite naredbom [`/me`](#me).
