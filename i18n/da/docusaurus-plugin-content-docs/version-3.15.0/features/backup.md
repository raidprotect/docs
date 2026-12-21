---
title: Sikkerhedskopier
description: "RaidProtects sikkerhedskopier fastholder strukturen på din Discord-server (kanaler, roller, tilladelser, indstillinger, emojis) og gendanner den med få klik efter et raid eller en fejl."
---

En **sikkerhedskopi** fastholder strukturen på din server på et givent tidspunkt: kategorier, kanaler, roller, kanaltilladelser, serverindstillinger, emojis, stickers og lyde. Efter et raid, en kapret konto hos en fra staben eller en fejl gendanner du den fra Discord: RaidProtect genopretter det, der mangler, eller sætter hele serveren tilbage, som den var.

## ⚙️ Åbn sikkerhedskopierne {#open}

1. Brug kommandoen `/backup`, eller [kommandoen `/settings`](../setup.md#settings) og derefter fanen »**Værktøjer**«.
2. I `/settings` klikker du på »**Indstil**« ud for »**Sikkerhedskopier**«.

Menuen viser serverens sikkerhedskopier med navn, dato, antal kanaler og roller, id (som `b_4J3`) og ophavsmand for hver af dem. Et ikon står efter navnet på en sikkerhedskopi, når serveren er ændret siden. Menuen viser også, [hvem der kan gendanne](#access), og [historikken over gendannelser](#history).

For at oprette og omdøbe en sikkerhedskopi skal du have tilladelsen »**Administrator**«. Kun dem, der kan [gendanne](#access) den, kan slette den.

## 💾 Opret en sikkerhedskopi {#create}

1. Klik på »**Opret**« i `/backup`.
2. Giv den et navn, eller lad feltet stå tomt, så den hedder »Sikkerhedskopi«: datoen vises altid ved siden af.

En sikkerhedskopi gemmes, indtil du sletter den.

**Grænser:** 1 sikkerhedskopi uden Premium, 5 med [Premium](/da/premium). Når grænsen er nået, skal du slette en sikkerhedskopi for at oprette en anden.

| Gemt i en sikkerhedskopi | Ikke gemt |
| --- | --- |
| Kategorier og kanaler med deres tilladelser (overrides) | Beskeder |
| Roller med deres tilladelser og rækkefølge | Medlemmer og deres roller |
| Serverindstillinger (navn, notifikationer, systemkanaler…) | Ejerskabet af serveren |
| Emojis, stickers og lyde | Filer, som Discord ikke længere gemmer |

RaidProtect kopierer ikke billeder: en emoji, en sticker, en lyd eller serverens ikon kommer tilbage, så længe Discord gemmer den oprindelige fil. Ellers fortæller resultatet af gendannelsen det.

## 🔎 Detaljer om en sikkerhedskopi {#card}

Klik på »**Åbn**« ud for en sikkerhedskopi for at se dens dato, ophavsmand og indhold (kategorier, kanaler, roller).

Afsnittet »**Siden denne sikkerhedskopi**« tæller, hvad der er ændret på serveren siden da: kanaler og roller, der er oprettet, slettet eller ændret, serverindstillinger, der er ændret, kanaler eller roller, hvis rækkefølge er ændret, og emojis, stickers og lyde, der er ændret.

Tre knapper:

- »**Gendan**« åbner [forhåndsvisningen af gendannelsen](#restore) i tilstanden »**Genopret og sæt tilbage**«. Et medlem, der ikke kan gendanne, ser årsagen over sikkerhedskopien, og knappen er grå.
- »**Omdøb**« ændrer navnet.
- »**Slet**« fjerner den efter bekræftelse. En slettet sikkerhedskopi kan ikke findes igen. Kun dem, der kan gendanne, har denne knap.

## ♻️ Gendan en sikkerhedskopi {#restore}

En gendannelse begynder altid med en **forhåndsvisning**: RaidProtect sammenligner serveren med sikkerhedskopien og viser, hvad den vil gøre, uden at ændre noget.

### Tre tilstande {#modes}

Vælg tilstanden i menuen »**Tilstand**« i forhåndsvisningen:

| Tilstand | Hvad RaidProtect gør |
| --- | --- |
| **Genopret det, der mangler** | Genopretter slettede kategorier, kanaler, roller, emojis, stickers og lyde. Intet slettes eller omdøbes: det, der er oprettet siden sikkerhedskopien, bliver. |
| **Genopret og sæt tilbage** | Genopretter det, der mangler, og sætter det, der findes, tilbage som i sikkerhedskopien: navne, tilladelser, rækkefølgen af kanaler og roller, serverindstillinger. Intet slettes. |
| **Erstat serveren** | Bringer serveren i overensstemmelse med sikkerhedskopien: genopretter det, der mangler, sætter det ændrede tilbage, sletter det, der er oprettet siden, og genskaber rækkefølgen af kanaler og roller. Serverens ikon, banner og billeder kommer også tilbage. |

For at erstatte serveren skal du skrive dens navn af og derefter klikke på »**Bekræft**« eller på »**Behold serveren, som den er**« for at fortryde.

:::danger
En erstatning kan ikke fortrydes. En slettet kanal mister sine beskeder, og en slettet rolle fjernes fra sine medlemmer.
:::

### Gendan kun en del {#partial}

I forhåndsvisningen begrænser menuen »**Elementer**« gendannelsen til de roller, kanaler og kategorier, du vælger. En kanal tager sin kategori med sig. Resten af serveren røres ikke.

Emojis, stickers, lyde og serverens billeder kommer kun tilbage med en fuld gendannelse.

### Hvad forhåndsvisningen advarer om {#blocked}

Før noget startes, viser forhåndsvisningen, hvad der ikke kan lade sig gøre:

- en rolle placeret over RaidProtects rolle kan hverken genoprettes, ændres eller slettes. Flyt RaidProtects rolle op, og klik derefter på »**Opdater**«;
- en rolle placeret over din højeste rolle kan hverken genoprettes, ændres eller slettes af dig. Serverens ejer eller et medlem, der er placeret højere, kan gøre det;
- RaidProtects roller beholder deres nuværende tilladelser og slettes aldrig;
- rollen til en bot, en integration eller boosts genoprettes ikke: kun Discord opretter den;
- en fællesskabsserver beholder altid sin regelkanal og sin opdateringskanal;
- RaidProtect giver ikke en tilladelse, som den ikke selv har, og fjerner ikke en tilladelse, som den ikke har;
- hvis kanaler angiver »**Administrer tilladelser**« i deres overrides, har RaidProtect brug for tilladelsen »**Administrator**«: Discord lader kun en administrator gøre det. Giv den til RaidProtects rolle i Serverindstillinger > Roller, og kør derefter forhåndsvisningen igen.

Forhåndsvisningen advarer også, når en genoprettet eller ændret rolle vil få farlige tilladelser, og især når det er **alle serverens medlemmer** (@everyone), der får dem. Fortsæt kun, hvis du ved, hvor disse tilladelser kommer fra.

Den fortæller også, når en genoprettet kanal bliver tom, og hvilke af RaidProtects indstillinger der følger det genoprettede.

### RaidProtects indstillinger følger med {#rewire}

Når en kanal eller en rolle, som RaidProtect bruger, genoprettes, flyttes den indstilling, der pegede på den, til den genoprettede udgave: jailrollen eller muterollen i [sanktioner](./sanctions.mdx), kanalerne til [logs](./logs.md), kanalen og rollerne til [captcha](./captcha.md), roller og kanaler, som [antispam](./anti-spam.mdx) og [automod](./automod.md) ignorerer, og andre. Resultatet fortæller, hvor mange indstillinger der fulgte med.

Hvis captchaens kanal var forsvundet, blev captchaen deaktiveret: aktivér den igen i `/settings`.

### Under gendannelsen {#progress}

RaidProtect foretager omkring én ændring i sekundet, trin for trin: roller, kategorier og kanaler, kanaltilladelser, rækkefølge, serverindstillinger og til sidst emojis, stickers og lyde. Gendannelsen fortsætter, hvis du lukker beskeden. Oversigten kommer i beskeden (højst 14 minutter) og i kanalen for [RaidProtect-logs](./moderation.mdx#logs), med detaljer om, hvad der er gjort: roller og kanaler genoprettet, sat tilbage eller slettet, rækkefølge genskabt…

- »**Annuller gendannelsen**« stopper den. Det, der allerede er gjort, bliver.
- Kun én gendannelse ad gangen pr. server.
- Gendannelser går gennem en fælles kø, hvor Premium-servere kommer først.
- Uden Premium én gendannelse hvert 10. minut. Med [Premium](/da/premium) ingen ventetid.

Hvis Discord afviser flere ændringer i træk (for eksempel en tilladelse, der er fjernet fra RaidProtect), stopper gendannelsen. Resultatet viser fejlene og årsagen til dem: ret det, der blokerer, og start derefter forhåndsvisningen igen for at finde resten.

## 🔐 Hvem der kan gendanne {#access}

En gendannelse genopretter, ændrer eller sletter kanaler og roller. Som standard kan **kun serverens ejer** starte en.

Ejeren kan åbne den for administratorer under »**Hvem kan gendanne**« i `/backup`:

| Valg | Hvem gendanner |
| --- | --- |
| **Kun ejeren** | Ingen andre end ejeren. Det er standardindstillingen. |
| **Administratorer** | Ejeren og alle serverens administratorer. |

:::warning
En kapret administratorkonto kunne erstatte serveren med en sikkerhedskopi. Åbn kun for gendannelse for administratorer, du stoler på.
:::

Dem, der kan gendanne en sikkerhedskopi, er også de eneste, der kan slette den.

## 📜 Historik over gendannelser {#history}

Knappen »**Historik**« i `/backup` viser serverens 10 seneste gendannelser, fra den nyeste til den ældste: den brugte sikkerhedskopi og tilstand, antallet af udførte ændringer og fejl, hvem der startede den, og hvornår.

Hver gendannelse har et id (som `r_8KQ2ZD`), som gentages i årsagen til ændringerne i Discords overvågningslog.

[Serverens logs](./logs.md) noterer hver sikkerhedskopi, der oprettes eller slettes. Gendannelser går til kanalen for [RaidProtect-logs](./moderation.mdx#logs).
