---
title: Svindelbilder
description: "ScamLens, RaidProtects svindelbeskyttelse, oppdager og sletter svindelbilder på Discord-serveren din automatisk. Aktiv som standard, uten oppsett."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect beskytter serveren din automatisk mot **svindelbilder** (kryptosvindel, falske giveaways, falske kasinotilbud). Beskyttelsen heter **ScamLens**: den analyserer bildene som postes, sletter de som er kjente svindelforsøk og sanksjonerer kontoen bak meldingen (ofte en [kapra konto](/no/learn/token-grabber)).

<AntiScamMockup />

:::tip Ingen oppsett nødvendig
ScamLens er **slått på som standard så snart RaidProtect kommer til serveren din**. Du er beskyttet med en gang, uten å stille inn noe.
:::

## ❓ Hvordan fungerer det? {#working}

ScamLens sammenligner hvert bilde som postes med kjente svindelforsøk, også bilder som legges til en melding ved at den redigeres: de analyseres på samme måte som bildene i en ny melding. Teksten i meldingene brukes ikke til å kjenne igjen en svindel. Den brukes bare til å finne kopier av en redigert svindelmelding: den samme teksten postet av den samme avsenderen i andre kanaler slettes sammen med den.

Avhengig av treffet som finnes:

- **Sikkert treff**: meldingen **slettes** umiddelbart og avsenderen **sanksjoneres**. Sanksjonsloggen oppgir kanalen det gjaldt.
- **Usikkert treff**: meldingen slettes **for sikkerhets skyld**, uten sanksjon. Meldingene som slettes på denne måten fra det samme medlemmet, danner en **hendelse**, beskrevet i én moderasjonslogg: den sendes ett minutt etter den første meldingen, med mindre medlemmet er sanksjonert i mellomtiden, og utfylles for hver nye melding (berørte kanaler, bilder skjult som spoiler). Knappene «**Sanksjoner**» og «**Ignorer**» lar teamet ditt avgjøre, med tillatelsen `Gi medlemmer timeout`. Hvis ScamLens bekrefter svindelen innen 15 minutter etter den siste meldingen, brukes sanksjonen av seg selv og noteres i loggen.
- **Svindel bekreftet senere**: RaidProtect sletter meldingen, men sanksjonerer ikke av seg selv. Et kort i moderasjonsloggene dine viser den planlagte sanksjonen, med knappene «**Sanksjoner**» og «**Ignorer**». Du trenger tillatelsen `Gi medlemmer timeout` for å avgjøre. Etter 24 timer fra sendingen sendes ikke noe kort.

Årsaken til sanksjonen er «Svindel (krypto-bilder) oppdaget». På en [Premium](/no/premium)-server får det sanksjonerte medlemmet også en direktemelding.

ScamLens tar seg bare av **bilder**. Andre typer spam håndteres av [Anti-spam](./anti-spam.mdx) og [HoneyPot](./honeypot.md).

## 🔧 Sette opp ScamLens {#config}

ScamLens stilles inn i modulen **Automod** under fanen «**Beskyttelse**», på skjermen «**Bildefilter**».

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**Automod**».
4. Klikk på «**Konfigurer**» ved siden av «**Bilder**».

<Settings start="imageFilter" />

### Slå ScamLens på eller av {#toggle}

På skjermen «**Bildefilter**» klikker du på «**Deaktiver**» (eller «**Aktiver**») øverst til høyre. Hver endring føres inn i loggene dine.

### Velge sanksjon og varighet {#sanction}

I menyen «**Brukt sanksjon**» velger du:
- «**Standard**»: sanksjonen fra [HoneyPot](./honeypot.md#sanction) hvis den er aktiv, ellers en timeout;
- eller en bestemt sanksjon: utestengelse, softban, jail, utkastelse, mute, timeout eller advarsel.

I menyen «**Sanksjonens varighet**» velger du 5 minutter, 1 time, 1 dag eller «**Egendefinert verdi**» (for eksempel `30m`, `2h`, `7d`). Valget «**Standard**» følger varigheten til HoneyPot hvis den er aktiv, ellers **1 dag**. En varighet som velges her, gjelder bare for ScamLens og er uavhengig av Anti-spam og HoneyPot. Den gjelder også for sanksjoner som kommer senere.

:::info
- En **jail** eller **mute** uten oppsatt rolle blir en **timeout**.
- Den offentlige meldingen som kunngjør sanksjonen, følger innstillingen «**Offentlig sanksjonsmelding**» i [Anti-spam](./anti-spam.mdx#public-message), som kan slås av med Premium.
:::

## 🗂️ Bildekatalog <span className="badge-premium">Premium</span> {#catalog}

I tillegg til den globale katalogen «Crypto Scam», som vi forvalter selv og som gjelder på alle servere, kan [Premium](/no/premium)-servere blokkere **sine egne bilder**, uansett innhold: skjermbilder av falsk Nitro, visuelt materiale fra en svindel som er rettet mot fellesskapet ditt, bilder som er forbudt på serveren din …

**Grenser:** 2 lister per server, 10 bilder per opplasting.

### Opprette en liste {#lists}

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**Automod**».
4. Klikk på «**Konfigurer**» ved siden av «**Bilder**».
5. Under «**Bildekatalog**» klikker du på «**Opprett en liste**» og gir den et navn.
6. Velg «**Kontrollkanal**» for listen.
7. Klikk på «**Legg til bilder**» og send opptil 10 bilder. Resultatet viser bildene som er lagt til, variantene som er knyttet til, duplikatene som er hoppet over og bildene som er avvist.

Bildene i en liste slettes så snart de dukker opp igjen på serveren din, og avsenderen får sanksjonen som er valgt ovenfor, eller listens egen sanksjon hvis du har gitt den en (se nedenfor). Årsaken til sanksjonen nevner listen («Bilde fra listen «_navn_»»). Uten sanksjon noteres slettingen i modereringsloggene dine, med kanalen og listen.

### Sanksjon for en liste {#list-sanction}

Hver liste har sin egen skjerm. Klikk på «**Juster**» ved siden av listen, og velg deretter «**Sanksjon for denne listen**» og om nødvendig varigheten. «**Som filteret**» (standard) beholder sanksjonen fra Bilder-filteret.

### Slette en liste {#delete-list}

På listens skjerm sletter «**Slett listen**» den etter bekreftelse: referansebildene oppdages ikke lenger, og listens egen sanksjon forsvinner. Sanksjoner som allerede er gitt, blir stående. Det kan ikke angres. En liste som er opprettet med Premium, kan slettes selv etter at abonnementet er over.

### Kontrollkanal {#review}

Når et bilde ligner på et bilde i listen din uten at treffet er sikkert, varsler vi i listens **kontrollkanal** («Kontroll kreves: listen …»), med to knapper:
- «**Bekreft, det er forbudt**»: bildet kommer inn i katalogen, meldingen slettes og avsenderen sanksjoneres;
- «**Avvis, det er trygt**»: dette bildet utløser ikke lenger noen kontroll.

Du trenger tillatelsen `Administrer server` for å avgjøre saken. Uten kontrollkanal forblir usikre treff stille.

## 📊 Åpenhet {#reports}

Hver svindel som blokkeres av ScamLens:

- vises i [oppsummeringene fra Åpenhet](./transparency.md#recaps) for serveren din («X svindelforsøk blokkert av ScamLens»);
- telles i telleren for merkede kontoer i [HoneyPot](./honeypot.md);
- styrker beskyttelsen på **alle servere** som bruker RaidProtect.

### Våre månedlige rapporter {#recaps}

Hver måned publiserer vi **[Trusselværet](/blog/tags/threats)**, en offentlig oppsummering av aktiviteten til ScamLens. Tallene er samlet siden [lanseringen 14. februar 2026](/blog/scamlens-early-activation), på tvers av alle serverne som er beskyttet av RaidProtect:

| Rapport | Slettede svindelbilder | Identifiserte kapra kontoer |
|---|---|---|
| [Oppsummering etter 1 måned](/blog/scamlens-1-month-recap) *(mars 2026)* | 260 000 | 15 000 |
| [April 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Mai 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Ofte stilte spørsmål {#faq}

### Må jeg sette opp ScamLens?

Nei. ScamLens er slått på som standard så snart RaidProtect kommer til serveren din. Du er beskyttet med en gang, uten å stille inn noe.

### Blokkerer ScamLens noe annet enn bilder?

Nei, ScamLens tar seg bare av bilder. Som standard blokkerer den kjente svindelbilder. Premium-servere kan også legge til sine egne bilder med bildekatalogen. Andre typer spam håndteres av [Anti-spam](./anti-spam.mdx) og [HoneyPot](./honeypot.md).

### Hvilken sanksjon brukes på et svindelbilde?

Som standard bruker ScamLens sanksjonen og varigheten fra [HoneyPot](./honeypot.md#sanction), eller en timeout på én dag hvis HoneyPot ikke er slått på. Du kan velge en annen sanksjon og varighet i /settings, fanen Beskyttelse, modulen Automod, skjermen Bildefilter.

### Hvordan slår jeg av ScamLens?

I /settings, fanen Beskyttelse, klikker du på «Konfigurer» ved siden av Automod, deretter ved siden av Bilder, og bruker bryteren øverst til høyre på skjermen Bildefilter.
