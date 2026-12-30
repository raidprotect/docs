---
title: "Discordin spämmitilit: estä ne heti liittyessä"
heading: "Estä Discordin merkitsemät tilit"
sidebar_label: Discordin merkitsemät tilit
description: "Aseta karanteeniin, poista tai anna porttikielto tileille, jotka Discord merkitsee spämmääjiksi, heti kun ne liittyvät Discord-palvelimellesi."
keywords: ["epäilyttävä tili", "spämmääjä", "spämmimerkintä", "merkitty tili", "spämmitili"]
---

Discord merkitsee joitakin tilejä spämmääjiksi, mutta antaa niiden silti liittyä palvelimille. **Discordin merkitsemät tilit** -toiminnolla RaidProtect antaa näille tileille rangaistuksen: kun ne liittyvät ja heti kun palvelimella jo oleva jäsen merkitään.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Mihin tämä on:** pitää Discordin jo tuntemat spämmääjätilit poissa ennen kuin ne häiritsevät jäseniäsi.
- <BotIcon name="Sanctions" />**Oletus:** kun toiminto on otettu käyttöön, merkitty tili asetetaan karanteeniin.
- <BotIcon name="Settings" />**Mistä säädetään:** <SettingsPath to={['Saapuvat', 'Discordin merkitsemät tilit']} />

</InBrief>

## <BotIcon name="Warning" />Miten RaidProtect tunnistaa merkityt tilit? {#working}

Discord asettaa merkinnän näille tileille itse. RaidProtect lukee merkinnät, jotka Discord tekee näkyviksi, ilman erillisiä kyselyjä. Merkintöjä on kaksi, ja kummallekin valitaan oma rangaistus:

| Merkintä | Mitä se on | Kesto |
|---|---|---|
| ”**Tili merkitty spämmääjäksi**” | Discord piilottaa tilin viestit varoituksen taakse. | Merkintä pysyy, kunnes Discord poistaa sen. |
| ”**Epätavallinen yksityisviestitoiminta**” | Tili lähettää yksityisviestejä massoittain. | Discord poistaa sen itse, usein muutamassa tunnissa. |

<ExperimentCard title="Epätavallinen yksityisviestitoiminta">

Tämä merkintä on kokeilu, ja se on käytettävissä vain RaidProtectin beta-versiossa.

</ExperimentCard>

## <BotIcon name="Settings" />Määritä rangaistukset {#config}

1. Käytä [`/settings`-komentoa](../setup.md#settings).
2. Avaa ”**Saapuvat**”-välilehti.
3. Napsauta ”**Määritä**” kohdan ”**Discordin merkitsemät tilit**” vieressä.
4. Ota toiminto käyttöön ja valitse sitten kunkin merkinnän rangaistus.

Ilman Premiumia näkymä on silti avattavissa, mutta rangaistuksia ei anneta.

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

### Tarvittavat oikeudet {#permissions}

RaidProtectin roolin täytyy olla jäsenen ylimmän roolin **yläpuolella**, ja RaidProtectilla täytyy olla rangaistusta vastaava oikeus. Muuten rangaistusta ei anneta.

| Rangaistus | RaidProtectin oikeus |
|---|---|
| Karanteeni | ”**Hallinnoi rooleja**” |
| Poisto palvelimelta | ”**Poista jäseniä palvelimelta**” |
| Porttikielto | ”**Anna jäsenille porttikielto**” |

## Usein kysytyt kysymykset {#faq}

### Miten Discordin spämmitilit estetään?

[Premium](/premium)-palvelimella ota ”**Discordin merkitsemät tilit**” käyttöön `/settings`-komennon ”**Saapuvat**”-välilehdellä ja valitse sitten karanteeni, poisto palvelimelta tai porttikielto. Rangaistus annetaan heti, kun tili liittyy. Jäsenille, jotka spämmäävät ilman Discordin merkintää, käytä [anti-spamia](./anti-spam.mdx).

### Miksi Discord merkitsee tilin spämmääjäksi?

Sen päättää Discord, ei RaidProtect. Spämmääjäksi merkityn tilin viestit piilotetaan varoituksen taakse. ”**Epätavallinen yksityisviestitoiminta**” -merkintä kohdistuu tileihin, jotka lähettävät yksityisviestejä massoittain.

### Voiko RaidProtect poistaa spämmimerkinnän?

Ei, vain Discord voi poistaa sen. RaidProtect purkaa karanteenin, kun merkintä häviää.

### Miksi merkittyä jäsentä ei rangaistu?

Tarkista, että toiminto on käytössä, että palvelin on Premium, että rangaistus ei ole ”**Älä tee mitään**” ja että jäsen ei ole botti eikä kuulu tiimiin. RaidProtectin roolin on oltava myös hänen roolinsa yläpuolella.

### Jäsen on karanteenissa, miten vapautan hänet?

Ei komennolla `/unjail`: karanteeni puretaan, kun Discord poistaa merkinnän. Jos epäilet virhettä, poista toiminto käytöstä tai aseta merkinnän rangaistukseksi ”**Älä tee mitään**”.

### Mitä tapahtuu, jos palvelimeni menettää Premiumin?

Rangaistuksia ei enää anneta, ja käynnissä olevat karanteenit puretaan seuraavan viestin tai jäsenen seuraavan päivityksen yhteydessä.
