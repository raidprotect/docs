---
title: Sikkerhetskopier
description: "RaidProtects sikkerhetskopier fryser strukturen på Discord-serveren din (kanaler, roller, tillatelser, innstillinger, emojier) og gjenoppretter den med noen få klikk etter en raid eller en feil."
---

En **sikkerhetskopi** fryser strukturen på serveren din på et bestemt tidspunkt: kategorier, kanaler, roller, kanaltillatelser, serverinnstillinger, emojier, klistremerker og lyder. Etter en raid, en kapret stabskonto eller en feilhandling gjenoppretter du den fra Discord: RaidProtect oppretter på nytt det som mangler, eller setter hele serveren tilbake slik den var.

## ⚙️ Åpne sikkerhetskopiene {#open}

1. Bruk kommandoen `/backup`, eller [kommandoen `/settings`](../setup.md#settings) og så fanen «**Verktøy**».
2. I `/settings` klikker du på «**Konfigurer**» ved siden av «**Sikkerhetskopier**».

Menyen viser sikkerhetskopiene til serveren, med navn, dato, antall kanaler og roller, id (for eksempel `b_4J3`) og personen som opprettet dem. Et ikon står etter navnet på en sikkerhetskopi når serveren har endret seg siden. Menyen viser også [hvem som kan gjenopprette](#access) og [historikken over gjenopprettinger](#history).

Å opprette og gi nytt navn til en sikkerhetskopi krever tillatelsen «**Administrator**». Å slette den er forbeholdt dem som kan [gjenopprette](#access) den.

## 💾 Opprette en sikkerhetskopi {#create}

1. Klikk på «**Opprett**» i `/backup`.
2. Gi den et navn, eller la feltet stå tomt for å kalle den «Sikkerhetskopi»: datoen vises alltid ved siden av.

En sikkerhetskopi beholdes til du sletter den.

**Grenser:** 1 sikkerhetskopi uten Premium, 5 med [Premium](/no/premium). Når grensen er nådd, sletter du en sikkerhetskopi for å opprette en ny.

| Lagres i en sikkerhetskopi | Lagres ikke |
| --- | --- |
| Kategorier og kanaler, med tillatelsene deres (overrides) | Meldingene |
| Roller, med tillatelsene og rekkefølgen deres | Medlemmene og rollene deres |
| Serverinnstillinger (navn, varsler, systemkanaler …) | Eierskapet til serveren |
| Emojier, klistremerker og lyder | Filer som Discord ikke lenger har |

RaidProtect kopierer ikke bildene: en emoji, et klistremerke, en lyd eller serverikonet kommer tilbake så lenge Discord beholder originalfilen. Ellers sier resultatet av gjenopprettingen fra om det.

## 🔎 Detaljene til en sikkerhetskopi {#card}

Klikk på «**Åpne**» ved siden av en sikkerhetskopi for å se datoen, personen som opprettet den og innholdet (kategorier, kanaler, roller).

Delen «**Siden denne sikkerhetskopien**» teller det som har endret seg på serveren siden: kanaler og roller som er opprettet, slettet eller endret, endrede serverinnstillinger, endret rekkefølge på kanaler eller roller, endrede emojier, klistremerker og lyder.

Tre knapper:

- «**Gjenopprett**» åpner [forhåndsvisningen av gjenopprettingen](#restore), i modusen «**Opprett og tilbakestill**». Et medlem som ikke kan gjenopprette, ser hvorfor over sikkerhetskopien, og knappen er grået ut.
- «**Gi nytt navn**» endrer navnet.
- «**Slett**» fjerner den, etter bekreftelse. En slettet sikkerhetskopi kan ikke hentes tilbake. Bare de som kan gjenopprette, har denne knappen.

## ♻️ Gjenopprette en sikkerhetskopi {#restore}

En gjenoppretting starter alltid med en **forhåndsvisning**: RaidProtect sammenligner serveren med sikkerhetskopien og viser hva den kommer til å gjøre, uten å endre noe.

### Tre moduser {#modes}

Velg modus i menyen «**Modus**» i forhåndsvisningen:

| Modus | Hva RaidProtect gjør |
| --- | --- |
| **Opprett på nytt det som mangler** | Oppretter de slettede kategoriene, kanalene, rollene, emojiene, klistremerkene og lydene på nytt. Ingenting slettes eller får nytt navn: det som er opprettet siden sikkerhetskopien, beholdes. |
| **Opprett og tilbakestill** | Oppretter på nytt det som mangler, og setter det som finnes tilbake slik det er i sikkerhetskopien: navn, tillatelser, rekkefølge på kanaler og roller, serverinnstillinger. Ingenting slettes. |
| **Erstatt serveren** | Tilpasser serveren til sikkerhetskopien: oppretter på nytt det som mangler, setter tilbake det som er endret, sletter det som er opprettet siden og gjenoppretter rekkefølgen på kanaler og roller. Serverens ikon, banner og bilder kommer også tilbake. |

For å erstatte serveren skriver du av navnet på den og klikker på «**Bekreft**», eller på «**La serveren stå som den er**» for å avbryte.

:::danger
En erstatning kan ikke angres. En slettet kanal mister meldingene sine, og en slettet rolle fjernes fra medlemmene.
:::

### Gjenopprette bare en del {#partial}

I forhåndsvisningen begrenser menyen «**Elementer**» gjenopprettingen til rollene, kanalene og kategoriene du velger. En kanal tar med seg kategorien sin. Resten av serveren røres ikke.

Emojier, klistremerker, lyder og serverbilder kommer bare tilbake med en full gjenoppretting.

### Det forhåndsvisningen varsler om {#blocked}

Før noe starter, sier forhåndsvisningen hva som ikke kan gjøres:

- en rolle plassert over RaidProtects rolle kan verken opprettes på nytt, endres eller slettes. Flytt RaidProtects rolle opp, og klikk deretter på «**Oppdater**»;
- en rolle plassert over din høyeste rolle kan verken opprettes på nytt, endres eller slettes av deg. Servereieren, eller et medlem som står høyere, kan gjøre det;
- RaidProtects roller beholder de nåværende tillatelsene sine og slettes aldri;
- rollen til en bot, en integrasjon eller boostene opprettes ikke på nytt: bare Discord oppretter den;
- en fellesskapsserver beholder alltid regelkanalen og oppdateringskanalen sin;
- RaidProtect gir ikke en tillatelse det ikke selv har, og fjerner ikke en tillatelse det ikke har;
- hvis kanaler stiller inn «**Administrer tillatelser**» i overstyringene sine (overrides), trenger RaidProtect tillatelsen «**Administrator**»: Discord lar bare en administrator gjøre det. Gi den til RaidProtects rolle under Serverinnstillinger > Roller, og kjør forhåndsvisningen på nytt.

Forhåndsvisningen varsler også når en rolle som opprettes på nytt eller endres, skal få farlige tillatelser, og særlig når det er **alle medlemmene på serveren** (@everyone) som får dem. Fortsett bare hvis du vet hvor disse tillatelsene kommer fra.

Den sier også fra når en gjenopprettet kanal blir tom, og hvilke innstillinger i RaidProtect som følger det som opprettes på nytt.

### Innstillingene i RaidProtect følger med {#rewire}

Når en kanal eller en rolle som RaidProtect bruker, opprettes på nytt, flyttes innstillingen som pekte på den over til den nye versjonen: jailrolle eller mute-rolle for [sanksjonene](./sanctions.mdx), kanalene til [loggene](./logs.md), kanal og rolle for [captcha](./captcha.md), roller og kanaler som [anti-spam](./anti-spam.mdx) og [automod](./automod.md) ignorerer, og de andre. Resultatet sier hvor mange innstillinger som fulgte med.

Hvis captcha-kanalen var borte, er captcha slått av: slå den på igjen i `/settings`.

### Under gjenopprettingen {#progress}

RaidProtect gjør omtrent én endring i sekundet, steg for steg: roller, kategorier og kanaler, kanaltillatelser, rekkefølge, serverinnstillinger, deretter emojier, klistremerker og lyder. Gjenopprettingen fortsetter hvis du lukker meldingen. Sammendraget kommer i meldingen (14 minutter på det meste) og i kanalen for [RaidProtect-loggene](./moderation.mdx#logs), med detaljer om hva som er gjort: roller og kanaler som er opprettet på nytt, satt tilbake eller slettet, rekkefølge gjenopprettet …

- «**Avbryt gjenopprettingen**» stopper den. Det som allerede er gjort, blir stående.
- Bare én gjenoppretting om gangen per server.
- Gjenopprettingene går gjennom en felles kø, der Premium-servere kommer foran.
- Uten Premium kan du gjenopprette hvert tiende minutt. Med [Premium](/no/premium) er det ingen ventetid.

Hvis Discord avslår flere endringer på rad (for eksempel en tillatelse som er tatt fra RaidProtect), stopper gjenopprettingen. Resultatet viser feilene og årsaken til dem: rett opp det som blokkerer, og start forhåndsvisningen på nytt for å finne det som gjenstår.

## 🔐 Hvem kan gjenopprette {#access}

En gjenoppretting oppretter på nytt, endrer eller sletter kanaler og roller. Som standard kan **bare eieren av serveren** starte en.

Eieren kan åpne den for administratorer fra «**Hvem kan gjenopprette**», i `/backup`:

| Valg | Hvem gjenoppretter |
| --- | --- |
| **Bare eieren** | Ingen andre enn eieren. Dette er standardinnstillingen. |
| **Administratorene** | Eieren og alle administratorene på serveren. |

:::warning
En kapret administratorkonto kunne erstattet serveren med en sikkerhetskopi. Åpne gjenopprettingen bare for administratorer du stoler på.
:::

De som kan gjenopprette en sikkerhetskopi, er også de eneste som kan slette den.

## 📜 Historikk over gjenopprettinger {#history}

Knappen «**Historikk**» i `/backup` viser de 10 siste gjenopprettingene på serveren, fra den nyeste til den eldste: sikkerhetskopien og modusen som ble brukt, antall endringer som er gjort og antall feil, personen som startet den og når.

Hver gjenoppretting har en id (for eksempel `r_8KQ2ZD`), som gjentas i begrunnelsen for endringene i Discords revisjonslogg.

[Serverloggene](./logs.md) noterer hver sikkerhetskopi som opprettes eller slettes. Gjenopprettingene havner i kanalen for [RaidProtect-loggene](./moderation.mdx#logs).
