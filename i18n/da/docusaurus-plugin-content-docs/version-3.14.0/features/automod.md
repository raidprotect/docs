---
title: Automod
description: "RaidProtects Automod indstiller Discords AutoMod (omtale-spam, spam, markerede ord, dine egne ord, regex og færdige regler, medlemmers navne) og fjerner automatisk svindelbilleder, filer med afviste filtypenavne og henvisninger til andre Discord-servere: invitationer, videresendte beskeder, kanal- eller begivenhedslinks og servertags."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtects **Automod** samler de filtre, der automatisk fjerner uønsket indhold, så snart det bliver postet. Hvert filter har sin egen sanktion for beskedens afsender.

Filtrene vises i rækkefølgen Billeder, Beskeder, Medlemsprofiler, Andre servere, Filer og derefter Discords filtre.

Sådan åbner du den:

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ud for »**Automod**«.

<Settings start="automod" />

:::tip
Så længe et filter er deaktiveret, minder bunden af dets skærm om det: »**Filteret er deaktiveret**: reglerne ovenfor gælder ikke« med en knap »**Aktivér**«.
:::

## 🖼️ Svindelbilleder {#images}

Filteret **Billeder** sletter kendte svindelbilleder (kryptosvindel, falske giveaways, falske casinoreklamer) og sanktionerer deres afsender. Det er **aktivt som standard**, uden at du skal indstille noget.

Alle detaljer, sanktionen og billedkataloget findes på siden [Svindelbilleder](./scam-images.md).

## ✉️ Beskeder {#rules}

Reglerne under **Beskeder** blokerer ord, regex eller RaidProtects [færdige regler](#rules-catalog) i beskeder. Ligesom [Discords filtre](#discord) går de gennem Discords AutoMod: beskeden blokeres, før den sendes.

Discord accepterer kun 6 ordregler pr. server. RaidProtect samler alle dine regler i dem, op til **25 regler**: »**Plads hos Discord**« viser, hvor mange af de 6 der er brugt, også af andre administratorer eller andre bots.

Du åbner dem ved at klikke på »**Indstil**« ud for »**Beskeder**« i Automod.

<Settings start="contentRules" />

### Tilføj en regel {#rules-add}

Vælg regeltypen i menuen »**Tilføj en regel…**«:

| Type | Hvad reglen blokerer |
| --- | --- |
| **Ordliste** | Beskeder, der indeholder et af ordene. Ét ord eller udtryk pr. linje, højst 60 tegn hver og højst 1.000 ord. Discords jokertegn accepteres: `ord*` blokerer alt, der begynder med »ord«, `*ord*` alt, der indeholder det. |
| **Regex** | Beskeder, hvor en af regexerne finder et match. Én regex pr. linje, højst 10, højst 260 tegn hver, i Discords dialekt (Rust): uden lookahead- eller lookbehind-assertions og uden tilbagereferencer. En regex, som Discord ville afvise, markeres før gemning, med den del, der er problemet. Kun for erfarne: en dårligt skrevet regex blokerer almindelige beskeder. Prøv den først på [regex101](https://regex101.com/?flavor=rust). |
| **Omtaler** | Omtaler af medlemmer og roller skrevet i en besked: alle undtagen de valgte, eller kun de valgte (højst 25 medlemmer og 25 roller). Ping i et svar går altid igennem, og `@everyone` og `@here` er ikke berørt. |
| **Færdig regel** | Se [Færdige regler](#rules-catalog). |

En ordregel kan også få regex og omvendt: dens skærm har en linje »**Blokerede ord**« og en linje »**Regex**«, og den blokerer beskeden, så snart en af dem finder noget. Et **eksempel** på en besked, der skal blokeres, anbefales: se [Kontroller](#rules-checks).

En server har højst 25 regler for beskeder. For at tilføje en ekstra skal du slette en anden.

### Færdige regler {#rules-catalog}

RaidProtect skriver og vedligeholder disse regler for dig:

| Regel | Hvad den blokerer |
| --- | --- |
| **Native emojis** | Unicode-emojis (😀, 🎉…), inklusive flag. Serverens brugerdefinerede emojis går igennem. |
| **Tilladte alfabeter** | Beskeder skrevet i et andet alfabet end de valgte (latinsk, kyrillisk, græsk, hebraisk, arabisk, koreansk, japansk, kinesisk, thai, indisk). Tal, tegnsætning og emojis går altid igennem. |
| **Zalgo** | Tekst overlæsset med stablede accenter, som flyder ind over nabobeskederne. |
| **Usynlige tegn** | Usynlige mellemrum, der bruges til at omgå filtre eller sende tomme beskeder. |
| **Links** | Beskeder, der indeholder et link, også maskerede links og links skrevet uden `https://` til de domæneendelser, som svindlere bruger mest (`.top`, `.cfd`, `.sbs`, `.xin`…). GIF'er fra vælgeren og Discord-links tæller med: tilføj `*tenor.com*` eller `*discord.com/channels*` til de tilladte ord for at lade dem passere. |
| **Formatering** | Den valgte formatering: store overskrifter, lille tekst, citater, lister, kodeblokke, spoilere, maskerede links. |

Når en regel har en ny version, viser dens linje »**Version**« det. Uden Premium klikker du på »**Opdatér**«. Med [Premium](/da/premium) skifter den selv til den nyeste version.

### En regels indstillinger {#rules-settings}

Klik på en regel i »**Rediger en regel…**« for at indstille:

| Indstilling | Effekt |
| --- | --- |
| »**Tilladte ord og undtagelser**« | De tilladte ord udløser aldrig reglen, selv hvis de indeholder et blokeret ord: højst 100, højst 60 tegn hver, jokertegn `*` accepteres. Undtagelserne er de roller (højst 20) og kanaler eller kategorier (højst 25), hvis beskeder går igennem. En kategori dækker alle sine kanaler. Discord kan ikke undtage et enkelt medlem: kun roller og kanaler kan undtages. |
| »**Navn, besked og begrundelse**« | Reglens navn, beskeden, der vises til afsenderen af den blokerede besked i stedet for Discords, og begrundelsen, der følger med sanktionerne. En besked, der er særlig for reglen, koster den en af Discords 6 regler, som den kun deler med regler, der har samme besked. |
| »**Sanktion**« | RaidProtect-sanktionen, der gives, når reglen blokerer en besked. En ny regel starter med en timeout på 10 minutter. »**Ingen, kun blokeret besked**« sanktionerer ikke. | Hvis flere regler blokerer den samme besked, gælder den tungeste sanktion.
| »**Eksempler**« | Beskeder, som reglen skal blokere, og andre, lignende, som den skal lade passere. Højst 10 på hver liste. |

Under reglens beskrivelse viser »**Kørsel**«, hvor den kører: »**Discord, regel «Beskeder»**« eller »**Ikke anvendt**« med årsagen (Discords 6 regler er fyldt op, for mange undtagelser, et mønster, som Discord ikke kan læse).

Når Discords 6 regler er fyldt op, går pladserne til de ældste regler. Listen viser det: deaktiver en regel, der kan vente, så går dens plads videre til den næste ved gemning. Hvis en overtaget regel ikke finder en plads, advarer skærmen om, at originalen slettes fra Discord uden at blive erstattet: gør plads til den, eller fjern den for at beholde originalen.

### Kontroller før gemning {#rules-checks}

Før gemning tester RaidProtect hver regel:

- dens eksempler afprøves igen ved hver ændring: den skal blokere de beskeder, der skal blokeres, og lade de andre passere;
- den afprøves på almindelige beskeder og brugernavne på flere sprog. Hvis den ville blokere en mærkbar del af dem, advarer RaidProtect dig med eksempler og nægter at gemme den over en vis grænse;
- en regel, der ville blokere alle beskeder, eller som allerede findes som dublet, afvises.

En regel, der skal rettes, forhindrer gemning: skærmen viser hvilken og hvorfor.

### Gem {#rules-save}

Dine ændringer venter, indtil du klikker på »**Gem**«: så sendes de til Discord på én gang. »**Kassér ændringerne**« vender tilbage til den senest gemte version. Automod-skærmen minder om ændringer, der ikke er gemt, og om hvem der har lavet dem.

:::warning
RaidProtect har brug for tilladelsen **Administrer server** for at oprette sine AutoMod-regler og **Sæt medlemmer på timeout** for at give timeouts.
:::

### Andre administratorers regler {#rules-adopt}

RaidProtect ændrer ikke ordregler, der er oprettet af en administrator eller en anden bot. De står under »**Andre administratorers regler**«.

Vælg en i »**Overtag en regel…**« for at styre den fra RaidProtect: den bliver én regel med sine ord, regex, undtagelser og besked, og originalen slettes, når RaidProtects regler er oprettet.

## 👤 Medlemsprofiler {#profile}

Reglerne under **Medlemsprofiler** opdager navne, der giver problemer: symboler, der får et navn øverst på medlemslisten, stiliserede bogstaver, andre alfabeter eller ord og regex efter eget valg. Medlemmet **sættes i karantæne af Discord**: så længe navnet matcher, kan vedkommende ikke skrive, reagere eller deltage i en talekanal. Karantænen ophæves, så snart medlemmet skifter navn.

Discord accepterer kun **én profilregel pr. server**, med højst 10 regex og 1.000 ord. RaidProtect samler alle dine profilregler i den, op til **10 regler**: »**Discords profilregel**« viser den brugte plads.

For at åbne dem skal du klikke på »**Konfigurer**« ved siden af »**Medlemsprofiler**« i Automod.

<Settings start="profileRules" />

### Tilføj en regel {#profile-add}

Vælg regeltype i menuen »**Tilføj en regel…**«:

| Type | Hvad reglen opdager |
| --- | --- |
| **Ordliste** | Navne, der indeholder et af ordene. Samme grænser og samme jokertegn som for [beskeder](#rules-add). |
| **Regex** | Navne, hvor en af regexerne finder et match. Højst 10, i Discords dialekt. |
| **Navne øverst på listen** | Navne, der starter med et symbol (`!`, `.`, `(`…) for at komme øverst på medlemslisten. |
| **Specialtegn i navnet** | Navne med stiliserede bogstaver (𝓐, Ⓐ, Ａ, ᴀ), som undslipper søgningen og filtrene. |
| **Tilladte alfabeter i navnet** | Navne skrevet med et andet alfabet end de valgte (latinsk, kyrillisk, græsk, hebraisk, arabisk, koreansk, japansk, kinesisk, thai, indisk). Tal, tegnsætning og emojis går altid igennem. |

De tre sidste er færdige regler, som RaidProtect vedligeholder på samme måde som dem for [beskeder](#rules-catalog).

### Fælles indstillinger {#profile-common}

Da Discord kun har én profilregel, gælder to indstillinger for alle dine profilregler:

| Indstilling | Effekt |
| --- | --- |
| »**Undtagne roller**« | Deres medlemmer sættes aldrig i karantæne på grund af deres navn. Højst 20 roller. |
| »**Omdøbningsrolle**« | Gives til medlemmer i karantæne og fjernes, så snart deres navn er rettet. Giv den tilladelsen **Skift kaldenavn**, så de selv kan rette deres navn. |

En profilregel kan ikke have egne undtagelser: indstil dem her.

:::warning
For at give omdøbningsrollen har RaidProtect brug for tilladelsen **Administrer roller**, og dens rolle skal ligge over omdøbningsrollen. Skærmen advarer, hvis noget mangler.
:::

### En regels indstillinger {#profile-settings}

Klik på en regel i »**Rediger en regel…**« for at indstille dens navn, begrundelse og eksempler. En ord- eller regexregel kan også give en »**Ekstra sanktion**« ud over karantænen, med begrundelsen som årsag. »**Ingen, kun karantæne**« sanktionerer ikke. De færdige regler sætter i karantæne, uden sanktion.

Profilreglerne gennemgår de samme [kontroller](#rules-checks) og den samme [gemning](#rules-save) som reglerne for beskeder.

### En administrators profilregel {#profile-adopt}

Hvis en administrator eller en anden bot allerede har oprettet serverens profilregel, optager den den eneste plads: dine regler kommer ikke ind, så længe den findes. Vælg den i »**Overtag reglen…**«: dens ord og regex bliver dine regler, dens undtagne roller flyttes til de fælles indstillinger, og originalen slettes ved gemning, lige før RaidProtects regel oprettes.

## 🔗 Andre servere {#servers}

Filteret **Andre servere** kontrollerer alt, der henviser til andre Discord-servere: **invitationer**, **videresendte beskeder**, **kanallinks** og **begivenhedslinks** samt de **servertags**, som dine medlemmer viser. Det blokerer vildt reklameri og konkurrerende eller ondsindede servere, uden at røre dine partnere.

### Hvordan virker det? {#servers-working}

Tre adfærd indstilles hver for sig, hver på en af disse tilstande:

- »**Deaktiveret**«: intet filtreres.
- »**Sortliste**«: serverne på listen afvises, de andre slipper igennem.
- »**Hvidliste**«: kun serverne på listen slipper igennem, alle de andre afvises.

| Adfærd | Hvad der sker, hvis den afvises |
|---|---|
| **Invitation** | Beskeden med invitationen slettes. Links med `ptb.` og `canary.` tæller også, og invitationer skjult i et embed, en komponent eller en videresendt besked læses, ligesom beskeder, der redigeres bagefter. |
| **Videresendt besked eller kanallink** | Beskeden, der er videresendt fra denne server, eller som indeholder et link til en af dens kanaler eller begivenheder, slettes. |
| **Vist servertag** | Medlemmet sættes i **karantæne** med [Jail-rollen](./sanctions.mdx#jail). Den ophæves, så snart vedkommende fjerner tagget. |

Din egen server slipper altid igennem, med en hvilken som helst af dens invitationer, og dit team (tilladelserne **Administrer server** eller **Administrer beskeder**) er aldrig målet. Invitationer og tags fra RaidProtects servere slipper også altid igennem.

### Indstilling {#servers-config}

1. Klik på »**Indstil**« ud for »**Andre servere**« i Automod.
2. Aktivér filteret med kontakten øverst til højre, og vælg derefter en tilstand for hver adfærd.

<Settings start="serverRefs" />

#### Venne- og gruppeinvitationer <span className="badge-premium">Premium</span> {#servers-private}

En venne- eller privatgruppeinvitation fører ikke til nogen server. Nederst på skærmen med [lister](#servers-lists) afgør vælgeren »**Venne- og gruppeinvitationer**« deres skæbne for sig, så snart tilstanden »**Invitation**« ikke står på »**Deaktiveret**«:

- »**Følg listen**« *(standard)*: de slipper igennem på sortliste og slettes på hvidliste.
- »**Altid tilladt**«: de accepteres, uanset listen.
- »**Altid slettet**«: de slettes, uanset listen.

Uden Premium følger de altid listen.

:::tip
Hvis du forlader skærmen for et filter, du har ændret uden at have aktiveret det, foreslår RaidProtect at aktivere det, før du går (»**Lad det være deaktiveret**« er forhåndsvalgt).
:::

### Sanktion {#servers-sanction}

Hver afvist besked slettes. I »**Sanktion for slettede beskeder**« kan du desuden vælge en sanktion for afsenderen eller »**Kun beskeden slettes**«. For en timeout, en mute, en jail eller en bandlysning vælger du også dens varighed.

Sanktionen anvendes højst én gang i minuttet pr. medlem: et medlem, der indsætter flere invitationer i træk, sanktioneres kun én gang.

Hvis [Discords AutoMod](./anti-spam.mdx#automod) allerede har blokeret beskeden, er der intet at slette: vi anvender kun vores sanktion, hvis den er tungere end Discords.

### Undtagelser {#servers-ignored}

Skærmen »**Undtagelser**« samler det, som filteret altid lader slippe igennem, højst 25 for hver vælger:

- »**Ignorerede kanaler og kategorier**«: for eksempel din kanal til partnerskaber. Ingen besked fra disse kanaler, deres tråde eller kanalerne i disse kategorier slettes eller sanktioneres. Opslagskanaler og fora kan også vælges.
- »**Ignorerede roller**«: ingen besked fra et medlem, der har en af disse roller, slettes eller sanktioneres.
- »**Ignorerede medlemmer**«: ingen besked fra disse medlemmer slettes eller sanktioneres. Praktisk for et medlem af dit team, der poster dine partneres invitationer uden at have tilladelsen Administrer beskeder.

Kontrollen af det viste **servertag** forbliver aktiv i ignorerede kanaler: den retter sig mod medlemmet, ikke den kanal, vedkommende skriver i.

### Serverlister {#servers-lists}

Listerne har deres egen skærm: klik på »**Indstil**« ud for »**Lister**« på filterets skærm. Den samler oppefra og ned sortlisten og dens to kontakter, hvidlisten og dens to kontakter og derefter [venne- og gruppeinvitationerne](#servers-private).

Hver liste har sin vælger, »**Sortliste**« og »**Hvidliste**«, med antallet af servere, den indeholder. En anden vælger viser resten af listen ud over 25 servere.

1. Vælg »**Tilføj servere**« i listens vælger.
2. Indsæt en eller flere stadig gyldige invitationer (fx `discord.gg/eksempel`), adskilt af kommaer, mellemrum eller linjeskift: hver servers navn og id læses ud af dem. Et id alene accepteres ikke. En ugyldig eller udløbet invitation meldes uden at blokere de andre.

En server, der allerede er på en liste, skifter blot liste. For at fjerne servere skal du vælge dem i listens vælger.

**Grænser:** 25 servere pr. liste, 50 pr. liste med [Premium](/da/premium). Uden Premium er den anden vælger nedtonet og viser de 25 ekstra pladser. En server, der går tilbage til gratis, beholder sine poster.

#### Listernes kontakter {#servers-switches}

Fire kontakter supplerer listerne uden at optage plads på dem. Hver læses som en post på sin liste: »**Medtag**« tilføjer den, »**Fjern**« fjerner den. Under sortlisten:

- »**18+-servere**«: afviser invitationer til en server, som Discord markerer 18+.
- »**Servere med under 1.000 medlemmer**«: afviser invitationer til de små servere.

Under hvidlisten:

- »**Verificerede servere**«: accepterer invitationer til en server, der er verificeret af Discord (mærker, udgivere, skabere), og Discords officielle servere, som Discord Town Hall og Discord Developers.
- »**Servere med over 10.000 medlemmer**«: accepterer invitationer til de store servere.

Sortlistens kontakter er kun til gavn, hvis »**Invitation**« står på sortliste, og hvidlistens kun, hvis den står på hvidliste (de verificerede servere gælder også for de andre adfærd, der er indstillet til hvidliste). En kontakt uden effekt angiver det under sit navn. Videresendte beskeder, kanallinks og tags bærer kun serverens id: medlemsgrænserne og 18+ gælder ikke for dem. Din server og RaidProtects servere slipper altid igennem.

Med [Premium](/da/premium) kan de to medlemsgrænser tilpasses: knappen »**Indstil**« erstatter »**Medtag**« og åbner et vindue, hvor du markerer kontakten og angiver antallet af medlemmer (op til 1.000.000). Lades den tom, får grænsen sin standardværdi, 1.000 for de små servere og 10.000 for de store.

:::tip
For kun at tillade dine partneres invitationer skal du sætte »**Invitation**« på »**Hvidliste**« og føje dine partnere til hvidlisten. En tom hvidliste afviser alle invitationer til andre servere.
:::

### Logs {#servers-logs}

Hver sanktion og hver karantæne noteres i dine [modereringslogs](./moderation.mdx#logs) med den berørte server og kanal. En besked, der er slettet uden sanktion (»**Kun beskeden slettes**«), noteres også. Sanktionerne vises i [sanktionshistorikken](./sanctions.mdx) med årsagerne »Invitation til en server afvist«, »Venne- eller gruppeinvitation afvist« (Premium), »Videresendt besked, kanal- eller begivenhedslink fra en server afvist« eller »Servertag afvist«.

## 📎 Filtypenavne {#files}

Filteret **Filtypenavne** sletter filer, hvis filtypenavn er afvist. Du kan blokere nogle filtypenavne (sortliste) eller kun tillade nogle (hvidliste), på hele serveren eller kanal for kanal. Dit team (tilladelserne **Administrer server** eller **Administrer beskeder**) er aldrig målet.

Filer i en videresendt besked tæller også, og en tråd følger reglerne for sin kanal.

### Indstilling {#files-config}

1. Klik på »**Indstil**« ud for »**Filer**« (filteret Filtypenavne) i Automod.
2. Aktivér filteret med kontakten øverst til højre.
3. Vælg en tilstand under »**Hele serveren**«: »**Deaktiveret**«, »**Sortliste**« eller »**Hvidliste**«.
4. Markér **grupper** (Programfiler, Billeder, Videoer, Lyd, Arkiver, Dokumenter) og/eller angiv andre filtypenavne adskilt af kommaer, for eksempel `exe, msi`. Punktummet er valgfrit. En regel accepterer højst 50 frit valgte filtypenavne ud over grupperne.

<Settings start="files" />

:::warning
En hvidliste uden filtypenavne accepterer ingen filer: enhver sendt fil slettes.
:::

### Regler pr. kanal og kategori {#files-channels}

I vælgeren »**Tilføj, rediger eller fjern en kanal**« skal du vælge »**Tilføj en kanal**« for at give en kanal, en tråd eller en kategori en regel, eller en kanal, der allerede er indstillet, for at ændre dens regel. For at fjerne en regel skal du vælge tilstanden »**Slet**«. En kategoriregel gælder for alle dens kanaler.

Reglerne lægges sammen, undtagen for et filtypenavn, der nævnes af flere regler: den **mest præcise** regel afgør (kanal, derefter kategori, derefter server). For eksempel slipper en `.exe`, der er tilladt i en kanal, igennem trods serverens sortliste. Et filtypenavn, som ingen regel nævner, passerer alle reglerne.

| | Gratis | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Regler pr. kanal** | 1 (den første kanal, der indstilles) | 20 kanaler eller kategorier |
| **Kategoriregel** | Nej | Ja |

Uden Premium bevares de overskydende regler, men de er inaktive.

### Korrupte filer {#files-disguised}

En fil, der er omdøbt for at udgive sig for at være et billede eller en video (en `.exe` omdøbt til `.png`), genkendes: Discord kan ikke læse den som et rigtigt billede. En hvidliste afviser den altid. Valgmuligheden »**Afvis altid korrupte filer**« sletter den også i alle kanaler, selv uden hvidliste.

### Sanktion {#files-sanction}

Hver afvist fil slettes sammen med sin besked. I »**Sanktion for slettede beskeder**« kan du desuden vælge en sanktion for afsenderen eller »**Kun beskeden slettes**«. Sanktionen anvendes højst én gang i minuttet pr. medlem.

Hver slettet besked noteres i dine [modereringslogs](./moderation.mdx#logs) med den berørte fil, kanal og filtypenavn. Sanktionerne vises i [sanktionshistorikken](./sanctions.mdx) med årsagen »Fil med en afvist filtypenavn«.

### Undtagelser {#files-ignored}

Klik på »**Rediger**« ud for »**Undtagelser**« nederst på skærmen for at vælge de roller og medlemmer, hvis filer altid slipper igennem, højst 25 for hver vælger. For en kanal er det bedre at give den [sin egen regel](#files-channels).

## 🛡️ Discords filtre {#discord}

**Discords filtre** er de tre filtre i Discords AutoMod, indstillet fra RaidProtect. Discord anvender dem selv: beskeden blokeres, før den sendes, og ingen ser den.

- **Omtale-spam**: blokerer en besked, der omtaler for mange medlemmer og roller på én gang.
- **Spam**: blokerer beskeder, som Discord genkender som spam. Discord afgør selv, hvad der er spam.
- **Markerede ord**: blokerer ordene på de lister, som Discord holder opdateret.

Du åbner dem ved at klikke på »**Indstil**« ud for »**Discords filtre**« i Automod og derefter vælge et filter. Hvert filter aktiveres med sin kontakt. Et filter, der aldrig er indstillet, starter deaktiveret.

:::warning
RaidProtect har brug for tilladelsen **Administrer server** for at oprette og ændre Discords AutoMod-regler.
:::

### Omtale-spam {#discord-mentions}

- »**Omtaler pr. besked**«: vælg højst 5, 10, 15, 20, 30 eller 50 omtaler pr. besked (20 som standard), eller klik på »**Tilpasset**« for et vilkårligt tal fra 1 til 50. Hvert medlem og hver rolle tæller én gang.
- »**Opdagelse af omtale-raids**«: Discord opdager også omtaler, der sendes i serie over flere beskeder. Den er aktiveret som standard.

### Markerede ord {#discord-words}

- »**Discords lister**«: markér de lister, der skal blokeres, »**Grove ord**«, »**Seksuelt indhold**« og »**Fornærmelser og skældsord**«. De to sidste er markeret som standard.
- »**Tilladte ord**«: ord, der aldrig blokeres, selv hvis de står på en liste. Ét ord pr. linje eller adskilt af kommaer, højst 60 tegn pr. ord og højst 1.000 ord. Discords jokertegn `*` accepteres.
- »**Mest blokerede ord**« <span className="badge-premium">Premium</span>: de 20 ord på Discords lister, der har blokeret flest beskeder de seneste 30 dage. Vælg dem i »**Tillad**« for at føje dem til dine tilladte ord. RaidProtect gemmer kun ordet, aldrig beskeden.

### Fælles indstillinger {#discord-common}

Hvert filter har sine egne indstillinger:

| Indstilling | Effekt |
|---|---|
| »**Undtagelser**« | De roller (højst 20) og kanaler eller kategorier (højst 25), som filteret lader passere. En kategori dækker alle sine kanaler. Discord tillader ikke at undtage et enkelt medlem. |
| »**Besked til afsenderen**« | Den besked, som Discord viser til afsenderen af den blokerede besked. Lad feltet stå tomt for ikke at vise nogen. |
| »**Alarmkanal**« | Kanalen, hvor Discord poster en alarm med den blokerede besked. Uden kanal ingen alarm. |
| »**Sanktion**« | RaidProtect-sanktionen, der gives, når Discord blokerer en besked: advarsel, timeout (som standard 10 minutter), mute, jail, udsmidning, softban eller bandlysning. »**Ingen, kun blokeret besked**« sanktionerer ikke. |

Ændringerne sendes til Discord, når du gemmer.

### Regler, der allerede er oprettet i Discord {#discord-existing}

Discord accepterer kun ét filter af hver type pr. server. Hvis du allerede har indstillet et i serverens indstillinger, overtager RaidProtect det med dets indstillinger og navn: det ændrer det, men erstatter det aldrig.

## Ofte stillede spørgsmål {#faq}

### Kan mine partnere stadig dele deres invitation?

Ja. Føj dem til hvidlisten i filteret Andre servere, eller lad dem stå uden for sortlisten. Du kan også [ignorere kanalen](#servers-ignored), hvor du udgiver dine partnerskaber.

### Hvad sker der, når et medlem fjerner det afviste tag?

Vedkommendes karantæne ophæves automatisk.

### Bliver moderatorerne filtreret?

Nej. Medlemmer med tilladelsen Administrer server eller Administrer beskeder er aldrig målet for filteret Andre servere.
