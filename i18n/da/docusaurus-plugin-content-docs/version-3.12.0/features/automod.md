---
title: Automod
description: "RaidProtects Automod indstiller filtrene i Discords AutoMod (omtale-spam, spam, markerede ord) og fjerner automatisk svindelbilleder, filer med afviste filtypenavne og henvisninger til andre Discord-servere: invitationer, videresendte beskeder, kanal- eller begivenhedslinks og servertags."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtects **Automod** samler de filtre, der automatisk fjerner uønsket indhold, så snart det bliver postet. Hvert filter har sin egen sanktion for beskedens afsender.

Filtrene vises i rækkefølgen Filer, Billeder og derefter Andre servere.

Sådan åbner du den:

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Beskyttelse**«.
3. Klik på »**Indstil**« ud for »**Automod**«.

<Settings start="automod" />

:::tip
Så længe et filter er deaktiveret, minder bunden af dets skærm om det: »**Filteret er deaktiveret**: reglerne ovenfor gælder ikke« med en knap »**Aktivér**«.
:::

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

## 🖼️ Svindelbilleder {#images}

Filteret **Billeder** sletter kendte svindelbilleder (kryptosvindel, falske giveaways, falske casinoreklamer) og sanktionerer deres afsender. Det er **aktivt som standard**, uden at du skal indstille noget.

Alle detaljer, sanktionen og billedkataloget findes på siden [Svindelbilleder](./scam-images.md).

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

## Ofte stillede spørgsmål {#faq}

### Kan mine partnere stadig dele deres invitation?

Ja. Føj dem til hvidlisten i filteret Andre servere, eller lad dem stå uden for sortlisten. Du kan også [ignorere kanalen](#servers-ignored), hvor du udgiver dine partnerskaber.

### Hvad sker der, når et medlem fjerner det afviste tag?

Vedkommendes karantæne ophæves automatisk.

### Bliver moderatorerne filtreret?

Nej. Medlemmer med tilladelsen Administrer server eller Administrer beskeder er aldrig målet for filteret Andre servere.
