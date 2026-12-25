---
title: "RaidProtect neveikia: ką daryti?"
sidebar_label: Trikdžiai
description: "Komandos klaida, nereaguojantis antispam, apeitas captcha: dažniausių RaidProtect problemų Discord serveryje sprendimai."
keywords: ["neatsako", "neveikia", "nustojo veikti", "bug", "atsijungęs", "problema", "trūksta leidimų"]
---

RaidProtect rodo klaidą, nebaudžia spamerio arba įleidžia narius be captcha? Šiame puslapyje surinktos dažniausios Discord serverio problemos ir jų sprendimai.

Pirmiausia patikrinkite du dalykus, kurie tinka daugeliu toliau aprašytų atvejų:
- RaidProtect turi leidimą **Administratorius**;
- jo rolė yra administratorių rolių lygyje. Komandos `/settings` ekranas [„**Hierarchija**“](../setup.md#hierarchy) parodo roles, esančias aukščiau už jį.

Jei Jūsų problemos šiame puslapyje nėra arba sprendimas nepadeda, [kreipkitės į mūsų pagalbą](https://raidprotect.bot/discord).

## Botas rodo klaidą, kai naudoju komandą {#commands}

Klaidos žinutė dažnai nurodo, kas negerai, bet gali būti ir bendresnė. Išbandykite šia tvarka:

1. **Padarykite tai, kas nurodyta.** Jei botas prašo ką nors padaryti, tai padarykite.
2. **Patikrinkite komandos parametrus.** [Komandų sąraše](../commands.mdx) pažiūrėkite, kaip ją rašyti. Laužtinių skliaustų (`[]`) rašyti nereikia.
3. **Patikrinkite boto leidimus**: leidimą **Administratorius** ir rolę administratorių lygyje.
4. **Pakartokite komandą.** Problema gali būti laikina.

Klaida išlieka? [Kreipkitės į mūsų pagalbą](https://raidprotect.bot/discord).

## Boto žurnalų kanalas nesusikūrė pats {#logs}

RaidProtect apie savo veiksmus praneša žurnalų kanale. Jį sukuria pirmą kartą prisijungęs prie Jūsų serverio. Jei kanalo nėra:

1. **Suteikite botui leidimą Administratorius.** Atidarykite serverio rolių nustatymus ir suteikite jį RaidProtect rolei.
2. **Iš naujo paleiskite diegimą** [komanda `/setup`](../setup.md#install): kartu bus sukurtas ir žurnalų kanalas.
3. **Patys pasirinkite kanalą**, jei niekas nepadeda: <SettingsPath to={['Įrankiai', 'RaidProtect žurnalai']} />, mygtukas „**Nustatyti**“.

Šiame ekrane pasirenkate bendrą kanalą ir, jei norite, atskirą moderavimo kanalą bei captcha kanalą. Palikti tušti, jie naudoja bendrą kanalą.

## Naudotojas siuntė šlamštą, bet botas jo nenubaudė {#anti-spam}

Pradėkite nuo imitacijos. Antispam ekrane „**Žinutės**“ ([antispam](../features/anti-spam.mdx)) paspauskite „**Imituoti**“. Pasirinkus narį, kanalą ir spam tipą, RaidProtect pasako, ar antispam suveiktų, o jei ne, tai kodėl (modulis išjungtas, kanalas ar rolė ignoruojami, narys aukščiau už botą...). [Komanda `/feedback`](../features/utilities.mdx#feedback) taip pat pasiūlo šią diagnostiką, kai pranešate apie antispam klaidą.

Galimos priežastys:

- **Botas prašo nustoti siųsti spam, bet nebaudžia.** Greičiausiai trūksta leidimo: jis turi būti Administratorius, o jo rolė turi būti administratorių lygyje. Komandos `/settings` ekranas [„**Hierarchija**“](../setup.md#hierarchy) parodo roles, esančias aukščiau už jį.
- **Kanalas ignoruojamas.** Patikrinkite antispam nustatymuose ignoruojamus kanalus. Kanalas, kurio pavadinime yra „spam“, taip pat ignoruojamas, kol jungiklis „**Ignoruoti „spam“ kanalus**“ yra [įjungtas](../features/anti-spam.mdx#ignore).
- **Spameris yra komandos narys.** Nariai, turintys leidimą Administratorius, Valdyti serverį arba Valdyti žinutes, ignoruojami, kol patys neįtraukėte jokios rolės ar nario į ignoruojamus. Todėl bandydami antispam savo serveryje galite likti neaptikti.
- **Spam per trumpas.** Antispam reaguoja į žinučių kiekį, o ne į pavienę žinutę.
- **Sankcija išjungta.** Patikrinkite atitinkamo [aktyvatoriaus](../features/anti-spam.mdx#triggers) sankciją.

Jei spam vis tiek neaptinkamas, [parašykite mums pagalbos serveryje](https://raidprotect.bot/discord) ir pridėkite **problemos ekrano kopiją**.

## Naudotojai patenka į serverį neišlaikę captcha {#captcha}

Dažniausiai priežastis yra **Jūsų serverio konfigūracija**:

- **Ar captcha įjungtas?** Tai neprivaloma funkcija. Įjunkite ją <SettingsPath to={['Atvykimai', 'Captcha']} />, vadovaudamiesi [captcha puslapiu](../features/captcha.md#config).
- **Koks jo aktyvavimo režimas?** Pasirinkus „**Automatinis**“, captcha taikomas tik per reidą arba esant aukštam [DISCON](../features/discon.md) lygiui: kitu metu atvykėliai įeina tiesiai. Pasirinkite „**Visada**“, kad kiekvienas atvykėlis spręstų captcha.
- **Ar kitas botas suteikia rolę atvykus?** Ši rolė gali atverti Jūsų kanalus prieš captcha. Pakeiskite ją [RaidProtect automatinėmis rolėmis](../features/onboarding.md#autorole), suteikiamomis sėkmingai išsprendus captcha.
- **Ar rolė ar kanalas jį apeina?** Captcha ekrane nurodomi kanalai, kuriuos vis dar mato patikros rolė, ir rolės, suteikiančios prieigą prie serverio jo neišsprendus, o mygtukas leidžia tai ištaisyti.

Patikros kanalas naujiems nariams nerodomas? Vadovaukitės gidu [Discord onboarding ir captcha](./onboarding.md).

## Komanda /snipe neranda jokios žinutės {#snipe}

[Komanda `/snipe`](../features/moderation.mdx#snipe) nuskaito žinutes, kurias RaidProtect laiko atmintyje 30 minučių (24 valandas [Premium](/premium) serveriuose). Be aktyvaus antispam ar pranešimų pagal numatytuosius nustatymus niekas nesaugoma.

Įjunkite „**Žinučių kaupimas talpykloje**“ <SettingsPath to={['Įrankiai', 'Žinučių kaupimas talpykloje']} />. Galima atkurti tik žinutes, ištrintas po jo įjungimo.

## Naudotojai vis dar gali kalbėti, kai užrakinu kanalą {#lock}

[Komanda `/lock`](../features/channel-lock.md#lock) **veikia tik rolę `@everyone`**. Jei kita rolė turi aiškų leidimą rašyti šiame kanale, jos nariai vis dar gali kalbėti.

Kanalo leidimuose šiai rolei vietoj žalios varnelės grąžinkite „**Siųsti žinutes**“ į pasvirąjį brūkšnį (/):

![Kanalo užrakinimo konfigūracijos ekrano nuotrauka](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
