---
title: "Discord tag rolė: apdovanokite nešiojančius jūsų tag"
heading: "Tag rolė: apdovanokite tuos, kurie nešioja jūsų tag"
sidebar_label: Tag rolė
description: "Automatiškai suteikite rolę nariams, nešiojantiems jūsų Discord serverio tag, o ilgai jį išlaikiusiems skirkite papildomų rolių."
keywords: ["serverio tag", "serverio ženklelis", "nešioti tag", "apdovanojimas"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Narys, savo Discord profilyje rodantis [jūsų serverio tag](https://support.discord.com/hc/en-us/articles/31444248479639-Server-Tags), atstovauja jūsų bendruomenei. RaidProtect **Tag rolė** už tai automatiškai suteikia jam rolę. Taip padėkojate ištikimiausiems nariams ir [paskatinate kitus daryti tą patį](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Kam skirta:** suteikti rolę nariams, nešiojantiems serverio tag, ir ją atimti iš tų, kurie jį nuima.
- <BotIcon name="Settings" />**Kur nustatyti:** `/tagrole` arba <SettingsPath to={['Įrankiai', 'Tag rolė']} />

</InBrief>

## <BotIcon name="TagWhite" />Kaip veikia Tag rolė? {#working}

Kai narys prideda serverio tag prie Discord profilio, RaidProtect suteikia jam jūsų pasirinktą rolę. Jei jis tag nuima, rolė atimama.

Pakeitimą pastebime per kitą nario profilio atnaujinimą: slapyvardį, avatarą, bannerį, roles, tag... Todėl narys, kuris tag nešiojo dar prieš jums nustatant, rolę gauna po kito profilio pakeitimo.

Tag rolė neveikia, jei jūsų serveris dar neturi Discord Tag funkcijos arba ji neįjungta.

## <BotIcon name="Settings" />Tag rolės nustatymas {#config}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Įrankiai**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Tag rolė**“.
4. Pasirinkite esamą rolę per parinkiklį arba paspauskite „**Sukurti man vieną**“: sukursime rolę `Tag` be jokių leidimų.

Norėdami išjungti Tag rolę, paspauskite „**Atstatyti**“. Kiekvienas konfigūracijos pakeitimas įrašomas į jūsų serverio žurnalus.

<Settings start="tagrole" />

### Komanda /tagrole {#command}

<Command name="/tagrole" />

Ji tiesiogiai atidaro Tag rolės konfigūracijos ekraną, nereikia eiti per `/settings`.

### Atmetamos rolės {#refused-roles}

Tag rolė suteikiama automatiškai bet kuriam nariui, todėl atmetame roles, kurios gali kelti problemų.

- **Rolė, kurią jau naudoja RaidProtect:** Jail rolė, nutildymo rolė, captcha patikros rolė arba automatinė rolė.
- **Valdoma rolė**, priklausanti programėlei arba serverio boost: Discord draudžia ją suteikti rankiniu būdu. Vietoj jos sukurkite įprastą rolę.
- **Rolė, esanti aukščiau už RaidProtect rolę:** nuvilkite RaidProtect rolę aukščiau per **Serverio nustatymai > Rolės**.
- **Rolė, esanti aukščiau už jūsų aukščiausią rolę** (išskyrus serverio savininką).
- **Rolė su [jautriais leidimais](/learn/discord-permissions)**: Administratorius, Blokuoti narius, Išmesti narius, Tvarkyti serverį, kanalus, žinutes, roles, webhook'us, išraiškas, įvykius ar gijas. Mygtukas „**Pašalinti šiuos leidimus**“ po klaida juos pašalina už jus.

### Įspėjamieji blokai {#warnings}

Konfigūracijos ekranas įspėja, kai Tag rolė negali veikti:

- **Trūksta leidimo:** RaidProtect reikia leidimo „**Tvarkyti roles**“. Įspėjimas ⚠️ taip pat rodomas šalia „**Tag rolė**“ `/settings` skirtuke Įrankiai.
- **Serverio žyma neįjungta:** jūsų serveris neįjungė funkcijos [Serverio žyma](https://support.discord.com/hc/en-us/articles/31444248479639-Server-Tags), todėl Tag rolė kol kas neturi jokio poveikio.

Po pataisymo paspauskite „**Atnaujinti**“, kad patikrintumėte iš naujo.

### Kai Tag rolė sustabdoma {#suspended}

Jei RaidProtect nebegali suteikti tag rolės (atimtas leidimas „**Tvarkyti roles**“, rolė pastatyta aukščiau už jo rolę arba ji gavo moderavimo leidimą), Tag rolė sustabdoma. Nustatymas išsaugomas, ekrane ir žurnaluose nurodyta priežastis, o ištaisius problemą ji vėl pati pradeda veikti. Jei rolė buvo ištrinta, pasirinkite kitą.

## <BotIcon name="TrendingUp" />Pakopos {#tiers}

Pakopos apdovanoja narius, kurie išlaiko serverio tag: po jūsų pasirinkto nešiojimo laiko jie gauna papildomų rolių.

Norėdami jas nustatyti, įvykdykite `/tagrole` (arba atidarykite Tag rolę `/settings`), tada atidarykite eilutę „**Pakopos**“.

- **Tag rolė**: pirmoji pakopa, suteikiama, vos narys parodo tag.
- **Tolesnės pakopos**: pridėkite rolę parinkiklyje, tada „**Keisti nešiojimo laikus**“ pasirinkite jos nešiojimo laiką. `0` suteikia rolę, vos narys parodo tag. Kitu atveju įrašykite trukmę su vienetais `m` (minutės), `h` (valandos), `d` (dienos), `w` (savaitės), `mo` (mėnesiai) arba `y` (metai), iki 1 metų (pavyzdžiai: `1h`, `7d`, `1mo`). Norėdami pašalinti pakopą, išimkite jos rolę iš parinkiklio.
- **Kaupiamos ar pakeičiamos pakopos**: narys išlaiko kiekvieną pasiektą pakopą arba tik aukščiausią. Tag rolė abiem atvejais išlieka.
- **Lengvatinis laikas**: jei narys vėl uždeda tag iki šio laiko pabaigos, jis išlaiko savo roles ir stažą. Kitaip praranda visas pakopų roles ir pradeda iš naujo. Galimi variantai: nėra, 30 sekundžių, 1, 5, 15 ar 30 minučių, 1 valanda.
- **Pakopų skelbimas** <PremiumTag />: jūsų pasirinktame kanale paskelbiama žinutė, paminint narį, kai jis pasiekia pakopą. Žinutę galima pritaikyti su kintamaisiais, pavyzdžiui, `{user.mention}`, `{role.mention}` ar `{duration}`.

| | Nemokama | <PremiumTag /> |
|---|---|---|
| Pakopos, be žymos rolės | 1 | 4 |
| Lengvatinis laikas | Iki 1 minutės | Iki 1 valandos |
| Pakopų skelbimas | Ne | Taip |

Pakopos, viršijančios nemokamą ribą, išsaugomos, jei serveris praranda Premium, bet netaikomos, kol jis negrįš: ekrane nurodoma atitinkama pakopa.

Ištrinta pakopa lieka nariams, kurie ją jau turi: prireikus pašalinkite rolę per Discord.

Narys, kuris jau turi tag rolę tuo metu, kai įjungiate pakopas, gauna **30 dienų paskolinto stažo**: laikoma, kad tag jis nešioja 30 dienų.

Ekranas taip pat įspėja, kai pakopos rolės negalima suteikti: rolė **ištrinta** Discord (ištrinkite šią pakopą), rolę **valdo programėlė** ar serverio boost, rolė **aukščiau už RaidProtect rolę** arba trūksta leidimo „**Tvarkyti roles**“.

### Nario stažas {#seniority}

Stažas skaičiuojamas nuo akimirkos, kai RaidProtect pamato narį su žyma. Narys, išėjęs iš serverio, jį praranda.

Mygtukas „**Nario stažas**“ nustato šį stažą rankiniu būdu: pasirinkite narį ir kiek laiko jis rodo tag (`0` skaičiavimą pradeda iš naujo nuo dabar). Narys gauna pakopas, kurias šis stažas pasiekia, ir praranda kitas. Narys turi rodyti serverio tag.

## Dažniausiai užduodami klausimai {#faq}

### Kaip suteikti rolę nariams, nešiojantiems mano Discord serverio tag?

Įvykdykite `/tagrole`, tada pasirinkite esamą rolę arba paspauskite „**Sukurti man vieną**“. Toliau RaidProtect suteikia šią rolę kiekvienam nariui, rodančiam serverio tag, ir atima iš tų, kurie jį nuima.

### Kas nutinka, jei narys nuima tag?

Jis praranda rolę. Su lengvatiniu laiku narys išlaiko savo roles ir stažą, jei vėl uždeda tag iki laiko pabaigos. Kitaip pradeda iš naujo.

### Ar Tag rolė nemokama?

Taip, su 1 pakopa be tag rolės ir iki 1 minutės lengvatiniu laiku. [Premium](/premium) suteikia 4 pakopas ir 1 valandą, taip pat pakopų skelbimą kanale.

### Kodėl narys su žyma dar neturi rolės?

Žymą aptinkame per kitą nario profilio atnaujinimą. Kol jis nieko nekeičia (slapyvardžio, avataro, rolių, žymos...), rolė nesuteikiama. Prireikus palaikymo komanda gali paleisti visišką sinchronizavimą.

### Kodėl mano rolė atmetama?

Tag rolė negali būti rolė, kurią jau naudoja RaidProtect, programėlės valdoma rolė, rolė aukščiau už RaidProtect ar jus, nei rolė su jautriais leidimais. Po klaida mygtukas „**Pašalinti šiuos leidimus**“ pašalina juos iš rolės už jus: jums reikia leidimo **Tvarkyti roles** ir už šią aukštesnės rolės, o negalite pašalinti leidimo, kurio patys neturite. RaidProtect taip pat turi galėti keisti šią rolę.

### Kaip veikia Tag rolės pakopos?

Žymos rolė yra pirmoji pakopa. Kiekviena kita rolė suteikiama po Jūsų pasirinkto žymos nešiojimo laiko, iki 1 metų. Jei narys nuima žymą ir vėl ją uždeda iki lengvatinio laiko pabaigos, jis išlaiko savo roles ir stažą, kitaip pradeda iš naujo. Nemokami serveriai turi 1 pakopą be žymos rolės ir ne daugiau kaip 1 minutės lengvatinį laiką, Premium serveriai 4 pakopas ir 1 valandą. Žr. [Pakopos](#tiers).

### Kas gali konfigūruoti Tag rolę?

Administratoriai per `/settings` ir nariai, turintys leidimą „Tvarkyti roles“, komanda `/tagrole`.
