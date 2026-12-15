---
title: Kieli
description: "Vaihda RaidProtectin kieli yhteisöösi sopivaksi: botti puhuu 11 kieltä ranskasta japaniin tai seuraa Discord-palvelimesi kieltä."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtectilla voit valita botin käyttämän kielen, jotta se sopii mahdollisimman hyvin Discord-yhteisöösi.

**Julkiset viestit:** määritetty kieli koskee viestejä, jotka RaidProtect lähettää palvelimellesi julkisesti (lokit, captcha, ilmoitukset jne.).

**Vain käyttäjälle näkyvät viestit:** yksityiset tai tilapäiset viestit näytetään botin kanssa vuorovaikuttavan käyttäjän kielellä.

## 🌐 Tuetut kielet {#supported}

- **ranska**
- **englanti**
- **espanja**
- **saksa**
- **brasilianportugali**
- **italia**
- **turkki**
- **vietnam**
- **japani**
- **yksinkertaistettu kiina**
- **perinteinen kiina**

Valittavana ovat vain kielet, jotka on käännetty kokonaan. Vain vastaanottajalle näkyvät vastaukset jäsenelle, joka käyttää Discordia jollain muulla kielellä, näytetään englanniksi.

## ⚙️ Botin kielen vaihtaminen {#change}

1. Anna [komento `/settings`](./setup.md#settings).
2. ”**Yleiset**”-välilehdellä napsauta ”**Muokkaa**” ”**Kieli**”-rivin vieressä.
3. Valitse haluamasi kieli luettelosta ja vahvista valinta.

<SettingsModal name="lang" />

Muutos tulee voimaan heti, ja se näkyy palvelimen lokeissa.

### Palvelimen kielen seuraaminen {#follow}

Ensimmäinen vaihtoehto, ”**Seuraa palvelimen kieltä**”, käyttää pääkieltä, joka on määritetty Discordin yhteisöasetuksissa. Tämä on oletusasetus. Jos kieli ei kuulu tuettuihin kieliin, RaidProtect puhuu englantia.

:::info
RaidProtectin kielituki kehittyy jatkuvasti! [Ehdota](https://suggestions.raidprotect.bot) kieliä, jotka haluaisit botille, tai [äänestä](https://suggestions.raidprotect.bot) jo ehdotettuja kieliä, jotta ne lisättäisiin.
:::
