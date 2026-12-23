---
title: Captcha (verifiering)
description: "RaidProtects captcha stoppar selfbots och raider: varje ny medlem måste bevisa att hen är människa innan hen kommer in på din Discord-server."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

RaidProtects **captcha** ber varje ny medlem lösa ett litet pussel innan hen kommer in på din Discord-server. Det stoppar [selfbots](/sv/learn/self-bot) och [raider](/sv/learn/discord-raid) genom att sålla bort konton som inte är mänskliga.

Det är en av RaidProtects mest populära funktioner, och den är helt valfri. Du väljer själv när den ska gälla: vid varje ankomst, bara under en raid, eller även för misstänkta konton.

:::tip Varför en captcha?
En raid bygger nästan alltid på engångskonton som skapas i serie och som alla går med inom några sekunder. En människa löser ett litet pussel utan ansträngning, medan ett skript klarar det inte eller avslöjas. Captchan stoppar alltså de här kontona **innan** de hinner skriva ett enda meddelande.
:::

## ❓ Så fungerar captchan {#working}

Captchan bygger på rollen **@Overifierad** och kanalen **#verifiering**. När en användare går med på din server:
- **Väntläge:** vi ger hen rollen **@Overifierad**, som begränsar åtkomsten till kanalen **#verifiering**. Hen nämns där och omnämnandet tas sedan bort, så att hen hittar tillbaka till kanalen.
- **Prövning:** i kanalen klickar hen på knappen ”**Verifiera**” i meddelandet ”**Verifieringssystem**” och löser ett pussel i [RaidProtect-Activityn](#activity), utan att lämna Discord. Om du har valt [knappsatsen i Discord](#keypad) skriver hen i stället in en kod som visas i en bild.
- **Godkänd:** rollen **@Overifierad** tas bort och medlemmen kommer in på servern. Medlemmens [automatiska roller](./onboarding.md#autorole) och [välkomstmeddelandet](./onboarding.md#welcome-message) skickas i det ögonblicket.
- **Underkänd:** när försöken är slut kickas medlemmen, sätts i jail eller blockeras i några minuter innan hen kan försöka igen, beroende på din inställning. Varje förbrukad försöksomgång noteras på medlemmen, även om hen lämnar servern (också efter ett misslyckat försök): [ett andra misslyckande på under 24 timmar](#lock) låser captchan i 24 timmar.
- **Loggar:** varje ankomst noteras i loggkanalen tillsammans med datumet då kontot skapades, liksom godkända och underkända försök och utgångna tidsfrister. Loggen för ett godkänt försök anger vilken prövning som klarades (”**Activity-pussel**”, ”**Knappsats i Discord**” eller ”**Inskriven kod**”) och hur lång tid det tog.
- **Diagnos:** RaidProtect hittar själv problem med behörigheter, med kanalens synlighet i Discords [onboarding](../guides/onboarding.md) och med läckor i rollen **@Overifierad**, och erbjuder sig att åtgärda dem.

Meddelandet ”**Verifieringssystem**” ligger kvar för alla nyanlända: ett enda meddelande, alltid detsamma, och ingen kan skriva i **#verifiering**. Knappen ”**Översätt**” översätter det till medlemmens språk. Om meddelandet tas bort lägger RaidProtect upp det igen av sig självt vid nästa ankomst, när Captcha-skärmen öppnas eller med `/display`.

:::info
**Ingen kick som standard.** En ny captcha kickar inte medlemmar som inte löser den: de stannar kvar på servern, utan åtkomst, tills de har verifierats. Du kan ställa in en [tid före kick](#timeout).
:::
:::warning
**Hantering av behörigheter:** behörigheterna för rollen **@Overifierad** konfigureras automatiskt av RaidProtect. Du kan byta namn på rollen och kanalen, men ta inte bort dem. RaidProtect behöver behörigheterna `KICK_MEMBERS` och `MANAGE_ROLES` och måste ligga ovanför rollen **@Overifierad**.
:::

### Pusslet i Activityn {#activity}

Knappen ”**Verifiera**” öppnar **RaidProtect-Activityn**: medlemmen löser ett litet pussel direkt i Discord, på dator såväl som på mobil, i din servers färger och med kanallänkarna från din [onboarding](../guides/onboarding.md). På en [Premium](/sv/premium)-server som har en ikon visas den i stället för RaidProtect-loggan. När medlemmen är verifierad får hen se sitt [välkomstkort](./onboarding.md#welcome-message) där.

Activityn slumpar fram en av sina två uppgifter, bland dem som är markerade under [Svårighet](#difficulty):

- **Dra biten:** medlemmen drar loggan (eller din servers ikon) till dess plats.
- **Förbind punkterna:** medlemmen drar ett streck som förbinder punkterna i ordning (till exempel från 1 till 4), utan att lyfta fingret.

Under en raid, eller för en medlem som just har misslyckats, kan Activityn ge en svårare uppgift. Varje uppgift kontrollerar också medlemmens rörelse: ett alltför perfekt streck, ett som har spelats upp igen eller som skapats av ett skript upptäcks, även när biten hamnar på rätt plats.

<details>
<summary>Alla fall: misslyckat pussel, robot, granskning av teamet, nekat samtycke</summary>

- **Misslyckat pussel:** varje misslyckande förbrukar ett försök, och den inställda sanktionen utlöses när försöken är slut. Activityn meddelar först medlemmen utfallet, därefter tillämpas sanktionen.
- **Godkänd:** medlemmen verifieras när hen lämnar framgångsskärmen. Om hen klickar på ”**Verifiera**” under tiden gäller verifieringen direkt i stället för att Activityn startas om.
- **Robot:** en captcha som löses av en automat sanktioneras direkt, precis som när försöken tar slut: kick, jail eller blockering beroende på din inställning.
- **Granskning av ditt team:** vid tvivel blir medlemmen kvar vid ingången, utan att någon tid löper, och ditt team får en automatisk captcharapport. Den hamnar i kanalen för [anmälningar](./reports.md), annars i [captchans loggar](#logs), annars i serverns loggar. När rapporten har tagits om hand erbjuder den ”**Släpp in**”, ”**Koppla till en annan medlem**” (med [Identity Update](#activity-alts)) och ”**Avvisa**”, som tillämpar din åtgärd för misslyckad captcha (kick, jail eller blockering): sanktionsmenyn finns inte där.
- **Jail efter slut på försök:** den här jailen har ingen varaktighet och öppnar också en granskningsrapport. ”**Släpp in**” häver jailen och verifierar medlemmen, annars sanktionerar du medlemmen.
- **Nekat samtycke:** om [samtyckessteget](#consent) visas och medlemmen nekar till att enheten verifieras, får hen åtgärden för misslyckande, som när försöken har tagit slut (kick, jail eller blockering).
- **Radering av data:** en medlem kan begära att hens verifieringsdata raderas via [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Hen får då göra captchan igen, och hens sanktioner ligger kvar.

</details>

### Om Activityn inte öppnas {#fallback}

På vissa enheter startar Activityn inte. Efter några sekunder får medlemmen då en knapp, ”**Verifiera i webbläsaren**”: samma verifiering öppnas i webbläsaren, där hen loggar in med Discord. Länken går via Discords proxy, så RaidProtect ser inte heller då hens IP-adress. Om sidan inte heller öppnas skickar ett nytt klick på ”**Verifiera**” samma länk igen.

### Knappsatsen i Discord {#keypad}

Vissa medlemmar tvekar att öppna en Activity eftersom de tror att det är en bluff. Du kan i stället erbjuda dem en captcha som stannar helt i Discord: välj ”**Knappsats i Discord (avråds)**” i väljaren ”**Status**”.

- Knappen ”**Verifiera**” skickar medlemmen ett efemärt meddelande med en bild med en kod på 5 tecken (siffror och bokstäver från A till F) och en knappsats med 16 tangenter, som blandas för varje captcha. ”**Radera**” tar bort det som skrivits in.
- Koden bedöms när den är komplett. En felaktig kod kostar ett försök, med samma [försök och samma åtgärd vid misslyckande](#difficulty) som pusslet.
- Vid godkänt resultat ser medlemmen hur lång tid det är tills hen kommer in på servern (ungefär femton sekunder) och kan klicka på ”**Få aviseringar om åtgärder**” för att lägga till RaidProtect på sitt konto: hen får då besked om en sanktion även efter att ha lämnat servern.
- Meddelandet ”**Verifieringssystem**” förblir detsamma, och [teamets test](#test-mode) använder knappsatsen: bara resultatet visas, inget tillämpas.

:::warning Varför avråds den?
Knappsatsen upptäcker inte dubbelkonton, och en robot löser den lättare än Activityn. Captcha-skärmen påminner om det under statusen. Behåll Activityn, om inte dina medlemmar verkligen vägrar använda den.
:::

Att byta från Activityn till knappsatsen, eller tvärtom, låter captchans meddelande ligga kvar. [Activityns samtycke](#consent) gäller inte knappsatsen: dess väljare försvinner från skärmen.

### Integritet: ingen IP-adress {#privacy}

RaidProtect hämtar inte IP-adressen för de medlemmar som gör captchan, och Activityn visar det själv för medlemmen.

- **Kontroll av enheten:** för att upptäcka automater och dubbelkonton kontrollerar Activityn medlemmens enhet. Det vi läser av används för att känna igen en enhet som redan har setts, inte för att veta vem som använder den. Steget som informerar medlemmen och ber om hens samtycke ställer du in med [samtycket](#consent).

<details>
<summary>Vad RaidProtect läser av, och vad som inte läses av</summary>

- **I Discord, utan extern webbplats:** Activityn öppnas i Discord, och dess utbyten går via Discords proxy, som inte skickar medlemmens IP-adress till oss. Vi ser den aldrig, så vi kan varken spara eller jämföra den. Det gäller även [verifiering i webbläsaren](#fallback). Inte heller själva boten får den: Discord ger den inte till någon bot.
- **Ditt team ser bara resultatet:** godkänd, underkänd, granskning eller länk mellan dubbelkonton, aldrig enhetens egenskaper.

</details>

En medlem kan begära att hens verifieringsdata raderas via [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Om du vill förstå de olika sätten att verifiera medlemmar kan du läsa vår artikel om [captcha och verifiering på Discord](/sv/learn/captcha-discord).

### Dubbelkonton som captchan upptäcker <span className="badge-experiment">Experiment</span> {#activity-alts}

Med [Identity Update](./alt-accounts.md) upptäcker Activityn också nyanlända som sannolikt styrs av samma person som en medlem på din server:

<details>
<summary>Säker koppling, trolig koppling, koppling som inte tillämpas: vad som händer i varje fall</summary>

- **Säker koppling:** kontona länkas automatiskt i [`/alt`](./alt-accounts.md#alt). Captchans loggar flaggar det, med ”**Avlänka**” och ”**Behåll länkad**” i kontots meny ”...”. Om gruppen sanktioneras, eller om [Ett enda konto per person](./alt-accounts.md#single-account) håller kvar sina sekundära konton, får den nyanlända gruppens sanktion eller hamnar i karantän.
- **Trolig koppling:** om [Ett enda konto per person](./alt-accounts.md#single-account) är aktivt går medlemmen till granskning. ”**Koppla till en annan medlem**” länkar dem i `/alt` och släpper in medlemmen. Om inget konto har upptäckts ber ett fönster dig välja medlem (”**Konto som redan finns på servern**”). I annat fall kommer medlemmen in, och ditt team får en [varning om dubbelkonto](./alt-accounts.md#alerts): varje trolig konto har sin egen rad där, med ”**Länka**” och ”**Behåll avlänkad**” i dess meny ”...”. Ett val avgör raden och anger vem som gjorde det. Varningen är hanterad när alla dess rader är det.
- **Säker koppling som inte tillämpas:** inget länkas automatiskt om ett konto i gruppen tillhör serverns team, om den nyanlända är länkad till flera `/alt`-grupper, eller om båda kontona redan har sin egen grupp (två grupper slås aldrig ihop automatiskt). Kopplingen föreslås då för dig på samma sätt.

</details>

Du får bara se kontona på din server: ingenting sägs om andra servrar. Säkerheten som krävs för att teamet ska varnas, och den som krävs för att captchan ska länka av sig själv, ställs in under [varningar om dubbelkonton](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

Upptäckten av dubbelkonton ingår i **Identity Update**, som är under experiment: den är ännu inte tillgänglig på alla servrar.

</ExperimentCard>

## 🚪 Hur ställer jag in captchan? {#config}

Det är enkelt och snabbt att ställa in captchan.

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Ankomster**”.
3. Klicka på ”**Konfigurera**” bredvid ”**Captcha**”.
4. Välj kanalen där captchorna ska göras, eller använd knappen ”**Skapa en åt mig**”.
5. Klicka på ”**Aktivera**”. Rollen **@Overifierad** skapas och dess behörigheter sätts i alla kanaler.

Captchan startar med utlösningen **Alltid**, med 3 försök, 30 sekunder att lösa pusslet och ingen tid före kick. Därefter justerar du varje inställning från Captcha-skärmen, vars avsnitt nedan följer ordningen uppifrån och ned.

<Settings start="captcha" />

### Status {#display-mode}

Väljaren ”**Status**” slår på eller stänger av captchan:

| Val | Effekt |
|---|---|
| ”**På**” | Meddelandet ”**Verifieringssystem**” läggs upp i kanalen, och de nyanlända gör captchan enligt dess [utlösning](#trigger). |
| ”**Knappsats i Discord (avråds)**” | Som ”**På**”, men prövningen är en kod som skrivs på en [knappsats i Discord](#keypad), utan Activity. |
| ”**Stäng av**” | Ingen verifiering längre: de nyanlända kommer direkt in på servern. Din konfiguration sparas. |
| ”**Radera**” | Raderar konfigurationen och verifieringsrollen. RaidProtect ber dig bekräfta. |

:::tip
Om captchan ska hålla sig i bakgrunden utanför raider är det bättre att ställa in dess [utlösning](#trigger) på **Automatisk** än att stänga av den.
:::

### Utlösning {#trigger}

Väljaren ”**Utlösning**” bestämmer när de nyanlända gör captchan:

| Utlösning | När captchan gäller |
|---|---|
| **Alltid**, standard | Vid varje ankomst, utan villkor. |
| **Automatisk** | Bara under en raid eller en hög DISCON-nivå. De andra nyanlända kommer direkt in. |
| **Smart** | Som Automatisk, plus konton som verkar misstänkta. |

Med **Automatisk** gäller captchan under en raid bara om [Auto RaidMode](./raid-mode.md#action) är inställt på ”**Skicka till captcha**” eller ”**Captcha fryst under raiden**”, och under en [DISCON](./discon.md)-varning från nivå 3.

Utlösningen **Smart** bedömer profilen för varje nyanländ. En medlem som ditt team har godkänt manuellt anses aldrig vara misstänkt.

### Kanal och roll {#channel}

- **Verifieringskanal:** knappen ”**Ändra**” byter den kanal där meddelandet ”**Verifieringssystem**” läggs upp. En varningsikon visas där när kanalen har ett problem, se [skärmens varningar](#alerts). Samma skärm väljer också kanal för [captchans loggar](#logs).
- **Roll för medlemmar under verifiering:** rollen **@Overifierad**, som skapas vid aktiveringen. Den kan inte ändras från skärmen, men du kan byta namn på den i serverinställningarna.

### Svårighet {#difficulty}

Raden ”**Svårighet**” sammanfattar de här inställningarna. Klicka på ”**Ändra**” bredvid den för att ändra dem i ett fönster.

<SettingsModal name="captchaDifficulty" />

| Inställning | Värden | Standard |
|---|---|---|
| ”**Försök**” | från 1 till 10 försök | 3 försök |
| ”**Försöken slut**” | ”**Försöken slut: Kicka**”, ”**Försöken slut: Jail**” eller ”**Försöken slut: Blockera 10 min**” | Kicka |
| ”**Lösningstid**” | Avaktiverad, 15, 30 eller 45 sekunder, 1, 2, 3 eller 5 minuter: tiden som ges för att lösa pusslet, räknat från den första uppgiften | 30 sekunder |
| ”**Erbjudna uppgifter**” | ”**Pussel**” (dra biten till dess plats) och ”**Förbind punkterna**”, minst en: varje ny uppgift slumpas fram bland de markerade. Bara med Activityn | Båda |

:::info
Valet ”**Försöken slut: Jail**” sätter medlemmen i [jail](./sanctions.mdx#jail) i stället för att kicka hen. För det krävs en konfigurerad jailroll på fliken ”**Moderering**” > ”**Sanktioner**”. Valet ”**Försöken slut: Blockera 10 min**” låter medlemmen stanna kvar på servern: hen väntar i 10 minuter och börjar sedan om med nya försök.
:::

:::note
Oavsett vilken åtgärd du valt låser en andra förbrukad försöksomgång på under 24 timmar captchan i 24 timmar: se [24-timmarslåset](#lock).
:::

:::tip Exempel på inställning
För en communityserver som är öppen för alla: behåll utlösningen **Alltid**, 3 försök och 30 sekunder, med ”**Försöken slut: Blockera 10 min**”. En riktig medlem som gör fel försöker snabbt igen, medan ett skript slösar sin tid. För en mer sluten server, dit man mest kommer in via inbjudan, är utlösningen **Automatisk** bättre: captchan gäller då bara under en raid eller en hög DISCON-varning, enligt [Auto RaidMode](./raid-mode.md#action).
:::

### Påminnelse till overifierade <span className="badge-premium">Premium</span> {#reminder}

En medlem som inte har löst captchan glömmer den ofta. Med [Premium](/sv/premium) påminner RaidProtect: de dagar du väljer nämner RaidProtect rollen **@Overifierad** i captchakanalen och tar sedan bort sitt meddelande en till två sekunder senare. Varje medlem som inte har löst den får en avisering som för hen tillbaka till captchan, utan att kanalen behåller något spår.

Klicka på ”**Påminnelse**”, bredvid raden ”**Påminnelse till overifierade**”, för att ställa in den i ett fönster:

| Inställning | Värden |
|---|---|
| ”**Frekvens**” | ”**Varje dag**”, eller var 2:a till 7:e dag |
| ”**Tidsfönster, i serverns tidszon**” | ett intervall på 3 timmar, från ”**Mellan kl. 0 och 3**” till ”**Mellan kl. 21 och 0**” |
| ”**Utom de här dagarna**” | de veckodagar då påminnelsen inte skickas, till exempel helgen |

Sändningstiden varierar från dag till dag inom tidsfönstret, enligt [serverns tidszon](./transparency.md#recap-schedule). Inget skickas om ingen medlem har rollen **@Overifierad**. Om RaidProtect inte kan skriva i captchakanalen visar raden ”**Påminnelse till overifierade**” en varning och namnger de behörigheter som saknas.

### 24-timmarslås vid andra misslyckandet {#lock}

Varje förbrukad försöksomgång noteras på medlemmen, även om hen lämnar servern efteråt; en medlem som går efter ett misslyckat försök räknas också. Ett **andra misslyckande på under 24 timmar** låser captchan i 24 timmar: medlemmen kan inte försöka igen, inte ens genom att lämna servern och komma tillbaka.

- Med åtgärden ”**Blockera**” förlängs blockeringen till låsets slut, och misslyckandeloggen anger det.
- Ett lyckat captcha tar bort låset.
- Du behöver inte ställa in något: låset gäller varje server som använder captchan, och bara den servern.

### Tid före kick {#timeout}

Väljaren ”**Tid före kick**” erbjuder ”**Avaktiverad**” (standard), 5, 15 eller 30 minuter, 1 timme, eller ett ”**Eget värde**” från 30 sekunder till 1 timme, upp till 24 timmar med [Premium](/sv/premium). Tiden räknas från medlemmens ankomst: om hen inte är verifierad i tid får hen din åtgärd för misslyckande (kick, jail eller blockering). Tidsgränsen finns kvar efter en omstart av boten.

:::warning
När tiden är avaktiverad stannar overifierade konton kvar på servern och kan skriva DM till dina medlemmar. Ställ in en tid, eller stäng DM med [Stängda DM](./dm-lock.mdx). Över 15 minuter ber skärmen dig också att aktivera Stängda DM: under hela den tiden stannar overifierade konton kvar på servern.
:::

:::tip Vilken tid ska du välja?
En tid på 15 till 30 minuter ger en riktig medlem tid att komma tillbaka till Discord och göra captchan, samtidigt som konton som aldrig kommer tillbaka rensas bort.
:::

### Activity-samtycke {#consent}

Före pusslet kan Activityn visa ett steg som informerar medlemmen om vilka data som läses av och ber om hens samtycke. Väljaren ”**Activity-samtycke**” bestämmer vem det visas för:

| Val | Vem steget visas för |
|---|---|
| ”**Medlemmar i EES**”, standard | Medlemmar i Europeiska ekonomiska samarbetsområdet och de vars land är okänt, som behandlas som medlemmar i EES. |
| ”**Alla**” | Alla medlemmar, oavsett land. |

En medlem som nekar får din åtgärd för misslyckande, som när försöken har tagit slut.

### Loggar {#logs}

Om din server är populär kan captchans loggar fylla din huvudsakliga loggkanal. Om du vill skicka dem till en annan kanal klickar du på ”**Ändra**” bredvid verifieringskanalen och väljer sedan en kanal i ”**Captchans loggar**”, under den kanalen. Utan vald kanal hamnar de i serverns loggkanal. Du hittar också den här inställningen på fliken ”**Verktyg**” > ”**RaidProtect-loggar**”, på raden ”**Captcha**”.

Captchans kanal kan inte ta emot loggar, eftersom overifierade medlemmar har åtkomst till den: RaidProtect vägrar välja den som loggkanal, och vägrar en kanal som tar emot loggar som captchans kanal.

### Varningar på Captcha-skärmen {#alerts}

Captcha-skärmen visar rutor när något hindrar verifieringen från att fungera som den ska:

<details>
<summary>De fyra möjliga varningarna och hur du åtgärdar dem</summary>

- **Kanalen är osynlig vid ankomst:** verifieringskanalen finns inte bland standardkanalerna i Discords onboarding. Klicka på ”**Flytta till** _kategori_” eller ”**Skapa en ny kategori**” så rättar vi det, eller följ [guiden till onboarding](../guides/onboarding.md).
- **Läckor i rollen @Overifierad:** roller som Discords onboarding ger samtidigt som **@Overifierad** kringgår verifieringen, rollen **@Overifierad** har behörigheter, **@everyone** har behörigheten `ADMINISTRATOR`, eller kanaler är fortfarande synliga för medlemmar under verifiering (eller i jail). Knappen ”**Åtgärda**” stänger de berörda kanalerna. Om det är avsiktligt håller ”**Markera som OK**” varningen släckt, som undantagen i [granskningen](./audit.md#ignore).
- **Verifieringsnivån Hög:** den här Discord-nivån gör att man måste vänta 10 minuter innan man kan skriva. Captchan filtrerar redan ingången: den rekommenderade nivån med captcha är **Medel**.
- **Behörigheter saknas:** RaidProtect behöver `KICK_MEMBERS` och `MANAGE_ROLES`.

</details>

När problemet är åtgärdat klickar du på ”**Uppdatera**”.

### Testa captchan {#test-mode}

Du behöver inte aktivera något: en redan verifierad medlem i ditt team (ägaren, eller en medlem med behörigheten **Administratör** eller **Hantera server**) kan alltid klicka på ”**Verifiera**” för att göra captchan igen. Försöken och lösningstiden gäller som för en nyanländ. Inget tillämpas: captchans logg (”**Teamets test**”) anger vad som hade gjorts.

Knappen ”**Testa captcha**”, högst upp på Captcha-skärmen, öppnar också Activityn på samma sätt (samma behörighet krävs), även innan du har valt någon verifieringskanal.

## ✨ Extra funktioner {#additional-features}

### Automatisk roll {#autorole}

Den automatiska rollen ställs inte längre in i captchan: den har flyttat till [Automatiska roller](./onboarding.md#autorole) på fliken ”**Ankomster**”, som godtar flera roller. Din tidigare inställning har tagits över dit automatiskt. När captchan är aktiv ges de här rollerna efter att captchan har klarats.

:::tip Ge medlemsrollen efter verifieringen
Lägg den roll som öppnar dina kanaler bland de automatiska rollerna: den ges först när captchan är klarad, så ett konto som inte har verifierats ser inte dina kanaler, om de är förbehållna den rollen.
:::

### Skicka tillbaka en medlem till captchan {#reverify}

Verkar ett konto misstänkt efter ankomsten, eller verifierades det innan du aktiverade captchan? Skicka tillbaka det till captchan:

- med kommandot ```/reverify (member) [reason]```;
- eller genom att högerklicka på medlemmen: **Appar** → **Skicka till captchan**.

Medlemmen förlorar sina roller, får **@Overifierad** och gör verifieringen igen som en nyanländ. Om hen klarar den får hen tillbaka sina roller. Om hen misslyckas gäller din regel för misslyckande (kick, jail eller blockering), liksom [tiden före kick](#timeout). Återsändningen registreras i medlemmens register som en sanktion, ”**Tillbaka till captchan**”.

Det krävs behörigheten **Tidsgränsa medlemmar**, och RaidProtect behöver **Hantera roller** och **Kicka medlemmar**. Återsändningen nekas för serverns ägare, för en medlem vars högsta roll ligger på din nivå eller över den, för en medlem som redan är under verifiering och för en medlem i jail: häv först jailen, annars skulle ett godkänt captcha ge tillbaka den åtkomst som jailen tar bort.

### Bypass av captchan {#bypass}

Använd kommandot: ```/bypass captcha [user]```

Ersätt `[user]` med önskat [ID](../guides/id.mdx). Användaren får 10 minuter på sig att gå med på servern utan att behöva lösa captchan. Om användaren redan finns på servern löses captchan automatiskt. Du kan också använda kommandot utan att ange någon användare för att se den aktuella listan över bypassade användare.

:::tip Vem är det till för?
För en person du litar på som måste komma in utan att vänta: en partner, en gäst, en moderator som du precis har rekryterat. Be personen gå med inom 10 minuter efter kommandot.
:::

## 🤝 Captcha och anti-raid, bättre tillsammans {#raid}

Captchan samarbetar med de andra skydden vid ankomst:
- **[Auto RaidMode](./raid-mode.md#action):** med åtgärden ”**Skicka till captcha**” gör de nyanlända i en våg captchan i stället för att kickas. Med ”**Captcha fryst under raiden**” väntar de bakom captchan och gör den efter vågen.
- **[Minsta kontoålder](./onboarding.md#minage):** åtgärden ”**Håll kvar vid ingången**” låser ett för nytt konto vid en captcha som det bara kan lösa när åldern är uppnådd.
- **[DISCON](./discon.md#captcha):** från nivå 4 aktiveras captchan om den är konfigurerad, även om du hade stängt av den. Från nivå 3 gäller den för alla nyanlända, oavsett utlösning.

## Vanliga frågor {#faq}

### Hur lång tid har man på sig att lösa captchan?

Medlemmen har som standard 3 försök (1 till 10) och 30 sekunder på sig att lösa pusslet (kan avaktiveras, upp till 5 minuter), räknat från den första uppgiften. Ingen tid före kick tillämpas som standard, men du kan ställa in en upp till 1 timme (24 timmar med [Premium](/sv/premium)).

### Vad händer om en medlem misslyckas med captchan?

När försöken är slut kickas medlemmen från servern, eller sätts i jail eller blockeras i 10 minuter innan hen kan försöka igen, om du har valt det. Varje förbrukad omgång noteras på medlemmen, även om hen lämnar servern, efter ett misslyckat försök liksom när försöken tar slut: om hen misslyckas en andra gång på under 24 timmar låses captchan i 24 timmar och hen kan inte försöka igen, inte ens genom att lämna servern och komma tillbaka. Ett lyckat captcha tar bort låset. Se [24-timmarslåset](#lock).

### Kickas overifierade medlemmar automatiskt?

Inte på en ny captcha: tiden före kick är avaktiverad som standard. Overifierade medlemmar stannar kvar på servern utan åtkomst till kanalerna. Ställ in en tid före kick, eller stäng serverns DM, för att hindra dem från att skriva privat till dina medlemmar. Med Premium påminner [påminnelsen till overifierade](#reminder) dem om att verifiera sig.

### Och om en medlem inte kan öppna Activityn?

Hen får en länk för att göra samma verifiering i sin webbläsare genom att logga in med Discord. Se [Om Activityn inte öppnas](#fallback).

### Mina medlemmar vägrar öppna Activityn, vad ska jag göra?

Sätt captchans status på ”**Knappsats i Discord (avråds)**”: prövningen blir en kod som skrivs på en knappsats, utan att lämna Discord. Knappsatsen är mindre säker än Activityn och upptäcker inte dubbelkonton. Se [Knappsatsen i Discord](#keypad).

### Kan man aktivera captchan bara under en raid?

Ja. Ställ in dess utlösning på **Automatisk** och åtgärden i Auto RaidMode på ”**Skicka till captcha**” eller ”**Captcha fryst under raiden**”. Resten av tiden kommer de nyanlända direkt in.

### Måste man aktivera Discord Community för att använda captchan?

Nej, captchan fungerar utan Community. Om det är aktiverat ska du kontrollera att verifieringskanalen finns bland standardkanalerna i [onboarding](../guides/onboarding.md).

### Kan man undanta en medlem från captchan?

Ja, med kommandot `/bypass captcha [user]`. Medlemmen har 10 minuter på sig att gå med utan att lösa captchan, och om hen redan finns på servern löses captchan automatiskt.

### Kan man byta namn på rollen @Overifierad och kanalen #verifiering?

Ja, du kan byta namn på dem fritt. Ta inte bort dem, eftersom RaidProtect behöver dem för att captchan ska fungera och konfigurerar deras behörigheter automatiskt.
