---
title: "RaidProtectin kielen vaihtaminen Discordissa"
sidebar_label: Kieli
description: "Vaihda RaidProtectin kieli Discord-palvelimellasi: 30 kieltä, myös suomi, tai anna botin seurata palvelimesi kieltä automaattisesti."
keywords: ["käännös", "englanti", "ranska", "vaihda kieli", "suomeksi"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect puhuu kaikkia Discordin kieliä. Valitset kielen, jolla jäsenesi näkevät botin julkiset viestit, tai annat botin seurata palvelimesi kieltä.

- **Julkiset viestit** (lokit, captcha, ilmoitukset…): ne näytetään palvelimelle valitulla kielellä.
- **Yksityiset tai väliaikaiset viestit**: ne pysyvät botin käyttäjän omalla kielellä.

## <BotIcon name="Settings" />Botin kielen vaihtaminen {#change}

1. Anna [komento `/settings`](./setup.md#settings).
2. ”**Yleiset**”-välilehdellä napsauta ”**Muokkaa**” ”**Kieli**”-rivin vieressä.
3. Valitse haluamasi kieli ja vahvista. Latinalaista aakkostoa käyttävät kielet ovat ensimmäisessä luettelossa, muut toisessa, ”**Muut kielet**”.

<SettingsModal name="lang" />

Muutos tulee voimaan heti, ja se näkyy palvelimen lokeissa.

### Palvelimen kielen seuraaminen {#follow}

Ensimmäinen vaihtoehto, ”**Seuraa palvelimen kieltä**”, käyttää pääkieltä, joka on määritetty Discordin yhteisöasetuksissa. Tämä on oletusasetus.

## <BotIcon name="Language" />Käytettävissä olevat kielet {#supported}

| Luettelo | Kielet |
|---|---|
| **Latinalainen aakkosto** | ranska, englanti, espanja, saksa, brasilianportugali, italia, turkki, vietnam, indonesia, tšekki, tanska, kroatia, liettua, unkari, hollanti, norja, puola, romania, suomi, ruotsi |
| ”**Muut kielet**” | japani, yksinkertaistettu kiina, perinteinen kiina, korea, venäjä, ukraina, bulgaria, kreikka, hindi, thai |

Britannianenglantia tai Latinalaisen Amerikan espanjaa käyttävä jäsen saa englannin tai espanjan.

Puuttuuko kieli? [Ehdota sitä tai äänestä](https://suggestions.raidprotect.bot) jo ehdotettujen puolesta.

## Usein kysytyt kysymykset {#faq}

### Miten RaidProtectin saa suomeksi?

Avaa `/settings`, ”**Yleiset**”-välilehti, napsauta ”**Muokkaa**” ”**Kieli**”-rivin vieressä ja valitse suomi. Voit valita kielen myös asennuksen aikana komennolla `/setup`.

### Miksi botti vastaa eri kielellä kuin palvelimen kieli?

Yksityiset tai väliaikaiset vastaukset näytetään botin käyttäjän kielellä, ei palvelimen kielellä. Vain julkiset viestit seuraavat `/settings`-komennossa valittua kieltä.
