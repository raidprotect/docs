---
title: Tag rolė
description: "RaidProtect Tag rolė automatiškai suteikia rolę nariams, kurie rodo jūsų Discord serverio žymą, ir atlygina už jų įsitraukimą."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Tag rolė leidžia automatiškai suteikti rolę nariams, kurie prideda [jūsų serverio žymą](https://support.discord.com/hc/en-us/articles/31444248479639-Server-Tags) prie savo Discord profilio. Suteikdami rolę šiems nariams, įvertinate jų įsitraukimą ir skatinate juos aktyviai atstovauti jūsų serveriui. Tai paprastas, bet veiksmingas būdas stiprinti bendrą tapatybę ir kartu atlyginti ištikimiausiems jūsų bendruomenės ambasadoriams.

## ❓ Kaip veikia Tag rolė {#working}

Veikimas paprastas. Vos narys prideda serverio žymą prie savo Discord profilio, RaidProtect automatiškai suteikia jam tam skirtą rolę.
Jei narys žymą pašalina, rolė jam atimama.

Pakeitimą aptinkame per kitą nario profilio atnaujinimą (slapyvardis, avataras, reklamjuostė, rolės, žyma...).

:::info
Jei Tag neįjungtas arba jūsų serveris dar neturi šios funkcijos, Tag rolė neturės jokio poveikio.
:::

## 🎖️ Tag rolės konfigūravimas {#config}

Nustatymas atliekamas keliais paspaudimais:
1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Įrankiai**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Tag rolė**“.
4. Pasirinkite esamą rolę per parinkiklį arba paspauskite „**Sukurti man vieną**“: sukursime rolę `Tag` be jokių leidimų.
5. Bet kada galite išjungti Tag rolę paspaudę mygtuką „**Atstatyti**“.

Kiekvienas Tag rolės konfigūracijos pakeitimas įrašomas į jūsų serverio žurnalus.

<Settings start="tagrole" />

:::tip
Jūsų nariai rolę gaus kitą kartą pakeitę profilį (slapyvardį, avatarą, reklamjuostę, roles, žymą...).
:::

### Komanda /tagrole {#command}

Naudokite komandą: ```/tagrole```

Ji tiesiogiai atveria Tag rolės konfigūracijos ekraną, neinant per `/settings`. Ji skirta nariams, turintiems leidimą „**Tvarkyti roles**“.

### Atmetamos rolės {#refused-roles}

Tag rolė suteikiama automatiškai bet kuriam nariui, todėl atmetame roles, kurios gali kelti problemų.

- **Rolė, kurią jau naudoja RaidProtect:** Jail rolė, nutildymo rolė, captcha patikros rolė arba automatinė rolė.
- **Valdoma rolė**, priklausanti programėlei arba serverio boost: Discord draudžia ją suteikti rankiniu būdu. Vietoj jos sukurkite įprastą rolę.
- **Rolė, esanti aukščiau už RaidProtect rolę:** nuvilkite RaidProtect rolę aukščiau per **Serverio nustatymai > Rolės**.
- **Rolė, esanti aukščiau už jūsų aukščiausią rolę** (išskyrus serverio savininką).
- **Rolė su jautriais leidimais:** Administratorius, Blokuoti narius, Šalinti narius, Tvarkyti serverį, kanalus, žinutes, roles, webhooks, išraiškas, renginius ar gijas.

### Įspėjamieji blokai {#warnings}

Konfigūracijos ekranas įspėja, kai Tag rolė negali veikti:

- **Trūksta leidimo:** RaidProtect reikia leidimo „**Tvarkyti roles**“. Įspėjimas ⚠️ taip pat rodomas šalia „**Tag rolė**“ `/settings` skirtuke Įrankiai.
- **Serverio žyma neįjungta:** jūsų serveris neįjungė funkcijos [Serverio žyma](https://support.discord.com/hc/en-us/articles/31444248479639-Server-Tags), todėl Tag rolė kol kas neturi jokio poveikio.

Po pataisymo paspauskite „**Atnaujinti**“, kad patikrintumėte iš naujo.

## Dažniausiai užduodami klausimai {#faq}

### Kodėl narys su žyma dar neturi rolės?

Žymą aptinkame per kitą nario profilio atnaujinimą. Kol jis nieko nekeičia (slapyvardžio, avataro, rolių, žymos...), rolė nesuteikiama. Prireikus palaikymo komanda gali paleisti visišką sinchronizavimą.

### Kodėl mano rolė atmetama?

Tag rolė negali būti rolė, kurią jau naudoja RaidProtect, programėlės valdoma rolė, rolė, esanti aukščiau už RaidProtect ar jus, ar rolė su jautriais leidimais. Po klaida mygtukas „**Pašalinti šiuos leidimus**“ pašalina juos iš rolės už jus: reikia leidimo **Tvarkyti roles** ir už šią aukštesnės rolės, o negalite pašalinti leidimo, kurio pats neturite. RaidProtect taip pat turi galėti keisti šią rolę.

### Kas gali konfigūruoti Tag rolę?

Administratoriai per `/settings` ir nariai, turintys leidimą „Tvarkyti roles“, komanda `/tagrole`.
