---
title: "Anti-raid til Discord: beskyt din server"
heading: "Anti-raid: bloker masseankomster"
sidebar_label: Anti-raid
description: "RaidProtects anti-raid opdager bølger af nye konti på din Discord-server og blokerer dem automatisk. Indstillinger, kommandoer og ofte stillede spørgsmål."
keywords: ["angreb", "raid", "massetilslutning", "botraid", "server angrebet", "beskyttelse mod raids", "anti-raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Et [Discord-raid](/learn/discord-raid) er en bølge af konti, der tilmelder sig din server i løbet af få sekunder for at spamme eller chikanere dine medlemmer. RaidProtects **anti-raid** opdager bølgen og stopper den helt af sig selv, også når ingen moderator er online. Du vælger, hvad botten gør ved de nyankomne: blokere invitationer, smide dem ud eller sende dem til [captchaen](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Hvad den bruges til:** at stoppe en massetilgang af konti og derefter åbne serveren igen, når bølgen er forbi.
- <BotIcon name="Time" />**Som standard:** den udløses ved 10 ankomster på 10 sekunder og varer 5 minutter.
- <BotIcon name="Settings" />**Hvor du indstiller den:** <SettingsPath to={['Ankomster', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Hvordan virker anti-raid? {#raid-mode}

<Anchor id="working" />Under et raid kommer kontiene hurtigere, end dine moderatorer kan nå at bandlyse dem. RaidProtect behandler dem derfor ikke én ad gangen: den sætter serveren i **raid-tilstand**, som virker på alle ankomster på én gang.

1. **Den opdager bølgen.** **Auto RaidMode** tæller ankomster over 10 sekunder. Over din grænse aktiverer den raid-tilstand.
2. **Den blokerer de nyankomne.** Som standard lukker Discord invitationerne. Du kan vælge [en anden handling](#action).
3. **Den behandler bølgen.** Konti, der allerede er kommet ind, smides ud eller sendes tilbage bag captchaen, hvis du har valgt en captcha-handling.
4. **Den åbner serveren igen.** Raid-tilstanden slår sig fra efter den [valgte varighed](#duration), højst 24 timer.

En besked i din logkanal melder hver aktivering og hver deaktivering. [Velkomstbeskeden](./onboarding.md#welcome-message) sættes på pause i den tid, så velkomstkanalen ikke fyldes op.

## <BotIcon name="Settings" />Indstil den automatiske anti-raid {#config}

1. Kør [kommandoen `/settings`](../setup.md#settings).
2. Åbn fanen »**Ankomster**«.
3. Klik på »**Indstil**« ved siden af »**Auto RaidMode**«.
4. Aktivér den med kontakten øverst til højre.

Alle indstillingerne herunder står på denne skærm. RaidProtect har brug for tilladelsen **Administrer server**.

<Settings start="antiraid" />

### Antal ankomster {#threshold}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Antal medlemmer / 10 sekunder']} />

Vælg 10, 15, 20 eller 30 medlemmer på 10 sekunder, eller en »**Tilpasset værdi**«. Mellem 10 og 20 passer til de fleste servere. Kommer der ofte mange medlemmer på samme tid hos jer, så sæt tallet op: ellers kan en simpel annoncering eller et partnerskab udløse raid-tilstanden uden et egentligt raid (en falsk positiv).

### Varighed {#duration}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Varighed før deaktivering']} />

Vælg 1, 2, 5 eller 10 minutter, eller en »**Tilpasset værdi**« fra 10 sekunder til 24 timer (for eksempel `5m 30s`). Som standard varer raid-tilstanden 5 minutter.

### Handling under raidet {#action}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Handling under raidet']} />

| Handling | Hvad der sker med nye konti | Tilgængelighed |
|---|---|---|
| »**Bloker invitationer**« (standard) | Discord lukker serverens invitationer, ingen kommer ind. | Gratis, kræver fællesskab |
| »**Smid nyankomne ud**« | Hver nyankomne smides ud med en privat besked, der inviterer vedkommende til at komme tilbage efter raidet. | <PremiumTag /> |
| »**Send til captcha**« | De nyankomne skal bestå captchaen for at komme ind. | Gratis, kræver aktiv captcha |
| »**Captcha på pause under raidet**« | De nyankomne venter, til bølgen er forbi, før de tager captchaen. | Gratis, kræver aktiv captcha |

:::warning
»**Bloker invitationer**« kræver Discords fællesskabsfunktioner. [Tjek, at fællesskab er aktiveret på din server.](../guides/community.md) De andre handlinger virker uden.

Hvis du vælger en captcha-handling, mens captchaen ikke kan bruges, smider RaidProtect bølgen ud og blokerer derefter invitationerne.
:::

:::tip
Med en captcha-handling skal du sætte [udløsningen af captchaen](./captcha.md#trigger) til **Automatisk**: dine nye medlemmer tager den så kun under et raid.
:::

#### Smid nyankomne ud <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Handlingen »**Smid nyankomne ud**« virker uden Discord-fællesskab. Den erstatter den tidligere kontakt »**Udsmidstilstand**«. Udløber Premium, går handlingen tilbage til »**Bloker invitationer**«.

</PremiumCard>

### Luk private beskeder under et raid {#close-dm}

<SettingsPath to={['Ankomster', 'Auto RaidMode', 'Luk private beskeder']} />

Raiderne udnytter ofte deres besøg til at sende [svindel](/learn/token-grabber) og phishing til dine medlemmer i private beskeder. Med denne indstilling lukkes private beskeder mellem serverens medlemmer, så snart Auto RaidMode aktiveres, og de vender tilbage til deres tidligere indstilling til sidst.

Den gælder kun med handlingen »**Bloker invitationer**«. For at lukke private beskeder permanent skal du bruge [Lukning af DM](./dm-lock.mdx).

## <BotIcon name="Alert" />Aktivér eller stop raid-tilstanden manuelt {#enable}

Ser du et raid begynde under grænsen, eller venter du et angreb? Vent ikke på opdagelsen.

<Command name="/raidmode [status] [duration]" />

- **Uden indstilling** viser kommandoen raid-tilstandens status med en knap til at aktivere eller stoppe den.
- <Anchor id="disable" />**`[status]`**: `True` for at aktivere den, `False` for at stoppe den.
- **`[duration]`**: for eksempel `30m` eller `2h`, højst 24 timer. Uden varighed gælder Auto RaidModes.

Den manuelle raid-tilstand anvender den samme [handling](#action) som Auto RaidMode. Kommandoen kan også [bruges med præfiks](../guides/prefix.md).

For at lukke serveren for nye medlemmer i mere end 24 timer skal du i stedet bruge [Lukning af tilmeldinger](./join-lock.mdx) med `/joinlock`.

## <BotIcon name="User" />Lad et medlem komme ind under et raid {#bypass-raid}

Venter du en, du stoler på? Giv vedkommende 10 minutter til at tilmelde sig serveren uden at blive smidt ud.

<Command name="/bypass raid [user]" />

Erstat `[user]` med vedkommendes [id](../guides/id.mdx). Uden bruger viser kommandoen listen over godkendte medlemmer, højst 7 på samme tid.

:::warning
Kommandoen bruges kun med handlingen »**Smid nyankomne ud**«. Hvis invitationerne er blokeret, lader Discord ingen komme ind. Med en captcha-handling skal du bruge [captchaens bypass](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Afvis for nye konti {#minage}

Raids bruger ofte konti oprettet samme dag. Du kan afvise dem hele året, ikke kun under en bølge.

<FeatureCard icon="Calendar" title="Minimumsalder for konto" to="/docs/features/onboarding#minage">

Vælg den krævede alder, og hvad der sker med for unge konti: udsmidning, karantæne indtil den krævede alder eller ventetid bag captchaen.

</FeatureCard>

### Tillad en ny konto {#bypass-minage}

<Command name="/bypass minage [user]" />

Alt er forklaret i [bypass af minimumsalderen](./onboarding.md#bypass-minage).

## Ofte stillede spørgsmål {#faq}

### Min Discord-server bliver raidet, hvad skal jeg gøre?

Aktivér straks raid-tilstanden med `/raidmode` for at stoppe ankomsterne. Spammer de raidere, der allerede er kommet ind, så lås de berørte kanaler med [`/lock`](./channel-lock.md), eller sæt [DISCON](./discon.md) på niveau 1 for at fjerne `@everyone`s ret til at skrive. Når roen er vendt tilbage, så bandlys de resterende konti og reparér de berørte kanaler eller roller med [sikkerhedskopierne](./backup.md).

### Hvordan beskytter man sin Discord-server mod raids?

Aktivér Auto RaidMode, kræv en [minimumsalder for konti](./onboarding.md#minage), og tilføj en [captcha](./captcha.md) ved indgangen. [Anti-spam](./anti-spam.mdx) tager sig af beskederne fra dem, der alligevel slipper igennem.

### Er RaidProtects anti-raid gratis?

Ja. Den automatiske opdagelse, kommandoen `/raidmode`, blokering af invitationer og de to captcha-handlinger er gratis. Kun handlingen »**Smid nyankomne ud**« er forbeholdt [Premium](/premium)-servere.

### Raid-tilstanden blev aktiveret uden et raid, hvordan undgår jeg det?

Mange medlemmer kom på samme tid, for eksempel efter en annoncering. Stop den med `/raidmode`, og sæt derefter [antallet af ankomster](#threshold) op i Auto RaidModes indstillinger.

### Hvad er forskellen på anti-raid og anti-spam?

Anti-raid overvåger **ankomsterne**: den stopper en bølge af konti, der tilmelder sig serveren. [Anti-spam](./anti-spam.mdx) overvåger **beskederne**: den sanktionerer et medlem, der sender for mange.

### Aktiveres raid-tilstanden automatisk?

Ja. Som standard aktiverer vi raid-tilstanden, så snart 10 brugere tilmelder sig din server på 10 sekunder. Grænsen kan indstilles i Auto RaidModes indstillinger.

### Hvad gør raid-tilstanden ved de nyankomne?

Det afhænger af den valgte handling: blokere invitationer (standard), smide de nyankomne ud ([Premium](/premium)), sende dem til captchaen eller lade dem vente bag en captcha på pause, indtil bølgen er overstået.

### Hvordan aktiverer jeg raid-tilstanden manuelt?

En bruger med tilladelsen til at smide medlemmer ud kører kommandoen `/raidmode`. Der bliver så sendt en besked i logkanalen for at melde aktiveringen, og den valgte handling anvendes på de nyankomne.

### Deaktiveres raid-tilstanden af sig selv?

Ja. Den slår sig fra efter den varighed, der er valgt i `/raidmode`, ellers efter Auto RaidModes varighed (5 minutter som standard, højst 24 timer). Du kan stoppe den tidligere med den samme kommando.

### Skal Discord Community være aktiveret?

Kun for handlingen »**Bloker invitationer**«, som bruger Discords lukning af invitationer. Handlingerne »**Smid nyankomne ud**«, »**Send til captcha**« og »**Captcha på pause under raidet**« fungerer uden.

### Kan man lade et legitimt medlem tilslutte sig under et raid?

Ja, med kommandoen `/bypass raid [user]`, når handlingen er »**Smid nyankomne ud**«: medlemmet har så 10 minutter til at tilmelde sig uden at blive smidt ud (højst 7 bypass-brugere på samme tid). Med captcha-handlingerne skal du bruge `/bypass captcha [user]`.
