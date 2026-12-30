---
title: "Üzenet vagy fiók jelentése a Discordnak"
heading: "Üzenet, fiók vagy szerver jelentése a Discordnak"
sidebar_label: Szabálysértés jelentése a Discordnak
description: "Jelents üzenetet, profilt vagy szervert a Discordnak, lépésről lépésre: hová kattints, milyen bizonyítékot őrizz meg, és mi történik utána."
keywords: ["jelentés a Discordnak", "Discord elérhetősége", "Trust and Safety", "zaklatás", "fenyegetés"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

Egy felhasználó zaklatja a tagjaidat, jogellenes tartalmat terjeszt vagy privát információkat tesz közzé? A kitiltása megvédi a szervered, de a fiókja máshol aktív marad. Jelentsd a Discord **Trust & Safety** csapatának: ha a szabálysértés beigazolódik, figyelmeztetést kaphat, és akár a fiókját is törölhetik.

## <BotIcon name="Warning" />Mely szabálysértéseket jelentsd? {#types-of-violations}

- **A Discordnak jelentsd:** a **közösségre ártalmas** viselkedést (spam, jogellenes tartalom népszerűsítése…) és a **személyt súlyosan érintő** cselekedeteket (doxxing, zaklatás).
- **A Discord nélkül rendezd:** a kevésbé súlyos viselkedésnél **tiltsd ki** a felhasználót a szerveredről, vagy [tiltsd le](https://support.discordapp.com/hc/hu/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9) az egész Discordon.
- **Ha nem vagy a szerver moderátora:** értesítsd a moderátorcsapatot is, amelynek kötelessége cselekedni.

A Discord szabályait a [Közösségi irányelvei](https://discord.com/guidelines) írják le. A [Szolgáltatási feltételei](https://discord.com/terms) jogiasabbak és nehezebben olvashatók.

## <BotIcon name="Report" />Jelentés a Discordból {#report-to-tns}

Ez a leggyorsabb módszer: a Discord közvetlenül megkapja az üzenetet a szerzőjével és a dátumával együtt.

<Figure caption="A jelentés az üzenet menüjéből indítható.">
  <ReportScene />
</Figure>

### Egy üzenet {#report-message}

1. Kattints **jobb gombbal** az üzenetre, mobilon pedig **tartsd lenyomva**.
2. Válaszd az „**Üzenet jelentése**” lehetőséget.
3. Válaszd ki a szabálysértést, a következő képernyőn pontosítsd, majd küldd el.

:::warning
**Jelents, mielőtt törölnél.** Ha az üzenetet már törölték, nem jelentheted többé. Ha a szerzőjét a friss üzeneteinek törlésével tiltod ki, annak ugyanez a hatása.
:::

### Egy profil {#report-profile}

A név, a profilkép vagy a bemutatkozás szabályt sért? Nyisd meg a profilt, kattints a **három pontra**, majd a „**Profil jelentése**” lehetőségre. Jelöld be, mi a probléma.

### Egy szerver {#report-server}

Mobilon koppints a **szerver nevére**, majd görgess le a „**Szerver jelentése**” lehetőségig. Ha nem találod az opciót, jelents több üzenetet a szerverről: ezek mutatják a szabálysértést.

## <BotIcon name="Search" />Bizonyítékok megőrzése {#evidence}

<Anchor id="recover-evidences" />Őrizd meg minden üzenet **linkjét**, főleg ismétlődő esetekben vagy panasz előtt: jobb klikk az üzenetre, majd „**Üzenetlink másolása**”. Jegyezd fel a fiók [azonosítóját](./id.mdx) is, amely akkor is ugyanaz marad, ha a név megváltozik.

Egy önmagában álló képernyőkép a Discordnak nem sokat bizonyít, mert könnyű meghamisítani. A csapatodnak viszont hasznos lehet.

:::danger
Közvetlen veszély esetén előbb az országod segélyszolgálatait értesítsd. A Discord nem tud a helyükben közbelépni.
:::

## <BotIcon name="Info" />Jogellenes tartalom jelentése az Európai Unióban {#dsa}

Ha az Európai Unióban élsz, a jogellenes tartalmat a **[discord.com/report](https://discord.com/report)** űrlappal is jelentheted. Az üzenet linkjét kéri.

## <BotIcon name="Time" />És utána? {#discord-response}

- **A jelentésed névtelen.** A Discord nem mondja meg annak, akit jelentettek, hogy ki tette.
- **A határidő a súlyosságtól függ.** Az európai űrlapnál a Discord a súlyos esetekre 24-48 órát, a többire nagyjából egy hetet céloz meg.
- **Nem mindig kapsz választ.** A Discord törölheti a tartalmat, figyelmeztetheti vagy felfüggesztheti a fiókot, anélkül hogy részleteket közölne veled.
- **Ne küldd el ugyanazt a jelentést tízszer:** az ismétlések lassítják a feldolgozást.

Addig is védd a szervered: [tiltsd ki](../features/moderation.mdx#ban) a fiókot, és őrizz meg egy nyomot a [naplókkal](../features/logs.md).
