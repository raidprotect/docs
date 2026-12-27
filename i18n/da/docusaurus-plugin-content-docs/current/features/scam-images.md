---
title: "Anti-scam til Discord: bloker svindelbilleder"
heading: "Bloker svindelbilleder med ScamLens"
sidebar_label: Svindelbilleder
description: "ScamLens, RaidProtects anti-scam, sletter svindelbilleder på din Discord-server og sanktionerer hackede konti. Aktivt som standard."
keywords: ["svindel", "scam", "falsk billede", "falsk giveaway", "MrBeast", "krypto", "casino", "phishing", "skærmbillede"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Et medlem af din Discord-server poster pludselig en falsk giveaway eller en casinoreklame: det er ofte en [hacket konto](/learn/token-grabber), der spreder en svindel. **ScamLens**, RaidProtects anti-scam, analyserer de postede billeder, sletter kendte **svindelbilleder** og sanktionerer den konto, der sendte dem.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Hvad det bruges til:** at fjerne [svindelbilleder](/learn/discord-scams) (krypto, falske giveaways, falske casinoreklamer), før et medlem går i fælden.
- <BotIcon name="Time" />**Som standard:** aktivt, så snart RaidProtect kommer til din server, uden at du indstiller noget.
- <BotIcon name="Settings" />**Hvor du indstiller det:** <SettingsPath to={['Beskyttelse', 'Automod', 'Billeder']} />

</InBrief>

## <BotIcon name="ScamLens" />Hvordan fungerer det? {#working}

ScamLens sammenligner hvert postet billede med kendte svindelnumre. Billeder, der tilføjes en besked ved redigering, analyseres som billederne i en ny besked.

Det videre forløb afhænger af resultatet:

| Resultat | Besked | Afsender |
|---|---|---|
| **Sikkert match** | Slettes med det samme | Sanktioneres. Sanktionsloggen angiver den berørte kanal. |
| **Usikkert match** | Slettes for en sikkerheds skyld | Ingen øjeblikkelig sanktion: [dit team afgør det](#incident). |
| **Svindel bekræftet senere** | Slettes på det tidspunkt | Ingen automatisk sanktion: [dit team afgør det](#confirmed-later). |

Sanktionens begrundelse er »Svindel (kryptobilleder) opdaget«. På en <PremiumTag />-server får det sanktionerede medlem også en privat besked.

Beskedens tekst bruges ikke til at genkende en svindel. Den bruges kun til at finde kopier af en redigeret svindelbesked: den samme tekst postet af den samme afsender i andre kanaler slettes sammen med den.

ScamLens tager sig kun af **billeder**. De andre typer spam håndteres af [Anti-spam](./anti-spam.mdx) og [HoneyPot](./honeypot.md).

### Usikkert match {#incident}

Beskeder, der slettes for en sikkerheds skyld fra det samme medlem, udgør en **hændelse**, som beskrives i én moderationslog. Den sendes et minut efter den første besked, medmindre medlemmet er blevet sanktioneret i mellemtiden. Den udfyldes derefter ved hver ny besked: berørte kanaler, billeder skjult som spoiler.

Knapperne »**Sanktionér**« og »**Ignorér**« i loggen lader dit team afgøre sagen med tilladelsen `Timeout medlemmer`. Hvis ScamLens bekræfter svindelen inden for 15 minutter efter den sidste besked, anvendes sanktionen af sig selv og noteres i loggen.

### Svindel bekræftet senere {#confirmed-later}

RaidProtect sletter beskeden, men sanktionerer ikke af sig selv. Et kort i dine moderationslogs angiver den planlagte sanktion med knapperne »**Sanktionér**« og »**Ignorér**«. Du skal have tilladelsen `Timeout medlemmer` for at afgøre sagen. Efter 24 timer fra afsendelsen sendes intet kort.

## <BotIcon name="Settings" />Indstil ScamLens {#config}

ScamLens er et af filtrene i [Automod](./automod.md). Det indstilles på skærmen »**Billedfilter**«.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ved siden af »**Automod**«.
4. Klik på »**Indstil**« ved siden af »**Billeder**«.

<Settings start="imageFilter" />

### Aktivér eller deaktivér ScamLens {#toggle}

På skærmen »**Billedfilter**« klikker du på »**Deaktivér**« (eller »**Aktivér**«) øverst til højre. Hver ændring bliver noteret i dine logs.

### Vælg sanktionen og dens varighed {#sanction}

| Vælger | Mulige valg | »**Standard**« |
|---|---|---|
| »**Anvendt sanktion**« | Bandlysning, softban, Jail, udsmidning, timeout eller advarsel | Sanktionen fra din [HoneyPot](./honeypot.md#sanction), hvis den er aktiv, ellers en timeout |
| »**Sanktionens varighed**« | 5 minutter, 1 time, 1 dag eller »**Tilpasset værdi**« (for eksempel `30m`, `2h`, `7d`) | Varigheden fra din HoneyPot, hvis den er aktiv, ellers **1 dag** |

En varighed, der vælges her, gælder kun for ScamLens, uafhængigt af Anti-spam og HoneyPot. Den gælder også for sanktioner, der kommer senere.

- En **Jail** uden indstillet rolle bliver til en **Timeout**.
- Hvis din server har en [Mute-rolle](./sanctions.mdx#mute), går en timeout, der er længere end din [mute-grænse](./sanctions.mdx#mute-threshold), via den rolle.
- Den offentlige besked, der annoncerer sanktionen, følger indstillingen »**Offentlig sanktionsbesked**« fra [Anti-spam](./anti-spam.mdx#public-message) og kan deaktiveres med <PremiumTag />.

## <BotIcon name="Custom" />Billedkatalog <span className="badge-premium">Premium</span> {#catalog}

Det globale katalog »Crypto Scam«, som vi selv administrerer, anvendes på alle servere.

<PremiumCard only compact>

Ud over dette katalog kan du blokere **dine egne billeder**, uanset indhold: skærmbilleder af falsk Nitro, billeder fra en svindel, der er rettet mod dit fællesskab, billeder, der er forbudt på din server…

**Grænser:** 2 lister pr. server, 10 billeder pr. upload.

</PremiumCard>

### Opret en liste {#lists}

<SettingsPath to={['Beskyttelse', 'Automod', 'Billeder', 'Billedkatalog']} />

1. Klik på »**Opret en liste**«, og giv den et navn.
2. Vælg listens »**Kontrolkanal**«.
3. Klik på »**Tilføj billeder**«, og send op til 10 billeder. Resultatet angiver de tilføjede billeder, de tilknyttede varianter, de ignorerede dubletter og de afviste billeder.

Billederne på en liste slettes, så snart de dukker op igen på din server, og afsenderen får [filterets sanktion](#sanction) eller [listens](#list-sanction), hvis du har givet den en. Sanktionens begrundelse nævner listen (»Billede fra listen «_navn_««). Uden sanktion noteres sletningen i dine moderationslogs med kanalen og listen.

### Sanktion for en liste {#list-sanction}

Hver liste har sin egen skærm. Klik på »**Indstil**« ved siden af listen, og vælg derefter »**Denne listes sanktion**« og om nødvendigt dens varighed. »**Som filteret**« (standard) beholder sanktionen fra billedfilteret.

### Slet en liste {#delete-list}

På listens skærm sletter »**Slet listen**« den efter bekræftelse. Det er endeligt: dens referencebilleder opdages ikke længere, og dens egen sanktion forsvinder. De sanktioner, der allerede er givet, består. En liste, der er oprettet med Premium, kan slettes, selv når abonnementet er slut.

### Kontrolkanal {#review}

Når et billede ligner et billede fra din liste uden et sikkert match, melder vi det i listens **kontrolkanal** (»Kontrol nødvendig: listen …«) med to knapper:

- »**Bekræft, det er forbudt**«: billedet kommer med i kataloget, beskeden slettes, og afsenderen sanktioneres.
- »**Afvis, det er harmløst**«: dette billede udløser ikke længere en kontrol.

Du skal have tilladelsen `Administrer server` for at afgøre sagen. Uden kontrolkanal får du ikke besked om usikre match.

## <BotIcon name="Activity" />Gennemsigtighed {#reports}

Hver svindel, som ScamLens blokerer:

- vises i [Gennemsigtighedens oversigter](./transparency.md#recaps) for din server (»X svindelnumre blokeret af ScamLens«)
- indgår i tælleren for anmeldte konti i [HoneyPot](./honeypot.md)
- styrker beskyttelsen af **alle servere**, der bruger RaidProtect.

### Vores månedlige rapporter {#recaps}

Hver måned udgiver vi **[Trusselsvejret](/blog/tags/threats)**, en offentlig status over ScamLens' aktivitet. Tal opgjort siden [lanceringen den 14. februar 2026](/blog/scamlens-early-activation) på alle servere, der beskyttes af RaidProtect:

| Rapport | Slettede svindelbilleder | Identificerede hackede konti |
|---|---|---|
| [Rapport efter 1 måned](/blog/scamlens-1-month-recap) *(marts 2026)* | 260.000 | 15.000 |
| [April 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Maj 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Ofte stillede spørgsmål {#faq}

### Hvordan blokerer jeg svindelbilleder på Discord?

Føj RaidProtect til din server: ScamLens er aktiveret, så snart det kommer. Det sletter kendte svindelbilleder og sanktionerer den konto, der poster dem, uden at du indstiller noget.

### Hvorfor poster et medlem af min server casino- eller kryptobilleder?

Kontoen er ofte [hacket](/learn/token-grabber): en anden bruger den til at sprede svindlen. ScamLens sletter disse billeder og [sanktionerer kontoen](#sanction).

### Er ScamLens gratis?

Ja. Opdagelsen af kendte svindelbilleder, sletningen og sanktionen er gratis og aktive som standard. Kun [billedkataloget](#catalog), hvor du blokerer dine egne billeder, er forbeholdt [Premium](/premium)-servere.

### Hvordan blokerer jeg et bestemt billede på min Discord-server?

Med [Premium](/premium) opretter du en [billedliste](#lists) og tilføjer billedet. Det slettes, så snart det dukker op igen på din server, og afsenderen får den sanktion, du har valgt.

### Skal ScamLens indstilles?

Nej. ScamLens er aktiveret som standard, så snart RaidProtect kommer til din server. Du er beskyttet med det samme, uden at indstille noget.

### Blokerer ScamLens andet end billeder?

Nej, ScamLens tager sig kun af billeder. Som standard blokerer den kendte svindelbilleder. Premium-servere kan også tilføje deres egne billeder takket være billedkataloget. De andre typer spam håndteres af [Anti-spam](./anti-spam.mdx) og [HoneyPot](./honeypot.md).

### Hvilken sanktion gives for et svindelbillede?

Som standard anvender ScamLens sanktionen og varigheden fra din [HoneyPot](./honeypot.md#sanction) eller en timeout på en dag, hvis HoneyPot ikke er aktiveret. Du kan vælge en anden sanktion og en anden varighed i `/settings`, fanen Beskyttelse, modulet Automod, skærmen Billedfilter.

### Hvordan deaktiverer jeg ScamLens?

Klik på »**Indstil**« ud for Automod og derefter ud for Billeder under fanen Beskyttelse i `/settings`, og brug kontakten øverst til højre på skærmen Billedfilter.
