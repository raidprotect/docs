---
title: "Discord-captcha: verificér nye medlemmer"
heading: "Captcha: verificér nye medlemmer"
sidebar_label: Captcha (verificering)
description: "Sæt en captcha ved indgangen til din Discord-server: hvert nyt medlem beviser, at det er et menneske, og raids og selfbots holdes ude."
keywords: ["verificering", "verificér medlemmer", "menneske eller bot", "bots der joiner", "selfbots", "anti-bot"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Raids](/learn/discord-raid) og [selfbots](/learn/self-bot) sender automatiske konti ind på din Discord-server. RaidProtects **captcha** stopper dem ved indgangen: hvert nyt medlem skal løse et lille puslespil, før det får adgang til dine kanaler. Den er valgfri, og du vælger selv, hvornår den skal kræves: ved hver ankomst, kun under et raid eller også for mistænkelige konti.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Hvad den bruges til:** lade mennesker komme ind og blokere automatiske konti, før de sender deres første besked.
- <BotIcon name="Time" />**Som standard:** når den er aktiveret, gælder den ved hver ankomst med 3 forsøg og 30 sekunder til at løse puslespillet.
- <BotIcon name="Settings" />**Hvor du indstiller den:** <SettingsPath to={['Ankomster', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Hvordan virker captchaen? {#working}

Et raid bygger næsten altid på engangskonti, der oprettes i serie og alle tilslutter sig på få sekunder. Et menneske løser et lille puslespil uden besvær. Et script kan det ikke eller bliver opdaget. Captchaen stopper derfor disse konti, **før** de kan skrive en eneste besked.

Den bygger på en rolle **@Ikke verificeret** og en kanal **#verificering**. Når en bruger tilslutter sig din server:

1. **Brugeren venter ved indgangen.** Vi giver brugeren rollen **@Ikke verificeret**, som kun giver adgang til kanalen **#verificering**. Brugeren bliver nævnt dér, og omtalen slettes derefter: på den måde finder brugeren kanalen.
2. **Brugeren tager prøven.** Brugeren klikker på knappen »**Verificér**« i beskeden »**Verificeringssystem**« og løser et puslespil i [RaidProtects Activity](#activity) uden at forlade Discord. Hvis du har valgt [taltastaturet i Discord](#keypad), skriver brugeren i stedet en kode, der vises i et billede.
3. **Ved succes kommer brugeren ind.** Rollen **@Ikke verificeret** fjernes, og medlemmet får adgang til serveren. Medlemmet får da sine [automatiske roller](./onboarding.md#autorole) og sin [velkomstbesked](./onboarding.md#welcome-message).
4. **Hvis forsøgene er brugt op, bliver brugeren sanktioneret.** Efter [din indstilling](#difficulty) bliver brugeren smidt ud, sat i jail eller blokeret i nogle minutter, før et nyt forsøg er muligt. Et [andet nederlag på under 24 timer](#lock) låser captchaen i 24 timer.

**Et medlem, der ikke prøver captchaen, bliver ikke smidt ud som standard.** Medlemmet bliver på serveren uden adgang, indtil det er verificeret. Du kan indstille en [frist før udsmidning](#timeout).

**Beskeden »Verificeringssystem«** er den samme for alle nye medlemmer, og ingen kan skrive i **#verificering**. Knappen »**Oversæt**« oversætter den til medlemmets sprog. Hvis beskeden slettes, sender RaidProtect den selv igen ved næste ankomst, når captcha-skærmen åbnes, eller med `/display`.

**I logs** noteres hver ankomst med kontoens oprettelsesdato, og det samme gælder bestået, fejlet og udløbet frist. Loggen for en bestået prøve angiver, hvilken prøve der blev taget (»**Activity-puslespil**«, »**Tastatur i Discord**« eller »**Indtastet kode**«), og hvor lang tid det tog.

:::warning
RaidProtect indstiller selv tilladelserne for rollen **@Ikke verificeret**. Du kan omdøbe rollen og kanalen, men slet dem ikke. RaidProtect har brug for tilladelserne `KICK_MEMBERS` og `MANAGE_ROLES` og skal stå over rollen **@Ikke verificeret**.
:::

### Puslespillet i Activity {#activity}

Knappen »**Verificér**« åbner **RaidProtects Activity**: medlemmet løser et lille puslespil direkte i Discord, både på computer og mobil, i din servers farver og med kanallinks fra din [Onboarding](../guides/onboarding.md). På en [Premium](/premium)-server med et ikon vises det i stedet for RaidProtect-logoet. Når medlemmet er verificeret, opdager det sit [velkomstkort](./onboarding.md#welcome-message) der.

Activity trækker tilfældigt en af sine to prøver blandt dem, der er markeret under [Sværhedsgrad](#difficulty):

- **Træk brikken:** medlemmet trækker logoet (eller din servers ikon) hen til dets plads.
- **Forbind prikkerne:** medlemmet tegner en streg, der forbinder prikkerne i rækkefølge (fra 1 til 4, for eksempel), uden at løfte fingeren.

Under et raid, eller for et medlem, der lige har fejlet, kan Activity give en mere krævende prøve. Hver prøve kontrollerer også medlemmets bevægelse: en for perfekt streg, en afspillet eller en, der er lavet af et script, bliver opdaget, selv når brikken ender det rigtige sted.

<details>
<summary>Alle tilfælde: puslespil fejlet, robot, gennemgang af teamet, samtykke afvist</summary>

- **Puslespil fejlet:** hver fejl bruger ét forsøg, og den fastsatte sanktion rammer, når forsøgene er brugt op. Activity meddeler først medlemmet udfaldet, og derefter anvendes sanktionen.
- **Bestået:** medlemmet bliver verificeret, når det forlader succesvisningen. Hvis medlemmet i mellemtiden klikker på »**Verificér**«, anvendes godkendelsen med det samme i stedet for at Activity starter igen.
- **Robot:** en captcha, der er løst af en automat, sanktioneres med det samme, som når forsøgene er brugt op: udsmidning, jail eller blokering efter din indstilling.
- **Gennemgang af dit team:** i tvivlstilfælde forbliver medlemmet blokeret ved indgangen uden en frist, der løber, og dit team modtager en automatisk captcharapport. Den kommer i kanalen for [anmeldelser](./reports.md), ellers i [captchaens logs](#logs), ellers i serverens logs. Når rapporten er taget i behandling, tilbyder den »**Slip ind**«, »**Knyt til et andet medlem**« (med [Identity Update](#activity-alts)) og »**Afvis**«, som anvender din handling ved fejlet captcha (udsmidning, jail eller blokering): sanktionsmenuen vises ikke her.
- **Jail efter brugte forsøg:** dette jail har ingen varighed og åbner også en gennemgangsrapport. »**Slip ind**« ophæver jail og verificerer medlemmet; ellers kan du sanktionere medlemmet.
- **Samtykke afvist:** hvis [samtykketrinnet](#consent) vises, og medlemmet afviser, at medlemmets enhed verificeres, rammes medlemmet af handlingen ved fejl, som efter brugte forsøg (udsmidning, jail eller blokering).

</details>

### Hvis Activity ikke åbner {#fallback}

På nogle enheder starter Activity ikke. Efter nogle sekunder får medlemmet så en knap, »**Verificér i browseren**«: den samme verificering åbner i medlemmets browser, hvor medlemmet logger ind med Discord. Linket går gennem Discords proxy, så RaidProtect ikke ser medlemmets IP-adresse der heller. Hvis siden heller ikke åbner, sender et nyt klik på »**Verificér**« det samme link igen.

### Taltastaturet i Discord {#keypad}

Nogle medlemmer tøver med at åbne en Activity, fordi de tror, det er svindel. Du kan i stedet tilbyde dem en kode, der skrives på et tastatur i en Discord-besked: i vælgeren »**[Tilstand](#display-mode)**« skal du vælge »**Taltastatur i Discord (frarådes)**«.

- Knappen »**Verificér**« sender medlemmet et billede med en kode på 5 tegn (cifre og bogstaver fra A til F) og et tastatur med 16 taster, der blandes ved hver captcha, som en flygtig besked. »**Slet**« nulstiller indtastningen.
- Koden bedømmes, når den er komplet. En forkert kode koster et forsøg, med de samme [forsøg og den samme handling ved fejl](#difficulty) som puslespillet.
- Når captchaen er bestået, kan medlemmet se, hvor lang tid der går, før det får adgang til serveren (cirka femten sekunder), og kan klikke på »**Modtag notifikationer om sanktioner**« for at føje RaidProtect til sin konto: medlemmet bliver så underrettet om en sanktion, selv efter at have forladt serveren.
- Beskeden »**Verificeringssystem**« forbliver den samme, og [teamets test](#test-mode) viser tastaturet: kun resultatet vises, intet anvendes.

:::warning Hvorfor frarådes det?
Tastaturet opdager ikke alternative konti, og en robot løser det lettere end Activity. Captcha-skærmen minder om det under tilstanden. Behold Activity, medmindre dine medlemmer virkelig afviser den.
:::

Hvis du skifter fra Activity til tastaturet eller omvendt, bliver captchabeskeden stående. [Activityens samtykke](#consent) gælder ikke for tastaturet: dets vælger forsvinder fra skærmen.

### Privatliv: ingen IP-adresse {#privacy}

RaidProtect henter ikke IP-adressen på de medlemmer, der tager captchaen, og Activity viser det selv for medlemmet.

For at finde automater og alternative konti kontrollerer Activity medlemmets enhed. Det, vi aflæser, bruges til at genkende en enhed, der allerede er set, ikke til at vide, hvem der bruger den. Trinnet, der informerer medlemmet og beder om dets samtykke, indstilles med [samtykket](#consent).

<details>
<summary>Hvad RaidProtect registrerer, og hvad det ikke registrerer</summary>

- **I Discord, uden eksternt websted:** Activity åbner i Discord, og dens udvekslinger går gennem Discords proxy, som ikke giver os medlemmets IP-adresse. Vi ser den aldrig, så vi kan hverken gemme eller sammenligne den. Det gælder også for [verificering i browseren](#fallback). Selve botten modtager den heller ikke: Discord giver den ikke til nogen bot.
- **Dit team ser kun resultatet:** bestået, ikke bestået, gennemgang eller link til alternative konti, aldrig enhedens egenskaber.

</details>

Et medlem kan bede om at få sine verificeringsdata slettet ved at skrive til [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Medlemmet tager så captchaen igen, og sanktionerne bliver stående.

For at forstå de forskellige måder at verificere medlemmer på kan du læse vores artikel om [captcha og verificering på Discord](/learn/captcha-discord).

### Alternative konti fundet af captchaen <span className="badge-experiment">Eksperiment</span> {#activity-alts}

Med [Identity Update](./alt-accounts.md) finder Activity også nye medlemmer, der sandsynligvis styres af samme person som et medlem af din server:

<details>
<summary>Sikkert link, sandsynligt link, link ikke anvendt: hvad der sker i hvert tilfælde</summary>

- **Sikkert link:** kontiene bliver linket automatisk i [`/alt`](./alt-accounts.md#alt). Captchaens logs markerer det med »**Fjern link**« og »**Behold linket**« i kontoens menu »...«. Hvis gruppen sanktioneres, eller hvis [Én konto pr. person](./alt-accounts.md#single-account) tilbageholder dens sekundære konti, får det nye medlem gruppens sanktion eller sættes i karantæne.
- **Sandsynligt link:** hvis [Én konto pr. person](./alt-accounts.md#single-account) er aktiv, kommer medlemmet til gennemgang. »**Knyt til et andet medlem**« linker dem i `/alt` og lukker medlemmet ind; hvis ingen konto er fundet, beder et vindue dig om at vælge medlemmet (»**Konto, der allerede er på serveren**«). Ellers kommer medlemmet ind, og dit team modtager en [advarsel om alternative konti](./alt-accounts.md#alerts): hver sandsynlig konto har sin egen linje med »**Link**« og »**Behold uden link**« i dens menu »...«. Et valg afgør linjen og nævner, hvem der gjorde det; advarslen er behandlet, når alle dens linjer er det.
- **Sikkert link ikke anvendt:** intet bliver linket automatisk, hvis en konto i gruppen tilhører serverens team, hvis det nye medlem er knyttet til flere `/alt`-grupper, eller hvis de to konti allerede hver har sin gruppe (to grupper bliver aldrig slået sammen automatisk). Linket bliver så foreslået dig på samme måde.

</details>

Du får kun vist kontiene fra din server: der siges intet om andre servere. Den sikkerhed, hvorfra teamet får en advarsel, og den, hvorfra captchaen linker af sig selv, indstilles i [advarsler om alternative konti](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

**Identity Update** er et eksperiment, der kun er for <PremiumTag />-servere.

</ExperimentCard>

## <BotIcon name="Settings" />Hvordan indstiller jeg captchaen? {#config}

1. Brug [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ud for »**Captcha**«.
4. Vælg den kanal, hvor captchaerne skal gennemføres, eller brug knappen »**Opret en til mig**«.
5. Klik på »**Aktivér**«. Rollen **@Ikke verificeret** oprettes, og dens tilladelser sættes i alle kanaler.

Captchaen starter med udløsningen **Altid**, 3 forsøg, 30 sekunder til at løse puslespillet og uden frist før udsmidning. Derefter ændrer du hver indstilling på samme skærm. Afsnittene nedenfor følger den oppefra og ned.

<Settings start="captcha" />

### Tilstand {#display-mode}

<SettingsPath to={['Ankomster', 'Captcha', 'Tilstand']} />

Vælgeren »**Tilstand**« tænder eller slukker captchaen:

| Valg | Virkning |
|---|---|
| »**Aktiveret**« | Beskeden »**Verificeringssystem**« sendes i kanalen, og nye medlemmer tager captchaen efter dens [udløsning](#trigger). |
| »**Taltastatur i Discord (frarådes)**« | Som »**Aktiveret**«, men prøven er en kode, der skal skrives på et [tastatur i Discord](#keypad), uden Activity. |
| »**Deaktiveret**« | Ingen verificering mere: nye medlemmer får direkte adgang til serveren. Din konfiguration bliver gemt. |
| »**Slet**« | Sletter konfigurationen og verificeringsrollen. RaidProtect beder dig om en bekræftelse. |

:::tip
Hvis captchaen skal være diskret uden for raids, så indstil hellere dens [udløsning](#trigger) til **Automatisk** end at deaktivere den.
:::

### Udløsning {#trigger}

<SettingsPath to={['Ankomster', 'Captcha', 'Udløsning']} />

Vælgeren »**Udløsning**« bestemmer, hvornår nye medlemmer tager captchaen:

| Udløsning | Hvornår captchaen gælder |
|---|---|
| **Altid**, som standard | Ved hver ankomst, uden betingelser. |
| **Automatisk** | Kun under et raid eller et højt DISCON-niveau. De øvrige nye medlemmer kommer direkte ind. |
| **Intelligent** | Som Automatisk, plus konti, der ser mistænkelige ud. |

Med **Automatisk** gælder captchaen under et raid kun, hvis [Auto RaidMode](./raid-mode.md#action) er indstillet til »**Send til captcha**« eller »**Captcha på pause under raidet**«, og under en [DISCON](./discon.md)-advarsel fra niveau 3.

Udløsningen **Intelligent** vurderer hvert nyt medlems profil. Et medlem, der er godkendt manuelt af dit team, regnes aldrig som mistænkeligt.

### Kanal og rolle {#channel}

- **Verificeringskanal:** knappen »**Rediger**« ændrer den kanal, hvor beskeden »**Verificeringssystem**« sendes. Et advarselsikon vises der, når kanalen har et problem, se [skærmens advarsler](#alerts). Den samme skærm vælger også kanalen til [captchaens logs](#logs).
- **Rolle for medlemmer under verificering:** rollen **@Ikke verificeret**, der oprettes ved aktiveringen. Den kan ikke ændres fra skærmen, men du kan omdøbe den i serverindstillingerne.

### Sværhedsgrad {#difficulty}

<SettingsPath to={['Ankomster', 'Captcha', 'Sværhedsgrad']} />

Klik på »**Rediger**« ud for linjen »**Sværhedsgrad**«, som opsummerer disse indstillinger, for at ændre dem i et vindue.

<SettingsModal name="captchaDifficulty" />

| Indstilling | Værdier | Som standard |
|---|---|---|
| »**Forsøg**« | fra 1 til 10 forsøg | 3 forsøg |
| »**Forsøg brugt op**« | »**Forsøg brugt op: Smid ud**«, »**Forsøg brugt op: Jail**« eller »**Forsøg brugt op: Bloker i 10 min**« | Smid ud |
| »**Løsningstid**« | Deaktiveret, 15, 30 eller 45 sekunder, 1, 2, 3 eller 5 minutter: den tid, der er til at løse puslespillet, regnet fra den første prøve | 30 sekunder |
| »**Foreslåede prøver**« | »**Puslespil**« (træk brikken hen til dens plads) og »**Forbind prikkerne**«, mindst én: hver ny prøve trækkes tilfældigt blandt de markerede. Kun med Activity | Begge |

Når forsøgene er brugt op:

- »**Forsøg brugt op: Smid ud**« får medlemmet til at forlade serveren.
- »**Forsøg brugt op: Jail**« sætter medlemmet i [jail](./sanctions.mdx#jail). Det kræver en Jail-rolle, indstillet under fanen »**Moderering**« > »**Sanktioner**«.
- »**Forsøg brugt op: Bloker i 10 min**« lader medlemmet blive på serveren: det venter 10 minutter og prøver derefter igen med nye forsøg.

I alle tre tilfælde udløser en anden runde med brugte forsøg på under 24 timer [24-timerslåsen](#lock).

:::tip Eksempel på indstilling
På en community-server, der er åben for alle, skal du beholde udløsningen **Altid**, 3 forsøg og 30 sekunder med »**Forsøg brugt op: Bloker i 10 min**«: et rigtigt medlem, der fejler, prøver hurtigt igen, mens et script spilder sin tid. På en mere lukket server, hvor man mest kommer ind via invitation, er udløsningen **Automatisk** bedre: captchaen gælder kun under et raid eller en høj DISCON-advarsel, afhængigt af [Auto RaidMode](./raid-mode.md#action).
:::

### Påmindelse til ikke-verificerede <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Et medlem, der ikke har løst captchaen, glemmer den ofte. RaidProtect minder om den: på de valgte dage nævner den rollen **@Ikke verificeret** i captchaens kanal og sletter derefter sin besked et til to sekunder senere. Hvert medlem, der ikke har løst den, får en notifikation, der fører tilbage til captchaen, uden at kanalen beholder et spor.

I <SettingsPath to={['Ankomster', 'Captcha', 'Påmindelse til ikke-verificerede']} /> skal du klikke på »**Påmindelse**« for at indstille den i et vindue:

| Indstilling | Værdier |
|---|---|
| »**Hyppighed**« | »**Hver dag**« eller hver 2. til 7. dag |
| »**Tidsrum, i serverens tidszone**« | et tidsrum på 3 timer, fra »**Mellem kl. 0 og 3**« til »**Mellem kl. 21 og 0**« |
| »**Undtagen disse dage**« | de ugedage, hvor påmindelsen ikke sendes, for eksempel weekenden |

Afsendelsestidspunktet ændres hver dag inden for tidsrummet efter [serverens tidszone](./transparency.md#recap-schedule). Der sendes intet, hvis intet medlem har rollen **@Ikke verificeret**. Hvis RaidProtect ikke kan skrive i captchaens kanal, viser linjen »**Påmindelse til ikke-verificerede**« en advarsel og nævner de manglende tilladelser.

</PremiumCard>

### 24-timerslås ved den anden fejl {#lock}

Hver runde med brugte forsøg noteres på medlemmet, også selv om medlemmet forlader serveren bagefter. Et medlem, der går efter et mislykket forsøg, tælles også med. Et **andet nederlag på under 24 timer** låser captchaen i 24 timer: medlemmet kan ikke prøve igen, heller ikke ved at forlade serveren og komme tilbage.

- Med handlingen »**Bloker**« forlænges blokeringen til låsen udløber, og fejl-loggen angiver det.
- At bestå captchaen fjerner låsen.
- Der er intet at indstille: låsen gælder på hver server, der bruger captchaen, og kun for den server.

### Frist før udsmidning {#timeout}

<SettingsPath to={['Ankomster', 'Captcha', 'Frist før udsmidning']} />

Fristen regnes fra medlemmets ankomst: hvis medlemmet ikke er verificeret i tide, rammes det af din handling ved fejl (udsmidning, jail eller blokering). Fristen bevares, selv om botten genstarter.

Vælg »**Deaktiveret**« (standard), 5, 15 eller 30 minutter, 1 time eller en »**Tilpasset værdi**« fra 30 sekunder til 1 time, op til 24 timer med <PremiumTag />. En frist på 15 til 30 minutter giver et rigtigt medlem tid til at vende tilbage til Discord og tage captchaen, og sorterer de konti fra, der aldrig kommer tilbage.

:::warning
Når fristen er deaktiveret, bliver ikke-verificerede konti på serveren og kan skrive til dine medlemmer i DM. Indstil en frist, eller luk DM'er med [Lukning af DM](./dm-lock.mdx). Ud over 15 minutter beder skærmen dig også om at aktivere Lukning af DM: i hele den frist bliver ikke-verificerede konti på serveren.
:::

### Activityens samtykke {#consent}

<SettingsPath to={['Ankomster', 'Captcha', 'Activityens samtykke']} />

Før puslespillet kan Activity vise et trin, der informerer medlemmet om de indsamlede data og beder om dets samtykke. Vælgeren »**Activityens samtykke**« bestemmer, hvem det vises for:

| Valg | Hvem trinnet vises for |
|---|---|
| »**Medlemmer i EØS**«, som standard | Medlemmer i Det Europæiske Økonomiske Samarbejdsområde og medlemmer, hvis land er ukendt, som behandles som medlemmer i EØS. |
| »**Alle**« | Alle medlemmer, uanset deres land. |

Et medlem, der afviser, rammes af din handling ved fejl, som efter brugte forsøg.

### Logs {#logs}

Hvis din server er populær, kan captchaens logs fylde din primære logkanal. For at sende dem til en anden kanal skal du åbne <SettingsPath to={['Ankomster', 'Captcha', 'Verificeringskanal']} />, klikke på »**Rediger**« og vælge en kanal i »**Captcha-logs**« under verificeringskanalen. Uden valgt kanal går de til serverens logkanal. Du finder også denne indstilling under fanen »**Værktøjer**« > »**RaidProtect-logs**« på linjen »**Captcha**«.

Captchaens kanal kan ikke modtage logs, fordi ikke-verificerede medlemmer har adgang til den: RaidProtect afviser at vælge den som logkanal og afviser en kanal, der modtager logs, som captchakanal.

### Advarsler på Captcha-skærmen {#alerts}

RaidProtect finder selv problemer med tilladelser, en verificeringskanal, der er usynlig i Discords [onboarding](../guides/onboarding.md), og lækager fra rollen **@Ikke verificeret**. Captcha-skærmen viser dem i bokse og foreslår at rette dem:

<details>
<summary>De fire mulige advarsler og hvordan du løser dem</summary>

- **Kanal usynlig ved ankomst:** verificeringskanalen findes ikke blandt standardkanalerne i Discords Onboarding. Klik på »**Flyt til** _kategori_« eller »**Opret en ny kategori**«, så vi retter det, eller følg [guiden til Onboarding](../guides/onboarding.md).
- **Lækager fra rollen @Ikke verificeret:** roller, der gives af Discords Onboarding samtidig med **@Ikke verificeret**, omgår verificeringen, rollen **@Ikke verificeret** har tilladelser, `@everyone` har tilladelsen `ADMINISTRATOR`, eller kanaler er stadig synlige for medlemmer under verificering (eller i jail). Knappen »**Ret**« lukker de berørte kanaler. Hvis det er tilsigtet, holder »**Markér som OK**« advarslen slukket, ligesom undtagelserne i [auditten](./audit.md#ignore).
- **Verifikationsniveau Høj:** dette Discord-niveau får medlemmer til at vente 10 minutter, før de kan skrive. Captchaen filtrerer allerede indgangen: det anbefalede niveau med captcha er **Middel**.
- **Manglende tilladelser:** RaidProtect har brug for `KICK_MEMBERS` og `MANAGE_ROLES`.

</details>

Når problemet er løst, skal du klikke på »**Opdatér**«.

### Test captchaen {#test-mode}

Der er intet at aktivere: et allerede verificeret medlem af dit team (ejeren eller et medlem med tilladelsen **Administrator** eller **Administrer server**) kan altid klikke på »**Verificér**« for at tage captchaen igen. Forsøgene og løsningstiden gælder som for et nyt medlem. Intet anvendes: captchaens log (»**Teamets test**«) fortæller, hvad der ville være gjort.

Knappen »**Test captchaen**« øverst på Captcha-skærmen åbner også Activity på samme måde (samme tilladelse kræves), også før en verificeringskanal er valgt.

## <BotIcon name="Role" />Giv en rolle efter captchaen {#autorole}

<Anchor id="additional-features" />Når captchaen er aktiv, gives de [automatiske roller](./onboarding.md#autorole) efter en bestået verificering. De indstilles i <SettingsPath to={['Ankomster', 'Automatiske roller']} /> og ikke længere i captchaen. Du kan vælge flere, og din tidligere indstilling er overtaget automatisk.

Sæt den rolle derind, der åbner dine kanaler. Hvis dine kanaler er forbeholdt den rolle, ser en konto, der ikke er verificeret, dem ikke.

## <BotIcon name="User" />Send et medlem tilbage til captchaen {#reverify}

Virker en konto mistænkelig efter sin ankomst, eller kom den ind, før du aktiverede captchaen? Send den tilbage til captchaen:

<Command name="/reverify (member) [reason]" />

Du kan også højreklikke på medlemmet: **Apps** → **Send til captcha**.

Medlemmet mister sine roller, får **@Ikke verificeret** og gennemgår verificeringen som et nyt medlem. Hvis medlemmet består, får det sine roller tilbage. Hvis medlemmet fejler, gælder din regel ved fejl (udsmidning, jail eller blokering) samt [fristen før udsmidning](#timeout). Tilbagesendelsen registreres i medlemmets sagsmappe som en sanktion, »**Sendt til captcha igen**«.

RaidProtect har brug for tilladelserne **Administrer roller** og **Smid medlemmer ud**. Tilbagesendelsen afvises for:

- serverens ejer.
- et medlem, hvis højeste rolle er på niveau med eller over din.
- et medlem, der allerede er under verificering.
- et medlem i jail: ophæv først medlemmets jail, for ellers ville en bestået captcha give medlemmet den adgang tilbage, som jail fratager det.

## <BotIcon name="Key" />Lad et medlem komme ind uden captcha {#bypass}

Skal en partner, en gæst eller en moderator, du lige har ansat, ind uden at vente? Fritag vedkommende for captchaen:

<Command name="/bypass captcha [user]" />

Erstat `[user]` med brugerens [id](../guides/id.mdx). Brugeren har 10 minutter til at tilslutte sig serveren uden at løse captchaen: giv besked. Hvis brugeren allerede er på serveren, løses captchaen automatisk. Uden bruger viser kommandoen listen over de brugere, der er fritaget lige nu.

## <BotIcon name="AntiraidWhite" />Brug captchaen sammen med anti-raid {#raid}

Captchaen arbejder sammen med de øvrige beskyttelser af ankomster:
- **[Auto RaidMode](./raid-mode.md#action):** med handlingen »**Send til captcha**« tager nye medlemmer i en bølge captchaen i stedet for at blive smidt ud. Med »**Captcha på pause under raidet**« venter de foran captchaen og tager den efter bølgen.
- **[Minimumsalder for konto](./onboarding.md#minage):** handlingen »**Hold tilbage ved indgangen**« holder en for ny konto tilbage ved en captcha, som den først kan løse, når alderen er nået.
- **[DISCON](./discon.md#captcha):** fra niveau 4 aktiveres captchaen, hvis den er indstillet, også selvom du havde deaktiveret den. Fra niveau 3 gælder den for alle nye medlemmer, uanset dens udløsning.

## Ofte stillede spørgsmål {#faq}

### Hvordan sætter jeg en captcha på min Discord-server?

Tilføj RaidProtect til din server, kør derefter `/settings`, åbn fanen »**Ankomster**«, og klik på »**Indstil**« ud for »**Captcha**«. Vælg en verificeringskanal, eller lad RaidProtect oprette en, og klik derefter på »**Aktivér**«. Rollen **@Ikke verificeret** og dens tilladelser oprettes for dig.

### Er RaidProtects captcha gratis?

Ja. [Premium](/premium) tilføjer valgmuligheder: [påmindelsen til ikke-verificerede](#reminder), en [frist før udsmidning](#timeout) på op til 24 timer og din servers ikon i Activity.

### Hvorfor ser nye medlemmer ikke verificeringskanalen?

Tjek, at kanalen er en af standardkanalerne i Discords onboarding. Hvis den ikke er det, viser captcha-skærmen en [advarsel](#alerts) og foreslår at flytte den til en kategori eller oprette en. Du kan også følge [guiden til onboarding](../guides/onboarding.md).

### Henter captchaen medlemmernes IP-adresse?

Nej. Activity åbnes i Discord og går gennem Discords proxy, som ikke giver os IP-adressen. Det gælder også verificeringen i browseren. Se [Privatliv](#privacy).

### Hvordan får jeg et medlem, der allerede er på serveren, til at tage captchaen?

Brug `/reverify (user)` eller et højreklik på medlemmet og derefter **Apps** → **Send til captcha**. Medlemmet mister sine roller under verificeringen og får dem tilbage, hvis det består.

### Hvor lang tid har man til at løse captchaen?

Medlemmet har som standard 3 forsøg (1 til 10) og som standard 30 sekunder til at løse puslespillet (kan deaktiveres, op til 5 minutter), regnet fra den første prøve. Der bruges som standard ingen frist før udsmidning, men du kan indstille en på op til 1 time (24 timer med [Premium](/premium)).

### Hvad sker der, hvis et medlem ikke består captchaen?

Når forsøgene er brugt op, bliver medlemmet smidt ud af serveren, eller sat i jail eller blokeret i 10 minutter, før det kan prøve igen, hvis du har valgt det. Hvis medlemmet fejler en anden gang på under 24 timer, låses captchaen i 24 timer, og medlemmet kan ikke prøve igen, heller ikke ved at forlade serveren og komme tilbage. En bestået verificering fjerner låsen. Se [24-timerslåsen](#lock).

### Bliver ikke-verificerede medlemmer smidt ud automatisk?

Ikke på en ny captcha: fristen før udsmidning er deaktiveret som standard. Ikke-verificerede medlemmer bliver på serveren uden adgang til kanalerne. Indstil en frist før udsmidning, eller luk serverens DM'er, så de ikke skriver privat til dine medlemmer. Med Premium minder [påmindelsen til ikke-verificerede](#reminder) dem om at blive verificeret.

### Og hvis et medlem ikke kan åbne Activity?

Medlemmet får et link til at gennemføre den samme verificering i sin browser ved at logge ind med Discord. Se [Hvis Activity ikke åbner](#fallback).

### Mine medlemmer vil ikke åbne Activity, hvad skal jeg gøre?

Sæt captchaens tilstand til »**Taltastatur i Discord (frarådes)**«: prøven bliver en kode, der skal skrives på et tastatur, uden at forlade Discord. Tastaturet er mindre sikkert end Activity og opdager ikke alternative konti. Se [Taltastaturet i Discord](#keypad).

### Kan man kun aktivere captchaen under et raid?

Ja. Indstil dens udløsning til **Automatisk** og Auto RaidMode-handlingen til »**Send til captcha**« eller »**Captcha på pause under raidet**«. Resten af tiden kommer nye medlemmer direkte ind.

### Skal man aktivere Discord-community for at bruge captchaen?

Nej, captchaen fungerer uden community. Hvis det er aktiveret, skal du kontrollere, at verificeringskanalen er blandt standardkanalerne i [Onboarding](../guides/onboarding.md).

### Kan man undtage et medlem fra captchaen?

Ja, med kommandoen `/bypass captcha [user]`. Medlemmet har 10 minutter til at komme ind uden at løse captchaen, og hvis medlemmet allerede er på serveren, bliver captchaen løst automatisk.

### Kan man omdøbe rollen @Ikke verificeret og kanalen #verificering?

Ja, du kan frit omdøbe dem. Du må ikke slette dem, for RaidProtect har brug for dem, for at captchaen fungerer, og indstiller deres tilladelser automatisk.
