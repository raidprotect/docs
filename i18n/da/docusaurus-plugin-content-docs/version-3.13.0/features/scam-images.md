---
title: Svindelbilleder
description: "ScamLens, RaidProtects værn mod svindel, opdager og sletter automatisk svindelbilleder på din Discord-server. Aktiv som standard, uden indstilling."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect beskytter automatisk din server mod **svindelbilleder** (kryptosvindel, falske giveaways, falske kasinotilbud). Denne beskyttelse hedder **ScamLens**: den analyserer de billeder, der bliver sendt, sletter dem, der er kendt svindel, og sanktionerer kontoen bag beskeden (ofte en [hacket konto](/da/learn/token-grabber)).

<AntiScamMockup />

:::tip Ingen indstilling nødvendig
ScamLens er **aktiveret som standard, så snart RaidProtect kommer til din server**. Du er beskyttet med det samme, uden at indstille noget.
:::

## ❓ Hvordan virker det? {#working}

ScamLens sammenligner hvert billede, der bliver sendt, med kendt svindel, også billeder, der er føjet til en besked ved at redigere den: de analyseres som billederne i en ny besked. Beskedernes tekst bruges ikke til at genkende svindel. Den bruges kun til at finde kopier af en redigeret svindelbesked: den samme tekst, sendt af den samme forfatter i andre kanaler, slettes sammen med den.

Afhængigt af det match, der findes:

- **Sikkert match:** beskeden **slettes** med det samme, og afsenderen **sanktioneres**. Sanktionsloggen angiver den berørte kanal.
- **Usikkert match:** beskeden slettes **for en sikkerheds skyld**, uden sanktion. Beskeder, der slettes på denne måde fra samme medlem, udgør en **hændelse**, som beskrives i én moderationslog: den sendes et minut efter den første besked, medmindre medlemmet er blevet sanktioneret i mellemtiden, og udvides derefter ved hver ny besked (berørte kanaler, billeder skjult som spoiler). Knapperne »**Sanktionér**« og »**Ignorér**« lader dit team afgøre det, med tilladelsen `Sæt medlemmer på timeout`. Hvis ScamLens bekræfter svindlen inden for 15 minutter efter den sidste besked, anvendes sanktionen af sig selv og noteres i loggen.
- **Svindel bekræftet senere:** RaidProtect sletter beskeden, men sanktionerer ikke af sig selv. Et kort i dine moderationslogs viser den planlagte sanktion med knapperne »**Sanktionér**« og »**Ignorér**«. Tilladelsen `Sæt medlemmer på timeout` kræves for at afgøre det. Efter 24 timer fra afsendelsen sendes der intet kort.

Sanktionens årsag er »Svindel (kryptobilleder) opdaget«. På en [Premium](/da/premium)-server får det sanktionerede medlem også en privat besked.

ScamLens tager sig kun af **billeder**. De andre typer spam håndteres af [Anti-spam](./anti-spam.mdx) og [HoneyPot](./honeypot.md).

## 🔧 Indstil ScamLens {#config}

ScamLens indstilles i modulet **Automod** under fanen »**Beskyttelse**« på skærmen »**Billedfilter**«.

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ved siden af »**Automod**«.
4. Klik på »**Indstil**« ved siden af »**Billeder**«.

<Settings start="imageFilter" />

### Aktivér eller deaktivér ScamLens {#toggle}

På skærmen »**Billedfilter**« klikker du på »**Deaktivér**« (eller »**Aktivér**«) øverst til højre. Hver ændring bliver noteret i dine logs.

### Vælg sanktionen og dens varighed {#sanction}

I menuen »**Anvendt sanktion**« vælger du:
- »**Standard**«: sanktionen fra din [HoneyPot](./honeypot.md#sanction), hvis den er aktiv, ellers en timeout.
- eller en bestemt sanktion: Bandlysning, Softban, Jail, Udsmidning, Mute, Timeout eller Advarsel.

I menuen »**Sanktionens varighed**« vælger du 5 minutter, 1 time, 1 dag eller »**Tilpasset værdi**« (for eksempel `30m`, `2h`, `7d`). Valget »**Standard**« følger din HoneyPots varighed, hvis den er aktiv, ellers **1 dag**. En varighed, der vælges her, er specifik for ScamLens og uafhængig af Anti-spam og HoneyPot. Den gælder også for sanktioner, der kommer senere.

:::info
- En **Jail** eller **Mute** uden indstillet rolle bliver til en **Timeout**.
- Den offentlige besked, der annoncerer sanktionen, følger indstillingen »**Offentlig sanktionsbesked**« i [Anti-spam](./anti-spam.mdx#public-message), som kan deaktiveres med Premium.
:::

## 🗂️ Billedkatalog <span className="badge-premium">Premium</span> {#catalog}

Ud over det globale katalog »Crypto Scam«, som vi selv styrer, og som anvendes på alle servere, kan [Premium](/da/premium)-servere blokere **deres egne billeder**, uanset indhold: skærmbilleder af falsk Nitro, visuelle elementer fra en svindel, der er rettet mod dit fællesskab, billeder, der er forbudt på din server…

**Grænser:** 2 lister pr. server, 10 billeder pr. upload.

### Opret en liste {#lists}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ved siden af »**Automod**«.
4. Klik på »**Indstil**« ved siden af »**Billeder**«.
5. Under »**Billedkatalog**« klikker du på »**Opret en liste**« og giver den et navn.
6. Vælg listens »**Kontrolkanal**«.
7. Klik på »**Tilføj billeder**«, og send op til 10 billeder. Resultatet angiver de tilføjede billeder, de tilknyttede varianter, de dubletter, der er ignoreret, og de billeder, der er afvist.

Billederne på en liste slettes, så snart de dukker op igen på din server, og deres afsender får den sanktion, du har valgt ovenfor, eller listens egen, hvis du har givet den en (se nedenfor). Sanktionens årsag nævner listen (»Billede fra listen ›_navn_‹«). Uden sanktion noteres sletningen i dine modereringslogs med kanalen og listen.

### Sanktion for en liste {#list-sanction}

Hver liste har sin egen skærm. Klik på »**Indstil**« ved siden af listen, og vælg derefter »**Denne listes sanktion**« og om nødvendigt dens varighed. »**Som filteret**« (standard) beholder sanktionen fra billedfilteret.

### Slet en liste {#delete-list}

På listens skærm sletter »**Slet listen**« den efter bekræftelse: dens referencebilleder opdages ikke længere, og dens egen sanktion forsvinder. De sanktioner, der allerede er givet, består. Det er endeligt. En liste, der er oprettet med Premium, kan slettes, også når abonnementet er slut.

### Kontrolkanal {#review}

Når et billede ligner et billede fra din liste uden et sikkert match, melder vi det i listens **kontrolkanal** (»Kontrol nødvendig: listen …«) med to knapper:
- »**Bekræft, det er forbudt**«: billedet kommer med i kataloget, beskeden slettes, og afsenderen sanktioneres.
- »**Afvis, det er harmløst**«: dette billede udløser ikke længere en kontrol.

Det kræver tilladelsen `Administrer server` at afgøre sagen. Uden kontrolkanal forbliver usikre match stille.

## 📊 Gennemsigtighed {#reports}

Hver svindel, som ScamLens blokerer:

- vises i serverens [Gennemsigtighed-opsummeringer](./transparency.md#recaps) (»X svindelforsøg blokeret af ScamLens«).
- tælles med i tælleren for markerede konti i [HoneyPot](./honeypot.md).
- styrker beskyttelsen af **alle servere**, der bruger RaidProtect.

### Vores månedlige rapporter {#recaps}

Hver måned udgiver vi **[Trusselsvejret](/blog/tags/threats)**, en offentlig status over ScamLens' aktivitet. Tallene er samlet siden [lanceringen den 14. februar 2026](/blog/scamlens-early-activation) på tværs af alle servere, der er beskyttet af RaidProtect:

| Rapport | Slettede svindelbilleder | Identificerede hackede konti |
|---|---|---|
| [Status efter 1 måned](/blog/scamlens-1-month-recap) *(marts 2026)* | 260.000 | 15.000 |
| [April 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Maj 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Ofte stillede spørgsmål {#faq}

### Skal jeg indstille ScamLens?

Nej. ScamLens er aktiveret som standard, så snart RaidProtect kommer til din server. Du er beskyttet med det samme, uden at indstille noget.

### Blokerer ScamLens andet end billeder?

Nej, ScamLens tager sig kun af billeder. Som standard blokerer den kendte svindelbilleder. Premium-servere kan også tilføje deres egne billeder takket være billedkataloget. De andre typer spam håndteres af [Anti-spam](./anti-spam.mdx) og [HoneyPot](./honeypot.md).

### Hvilken sanktion gives for et svindelbillede?

Som standard giver ScamLens sanktionen og varigheden fra din [HoneyPot](./honeypot.md#sanction) eller en Timeout på en dag, hvis HoneyPot ikke er aktiveret. Du kan vælge en anden sanktion og en anden varighed i /settings, fanen Beskyttelse, modulet Automod, skærmen Billedfilter.

### Hvordan deaktiverer jeg ScamLens?

I /settings, fanen Beskyttelse, klikker du på »Indstil« ved siden af Automod og derefter ved siden af Billeder og bruger kontakten øverst til højre på skærmen Billedfilter.
