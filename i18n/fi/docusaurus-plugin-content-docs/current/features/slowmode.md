---
title: Ennakoiva slowmode
description: "RaidProtectin ennakoiva slowmode säätää automaattisesti Discord-palvelimesi kanavien hidastilaa, jotta viestitahti pysyy luettavana."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtectin **ennakoiva slowmode** on varattu [Premium](/fi/premium)-palvelimille ja säätää kanaviesi [hidastilaa](./moderation.mdx#slowmode) automaattisesti, jotta **viestitahti** pysyy tavoitteessa viestiä minuutissa. Kun kanava kuumenee (tiedote, livelähetys, uusien jäsenten tulva, [raidin](/fi/learn/discord-raid) alku), nostamme hidastilaa. Kun se rauhoittuu, lasku jatkuu alaspäin. Moderaattoreidesi ei tarvitse enää vahtia chattia säätääkseen sitä käsin.

<PremiumCard only />

## ❓ Miten se toimii? {#working}

- **Viestitahti**: jokaiselle säädellylle kanavalle valitset, montako viestiä minuutissa se voi saada (oletus 30). Sen ylittyessä hidastila nousee itsestään.
- **Rajat**: hidastila pysyy aina kanavalle asettamasi **slowmoden vähimmäisarvon** ja **slowmoden enimmäisarvon** välillä.
- **Jatkuva säätö**: säädämme hidastilaa todellisen tahdin mukaan, ja se nousee heti, kun kanava kuumenee.
- **Asteittainen lasku**: kun kanava rauhoittuu, hidastila palaa vähitellen kohti vähimmäisarvoa.
- **Tarkastusloki**: jokaisen muutoksen syynä on ”Automaattinen slowmode”.

## 🛠️ Ennakoivan slowmoden asetukset {#config}

### Säädeltävän kanavan lisääminen {#add}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Ennakoiva slowmode**” vieressä.
4. Napsauta ”**Lisää**” vapaan paikan vieressä.
5. Valitse kanava (tekstikanava, ilmoituskanava, äänikanava tai Stage-kanava: äänikanavan hidastila säätelee sen sisäänrakennettua tekstikanavaa).

<Settings start="slowmode" />

**Rajat:** 6 säädeltyä kanavaa palvelinta kohti.

:::warning Tarvittavat oikeudet
RaidProtectilla täytyy olla `Hallinnoi kanavia` -oikeus jokaisella säädellyllä kanavalla.
:::

### Kanavan säätäminen {#channel}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Ennakoiva slowmode**” vieressä.
4. Napsauta ”**Muokkaa**” kanavan vieressä.
5. Valitse ”**Viestitahti**”, ”**Slowmoden vähimmäisarvo**” ja ”**Slowmoden enimmäisarvo**”.

<Settings start="slowmodeChannel" />

| Asetus | Tarjotut arvot | Oletus |
|---|---|---|
| **Viestitahti** | 5–120 viestiä minuutissa | 30 viestiä / min |
| **Slowmoden vähimmäisarvo** | 0–10 sekuntia | 0 sekuntia (ei vähimmäisarvoa) |
| **Slowmoden enimmäisarvo** | 5 sekunnista 10 minuuttiin | 2 minuuttia |

Jos haluamasi arvo ei ole luettelossa, napsauta ”**Mukauta**” ja anna omat arvosi (esimerkiksi `40` viestiä minuutissa, vähimmäisarvo `0s`, enimmäisarvo `2m 30s`). Hidastila voi olla enintään 6 tuntia, joka on Discordin raja.

<SettingsModal name="slowmodeCustom" />

Kanavan näkymässä voit myös:
- pysäyttää tai käynnistää säätelyn oikean yläkulman kytkimellä. Säätelyn pysäyttäminen palauttaa kanavan hidastilan arvoon 0;
- napsauttaa ”**Käytä kaikille säädellyille kanaville**” kopioidaksesi nämä asetukset kaikille säädellyille kanavillesi;
- napsauttaa ”**Poista**” vapauttaaksesi paikan.

## 🕒 Ennakoiva slowmode ja /slowmode-komento {#manual}

Jos moderaattori käyttää [`/slowmode`-komentoa](./moderation.mdx#slowmode) säädellyllä kanavalla, hänen käsin antamansa arvo otetaan käyttöön ja kanavan **automaattinen säätely poistetaan käytöstä**. Siitä ilmoitetaan viestillä. Käynnistääksesi säätelyn uudelleen ota se takaisin käyttöön kanavan näkymästä `/settings`-komennossa.

## Usein kysytyt kysymykset {#faq}

### Mitä eroa on ennakoivalla slowmodella ja anti-spamilla?

[Anti-spam](./anti-spam.mdx) rankaisee jäseniä, jotka lähettävät roskaviestejä. Ennakoiva slowmode ei rankaise ketään: se hidastaa koko kanavaa, kun kokonaistahti kasvaa liian suureksi, jotta keskustelu pysyy luettavana.

### Montako kanavaa voi säädellä?

Enintään 6 kanavaa palvelinta kohti, jokaisella oma viestitahtinsa ja omat rajansa.

### Onko ennakoiva slowmode ilmainen?

Ei, se on varattu Premium-palvelimille.

### Mitä tapahtuu, jos asetan hidastilan käsin?

/slowmode-komento ottaa arvosi käyttöön ja poistaa kanavan automaattisen säätelyn käytöstä. Voit ottaa sen takaisin käyttöön kohdassa /settings, Suojaus-välilehti, Ennakoiva slowmode.
