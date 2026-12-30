---
title: "Discord-slowmode automaattisesti: hidasta kanavaa"
heading: "Ennakoiva slowmode: hidasta villiintyvää kanavaa"
sidebar_label: Ennakoiva slowmode
description: "Ennakoiva slowmode säätää Discord-kanaviesi hidastilaa itsestään: se kiristyy, kun viestit tulevat liian tiheään, ja löystyy rauhoituttua."
keywords: ["slowmode", "hidas tila", "hidasta chattia", "liikaa viestejä", "chatti liian nopea"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Ilmoitus, livelähetys, uusien jäsenten tulva tai [raidin](/learn/discord-raid) alku, ja kanava vierii liian nopeasti luettavaksi. RaidProtectin **ennakoiva slowmode** säätää silloin automaattisesti Discord-kanaviesi [hidastilaa](./moderation.mdx#slowmode): se kiristyy, kun kanava kuumenee, ja löystyy, kun se rauhoittuu. Moderaattoreidesi ei tarvitse säätää sitä käsin.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Mihin sitä käytetään:** pidetään kanava luettavana, kun viestejä tulee paljon, rankaisematta ketään.
- <BotIcon name="Filter" />**Oletus:** 30 viestiä minuutissa, hidastila 0 sekunnin ja 2 minuutin välillä.
- <BotIcon name="Settings" />**Mistä se määritetään:** <SettingsPath to={['Suojaus', 'Ennakoiva slowmode']} />

</InBrief>

## <BotIcon name="Time" />Miten ennakoiva slowmode toimii? {#working}

Kiinteä hidastila haittaa kaikkia, kun kanava on rauhallinen, eikä välttämättä riitä, kun se kuumenee. RaidProtect mukauttaa sen siksi todellisuudessa lähetettyjen viestien määrään.

1. **Asetat tahdin.** Kullekin säädeltävälle kanavalle valitset, montako viestiä minuutissa se saa vastaanottaa (oletus 30).
2. **Hidastila kiristyy.** Heti kun kanava ylittää tämän tahdin, kasvatamme välittömästi saman jäsenen kahden viestin välistä viivettä.
3. **Se löystyy.** Kun kanava rauhoittuu, hidastila palaa vähitellen kohti vähimmäisarvoa.

Hidastila pysyy aina kanavalle asettamasi **vähimmäisarvon** ja **enimmäisarvon** välissä. Discordin tarkastusloki näyttää jokaisen muutoksen syynä ”Automaattinen slowmode”.

## <BotIcon name="Settings" />Ennakoivan slowmoden määrittäminen {#config}

### Säädeltävän kanavan lisääminen {#add}

1. Suorita [`/settings`-komento](../setup.md#settings).
2. Avaa ”**Suojaus**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Ennakoiva slowmode**” vieressä.
4. Napsauta ”**Lisää**” vapaan paikan vieressä.
5. Valitse kanava: tekstikanava, ilmoituskanava, äänikanava tai Stage-kanava.

<Settings start="slowmode" />

Voit säädellä **6 kanavaa** palvelinta kohden. Äänikanavalla hidastila koskee sen sisäänrakennettua tekstikanavaa.

:::warning Vaadittu oikeus
RaidProtectilla täytyy olla `Hallinnoi kanavia` -oikeus jokaisella säädellyllä kanavalla.
:::

### Kanavan säätäminen {#channel}

<SettingsPath to={['Suojaus', 'Ennakoiva slowmode']} />

Napsauta ”**Muokkaa**” kanavan vieressä ja valitse sitten ”**Viestitahti**”, ”**Slowmoden vähimmäisarvo**” ja ”**Slowmoden enimmäisarvo**”.

<Settings start="slowmodeChannel" />

| Asetus | Tarjotut arvot | Oletus |
|---|---|---|
| **Viestitahti** | 5–120 viestiä minuutissa | 30 viestiä / min |
| **Slowmoden vähimmäisarvo** | 0–10 sekuntia | 0 sekuntia (ei vähimmäisarvoa) |
| **Slowmoden enimmäisarvo** | 5 sekunnista 10 minuuttiin | 2 minuuttia |

Jos haluamasi arvo ei ole luettelossa, napsauta ”**Mukauta**” ja anna omat arvosi (esimerkiksi `40` viestiä minuutissa, vähimmäisarvo `0s`, enimmäisarvo `2m 30s`). Hidastila voi olla enintään 6 tuntia, joka on Discordin raja.

<SettingsModal name="slowmodeCustom" />

Kanavan näkymässä voit myös:

- **keskeytä tai käynnistä säätely uudelleen** oikean yläkulman kytkimellä. Sen keskeyttäminen palauttaa kanavan hidastilan arvoon 0;
- **kopioi nämä asetukset** kaikille säädellyille kanavillesi ”**Käytä kaikille säädellyille kanaville**”-painikkeella;
- **vapauta paikka** ”**Poista**”-painikkeella.

## <BotIcon name="ChannelText" />Hidastilan säätö käsin komennolla /slowmode {#manual}

Jos moderaattori käyttää [`/slowmode`-komentoa](./moderation.mdx#slowmode) säädellyllä kanavalla, hänen arvonsa otetaan käyttöön ja kanavan **automaattinen säätely poistetaan käytöstä**. Viesti ilmoittaa asiasta. Ottaaksesi sen takaisin käyttöön avaa kanavan näkymä `/settings`-komennossa.

## Usein kysytyt kysymykset {#faq}

### Miten Discordiin laitetaan automaattinen slowmode?

[Premium](/premium)-palvelimella avaa `/settings`, ”**Suojaus**”-välilehti ja sitten ”**Ennakoiva slowmode**” ja [lisää kanava](#add). RaidProtect säätää sen jälkeen hidastilaa viestien määrän mukaan minuutissa.

### Onko ennakoiva slowmode ilmainen?

Ei, se on varattu [Premium](/premium)-palvelimille. [`/slowmode`-komento](./moderation.mdx#slowmode), joka säätää kanavan hidastilan käsin, ei kuulu siihen.

### Mikä on Discordin slowmoden enimmäiskesto?

6 tuntia kahden viestin välillä: se on Discordin raja. Ennakoivalla slowmodella valitset kunkin kanavan enimmäisarvon, oletuksena 2 minuuttia.

### Mitä eroa on ennakoivalla slowmodella ja anti-spamilla?

[Anti-spam](./anti-spam.mdx) rankaisee jäseniä, jotka lähettävät roskaviestejä. Ennakoiva slowmode ei rankaise ketään: se hidastaa koko kanavaa, kun kokonaistahti kasvaa liian suureksi, jotta keskustelu pysyy luettavana.

### Montako kanavaa voi säädellä?

Enintään 6 kanavaa palvelinta kohden, kullakin oma viestitahti, vähimmäis- ja enimmäisarvo.

### Mitä tapahtuu, jos säädän hidastilan käsin?

Komento `/slowmode` ottaa arvosi käyttöön ja poistaa kanavan automaattisen säätelyn käytöstä. Voit ottaa sen takaisin käyttöön `/settings`-komennossa, ”**Suojaus**”-välilehdellä, ”**Ennakoiva slowmode**”.
