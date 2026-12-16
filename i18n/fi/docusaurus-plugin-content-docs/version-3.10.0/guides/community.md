---
title: Yhteisön käyttöönotto
description: "Ota Discord-yhteisö käyttöön palvelimellasi avataksesi RaidProtectin tarvitsemat turvallisuusasetukset: yksityisviestien lukitus, RaidMode ja muut."
---

Yhteisön käyttöönotto tuo saataville useita Discordin edistyneitä turvallisuusasetuksia, joita jotkin RaidProtectin toiminnot tarvitsevat:
- [Yksityisviestien lukitus](../features/dm-lock.mdx) (**DM Lock**);
- [RaidMode](../features/raid-mode.md) ja [Join lock](../features/join-lock.mdx), **vain** kun toiminto raidin aikana on ”**Estä kutsut**” (oletusasetus).

[Captcha](../features/captcha.md) ja RaidModen muut toiminnot (”**Poista saapuvat**”, ”**Ohjaa captchaan**”, ”**Captcha jäädytetty raidin ajaksi**”) toimivat ilman yhteisöä.

## 🚦 Edellytykset {#requirement}

- Olla Discord-palvelimen ylläpitäjä.

## 🚩 Yhteisötoimintojen käyttöönotto {#steps}

1. **Avaa palvelimesi asetukset**
   - Napsauta palvelimen nimeä vasemmassa yläkulmassa > ”Palvelimen asetukset”.

2. **Siirry ”Yhteisö”-osioon**
   - Siirry sivupalkissa **Ota yhteisö käyttöön** -välilehdelle ja napsauta **Aloita**.

:::note
Jos yhteisö on jo käytössä palvelimellasi, osion nimi on **Yhteisön yleiskatsaus**.
:::

3. **Seuraa käyttöönottoavustajaa**
   - Ota sähköpostivahvistus käyttöön kaikille jäsenille.
   - Ota käyttöön selkeän sisällön suodatin.
   - Määritä sääntökanava ja ilmoituskanava.
   - Hyväksy yhteisöpalvelimien käyttösäännöt.

4. **Viimeistele asetukset**
   - Napsauta ”Viimeistele asetukset”. ”Yhteisö”-merkki näkyy palvelimellasi, kun käyttöönotto on valmis.

![Kuvakaappaus Discord-yhteisön käyttöönotosta](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 DM Lock- ja RaidMode-moduulien käyttö käyttöönoton jälkeen {#use}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. [Yksityisviestien lukitusta](../features/dm-lock.mdx) varten avaa ”**Suojaus**”-välilehti ja napsauta ”**Muokkaa**” kohdan ”**Yksityisviestien lukitus**” vieressä.
3. [RaidModea](../features/raid-mode.md#config) varten avaa ”**Saapuvat**”-välilehti ja napsauta ”**Määritä**” kohdan ”**Auto RaidMode**” vieressä.

Jos kehys pyysi ottamaan yhteisön käyttöön, napsauta ”**Päivitä**”: se katoaa, kun yhteisö on otettu käyttöön.
