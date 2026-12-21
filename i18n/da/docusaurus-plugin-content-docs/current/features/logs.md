---
title: Serverlogs
description: "RaidProtects logs følger alt, hvad der sker på din Discord-server: kanaler, roller, medlemmer, beskeder, tale, emojis og reaktioner, med ophavsmanden til hver handling."
---

**Serverlogs** holder styr på, hvad der sker på din server: hvem der har oprettet en kanal, ændret en rolle, slettet en besked eller afbrudt et medlem fra en talekanal. Hver log begynder med sin ophavsmand (»@mod oprettede kanalen #generelt.«) og viser før og efter af en ændring.

## ⚙️ Indstil logs {#config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Moderering**«.
3. Klik på »**Indstil**« ud for »**Serverlogs**«.
4. Vælg en kanal til hver familie. [Logformatet](#format) vælges øverst på samme skærm.

Åbn en familie for at indstille dens typer, med to lister:

- **Sendte typer**: Fjern markeringen af en type, så sendes den ikke længere nogen steder.
- **Typer i en anden kanal**: Giv en type sin egen kanal. En type uden egen kanal følger sin families kanal.

**Grænser:** 3 forskellige logkanaler i gratisversionen, 15 med [Premium](/da/premium). Uden Premium modtager kun de 3 første kanaler logs: de andre sættes på pause, og deres indstillinger gemmes.

RaidProtects egne logs (kanalerne »**Generelt**«, »**Moderering**« og »**Captcha**«) indstilles for sig i fanen »**Værktøjer**« > »**RaidProtect-logs**«: se [modereringslogs](./moderation.mdx#logs).

## 📚 Logfamilier {#families}

| Familie | Hvad der registreres |
| --- | --- |
| **Teknisk (server, kanaler og roller)** | Ændringer af serveren. Kategorier, kanaler, talekanaler og tråde, der oprettes, ændres, slettes, tilsluttes, forlades, eller hvor et medlem fjernes, inklusive tilladelser, og kanalernes nye rækkefølge (med de flyttede kanaler, højst 15). Roller (og deres nye rækkefølge) og webhooks. Bots, der tilføjes eller fjernes, med deres rolle, integrationer, Discords AutoMod-regler (med ord og udtryk, der tilføjes eller fjernes) og planlagte begivenheder. Medlemmer, der er interesserede i en begivenhed, er forbeholdt [Premium](/da/premium). |
| **Medlemmer** | Ankomster (med kontoens alder) og afgange (med ankomstdato og roller), invitationer, der oprettes eller slettes, accepterede regler, roller, der tilføjes eller fjernes, kaldenavne, avatarer, inaktive medlemmer, der fjernes, og boosts. |
| **Beskeder** | Slettede beskeder, med hvem der slettede dem, redigerede beskeder, masseslettelser, fastgjorte eller frigjorte beskeder. |
| **Tale** <span className="badge-premium">Premium</span> | Ankomster, afgange med sessionens varighed, kanalskift, mikrofon, lyd, kamera og skærmdeling. Staffs handlinger (gør tavs, gør døv, flyt, afbryd) logges for sig med deres ophavsmand. Stages, der startes, ændres eller afsluttes, og medlemmer, der får ordet eller rækker hånden op. |
| **Emojis og reaktioner** | Emojis, stickers og soundboard-lyde, der oprettes, ændres eller slettes. Emojiens billede vises ved siden af loggen, når den oprettes eller ændres. Reaktioner, der tilføjes eller fjernes, er forbeholdt [Premium](/da/premium) og er fravalgt som standard. |

En redigeret besked viser før og efter. Ved en lang besked vises kun de ændrede linjer.

Medlemmer, der nævnes i en log, vises med deres navn, selv hvis de ikke kan se logkanalen eller lige har forladt serveren. De får aldrig en notifikation. Invitationer vises som kode, ikke som et klikbart link.

Når ophavsmanden til en handling har angivet en **årsag** (synlig i Discords auditlog), vises den i loggen. Logs knyttet til en rolle har en knap »**Rolle**«, der åbner dens kort fra [`/roleinfo`](./utilities.mdx#roleinfo), logs knyttet til en kanal eller en tråd har en knap »**Kanal**« til [`/channel info`](./utilities.mdx#channel-info), og logs knyttet til en emoji har en knap »**Emoji**« til [`/emojis info`](./utilities.mdx#emojis-info).

Beskeder, som RaidProtect selv har slettet (antispam, HoneyPot, anti-svindel, `/clear`), forbliver i logs for det pågældende modul, uden dubletter. Når RaidProtect sletter en besked uden sanktion, for eksempel under [HoneyPots ventetid før sanktion](./honeypot.md#grace), slutter loggen for den slettede besked med årsagen: `Honeypot (frist før sanktionen)`.

## 🎨 Logformat {#format}

Vælg formatet i »**Logformat**« øverst på skærmen for serverlogs.

| Format | Visning |
| --- | --- |
| **Standard** | Tidspunkt, ikon, omtaler med navn og derefter detaljerne. |
| **Indramning** | En farvet boks pr. log med titel og detaljer. |
| **Kompakt** <span className="badge-premium">Premium</span> | Én linje pr. log: tidspunkt, ikon og omtaler. |

En server, der mister Premium, vender tilbage til formatet Standard. Dens valg gemmes til, når den kommer tilbage.

## 🔘 Logknapper {#buttons}

Afhængigt af logtypen er der knapper på: »**Vis kanal**«, »**Vis besked**«, »**Vis begivenhed**«, »**Vis emoji**« (links) og »**Medlemsinfo**«. »**Medlemsinfo**« åbner medlemmets modereringskort ([`/modview`](./moderation.mdx)) i et vindue, der gengiver dets tekster. Afkrydsningsfeltet »**Send mig det fulde kort med handlinger**« nederst i vinduet sender hele kortet tilbage i chatten med dets knapper. Du skal have adgang til kommandoen `/modview`.

## 💾 Beskeder i hukommelsen {#cache}

For at kunne finde indholdet af en slettet besked gemmer RaidProtect de seneste beskeder i hukommelsen: **30 minutter** i gratisversionen, **24 timer** med [Premium](/da/premium). Derefter angiver loggen, at indholdet ikke blev gemt. Det samme tidsrum gælder for [`/snipe`](./moderation.mdx#snipe), snipe-delen af `/modview` og feltet »**Beskeder på serveren**« i [anmeldelser](./reports.md).

Med Premium kopieres vedhæftede filer fra slettede beskeder også ind i loggen (10 MB pr. fil, 100 MB pr. server, de ældste erstattes først).
