---
title: Discordin merkitsemät tilit
description: "RaidProtect rankaisee tilejä, jotka Discord merkitsee spämmääjiksi tai joilla on epätavallista yksityisviestitoimintaa: karanteeni, poisto palvelimelta tai porttikielto heti tilin saapuessa."
---

Discord merkitsee tiettyjä tilejä spämmääjiksi, mutta päästää ne silti liittymään palvelimille. RaidProtectin **Discordin merkitsemät tilit** -toiminto, joka on varattu [Premium](/fi/premium)-palvelimille, antaa näille tileille rangaistuksen: niiden saapuessa ja heti kun jo paikalla oleva jäsen merkitään.

<PremiumCard only />

## ❓ Miten se toimii {#working}

RaidProtect lukee merkinnät, jotka Discord tekee näkyviksi, ilman lisäpyyntöjä. Merkintöjä on kaksi, ja kullakin on oma rangaistuksensa:

| Merkintä | Mitä se on | Kesto |
|---|---|---|
| ”**Tili merkitty spämmääjäksi**” | Discord piilottaa tilin viestit varoituksen taakse. | Merkintä pysyy, kunnes Discord poistaa sen. |
| ”**Epätavallinen yksityisviestitoiminta**” | Tili lähettää yksityisviestejä massoittain. | Discord poistaa sen itse, usein muutamassa tunnissa. |

:::info Vain beta
Merkintä ”**Epätavallinen yksityisviestitoiminta**” on käytettävissä vain RaidProtectin beta-versiossa.
:::

## 🛠️ Määritys {#config}

1. Käytä [`/settings`-komentoa](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Discordin merkitsemät tilit**” vieressä.
4. Ota toiminto käyttöön ja valitse sitten kunkin merkinnän rangaistus.

Merkittyihin tileihin reagoiminen on varattu Premium-palvelimille: ilman Premiumia näyttöä voi tarkastella, mutta rangaistuksia ei anneta.

### Rangaistukset {#actions}

| Rangaistus | Vaikutus |
|---|---|
| ”**Älä tee mitään**” | Merkintä ohitetaan. |
| ”**Karanteeni**”, oletus | Jäsen saa [Jail-roolin](./sanctions.mdx#jail). Karanteeni puretaan, kun Discord poistaa merkinnän. |
| ”**Poisto palvelimelta**” | Jäsen poistetaan palvelimelta, ja uudelleen palatessaan, jos hänet on yhä merkitty. |
| ”**Porttikielto**” | Pysyvä spämmääjätilin merkinnässä; yksityisviestitoiminnan kohdalla merkinnän loppuun asti. |

- **Karanteeni vaatii Jail-roolin**, joka on määritetty ”**Moderointi**”-välilehdellä kohdassa ”**Rangaistukset**”. Ilman sitä RaidProtect kieltäytyy ottamasta sitä käyttöön ja kertoo siitä sinulle.
- **`/unjail` ei pura karanteenia**: se päättyy, kun Discord poistaa merkinnän tai kun poistat toiminnon käytöstä.
- **Kaksi merkintää samaan aikaan**: raskaampi rangaistus kahdesta astuu voimaan.

Rangaistukset näkyvät komennossa [`/sanctions`](./sanctions.mdx#search) moderaattorilla ”**Discord-merkintä**”.

### Ketä ei koskaan kohdisteta {#exempt}

- **botit**;
- **tiimi**: jäsenet, joilla on oikeus ”**Hallinnoi palvelinta**” tai ”**Hallinnoi viestejä**” (ylläpitäjät kuuluvat myös tähän).

RaidProtectin roolin on oltava jäsenen korkeimman roolin **yläpuolella**, ja RaidProtectilla on oltava vastaava oikeus (”**Hallinnoi rooleja**”, ”**Poista jäseniä palvelimelta**” tai ”**Anna jäsenille porttikielto**”). Muuten rangaistusta ei anneta.

## Usein kysytyt kysymykset {#faq}

### Miksi merkittyä jäsentä ei rangaistu?

Tarkista, että toiminto on käytössä, että palvelin on Premium, että rangaistus ei ole ”**Älä tee mitään**” ja että jäsen ei ole botti eikä kuulu tiimiin. RaidProtectin roolin on oltava myös hänen roolinsa yläpuolella.

### Jäsen on karanteenissa, miten vapautan hänet?

Ei komennolla `/unjail`: karanteeni puretaan, kun Discord poistaa merkinnän. Jos epäilet virhettä, poista toiminto käytöstä tai aseta merkinnän rangaistukseksi ”**Älä tee mitään**”.

### Mitä tapahtuu, jos palvelimeni menettää Premiumin?

Rangaistuksia ei enää anneta, ja käynnissä olevat karanteenit puretaan seuraavan viestin tai jäsenen seuraavan päivityksen yhteydessä.
