---
title: Jezik
description: "Promijenite jezik RaidProtecta kako bi odgovarao vašoj zajednici: bot govori 11 jezika, od francuskog do japanskog, ili prati jezik vašeg Discord poslužitelja."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect vam omogućuje da odaberete jezik koji bot koristi kako bi se što bolje prilagodio vašoj Discord zajednici.

**Javne poruke:** postavljeni jezik primjenjuje se na javne poruke koje RaidProtect šalje na vaš poslužitelj (zapisnici, captcha, prijave itd.).

**Privremene poruke:** privatne ili privremene poruke prikazuju se na jeziku korisnika koji komunicira s botom.

## 🌐 Popis podržanih jezika {#supported}

- **Francuski**
- **Engleski**
- **Španjolski**
- **Njemački**
- **Brazilski portugalski**
- **Talijanski**
- **Turski**
- **Vijetnamski**
- **Japanski**
- **Pojednostavljeni kineski**
- **Tradicionalni kineski**

Nude se samo potpuno prevedeni jezici. Privremeni odgovori članu koji koristi Discord na nekom drugom jeziku prikazuju se na engleskom.

## ⚙️ Promjena jezika bota {#change}

1. Izvršite [naredbu `/settings`](./setup.md#settings).
2. Na kartici „**Općenito**“ kliknite „**Uredi**“ pokraj „**Jezik**“.
3. Odaberite željeni jezik s popisa, a zatim potvrdite.

<SettingsModal name="lang" />

Promjena je trenutačna i pojavljuje se u zapisnicima poslužitelja.

### Praćenje jezika poslužitelja {#follow}

Prva opcija, „**Prati jezik poslužitelja**“, preuzima glavni jezik određen u postavkama zajednice na Discordu. To je zadana postavka. Ako taj jezik nije među podržanima, RaidProtect govori engleski.

:::info
Jezična podrška RaidProtecta stalno se razvija! [Predložite](https://suggestions.raidprotect.bot) jezike koje želite vidjeti na botu ili [glasajte](https://suggestions.raidprotect.bot) za predložene jezike kako bi ih se dodalo.
:::
