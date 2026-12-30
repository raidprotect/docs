---
title: "DISCON: razina uzbune vašeg Discord poslužitelja"
heading: "DISCON: razina uzbune vašeg poslužitelja"
sidebar_label: DISCON
description: "Jednim klikom podesite razinu opasnosti Discord poslužitelja: DISCON ima 5 razina koje pojačavaju zaštitu tijekom raida, a zatim je ponovno uklanjaju."
keywords: ["razina uzbune", "hitan slučaj", "napad na server", "panic mode", "opasnost"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Tijekom [raida](/learn/discord-raid) vaš tim nema vremena otvarati `/settings` da jednu po jednu promijeni Discordovu provjeru, uključi captchu i zatvori privatne poruke. **DISCON** je razina opasnosti vašeg Discord poslužitelja, po uzoru na DEFCON: jedan klik na njegovu ploču i RaidProtect odjednom primjenjuje sve zaštite odabrane razine. Drugi klik za spuštanje, i poništava ono što je bio uključio.

<InBrief>

- <BotIcon name="Alert" />**Čemu služi:** pojačavanju svih zaštita poslužitelja jednim klikom, a zatim povratku u normalu.
- <BotIcon name="Time" />**Zadano:** poslužitelj je na razini 5, „Sve je u redu“.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Zaštita', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Kako radi? {#working}

- **Pet razina**: od razine 5 (mirno) do razine 1 (katastrofa). Što je razina niža, zaštita je stroža.
- **Ploča za tim**: poruka u kanalu rezerviranom za osoblje, s jednim gumbom po razini. Klik mijenja razinu.
- **Učinci izračunati za vaš poslužitelj**: što razina radi ovisi o vašoj konfiguraciji (je li captcha podešena ili ne, način Zajednica, radnja Auto RaidModea). Ljestvica prikazana u konfiguraciji i na ploči točno opisuje što će se dogoditi kod vas.
- **Povratak na prijašnje stanje**: pri spuštanju isključujemo samo ono što je DISCON sam uključio. Captcha, zaključavanje privatnih poruka ili raid način koje ste ručno uključili ostaju na mjestu.
- **Promjena je uvijek ručna**: razina se nikad ne mijenja sama, odlučuje vaš tim.

## <BotIcon name="Alert" />Pet razina {#levels}

| Razina | Naziv | Što primjenjujemo |
|---|---|---|
| 🔵 **DISCON 5** | Sve je u redu | Srednja razina Discordove provjere, ništa drugo. Zadana je razina. |
| 🟢 **DISCON 4** | Budnost | [Captcha](./captcha.md) uključena ako je podešena (kanal i uloga). Bez captche, umjesto toga visoka razina Discordove provjere. |
| 🟡 **DISCON 3** | Uzbuna | Najviša razina Discordove provjere, captcha uključena ako je podešena, [zatvaranje privatnih poruka](./dm-lock.mdx). Captcha se primjenjuje na **sve** pridošlice. |
| 🔴 **DISCON 2** | Kritično | Sve s razine 3, plus **zamrznuta captcha**: nitko ne ulazi. Bez captche umjesto toga uključujemo [raid način](./raid-mode.md). |
| ⚪ **DISCON 1** | Katastrofa | Sve s razine 2, plus **zaključavanje**: `@everyone` više ne može pisati, reagirati, govoriti u glasovnom kanalu ni koristiti naredbe. |

### Discordova provjera {#verification}

Svaka razina određuje razinu provjere vašeg Discord poslužitelja: srednju na razinama 5 i 4 (visoku na razini 4 ako captcha nije podešena), najvišu od razine 3 do razine 1.

### Captcha pri ulasku i zamrznuta captcha {#captcha}

- **Razina 4**: uključujemo captchu ako je podešena, čak i ako ste je isključili, ne dirajući njezin kanal ni ulogu. Tada prati vašu postavku [okidanja](./captcha.md#trigger): na **Automatsko** još se nikome ne nameće izvan raida.
- **Razina 3**: captcha se nameće svim pridošlicama, bez obzira na njezino okidanje (vidi [prednost nad okidačima](#priority)).
- **Razine 2 i 1**: uključujemo captchu i **zamrzavamo je**. Pridošlice dobivaju ulogu za provjeru i čekaju: ne mogu riješiti provjeru dok poslužitelj ostaje na razini 2 ili 1. Kad uzbuna prestane, normalno prolaze captchu, bez ponovnog pridruživanja. Pri spuštanju captchi vraćamo stanje u kojem je bila prije.

### Zatvaranje privatnih poruka {#dm-lock}

Od razine 3 uključujemo [zatvaranje privatnih poruka](./dm-lock.mdx): prijevare prolaze kroz privatne poruke kad se poslužitelj zatvori. Traži [način Zajednica](../guides/community.md) i dopuštenje „**Upravljanje poslužiteljem**“ za RaidProtect. Bez tih preduvjeta razina se ipak primjenjuje, a upozorenje vam javlja da blokiranje privatnih poruka nije bilo moguće uključiti.

### Zaključavanje na razini 1 {#lockdown}

Na razini 1 ulozi `@everyone` oduzimamo dopuštenja za izražavanje: slanje poruka (uključujući u nitima), dodavanje reakcija, izradu niti, slanje glasovnih poruka, prilaganje datoteka, govor u glasovnom kanalu i korištenje naredbi aplikacije. Pri spuštanju se vraćaju točno onakva kakva su bila.

## <BotIcon name="Captcha" />Preduvjeti razina 2 i 1 {#requirements}

Da bi razine 2 i 1 doista zadržale pridošlice na ulazu, mora biti ispunjen jedan od ova dva uvjeta:

- **Podešena captcha** (kanal i uloga za provjeru): to je preporučeno rješenje. Zamrznuta captcha zadržava sve, a zatim propušta legitimne članove kad se smiri. [Podesite captchu](./captcha.md#config).
- **Inače, radnja Auto RaidModea „Izbaci pridošlice“** <PremiumTag />: bez captche uključujemo raid način, a o sudbini pridošlica odlučuje njegova radnja. S radnjom „**Blokiraj pozivnice**“ (zadana postavka) raid način koji je otvorio DISCON nikoga ne izbacuje. Podesite je u [konfiguraciji Auto RaidModea](./raid-mode.md#config).

Zaključavanje na razini 1 traži i da RaidProtect može izmijeniti ulogu `@everyone` (dopuštenje „**Upravljanje ulogama**“). Ako u tome ne uspije, upozorenje vam to javlja.

## <BotIcon name="Locking" />Što razina 1 ne zaključava {#lockdown-leaks}

Zaključavanje dira samo ulogu `@everyone`. Član dakle zadržava pravo govora ako mu ga daje neki drugi izvor:

- **Uloga dobivena bez moderatora** koja sama nosi ta dopuštenja: uloge iz pitanja Discordova Onboardinga, [automatske uloge](./onboarding.md#autorole) RaidProtecta.
- **Dopuštenje kanala** postavljeno za jednu od tih uloga.
- **Dopuštenje `@everyone` postavljeno na kanalu** (na primjer „Slanje poruka“ dopušteno u `#općenito`).

DISCON konfiguracija navodi te pristupe u narančastom okviru. Da ih neutralizirate, oduzmite ta dopuštenja dotičnim ulogama i ostavite ih ulozi `@everyone` na razini poslužitelja: dopuštenje poslužitelja je dovoljno, dopuštenje na kanalu postaje nepotrebno.

:::tip
Uloge vašeg tima mogu zadržati vlastita dopuštenja kanala: to im omogućuje da nastave moderirati tijekom zaključavanja.
:::

## <BotIcon name="Filter" />Prednost nad automatskim okidačima {#priority}

[Captcha](./captcha.md#trigger) ima postavku okidanja (Automatsko, Pametno, Stalno). Od **razine 3** DISCON ima prednost pred tom postavkom: captcha se primjenjuje na **sve** pridošlice, bez procjene od slučaja do slučaja. DISCON je odluka vašeg tima: ona nadjačava automatski okidač.

Za to captcha mora biti [podešena](./captcha.md#config), s kanalom i ulogom. Ako je samo isključena, uključujemo je za trajanje uzbune. Ako nikad nije bila podešena, DISCON je ne može nametnuti: Discordova provjera se pojačava, a na razinama 2 i 1 preuzima [raid način](./raid-mode.md).

## <BotIcon name="Settings" />Podešavanje DISCON-a {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Zaštita**“.
3. Kliknite „**Podesi**“ pokraj „**DISCON**“.
4. U biraču odaberite kanal ploče (tekstualni ili glasovni) ili kliknite „**Stvori kanal panela**“.
5. Po želji ([Premium](/premium)) odaberite glasovni kanal statusa ili kliknite „**Stvori kanal statusa**“.

Ispod konfiguracije nalaze se trenutačna razina, pet gumba razina i **ljestvica razina**, koja opisuje što će svaka razina učiniti na vašem poslužitelju.

<Settings start="discon" />

### Kanal ploče {#panel-channel}

Gumbi ploče ne traže nikakvo dopuštenje: **pristup kanalu služi kao kontrola**. Zato odaberite kanal rezerviran za vaš tim.

- Kanal vidljiv cijelom poslužitelju se odbija: bilo koji član mogao bi u njemu mijenjati razinu.
- Prikladan je i glasovni kanal: ploča se tada objavljuje u njegovu ugrađenom tekstualnom kanalu.
- „**Stvori kanal panela**“ stvara kanal `#discon` nevidljiv ulozi `@everyone`. Zatim ga otvorite ulogama svog tima.

### Glasovni kanal statusa <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

Glasovni kanal čiji naziv prikazuje trenutačnu razinu, vidljiv na prvi pogled na popisu kanala: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Nitko se na njega ne može spojiti. „**Stvori kanal statusa**“ stvara ga pokraj kanala ploče, s istim dopuštenjima.

Discord ograničava preimenovanje kanala na otprilike 2 puta svakih 10 minuta. Ako razinu mijenjate brže, naziv glasovnog kanala može kasniti: tada se oslonite na ploču.

</PremiumCard>

## <BotIcon name="Display" />DISCON ploča {#panel}

Ploča je poruka objavljena u odabranom kanalu. Prikazuje trenutačnu razinu, legendu pet razina s njihovim učincima na vašem poslužitelju i pet gumba razina. Njezina boja prati trenutačnu razinu.

Za promjenu razine kliknite odgovarajući gumb. Ako se razina može primijeniti samo djelomično (captcha nije podešena, nema načina Zajednica, nedostaje dopuštenje), upozorenje koje vidite samo vi to javlja.

DISCON ploča je i [rezervirano mjesto za `/display staff`](./display.mdx#staff): ondje možete dodavati blokove iz `/display staff`, ali se njezin kanal podešava isključivo iz DISCON konfiguracije.

## <BotIcon name="Logs" />DISCON zapisnici {#logs}

Svaka promjena razine upisuje se u vaše [zapisnike poslužitelja](./moderation.mdx#logs), uz člana koji ju je izvršio:

- „**Razinu opasnosti** podigao/la je @Moderator s 5 na 3.“
- „**Razinu opasnosti** spustio/la je @Moderator s 3 na 5.“

## Često postavljana pitanja {#faq}

### Kako zaključati cijeli Discord poslužitelj tijekom raida?

DISCON prebacite na razinu 1 sa ploče ili iz `/settings`. `@everyone` više ne može pisati, reagirati, govoriti u glasovnom kanalu ni koristiti naredbe, a dopuštenja se pri spuštanju vraćaju identična. Za zaključavanje samo nekih kanala upotrijebite [`/lock`](./channel-lock.md).

### Koju DISCON razinu odabrati?

Ostanite na razini 5 kad je sve u redu, a na razinu 4 prijeđite iz opreza. Na razini 3 sve pridošlice prolaze captchu, a privatne poruke su zatvorene. Na razini 2 nitko više ne ulazi, ako je captcha podešena. Razina 1 uz to sprječava `@everyone` da piše.

### Je li DISCON besplatan?

Da, ploča i svih pet razina su besplatni. Glasovni kanal statusa rezerviran je za [Premium](/premium), kao i radnja „**Izbaci pridošlice**“ Auto RaidModea, korisna na razinama 2 i 1 ako nemate captchu.

### Tko može promijeniti DISCON razinu?

Svatko tko vidi kanal ploče. Gumbi ne provjeravaju nikakvo dopuštenje: kao filtar služi kanal, rezerviran za tim. Administratori razinu mogu promijeniti i iz `/settings`.

### Mijenja li se DISCON razina automatski tijekom raida?

Ne. DISCON uvijek vodi vaš tim. [Auto RaidMode](./raid-mode.md) ostaje automatska zaštita od valova dolazaka.

### Što se događa kad se vratimo na razinu 5?

Vraćamo srednju provjeru i poništavamo ono što je DISCON uključio: captchu, način captche, zatvaranje privatnih poruka, raid način i zaključavanje. Ono što ste sami uključili prije podizanja ostaje na mjestu.

### Radi li razina 2 bez captche?

Da, ali tada uključuje raid način, koji izbacuje pridošlice samo ako je radnja Auto RaidModea „Izbaci pridošlice“. Da bi razina 2 zadržala sve, podesite captchu.

### Zašto neki članovi na razini 1 još mogu pisati?

Zaključavanje oduzima pravo govora samo ulozi `@everyone`. Uloga za dolazak ili dopuštenje kanala koje daje pravo pisanja ipak ga vraća. DISCON konfiguracija navodi te pristupe kako biste ih mogli ukloniti.

### Je li glasovni kanal statusa obavezan?

Ne, neobavezan je i rezerviran za Premium. Ploča je dovoljna za upravljanje razinom i njezin prikaz.
