---
title: "AutoMod på Discord: filtrer lenker, ord og bilder"
heading: "AutoMod: filtrer lenker, ord og bilder"
sidebar_label: Automod
description: "Blokker lenker, forbudte ord, invitasjoner og svindelbilder på Discord-serveren din, med AutoMod stilt inn fra RaidProtect."
keywords: ["banneord", "skjellsord", "forbudte ord", "ordfilter", "blokkere et ord", "blokkere lenker", "anti-lenke", "Discord-invitasjoner", "reklame"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

En [svindellenke](/learn/discord-scams), en fornærmelse eller en invitasjon til en annen server kan legges ut når som helst, selv når ingen moderator er til stede. **Automod** i RaidProtect fjerner slikt innhold av seg selv, med egne filtre og filtrene i **Discords AutoMod**, samlet på én skjerm. Hvert filter har sin egen sanksjon for den som skrev meldingen.

<InBrief>

- <BotIcon name="Filter" />**Hva det brukes til:** blokkere lenker, filer, ord, invitasjoner og kallenavn du ikke vil ha.
- <BotIcon name="ScamLens" />**Som standard:** filteret [Bilder](#images) er slått på. Du slår på de andre etter behov.
- <BotIcon name="Settings" />**Hvor du stiller det inn:** <SettingsPath to={['Beskyttelse', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Hvordan fungerer Automod? {#working}

To verktøy har nesten samme navn:

- **Discords AutoMod** er innebygd i Discord. Den blokkerer meldingen **før den sendes**: ingen ser den. RaidProtect oppretter og stiller inn reglene for deg.
- **RaidProtects Automod** er skjermen som samler alle filtrene. For filtrene Discord ikke tilbyr, leser RaidProtect meldingen og sletter den **rett etter sending**.

Her er filtrene, i rekkefølgen skjermen viser dem:

| Filter | Hva det retter seg mot | Hvem bruker det |
| --- | --- | --- |
| [Bilder](#images) | Kjente svindelbilder | RaidProtect |
| [Filer](#files) | Nektede filtyper, som `.exe` | RaidProtect |
| [Lenker](#links) | Alle lenker, eller bare de farlige | Discord for blokkeringen, RaidProtect for analysen |
| [Meldinger](#rules) | Ord, regex og ferdige regler | Discord, og RaidProtect med <PremiumTag /> |
| [Andre servere](#servers) | Invitasjoner, videresendte meldinger og servermerker | RaidProtect, eller Discord hvis alle invitasjoner nektes |
| [Medlemsprofiler](#profile) | Kallenavn som er et problem | Discord, og RaidProtect med <PremiumTag /> |
| [Discords filtre](#discord) | Spam, spam med omtaler og flaggede ord | Discord |

## <BotIcon name="Settings" />Sette opp Automod {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**Automod**».
4. Klikk på «**Sett opp**» ved siden av filteret du vil stille inn.

<Settings start="automod" />

Så lenge et filter er deaktivert, minner bunnen av skjermen om det: «**Filteret er deaktivert**: reglene ovenfor gjelder ikke», med en knapp «**Aktiver**». Hvis du forlater skjermen til et filter du har endret uten å ha slått det på, foreslår RaidProtect å slå det på før du går («**La den være deaktivert**» er forhåndsvalgt).

## <BotIcon name="ScamLens" />Svindelbilder {#images}

Filteret **Bilder** er **slått på som standard**, uten at du stiller inn noe.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens fjerner kjente svindelbilder (kryptosvindel, falske giveaways, falske kasinokampanjer) og sanksjonerer avsenderen. Les om hvordan det fungerer, valg av sanksjon og bildekatalogen.

</FeatureCard>

## <BotIcon name="Rules" />Filtyper {#files}

Filteret **Filtyper** sletter filer med en nektet filtype. Du kan blokkere enkelte filtyper (svarteliste) eller bare tillate enkelte (hviteliste), for hele serveren eller kanal for kanal.

- Teamet ditt (tillatelsene **Administrer server** eller **Administrer meldinger**) blir aldri rammet.
- Filer i en videresendt melding teller også.
- En tråd følger reglene til kanalen sin.

### Konfigurasjon {#files-config}

<SettingsPath to={['Beskyttelse', 'Automod', 'Filer']} />

1. Slå på filteret med bryteren øverst til høyre.
2. Under «**Hele serveren**» velger du en modus: «**Deaktivert**», «**Svarteliste**» eller «**Hviteliste**».
3. Kryss av for **grupper**: Kjørbare filer, Bilder, Videoer, Lyd, Arkiver, Dokumenter.
4. Om nødvendig skriver du inn andre filtyper adskilt med komma, for eksempel `exe, msi`. Punktumet er valgfritt.

En regel godtar høyst 50 frie filtyper, i tillegg til gruppene.

<Settings start="files" />

:::warning
En hviteliste uten filtype godtar ingen filer: alle filer som sendes, slettes.
:::

### Regler per kanal og per kategori {#files-channels}

Velgeren «**Legg til, endre eller fjern en kanal**» brukes til alt:

- **Legge til en regel:** velg «**Legg til en kanal**», og deretter en kanal, en tråd eller en kategori. En kategoriregel gjelder for alle kanalene i den.
- **Endre en regel:** velg en kanal som allerede er stilt inn.
- **Fjerne en regel:** velg modusen «**Slett**».

Reglene legges sammen: en filtype som ingen regel nevner, slipper gjennom alle reglene. Hvis flere regler nevner samme filtype, avgjør **den mest presise**: kanal, deretter kategori, deretter server. For eksempel slipper en `.exe` som er tillatt i en kanal gjennom, til tross for serverens svarteliste.

| | Gratis | <PremiumTag /> |
|---|---|---|
| **Regler per kanal** | 1 (den første kanalen som får en regel) | 20 kanaler eller kategorier |
| **Kategoriregel** | Nei | Ja |

Uten Premium beholdes de overskytende reglene, men de er inaktive.

### Ødelagte filer {#files-disguised}

En fil som er omdøpt for å utgi seg for et bilde eller en video (en `.exe` omdøpt til `.png`) blir gjenkjent: Discord kan ikke lese den som et ekte bilde.

En hviteliste nekter den alltid. Alternativet «**Nekt alltid ødelagte filer**» sletter den også i alle kanaler, selv uten hviteliste.

### Sanksjon {#files-sanction}

Hver nektede fil slettes sammen med meldingen. Under «**Sanksjon for slettede meldinger**» kan du i tillegg velge en sanksjon for den som skrev den, eller «**Bare slett meldingen**». Sanksjonen gis høyst én gang i minuttet per medlem.

Hver slettede melding noteres i [modereringsloggene](./moderation.mdx#logs) dine, med filen, kanalen og filtypen det gjelder. Sanksjonene vises i [sanksjonshistorikken](./sanctions.mdx) med årsaken «Fil med nektet filtype».

### Unntak {#files-ignored}

Nederst på skjermen klikker du på «**Rediger**» ved siden av «**Unntak**» for å velge rollene og medlemmene hvis filer alltid slipper gjennom, høyst 25 for hver velger. For en kanal gir du den heller [sin egen regel](#files-channels).

## <BotIcon name="Search" />Lenker {#links}

Skjermen **Lenker** samler alt som har med lenker i meldinger å gjøre. To måter å gjøre det på:

- **[Blokkere lenker](#links-block)**: alle lenker nektes, bortsett fra dem du tillater.
- **[Analysere lenker](#links-scan)**: lenkene slipper gjennom, og RaidProtect sletter bare dem som er et problem.

Du kan slå på begge: analysen sjekker da det blokkeringen slipper gjennom (unntatte roller og kanaler, tillatte domener). Én enkelt liste med [tillatte domener](#links-domains) gjelder for begge.

<SettingsPath to={['Beskyttelse', 'Automod', 'Lenker']} />

<Settings start="links" />

### Blokker lenker {#links-block}

Discord nekter hver melding som inneholder en lenke, før den sendes, bortsett fra til [tillatte domener](#links-domains) og [GIF-nettsteder](#links-gifs).

Det er den [ferdige regelen](#rules-catalog) «**Lenker**» under Meldinger: den har de samme innstillingene (unntak, melding til avsenderen, sanksjon) og sendes til Discord når du klikker på «**Lagre**».

#### GIF {#links-gifs}

En GIF du velger i Discord, er egentlig en lenke. Regelen slipper derfor gjennom **Tenor**, **Klipy**, **Giphy** og **Imgur**. Vil du blokkere en av disse sidene, fjerner du haken for den under «**Tillatte GIF- og bildesider**» og lagrer.

### Lenkeanalyse {#links-scan}

RaidProtect følger hver lenke som legges ut til målet, selv om den er forkortet eller skrevet uten `https://`, og sammenligner den med lister over skadelige nettsteder. Endrede meldinger sjekkes også. Analysen er slått av som standard.

<SettingsPath to={['Beskyttelse', 'Automod', 'Lenker', 'Lenkeanalyse']} />

1. Slå på analysen med bryteren øverst til høyre.
2. Under «**Slettede lenker**» krysser du av for det RaidProtect skal slette.
3. Under «**Handling**» velger du hva som skjer deretter.

<Settings start="linkScan" />

| Type lenke | Hva den omfatter | Fra starten |
| --- | --- | --- |
| **Farlige lenker** | Phishing, svindel, virus eller IP-logger, som lagrer IP-adressen til medlemmene. | Slettes |
| **Mistenkelige lenker** | Etterligner et kjent nettsted eller omdirigerer på en unormal måte. Uten bevis: nettstedet kan være ærlig. | Varsles |
| **Nettsteder for voksne** | Pornografi og erotikk. | Slipper gjennom |
| **Støtende nettsteder (gore)** | Ekte vold, skader. | Slipper gjennom |
| **Pengespill** <PremiumTag /> | Kasinoer og nettbetting. | Slipper gjennom |
| **Datingnettsteder** <PremiumTag /> | Tinder, Badoo, Meetic og andre datingnettsteder. | Slipper gjennom |
| **Piratkopiering** <PremiumTag /> | Filmer, serier, spill og programvare som deles ulovlig. | Slipper gjennom |
| **Forkortede lenker og omdirigeringer** <PremiumTag /> | bit.ly og andre, eller en lenke som fører til et annet nettsted. | Slipper gjennom |

- En farlig eller mistenkelig lenke du **fjerner avkrysningen** for, varsles fortsatt til teamet ditt.
- Nettsteder for voksne og støtende nettsteder er fortsatt tillatt i **18+-kanaler**.
- En **forkortet lenke** følges alltid: hvis den fører til et farlig nettsted, behandles den som en farlig lenke, uten Premium.

### Handling {#links-action}

Handlingen gjelder for alle lenkene du har krysset av:

- «**Bare sletting av meldingen**»: meldingen forsvinner, uten sanksjon.
- «**Slett og send et varsel**»: meldingen forsvinner, og teamet ditt velger sanksjonen fra [varselet](#links-alerts).
- **En sanksjon**: meldingen forsvinner og avsenderen sanksjoneres automatisk, med varigheten du velger. Et medlem får høyst én sanksjon i minuttet.

Avsenderen av en slettet melding får beskjed i kanalen med en kort melding, som fjernes etter 8 sekunder. Du kan slå den av under «**Varsler**».

### Varsler {#links-alerts}

Hvert varsel er en [rapport](./reports.md): det viser lenken, adressen den fører til og årsaken. Teamet ditt tar det på seg, og kan deretter:

- velge en sanksjon
- slette meldingen med «**Slett meldingen**» (tillatelsen **Administrer meldinger**)
- la nettstedet slippe gjennom i fremtiden med «**Tillat dette domenet**» (tillatelsen **Administrer server**)

Varslene kommer til [rapportkanalen](./reports.md#config-channel) din, eller til modereringsloggene hvis du ikke har noen. Klikk på «**Rediger**» ved siden av «**Varsler**» for å velge en annen kanal, rollen som skal nevnes, eller ikke å nevne noen. En omtale sendes maks hvert 5. minutt.

### Tillatte domener {#links-domains}

Den samme listen gjelder for blokkering og analyse, underdomener inkludert. Skriv domenene som `eksempel.no`, ett per linje eller adskilt med komma. Hver endring gjelder med en gang.

Analysen sletter aldri et tillatt domene, men den er oppmerksom:

- hvis det står på en liste over skadelige nettsteder, får du et varsel
- hvis det omdirigerer til et annet nettsted, er det målet som sjekkes

**Grenser:** 25 domener, 100 med <PremiumTag />.

### Invitasjoner {#links-invites}

Discord-invitasjoner stilles inn i [Andre servere](#servers), og skjermen Lenker minner om hva som skjer med dem. Når «**Blokker lenker**» er på:

- hvis Andre servere sorterer dem med en liste, slipper blokkeringen dem gjennom og listene dine avgjør;
- ellers blokkeres de som andre lenker.

Alternativet «**Blokker også invitasjoner**», i regelen Lenker, nekter alle invitasjoner, også de som listene dine godtar.

### Test en lenke {#links-test}

Nederst på analyseskjermen klikker du på «**Test en lenke**» og limer inn adressen: RaidProtect følger den og forteller hva den ville gjort, uten å slette noe.

### Unntak {#links-ignored}

Som standard sjekker analysen verken teamet ditt (tillatelsene **Administrer server** eller **Administrer meldinger**) eller botene. Under «**Unntak**» kan du:

- ta dem med, bortsett fra eieren av serveren;
- velge kanaler, roller og medlemmer hvis lenker alltid slipper gjennom.

En bot sanksjoneres aldri, bare meldingen den sender, slettes.

### Avanserte innstillinger <span className="badge-premium">Premium</span> {#links-advanced}

Med <PremiumTag /> har hver lenketype sin egen handling: varsle, slette, slette og varsle, eller slette og sanksjonere. Du velger også hvilke temaer som er tillatt i 18+-kanaler.

## <BotIcon name="Custom" />Meldinger {#rules}

Reglene under **Meldinger** blokkerer ord, regex (tekstmønstre) eller RaidProtects [ferdige regler](#rules-catalog). Som [Discords filtre](#discord) går de via Discords AutoMod: meldingen blokkeres før den sendes.

Discord godtar bare **6 ordregler per server**. RaidProtect legger alle reglene dine der, opptil **25 regler**. «**Plass hos Discord**» viser hvor mange av de 6 som er brukt, også de som tilhører andre administratorer eller andre boter. Med <PremiumTag /> [kjører RaidProtect selv](#rules-raidprotect) reglene som ikke får plass der.

<SettingsPath to={['Beskyttelse', 'Automod', 'Meldinger']} />

<Settings start="contentRules" />

### Legge til en regel {#rules-add}

Velg regeltype i menyen «**Legg til en regel…**»:

| Type | Hva regelen blokkerer |
| --- | --- |
| **Liste over ord** | Meldinger som inneholder ett av ordene eller uttrykkene, ett per linje. |
| **Regex** | Meldinger der en av regexene finner en passasje, én regex per linje. Forbeholdt erfarne: en dårlig skrevet regex blokkerer vanlige meldinger. |
| **Omtaler** | Omtaler av medlemmer og roller i en melding: alle unntatt de valgte, eller bare de valgte. |
| **Ferdiglaget regel** | Se [Ferdiglagde regler](#rules-catalog). |

- **Jokertegn:** `ord*` blokkerer det som begynner med «ord», `*ord*` alt som inneholder det.
- **Ord og regex sammen:** en ordregel kan også få regex, og omvendt. Skjermen har en linje «**Blokkerte ord**» og en linje «**Regex**», og regelen blokkerer meldingen så snart en av dem finner noe.
- **Omtaler:** pingen i et svar slipper alltid gjennom, og `@everyone` og `@here` er ikke omfattet.
- **Eksempel:** det anbefales å oppgi en melding som skal blokkeres, for [kontrollene](#rules-checks).

Utover 25 regler for meldinger må du slette en for å legge til en annen.

<details>
<summary>Grenser for regler og syntaksen til regex</summary>

| Element | Grense |
| --- | --- |
| **Blokkerte ord** | 1 000 per regel, maks 60 tegn hver |
| **Regex** | 10 per regel, maks 260 tegn hver |
| **Medlemmer og roller i en Omtaler-regel** | 25 medlemmer og 25 roller |
| **Tillatte ord** | 100 per regel, maks 60 tegn hver |
| **Unntak** | 25 roller og 25 kanaler eller kategorier |
| **Eksempler** | 10 meldinger som skal blokkeres og 10 som skal slippe gjennom |

Regex skrives i Discords dialekt (Rust): uten lookahead eller lookbehind og uten tilbakereferanser. Prøv dem først på [regex101](https://regex101.com/?flavor=rust). En regex som Discord ville nektet, varsles før lagring, med passasjen det gjelder.

</details>

### Ferdiglagde regler {#rules-catalog}

RaidProtect skriver og vedlikeholder disse reglene for deg:

| Regel | Hva den blokkerer |
| --- | --- |
| **Innebygde emojier** | Unicode-emojier (😀, 🎉 …), flagg inkludert. Egendefinerte emojier fra servere går gjennom, og det gjør også de du legger til under «**Tillatte emojier**». |
| **Tillatte alfabeter** | Meldinger skrevet i et annet alfabet enn de valgte (latinsk, kyrillisk, gresk, hebraisk, arabisk, koreansk, japansk, kinesisk, thai, indisk). Tall, tegnsetting og emojier går alltid gjennom. |
| **Zalgo** | Tekst overlesset med stablede aksenter, som flyter over på meldingene rundt. |
| **Usynlige tegn** | Usynlige mellomrom som brukes til å omgå filtre eller sende tomme meldinger. |
| **Lenker** | Meldinger som inneholder en lenke, også skjulte lenker og lenker skrevet uten `https://` til domeneendelsene svindlere bruker mest (`.top`, `.cfd`, `.sbs`, `.xin` …). |
| **Invitasjoner** | Alle Discord-invitasjoner, bortsett fra den egendefinerte adressen til serveren din. |
| **Formatering** | Formateringen du velger: store overskrifter, liten tekst, sitater, lister, kodeblokker, spoilere, skjulte lenker. |

To av disse reglene kan også slås på andre steder i Automod:

- **Lenker**, fra skjermen [Lenker](#links-block). Den følger de [tillatte domenene](#links-domains) dine og slipper [GIF-er](#links-gifs) gjennom, med mindre du fjerner avkrysningen for nettstedet deres.
- **Invitasjoner**, med modusen «**Alle nektet**» i [Andre servere](#servers-working).

Når en regel har en ny versjon, sier linjen «**Versjon**» det. Uten Premium klikker du på «**Oppdater**». Med <PremiumTag /> går den over til siste versjon av seg selv.

### Innstillinger for en regel {#rules-settings}

Klikk på en regel i «**Rediger en regel…**» for å stille inn:

| Innstilling | Effekt |
| --- | --- |
| «**Tillatte ord & Unntak**» | Ordene, rollene og kanalene som regelen slipper gjennom. |
| «**Navn, melding og årsak**» | Navnet på regelen, meldingen som vises til avsenderen av den blokkerte meldingen i stedet for Discords, og årsaken som følger med sanksjonene. |
| «**Sanksjon**» | RaidProtect-sanksjonen som gis når regelen blokkerer en melding. En ny regel starter med en timeout på 10 minutter. «**Ingen, bare blokkert melding**» sanksjonerer ikke. |
| «**Eksempler**» | Meldinger som regelen skal blokkere, og andre, lignende, som den skal slippe gjennom. Når en melding som skal slippe gjennom, blir blokkert, nevner skjermen ordet eller regexen som er årsaken. |

- **Tillatte ord:** de utløser aldri regelen, selv om de inneholder et blokkert ord. Jokertegn `*` godtas. Reglene Zalgo, Usynlige tegn og Formatering har ingen.
- **Unntak:** velg roller og kanaler eller kategorier, høyst 25 av hver. En kategori dekker alle kanalene i den. Et enkelt medlem kan ikke unntas. Discord godtar 20 roller per regel: utover det må regelen [kjøres av RaidProtect](#rules-raidprotect).
- **Melding som er særegen for en regel:** den koster én av Discords 6 regler, og deles bare med regler som har den samme meldingen.
- **Flere regler på samme melding:** den strengeste sanksjonen gjelder.

### Se hvor en regel brukes {#rules-placement}

Under beskrivelsen av regelen står en linje som forteller det:

- «**Discord, regelen «Meldinger»**»: Discord bruker den.
- «**RaidProtect**»: RaidProtect bruker den, med <PremiumTag />.
- «**Ikke brukt**», med årsaken: Discords 6 regler er fulle, for mange unntak, eller et mønster Discord ikke kan lese.

Når Discords 6 regler er fulle, går plassene til de eldste reglene. Uten Premium sier listen fra om det: deaktiver en regel som kan vente, så går plassen til den neste ved lagring.

### Regler som brukes av RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

En regel som ikke får plass hos Discord, kjøres av RaidProtect, med de samme ordene, de samme unntakene og den samme sanksjonen. Det skjer når:

- Discords 6 ordregler er fulle
- regelen unntar mer enn 20 roller
- Discord ikke kan lese mønsteret
- en [profilregel](#profile-raidprotect) har egne unntak, eller serverens profilregel tilhører en administrator eller en annen bot.

Discord blokkerer en melding før den sendes. RaidProtect sletter den derimot rett etterpå, og kontrollerer også redigerte meldinger. Medlemmer med tillatelsen **Administrator** eller **Administrer server** rammes aldri, akkurat som hos Discord.

«**Kjørebudsjett**», øverst i listen, viser hvor mye av budsjettet disse reglene allerede bruker. En regel som ville gå over budsjettet, nektes: gjør den lettere, eller deaktiver en annen. Hvis en regel blir for tung å sjekke, stopper RaidProtect den og skjermen sier fra: endre mønsteret for å starte den på nytt.

Hvis serveren mister Premium, beholdes disse reglene, men de brukes ikke lenger.

</PremiumCard>

### Kontroller før lagring {#rules-checks}

Før lagring tester RaidProtect hver regel:

- **På eksemplene dine**, ved hver endring: den skal blokkere meldingene som skal blokkeres, og slippe de andre gjennom.
- **På vanlige meldinger og kallenavn**, på flere språk. Hvis den ville blokkert en merkbar andel av dem, varsler RaidProtect deg med eksempler, og nekter å lagre over en grense.
- **Mot de andre reglene**: en regel som ville blokkert alle meldinger, eller som allerede finnes dobbelt, nektes.

En regel som må rettes, hindrer lagring: skjermen sier hvilken og hvorfor.

### Lagre {#rules-save}

Endringene dine blir stående ventende til du klikker på «**Lagre**»: de sendes da til Discord i én omgang. «**Forkast endringene**» går tilbake til den sist lagrede versjonen. Automod-skjermen minner om ulagrede endringer, og hvem som har gjort dem.

:::warning
RaidProtect trenger tillatelsen **Administrer server** for å opprette AutoMod-reglene sine, og **Gi medlemmer timeout** for å gi timeouts.
:::

### Regler fra andre administratorer {#rules-adopt}

RaidProtect endrer ikke ordregler som er opprettet av en administrator eller en annen bot. De står oppført i «**Regler fra andre administratorer**».

Velg en i «**Overta en regel…**» for å styre den fra RaidProtect: den blir én enkelt regel, med ordene, regexene, unntakene og meldingen sin, og originalen slettes når RaidProtects regler er opprettet.

Hvis en overtatt regel ikke får plass hos Discord, sier skjermen fra at originalen slettes uten å bli erstattet: gi den plass, eller fjern den for å beholde originalen.

## <BotIcon name="Invite" />Andre servere {#servers}

Filteret **Andre servere** kontrollerer det som viser til andre Discord-servere: **invitasjoner**, **videresendte meldinger**, **kanallenker** og **arrangementslenker**, samt **servermerkene** medlemmene dine viser. Det stopper vill reklame og konkurrerende eller ondsinnede servere, uten å røre partnerne dine.

### Hvordan fungerer det? {#servers-working}

Tre atferder stilles inn hver for seg:

| Atferd | Hva som skjer hvis den nektes |
|---|---|
| **Invitasjon** | Meldingen som inneholder invitasjonen, slettes. |
| **Videresendt melding eller kanallenke** | Meldingen som er videresendt fra denne serveren, eller som inneholder en lenke til en av kanalene eller arrangementene, slettes. |
| **Vist servermerke** | Medlemmet settes i **karantene** med [jail-rollen](./sanctions.mdx#jail). Karantenen oppheves så snart medlemmet fjerner merket. |

Hver følger en av disse modusene:

| Modus | Virkning |
|---|---|
| «**Deaktivert**» | Ingenting filtreres. |
| «**Svarteliste**» | Serverne på listen nektes, de andre slipper gjennom. |
| «**Hviteliste**» | Bare serverne på listen slipper gjennom, alle de andre nektes. |
| «**Alle nektet**», bare for invitasjoner | Discord nekter alle invitasjoner før de sendes, uten hensyn til listene dine. Det er den [ferdige regelen](#rules-catalog) «**Invitasjoner**». |

**Hva som leses.** Invitasjonslenker med `ptb.` og `canary.` teller også. Invitasjoner skjult i en embed, en komponent eller en videresendt melding leses, det samme gjelder meldinger som endres i ettertid.

**Hva som alltid slipper gjennom.** Din egen server, med hvilken som helst av invitasjonene sine, og invitasjonene og merkene til RaidProtects servere. Teamet ditt (tillatelsene **Administrer server** eller **Administrer meldinger**) blir aldri rammet.

### Konfigurasjon {#servers-config}

<SettingsPath to={['Beskyttelse', 'Automod', 'Andre servere']} />

Slå på filteret med bryteren øverst til høyre, og velg deretter en modus for hver atferd.

<Settings start="serverRefs" />

:::tip
Hvis du bare vil tillate invitasjonene til partnerne dine, setter du «**Invitasjon**» til «**Hviteliste**» og legger partnerne dine til i hvitelisten. En tom hviteliste nekter alle invitasjoner til andre servere.
:::

### Serverlister {#servers-lists}

<SettingsPath to={['Beskyttelse', 'Automod', 'Andre servere', 'Lister']} />

Denne skjermen samler, ovenfra og ned, svartelisten og de to [bryterne](#servers-switches) for den, hviteliste og de to bryterne for den, og deretter [invitasjonene til venner og grupper](#servers-private). Hver liste har sin velger, «**Svarteliste**» og «**Hviteliste**», med antall servere den inneholder.

1. I listens velger velger du «**Legg til servere**».
2. Lim inn én eller flere invitasjoner som fortsatt er gyldige (for eksempel `discord.gg/eksempel`), adskilt med komma, mellomrom eller linjeskift.

RaidProtect leser navnet og ID-en til hver server. Bare en ID godtas ikke. En ugyldig eller utløpt invitasjon varsles uten å blokkere de andre. En server som allerede står på den andre listen, bytter liste.

For å fjerne servere velger du dem i velgeren for listen deres.

**Grenser:** 25 servere per liste, 50 per liste med <PremiumTag />. En ekstra velger viser resten av listen utover 25 servere. Uten Premium er den grået ut og kunngjør de 25 ekstra plassene. En server som går tilbake til gratis, beholder oppføringene sine.

#### Bryterne til listene {#servers-switches}

Fire brytere utfyller listene uten å ta plass. Hver leses som en oppføring i sin liste: «**Ta med**» legger den til, «**Fjern**» fjerner den.

| Bryter | Liste | Virkning på invitasjoner |
|---|---|---|
| «**Servere for 18+**» | Svart | Nekter dem til en server Discord merker 18+. |
| «**Servere med under 1 000 medlemmer**» | Svart | Nekter dem til små servere. |
| «**Verifiserte servere**» | Hvit | Godtar dem til en server som er verifisert av Discord (merkevarer, utgivere, skapere) og Discords offisielle servere, som Discord Town Hall og Discord Developers. |
| «**Servere med over 10 000 medlemmer**» | Hvit | Godtar dem til store servere. |

Bryterne for svartelisten brukes bare hvis «**Invitasjon**» står på svarteliste, og bryterne for hvitelisten bare hvis den står på hviteliste. En bryter uten virkning sier fra om det under navnet sitt.

Videresendte meldinger, kanallenker og merker har bare ID-en til serveren: medlemsgrensene og 18+ gjelder ikke for dem. De verifiserte serverne gjelder derimot også for de andre atferdene som er stilt inn som hviteliste.

Med <PremiumTag /> kan de to medlemsgrensene tilpasses: knappen «**Sett opp**» erstatter «**Ta med**» og åpner et vindu der du krysser av for bryteren og skriver inn antall medlemmer (opptil 1 000 000). Hvis feltet står tomt, brukes standardverdien: 1 000 for små servere og 10 000 for store.

#### Venne- og gruppeinvitasjoner <span className="badge-premium">Premium</span> {#servers-private}

En invitasjon til en venn eller en privat gruppe fører ikke til noen server. Nederst på listeskjermen styrer velgeren «**Invitasjoner til venner og grupper**» hva som skjer med dem, så snart modusen «**Invitasjon**» ikke står på «**Deaktivert**»:

- «**Følg listen**» *(standard)*: de slipper gjennom på svartelisten og slettes på hviteliste.
- «**Alltid tillatt**»: godtatt, uansett liste.
- «**Alltid slettet**»: slettet, uansett liste.

Uten Premium følger de alltid listen.

### Sanksjon {#servers-sanction}

Hver nektede melding slettes. Under «**Sanksjon for slettede meldinger**» kan du i tillegg velge en sanksjon for den som skrev den, eller «**Bare slett meldingen**». For en timeout, jail eller utestengelse velger du også varigheten.

Sanksjonen gis høyst én gang i minuttet per medlem: et medlem som limer inn flere invitasjoner på rad, sanksjoneres bare én gang.

Hvis [Discords AutoMod](./anti-spam.mdx#automod) allerede har blokkert meldingen, er det ingenting å slette: vi gir bare vår sanksjon hvis den er strengere enn Discords.

### Unntak {#servers-ignored}

Skjermen «**Unntak**» samler det filteret alltid slipper gjennom, høyst 25 for hver velger. De berørte meldingene verken slettes eller sanksjoneres:

- «**Ignorerte kanaler og kategorier**»: alle meldinger i disse kanalene, trådene deres og kanalene i disse kategoriene. For eksempel partnerkanalen din. Kunngjøringskanaler og forum kan også velges.
- «**Ignorerte roller**»: alle meldinger fra et medlem som har en av disse rollene.
- «**Ignorerte medlemmer**»: alle meldinger fra disse medlemmene. Praktisk for et teammedlem som legger ut invitasjoner fra partnerne dine uten å ha tillatelsen Administrer meldinger.

Kontrollen av **vist servermerke** forblir aktiv i ignorerte kanaler: den gjelder medlemmet, ikke kanalen medlemmet skriver i.

### Logger {#servers-logs}

Hver sanksjon og hver karantene noteres i [modereringsloggene](./moderation.mdx#logs) dine, med serveren og kanalen det gjelder. En melding som slettes uten sanksjon («**Bare slett meldingen**»), noteres også.

Sanksjonene vises i [sanksjonshistorikken](./sanctions.mdx), med en av disse årsakene:

- «Invitasjon til en nektet server»
- «Invitasjon fra en venn eller gruppe nektet» <PremiumTag />
- «Videresendt melding eller kanallenke fra en nektet server»
- «Merke fra en nektet server»

## <BotIcon name="User" />Medlemsprofiler {#profile}

Reglene under **Medlemsprofiler** finner navn som er et problem: symboler for å havne øverst i medlemslisten, stilte bokstaver, andre alfabeter, eller ord og regex du velger selv.

Medlemmet **settes i karantene av Discord**: så lenge navnet samsvarer, kan det ikke skrive, reagere eller bli med i en talekanal. Karantenen oppheves så snart det bytter navn.

Discord godtar bare **én profilregel per server**, med høyst 10 regex og 1 000 ord. RaidProtect legger alle profilreglene dine der, opptil **10 regler**: «**Discords profilregel**» viser plassen som er brukt. Med <PremiumTag /> [kjører RaidProtect selv](#profile-raidprotect) dem som ikke får plass der.

<SettingsPath to={['Beskyttelse', 'Automod', 'Medlemsprofiler']} />

<Settings start="profileRules" />

### Legge til en regel {#profile-add}

Velg regeltype i menyen «**Legg til en regel…**»:

| Type | Hva regelen oppdager |
| --- | --- |
| **Ordliste** | Navn som inneholder ett av ordene. Samme grenser og samme jokertegn som for [meldinger](#rules-add). |
| **Regex** | Navn der en av regexene finner et treff. Maks 10, i Discords dialekt. |
| **Hoisting** | Navn som starter med et symbol (`!`, `.`, `(`…) for å havne øverst i medlemslisten. |
| **Spesialtegn i navnet** | Navn med stiliserte bokstaver (𝓐, Ⓐ, Ａ, ᴀ), som slipper unna søket og filtrene. |
| **Tillatte alfabeter i navnet** | Navn skrevet med et annet alfabet enn de valgte (latinsk, kyrillisk, gresk, hebraisk, arabisk, koreansk, japansk, kinesisk, thai, indisk). Tall, tegnsetting og emojier slipper alltid gjennom. |

De tre siste er ferdiglagde regler, som RaidProtect vedlikeholder på samme måte som de for [meldinger](#rules-catalog).

### Unntatte roller og rolle for omdøping {#profile-common}

To innstillinger gjelder for alle profilreglene dine. De velges øverst på skjermen «**Medlemsprofiler**»:

| Innstilling | Effekt |
| --- | --- |
| «**Unntatte roller**» | Medlemmene deres settes aldri i karantene på grunn av navnet. Maks 20 roller. |
| «**Rolle for omdøping**» | Gis til medlemmer i karantene og fjernes så snart navnet er rettet. Med tillatelsen **Endre kallenavn** kan de rette navnet selv. «**Opprett en for meg**» oppretter en rolle som bare har denne tillatelsen. |

:::warning
For å gi rollen for omdøping trenger RaidProtect tillatelsen **Administrere roller**, og rollen må ligge over rollen for omdøping. En rolle som har modereringstillatelser eller administreres av en integrasjon, gis aldri. Skjermen varsler hvis det er et problem.
:::

### Innstillinger for en regel {#profile-settings}

Klikk på en regel i «**Rediger en regel…**» for å stille inn navn, årsak, tillatte ord og, for en ord- eller regexregel, eksemplene.

En ord- eller regexregel kan også gi en «**Ekstra sanksjon**» i tillegg til karantenen, med årsaken som begrunnelse. «**Ingen, bare karantene**» sanksjonerer ikke. De ferdige reglene setter i karantene, uten sanksjon.

Profilreglene går gjennom de samme [kontrollene](#rules-checks) og den samme [lagringen](#rules-save) som reglene for meldinger.

### Automatisk omdøping <span className="badge-premium">Premium</span> {#profile-rename}

Med <PremiumTag /> kan RaidProtect rette kallenavnet til et medlem i karantene selv, noe som opphever karantenen. Bryteren «**Automatisk omdøping**» står på skjermen til hver av de tre ferdige reglene:

| Regel | Hva RaidProtect gjør |
| --- | --- |
| **Hoisting** | Fjerner symbolene foran i kallenavnet. |
| **Spesialtegn i navnet** | Erstatter stiliserte bokstaver med vanlige bokstaver. |
| **Tillatte alfabeter i navnet** | Fjerner bokstavene fra andre alfabeter, eller bruker et annet av medlemmets navn (visningsnavnet eller brukernavnet). |

Et medlem får nytt navn først når regelen har satt det i karantene. Hvis det ikke finnes noe gyldig navn å bruke, får medlemmet [rollen for omdøping](#profile-common) i stedet.

:::warning
RaidProtect trenger tillatelsen **Administrer kallenavn** for å gi et medlem nytt navn. Uten den står omdøpingen på pause, og det vises på skjermen.
:::

### Profilregler som brukes av RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Med <PremiumTag /> kan en profilregel ha egne unntatte roller, i tillegg til rollene som gjelder for alle reglene: klikk på «**Endre**» ved siden av «**Tillatte ord & Unntak**» på skjermen til regelen. Discord kan ikke gjøre det, så RaidProtect kjører denne regelen selv, som de som ikke får plass i Discords profilregel.

Navnet til medlemmene sjekkes når de kommer og ved hver endring. Et nektet navn setter medlemmet i karantene med [Jail-rollen](./sanctions.mdx#jail), og den oppheves så snart navnet ikke lenger er et problem. Uten en Jail-rolle satt opp setter disse reglene ingen i karantene: skjermen sier fra om det.

### Profilregel fra en administrator {#profile-adopt}

Hvis en administrator eller en annen bot allerede har opprettet profilregelen til serveren, tar den den eneste plassen: reglene dine kommer ikke inn så lenge den finnes. Med <PremiumTag /> [kjører RaidProtect dem](#profile-raidprotect) likevel.

For å overta den velger du den i «**Overta regelen…**»:

- ordene og regexene blir reglene dine
- de unntatte rollene blir de som gjelder for alle profilreglene dine
- originalen slettes ved lagring, rett før RaidProtects regel opprettes

## <BotIcon name="Discord" />Discords filtre {#discord}

**Discords filtre** er de tre filtrene i Discords AutoMod, stilt inn fra RaidProtect. Discord bruker dem selv: meldingen blokkeres før den sendes, og ingen ser den.

- **Omtalespam**: blokkerer en melding som omtaler for mange medlemmer og roller samtidig.
- **Spam**: blokkerer meldingene Discord gjenkjenner som spam. Discord avgjør selv hva som er spam.
- **Flaggede ord**: blokkerer ordene i listene Discord holder oppdatert.

<SettingsPath to={['Beskyttelse', 'Automod', 'Discords filtre']} />

Velg et filter, og slå det deretter på med bryteren. Et filter som aldri er stilt inn, starter deaktivert. RaidProtect trenger tillatelsen **Administrer server** for å opprette og endre Discords AutoMod-regler.

### Omtalespam {#discord-mentions}

- «**Omtaler per melding**»: velg høyst 5, 10, 15, 20, 30 eller 50 omtaler per melding (20 som standard), eller klikk på «**Egendefinert**» for et hvilket som helst tall fra 1 til 50. Hvert medlem og hver rolle teller én gang.
- «**Oppdagelse av omtaleraid**»: Discord oppdager også omtaler som sendes i salver over flere meldinger. Den er aktivert som standard.

### Flaggede ord {#discord-words}

- «**Discords lister**»: kryss av for listene som skal blokkeres: «**Banning**», «**Seksuelt innhold**» og «**Fornærmelser og skjellsord**». De to siste er avkrysset som standard.
- «**Tillatte ord**»: ord som aldri blokkeres, selv om de står i en liste. Ett ord per linje eller skilt med komma, høyst 60 tegn per ord og høyst 1 000 ord. Discords jokertegn `*` godtas.
- «**Mest blokkerte ord**» <PremiumTag />: de 20 ordene fra Discords lister som har blokkert flest meldinger de siste 30 dagene. Velg dem i «**Tillat**» for å legge dem til i de tillatte ordene dine. RaidProtect beholder bare ordet, aldri meldingen.

#### Ord tillatt av RaidProtect {#discord-allowed-words}

Discords lister blokkerer enkelte ord ved en feil på språket til serveren. Alternativet «**Ord tillatt av RaidProtect**» slipper dem gjennom: på fransk tillater en liste «retard» og alle formene. Kryss av for det i vinduet for tillatte ord.

RaidProtect holder disse listene oppdatert: de følger siste versjon med <PremiumTag />, eller når du klikker på «**Oppdater reglene**» uten Premium.

### Felles innstillinger {#discord-common}

Hvert filter har sine egne innstillinger:

| Innstilling | Effekt |
|---|---|
| «**Unntak**» | Rollene (høyst 20) og kanalene eller kategoriene (høyst 25) som filteret slipper gjennom. En kategori dekker alle kanalene sine. Discord tillater ikke å unnta ett enkelt medlem. |
| «**Melding til avsenderen**» | Meldingen Discord viser til avsenderen av den blokkerte meldingen. La den stå tom for å ikke vise noen. |
| «**Alarmkanal**» | Kanalen der Discord legger ut en alarm med den blokkerte meldingen. Uten kanal blir det ingen alarm. |
| «**Sanksjon**» | RaidProtect-sanksjonen som gis når Discord blokkerer en melding: advarsel, timeout (10 minutter som standard), jail, utkastelse, softban eller utestengelse. «**Ingen, bare blokkert melding**» gir ingen sanksjon. |

Endringene sendes til Discord når du lagrer.

### Regler som allerede er opprettet i Discord {#discord-existing}

Discord godtar bare ett filter av hver type per server. Hvis du allerede har stilt inn ett i serverinnstillingene, overtar RaidProtect det med innstillingene og navnet: det endrer det, og erstatter det aldri.

## Ofte stilte spørsmål {#faq}

### Hvordan blokkerer jeg lenker på Discord-serveren min?

I `/settings` > Beskyttelse > Automod > Lenker slår du på «**Blokker lenker**», legger til dine [tillatte domener](#links-domains) og lagrer. Vil du slippe lenker gjennom og bare slette de farlige, slår du heller på [lenkeanalysen](#links-scan).

### Hvordan forbyr jeg ord på Discord?

Under `/settings` > Beskyttelse > Automod > Meldinger legger du til en regel «**Liste over ord**», skriver ett ord per linje og lagrer. Discord blokkerer da meldingen før den sendes. For fornærmelser og seksuelt innhold kan du også slå på Discords ferdige lister under [Flaggede ord](#discord-words).

### Hvordan blokkerer jeg invitasjoner til andre Discord-servere?

Slå på filteret [Andre servere](#servers) og sett «**Invitasjon**» til «**Alle nektet**»: Discord nekter da alle invitasjoner før de sendes. For å slippe gjennom enkelte servere velger du «**Hviteliste**» og legger dem til på listen.

### Hva er forskjellen på Discords AutoMod og RaidProtects Automod?

Discords AutoMod er innebygd i Discord og blokkerer en melding før den sendes. RaidProtects Automod stiller inn disse filtrene for deg og legger til egne: svindelbilder, filtyper, lenkeanalyse og sortering av invitasjoner. RaidProtect sletter da meldingen rett etter sending.

### Hvorfor blokkerer ikke AutoMod en melding?

Discord rammer aldri medlemmer som har tillatelsen Administrator eller Administrer server: test med en konto uten disse tillatelsene. Sjekk deretter at du har klikket på «**Lagre**», at rollen eller kanalen ikke står blant unntakene, og at regelen ikke er merket «[**Ikke brukt**](#rules-placement)».

### Er RaidProtects Automod gratis?

Ja, alle filtrene kan brukes gratis. [Premium](/premium) gir først og fremst høyere grenser (domener, servere, regler per kanal), flere lenketyper som kan slettes, automatisk omdøping og regler som ikke får plass hos Discord.

### Kan partnerne mine fortsatt dele invitasjonen sin?

Ja. Legg dem til i hvitelisten til filteret Andre servere, eller la dem stå utenfor svartelisten. Du kan også [ignorere kanalen](#servers-ignored) der du publiserer partnerskapene dine.

### Hva skjer når et medlem fjerner det nektede merket?

Karantenen oppheves automatisk.

### Blir moderatorene filtrert?

Nei. Medlemmer som har tillatelsen Administrer server eller Administrer meldinger, rammes aldri av filteret Andre servere.
