---
title: Captcha (verifisering)
description: "RaidProtects captcha stopper selfbots og raid: hvert nye medlem må bevise at det er et menneske før det får tilgang til Discord-serveren din."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

**Captcha** fra RaidProtect ber hvert nye medlem løse et lite puslespill før det får tilgang til Discord-serveren din. Slik stopper du [selfbots](/no/learn/self-bot) og [raid](/no/learn/discord-raid) ved å filtrere ut kontoer som ikke er mennesker.

Det er en av de mest populære funksjonene i RaidProtect, og den er helt valgfri. Du bestemmer når den skal kreves: ved hver ankomst, bare under et raid, eller også for mistenkelige kontoer.

:::tip Hvorfor et captcha?
Et raid bygger nesten alltid på engangskontoer som er opprettet i serie og som alle blir med i løpet av noen sekunder. Et menneske løser et lite puslespill uten problemer, mens et skript klarer det ikke eller blir avslørt. Captchaet stopper derfor disse kontoene **før** de rekker å skrive en eneste melding.
:::

## ❓ Slik fungerer captchaet {#working}

Captchaet bygger på rollen **@Ikke verifisert** og kanalen **#verifisering**. Når en bruker blir med på serveren din:
- **Venteposisjon:** brukeren får rollen **@Ikke verifisert**, som begrenser tilgangen til kanalen **#verifisering**. Brukeren blir nevnt der, og nevningen slettes deretter, slik at brukeren finner kanalen igjen.
- **Oppgave:** i kanalen klikker brukeren på knappen «**Verifiser**» i meldingen «**Verifiseringssystem**» og løser et puslespill i [RaidProtect-Activityen](#activity), uten å forlate Discord. Hvis du har valgt [tastaturet i Discord](#keypad), skriver brukeren i stedet inn en kode som vises i et bilde.
- **Bestått:** rollen **@Ikke verifisert** fjernes, og medlemmet får tilgang til serveren. [Automatiske roller](./onboarding.md#autorole) og [velkomstmeldingen](./onboarding.md#welcome-message) sendes på dette tidspunktet.
- **Ikke bestått:** når forsøkene er brukt opp, blir medlemmet kastet ut, satt i jail eller blokkert i noen minutter før et nytt forsøk, avhengig av innstillingen din. Hver runde med oppbrukte forsøk noteres på medlemmet, selv om det forlater serveren (også etter et mislykket forsøk): en [andre feil på under 24 timer](#lock) låser captchaet i 24 timer.
- **Logger:** hver ankomst noteres i loggkanalen med datoen kontoen ble opprettet, i tillegg til beståtte og mislykkede forsøk og utløpte frister. Loggen for et bestått captcha viser hvilken oppgave som ble løst («**Gåte i Activity**», «**Tastatur i Discord**» eller «**Skrevet kode**») og hvor lang tid det tok.
- **Diagnose:** RaidProtect oppdager selv problemer med tillatelser, med kanalens synlighet i Discords [onboarding](../guides/onboarding.md) og med lekkasjer av rollen **@Ikke verifisert**, og foreslår å rette dem.

Meldingen «**Verifiseringssystem**» ligger fast for alle nyankomne: én melding, alltid den samme, og ingen kan skrive i **#verifisering**. Knappen «**Oversett**» oversetter den til medlemmets språk. Hvis meldingen slettes, sender RaidProtect den ut på nytt av seg selv ved neste ankomst, når Captcha-skjermen åpnes, eller med `/display`.

:::info
**Ingen utkasting som standard.** Et nytt captcha kaster ikke ut medlemmer som ikke løser det: de blir værende på serveren, uten tilgang, helt til de er verifisert. Du kan angi en [frist før utkasting](#timeout).
:::
:::warning
**Håndtering av tillatelser:** tillatelsene til rollen **@Ikke verifisert** settes automatisk opp av RaidProtect. Du kan gi rollen og kanalen nye navn, men ikke slett dem. RaidProtect trenger tillatelsene `KICK_MEMBERS` og `MANAGE_ROLES`, og må stå over rollen **@Ikke verifisert**.
:::

### Puslespillet i Activity {#activity}

Knappen «**Verifiser**» åpner **RaidProtect-Activityen**: medlemmet løser et lite puslespill rett i Discord, både på datamaskin og mobil, i serverens farger og med kanallenkene fra [onboardingen](../guides/onboarding.md) din. På en [Premium](/no/premium)-server som har et ikon, vises det i stedet for RaidProtect-logoen. Etter verifiseringen får medlemmet se [velkomstkortet](./onboarding.md#welcome-message) sitt der.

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
- **Sletting av data:** et medlem kan be om at verifiseringsdataene slettes ved å skrive til [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Medlemmet må da ta captchaet på nytt, og sanksjonene beholdes.

</details>

### Hvis Activityen ikke åpnes {#fallback}

På noen enheter starter ikke Activityen. Etter noen sekunder får medlemmet da en knapp «**Verifiser i nettleseren**»: den samme verifiseringen åpnes i nettleseren, der medlemmet logger inn med Discord. Lenken går via Discords proxy, så RaidProtect ser heller ikke IP-adressen der. Hvis siden heller ikke åpnes, sender et nytt klikk på «**Verifiser**» den samme lenken på nytt.

### Tastaturet i Discord {#keypad}

Noen medlemmer nøler med å åpne en Activity fordi de tror det er svindel. Du kan i stedet tilby dem et captcha som holder seg helt i Discord: velg «**Tastatur i Discord (frarådes)**» i valgmenyen «**Status**».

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

- **Kontroll av enheten:** for å oppdage automater og dobbeltkontoer kontrollerer Activityen medlemmets enhet. Det vi registrerer, brukes til å gjenkjenne en enhet vi har sett før, ikke til å finne ut hvem som bruker den. Trinnet som informerer medlemmet og ber om samtykke, stiller du inn under [samtykke](#consent).

<details>
<summary>Hva RaidProtect registrerer, og hva det ikke registrerer</summary>

- **I Discord, uten eksternt nettsted:** Activityen åpnes i Discord, og kommunikasjonen går via Discords proxy, som ikke gir oss medlemmets IP-adresse. Vi ser den aldri, så vi kan verken lagre eller sammenligne den. Dette gjelder også [verifisering i nettleseren](#fallback). Selve boten får den heller ikke: Discord gir den ikke til noen bot.
- **Teamet ditt ser bare resultatet:** bestått, ikke bestått, gjennomgang eller kobling mellom dobbeltkontoer, aldri egenskapene til enheten.

</details>

Et medlem kan be om at verifiseringsdataene slettes ved å skrive til [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Hvis du vil forstå de ulike måtene å verifisere medlemmer på, kan du lese artikkelen vår om [captcha og verifisering på Discord](/no/learn/captcha-discord).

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

Oppdagelsen av dobbeltkontoer er en del av **Identity Update**, som er på eksperimentstadiet: den er ennå ikke tilgjengelig på alle servere.

</ExperimentCard>

## 🚪 Slik setter du opp captchaet {#config}

Det er enkelt og raskt å sette opp captchaet.

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Ankomster**».
3. Klikk på «**Konfigurer**» ved siden av «**Captcha**».
4. Velg kanalen der captchaene skal gjennomføres, eller bruk knappen «**Opprett en for meg**».
5. Klikk på «**Slå på**». Rollen **@Ikke verifisert** opprettes, og tillatelsene settes i alle kanaler.

Captchaet starter utløst **Alltid**, med 3 forsøk, 30 sekunder til å løse puslespillet og uten frist før utkasting. Deretter justerer du hver innstilling fra Captcha-skjermen, og de neste avsnittene følger rekkefølgen der, ovenfra og ned.

<Settings start="captcha" />

### Status {#display-mode}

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

Linjen «**Vanskelighetsgrad**» oppsummerer disse innstillingene. Klikk på «**Rediger**» ved siden av for å endre dem i et vindu.

<SettingsModal name="captchaDifficulty" />

| Innstilling | Verdier | Standard |
|---|---|---|
| «**Forsøk**» | fra 1 til 10 forsøk | 3 forsøk |
| «**Forsøk brukt opp**» | «**Forsøk brukt opp: Kast ut**», «**Forsøk brukt opp: Jail**» eller «**Forsøk brukt opp: Blokker i 10 min**» | Kast ut |
| «**Løsningstid**» | Deaktivert, 15, 30 eller 45 sekunder, 1, 2, 3 eller 5 minutter: tiden medlemmet får til å løse puslespillet, regnet fra den første oppgaven | 30 sekunder |
| «**Tilbudte oppgaver**» | «**Puslespill**» (dra brikken til riktig plass) og «**Koble prikkene**», minst én: hver nye oppgave trekkes tilfeldig blant de avmerkede. Bare med Activity | Begge |

:::info
Valget «**Forsøk brukt opp: Jail**» setter medlemmet i [jail](./sanctions.mdx#jail) i stedet for å kaste det ut. Det krever at jail-rollen er satt opp under fanen «**Moderering**» > «**Sanksjoner**». Valget «**Forsøk brukt opp: Blokker i 10 min**» lar medlemmet bli på serveren: det venter i 10 minutter og begynner deretter på nytt med friske forsøk.
:::

:::note
Uansett hvilken handling du velger, låser en andre runde med oppbrukte forsøk på under 24 timer captchaet i 24 timer: se [24-timerslåsen](#lock).
:::

:::tip Eksempel på innstilling
For en åpen fellesskapsserver bør du beholde utløsingen **Alltid**, 3 forsøk og 30 sekunder, med «**Forsøk brukt opp: Blokker i 10 min**»: et ekte medlem som gjør en feil, prøver raskt igjen, mens et skript kaster bort tiden. For en mer lukket server, der man mest blir med via invitasjon, er utløsingen **Automatisk** bedre: captchaet kreves da bare under et raid eller et høyt DISCON-varsel, i henhold til [Auto RaidMode](./raid-mode.md#action).
:::

### Påminnelse til uverifiserte <span className="badge-premium">Premium</span> {#reminder}

Et medlem som ikke har løst captchaet, glemmer det ofte. Med [Premium](/no/premium) minner RaidProtect medlemmet på det: på dagene du velger, nevner den rollen **@Ikke verifisert** i captcha-kanalen og sletter deretter meldingen ett til to sekunder senere. Hvert medlem som ikke har løst det, får et varsel som leder tilbake til captchaet, uten at kanalen beholder noe spor.

Klikk på «**Påminnelse**», ved siden av linjen «**Påminnelse til uverifiserte**», for å stille den inn i et vindu:

| Innstilling | Verdier |
|---|---|
| «**Frekvens**» | «**Hver dag**», eller hver 2. til 7. dag |
| «**Tidsrom, i serverens tidssone**» | et tidsrom på 3 timer, fra «**Mellom kl. 0 og 3**» til «**Mellom kl. 21 og 0**» |
| «**Unntatt disse dagene**» | ukedagene da påminnelsen ikke sendes, for eksempel i helgen |

Sendetidspunktet varierer fra dag til dag innenfor tidsrommet, i henhold til [serverens tidssone](./transparency.md#recap-schedule). Ingenting sendes hvis ingen medlemmer har rollen **@Ikke verifisert**. Hvis RaidProtect ikke kan skrive i captcha-kanalen, viser linjen «**Påminnelse til uverifiserte**» et varsel og oppgir tillatelsene som mangler.

### 24-timerslås ved andre feil {#lock}

Hver runde med oppbrukte forsøk noteres på medlemmet, selv om det forlater serveren etterpå; et medlem som drar etter et mislykket forsøk telles også. En **andre feil på under 24 timer** låser captchaet i 24 timer: medlemmet kan ikke prøve igjen, heller ikke ved å forlate serveren og komme tilbake.

- Med handlingen «**Blokker**» forlenges blokkeringen til låsen er over, og feillogget sier fra om det.
- Et bestått captcha fjerner låsen.
- Ingen innstilling å gjøre: låsen gjelder på hver server som bruker captcha, og bare for den serveren.

### Frist før utkasting {#timeout}

Valgmenyen «**Frist før utkasting**» tilbyr «**Deaktivert**» (standard), 5, 15 eller 30 minutter, 1 time, eller en «**Egendefinert verdi**» fra 30 sekunder til 1 time, opptil 24 timer med [Premium](/no/premium). Fristen regnes fra medlemmet kommer: hvis medlemmet ikke er verifisert i tide, får det handlingen du har valgt for mislykket captcha (utkasting, jail eller blokkering). Fristen overlever en omstart av boten.

:::warning
Når fristen er deaktivert, blir uverifiserte kontoer værende på serveren og kan sende DM til medlemmene dine. Angi en frist, eller steng DM med [Stengte DM](./dm-lock.mdx). Over 15 minutter ber skjermen deg også om å slå på Stengte DM: i hele denne fristen blir uverifiserte kontoer værende på serveren.
:::

:::tip Hvilken frist bør du velge?
En frist på 15 til 30 minutter gir et ekte medlem tid til å komme tilbake til Discord og ta captchaet, samtidig som kontoer som aldri kommer tilbake, fjernes.
:::

### Samtykke for Activity {#consent}

Før puslespillet kan Activityen vise et trinn som informerer medlemmet om dataene som registreres, og ber om samtykke. Valgmenyen «**Samtykke for Activity**» avgjør hvem som får se det:

| Valg | Hvem som får se trinnet |
|---|---|
| «**EØS-medlemmer**», standard | Medlemmer i Det europeiske økonomiske samarbeidsområde (EØS), og de med ukjent land, som behandles som EØS-medlemmer. |
| «**Alle**» | Alle medlemmer, uansett land. |

Et medlem som nekter, får handlingen du har valgt for mislykket captcha, som etter brukte forsøk.

### Logger {#logs}

Hvis serveren din er populær, kan captcha-loggene fylle opp hovedloggkanalen din. For å sende dem til en annen kanal klikker du på «**Rediger**» ved siden av verifiseringskanalen og velger en i «**Captcha-logger**», under denne kanalen. Uten valgt kanal havner de i serverens loggkanal. Du finner også denne innstillingen under fanen «**Verktøy**» > «**RaidProtect-logger**», på linjen «**Captcha**».

Captcha-kanalen kan ikke motta logger, fordi uverifiserte medlemmer har tilgang til den: RaidProtect nekter å velge den som loggkanal, og nekter en kanal som mottar logger som captcha-kanal.

### Varsler på Captcha-skjermen {#alerts}

Captcha-skjermen viser felt når noe hindrer verifiseringen i å fungere som den skal:

<details>
<summary>De fire mulige varslene og hvordan du løser dem</summary>

- **Kanal usynlig ved ankomst:** verifiseringskanalen er ikke blant standardkanalene i Discords onboarding. Klikk på «**Flytt til** _kategori_» eller «**Opprett en ny kategori**» for at vi skal rette det, eller følg [veiledningen om onboarding](../guides/onboarding.md).
- **Lekkasjer av rollen @Ikke verifisert:** roller som Discords onboarding gir samtidig som **@Ikke verifisert** omgår verifiseringen, rollen **@Ikke verifisert** har tillatelser, **@everyone** har tillatelsen `ADMINISTRATOR`, eller kanaler er fortsatt synlige for medlemmer under verifisering (eller i jail). Knappen «**Rett opp**» stenger de berørte kanalene. Hvis det er med vilje, holder «**Merk som OK**» varselet slått av, som unntakene i [revisjonen](./audit.md#ignore).
- **Verifiseringsnivået Høy:** dette Discord-nivået gjør at medlemmer må vente 10 minutter før de kan skrive. Captchaet filtrerer allerede inngangen: nivået som anbefales sammen med captcha, er **Middels**.
- **Manglende tillatelser:** RaidProtect trenger `KICK_MEMBERS` og `MANAGE_ROLES`.

</details>

Når problemet er løst, klikker du på «**Oppdater**».

### Teste captchaet {#test-mode}

Det er ingenting å slå på: et teammedlem som allerede er verifisert (eieren, eller et medlem med tillatelsen **Administrator** eller **Administrer server**) kan alltid klikke på «**Verifiser**» for å ta captchaet på nytt. Forsøkene og løsningstiden gjelder som for en nyankomne. Ingenting gjennomføres: captcha-loggen («**Teamtest**») sier hva som ville ha skjedd.

Knappen «**Test captcha**», øverst på Captcha-skjermen, åpner også Activityen på samme måte (samme tillatelse kreves), også før du har valgt en verifiseringskanal.

## ✨ Tilleggsfunksjoner {#additional-features}

### Autorolle {#autorole}

Autorollen stilles ikke lenger inn i captchaet: den er flyttet til [Automatiske roller](./onboarding.md#autorole) under fanen «**Ankomster**», som godtar flere roller. Den gamle innstillingen din er overtatt automatisk. Når captchaet er aktivt, gis disse rollene etter at captchaet er bestått.

:::tip Gi medlemsrollen etter verifiseringen
Legg rollen som åpner kanalene dine, blant de automatiske rollene: den gis først når captchaet er bestått, så en konto som ikke er verifisert, ser ikke kanalene dine hvis de er forbeholdt denne rollen.
:::

### Send et medlem tilbake til captchaet {#reverify}

Virker en konto mistenkelig etter ankomsten, eller ble den verifisert før du slo på captchaet? Send den tilbake til captchaet:

- med kommandoen ```/reverify (member) [reason]```;
- eller med et høyreklikk på medlemmet: **Apper** → **Send til captcha**.

Medlemmet mister rollene sine, får **@Ikke verifisert** og tar verifiseringen på nytt som en nyankomne. Hvis medlemmet består, får det rollene sine tilbake. Hvis medlemmet feiler, gjelder regelen din for mislykket captcha (utkasting, jail eller blokkering), i tillegg til [fristen før utkasting](#timeout). Tilbakesendingen lagres i medlemmets saksmappe som en sanksjon av typen «**Sendt tilbake til captcha**».

Du må ha tillatelsen **Gi medlemmer timeout**, og RaidProtect trenger **Administrer roller** og **Kast ut medlemmer**. Tilbakesending nektes for serverens eier, for et medlem hvis høyeste rolle står på samme nivå som din eller over, for et medlem som allerede er under verifisering, og for et medlem i jail: opphev jailen først, ellers ville et bestått captcha gi tilbake tilgangen som jailen fjerner.

### Hopp over captchaet (bypass) {#bypass}

Bruk kommandoen: ```/bypass captcha [user]```

Erstatt `[user]` med ønsket [ID](../guides/id.mdx). Brukeren får 10 minutter på seg til å bli med på serveren uten å måtte løse captchaet. Hvis brukeren allerede er på serveren, blir captchaet løst automatisk. Du kan også bruke kommandoen uten å oppgi en bruker for å se den gjeldende listen over bypass-brukere.

:::tip Hvem er det for?
For en person du stoler på som må inn uten å vente: en partner, en gjest, en moderator du nettopp har ansatt. Si fra at personen må bli med innen 10 minutter etter kommandoen.
:::

## 🤝 Captcha og anti-raid, bedre sammen {#raid}

Captchaet samarbeider med de andre beskyttelsene for ankomster:
- **[Auto RaidMode](./raid-mode.md#action):** med handlingen «**Send til captcha**» tar nyankomne i en bølge captchaet i stedet for å bli kastet ut. Med «**Captcha på vent under raidet**» venter de bak captchaet og tar det etter bølgen.
- **[Minstealder for konto](./onboarding.md#minage):** handlingen «**Hold tilbake ved inngangen**» stopper en for ny konto på et captcha som den ikke kan løse før alderen er nådd.
- **[DISCON](./discon.md#captcha):** fra og med nivå 4 aktiveres captchaet hvis det er konfigurert, selv om du hadde deaktivert det. Fra og med nivå 3 kreves det av alle nyankomne, uansett utløsing.

## Ofte stilte spørsmål {#faq}

### Hvor lang tid har man på å løse captchaet?

Medlemmet har 3 forsøk som standard (1 til 10) og 30 sekunder som standard til å løse puslespillet (kan deaktiveres, opptil 5 minutter), regnet fra den første oppgaven. Ingen frist før utkasting gjelder som standard, men du kan angi en på opptil 1 time (24 timer med [Premium](/no/premium)).

### Hva skjer hvis et medlem feiler captchaet?

Når forsøkene er brukt opp, blir medlemmet kastet ut av serveren, eller satt i jail eller blokkert i 10 minutter før et nytt forsøk hvis du har valgt det. Hver brukt opp runde noteres på medlemmet, selv om det forlater serveren, etter et mislykket forsøk som ved oppbrukte forsøk: hvis det feiler en andre gang på under 24 timer, låses captchaet i 24 timer og medlemmet kan ikke prøve igjen, heller ikke ved å forlate serveren og komme tilbake. Et bestått captcha fjerner låsen. Se [24-timerslåsen](#lock).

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
