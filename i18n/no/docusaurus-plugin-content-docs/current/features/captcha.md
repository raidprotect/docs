---
title: "Discord-captcha: verifiser nye medlemmer"
heading: "Captcha: verifiser nye medlemmer"
sidebar_label: Captcha (verifisering)
description: "Sett et captcha ved inngangen til Discord-serveren din: hvert nye medlem må bevise at det er et menneske, og raid og selfbots holdes ute."
keywords: ["verifisering", "verifisere medlemmer", "menneske eller bot", "boter som joiner", "selfbots", "anti-bot"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Raid](/learn/discord-raid) og [selfbots](/learn/self-bot) sender automatiske kontoer inn på Discord-serveren din. **Captchaet** i RaidProtect stopper dem ved inngangen: hvert nytt medlem må løse et lite puslespill før det får tilgang til kanalene dine. Det er valgfritt, og du velger når det skal kreves: ved hver ankomst, bare under et raid, eller også for mistenkelige kontoer.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Hva det brukes til:** slippe inn mennesker og blokkere automatiske kontoer før den første meldingen.
- <BotIcon name="Time" />**Som standard:** når det er slått på, gjelder det ved hver ankomst, med 3 forsøk og 30 sekunder til å løse puslespillet.
- <BotIcon name="Settings" />**Hvor du stiller det inn:** <SettingsPath to={['Ankomster', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Hvordan fungerer captchaet? {#working}

Et raid bygger nesten alltid på engangskontoer som er opprettet i serie og som alle blir med i løpet av noen sekunder. Et menneske løser et lite puslespill uten problemer, mens et skript klarer det ikke eller blir avslørt. Captchaet stopper derfor disse kontoene **før** de kan skrive en eneste melding.

Det bygger på en rolle **@Ikke verifisert** og en kanal **#verifisering**. Når en bruker blir med på serveren din:

1. **Brukeren venter ved inngangen.** Vi gir brukeren rollen **@Ikke verifisert**, som begrenser tilgangen til kanalen **#verifisering**. Brukeren nevnes der, og omtalen slettes etterpå: slik finner brukeren kanalen.
2. **Brukeren tar prøven.** Brukeren klikker på knappen «**Verifiser**» i meldingen «**Verifiseringssystem**» og løser et puslespill i [RaidProtect-Activityen](#activity), uten å forlate Discord. Hvis du har valgt [tastaturet i Discord](#keypad), skriver brukeren i stedet inn en kode som vises i et bilde.
3. **Hvis brukeren består, kommer brukeren inn.** Rollen **@Ikke verifisert** fjernes, og medlemmet får tilgang til serveren. Da får medlemmet [autorollene](./onboarding.md#autorole) og [velkomstmeldingen](./onboarding.md#welcome-message) sin.
4. **Hvis forsøkene er brukt opp, sanksjoneres brukeren.** Etter [innstillingen din](#difficulty) kastes brukeren ut, settes i jail eller blokkeres noen minutter før et nytt forsøk. [Et andre mislykket forsøk innen 24 timer](#lock) låser captchaet i 24 timer.

**Et medlem som ikke prøver captchaet, kastes ikke ut som standard.** Medlemmet blir værende på serveren, uten tilgang, til det er verifisert. Du kan angi en [frist før utkasting](#timeout).

**Meldingen «Verifiseringssystem»** er den samme for alle nyankomne, og ingen kan skrive i **#verifisering**. Knappen «**Translate**» oversetter den til språket til medlemmet. Hvis meldingen slettes, poster RaidProtect den på nytt av seg selv ved neste ankomst, når Captcha-skjermen åpnes, eller med `/display`.

**I loggene** noteres hver ankomst med datoen kontoen ble opprettet, samt vellykkede forsøk, feil og utløpte frister. Loggen over et vellykket forsøk oppgir prøven som er tatt («**Gåte i Activity**», «**Tastatur i Discord**» eller «**Skrevet kode**») og tiden som gikk med.

:::warning
RaidProtect setter selv tillatelsene til rollen **@Ikke verifisert**. Du kan gi rollen og kanalen nye navn, men ikke slett dem. RaidProtect trenger tillatelsene `KICK_MEMBERS` og `MANAGE_ROLES`, og må stå over rollen **@Ikke verifisert**.
:::

### Puslespillet i Activity {#activity}

Knappen «**Verifiser**» åpner **RaidProtect-Activityen**: medlemmet løser et lite puslespill rett i Discord, både på datamaskin og mobil, i serverens farger og med kanallenkene fra [onboardingen](../guides/onboarding.md) din. På en [Premium](/premium)-server som har et ikon, vises det i stedet for RaidProtect-logoen. Etter verifiseringen får medlemmet se [velkomstkortet](./onboarding.md#welcome-message) sitt der.

Activityen trekker tilfeldig én av de to oppgavene, blant dem som er avmerket under [Vanskelighetsgrad](#difficulty):

- **Dra brikken:** medlemmet drar logoen (eller serverens ikon) til riktig plass.
- **Koble prikkene:** medlemmet tegner en strek som kobler prikkene i rekkefølge (fra 1 til 4, for eksempel), uten å løfte fingeren.

Under et raid, eller for et medlem som nettopp har feilet, kan Activityen gi en mer krevende oppgave. Hver oppgave kontrollerer også medlemmets bevegelse: en altfor perfekt strek, en avspilt strek eller en strek laget av et skript blir oppdaget, selv når brikken havner på riktig plass.

<details>
<summary>Alle tilfeller: mislykket puslespill, robot, gjennomgang av teamet, samtykke avslått</summary>

- **Mislykket puslespill:** hvert feilforsøk bruker opp ett forsøk, og den valgte sanksjonen gis når forsøkene er brukt opp. Activityen sier først fra til medlemmet om utfallet, og deretter gis sanksjonen.
- **Bestått:** medlemmet blir verifisert når det forlater suksessskjermen. Hvis medlemmet klikker på «**Verifiser**» i mellomtiden, gjelder verifiseringen med en gang i stedet for at Activityen startes på nytt.
- **Robot:** et captcha som er løst av en automat, straffes med en gang, som når forsøkene er brukt opp: utkasting, jail eller blokkering, avhengig av innstillingen din.
- **Gjennomgang av teamet ditt:** ved tvil blir medlemmet stående ved inngangen, uten at noen frist løper, og teamet ditt får en automatisk captcha-rapport. Den havner i kanalen for [rapporter](./reports.md), ellers i [captcha-loggene](#logs), ellers i serverloggene. Når rapporten er tatt hånd om, tilbyr den «**Slipp inn**», «**Koble til et annet medlem**» (med [Identity Update](#activity-alts)) og «**Avslå**», som bruker handlingen du har valgt for mislykket captcha (utkasting, jail eller blokkering): sanksjonsmenyen vises ikke der.
- **Jail etter brukte forsøk:** denne jailen har ingen varighet og åpner også en gjennomgangsrapport. «**Slipp inn**» opphever jailen og verifiserer medlemmet. Ellers kan du sanksjonere medlemmet.
- **Samtykke avslått:** hvis [samtykketrinnet](#consent) vises og medlemmet nekter at enheten kontrolleres, får medlemmet handlingen for mislykket captcha, som etter brukte forsøk (utkasting, jail eller blokkering).

</details>

### Hvis Activityen ikke åpnes {#fallback}

På noen enheter starter ikke Activityen. Etter noen sekunder får medlemmet da en knapp «**Verifiser i nettleseren**»: den samme verifiseringen åpnes i nettleseren, der medlemmet logger inn med Discord. Lenken går via Discords proxy, så RaidProtect ser heller ikke IP-adressen der. Hvis siden heller ikke åpnes, sender et nytt klikk på «**Verifiser**» den samme lenken på nytt.

### Tastaturet i Discord {#keypad}

Noen medlemmer nøler med å åpne en Activity, som de tar for svindel. Du kan i stedet tilby dem en kode som skrives inn på et tastatur, i en Discord-melding: i velgeren «**[Status](#display-mode)**» velger du «**Tastatur i Discord (frarådes)**».

- Knappen «**Verifiser**» sender medlemmet et bilde med en kode på 5 tegn (sifre og bokstaver fra A til F) og et tastatur med 16 taster, som stokkes om for hvert captcha. «**Slett**» tar inntastingen på nytt. Beskjeden er flyktig.
- Koden vurderes når den er fullstendig. En feil kode koster ett forsøk, med de samme [forsøkene og den samme handlingen ved feil](#difficulty) som puslespillet.
- Ved bestått captcha ser medlemmet hvor lenge det er til tilgangen til serveren åpnes (omtrent femten sekunder), og kan klikke på «**Motta varsler om sanksjoner**» for å legge RaidProtect til kontoen sin: medlemmet får da beskjed om en sanksjon selv etter å ha forlatt serveren.
- Meldingen «**Verifiseringssystem**» forblir den samme, og [teamets test](#test-mode) gir tastaturet: bare resultatet vises, ingenting gjennomføres.

:::warning Hvorfor frarådes det?
Tastaturet oppdager ikke dobbeltkontoer, og en robot løser det lettere enn Activityen. Captcha-skjermen minner om dette under statusen. Behold Activityen, med mindre medlemmene dine virkelig nekter å bruke den.
:::

Hvis du bytter fra Activityen til tastaturet, eller omvendt, blir captcha-meldingen stående. [Samtykket for Activity](#consent) gjelder ikke tastaturet: valgmenyen for det forsvinner fra skjermen.

### Personvern: ingen IP-adresse {#privacy}

RaidProtect henter ikke IP-adressen til medlemmer som tar captchaet, og Activityen viser dette selv til medlemmet.

For å oppdage automater og dobbeltkontoer kontrollerer Activityen enheten til medlemmet. Det vi registrerer, brukes til å kjenne igjen en enhet vi har sett før, ikke til å vite hvem som bruker den. Trinnet som informerer medlemmet og ber om samtykke, stilles inn med [samtykket](#consent).

<details>
<summary>Hva RaidProtect registrerer, og hva det ikke registrerer</summary>

- **I Discord, uten eksternt nettsted:** Activityen åpnes i Discord, og kommunikasjonen går via Discords proxy, som ikke gir oss medlemmets IP-adresse. Vi ser den aldri, så vi kan verken lagre eller sammenligne den. Dette gjelder også [verifisering i nettleseren](#fallback). Selve boten får den heller ikke: Discord gir den ikke til noen bot.
- **Teamet ditt ser bare resultatet:** bestått, ikke bestått, gjennomgang eller kobling mellom dobbeltkontoer, aldri egenskapene til enheten.

</details>

Et medlem kan be om at verifiseringsdataene slettes ved å skrive til [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Medlemmet tar da captchaet på nytt, og sanksjonene blir stående.

For å forstå de ulike måtene å verifisere medlemmer på, les artikkelen vår om [captcha og verifisering på Discord](/learn/captcha-discord).

### Dobbeltkontoer oppdaget av captchaet <span className="badge-experiment">Eksperiment</span> {#activity-alts}

Med [Identity Update](./alt-accounts.md) oppdager Activityen også nyankomne som trolig styres av samme person som et medlem på serveren din:

<details>
<summary>Sikker kobling, sannsynlig kobling, kobling som ikke brukes: hva som skjer i hvert tilfelle</summary>

- **Sikker kobling:** kontoene kobles automatisk i [`/alt`](./alt-accounts.md#alt). Captcha-loggene melder fra om det, med «**Fjern kobling**» og «**Behold koblet**» i «...»-menyen til kontoen. Hvis gruppen er sanksjonert, eller hvis [Én konto per person](./alt-accounts.md#single-account) holder tilbake sekundærkontoene, får den nyankomne gruppens sanksjon eller settes i karantene.
- **Sannsynlig kobling:** hvis [Én konto per person](./alt-accounts.md#single-account) er aktivert, settes medlemmet til gjennomgang. «**Koble til et annet medlem**» kobler dem i `/alt` og slipper medlemmet inn. Hvis ingen konto er oppdaget, ber et vindu deg velge medlemmet («**Konto som allerede er på serveren**»). Ellers kommer medlemmet inn, og teamet ditt får et [varsel om dobbeltkonto](./alt-accounts.md#alerts): hver sannsynlige konto har sin egen linje, med «**Koble**» og «**Behold ukoblet**» i «...»-menyen sin. Ett valg avgjør linjen og oppgir hvem som gjorde det. Varselet er behandlet når alle linjene er det.
- **Sikker kobling som ikke brukes:** ingenting kobles av seg selv hvis en konto i gruppen tilhører serverens team, hvis den nyankomne er koblet til flere `/alt`-grupper, eller hvis begge kontoene allerede har hver sin gruppe (to grupper slås aldri sammen av seg selv). Koblingen foreslås da for deg på samme måte.

</details>

Du får bare se kontoene på serveren din: det sies ingenting om andre servere. Tilliten som må til for at teamet varsles, og tilliten som må til for at captchaet kobler på egen hånd, stiller du inn under [varsler om dobbeltkontoer](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

**Identity Update** er et eksperiment kun for <PremiumTag />-servere.

</ExperimentCard>

## <BotIcon name="Settings" />Hvordan setter jeg opp captchaet? {#config}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Captcha**».
4. Velg kanalen der captchaene skal gjennomføres, eller bruk knappen «**Opprett en for meg**».
5. Klikk på «**Slå på**». Rollen **@Ikke verifisert** opprettes, og tillatelsene settes i alle kanaler.

Captchaet starter med utløsingen **Alltid**, med 3 forsøk, 30 sekunder til å løse puslespillet og ingen frist før utkasting. Du endrer deretter hver innstilling på samme skjerm. Delene nedenfor følger den ovenfra og ned.

<Settings start="captcha" />

### Status {#display-mode}

<SettingsPath to={['Ankomster', 'Captcha', 'Status']} />

Valgmenyen «**Status**» slår captchaet på eller av:

| Valg | Virkning |
|---|---|
| «**Aktivert**» | Meldingen «**Verifiseringssystem**» sendes i kanalen, og nyankomne tar captchaet i henhold til [utløsingen](#trigger). |
| «**Tastatur i Discord (frarådes)**» | Som «**Aktivert**», men oppgaven er en kode som skrives inn på et [tastatur i Discord](#keypad), uten Activity. |
| «**Deaktivert**» | Ingen verifisering lenger: nyankomne får direkte tilgang til serveren. Oppsettet beholdes. |
| «**Slett**» | Sletter oppsettet og verifiseringsrollen. RaidProtect ber deg bekrefte. |

:::tip
Hvis captchaet skal være diskret utenom raid, kan du heller sette [utløsingen](#trigger) til **Automatisk** enn å deaktivere det.
:::

### Utløsing {#trigger}

<SettingsPath to={['Ankomster', 'Captcha', 'Utløsing']} />

Valgmenyen «**Utløsing**» avgjør når nyankomne tar captchaet:

| Utløsing | Når captchaet gjelder |
|---|---|
| **Alltid**, standard | Ved hver ankomst, uten vilkår. |
| **Automatisk** | Bare under et raid eller et høyt DISCON-nivå. De andre nyankomne slipper rett inn. |
| **Smart** | Som Automatisk, pluss kontoer som virker mistenkelige. |

Med **Automatisk** kreves captchaet under et raid bare hvis [Auto RaidMode](./raid-mode.md#action) er satt til «**Send til captcha**» eller «**Captcha på vent under raidet**», og under et [DISCON](./discon.md)-varsel fra og med nivå 3.

Utløsingen **Smart** vurderer profilen til hver nyankomne. Et medlem som teamet ditt har godkjent manuelt, regnes aldri som mistenkelig.

### Kanal og rolle {#channel}

- **Verifiseringskanal:** knappen «**Rediger**» endrer kanalen der meldingen «**Verifiseringssystem**» sendes. Et varselikon vises der når kanalen har et problem, se [varslene på skjermen](#alerts). Den samme skjermen velger også kanalen for [captcha-loggene](#logs).
- **Rolle for medlemmer under verifisering:** rollen **@Ikke verifisert**, som opprettes ved aktiveringen. Den kan ikke endres fra skjermen, men du kan gi den nytt navn i serverinnstillingene.

### Vanskelighetsgrad {#difficulty}

<SettingsPath to={['Ankomster', 'Captcha', 'Vanskelighetsgrad']} />

Klikk på «**Rediger**» ved siden av linjen «**Vanskelighetsgrad**», som oppsummerer disse innstillingene, for å endre dem i et vindu.

<SettingsModal name="captchaDifficulty" />

| Innstilling | Verdier | Standard |
|---|---|---|
| «**Forsøk**» | fra 1 til 10 forsøk | 3 forsøk |
| «**Forsøk brukt opp**» | «**Forsøk brukt opp: Kast ut**», «**Forsøk brukt opp: Jail**» eller «**Forsøk brukt opp: Blokker i 10 min**» | Kast ut |
| «**Løsningstid**» | Deaktivert, 15, 30 eller 45 sekunder, 1, 2, 3 eller 5 minutter: tiden medlemmet får til å løse puslespillet, regnet fra den første oppgaven | 30 sekunder |
| «**Tilbudte oppgaver**» | «**Puslespill**» (dra brikken til riktig plass) og «**Koble prikkene**», minst én: hver nye oppgave trekkes tilfeldig blant de avmerkede. Bare med Activity | Begge |

Når forsøkene er brukt opp:

- «**Forsøk brukt opp: Kast ut**» kaster medlemmet ut av serveren.
- «**Forsøk brukt opp: Jail**» setter medlemmet i [jail](./sanctions.mdx#jail). Det krever en jail-rolle, som settes opp i fanen «**Moderering**» > «**Sanksjoner**».
- «**Forsøk brukt opp: Blokker i 10 min**» lar medlemmet bli på serveren: medlemmet venter 10 minutter og prøver deretter på nytt med nye forsøk.

I alle tre tilfellene utløser en andre runde med brukte forsøk innen 24 timer [24-timerslåsen](#lock).

:::tip Eksempel på innstilling
For en åpen fellesskapsserver bør du beholde utløsingen **Alltid**, 3 forsøk og 30 sekunder, med «**Forsøk brukt opp: Blokker i 10 min**»: et ekte medlem som gjør en feil, prøver raskt igjen, mens et skript kaster bort tiden. For en mer lukket server, der man mest blir med via invitasjon, er utløsingen **Automatisk** bedre: captchaet kreves da bare under et raid eller et høyt DISCON-varsel, i henhold til [Auto RaidMode](./raid-mode.md#action).
:::

### Påminnelse til uverifiserte <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Et medlem som ikke har løst captchaet, glemmer det ofte. RaidProtect minner medlemmet på det: på de valgte dagene nevner den rollen **@Ikke verifisert** i captcha-kanalen og sletter deretter meldingen etter ett til to sekunder. Hvert medlem som ikke har løst det, får et varsel som fører tilbake til captchaet, uten at kanalen beholder noe spor.

I <SettingsPath to={['Ankomster', 'Captcha', 'Påminnelse til uverifiserte']} /> klikker du på «**Påminnelse**» for å stille den inn i et vindu:

| Innstilling | Verdier |
|---|---|
| «**Frekvens**» | «**Hver dag**», eller hver 2. til 7. dag |
| «**Tidsrom, i serverens tidssone**» | et tidsrom på 3 timer, fra «**Mellom kl. 0 og 3**» til «**Mellom kl. 21 og 0**» |
| «**Unntatt disse dagene**» | ukedagene da påminnelsen ikke sendes, for eksempel i helgen |

Sendetidspunktet varierer fra dag til dag innenfor tidsrommet, i henhold til [serverens tidssone](./transparency.md#recap-schedule). Ingenting sendes hvis ingen medlemmer har rollen **@Ikke verifisert**. Hvis RaidProtect ikke kan skrive i captcha-kanalen, viser linjen «**Påminnelse til uverifiserte**» et varsel og oppgir tillatelsene som mangler.

</PremiumCard>

### 24-timerslås ved andre feil {#lock}

Hver runde med brukte forsøk noteres på medlemmet, selv om medlemmet forlater serveren etterpå. Et medlem som drar etter et mislykket forsøk, telles også. Et **andre mislykket forsøk innen 24 timer** låser captchaet i 24 timer: medlemmet kan ikke prøve på nytt, selv ved å forlate serveren og komme tilbake.

- Med handlingen «**Blokker**» forlenges blokkeringen til låsen er over, og feillogget sier fra om det.
- Et bestått captcha fjerner låsen.
- Ingen innstilling å gjøre: låsen gjelder på hver server som bruker captcha, og bare for den serveren.

### Frist før utkasting {#timeout}

<SettingsPath to={['Ankomster', 'Captcha', 'Frist før utkasting']} />

Fristen regnes fra medlemmet ankommer: hvis medlemmet ikke er verifisert i tide, får det handlingen du har valgt for mislykket captcha (utkasting, jail eller blokkering). Fristen beholdes selv om boten starter på nytt.

Velg «**Deaktivert**» (standard), 5, 15 eller 30 minutter, 1 time, eller en «**Egendefinert verdi**» fra 30 sekunder til 1 time, opptil 24 timer med <PremiumTag />. En frist på 15 til 30 minutter gir et ekte medlem tid til å komme tilbake til Discord og ta captchaet, og kaster ut kontoene som aldri kommer tilbake.

:::warning
Når fristen er deaktivert, blir uverifiserte kontoer værende på serveren og kan sende DM til medlemmene dine. Angi en frist, eller steng DM med [Stengte DM](./dm-lock.mdx). Over 15 minutter ber skjermen deg også om å slå på Stengte DM: i hele denne fristen blir uverifiserte kontoer værende på serveren.
:::

### Samtykke for Activity {#consent}

<SettingsPath to={['Ankomster', 'Captcha', "Samtykke for Activity"]} />

Før puslespillet kan Activityen vise et trinn som informerer medlemmet om dataene som registreres, og ber om samtykke. Valgmenyen «**Samtykke for Activity**» avgjør hvem som får se det:

| Valg | Hvem som får se trinnet |
|---|---|
| «**EØS-medlemmer**», standard | Medlemmer i Det europeiske økonomiske samarbeidsområde (EØS), og de med ukjent land, som behandles som EØS-medlemmer. |
| «**Alle**» | Alle medlemmer, uansett land. |

Et medlem som nekter, får handlingen du har valgt for mislykket captcha, som etter brukte forsøk.

### Logger {#logs}

Hvis serveren din er populær, kan captcha-loggene fylle opp hovedloggkanalen din. For å sende dem til en annen kanal åpner du <SettingsPath to={['Ankomster', 'Captcha', 'Verifiseringskanal']} />, klikker på «**Rediger**» og velger en kanal i «**Captcha-logger**», under verifiseringskanalen. Uten valgt kanal går de til serverens loggkanal. Du finner også denne innstillingen i fanen «**Verktøy**» > «**RaidProtect-logger**», på linjen «**Captcha**».

Captcha-kanalen kan ikke motta logger, fordi uverifiserte medlemmer har tilgang til den: RaidProtect nekter å velge den som loggkanal, og nekter en kanal som mottar logger som captcha-kanal.

### Varsler på Captcha-skjermen {#alerts}

RaidProtect oppdager selv problemer med tillatelser, en verifiseringskanal som er usynlig i Discords [onboarding](../guides/onboarding.md), og lekkasjer av rollen **@Ikke verifisert**. Captcha-skjermen viser dem i bokser og foreslår å rette dem opp:

<details>
<summary>De fire mulige varslene og hvordan du løser dem</summary>

- **Kanal usynlig ved ankomst:** verifiseringskanalen er ikke blant standardkanalene i Discords onboarding. Klikk på «**Flytt til** _kategori_» eller «**Opprett en ny kategori**» for at vi skal rette det, eller følg [veiledningen om onboarding](../guides/onboarding.md).
- **Lekkasjer av rollen @Ikke verifisert:** roller som Discords onboarding gir samtidig som **@Ikke verifisert** omgår verifiseringen, rollen **@Ikke verifisert** har tillatelser, `@everyone` har tillatelsen `ADMINISTRATOR`, eller kanaler er fortsatt synlige for medlemmer under verifisering (eller i jail). Knappen «**Rett opp**» stenger de berørte kanalene. Hvis det er med vilje, holder «**Merk som OK**» varselet slått av, som unntakene i [revisjonen](./audit.md#ignore).
- **Verifiseringsnivået Høy:** dette Discord-nivået gjør at medlemmer må vente 10 minutter før de kan skrive. Captchaet filtrerer allerede inngangen: nivået som anbefales sammen med captcha, er **Middels**.
- **Manglende tillatelser:** RaidProtect trenger `KICK_MEMBERS` og `MANAGE_ROLES`.

</details>

Når problemet er løst, klikker du på «**Oppdater**».

### Teste captchaet {#test-mode}

Det er ingenting å slå på: et teammedlem som allerede er verifisert (eieren, eller et medlem med tillatelsen **Administrator** eller **Administrer server**) kan alltid klikke på «**Verifiser**» for å ta captchaet på nytt. Forsøkene og løsningstiden gjelder som for en nyankomne. Ingenting gjennomføres: captcha-loggen («**Teamtest**») sier hva som ville ha skjedd.

Knappen «**Test captcha**», øverst på Captcha-skjermen, åpner også Activityen på samme måte (samme tillatelse kreves), også før du har valgt en verifiseringskanal.

## <BotIcon name="Role" />Gi en rolle etter captchaet {#autorole}

<Anchor id="additional-features" />Når captchaet er aktivt, gis [autorollene](./onboarding.md#autorole) etter at det er bestått. De stilles inn i <SettingsPath to={['Ankomster', 'Automatiske roller']} /> og ikke lenger i captchaet. Du kan velge flere, og den gamle innstillingen din er overført dit automatisk.

Legg rollen som åpner kanalene dine, der. Hvis kanalene dine er forbeholdt den rollen, ser en konto som ikke er verifisert, dem ikke.

## <BotIcon name="User" />Send et medlem tilbake til captchaet {#reverify}

Virker en konto mistenkelig etter at den har ankommet, eller kom den inn før du aktiverte captchaet? Send den tilbake til captchaet:

<Command name="/reverify (member) [reason]" />

Du kan også høyreklikke på medlemmet: **Apper** → **Send til captcha**.

Medlemmet mister rollene sine, får **@Ikke verifisert** og tar verifiseringen på nytt som en nyankomne. Hvis medlemmet består, får det rollene sine tilbake. Hvis medlemmet feiler, gjelder regelen din for mislykket captcha (utkasting, jail eller blokkering), i tillegg til [fristen før utkasting](#timeout). Tilbakesendingen lagres i medlemmets saksmappe som en sanksjon av typen «**Sendt tilbake til captcha**».

RaidProtect trenger tillatelsene **Administrer roller** og **Kast ut medlemmer**. Tilbakesendingen avvises for:

- eieren av serveren,
- et medlem hvis høyeste rolle står på samme nivå som din eller over,
- et medlem som allerede er under verifisering,
- et medlem i jail: opphev først jailen, ellers ville et bestått captcha gi tilbake tilgangen som jailen tar bort.

## <BotIcon name="Key" />Slipp inn et medlem uten captcha {#bypass}

En partner, en gjest eller en moderator du nettopp har ansatt, må komme inn uten å vente? Fritak medlemmet fra captchaet:

<Command name="/bypass captcha [user]" />

Bytt ut `[user]` med [ID-en](../guides/id.mdx) til brukeren. Brukeren har 10 minutter på seg til å bli med på serveren uten å løse captchaet: si fra til brukeren. Hvis brukeren allerede er på serveren, blir captchaet løst automatisk. Uten bruker viser kommandoen listen over brukere som er fritatt akkurat nå.

## <BotIcon name="AntiraidWhite" />Bruk captchaet sammen med antiraid {#raid}

Captchaet samarbeider med de andre beskyttelsene for ankomster:
- **[Auto RaidMode](./raid-mode.md#action):** med handlingen «**Send til captcha**» tar nyankomne i en bølge captchaet i stedet for å bli kastet ut. Med «**Captcha på vent under raidet**» venter de bak captchaet og tar det etter bølgen.
- **[Minstealder for konto](./onboarding.md#minage):** handlingen «**Hold tilbake ved inngangen**» stopper en for ny konto på et captcha som den ikke kan løse før alderen er nådd.
- **[DISCON](./discon.md#captcha):** fra og med nivå 4 aktiveres captchaet hvis det er konfigurert, selv om du hadde deaktivert det. Fra og med nivå 3 kreves det av alle nyankomne, uansett utløsing.

## Ofte stilte spørsmål {#faq}

### Hvordan setter jeg et captcha på Discord-serveren min?

Legg RaidProtect til på serveren din, skriv deretter `/settings`, åpne fanen «**Ankomster**» og klikk på «**Konfigurer**» ved siden av «**Captcha**». Velg en verifiseringskanal, eller la RaidProtect opprette en, og klikk deretter på «**Slå på**». Rollen **@Ikke verifisert** og tillatelsene til den opprettes for deg.

### Er RaidProtect-captchaet gratis?

Ja. [Premium](/premium) legger til valg: [påminnelsen til uverifiserte](#reminder), en [frist før utkasting](#timeout) på opptil 24 timer og ikonet til serveren din i Activity.

### Hvorfor ser ikke nye medlemmer verifiseringskanalen?

Sjekk at kanalen er blant standardkanalene i Discords onboarding. Hvis den ikke er det, viser Captcha-skjermen et [varsel](#alerts) og foreslår å flytte den til en kategori eller opprette en. Du kan også følge [veiledningen om onboarding](../guides/onboarding.md).

### Henter captchaet IP-adressen til medlemmene?

Nei. Activityen åpnes i Discord og går via Discords proxy, som ikke gir oss IP-adressen. Det gjelder også verifisering i nettleseren. Se [Personvern](#privacy).

### Hvordan lar jeg et medlem som allerede er på serveren ta captchaet?

Bruk `/reverify (member)`, eller høyreklikk på medlemmet og velg **Apper** → **Send til captcha**. Medlemmet mister rollene sine mens verifiseringen pågår, og får dem tilbake hvis medlemmet består.

### Hvor lang tid har man på å løse captchaet?

Medlemmet har 3 forsøk som standard (1 til 10) og 30 sekunder som standard til å løse puslespillet (kan deaktiveres, opptil 5 minutter), regnet fra den første oppgaven. Ingen frist før utkasting gjelder som standard, men du kan angi en på opptil 1 time (24 timer med [Premium](/premium)).

### Hva skjer hvis et medlem feiler captchaet?

Når forsøkene er brukt opp, kastes medlemmet ut av serveren, eller settes i jail eller blokkeres i 10 minutter før et nytt forsøk, hvis du har valgt det. Feiler medlemmet en andre gang innen 24 timer, låses captchaet i 24 timer, og medlemmet kan ikke prøve på nytt, selv ved å forlate serveren og komme tilbake. Et bestått captcha fjerner låsen. Se [24-timerslåsen](#lock).

### Blir uverifiserte medlemmer kastet ut automatisk?

Ikke med et nytt captcha: fristen før utkasting er deaktivert som standard. Uverifiserte medlemmer blir værende på serveren uten tilgang til kanalene. Angi en frist før utkasting, eller steng DM på serveren, for å hindre at de skriver privat til medlemmene dine. Med Premium minner [påminnelsen til uverifiserte](#reminder) dem om å verifisere seg.

### Hva hvis et medlem ikke kan åpne Activityen?

Medlemmet får en lenke for å gjøre den samme verifiseringen i nettleseren, ved å logge inn med Discord. Se [Hvis Activityen ikke åpnes](#fallback).

### Medlemmene mine nekter å åpne Activityen, hva kan jeg gjøre?

Sett captchaets status til «**Tastatur i Discord (frarådes)**»: oppgaven blir en kode som skrives inn på et tastatur, uten å forlate Discord. Tastaturet er mindre sikkert enn Activityen og oppdager ikke dobbeltkontoer. Se [Tastaturet i Discord](#keypad).

### Kan man aktivere captchaet bare under et raid?

Ja. Sett utløsingen til **Automatisk** og handlingen til Auto RaidMode til «**Send til captcha**» eller «**Captcha på vent under raidet**». Resten av tiden slipper nyankomne rett inn.

### Må man aktivere Discord-fellesskapet for å bruke captchaet?

Nei, captchaet fungerer uten fellesskapsfunksjonen. Hvis den er aktivert, må du kontrollere at verifiseringskanalen er blant standardkanalene i [onboardingen](../guides/onboarding.md).

### Kan man gjøre et medlem unntatt fra captchaet?

Ja, med kommandoen `/bypass captcha [user]`. Medlemmet har 10 minutter på seg til å bli med uten å løse captchaet, og hvis medlemmet allerede er på serveren, blir captchaet løst automatisk.

### Kan man gi rollen @Ikke verifisert og kanalen #verifisering nye navn?

Ja, du kan gi dem nye navn fritt. Ikke slett dem, for RaidProtect trenger dem for at captchaet skal fungere, og setter automatisk opp tillatelsene deres.
