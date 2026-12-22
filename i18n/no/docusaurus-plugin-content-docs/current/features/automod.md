---
title: Automod
description: "RaidProtects Automod stiller inn Discords AutoMod (omtalespam, spam, flaggede ord, dine egne ord, regex og ferdiglagde regler, medlemmenes navn), analyserer lenker og fjerner automatisk svindelbilder, filer med nektede filtyper og referanser til andre Discord-servere: invitasjoner, videresendte meldinger, lenker til kanaler eller arrangementer og servermerker."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtects **Automod** samler filtrene som automatisk fjerner uønsket innhold så snart det postes. Hvert filter har sin egen sanksjon for den som skrev meldingen.

Filtrene vises i rekkefølgen Bilder, Filer, Lenker, Meldinger, Andre servere, Medlemsprofiler og deretter Discords filtre.

Slik åpner du den:

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. Åpne fanen «**Beskyttelse**».
3. Klikk på «**Konfigurer**» ved siden av «**Automod**».

<Settings start="automod" />

:::tip
Så lenge et filter er slått av, minner bunnen av skjermen om det: «**Filteret er deaktivert**: reglene ovenfor gjelder ikke», med en knapp «**Aktiver**».
:::

## 🖼️ Svindelbilder {#images}

Filteret **Bilder** sletter kjente svindelbilder (kryptosvindel, falske giveaways, falske kasinotilbud) og sanksjonerer den som la dem ut. Det er **aktivt som standard**, uten at du trenger å sette opp noe.

Alle detaljene, sanksjonen og bildekatalogen finner du på siden [Svindelbilder](./scam-images.md).

## 📎 Filtyper {#files}

Filteret **Filtyper** sletter filer med en nektet filtype. Du kan blokkere visse filtyper (svarteliste) eller bare tillate visse (hviteliste), for hele serveren eller kanal for kanal. Teamet ditt (tillatelsene **Administrer server** eller **Administrer meldinger**) rammes aldri.

Filer i en videresendt melding teller også, og en tråd følger reglene til kanalen sin.

### Konfigurasjon {#files-config}

1. I Automod klikker du på «**Konfigurer**» ved siden av «**Filer**» (filteret Filtyper).
2. Slå på filteret med bryteren øverst til høyre.
3. Under «**Hele serveren**» velger du en modus: «**Deaktivert**», «**Svarteliste**» eller «**Hviteliste**».
4. Kryss av for **grupper** (Kjørbare filer, Bilder, Videoer, Lyd, Arkiver, Dokumenter) og/eller skriv inn andre filtyper atskilt med komma, for eksempel `exe, msi`. Punktumet er valgfritt. En regel godtar høyst 50 frie filtyper, i tillegg til gruppene.

<Settings start="files" />

:::warning
En hviteliste uten filtype godtar ingen filer: alle filer som sendes, slettes.
:::

### Regler per kanal og per kategori {#files-channels}

I velgeren «**Legg til, endre eller fjern en kanal**» velger du «**Legg til en kanal**» for å gi en regel til en kanal, en tråd eller en kategori, eller en kanal som allerede har en regel for å endre den. For å fjerne en regel velger du modusen «**Slett**». En kategoriregel gjelder for alle kanalene i den.

Reglene legges sammen, bortsett fra for en filtype som flere regler nevner: da avgjør den **mest presise** regelen (kanal, deretter kategori, deretter server). For eksempel slipper en `.exe` som er tillatt i en kanal gjennom, til tross for serverens svarteliste. En filtype som ingen regel nevner, går gjennom alle reglene.

| | Gratis | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Regler per kanal** | 1 (den første kanalen som får en regel) | 20 kanaler eller kategorier |
| **Kategoriregel** | Nei | Ja |

Uten Premium beholdes de overskytende reglene, men de er inaktive.

### Ødelagte filer {#files-disguised}

En fil som er gitt nytt navn for å gi seg ut for å være et bilde eller en video (en `.exe` omdøpt til `.png`), gjenkjennes: Discord kan ikke lese den som et ekte bilde. En hviteliste nekter den alltid. Alternativet «**Nekt alltid ødelagte filer**» sletter den også i alle kanaler, selv uten hviteliste.

### Sanksjon {#files-sanction}

Hver nektede fil slettes sammen med meldingen. Under «**Sanksjon for slettede meldinger**» kan du i tillegg velge en sanksjon for den som skrev den, eller «**Bare slett meldingen**». Sanksjonen gis høyst én gang i minuttet per medlem.

Hver slettede melding noteres i [modereringsloggene](./moderation.mdx#logs) dine, med filen, kanalen og filtypen det gjelder. Sanksjonene vises i [sanksjonshistorikken](./sanctions.mdx) med årsaken «Fil med en avvist filtype».

### Unntak {#files-ignored}

Nederst på skjermen klikker du på «**Rediger**» ved siden av «**Unntak**» for å velge rollene og medlemmene hvis filer alltid slipper gjennom, høyst 25 for hver velger. For en kanal gir du den heller [sin egen regel](#files-channels).

## 🌐 Lenker {#links}

Skjermen **Lenker** samler alt som gjelder lenker postet i meldinger: blokkere dem, analysere dem, sortere invitasjoner, og én felles liste over tillatte domener.

Du kan gjøre det på to måter:

- **[Blokker lenker](#links-block)**: alle lenker nektes, unntatt dem du tillater.
- **[Analyser lenker](#links-scan)**: lenkene slipper gjennom, og RaidProtect sletter bare dem som er et problem.

Du kan slå på begge: da kontrollerer analysen det blokkeringen slipper gjennom (unntatte roller og kanaler, tillatte domener).

For å åpne den klikker du på «**Konfigurer**» ved siden av «**Lenker**» i Automod.

<Settings start="links" />

### Blokker lenker {#links-block}

Discord nekter alle meldinger som inneholder en lenke, før de sendes, unntatt lenker til dine [tillatte domener](#links-domains). Det er den [ferdiglagde regelen](#rules-catalog) «**Lenker**» under Meldinger: den har de samme innstillingene (unntak, melding til avsenderen, sanksjon) og sendes til Discord når du klikker på «**Lagre**».

En GIF fra velgeren i Discord regnes som en lenke. Legg til `tenor.com` i de tillatte domenene for å slippe GIF-er gjennom.

### Lenkeanalyse {#links-scan}

RaidProtect følger hver lenke som postes, helt til målet, også når den er forkortet eller skrevet uten `https://`, og sammenligner den med lister over skadelige nettsteder. Redigerte meldinger kontrolleres også. Analysen er deaktivert som standard:

1. På skjermen Lenker klikker du på «**Konfigurer**» ved siden av «**Lenkeanalyse**».
2. Slå den på med bryteren øverst til høyre.
3. Under «**Slettede lenker**» krysser du av for det RaidProtect skal slette.
4. Under «**Handling**» velger du hva som skjer etterpå.

<Settings start="linkScan" />

| Type lenke | Hva den omfatter | Fra starten |
| --- | --- | --- |
| **Farlige lenker** | Phishing, svindel, virus eller IP-logger, som lagrer IP-adressen til medlemmene. | Slettes |
| **Mistenkelige lenker** | Etterligner et kjent nettsted eller omdirigerer på en unormal måte. Ingenting er bevist: nettstedet kan være ærlig. | Varsles |
| **Nettsteder for voksne** | Pornografi og erotikk. | Slipper gjennom |
| **Støtende nettsteder (gore)** | Ekte vold, skader. | Slipper gjennom |
| **Pengespill** <span className="badge-premium">Premium</span> | Nettkasinoer og spill på nett. | Slipper gjennom |
| **Datingsider** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic og andre datingsider. | Slipper gjennom |
| **Piratkopiering** <span className="badge-premium">Premium</span> | Filmer, serier, spill og programvare som deles ulovlig. | Slipper gjennom |
| **Forkortede lenker og omdirigeringer** <span className="badge-premium">Premium</span> | bit.ly og lignende, eller en lenke som fører til et annet nettsted. | Slipper gjennom |

Hvis du fjerner krysset for farlige eller mistenkelige lenker, får teamet ditt likevel et varsel om dem. Nettsteder for voksne og støtende nettsteder er fortsatt tillatt i 18+-kanaler. En forkortet lenke følges alltid: hvis den fører til et farlig nettsted, behandles den som en farlig lenke, uten Premium.

### Handling {#links-action}

Handlingen gjelder for alle lenkene du har krysset av for:

- «**Bare sletting av meldingen**»: meldingen forsvinner, uten sanksjon.
- «**Slett og send et varsel**»: meldingen forsvinner, og teamet ditt velger sanksjonen fra [varselet](#links-alerts).
- **En sanksjon**: meldingen forsvinner, og avsenderen sanksjoneres automatisk, med varigheten du velger. Et medlem får maks én sanksjon per minutt.

Avsenderen av en slettet melding får beskjed i kanalen med en kort melding, som fjernes etter 8 sekunder. Du kan slå den av under «**Varsler**».

### Varsler {#links-alerts}

Hvert varsel er en [rapport](./reports.md): det viser lenken, adressen den fører til, og årsaken. Teamet ditt tar hånd om det, velger en sanksjon, sletter meldingen med «**Slett meldingen**» eller slipper nettstedet gjennom i fremtiden med «**Tillat dette domenet**».

Å slette meldingen krever tillatelsen **Administrer meldinger**, og å tillate et domene krever **Administrer server**.

Varslene kommer til [rapportkanalen](./reports.md#config-channel) din, eller til modereringsloggene hvis du ikke har noen. Klikk på «**Rediger**» ved siden av «**Varsler**» for å velge en annen kanal, rollen som skal nevnes, eller ikke å nevne noen. En omtale sendes maks hvert 5. minutt.

### Tillatte domener {#links-domains}

Én felles liste gjelder for både blokkeringen og analysen, underdomener inkludert. Skriv domenene som `eksempel.no`, ett per linje eller skilt med komma. Hver endring gjelder med en gang.

Et tillatt domene slettes aldri av analysen. Hvis det står på en liste over skadelige nettsteder, får du et varsel. Hvis det omdirigerer til et annet nettsted, er det målet som kontrolleres.

**Grenser:** 25 domener, 100 med [Premium](/no/premium).

### Invitasjoner {#links-invites}

Discord-invitasjoner stilles inn under [Andre servere](#servers), og skjermen Lenker minner om hva som skjer med dem. Når «**Blokker lenker**» er aktivt:

- hvis Andre servere sorterer dem med en liste, slipper blokkeringen dem gjennom, og listene dine avgjør;
- ellers blokkeres de som andre lenker.

Alternativet «**Blokker også invitasjoner**», i regelen Lenker, nekter alle invitasjoner, også de som listene dine godtar.

### Test en lenke {#links-test}

Nederst på skjermen for analysen klikker du på «**Test en lenke**» og limer inn adressen: RaidProtect følger den og forteller hva som ville skjedd med den, uten å slette noe.

### Unntak {#links-ignored}

Som standard kontrollerer analysen verken teamet ditt (tillatelsen **Administrer server** eller **Administrer meldinger**) eller boter. Under «**Unntak**» kan du ta dem med, unntatt eieren av serveren, og velge kanaler, roller og medlemmer der lenkene alltid slipper gjennom. En bot sanksjoneres aldri, bare meldingen slettes.

### Avanserte innstillinger <span className="badge-premium">Premium</span> {#links-advanced}

Med [Premium](/no/premium) har hver type lenke sin egen handling: varsle, slette, slette og varsle, eller slette og sanksjonere. Du velger også hvilke temaer som er tillatt i 18+-kanaler.

## ✉️ Meldinger {#rules}

Reglene for **Meldinger** blokkerer ord, regex eller RaidProtects [ferdiglagde regler](#rules-catalog) i meldinger. Som [Discords filtre](#discord) går de gjennom Discords AutoMod: meldingen blokkeres før den sendes.

Discord godtar bare 6 ordregler per server. RaidProtect samler alle reglene dine i dem, opptil **25 regler**: «**Plass hos Discord**» viser hvor mange av de 6 som er i bruk, også de som brukes av andre administratorer eller andre boter. Med [Premium](/no/premium) [bruker RaidProtect selv](#rules-raidprotect) reglene som ikke får plass der.

For å åpne dem klikker du på «**Konfigurer**» ved siden av «**Meldinger**» i Automod.

<Settings start="contentRules" />

### Legge til en regel {#rules-add}

Velg regeltypen i menyen «**Legg til en regel…**»:

| Type | Hva regelen blokkerer |
| --- | --- |
| **Liste over ord** | Meldinger som inneholder et av ordene. Ett ord eller uttrykk per linje, maks 60 tegn hver og maks 1 000 ord. Discords jokertegn godtas: `ord*` blokkerer det som begynner med «ord», `*ord*` alt som inneholder det. |
| **Regex** | Meldinger der en av regexene finner et treff. Én regex per linje, maks 10, maks 260 tegn hver, i Discords dialekt (Rust): uten lookahead, lookbehind eller tilbakereferanser. En regex som Discord ville avvist, varsles før lagring, sammen med delen som skaper problemet. Bare for de erfarne: en dårlig skrevet regex blokkerer vanlige meldinger. Prøv den først på [regex101](https://regex101.com/?flavor=rust). |
| **Omtaler** | Omtaler av medlemmer og roller som skrives i en melding: alle unntatt de valgte, eller bare de valgte (maks 25 medlemmer og 25 roller). Pingen i et svar går alltid gjennom, og `@everyone` og `@here` berøres ikke. |
| **Ferdiglaget regel** | Se [Ferdiglagde regler](#rules-catalog). |

En ordregel kan også få regex, og omvendt: skjermen har en linje «**Blokkerte ord**» og en linje «**Regex**», og regelen blokkerer meldingen så snart en av dem finner noe. Et **eksempel** på en melding som skal blokkeres, anbefales: se [Kontroller](#rules-checks).

En server har maks 25 regler for meldinger. For å legge til en til må du slette en annen.

### Ferdiglagde regler {#rules-catalog}

RaidProtect skriver og vedlikeholder disse reglene for deg:

| Regel | Hva den blokkerer |
| --- | --- |
| **Innebygde emojier** | Unicode-emojier (😀, 🎉 …), flagg inkludert. Egendefinerte emojier fra servere går gjennom, og det gjør også de du legger til under «**Tillatte emojier**». |
| **Tillatte alfabeter** | Meldinger skrevet i et annet alfabet enn de valgte (latinsk, kyrillisk, gresk, hebraisk, arabisk, koreansk, japansk, kinesisk, thai, indisk). Tall, tegnsetting og emojier går alltid gjennom. |
| **Zalgo** | Tekst overlesset med stablede aksenter, som flyter over på meldingene rundt. |
| **Usynlige tegn** | Usynlige mellomrom som brukes til å omgå filtre eller sende tomme meldinger. |
| **Lenker** | Meldinger som inneholder en lenke, også maskerte lenker og lenker skrevet uten `https://` til domeneendelsene svindlere bruker mest (`.top`, `.cfd`, `.sbs`, `.xin`…). Den kan også slås på fra skjermen [Lenker](#links-block) og følger dine [tillatte domener](#links-domains). |
| **Invitasjoner** | Alle Discord-invitasjoner, unntatt den egendefinerte adressen til serveren din. Den slås også på med modusen «**Alle nektet**» under [Andre servere](#servers-working). |
| **Formatering** | Formateringen du velger: store overskrifter, liten tekst, sitater, lister, kodeblokker, spoilere, maskerte lenker. |

Når en regel har en ny versjon, står det på linjen «**Versjon**». Uten Premium klikker du på «**Oppdater**». Med [Premium](/no/premium) går den selv over til den nyeste versjonen.

### Innstillinger for en regel {#rules-settings}

Klikk på en regel i «**Rediger en regel…**» for å stille inn:

| Innstilling | Virkning |
| --- | --- |
| «**Tillatte ord og unntak**» | De tillatte ordene utløser aldri regelen, selv om de inneholder et blokkert ord: maks 100, maks 60 tegn hver, jokertegn `*` godtas. Reglene Zalgo, Usynlige tegn og Formatering har ingen. Unntakene er rollene og kanalene eller kategoriene (maks 25 av hver) der meldinger går gjennom. En kategori dekker alle kanalene sine. Discord godtar 20 roller per regel: over det må regelen [brukes av RaidProtect](#rules-raidprotect). Ett enkelt medlem kan ikke unntas. |
| «**Navn, melding og årsak**» | Navnet på regelen, meldingen som vises til forfatteren av den blokkerte meldingen i stedet for Discords melding, og årsaken som legges ved sanksjonene. En egen melding for regelen koster den én av Discords 6 regler, som den bare deler med regler som har samme melding. |
| «**Sanksjon**» | RaidProtect-sanksjonen som gis når regelen blokkerer en melding. En ny regel starter med en timeout på 10 minutter. «**Ingen, bare blokkert melding**» gir ingen sanksjon. Hvis flere regler blokkerer den samme meldingen, gjelder den tyngste sanksjonen. |
| «**Eksempler**» | Meldinger regelen skal blokkere, og andre, lignende meldinger den skal slippe gjennom. Maks 10 i hver liste. Når en melding som skal slippe gjennom, blir blokkert, viser skjermen ordet eller regexen som er årsaken. |

Under beskrivelsen av regelen viser en linje hvor den kjører: «**Discord, regelen «Meldinger»**», «**RaidProtect**» med Premium, eller «**Ikke brukt**» med årsaken (Discords 6 regler er fulle, for mange unntak, et mønster Discord ikke kan lese).

Når Discords 6 regler er fulle, går plassene til de eldste reglene. Uten Premium viser listen det: deaktiver en regel som kan vente, så går plassen videre til neste regel ved lagring. Hvis en overtatt regel ikke finner plass, varsler skjermen om at originalen slettes fra Discord uten å bli erstattet: gjør plass til den, eller fjern den for å beholde originalen.

### Regler som brukes av RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Med [Premium](/no/premium) blir en regel som ikke får plass hos Discord, brukt av RaidProtect, med de samme ordene, de samme unntakene og den samme sanksjonen. Det skjer når:

- Discords 6 ordregler er fulle;
- regelen unntar mer enn 20 roller;
- Discord ikke kan lese mønsteret;
- en [profilregel](#profile-raidprotect) har egne unntak, eller serverens profilregel tilhører en administrator eller en annen bot.

Discord blokkerer en melding før den sendes. RaidProtect sletter den derimot rett etterpå, og kontrollerer også redigerte meldinger. Medlemmer med tillatelsen **Administrator** eller **Administrer server** rammes aldri, akkurat som hos Discord.

«**Kjørebudsjett**» øverst i listen viser hvor stor del disse reglene allerede bruker. En regel som ville sprengt budsjettet, avvises: gjør den enklere, eller deaktiver en annen. Hvis en regel blir for tung å kontrollere, slår RaidProtect den av, og det står på skjermen til regelen: endre mønsteret for å starte den på nytt.

Hvis serveren mister Premium, beholdes disse reglene, men de brukes ikke lenger.

### Kontroller før lagring {#rules-checks}

Før lagring tester RaidProtect hver regel:

- eksemplene kjøres på nytt ved hver endring: regelen må blokkere meldingene som skal blokkeres, og slippe de andre gjennom;
- den prøves på vanlige meldinger og kallenavn, på flere språk. Hvis den ville blokkert en merkbar andel av dem, varsler RaidProtect deg med eksempler, og over en viss grense nekter den å lagre regelen;
- en regel som ville blokkert alle meldinger, eller som allerede finnes fra før, avvises.

En regel som må rettes, hindrer lagring: skjermen sier hvilken og hvorfor.

### Lagre {#rules-save}

Endringene dine venter til du klikker på «**Lagre**»: da sendes de til Discord på én gang. «**Forkast endringene**» går tilbake til den sist lagrede versjonen. Automod-skjermen minner om endringer som ikke er lagret, og hvem som gjorde dem.

:::warning
RaidProtect trenger tillatelsen **Administrer server** for å opprette AutoMod-reglene sine, og **Gi medlemmer timeout** for å gi timeouts.
:::

### Regler fra andre administratorer {#rules-adopt}

RaidProtect endrer ikke ordregler som er opprettet av en administrator eller en annen bot. De står oppført i «**Regler fra andre administratorer**».

Velg en i «**Overta en regel…**» for å styre den fra RaidProtect: den blir én regel, med ordene, regexene, unntakene og meldingen, og originalen slettes når RaidProtects regler er opprettet.

## 🔗 Andre servere {#servers}

Filteret **Andre servere** kontrollerer det som viser til andre Discord-servere: **invitasjoner**, **videresendte meldinger**, **kanallenker** og **arrangementslenker**, samt **servermerkene** medlemmene dine viser. Det stopper vill reklame og konkurrerende eller ondsinnede servere, uten å røre partnerne dine.

### Hvordan fungerer det? {#servers-working}

Tre atferder stilles inn hver for seg, hver på en av disse modusene:

- «**Deaktivert**»: ingenting filtreres.
- «**Svarteliste**»: serverne på listen nektes, de andre slipper gjennom.
- «**Hviteliste**»: bare serverne på listen slipper gjennom, alle de andre nektes.
- «**Alle nektet**», bare for invitasjoner: Discord nekter alle invitasjoner før de sendes, uten å ta hensyn til listene dine. Det er den [ferdiglagde regelen](#rules-catalog) «**Invitasjoner**».

| Atferd | Hva som skjer hvis den nektes |
|---|---|
| **Invitasjon** | Meldingen som inneholder invitasjonen, slettes. Lenker med `ptb.` og `canary.` teller også, og invitasjoner skjult i en embed, en komponent eller en videresendt melding leses, det samme gjelder meldinger som redigeres i etterkant. |
| **Videresendt melding eller kanallenke** | Meldingen som er videresendt fra denne serveren, eller som inneholder en lenke til en av kanalene eller arrangementene, slettes. |
| **Vist servermerke** | Medlemmet settes i **karantene** med [jail-rollen](./sanctions.mdx#jail). Karantenen oppheves så snart medlemmet fjerner merket. |

Din egen server slipper alltid gjennom, med hvilken som helst av invitasjonene sine, og teamet ditt (tillatelsene **Administrer server** eller **Administrer meldinger**) rammes aldri. Invitasjoner og servermerker fra RaidProtects servere slipper også alltid gjennom.

### Konfigurasjon {#servers-config}

1. I Automod klikker du på «**Konfigurer**» ved siden av «**Andre servere**».
2. Slå på filteret med bryteren øverst til høyre, og velg deretter en modus for hver atferd.

<Settings start="serverRefs" />

#### Venne- og gruppeinvitasjoner <span className="badge-premium">Premium</span> {#servers-private}

En invitasjon til en venn eller en privat gruppe fører ikke til noen server. Nederst på skjermen med [listene](#servers-lists) styrer velgeren «**Invitasjoner til venner og grupper**» hva som skjer med dem, så snart modusen «**Invitasjon**» ikke står på «**Deaktivert**»:

- «**Følg listen**» *(standard)*: de slipper gjennom på svartelisten og slettes på hviteliste.
- «**Alltid tillatt**»: godtatt, uansett liste.
- «**Alltid slettet**»: slettet, uansett liste.

Uten Premium følger de alltid listen.

:::tip
Hvis du forlater skjermen til et filter du har endret uten å ha slått det på, foreslår RaidProtect at du slår det på før du går («**La den være deaktivert**» er forhåndsvalgt).
:::

### Sanksjon {#servers-sanction}

Hver nektede melding slettes. Under «**Sanksjon for slettede meldinger**» kan du i tillegg velge en sanksjon for den som skrev den, eller «**Bare slett meldingen**». For en timeout, mute, jail eller utestengelse velger du også varigheten.

Sanksjonen gis høyst én gang i minuttet per medlem: et medlem som limer inn flere invitasjoner på rad, sanksjoneres bare én gang.

Hvis [Discords AutoMod](./anti-spam.mdx#automod) allerede har blokkert meldingen, er det ingenting å slette: vi gir bare vår sanksjon hvis den er strengere enn Discords.

### Unntak {#servers-ignored}

Skjermen «**Unntak**» samler det filteret alltid lar slippe gjennom, høyst 25 for hver velger:

- «**Ignorerte kanaler og kategorier**»: for eksempel partnerskapskanalen din. Ingen melding fra disse kanalene, trådene deres eller kanalene i disse kategoriene slettes eller sanksjoneres. Kunngjøringskanaler og forum kan også velges.
- «**Ignorerte roller**»: ingen melding fra et medlem som har en av disse rollene, slettes eller sanksjoneres.
- «**Ignorerte medlemmer**»: ingen melding fra disse medlemmene slettes eller sanksjoneres. Praktisk for et teammedlem som poster partnernes invitasjoner uten å ha tillatelsen Administrer meldinger.

Kontrollen av **vist servermerke** forblir aktiv i ignorerte kanaler: den gjelder medlemmet, ikke kanalen medlemmet skriver i.

### Serverlister {#servers-lists}

Listene har sin egen skjerm: på filterskjermen klikker du på «**Konfigurer**» ved siden av «**Lister**». Den samler, fra topp til bunn, svartelisten og de to bryterne dens, hvitelisten og de to bryterne dens, og deretter [venne- og gruppeinvitasjonene](#servers-private).

Hver liste har sin egen velger, «**Svarteliste**» og «**Hviteliste**», med antall servere den inneholder. En andre velger viser fortsettelsen av listen utover 25 servere.

1. I listens velger velger du «**Legg til servere**».
2. Lim inn en eller flere invitasjoner som fortsatt er gyldige (f.eks. `discord.gg/eksempel`), atskilt med komma, mellomrom eller linjeskift: navnet og ID-en til hver server leses ut av dem. En ID alene godtas ikke. En ugyldig eller utløpt invitasjon rapporteres uten å blokkere de andre.

En server som allerede er på en liste, bytter bare liste. For å fjerne servere markerer du dem i velgeren til listen deres.

**Grenser:** 25 servere per liste, 50 per liste med [Premium](/no/premium). Uten Premium er den andre velgeren nedtonet og kunngjør de 25 ekstra plassene. En server som går tilbake til gratis, beholder oppføringene sine.

#### Bryterne til listene {#servers-switches}

Fire brytere utfyller listene uten å ta plass i dem. Hver av dem leses som en oppføring i listen sin: «**Inkluder**» legger den til, «**Fjern**» tar den bort. Under svartelisten:

- «**Servere for 18+**»: nekter invitasjoner til en server som Discord markerer som 18+.
- «**Servere med under 1 000 medlemmer**»: nekter invitasjoner til små servere.

Under hvitelisten:

- «**Verifiserte servere**»: godtar invitasjoner til en server som er verifisert av Discord (merkevarer, utgivere, skapere) og til Discords offisielle servere, som Discord Town Hall og Discord Developers.
- «**Servere med over 10 000 medlemmer**»: godtar invitasjoner til store servere.

Bryterne til svartelisten brukes bare hvis «**Invitasjon**» står på svarteliste, og de til hvitelisten bare hvis den står på hviteliste (verifiserte servere gjelder også for de andre atferdene som står på hviteliste). En bryter uten virkning varsler om det under navnet sitt. Videresendte meldinger, kanallenker og servermerker har bare serverens ID: grensene for antall medlemmer og 18+ gjelder dem ikke. Din egen server og RaidProtects servere slipper alltid gjennom.

Med [Premium](/no/premium) kan de to grensene for antall medlemmer tilpasses: knappen «**Sett opp**» erstatter «**Ta med**» og åpner et vindu der du krysser av for bryteren og skriver inn antall medlemmer (opptil 1 000 000). Hvis feltet står tomt, brukes standardverdien, 1 000 for små servere og 10 000 for store.

:::tip
Hvis du bare vil tillate invitasjonene til partnerne dine, setter du «**Invitasjon**» til «**Hviteliste**» og legger partnerne dine til i hvitelisten. En tom hviteliste nekter alle invitasjoner til andre servere.
:::

### Logger {#servers-logs}

Hver sanksjon og hver karantene noteres i [modereringsloggene](./moderation.mdx#logs) dine, med serveren og kanalen det gjelder. En melding som slettes uten sanksjon («**Bare slett meldingen**»), noteres også. Sanksjonene vises i [sanksjonshistorikken](./sanctions.mdx), med årsakene «Invitasjon til en server avvist», «Venne- eller gruppeinvitasjon avvist» (Premium), «Videresendt melding, kanal- eller arrangementslenke fra en server avvist» eller «Servermerke avvist».

## 👤 Medlemsprofiler {#profile}

Reglene under **Medlemsprofiler** oppdager navn som skaper problemer: symboler for å havne øverst i medlemslisten, stiliserte bokstaver, andre alfabeter, eller ord og regex du velger selv. Medlemmet **settes i karantene av Discord**: så lenge navnet samsvarer, kan vedkommende ikke skrive, reagere eller bli med i en talekanal. Karantenen oppheves så snart medlemmet bytter navn.

Discord godtar bare **én profilregel per server**, med maks 10 regex og 1 000 ord. RaidProtect samler alle profilreglene dine i den, opptil **10 regler**: «**Discords profilregel**» viser hvor mye plass som er brukt. Med [Premium](/no/premium) [bruker RaidProtect selv](#profile-raidprotect) dem som ikke får plass der.

For å åpne dem klikker du på «**Konfigurer**» ved siden av «**Medlemsprofiler**» i Automod.

<Settings start="profileRules" />

### Legge til en regel {#profile-add}

Velg regeltypen i menyen «**Legg til en regel…**»:

| Type | Hva regelen oppdager |
| --- | --- |
| **Ordliste** | Navn som inneholder ett av ordene. Samme grenser og samme jokertegn som for [meldinger](#rules-add). |
| **Regex** | Navn der en av regexene finner et treff. Maks 10, i Discords dialekt. |
| **Hoisting** | Navn som starter med et symbol (`!`, `.`, `(`…) for å havne øverst i medlemslisten. |
| **Spesialtegn i navnet** | Navn med stiliserte bokstaver (𝓐, Ⓐ, Ａ, ᴀ), som slipper unna søket og filtrene. |
| **Tillatte alfabeter i navnet** | Navn skrevet med et annet alfabet enn de valgte (latinsk, kyrillisk, gresk, hebraisk, arabisk, koreansk, japansk, kinesisk, thai, indisk). Tall, tegnsetting og emojier slipper alltid gjennom. |

De tre siste er ferdiglagde regler, som RaidProtect vedlikeholder på samme måte som de for [meldinger](#rules-catalog).

### Unntatte roller og rolle for omdøping {#profile-common}

To innstillinger gjelder for alle profilreglene dine. Du velger dem øverst på skjermen «**Medlemsprofiler**»:

| Innstilling | Virkning |
| --- | --- |
| «**Unntatte roller**» | Medlemmene deres settes aldri i karantene på grunn av navnet. Maks 20 roller. |
| «**Rolle for omdøping**» | Gis til medlemmer i karantene og fjernes så snart navnet er rettet. Med tillatelsen **Endre kallenavn** kan de rette navnet selv. «**Opprett en for meg**» oppretter en rolle som bare har denne tillatelsen. |

:::warning
For å gi rollen for omdøping trenger RaidProtect tillatelsen **Administrere roller**, og rollen må ligge over rollen for omdøping. En rolle som har modereringstillatelser eller administreres av en integrasjon, gis aldri. Skjermen varsler hvis det er et problem.
:::

### Innstillinger for en regel {#profile-settings}

Klikk på en regel i «**Rediger en regel…**» for å stille inn navn, årsak, tillatte ord og, for en ord- eller regexregel, eksempler. En ord- eller regexregel kan også gi en «**Ekstra sanksjon**» i tillegg til karantenen, med årsaken som begrunnelse. «**Ingen, bare karantene**» gir ingen sanksjon. De ferdiglagde reglene setter i karantene, uten sanksjon.

Profilreglene går gjennom de samme [kontrollene](#rules-checks) og den samme [lagringen](#rules-save) som reglene for meldinger.

### Automatisk omdøping <span className="badge-premium">Premium</span> {#profile-rename}

Med [Premium](/no/premium) kan RaidProtect selv rette kallenavnet til et medlem i karantene, og dermed oppheves karantenen. Bryteren «**Automatisk omdøping**» finner du på skjermen til hver av de tre ferdiglagde reglene:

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

Med [Premium](/no/premium) kan en profilregel ha sine egne unntatte roller, i tillegg til dem som gjelder for alle reglene: klikk på «**Rediger**» ved siden av «**Tillatte ord og unntak**» på skjermen til regelen. Discord kan ikke gjøre dette, så RaidProtect bruker regelen selv, på samme måte som reglene som ikke får plass i Discords profilregel.

Navnet til medlemmene kontrolleres når de kommer inn, og ved hver endring. Et avvist navn setter medlemmet i karantene med [Jail-rollen](./sanctions.mdx#jail), og karantenen oppheves så snart navnet ikke lenger er et problem. Uten en Jail-rolle setter disse reglene ingen i karantene: skjermen varsler om det.

### Profilregel fra en administrator {#profile-adopt}

Hvis en administrator eller en annen bot allerede har opprettet profilregelen til serveren, tar den den eneste plassen: reglene dine kommer ikke inn så lenge den finnes (med Premium [bruker RaidProtect dem](#profile-raidprotect)). Velg den i «**Overta regelen…**»: ordene og regexene blir reglene dine, de unntatte rollene blir unntatt fra alle profilreglene dine, og originalen slettes ved lagring, rett før RaidProtects regel opprettes.

## 🛡️ Discords filtre {#discord}

**Discords filtre** er de tre filtrene i Discords AutoMod, stilt inn fra RaidProtect. Discord bruker dem selv: meldingen blokkeres før den sendes, og ingen ser den.

- **Omtalespam**: blokkerer en melding som omtaler for mange medlemmer og roller samtidig.
- **Spam**: blokkerer meldingene Discord gjenkjenner som spam. Discord avgjør selv hva som er spam.
- **Flaggede ord**: blokkerer ordene i listene Discord holder oppdatert.

For å åpne dem klikker du på «**Konfigurer**» ved siden av «**Discords filtre**» i Automod, og velger deretter et filter. Hvert filter slår du på med bryteren sin. Et filter som aldri er stilt inn, starter avslått.

:::warning
RaidProtect trenger tillatelsen **Administrer server** for å opprette og endre Discords AutoMod-regler.
:::

### Omtalespam {#discord-mentions}

- «**Omtaler per melding**»: velg høyst 5, 10, 15, 20, 30 eller 50 omtaler per melding (20 som standard), eller klikk på «**Egendefinert**» for et hvilket som helst tall fra 1 til 50. Hvert medlem og hver rolle teller én gang.
- «**Oppdagelse av omtaleraid**»: Discord oppdager også omtaler som sendes i salver over flere meldinger. Den er aktivert som standard.

### Flaggede ord {#discord-words}

- «**Discords lister**»: kryss av for listene som skal blokkeres: «**Banning**», «**Seksuelt innhold**» og «**Fornærmelser og skjellsord**». De to siste er avkrysset som standard.
- «**Tillatte ord**»: ord som aldri blokkeres, selv om de står i en liste. Ett ord per linje eller skilt med komma, høyst 60 tegn per ord og høyst 1 000 ord. Discords jokertegn `*` godtas.
- «**Ord tillatt av RaidProtect**»: ord som Discords lister feilaktig blokkerer på serverens språk. For fransk finnes det en liste som tillater det franske ordet «retard» («forsinkelse») og alle formene av det. Kryss av for den i vinduet for tillatte ord. RaidProtect holder disse listene oppdatert: de går over til den nyeste versjonen med [Premium](/no/premium), eller når du klikker på «**Oppdater reglene**» uten Premium.
- «**Mest blokkerte ord**» <span className="badge-premium">Premium</span>: de 20 ordene på Discords lister som har blokkert flest meldinger de siste 30 dagene. Velg dem i «**Tillat**» for å legge dem til i de tillatte ordene dine. RaidProtect lagrer bare ordet, aldri meldingen.

### Felles innstillinger {#discord-common}

Hvert filter har sine egne innstillinger:

| Innstilling | Effekt |
|---|---|
| «**Unntak**» | Rollene (høyst 20) og kanalene eller kategoriene (høyst 25) som filteret slipper gjennom. En kategori dekker alle kanalene sine. Discord tillater ikke å unnta ett enkelt medlem. |
| «**Melding til avsenderen**» | Meldingen Discord viser til avsenderen av den blokkerte meldingen. La den stå tom for å ikke vise noen. |
| «**Alarmkanal**» | Kanalen der Discord legger ut en alarm med den blokkerte meldingen. Uten kanal blir det ingen alarm. |
| «**Sanksjon**» | RaidProtect-sanksjonen som gis når Discord blokkerer en melding: advarsel, timeout (10 minutter som standard), mute, jail, utkastelse, softban eller utestengelse. «**Ingen, bare blokkert melding**» gir ingen sanksjon. |

Endringene sendes til Discord når du lagrer.

### Regler som allerede er opprettet i Discord {#discord-existing}

Discord godtar bare ett filter av hver type per server. Hvis du allerede har stilt inn ett i serverinnstillingene, overtar RaidProtect det med innstillingene og navnet: det endrer det, og erstatter det aldri.

## Ofte stilte spørsmål {#faq}

### Hvordan blokkerer jeg lenker på Discord-serveren min?

I `/settings` > Beskyttelse > Automod > Lenker slår du på «**Blokker lenker**», legger til dine [tillatte domener](#links-domains) og lagrer. Vil du slippe lenker gjennom og bare slette de farlige, slår du heller på [lenkeanalysen](#links-scan).

### Kan partnerne mine fortsatt dele invitasjonen sin?

Ja. Legg dem til i hvitelisten til filteret Andre servere, eller la dem stå utenfor svartelisten. Du kan også [ignorere kanalen](#servers-ignored) der du publiserer partnerskapene dine.

### Hva skjer når et medlem fjerner det nektede merket?

Karantenen oppheves automatisk.

### Filtreres moderatorene?

Nei. Medlemmer som har tillatelsen Administrer server eller Administrer meldinger, rammes aldri av filteret Andre servere.
