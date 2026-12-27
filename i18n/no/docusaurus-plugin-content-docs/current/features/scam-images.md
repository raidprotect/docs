---
title: "Anti-scam for Discord: blokker svindelbilder"
heading: "Blokker svindelbilder med ScamLens"
sidebar_label: Svindelbilder
description: "ScamLens, anti-scam i RaidProtect, fjerner svindelbilder fra Discord-serveren din og sanksjonerer kapra kontoer. Slått på som standard."
keywords: ["svindel", "scam", "falskt bilde", "falsk giveaway", "MrBeast", "krypto", "casino", "phishing", "skjermbilde"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Plutselig legger et medlem på Discord-serveren din ut en falsk giveaway eller en kasinokampanje: ofte er det en [kapret konto](/learn/token-grabber) som sprer en svindel. **ScamLens**, anti-scam i RaidProtect, analyserer bildene som legges ut, fjerner kjente **svindelbilder** og sanksjonerer kontoen som sendte dem.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Hva det brukes til:** fjerne [svindelbilder](/learn/discord-scams) (krypto, falske giveaways, falske kasinokampanjer) før et medlem går i fella.
- <BotIcon name="Time" />**Som standard:** slått på så snart RaidProtect kommer til serveren din, uten at du stiller inn noe.
- <BotIcon name="Settings" />**Hvor du stiller det inn:** <SettingsPath to={['Beskyttelse', 'Automod', 'Bilder']} />

</InBrief>

## <BotIcon name="ScamLens" />Hvordan fungerer det? {#working}

ScamLens sammenligner hvert bilde som legges ut med kjente svindler. Bilder som legges til i en melding ved å redigere den, analyseres som bildene i en ny melding.

Det videre forløpet avhenger av resultatet:

| Resultat | Melding | Avsender |
|---|---|---|
| **Sikkert treff** | Slettet umiddelbart | Sanksjonert. Sanksjonsloggen angir kanalen det gjelder. |
| **Usikkert treff** | Slettet for sikkerhets skyld | Ingen umiddelbar sanksjon: [teamet ditt avgjør](#incident). |
| **Svindel bekreftet senere** | Slettet da | Ingen automatisk sanksjon: [teamet ditt avgjør](#confirmed-later). |

Årsaken til sanksjonen er «Svindel (kryptobilder) oppdaget». På en <PremiumTag />-server får det sanksjonerte medlemmet også en privatmelding.

Teksten i meldingene brukes ikke til å kjenne igjen en svindel. Den brukes bare til å finne kopier av en endret svindelmelding: den samme teksten fra samme avsender i andre kanaler slettes sammen med den.

ScamLens tar seg bare av **bilder**. Andre typer spam håndteres av [Anti-spam](./anti-spam.mdx) og [HoneyPot](./honeypot.md).

### Usikkert treff {#incident}

Meldinger fra samme medlem som er slettet for sikkerhets skyld, utgjør en **hendelse**, beskrevet i én enkelt modereringslogg. Den sendes ett minutt etter den første meldingen, med mindre medlemmet er sanksjonert i mellomtiden. Den oppdateres deretter ved hver ny melding: berørte kanaler, bilder skjult som spoiler.

Knappene «**Sanksjoner**» og «**Ignorer**» i loggen lar teamet ditt avgjøre, med tillatelsen `Gi medlemmer timeout`. Hvis ScamLens bekrefter svindelen innen 15 minutter etter den siste meldingen, brukes sanksjonen av seg selv og noteres i loggen.

### Svindel bekreftet senere {#confirmed-later}

RaidProtect sletter meldingen, men sanksjonerer ikke av seg selv. Et kort i modereringsloggene dine viser den planlagte sanksjonen, med knappene «**Sanksjoner**» og «**Ignorer**». Du trenger tillatelsen `Gi medlemmer timeout` for å avgjøre. Mer enn 24 timer etter sending sendes det ikke noe kort.

## <BotIcon name="Settings" />Sette opp ScamLens {#config}

ScamLens er et av filtrene i [Automod](./automod.md). Det stilles inn på skjermen «**Bildefilter**».

1. Bruk [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**Automod**».
4. Klikk på «**Konfigurer**» ved siden av «**Bilder**».

<Settings start="imageFilter" />

### Slå ScamLens på eller av {#toggle}

På skjermen «**Bildefilter**» klikker du på «**Deaktiver**» (eller «**Aktiver**») øverst til høyre. Hver endring føres inn i loggene dine.

### Velge sanksjon og varighet {#sanction}

| Valg | Mulige verdier | «**Standard**» |
|---|---|---|
| «**Brukt sanksjon**» | Utestengelse, Softban, Jail, Utkastelse, Timeout eller Advarsel | Sanksjonen til [HoneyPot](./honeypot.md#sanction) hvis det er slått på, ellers en timeout |
| «**Sanksjonens varighet**» | 5 minutter, 1 time, 1 dag eller «**Egendefinert verdi**» (for eksempel `30m`, `2h`, `7d`) | Varigheten til HoneyPot hvis det er slått på, ellers **1 dag** |

En varighet som er valgt her, gjelder bare ScamLens og er uavhengig av Anti-spam og HoneyPot. Den gjelder også sanksjoner som kommer senere.

- En **jail** uten oppsatt rolle blir en **timeout**.
- Hvis serveren din har en [Mute-rolle](./sanctions.mdx#mute), går en timeout som er lengre enn din [Mute-terskel](./sanctions.mdx#mute-threshold), via denne rollen.
- Den offentlige meldingen som kunngjør sanksjonen, følger innstillingen «**Offentlig sanksjonsmelding**» i [Anti-spam](./anti-spam.mdx#public-message), og kan slås av med <PremiumTag />.

## <BotIcon name="Custom" />Bildekatalog <span className="badge-premium">Premium</span> {#catalog}

Den globale katalogen «Crypto Scam», som vi administrerer, brukes på alle servere.

<PremiumCard only compact>

I tillegg til denne katalogen kan du blokkere **dine egne bilder**, uansett innhold: skjermbilder av falsk Nitro, bilder fra en svindel som retter seg mot fellesskapet ditt, bilder som er forbudt på serveren din …

**Grenser:** 2 lister per server, 10 bilder per opplasting.

</PremiumCard>

### Opprette en liste {#lists}

<SettingsPath to={['Beskyttelse', 'Automod', 'Bilder', 'Bildekatalog']} />

1. Klikk på «**Opprett en liste**» og gi den et navn.
2. Velg «**Kontrollkanal**» for listen.
3. Klikk på «**Legg til bilder**» og send opptil 10 bilder. Resultatet viser bildene som er lagt til, variantene som er knyttet til, duplikatene som er ignorert og bildene som er avvist.

Bildene i en liste slettes så snart de dukker opp igjen på serveren din, og avsenderen får [filterets sanksjon](#sanction), eller [listens egen](#list-sanction) hvis du har gitt den en. Årsaken til sanksjonen nevner listen («Bilde fra listen «_navn_»»). Uten sanksjon noteres slettingen i modereringsloggene dine, med kanalen og listen.

### Sanksjon for en liste {#list-sanction}

Hver liste har sin egen skjerm. Klikk på «**Juster**» ved siden av listen, og velg deretter «**Sanksjon for denne listen**» og om nødvendig varigheten. «**Som filteret**» (standard) beholder sanksjonen fra Bilder-filteret.

### Slette en liste {#delete-list}

På skjermen til listen sletter «**Slett listen**» den etter bekreftelse. Det er endelig: referansebildene oppdages ikke lenger, og den egne sanksjonen forsvinner. Sanksjoner som allerede er gitt, blir stående. En liste som er opprettet med Premium, kan slettes selv etter at abonnementet er utløpt.

### Kontrollkanal {#review}

Når et bilde ligner på et bilde i listen din uten at treffet er sikkert, varsler vi i listens **kontrollkanal** («Kontroll kreves: listen …»), med to knapper:

- «**Bekreft, det er forbudt**»: bildet legges til i katalogen, meldingen slettes og avsenderen sanksjoneres.
- «**Avvis, det er trygt**»: dette bildet utløser ikke lenger noen kontroll.

Du trenger tillatelsen `Administrer server` for å avgjøre. Uten kontrollkanal får du ikke beskjed om usikre treff.

## <BotIcon name="Activity" />Åpenhet {#reports}

Hver svindel som blokkeres av ScamLens:

- vises i [oppsummeringene fra Åpenhet](./transparency.md#recaps) for serveren din («X svindler blokkert av ScamLens»);
- telles i telleren for rapporterte kontoer i [HoneyPot](./honeypot.md);
- styrker beskyttelsen for **alle servere** som bruker RaidProtect.

### Våre månedlige rapporter {#recaps}

Hver måned publiserer vi **[Trusselværet](/blog/tags/threats)**, en offentlig oppsummering av aktiviteten til ScamLens. Tall akkumulert siden [lanseringen 14. februar 2026](/blog/scamlens-early-activation), på alle serverne som er beskyttet av RaidProtect:

| Rapport | Slettede svindelbilder | Identifiserte kapra kontoer |
|---|---|---|
| [Oppsummering etter 1 måned](/blog/scamlens-1-month-recap) *(mars 2026)* | 260 000 | 15 000 |
| [April 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Mai 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Ofte stilte spørsmål {#faq}

### Hvordan blokkerer jeg svindelbilder på Discord?

Legg RaidProtect til på serveren din: ScamLens er slått på så snart boten kommer. Den fjerner kjente svindelbilder og sanksjonerer kontoen som legger dem ut, uten at du stiller inn noe.

### Hvorfor legger et medlem på serveren min ut kasino- eller kryptobilder?

Kontoen er ofte [kapret](/learn/token-grabber): noen andre bruker den til å spre svindelen. ScamLens fjerner disse bildene og [sanksjonerer kontoen](#sanction).

### Er ScamLens gratis?

Ja. Oppdagelse av kjente svindelbilder, sletting og sanksjon er gratis og slått på som standard. Bare [bildekatalogen](#catalog), for å blokkere dine egne bilder, er forbeholdt [Premium](/premium)-servere.

### Hvordan blokkerer jeg et bestemt bilde på Discord-serveren min?

Med [Premium](/premium) oppretter du en [bildeliste](#lists) og legger bildet til der. Det slettes så snart det dukker opp igjen på serveren din, og avsenderen får sanksjonen du velger.

### Må jeg sette opp ScamLens?

Nei. ScamLens er slått på som standard så snart RaidProtect kommer til serveren din. Du er beskyttet med en gang, uten å stille inn noe.

### Blokkerer ScamLens noe annet enn bilder?

Nei, ScamLens tar seg bare av bilder. Som standard blokkerer den kjente svindelbilder. Premium-servere kan også legge til sine egne bilder med bildekatalogen. Andre typer spam håndteres av [Anti-spam](./anti-spam.mdx) og [HoneyPot](./honeypot.md).

### Hvilken sanksjon brukes på et svindelbilde?

Som standard bruker ScamLens sanksjonen og varigheten til [HoneyPot](./honeypot.md#sanction), eller en timeout på én dag hvis HoneyPot ikke er slått på. Du kan velge en annen sanksjon og en annen varighet i `/settings`, fanen Beskyttelse, modulen Automod, skjermen Bildefilter.

### Hvordan slår jeg av ScamLens?

I `/settings`, fanen Beskyttelse, klikker du på «**Konfigurer**» ved siden av Automod, deretter ved siden av Bilder, og bruker bryteren øverst til høyre på skjermen Bildefilter.
