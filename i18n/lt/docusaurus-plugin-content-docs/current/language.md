---
title: "Boto kalbos keitimas Discord serveryje"
sidebar_label: Kalba
description: "Pakeiskite RaidProtect kalbą savo Discord serveryje: 30 kalbų, tarp jų ir lietuvių, arba automatiškai sekite serverio kalbą."
keywords: ["vertimas", "anglų", "lietuvių", "pakeisti kalbą"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect kalba visomis Discord kalbomis. Pasirenkate, kokia kalba nariai matys viešas boto žinutes, arba leidžiate jam sekti serverio kalbą.

- **Viešos žinutės** (žurnalai, captcha, pranešimai ir kt.): rodomos serveriui pasirinkta kalba.
- **Privačios arba laikinos žinutės**: rodomos botu besinaudojančio asmens kalba, kurią jis gali [pasirinkti pats](#me).

## <BotIcon name="Settings" />Kaip pakeisti boto kalbą {#change}

1. Naudokite [komandą `/settings`](./setup.md#settings).
2. Skirtuke „**Bendra**“ spustelėkite „**Keisti**“ šalia „**Kalba**“.
3. Pasirinkite norimą kalbą ir patvirtinkite. Lotyniško alfabeto kalbos yra pirmajame sąraše, kitos antrajame, „**Kitos kalbos**“.

<SettingsModal name="lang" />

Pakeitimas įsigalioja iš karto ir atsispindi serverio žurnaluose.

### Serverio kalbos sekimas {#follow}

Pirmoji parinktis „**Sekti serverio kalbą**“ naudoja pagrindinę kalbą, nustatytą Discord bendruomenės nustatymuose. Tai numatytasis nustatymas.

## <BotIcon name="User" />Atsakymų kalbos pasirinkimas {#me}

<Command name="/me" />

Pagal numatytuosius nustatymus RaidProtect jums atsako jūsų Discord programos kalba. Norėdami ją pakeisti, įveskite `/me` ir sąraše pasirinkite kalbą. Ji taikoma jūsų atsakymams visuose serveriuose ir nieko nekeičia kitiems nariams.

Norėdami grįžti prie pradinio nustatymo, pasirinkite „**Naudoti Discord kalbą**“.

## <BotIcon name="Language" />Palaikomos kalbos {#supported}

| Sąrašas | Kalbos |
|---|---|
| **Lotyniškas alfabetas** | Prancūzų, anglų, ispanų, vokiečių, Brazilijos portugalų, italų, turkų, vietnamiečių, indoneziečių, čekų, danų, kroatų, lietuvių, vengrų, olandų, norvegų, lenkų, rumunų, suomių, švedų |
| „**Kitos kalbos**“ | Japonų, supaprastinta kinų, tradicinė kinų, korėjiečių, rusų, ukrainiečių, bulgarų, graikų, hindi, tajų |

Narys, kuris naudoja britų anglų arba Lotynų Amerikos ispanų kalbą, gauna anglų arba ispanų kalbą.

Trūksta kalbos? [Pasiūlykite ją arba balsuokite](https://suggestions.raidprotect.bot) už jau pasiūlytas.

## Dažniausiai užduodami klausimai {#faq}

### Kaip nustatyti RaidProtect lietuvių kalbą?

Komandoje `/settings`, skirtuke „**Bendra**“, spustelėkite „**Keisti**“ šalia „**Kalba**“, tada pasirinkite lietuvių kalbą. Kalbą galite pasirinkti ir diegimo metu, naudodami `/setup`.

### Kodėl botas atsako kita kalba nei serverio?

Privačios arba laikinos žinutės rodomos botu besinaudojančio asmens kalba, o ne serverio. Tik viešos žinutės seka `/settings` pasirinktą kalbą. Savo kalbą pasirinksite su [`/me`](#me).
