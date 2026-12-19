---
title: Onboarding ir Captcha
description: "Sukonfigūruokite Discord onboarding, kad RaidProtect captcha veiktų: padarykite patikros kanalą matomą naujiems nariams."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Jei kanalas `#patikra` pagal numatytuosius nustatymus nematomas naujiems nariams, jie negali išspręsti [captcha](../features/captcha.md) ir lieka užstrigę. Šis gidas skirtas **Discord onboarding** (Serverio nustatymai > Onboarding). Apie RaidProtect sveikinimo žinutę ir automatines roles skaitykite puslapyje [Atvykimai ir sveikinimas](../features/onboarding.md).

Daugeliu atvejų RaidProtect problemą ištaiso už jus: pradėkite nuo 1 žingsnio.

## 1️⃣ Leiskite RaidProtect ištaisyti {#auto-fix}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Captcha**“.
4. Jei pranešimo blokas nurodo, kad patikros kanalas **pagal numatytuosius nustatymus nematomas**, paspauskite:
   - „**Perkelti į** _kategorija_“, kad kanalą perkeltumėte į kategoriją, kuri jau matoma naujiems nariams;
   - arba „**Sukurti naują kategoriją**“, kad sukurtume kategoriją „Sveiki atvykę“, pridėtą prie numatytųjų kanalų.

Perkeliant kanalo leidimai išsaugomi.

<Settings start="captcha" />

:::tip
Tame pačiame ekrane pranešama ir apie rolės `@Nepatikrintas` **nutekėjimus**: Discord onboarding suteikiamos rolės, apeinančios patikrą, ir kanalai, kurie vis dar matomi tikrinamiems nariams. Mygtukas „**Taisyti**“ uždaro susijusius kanalus. Žr. [Captcha ekrano įspėjimus](../features/captcha.md#alerts).
:::

## 2️⃣ Patikrinkite kanalo leidimus {#permissions}

RaidProtect pats nustato kanalo `#patikra` ir rolės `@Nepatikrintas` leidimus. Jei juos pakeitėte, patikrinkite:

1. Atidarykite kanalo `#patikra` nustatymus (dešinysis pelės klavišas > **Keisti kanalą**).
2. Skirtuke **Leidimai**:
   - Įsitikinkite, kad `@everyone` **neturi** leidimo matyti kanalo.
   - Patikrinkite, ar rolė `@Nepatikrintas` **turi** leidimą **peržiūrėti kanalą** ir **skaityti žinučių istoriją**.
   - `@Nepatikrintas` **negali** siųsti žinučių: patikra atliekama mygtuku „**Patikrinti**“.

## 3️⃣ Patikrinkite sveikinimo kategoriją {#default-category}

Jei norite ištaisyti rankiniu būdu:

1. Eikite į **Serverio nustatymai** > **Onboarding**.
2. Skiltyje **Numatytieji kanalai** patikrinkite, ar kategorija, kurioje yra `#patikra`, pažymėta kaip matoma naujiems nariams.
3. Jei reikia, perkelkite `#patikra` į pažymėtą kategoriją.
4. Išsaugokite pakeitimus.

![Sveikinimo kategorijos patikros ekrano kopija](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Atnaujinkite konfigūraciją RaidProtect {#refresh-config}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Captcha**“.
4. Jei pranešimo blokas vis dar rodomas, paspauskite „**Atnaujinti**“, kad patikra būtų paleista iš naujo. Kai blokas dingsta, captcha veikia tinkamai.

## 5️⃣ Išbandykite su bandomąja paskyra {#test-account}

Kad įsitikintumėte, jog viskas sukonfigūruota teisingai:

1. Prisijunkite prie serverio su kita Discord paskyra.
2. Patikrinkite, ar atvykus kanalas `#patikra` matomas.
3. Paspauskite „**Patikrinti**“ ir išspręskite galvosūkį.
4. Patikrinus paskyra turėtų gauti prieigą prie kitų kanalų.

## 🛠️ Dažnos problemos ir sprendimai {#common-issues}

| Problema | Sprendimas |
|---------|----------|
| 🔴 Kanalas `#patikra` lieka nematomas | Captcha ekrane paspauskite „**Perkelti į** _kategorija_“ arba perkelkite kanalą į **pažymėtą Discord sveikinimo kategoriją**. |
| 🚫 Rolė `@Nepatikrintas` negali rašyti | Taip ir turi būti: narys paspaudžia „**Patikrinti**“. |
| 🔓 Nepatikrintas narys mato kitus kanalus | Captcha ekrano nutekėjimo pranešimo bloke paspauskite „**Taisyti**“ ir pašalinkite roles, kurias Discord onboarding suteikia atvykus. |
| ❌ Captcha neveikia po pakeitimo | Captcha ekrane paspauskite „**Atnaujinti**“ (`/settings` skirtukas „**Atvykimai**“). |

---

✅ Atlikę šiuos žingsnius turėsite visiškai veikiančią patikros sistemą, kuri saugiai pasitiks narius ir veiksmingai blokuos botus ar reidus.
