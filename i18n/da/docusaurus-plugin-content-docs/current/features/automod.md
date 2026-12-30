---
title: "AutoMod Discord: filtrér links, ord og billeder"
heading: "AutoMod: filtrér links, ord og billeder"
sidebar_label: Automod
description: "Bloker links, forbudte ord, invitationer og svindelbilleder på din Discord-server med AutoMod, som du indstiller fra RaidProtect."
keywords: ["bandeord", "skældsord", "forbudte ord", "ordfilter", "bloker et ord", "bloker links", "anti-link", "Discord-invitationer", "reklame"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Et [svindellink](/learn/discord-scams), en fornærmelse eller en invitation til en anden server kan blive postet når som helst, også når ingen moderator er til stede. RaidProtects **Automod** fjerner indholdet af sig selv med sine egne filtre og med dem fra **Discords AutoMod**, samlet på én skærm. Hvert filter har sin egen sanktion for beskedens afsender.

<InBrief>

- <BotIcon name="Filter" />**Hvad det bruges til:** at blokere de links, filer, ord, invitationer og kaldenavne, du ikke vil have.
- <BotIcon name="ScamLens" />**Som standard:** filteret [Billeder](#images) er aktivt. De andre aktiverer du efter behov.
- <BotIcon name="Settings" />**Hvor du indstiller det:** <SettingsPath to={['Beskyttelse', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Hvordan fungerer Automod? {#working}

To værktøjer har næsten samme navn:

- **Discords AutoMod** er indbygget i Discord. Den blokerer beskeden **før afsendelsen**, så ingen ser den. RaidProtect opretter og indstiller dens regler for dig.
- **RaidProtects Automod** er skærmen, der samler alle filtre. Til dem, som Discord ikke tilbyder, læser RaidProtect beskeden og sletter den **lige efter afsendelsen**.

Her er filtrene i den rækkefølge, skærmen viser dem:

| Filter | Hvad det retter sig mod | Hvem der anvender det |
| --- | --- | --- |
| [Billeder](#images) | Kendte svindelbilleder | RaidProtect |
| [Filer](#files) | Afviste filtypenavne, som `.exe` | RaidProtect |
| [Links](#links) | Alle links eller kun de farlige | Discord til blokeringen, RaidProtect til analysen |
| [Beskeder](#rules) | Ord, regex og færdige regler | Discord, og RaidProtect med <PremiumTag /> |
| [Andre servere](#servers) | Invitationer, videresendte beskeder og servertags | RaidProtect, eller Discord, hvis alle invitationer afvises |
| [Medlemsprofiler](#profile) | Kaldenavne, der giver problemer | Discord, og RaidProtect med <PremiumTag /> |
| [Discords filtre](#discord) | Spam, omtale-spam og markerede ord | Discord |

## <BotIcon name="Settings" />Indstil Automod {#config}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ud for »**Automod**«.
4. Klik på »**Indstil**« ud for det filter, du vil indstille.

<Settings start="automod" />

Så længe et filter er deaktiveret, minder bunden af dets skærm om det: »**Filteret er deaktiveret**: reglerne ovenfor gælder ikke« med en knap »**Aktivér**«. Hvis du forlader skærmen for et filter, du har ændret uden at aktivere det, foreslår RaidProtect at aktivere det, før du går (»**Lad det være deaktiveret**« er forudvalgt).

## <BotIcon name="ScamLens" />Svindelbilleder {#images}

Filteret **Billeder** er **aktivt som standard**, uden at du indstiller noget.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens sletter kendte svindelbilleder (kryptosvindel, falske giveaways, falske casinotilbud) og sanktionerer afsenderen. Se, hvordan det virker, hvordan du vælger sanktion, og hvad kataloget indeholder.

</FeatureCard>

## <BotIcon name="Rules" />Filtypenavne {#files}

Filteret **Filtypenavne** sletter filer, hvis filtypenavn er afvist. Du kan blokere nogle filtypenavne (sortliste) eller kun tillade nogle (hvidliste), for hele serveren eller kanal for kanal.

- Dit team (tilladelserne **Administrer server** eller **Administrer beskeder**) er aldrig målet.
- Filer i en videresendt besked tæller også med.
- En tråd følger sin kanals regler.

### Indstilling {#files-config}

<SettingsPath to={['Beskyttelse', 'Automod', 'Filer']} />

1. Aktivér filteret med kontakten øverst til højre.
2. Under »**Hele serveren**« vælger du en tilstand: »**Deaktiveret**«, »**Sortliste**« eller »**Hvidliste**«.
3. Markér nogle **grupper**: Programmer, Billeder, Videoer, Lyd, Arkiver, Dokumenter.
4. Skriv om nødvendigt andre filtypenavne adskilt af kommaer, for eksempel `exe, msi`. Punktummet er valgfrit.

En regel accepterer højst 50 frie filtypenavne ud over grupperne.

<Settings start="files" />

:::warning
En hvidliste uden filtypenavne accepterer ingen filer: enhver sendt fil slettes.
:::

### Regler pr. kanal og kategori {#files-channels}

Vælgeren »**Tilføj, rediger eller fjern en kanal**« bruges til det hele:

- **Tilføj en regel:** vælg »**Tilføj en kanal**« og derefter en kanal, en tråd eller en kategori. En kategoriregel gælder for alle dens kanaler.
- **Rediger en regel:** vælg en kanal, der allerede er indstillet.
- **Fjern en regel:** vælg tilstanden »**Slet**«.

Reglerne lægges sammen: et filtypenavn, som ingen regel nævner, slipper igennem alle reglerne. Hvis flere regler nævner det samme filtypenavn, afgør **den mest præcise**: kanal, så kategori, så server. For eksempel slipper en `.exe`, der er tilladt i en kanal, igennem trods serverens sortliste.

| | Gratis | <PremiumTag /> |
|---|---|---|
| **Regler pr. kanal** | 1 (den første kanal, der indstilles) | 20 kanaler eller kategorier |
| **Kategoriregel** | Nej | Ja |

Uden Premium bevares de overskydende regler, men de er inaktive.

### Korrupte filer {#files-disguised}

En fil, der er omdøbt for at ligne et billede eller en video (en `.exe` omdøbt til `.png`), bliver genkendt: Discord kan ikke læse den som et rigtigt billede.

En hvidliste afviser den altid. Valgmuligheden »**Afvis altid korrupte filer**« sletter den også i alle kanaler, selv uden hvidliste.

### Sanktion {#files-sanction}

Hver afvist fil slettes sammen med sin besked. I »**Sanktion for slettede beskeder**« kan du desuden vælge en sanktion for afsenderen eller »**Kun beskeden slettes**«. Sanktionen anvendes højst én gang i minuttet pr. medlem.

Hver slettet besked noteres i dine [moderationslogs](./moderation.mdx#logs) med filen, kanalen og filtypenavnet. Sanktionerne vises i [sanktionshistorikken](./sanctions.mdx) med begrundelsen »Fil med afvist filtypenavn«.

### Undtagelser {#files-ignored}

Klik på »**Rediger**« ud for »**Undtagelser**« nederst på skærmen for at vælge de roller og medlemmer, hvis filer altid slipper igennem, højst 25 for hver vælger. For en kanal er det bedre at give den [sin egen regel](#files-channels).

## <BotIcon name="Search" />Links {#links}

Skærmen **Links** samler alt, der handler om links i beskeder. Der er to måder:

- **[Bloker links](#links-block):** alle links afvises, undtagen dem, du tillader.
- **[Analysér links](#links-scan):** links slipper igennem, og RaidProtect sletter kun dem, der giver problemer.

Du kan aktivere begge: analysen kontrollerer så det, som blokeringen lader slippe igennem (undtagne roller og kanaler, tilladte domæner). Én enkelt liste over [tilladte domæner](#links-domains) gælder for begge.

<SettingsPath to={['Beskyttelse', 'Automod', 'Links']} />

<Settings start="links" />

### Bloker links {#links-block}

Discord afviser enhver besked med et link, før den sendes, undtagen links til dine [tilladte domæner](#links-domains) og [GIF-steder](#links-gifs).

Det er den [færdige regel](#rules-catalog) »**Links**« under Beskeder: den har de samme indstillinger (undtagelser, besked til afsenderen, sanktion) og sendes til Discord, når du klikker på »**Gem**«.

#### GIF'er {#links-gifs}

En GIF, der vælges i Discord, er i virkeligheden et link. Reglen lader derfor **Tenor**, **Klipy**, **Giphy** og **Imgur** slippe igennem. Vil du blokere et af disse steder, så fravælg det under »**Tilladte GIF- og billedsteder**«, og gem.

### Linkanalyse {#links-scan}

RaidProtect følger hvert postet link helt til dets mål, også hvis det er forkortet eller skrevet uden `https://`, og sammenligner det med lister over ondsindede websteder. Redigerede beskeder kontrolleres også. Analysen er deaktiveret som standard.

<SettingsPath to={['Beskyttelse', 'Automod', 'Links', 'Linkanalyse']} />

1. Aktivér analysen med kontakten øverst til højre.
2. Under »**Slettede links**« markerer du, hvad RaidProtect sletter.
3. Under »**Handling**« vælger du, hvad der sker bagefter.

<Settings start="linkScan" />

| Linktype | Hvad den omfatter | Som standard |
| --- | --- | --- |
| **Farlige links** | Phishing, svindel, virus eller IP-loggere, som registrerer medlemmernes IP-adresse. | Slettes |
| **Mistænkelige links** | Efterligner et kendt websted eller omdirigerer unormalt. Uden bevis: webstedet kan være ærligt. | Markeres |
| **Sider for voksne** | Pornografi og erotik. | Går igennem |
| **Chokerende sider (gore)** | Reel vold, kvæstelser. | Går igennem |
| **Pengespil** <PremiumTag /> | Onlinecasinoer og væddemål. | Går igennem |
| **Datingsider** <PremiumTag /> | Tinder, Badoo, Meetic og andre datingsider. | Går igennem |
| **Piratkopiering** <PremiumTag /> | Film, serier, spil og software, der deles ulovligt. | Går igennem |
| **Forkortede links og omdirigeringer** <PremiumTag /> | bit.ly og andre, eller et link, der fører videre til et andet websted. | Går igennem |

- Et farligt eller mistænkeligt link, som du **fravælger**, bliver stadig meldt til dit team.
- Sider for voksne og chokerende sider er stadig tilladt i **18+-kanaler**.
- Et **forkortet link** følges altid: hvis det fører til et farligt websted, behandles det som et farligt link, uden Premium.

### Handling {#links-action}

Handlingen gælder for alle markerede links:

- »**Kun sletning af beskeden**«: beskeden forsvinder, uden sanktion.
- »**Slet og send en alarm**«: beskeden forsvinder, og dit team vælger sanktionen fra [alarmen](#links-alerts).
- **En sanktion:** beskeden forsvinder, og afsenderen sanktioneres automatisk med den varighed, du vælger. Et medlem får højst én sanktion i minuttet.

Forfatteren til en slettet besked får det at vide i kanalen med en kort besked, som fjernes efter 8 sekunder. Du kan slå den fra under »**Alarmer**«.

### Alarmer {#links-alerts}

Hver alarm er en [anmeldelse](./reports.md): den viser linket, adressen det fører til, og årsagen. Dit team tager den og kan derefter:

- vælge en sanktion
- slette beskeden med »**Slet beskeden**« (tilladelsen **Administrer beskeder**)
- lade webstedet slippe igennem fremover med »**Tillad dette domæne**« (tilladelsen **Administrer server**).

Alarmerne kommer ind i din [anmeldelseskanal](./reports.md#config-channel) eller i dine moderationslogs, hvis du ikke har en. Klik på »**Rediger**« ud for »**Alarmer**« for at vælge en anden kanal, den rolle, der skal omtales, eller for ikke at omtale nogen. Der sendes højst én omtale hvert 5. minut.

### Tilladte domæner {#links-domains}

Den samme liste gælder for blokeringen og for analysen, underdomæner inkluderet. Skriv domænerne som `eksempel.dk`, ét pr. linje eller adskilt af kommaer. Hver ændring gælder med det samme.

Analysen sletter aldrig et tilladt domæne, men holder øje med det:

- hvis det står på en liste over ondsindede websteder, får du en alarm
- hvis det omdirigerer til et andet websted, er det målet, der kontrolleres.

**Grænser:** 25 domæner, 100 med <PremiumTag />.

### Invitationer {#links-invites}

Discord-invitationer indstilles under [Andre servere](#servers), og skærmen Links minder om, hvad der sker med dem. Når »**Bloker links**« er aktiv:

- hvis Andre servere sorterer dem med en liste, lader blokeringen dem slippe igennem, og dine lister afgør
- ellers blokeres de ligesom de andre links.

Indstillingen »**Bloker også invitationer**« i reglen Links afviser dem alle, også dem dine lister accepterer.

### Test et link {#links-test}

Nederst på analyseskærmen klikker du på »**Test et link**« og indsætter adressen: RaidProtect følger det og fortæller, hvad det ville gøre, uden at slette noget.

### Undtagelser {#links-ignored}

Som standard kontrollerer analysen hverken dit team (tilladelserne **Administrer server** eller **Administrer beskeder**) eller bots. Under »**Undtagelser**« kan du:

- medtage dem, undtagen serverens ejer
- vælge kanaler, roller og medlemmer, hvis links altid slipper igennem.

En bot sanktioneres aldrig, kun dens besked slettes.

### Avancerede indstillinger <span className="badge-premium">Premium</span> {#links-advanced}

Med <PremiumTag /> har hver linktype sin egen handling: markere, slette, slette og advare eller slette og sanktionere. Du vælger også de emner, der er tilladt i 18+-kanaler.

## <BotIcon name="Custom" />Beskeder {#rules}

Reglerne for **Beskeder** blokerer ord, regex (tekstmønstre) eller RaidProtects [færdige regler](#rules-catalog). Ligesom [Discords filtre](#discord) går de gennem Discords AutoMod: beskeden blokeres, før den sendes.

Discord accepterer kun **6 ordregler pr. server**. RaidProtect rummer alle dine regler i dem, op til **25 regler**. »**Plads hos Discord**« viser, hvor mange af de 6 der er brugt, også dem fra andre administratorer eller andre bots. Med <PremiumTag /> [anvender RaidProtect selv](#rules-raidprotect) de regler, der ikke er plads til.

<SettingsPath to={['Beskyttelse', 'Automod', 'Beskeder']} />

<Settings start="contentRules" />

### Tilføj en regel {#rules-add}

Vælg regeltypen i menuen »**Tilføj en regel…**«:

| Type | Hvad reglen blokerer |
| --- | --- |
| **Ordliste** | Beskeder, der indeholder et af ordene eller udtrykkene, ét pr. linje. |
| **Regex** | Beskeder, hvor en af regexerne finder et match, én regex pr. linje. Kun for erfarne: en dårligt skrevet regex blokerer almindelige beskeder. |
| **Omtaler** | Omtaler af medlemmer og roller i en besked: alle undtagen de valgte, eller kun de valgte. |
| **Færdig regel** | Se [Færdige regler](#rules-catalog). |

- **Jokertegn:** `ord*` blokerer alt, der begynder med »ord«, `*ord*` alt, der indeholder det.
- **Ord og regex sammen:** en ordregel kan også få regex og omvendt. Dens skærm har en linje »**Blokerede ord**« og en linje »**Regex**«, og den blokerer beskeden, så snart en af dem finder noget.
- **Omtaler:** pinget i et svar slipper altid igennem, og `@everyone` og `@here` er ikke omfattet.
- **Eksempel:** en besked, der skal blokeres, anbefales til [kontrollerne](#rules-checks).

Over 25 regler for beskeder skal du slette en for at tilføje en anden.

<details>
<summary>Grænser for reglerne og regex-syntaks</summary>

| Element | Grænse |
| --- | --- |
| **Blokerede ord** | 1.000 pr. regel, højst 60 tegn hver |
| **Regex** | 10 pr. regel, højst 260 tegn hver |
| **Medlemmer og roller i en Omtaler-regel** | 25 medlemmer og 25 roller |
| **Tilladte ord** | 100 pr. regel, højst 60 tegn hver |
| **Undtagelser** | 25 roller og 25 kanaler eller kategorier |
| **Eksempler** | 10 beskeder, der skal blokeres, og 10, der skal slippe igennem |

Regex skrives i Discords dialekt (Rust): uden lookahead og lookbehind og uden tilbagereferencer. Prøv dem først på [regex101](https://regex101.com/?flavor=rust). En regex, som Discord ville afvise, meldes før gemningen med den passage, der er problemet.

</details>

### Færdige regler {#rules-catalog}

RaidProtect skriver og vedligeholder disse regler for dig:

| Regel | Hvad den blokerer |
| --- | --- |
| **Native emojis** | Unicode-emojis (😀, 🎉…), inklusive flag. Serverens brugerdefinerede emojis går igennem, ligesom dem du tilføjer under »**Tilladte emojis**«. |
| **Tilladte alfabeter** | Beskeder skrevet i et andet alfabet end de valgte (latinsk, kyrillisk, græsk, hebraisk, arabisk, koreansk, japansk, kinesisk, thai, indisk). Tal, tegnsætning og emojis går altid igennem. |
| **Zalgo** | Tekst overlæsset med stablede accenter, som flyder ind over nabobeskederne. |
| **Usynlige tegn** | Usynlige mellemrum, der bruges til at omgå filtre eller sende tomme beskeder. |
| **Links** | Beskeder, der indeholder et link, inklusive skjulte links og links skrevet uden `https://` til de domæneendelser, svindlere bruger mest (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Invitationer** | Alle Discord-invitationer undtagen din servers egen tilpassede adresse. |
| **Formatering** | Den valgte formatering: store overskrifter, lille tekst, citater, lister, kodeblokke, spoilere, skjulte links. |

To af disse regler kan også aktiveres andre steder i Automod:

- **Links**, fra skærmen [Links](#links-block). Den følger dine [tilladte domæner](#links-domains) og lader [GIF'er](#links-gifs) slippe igennem, medmindre du fravælger deres websted.
- **Invitationer**, med tilstanden »**Alle afvist**« under [Andre servere](#servers-working).

Når en regel har en ny version, siger linjen »**Version**« det. Uden Premium klikker du på »**Opdatér**«. Med <PremiumTag /> går den selv over til den nyeste version.

### En regels indstillinger {#rules-settings}

Klik på en regel i »**Rediger en regel…**« for at indstille:

| Indstilling | Effekt |
| --- | --- |
| »**Tilladte ord & Undtagelser**« | De ord, roller og kanaler, som reglen lader slippe igennem. |
| »**Navn, besked og begrundelse**« | Reglens navn, den besked, der vises til afsenderen af den blokerede besked i stedet for Discords, og den begrundelse, der knyttes til sanktionerne. |
| »**Sanktion**« | RaidProtect-sanktionen, der gives, når reglen blokerer en besked. En ny regel starter med en timeout på 10 minutter. »**Ingen, kun blokeret besked**« sanktionerer ikke. |
| »**Eksempler**« | Beskeder, som reglen skal blokere, og andre, tætte på, som den skal lade slippe igennem. Når en besked, der skulle slippe igennem, bliver blokeret, nævner skærmen det ord eller den regex, der er årsagen. |

- **Tilladte ord:** de udløser aldrig reglen, selv hvis de indeholder et blokeret ord. Jokertegn `*` accepteres. Reglerne Zalgo, Usynlige tegn og Formatering har dem ikke.
- **Undtagelser:** vælg roller og kanaler eller kategorier, højst 25 af hver. En kategori dækker alle sine kanaler. Et enkelt medlem kan ikke undtages. Discord accepterer 20 roller pr. regel: derover skal reglen [anvendes af RaidProtect](#rules-raidprotect).
- **En regels egen besked:** den koster en af Discords 6 regler og deles kun med de regler, der har den samme besked.
- **Flere regler på den samme besked:** den tungeste sanktion anvendes.

### Se, hvor en regel anvendes {#rules-placement}

Under reglens beskrivelse siger en linje det:

- »**Discord, regel «Beskeder»**«: Discord anvender den.
- »**RaidProtect**«: RaidProtect anvender den, med <PremiumTag />.
- »**Ikke anvendt**« med årsagen: Discords 6 regler er fyldt, der er for mange undtagelser, eller mønstret kan Discord ikke læse.

Når Discords 6 regler er fyldt, går pladserne til de ældste regler. Uden Premium siger listen det: deaktivér en regel, der kan vente, og dens plads går til den næste ved gemningen.

### Regler anvendt af RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

En regel, der ikke er plads til hos Discord, anvendes af RaidProtect med de samme ord, de samme undtagelser og den samme sanktion. Det sker, når:

- Discords 6 ordregler er fyldt
- reglen undtager mere end 20 roller
- Discord ikke kan læse dens mønster
- en [profilregel](#profile-raidprotect) har sine egne undtagelser, eller serverens profilregel tilhører en administrator eller en anden bot.

Discord blokerer en besked, før den sendes. RaidProtect sletter den lige efter og kontrollerer også redigerede beskeder. Medlemmer med tilladelsen **Administrator** eller **Administrer server** rammes aldrig, ligesom hos Discord.

»**Kørselsbudget**« øverst på listen viser, hvor stor en del de regler allerede bruger. En regel, der ville overskride det, afvises: gør den lettere, eller deaktivér en anden. Hvis en regel bliver for tung at kontrollere, stopper RaidProtect den, og dens skærm siger det: ændr dens mønster for at starte den igen.

Hvis serveren mister Premium, beholdes disse regler, men de anvendes ikke længere.

</PremiumCard>

### Kontroller før gemning {#rules-checks}

Før gemningen tester RaidProtect hver regel:

- **På dine eksempler**, ved hver ændring: den skal blokere de beskeder, der skal blokeres, og lade de andre slippe igennem.
- **På almindelige beskeder og kaldenavne**, på flere sprog. Hvis den ville blokere en mærkbar del af dem, advarer RaidProtect dig med eksempler og afviser at gemme den over en grænse.
- **Over for de andre regler:** en regel, der ville blokere alle beskeder, eller som allerede findes i dobbelt, afvises.

En regel, der skal rettes, forhindrer gemningen: skærmen siger hvilken og hvorfor.

### Gem {#rules-save}

Dine ændringer venter, til du klikker på »**Gem**«: de sendes så til Discord på én gang. »**Kassér ændringerne**« går tilbage til den senest gemte version. Skærmen for Automod minder om ændringer, der ikke er gemt, og om hvem der har lavet dem.

:::warning
RaidProtect har brug for tilladelsen **Administrer server** for at oprette sine AutoMod-regler og **Sæt medlemmer på timeout** for at give timeouts.
:::

### Andre administratorers regler {#rules-adopt}

RaidProtect ændrer ikke ordregler, der er oprettet af en administrator eller en anden bot. De står under »**Andre administratorers regler**«.

Vælg en i »**Overtag en regel…**« for at styre den fra RaidProtect: den bliver til én regel med sine ord, regex, undtagelser og besked, og originalen slettes, når RaidProtects regler er oprettet.

Hvis en overtaget regel ikke kan få plads hos Discord, advarer skærmen om, at originalen slettes uden at blive erstattet: gør plads til den, eller fjern den for at beholde originalen.

## <BotIcon name="Invite" />Andre servere {#servers}

Filteret **Andre servere** kontrollerer alt, der henviser til andre Discord-servere: **invitationer**, **videresendte beskeder**, **kanallinks** og **begivenhedslinks** samt de **servertags**, som dine medlemmer viser. Det blokerer vildt reklameri og konkurrerende eller ondsindede servere, uden at røre dine partnere.

### Hvordan virker det? {#servers-working}

Tre adfærd indstilles hver for sig:

| Adfærd | Hvad der sker, hvis den afvises |
|---|---|
| **Invitation** | Beskeden med invitationen slettes. |
| **Videresendt besked eller kanallink** | Beskeden, der er videresendt fra denne server, eller som indeholder et link til en af dens kanaler eller begivenheder, slettes. |
| **Vist servertag** | Medlemmet sættes i **karantæne** med [Jail-rollen](./sanctions.mdx#jail). Den ophæves, så snart vedkommende fjerner tagget. |

Hver følger en af disse tilstande:

| Tilstand | Effekt |
|---|---|
| »**Deaktiveret**« | Intet filtreres. |
| »**Sortliste**« | Serverne på listen afvises, de andre slipper igennem. |
| »**Hvidliste**« | Kun serverne på listen slipper igennem, alle andre afvises. |
| »**Alle afvist**«, kun for invitationer | Discord afviser enhver invitation før afsendelsen uden hensyn til dine lister. Det er den [færdige regel](#rules-catalog) »**Invitationer**«. |

**Hvad der læses.** Invitationslinks med `ptb.` og `canary.` tæller også. Invitationer skjult i en embed, en komponent eller en videresendt besked læses, ligesom beskeder, der redigeres bagefter.

**Hvad der altid slipper igennem.** Din egen server, med hvilken som helst af dens invitationer, og invitationer og tags fra RaidProtects servere. Dit team (tilladelserne **Administrer server** eller **Administrer beskeder**) er aldrig målet.

### Indstilling {#servers-config}

<SettingsPath to={['Beskyttelse', 'Automod', 'Andre servere']} />

Aktivér filteret med kontakten øverst til højre, og vælg derefter en tilstand for hver adfærd.

<Settings start="serverRefs" />

:::tip
For kun at tillade dine partneres invitationer skal du sætte »**Invitation**« på »**Hvidliste**« og føje dine partnere til hvidlisten. En tom hvidliste afviser alle invitationer til andre servere.
:::

### Serverlister {#servers-lists}

<SettingsPath to={['Beskyttelse', 'Automod', 'Andre servere', 'Lister']} />

Denne skærm samler, oppefra og ned, sortlisten og dens to [kontakter](#servers-switches), hvidlisten og dens to kontakter og derefter [venne- og gruppeinvitationerne](#servers-private). Hver liste har sin vælger, »**Sortliste**« og »**Hvidliste**«, med antallet af servere, den indeholder.

1. Vælg »**Tilføj servere**« i listens vælger.
2. Indsæt en eller flere invitationer, der stadig er gyldige (fx `discord.gg/eksempel`), adskilt af kommaer, mellemrum eller linjeskift.

RaidProtect læser navnet og id'et på hver server. Et id alene accepteres ikke. En ugyldig eller udløbet invitation meldes uden at blokere de andre. En server, der allerede står på den anden liste, skifter liste.

Vælg serverne i listens vælger for at fjerne dem.

**Grænser:** 25 servere pr. liste, 50 pr. liste med <PremiumTag />. En anden vælger viser resten af listen efter 25 servere. Uden Premium er den nedtonet og viser de 25 ekstra pladser. En server, der går tilbage til gratis, beholder sine poster.

#### Listernes kontakter {#servers-switches}

Fire kontakter supplerer listerne uden at fylde noget. Hver læses som en post på sin liste: »**Medtag**« tilføjer den, »**Fjern**« fjerner den.

| Kontakt | Liste | Effekt på invitationer |
|---|---|---|
| »**18+-servere**« | Sort | Afviser dem til en server, som Discord markerer 18+. |
| »**Servere med under 1.000 medlemmer**« | Sort | Afviser dem til små servere. |
| »**Verificerede servere**« | Hvid | Accepterer dem til en server, der er verificeret af Discord (mærker, udgivere, skabere), og Discords officielle servere, som Discord Town Hall og Discord Developers. |
| »**Servere med over 10.000 medlemmer**« | Hvid | Accepterer dem til store servere. |

Kontakterne til sortlisten bruges kun, hvis »**Invitation**« står på sortliste, og dem til hvidlisten kun, hvis den står på hvidliste. En kontakt uden effekt siger det under sit navn.

Videresendte beskeder, kanallinks og tags rummer kun serverens id: grænserne for medlemstal og 18+ gælder ikke for dem. Verificerede servere gælder derimod også for de andre adfærd, der er indstillet på hvidliste.

Med <PremiumTag /> kan de to grænser for medlemstal tilpasses: knappen »**Indstil**« erstatter »**Medtag**« og åbner et vindue, hvor du markerer kontakten og skriver antallet af medlemmer (op til 1.000.000). Hvis feltet er tomt, bruges standardværdien: 1.000 for små servere og 10.000 for store.

#### Venne- og gruppeinvitationer <span className="badge-premium">Premium</span> {#servers-private}

En ven- eller privat gruppeinvitation fører ikke til nogen server. Nederst på listeskærmen indstiller vælgeren »**Venne- og gruppeinvitationer**« deres skæbne for sig, så snart tilstanden »**Invitation**« ikke står på »**Deaktiveret**«:

- »**Følg listen**« *(standard)*: de slipper igennem på sortliste og slettes på hvidliste.
- »**Altid tilladt**«: de accepteres, uanset listen.
- »**Altid slettet**«: de slettes, uanset listen.

Uden Premium følger de altid listen.

### Sanktion {#servers-sanction}

Hver afvist besked slettes. I »**Sanktion for slettede beskeder**« kan du desuden vælge en sanktion for afsenderen eller »**Kun beskeden slettes**«. For en timeout, en jail eller en bandlysning vælger du også dens varighed.

Sanktionen anvendes højst én gang i minuttet pr. medlem: et medlem, der indsætter flere invitationer i træk, sanktioneres kun én gang.

Hvis [Discords AutoMod](./anti-spam.mdx#automod) allerede har blokeret beskeden, er der intet at slette: vi anvender kun vores sanktion, hvis den er tungere end Discords.

### Undtagelser {#servers-ignored}

Under »**Undtagelser**« samles det, som filteret altid lader slippe igennem, højst 25 for hver vælger. De berørte beskeder hverken slettes eller sanktioneres:

- »**Ignorerede kanaler og kategorier**«: alle beskeder i disse kanaler, deres tråde og kanalerne i disse kategorier. For eksempel din kanal til partnerskaber. Opslagskanaler og fora kan også vælges.
- »**Ignorerede roller**«: alle beskeder fra et medlem med en af disse roller.
- »**Ignorerede medlemmer**«: alle beskeder fra disse medlemmer. Praktisk for et teammedlem, der poster dine partneres invitationer uden tilladelsen Administrer beskeder.

Kontrollen af det viste **servertag** forbliver aktiv i ignorerede kanaler: den retter sig mod medlemmet, ikke den kanal, vedkommende skriver i.

### Logs {#servers-logs}

Hver sanktion og hver karantæne noteres i dine [moderationslogs](./moderation.mdx#logs) med serveren og kanalen. En besked, der slettes uden sanktion (»**Kun beskeden slettes**«), noteres også.

Sanktionerne vises i [sanktionshistorikken](./sanctions.mdx) med en af disse begrundelser:

- »Invitation til en afvist server«
- »Ven- eller gruppeinvitation afvist« <PremiumTag />
- »Videresendt besked eller kanallink fra en afvist server«
- »Tag fra en afvist server«.

## <BotIcon name="User" />Medlemsprofiler {#profile}

Reglerne for **Medlemsprofiler** opdager navne, der giver problemer: symboler for at komme øverst på medlemslisten, stiliserede bogstaver, andre alfabeter eller ord og regex efter eget valg.

Medlemmet **sættes i karantæne af Discord**: så længe navnet matcher, kan vedkommende ikke skrive, reagere eller deltage i en talekanal. Karantænen ophæves, så snart vedkommende ændrer navn.

Discord accepterer kun **én profilregel pr. server**, med højst 10 regex og 1.000 ord. RaidProtect rummer alle dine profilregler i den, op til **10 regler**: »**Discords profilregel**« viser den brugte plads. Med <PremiumTag /> [anvender RaidProtect selv](#profile-raidprotect) dem, der ikke er plads til.

<SettingsPath to={['Beskyttelse', 'Automod', 'Medlemsprofiler']} />

<Settings start="profileRules" />

### Tilføj en regel {#profile-add}

Vælg regeltypen i menuen »**Tilføj en regel…**«:

| Type | Hvad reglen opdager |
| --- | --- |
| **Ordliste** | Navne, der indeholder et af ordene. Samme grænser og samme jokertegn som for [beskeder](#rules-add). |
| **Regex** | Navne, hvor en af regexerne finder et match. Højst 10, i Discords dialekt. |
| **Hoisting** | Navne, der starter med et symbol (`!`, `.`, `(`…) for at komme øverst på medlemslisten. |
| **Specialtegn i navnet** | Navne med stiliserede bogstaver (𝓐, Ⓐ, Ａ, ᴀ), som undslipper søgningen og filtrene. |
| **Tilladte alfabeter i navnet** | Navne skrevet med et andet alfabet end de valgte (latinsk, kyrillisk, græsk, hebraisk, arabisk, koreansk, japansk, kinesisk, thai, indisk). Tal, tegnsætning og emojis går altid igennem. |

De tre sidste er færdige regler, som RaidProtect vedligeholder på samme måde som dem for [beskeder](#rules-catalog).

### Undtagne roller og omdøbningsrolle {#profile-common}

To indstillinger gælder for alle dine profilregler. De vælges øverst på skærmen »**Medlemsprofiler**«:

| Indstilling | Effekt |
| --- | --- |
| »**Undtagne roller**« | Deres medlemmer sættes aldrig i karantæne på grund af deres navn. Højst 20 roller. |
| »**Omdøbningsrolle**« | Gives til medlemmer i karantæne og fjernes, så snart deres navn er rettet. Med tilladelsen **Skift kaldenavn** kan de selv rette deres navn. »**Opret en til mig**« opretter en rolle, der kun har denne tilladelse. |

:::warning
For at give omdøbningsrollen har RaidProtect brug for tilladelsen **Administrer roller**, og dens rolle skal ligge over omdøbningsrollen. En rolle, der har moderationstilladelser eller administreres af en integration, gives aldrig. Skærmen advarer, hvis der er et problem.
:::

### En regels indstillinger {#profile-settings}

Klik på en regel i »**Rediger en regel…**« for at indstille dens navn, begrundelse, tilladte ord og, for en ord- eller regex-regel, dens eksempler.

En ord- eller regex-regel kan også give en »**Ekstra sanktion**« ud over karantænen, med begrundelsen som motiv. »**Ingen, kun karantæne**« sanktionerer ikke. De færdige regler sætter i karantæne uden sanktion.

Profilreglerne gennemgår de samme [kontroller](#rules-checks) og den samme [gemning](#rules-save) som reglerne for beskeder.

### Automatisk omdøbning <span className="badge-premium">Premium</span> {#profile-rename}

Med <PremiumTag /> kan RaidProtect selv rette et medlems kaldenavn, når vedkommende er sat i karantæne, hvilket ophæver karantænen. Kontakten »**Automatisk omdøbning**« findes på skærmen for hver af de tre færdige regler:

| Regel | Hvad RaidProtect gør |
| --- | --- |
| **Hoisting** | Fjerner symbolerne i starten af kaldenavnet. |
| **Specialtegn i navnet** | Erstatter stiliserede bogstaver med almindelige bogstaver. |
| **Tilladte alfabeter i navnet** | Fjerner bogstaver fra andre alfabeter eller bruger et af medlemmets andre navne (visningsnavnet eller brugernavnet). |

Et medlem omdøbes først, når reglen har sat vedkommende i karantæne. Hvis der ikke kan findes et passende navn, får medlemmet [omdøbningsrollen](#profile-common) i stedet.

:::warning
RaidProtect har brug for tilladelsen **Administrer kaldenavne** for at omdøbe et medlem. Uden den er omdøbningen sat på pause, og skærmen viser det.
:::

### Profilregler anvendt af RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Med <PremiumTag /> kan en profilregel have sine egne undtagne roller ud over dem, der gælder for alle regler: klik på »**Rediger**« ud for »**Tilladte ord & Undtagelser**« på reglens skærm. Det kan Discord ikke, så RaidProtect anvender selv denne regel, ligesom dem, der ikke er plads til i Discords profilregel.

Medlemmernes navn kontrolleres, når de kommer, og ved hver ændring. Et afvist navn sætter medlemmet i karantæne med [Jail-rollen](./sanctions.mdx#jail), og den ophæves, så snart navnet ikke længere giver problemer. Uden en indstillet Jail-rolle sætter disse regler ingen i karantæne: skærmen siger det.

### En administrators profilregel {#profile-adopt}

Hvis en administrator eller en anden bot allerede har oprettet serverens profilregel, optager den den eneste plads: dine regler kommer ikke ind, så længe den findes. Med <PremiumTag /> [anvender RaidProtect dem](#profile-raidprotect) alligevel.

Vælg den i »**Overtag reglen…**« for at overtage den:

- dens ord og regex bliver dine regler
- dens undtagne roller bliver dem for alle dine profilregler
- originalen slettes ved gemningen, lige før RaidProtects regel oprettes.

## <BotIcon name="Discord" />Discords filtre {#discord}

**Discords filtre** er de tre filtre i Discords AutoMod, indstillet fra RaidProtect. Discord anvender dem selv: beskeden blokeres, før den sendes, og ingen ser den.

- **Omtale-spam**: blokerer en besked, der omtaler for mange medlemmer og roller på én gang.
- **Spam**: blokerer beskeder, som Discord genkender som spam. Discord afgør selv, hvad der er spam.
- **Markerede ord**: blokerer ordene på de lister, som Discord holder opdateret.

<SettingsPath to={['Beskyttelse', 'Automod', 'Discords filtre']} />

Vælg et filter, og aktivér det derefter med dets kontakt. Et filter, der aldrig er indstillet, starter deaktiveret. RaidProtect har brug for tilladelsen **Administrer server** for at oprette og ændre Discords AutoMod-regler.

### Omtale-spam {#discord-mentions}

- »**Omtaler pr. besked**«: vælg højst 5, 10, 15, 20, 30 eller 50 omtaler pr. besked (20 som standard), eller klik på »**Tilpasset**« for et vilkårligt tal fra 1 til 50. Hvert medlem og hver rolle tæller én gang.
- »**Opdagelse af omtale-raids**«: Discord opdager også omtaler, der sendes i serie over flere beskeder. Den er aktiveret som standard.

### Markerede ord {#discord-words}

- »**Discords lister**«: markér de lister, der skal blokeres, »**Grove ord**«, »**Seksuelt indhold**« og »**Fornærmelser og skældsord**«. De to sidste er markeret som standard.
- »**Tilladte ord**«: ord, der aldrig blokeres, selv hvis de står på en liste. Ét ord pr. linje eller adskilt af kommaer, højst 60 tegn pr. ord og højst 1.000 ord. Discords jokertegn `*` accepteres.
- »**Mest blokerede ord**« <PremiumTag />: de 20 ord fra Discords lister, der har blokeret flest beskeder de seneste 30 dage. Vælg dem i »**Tillad**« for at føje dem til dine tilladte ord. RaidProtect gemmer kun ordet, aldrig beskeden.

#### Ord, der er tilladt af RaidProtect {#discord-allowed-words}

Discords lister blokerer nogle ord ved en fejl på serverens sprog. Valgmuligheden »**Ord, der er tilladt af RaidProtect**« lader dem slippe igennem: på fransk tillader en liste »retard« og alle dets former. Markér den i vinduet for tilladte ord.

RaidProtect holder disse lister ajour: de følger den nyeste version med <PremiumTag />, eller når du klikker på »**Opdatér reglerne**« uden Premium.

### Fælles indstillinger {#discord-common}

Hvert filter har sine egne indstillinger:

| Indstilling | Effekt |
|---|---|
| »**Undtagelser**« | De roller (højst 20) og kanaler eller kategorier (højst 25), som filteret lader passere. En kategori dækker alle sine kanaler. Discord tillader ikke at undtage et enkelt medlem. |
| »**Besked til afsenderen**« | Den besked, som Discord viser til afsenderen af den blokerede besked. Lad feltet stå tomt for ikke at vise nogen. |
| »**Alarmkanal**« | Kanalen, hvor Discord poster en alarm med den blokerede besked. Uden kanal ingen alarm. |
| »**Sanktion**« | RaidProtect-sanktionen, der gives, når Discord blokerer en besked: advarsel, timeout (som standard 10 minutter), jail, udsmidning, softban eller bandlysning. »**Ingen, kun blokeret besked**« sanktionerer ikke. |

Ændringerne sendes til Discord, når du gemmer.

### Regler, der allerede er oprettet i Discord {#discord-existing}

Discord accepterer kun ét filter af hver type pr. server. Hvis du allerede har indstillet et i serverens indstillinger, overtager RaidProtect det med dets indstillinger og navn: det ændrer det, men erstatter det aldrig.

## Ofte stillede spørgsmål {#faq}

### Hvordan blokerer jeg links på min Discord-server?

Aktivér »**Bloker links**« i `/settings` > Beskyttelse > Automod > Links, tilføj dine [tilladte domæner](#links-domains), og gem. Hvis du vil lade links slippe igennem og kun slette de farlige, skal du i stedet aktivere [linkanalysen](#links-scan).

### Hvordan forbyder jeg ord på Discord?

I `/settings` > Beskyttelse > Automod > Beskeder tilføjer du en regel »**Ordliste**«, skriver ét ord pr. linje og gemmer. Discord blokerer så beskeden før afsendelsen. Til fornærmelser og seksuelt indhold kan du også aktivere Discords færdige lister under [Markerede ord](#discord-words).

### Hvordan blokerer jeg invitationer til andre Discord-servere?

Aktivér filteret [Andre servere](#servers), og sæt »**Invitation**« på »**Alle afvist**«: Discord afviser så enhver invitation før afsendelsen. For at lade nogle servere slippe igennem vælger du »**Hvidliste**« og føjer dem til listen.

### Hvad er forskellen på Discords AutoMod og RaidProtects Automod?

Discords AutoMod er indbygget i Discord og blokerer en besked før afsendelsen. RaidProtects Automod indstiller disse filtre for dig og tilføjer sine egne: svindelbilleder, filtypenavne, linkanalyse og sortering af invitationer. RaidProtect sletter så beskeden lige efter afsendelsen.

### Hvorfor blokerer AutoMod ikke en besked?

Discord retter sig aldrig mod medlemmer med tilladelsen Administrator eller Administrer server: test med en konto uden disse tilladelser. Kontrollér derefter, at du har klikket på »**Gem**«, at rollen eller kanalen ikke står under undtagelserne, og at reglen ikke er markeret »[**Ikke anvendt**](#rules-placement)«.

### Er RaidProtects Automod gratis?

Ja, alle filtre kan bruges gratis. [Premium](/premium) giver især højere grænser (domæner, servere, regler pr. kanal), flere linktyper at slette, automatisk omdøbning og de regler, der ikke er plads til hos Discord.

### Kan mine partnere stadig dele deres invitation?

Ja. Føj dem til hvidlisten i filteret Andre servere, eller lad dem stå uden for sortlisten. Du kan også [ignorere kanalen](#servers-ignored), hvor du udgiver dine partnerskaber.

### Hvad sker der, når et medlem fjerner det afviste tag?

Vedkommendes karantæne ophæves automatisk.

### Bliver moderatorerne filtreret?

Nej. Medlemmer med tilladelsen Administrer server eller Administrer beskeder er aldrig målet for filteret Andre servere.
