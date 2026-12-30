---
title: "Yhteisö käyttöön Discord-palvelimella: ohje"
sidebar_label: Ota yhteisö käyttöön
description: "Ota yhteisö käyttöön Discord-palvelimellasi neljässä vaiheessa ja avaa RaidProtectin yksityisviestien lukitus ja kutsujen esto."
keywords: ["yhteisöpalvelin", "ota yhteisö käyttöön", "community-tila", "yhteisöominaisuudet"]
---

Yhteisö on Discordin tila, joka avaa palvelimellesi lisää turva-asetuksia. Osa RaidProtectin suojauksista tarvitsee sen. Tämä ohje näyttää, miten sen saa käyttöön.

Yhteisö tarvitaan näihin:
- [Yksityisviestien lukitus](../features/dm-lock.mdx);
- [RaidMode](../features/raid-mode.md) ja [Join lock](../features/join-lock.mdx), **vain** kun toiminto raidin aikana on ”**Estä kutsut**” (oletusasetus).

[Captcha](../features/captcha.md) ja RaidModen muut toiminnot (”**Poista saapuvat**”, ”**Ohjaa captchaan**”, ”**Captcha jäädytetty raidin ajaksi**”) toimivat ilman yhteisöä.

## <BotIcon name="ServerOwner" />Ennen kuin aloitat {#requirement}

Sinun täytyy olla Discord-palvelimen ylläpitäjä.

## <BotIcon name="Succeed" />Ota yhteisö käyttöön {#steps}

1. **Avaa palvelimesi asetukset.** Napsauta palvelimen nimeä vasemmassa yläkulmassa ja valitse sitten ”**Palvelimen asetukset**”.

2. **Avaa sivupalkista välilehti ”Ota yhteisö käyttöön”** ja napsauta ”**Aloita**”. Jos välilehden nimi on ”**Yhteisön yleiskatsaus**”, yhteisö on jo käytössä, eikä sinun tarvitse tehdä mitään.

   ![Kuvakaappaus Discord-yhteisön käyttöönotosta](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Seuraa Discordin ohjattua toimintoa**:
   - ota käyttöön sähköpostivahvistus kaikille jäsenille;
   - ota käyttöön selkeän sisällön suodatin;
   - valitse sääntökanava ja ilmoituskanava;
   - hyväksy yhteisöpalvelimien käyttösäännöt.

4. **Napsauta ”Viimeistele asetukset”.** ”Yhteisö”-merkki näkyy sen jälkeen palvelimellasi.

## <BotIcon name="Settings" />Ota RaidProtectin suojaukset käyttöön {#use}

Yhteisö on käytössä? Määritä nyt suojaukset, jotka sitä tarvitsivat, [`/settings`-komennolla](../setup.md#settings):

- **[Yksityisviestien lukitus](../features/dm-lock.mdx)**: <SettingsPath to={['Suojaus', 'Yksityisviestien lukitus']} />, ”**Muokkaa**”-painike.
- **[RaidMode](../features/raid-mode.md#config)**: <SettingsPath to={['Saapuvat', 'Auto RaidMode']} />, ”**Määritä**”-painike.

Jos kehys pyysi ottamaan yhteisön käyttöön, napsauta ”**Päivitä**”: se katoaa, kun yhteisö on otettu käyttöön.

## Usein kysytyt kysymykset {#faq}

### Muuttaako yhteisön käyttöönotto Discord-palvelimen julkiseksi?

Ei. Discord kertoo tämän käyttöönottosivulla: yhteisö ei tee palvelimestasi näkyvää palvelinten Löydä-haussa.

### Voiko RaidProtectia käyttää ilman yhteisöä?

Kyllä. [Captcha](../features/captcha.md) toimii ilman sitä, samoin [RaidMode](../features/raid-mode.md#action), jos valitset muun toiminnon kuin ”**Estä kutsut**”. [Yksityisviestien lukitus](../features/dm-lock.mdx) sen sijaan vaatii aina yhteisön.
