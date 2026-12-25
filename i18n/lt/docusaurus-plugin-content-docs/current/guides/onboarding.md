---
title: "Discord onboarding ir captcha: kad veiktų kartu"
sidebar_label: Onboarding ir Captcha
description: "Patikros kanalas naujiems nariams nematomas? Sutvarkykite Discord onboarding, kad jie galėtų išspręsti captcha."
keywords: ["onboarding", "klausimai prisijungiant", "numatytieji kanalai", "naujokų pasitikimas"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discord **onboarding** nustato, kuriuos kanalus mato nauji nariai. Jei `#patikra` į juos neįeina, jie neranda [captcha](../features/captcha.md) ir lieka užstrigę prie įėjimo. Daugeliu atvejų RaidProtect problemą ištaiso už Jus: pradėkite nuo 1 žingsnio.

Onboarding rasite: **Serverio nustatymai** > **Onboarding**. Apie RaidProtect sveikinimo žinutę ir automatines roles skaitykite puslapyje [Atvykimai ir sveikinimas](../features/onboarding.md).

## <BotIcon name="Settings" />1 žingsnis: leiskite RaidProtect ištaisyti {#auto-fix}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Atvykimai**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Captcha**“.
4. Jei pranešimo blokas nurodo, kad patikros kanalas **pagal numatytuosius nustatymus nematomas**, paspauskite:
   - „**Perkelti į** _kategorija_“, kad kanalą perkeltumėte į kategoriją, kuri jau matoma naujiems nariams;
   - arba „**Sukurti naują kategoriją**“, kad sukurtume kategoriją „Sveiki atvykę“, pridėtą prie numatytųjų kanalų.

Perkeliant kanalo leidimai išsaugomi.

<Settings start="captcha" />

Tame pačiame ekrane pranešama ir apie rolės `@Nepatikrintas` **nutekėjimus**: onboarding suteikiama rolė, apeinanti patikrą, arba kanalas, vis dar matomas tikrinamiems nariams. Mygtukas „**Taisyti**“ uždaro susijusius kanalus. Žr. [Captcha ekrano įspėjimus](../features/captcha.md#alerts).

## <BotIcon name="Key" />2 žingsnis: patikrinkite kanalo leidimus {#permissions}

RaidProtect pats nustato kanalo `#patikra` ir rolės `@Nepatikrintas` leidimus. Jei juos pakeitėte, patikrinkite:

1. Dešiniuoju pelės klavišu spustelėkite kanalą `#patikra`, tada „**Keisti kanalą**“.
2. Atidarykite skirtuką „**Leidimai**“ ir patikrinkite, ar:
   - `@everyone` **neturi** leidimo matyti kanalo;
   - `@Nepatikrintas` **turi** leidimus **peržiūrėti kanalą** ir **skaityti žinučių istoriją**;
   - `@Nepatikrintas` **negali** siųsti žinučių. Tai normalu: patikra atliekama mygtuku „**Patikrinti**“.

## <BotIcon name="ChannelText" />3 žingsnis: patikrinkite numatytuosius kanalus {#default-category}

Jei norite taisyti rankiniu būdu, be 1 žingsnio:

1. Atidarykite **Serverio nustatymai** > **Onboarding**.
2. Skiltyje **Numatytieji kanalai** patikrinkite, ar kategorija, kurioje yra `#patikra`, pažymėta.
3. Jei ne, pažymėkite ją arba perkelkite `#patikra` į pažymėtą kategoriją.
4. Išsaugokite pakeitimus.

![Sveikinimo kategorijos patikros ekrano kopija](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />4 žingsnis: iš naujo paleiskite patikrą RaidProtect {#refresh-config}

<SettingsPath to={['Atvykimai', 'Captcha']} />

Jei pranešimo blokas vis dar rodomas, paspauskite „**Atnaujinti**“. Kai blokas dingsta, captcha veikia tinkamai.

## <BotIcon name="User" />5 žingsnis: išbandykite su kita paskyra {#test-account}

1. Prisijunkite prie serverio su kita Discord paskyra.
2. Patikrinkite, ar atvykus kanalas `#patikra` matomas.
3. Paspauskite „**Patikrinti**“, tada išspręskite galvosūkį.
4. Patikrinkite, ar paskyra dabar turi prieigą prie kitų kanalų.

## <BotIcon name="Warning" />Dažnos problemos ir sprendimai {#common-issues}

| Problema | Sprendimas |
|---------|----------|
| Kanalas `#patikra` lieka nematomas | Captcha ekrane paspauskite „**Perkelti į** _kategorija_“ arba įkelkite kanalą į onboarding **pažymėtą kategoriją**. |
| Rolė `@Nepatikrintas` negali rašyti | Tai normalu: narys paspaudžia „**Patikrinti**“. |
| Nepatikrintas narys mato kitus kanalus | Captcha ekrano nutekėjimo bloke paspauskite „**Taisyti**“ ir pašalinkite roles, kurias onboarding suteikia atvykus. |
| Captcha neveikia po pakeitimo | Captcha ekrane paspauskite „**Atnaujinti**“. |

Kitoms captcha problemoms žr. [trikdžius](./malfunctions.md#captcha).
