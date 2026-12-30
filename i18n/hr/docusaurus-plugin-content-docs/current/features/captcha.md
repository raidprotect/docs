---
title: "Captcha za Discord: provjera novih članova"
heading: "Captcha: provjera novih članova"
sidebar_label: Captcha (provjera)
description: "Dodajte captchu na ulaz svog Discord poslužitelja: svaki novi član dokazuje da je čovjek, a raidovi i selfbotovi ostaju vani."
keywords: ["verifikacija", "čovjek ili bot", "botovi na ulazu", "provjera članova", "selfbotovi"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Raidovi](/learn/discord-raid) i [selfbotovi](/learn/self-bot) na vaš Discord poslužitelj dovode automatske račune. RaidProtectova **captcha** zaustavlja ih na ulazu: svaki novi član mora riješiti malu zagonetku prije pristupa vašim kanalima. Neobavezna je, a vi birate kada je nametnuti: pri svakom dolasku, samo tijekom raida ili i za sumnjive račune.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Čemu služi:** propušta ljude i blokira automatske račune prije njihove prve poruke.
- <BotIcon name="Time" />**Prema zadanim postavkama:** nakon uključivanja primjenjuje se pri svakom dolasku, s 3 pokušaja i 30 sekundi za rješavanje zagonetke.
- <BotIcon name="Settings" />**Gdje se postavlja:** <SettingsPath to={['Dolasci', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Kako radi captcha? {#working}

Raid se gotovo uvijek temelji na jednokratnim računima, izrađenima u nizu, koji se svi pridružuju u nekoliko sekundi. Čovjek bez truda rješava malu zagonetku; skripta ne uspijeva ili se otkrije. Captcha stoga zaustavlja te račune **prije** nego što napišu i jednu poruku.

Temelji se na ulozi **@Neprovjereni** i kanalu **#provjera**. Kad se korisnik pridruži vašem poslužitelju:

1. **Čeka na ulazu.** Dodjeljujemo mu ulogu **@Neprovjereni**, koja mu ograničava pristup samo na kanal **#provjera**. Ondje se spominje, a spominjanje se zatim briše: tako ponovno pronalazi kanal.
2. **Prolazi provjeru.** Klikne gumb „**Provjeri**“ na poruci „**Sustav provjere**“ i rješava zagonetku u [RaidProtect Activityju](#activity), ne napuštajući Discord. Ako ste odabrali [tipkovnicu u Discordu](#keypad), umjesto toga upisuje kod prikazan na slici.
3. **Ako uspije, ulazi.** Uloga **@Neprovjereni** se uklanja i član pristupa poslužitelju. Tada dobiva svoje [automatske uloge](./onboarding.md#autorole) i [poruku dobrodošlice](./onboarding.md#welcome-message).
4. **Ako iscrpi pokušaje, sankcionira se.** Prema [vašoj postavci](#difficulty) izbacuje se, stavlja u jail ili blokira na nekoliko minuta prije ponovnog pokušaja. [Drugi neuspjeh u manje od 24 h](#lock) zaključava captchu na 24 h.

**Član koji ne pokuša captchu prema zadanim postavkama se ne izbacuje.** Ostaje na poslužitelju, bez pristupa, do provjere. Možete postaviti [rok prije izbacivanja](#timeout).

**Poruka „Sustav provjere“** ista je za sve pridošlice, a u **#provjera** nitko ne može pisati. Njezin gumb „**Translate**“ prevodi je na jezik člana. Ako se poruka izbriše, RaidProtect je sam ponovno objavljuje pri sljedećem dolasku, pri otvaranju zaslona Captcha ili naredbom `/display`.

**U zapisnicima** se bilježi svaki dolazak s datumom izrade računa, kao i uspjesi, neuspjesi i istekli rokovi. Zapisnik uspjeha navodi položenu provjeru („**Zagonetka Activityja**“, „**Tipkovnica u Discordu**“ ili „**Upisani kod**“) i utrošeno vrijeme.

:::warning
RaidProtect sam postavlja dopuštenja uloge **@Neprovjereni**. Ulogu i kanal možete preimenovati, ali ih nemojte brisati. RaidProtectu su potrebna dopuštenja `KICK_MEMBERS` i `MANAGE_ROLES` te mora biti postavljen iznad uloge **@Neprovjereni**.
:::

### Zagonetka u Activityju {#activity}

Gumb „**Provjeri**“ otvara **RaidProtect Activity**: član rješava malu zagonetku izravno u Discordu, na računalu i na mobitelu, u bojama vašeg poslužitelja i s poveznicama na kanale iz vašeg [Onboardinga](../guides/onboarding.md). Na [Premium](/premium) poslužitelju koji ima ikonu ona se prikazuje umjesto RaidProtectova loga. Nakon provjere član ondje otkriva svoju [karticu dobrodošlice](./onboarding.md#welcome-message).

Activity nasumično bira jedan od svoja dva zadatka, među onima označenima u [Težini](#difficulty):

- **Povlačenje dijela:** član povlači logo (ili ikonu vašeg poslužitelja) na njegovo mjesto.
- **Spajanje točkica:** član povlači crtu koja spaja točkice redom (od 1 do 4, na primjer), bez podizanja prsta.

Tijekom raida ili za člana koji je upravo pogriješio Activity može poslužiti zahtjevniji zadatak. Svaki zadatak provjerava i pokret člana: pretjerano savršena putanja, ponovljena ili proizvedena skriptom otkriva se čak i kad dio stigne na pravo mjesto.

<details>
<summary>Svi slučajevi: promašena zagonetka, robot, pregled tima, odbijena privola</summary>

- **Promašena zagonetka:** svaki neuspjeh troši jedan pokušaj, a predviđena sankcija primjenjuje se kad se pokušaji iscrpe. Activity najprije objavi ishod članu, a zatim se primijeni sankcija.
- **Uspjeh:** član je provjeren kad napusti zaslon uspjeha. Ako u međuvremenu klikne „**Provjeri**“, njegova se provjera primjenjuje odmah umjesto ponovnog pokretanja Activityja.
- **Robot:** captcha koju je riješio automat sankcionira se odmah, kao i pri iscrpljenim pokušajima: izbacivanje, jail ili blokiranje, ovisno o vašoj postavci.
- **Pregled vašeg tima:** u slučaju sumnje član ostaje blokiran na ulazu, bez odbrojavanja roka, a vaš tim dobiva automatsko izvješće captche. Ono stiže u kanal [prijava](./reports.md), a ako ga nema, u [zapisnike captche](#logs), a ako ni njih nema, u zapisnike poslužitelja. Kad se izvješće preuzme, nudi „**Pusti unutra**“, „**Poveži s drugim članom**“ (uz [Identity Update](#activity-alts)) i „**Odbij**“, što primjenjuje vašu radnju za neuspjeh captche (izbacivanje, jail ili blokiranje): izbornik sankcija ondje se ne prikazuje.
- **Jail nakon iscrpljenih pokušaja:** taj jail nema trajanje i također otvara izvješće za pregled. „**Pusti unutra**“ ukida jail i potvrđuje člana; u protivnom ga sankcionirajte.
- **Odbijena privola:** ako se prikazuje korak [privole](#consent), a član odbije provjeru svog uređaja, na njega se primjenjuje radnja za neuspjeh kao nakon iscrpljenih pokušaja (izbacivanje, jail ili blokiranje).

</details>

### Ako se Activity ne otvori {#fallback}

Na nekim se uređajima Activity ne pokreće. Nakon nekoliko sekundi član tada dobiva gumb „**Provjeri u pregledniku**“: ista se provjera otvara u njegovu pregledniku, gdje se prijavljuje preko Discorda. Poveznica prolazi kroz Discordov proxy, pa RaidProtect ni tu ne vidi njegovu IP adresu. Ako se ni stranica ne otvori, novi klik na „**Provjeri**“ ponovno šalje istu poveznicu.

### Tipkovnica u Discordu {#keypad}

Neki članovi oklijevaju otvoriti Activity jer ga smatraju prijevarom. Možete im umjesto toga ponuditi kod za upisivanje na tipkovnici, u Discordovoj poruci: u izborniku „**[Stanje](#display-mode)**“ odaberite „**Tipkovnica u Discordu (ne preporučuje se)**“.

- Gumb „**Provjeri**“ šalje članu, u privremenoj poruci, sliku s kodom od 5 znakova (znamenke i slova od A do F) i tipkovnicu s 16 tipki, izmiješanih pri svakoj captchi. „**Obriši**“ poništava unos.
- Kod se ocjenjuje čim je potpun. Pogrešan kod košta jedan pokušaj, s [istim pokušajima i istom radnjom za neuspjeh](#difficulty) kao zagonetka.
- Pri uspjehu član vidi za koliko vremena pristupa poslužitelju (petnaestak sekundi) i može kliknuti „**Primaj obavijesti o sankcijama**“ kako bi dodao RaidProtect na svoj račun: bit će obaviješten o sankciji čak i nakon napuštanja poslužitelja.
- Poruka „**Sustav provjere**“ ostaje ista, a [test tima](#test-mode) poslužuje tipkovnicu: prikazuje se samo rezultat, ništa se ne primjenjuje.

:::warning Zašto se ne preporučuje?
Tipkovnica ne otkriva dvostruke račune, a robot je rješava lakše nego Activity. Zaslon Captcha to navodi ispod stanja. Zadržite Activity, osim ako ga vaši članovi doista odbijaju.
:::

Prelazak s Activityja na tipkovnicu, ili obrnuto, ostavlja poruku captche na mjestu. [Privola za Activity](#consent) ne odnosi se na tipkovnicu: njezin izbornik nestaje sa zaslona.

### Privatnost: bez IP adrese {#privacy}

RaidProtect ne dohvaća IP adresu članova koji prolaze captchu, a Activity je sam prikazuje članu.

Kako bi otkrio automate i dupli račune, Activity provjerava uređaj člana. Ono što bilježimo služi za prepoznavanje već viđenog uređaja, a ne za saznanje tko ga koristi. Korak koji obavještava člana i traži njegov pristanak postavlja se u [privoli](#consent).

<details>
<summary>Što RaidProtect bilježi, a što ne</summary>

- **U Discordu, bez vanjske stranice:** Activity se otvara u Discordu, a njegova komunikacija prolazi kroz Discordov proxy, koji nam ne prosljeđuje IP adresu člana. Nikad je ne vidimo, pa je ne možemo ni pohraniti ni usporediti. Isto vrijedi i za [provjeru u pregledniku](#fallback). Ni sam bot je ne prima: Discord je ne daje nijednom botu.
- **Vaš tim vidi samo rezultat:** uspjeh, neuspjeh, pregled ili poveznicu dvostrukih računa, nikad značajke uređaja.

</details>

Član može zatražiti brisanje svojih podataka o provjeri na [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Tada ponovno prolazi captchu, a njegove sankcije ostaju.

Za razumijevanje različitih načina provjere članova pročitajte naš članak o [captchi i provjeri na Discordu](/learn/captcha-discord).

### Dupli računi koje otkriva captcha <span className="badge-experiment">Eksperiment</span> {#activity-alts}

Uz [Identity Update](./alt-accounts.md) Activity otkriva i pridošlice koje vjerojatno vodi ista osoba kao i nekog člana vašeg poslužitelja:

<details>
<summary>Sigurna poveznica, vjerojatna poveznica, neprimijenjena poveznica: što se događa u svakom slučaju</summary>

- **Sigurna poveznica:** računi se automatski povezuju u [`/alt`](./alt-accounts.md#alt). Zapisnici captche to javljaju, s „**Odvoji**“ i „**Zadrži povezano**“ u izborniku „...“ računa. Ako je grupa sankcionirana ili ako [Jedan račun po osobi](./alt-accounts.md#single-account) zadržava njezine sporedne račune, pridošlica dobiva sankciju grupe ili ide u karantenu.
- **Vjerojatna poveznica:** ako je [Jedan račun po osobi](./alt-accounts.md#single-account) uključen, član ide na pregled. „**Poveži s drugim članom**“ povezuje ih u `/alt` i pušta člana unutra; ako nijedan račun nije otkriven, prozor traži da odaberete člana („**Račun već na poslužitelju**“). U protivnom član ulazi, a vaš tim dobiva [upozorenje o duplom računu](./alt-accounts.md#alerts): svaki vjerojatni račun ondje ima svoj redak, s „**Poveži**“ i „**Zadrži nepovezano**“ u njegovu izborniku „...“. Jedan odabir rješava redak i navodi tko ga je riješio; upozorenje je obrađeno kad su obrađeni svi njegovi reci.
- **Neprimijenjena sigurna poveznica:** ništa se ne povezuje automatski ako je neki račun grupe dio tima poslužitelja, ako je pridošlica povezana s više `/alt` grupa ili ako oba računa već imaju svoju grupu (dvije se grupe nikad ne spajaju automatski). Poveznica vam se tada predlaže na isti način.

</details>

Prikazuju vam se samo računi vašeg poslužitelja: o drugim se poslužiteljima ne otkriva ništa. Razina pouzdanosti od koje se tim upozorava i ona od koje captcha sama povezuje postavljaju se u [upozorenjima o duplim računima](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

**Identity Update** je eksperiment samo za <PremiumTag /> servere.

</ExperimentCard>

## <BotIcon name="Settings" />Kako postaviti captchu? {#config}

1. Izvršite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pokraj „**Captcha**“.
4. Odaberite kanal u kojem će se captche rješavati ili upotrijebite gumb „**Stvori jedan za mene**“.
5. Kliknite „**Uključi**“. Uloga **@Neprovjereni** se izrađuje, a njezina se dopuštenja postavljaju u svim kanalima.

Captcha počinje s pokretanjem **Uvijek**, s 3 pokušaja, 30 sekundi za rješavanje zagonetke i bez roka prije izbacivanja. Zatim svaku postavku mijenjate na istom zaslonu. Odjeljci u nastavku prate ga odozgo prema dolje.

<Settings start="captcha" />

### Stanje {#display-mode}

<SettingsPath to={['Dolasci', 'Captcha', 'Stanje']} />

Izbornik „**Stanje**“ uključuje ili isključuje captchu:

| Odabir | Učinak |
|---|---|
| „**Uključeno**“ | Poruka „**Sustav provjere**“ objavljuje se u kanalu, a pridošlice prolaze captchu prema njezinu [pokretanju](#trigger). |
| „**Tipkovnica u Discordu (ne preporučuje se)**“ | Kao „**Uključeno**“, ali je zadatak kod koji se upisuje na [tipkovnici u Discordu](#keypad), bez Activityja. |
| „**Isključeno**“ | Nema više nikakve provjere: pridošlice pristupaju izravno poslužitelju. Vaša se konfiguracija čuva. |
| „**Obriši**“ | Briše konfiguraciju i ulogu za provjeru. RaidProtect traži potvrdu. |

:::tip
Da bi captcha bila nenametljiva izvan raidova, radije postavite njezino [pokretanje](#trigger) na **Automatsko** nego da je isključite.
:::

### Pokretanje {#trigger}

<SettingsPath to={['Dolasci', 'Captcha', 'Pokretanje']} />

Izbornik „**Pokretanje**“ određuje kada pridošlice prolaze captchu:

| Pokretanje | Kada se captcha primjenjuje |
|---|---|
| **Uvijek**, zadano | Pri svakom dolasku, bez uvjeta. |
| **Automatsko** | Samo tijekom raida ili visoke razine DISCON-a. Ostale pridošlice ulaze izravno. |
| **Pametno** | Kao Automatsko, plus računi koji djeluju sumnjivo. |

Uz **Automatsko** captcha se tijekom raida nameće samo ako je [Auto RaidMode](./raid-mode.md#action) postavljen na „**Pošalji na captchu**“ ili „**Captcha zamrznuta tijekom raida**“, te tijekom upozorenja [DISCON](./discon.md) od razine 3.

**Pametno** pokretanje procjenjuje profil svake pridošlice. Član koji je ručno odobrio vaš tim nikad se ne smatra sumnjivim.

### Kanal i uloga {#channel}

- **Kanal za provjeru:** gumb „**Uredi**“ mijenja kanal u kojem se objavljuje poruka „**Sustav provjere**“. Ondje se prikazuje ikona upozorenja kad kanal ima problem, vidi [upozorenja zaslona](#alerts). Isti zaslon bira i kanal za [zapisnike captche](#logs).
- **Uloga članova na provjeri:** uloga **@Neprovjereni**, izrađena pri uključivanju. Ne mijenja se sa zaslona, ali je možete preimenovati u postavkama poslužitelja.

### Težina {#difficulty}

<SettingsPath to={['Dolasci', 'Captcha', 'Težina']} />

Kliknite „**Izmijeni**“ pokraj retka „**Težina**“, koji sažima te postavke, da ih promijenite u prozoru.

<SettingsModal name="captchaDifficulty" />

| Postavka | Vrijednosti | Zadano |
|---|---|---|
| „**Pokušaji**“ | od 1 do 10 pokušaja | 3 pokušaja |
| „**Pokušaji iscrpljeni**“ | „**Pokušaji iscrpljeni: izbaci**“, „**Pokušaji iscrpljeni: jail**“ ili „**Pokušaji iscrpljeni: blokiraj 10 min**“ | Izbaci |
| „**Vrijeme rješavanja**“ | Isključeno, 15, 30 ili 45 sekundi, 1, 2, 3 ili 5 minuta: vrijeme dano za rješavanje zagonetke, računa se od prvog zadatka | 30 sekundi |
| „**Ponuđeni zadaci**“ | „**Zagonetka**“ (povlačenje dijela na njegovo mjesto) i „**Spoji točkice**“, barem jedan: svaki novi zadatak nasumično se bira među označenima. Samo uz Activity | Oba |

Kad se pokušaji iscrpe:

- „**Pokušaji iscrpljeni: izbaci**“ izbacuje člana s poslužitelja.
- „**Pokušaji iscrpljeni: jail**“ stavlja člana u [jail](./sanctions.mdx#jail). Za to je potrebna uloga Jail, postavljena na kartici „**Moderacija**“ > „**Sankcije**“.
- „**Pokušaji iscrpljeni: blokiraj 10 min**“ drži člana na poslužitelju: čeka 10 minuta, a zatim počinje ispočetka s novim pokušajima.

U sva tri slučaja drugi ciklus iscrpljenih pokušaja u manje od 24 h aktivira [zaključavanje od 24 h](#lock).

:::tip Primjer postavki
Za zajednički poslužitelj otvoren svima zadržite pokretanje **Uvijek**, 3 pokušaja i 30 sekundi, uz „**Pokušaji iscrpljeni: blokiraj 10 min**“: pravi član koji pogriješi brzo ponovno pokušava, dok skripta gubi vrijeme. Za zatvoreniji poslužitelj, na koji se uglavnom ulazi preko pozivnice, radije odaberite pokretanje **Automatsko**: captcha se nameće samo tijekom raida ili visokog upozorenja DISCON-a, ovisno o [Auto RaidModeu](./raid-mode.md#action).
:::

### Podsjetnik neprovjerenima <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Član koji nije riješio captchu često je zaboravi. RaidProtect ga podsjeća: odabranim danima spominje ulogu **@Neprovjereni** u kanalu captche, a zatim izbriše poruku nakon jedne do dvije sekunde. Svaki član koji je nije riješio dobiva obavijest koja ga vraća na captchu, a kanal ne zadržava nikakav trag.

U <SettingsPath to={['Dolasci', 'Captcha', 'Podsjetnik neprovjerenima']} /> kliknite „**Podsjetnik**“ da ga postavite u prozoru:

| Postavka | Vrijednosti |
|---|---|
| „**Učestalost**“ | „**Svaki dan**“ ili svaki 2. do 7. dan |
| „**Termin, u vremenskoj zoni poslužitelja**“ | raspon od 3 sata, od „**Između 0 h i 3 h**“ do „**Između 21 h i 0 h**“ |
| „**Osim ovih dana**“ | dani u tjednu kad se podsjetnik ne šalje, na primjer vikendom |

Vrijeme slanja mijenja se svaki dan unutar termina, prema [vremenskoj zoni poslužitelja](./transparency.md#recap-schedule). Ništa se ne šalje ako nijedan član nema ulogu **@Neprovjereni**. Ako RaidProtect ne može pisati u kanal captche, redak „**Podsjetnik neprovjerenima**“ prikazuje upozorenje i navodi dopuštenja koja nedostaju.

</PremiumCard>

### Zaključavanje od 24 h pri drugom neuspjehu {#lock}

Svaki ciklus iscrpljenih pokušaja bilježi se na članu, čak i ako poslije napusti poslužitelj; računa se i član koji ode nakon neuspjelog pokušaja. **Drugi neuspjeh u manje od 24 h** zaključava captchu na 24 h: član više ne može pokušati ponovno, čak ni ako napusti pa se vrati na poslužitelj.

- Uz radnju „**Blokiraj**“ blokada se produljuje do kraja zaključavanja, a zapisnik neuspjeha to navodi.
- Uspješno prolaženje captche briše zaključavanje.
- Ništa se ne podešava: zaključavanje vrijedi na svakom poslužitelju koji koristi captchu i odnosi se samo na taj poslužitelj.

### Rok prije izbacivanja {#timeout}

<SettingsPath to={['Dolasci', 'Captcha', 'Rok prije izbacivanja']} />

Ovaj se rok računa od dolaska člana: ako se ne provjeri na vrijeme, na njega se primjenjuje vaša radnja za neuspjeh (izbacivanje, jail ili blokiranje). Rok se čuva čak i ako se bot ponovno pokrene.

Odaberite „**Isključeno**“ (zadano), 5, 15 ili 30 minuta, 1 sat ili „**Prilagođenu vrijednost**“ od 30 sekundi do 1 sata, do 24 sata uz <PremiumTag />. Rok od 15 do 30 minuta daje pravom članu vremena da se vrati na Discord i prođe captchu, a uklanja račune koji se nikad neće vratiti.

:::warning
Dok je rok isključen, neprovjereni računi ostaju na poslužitelju i mogu pisati vašim članovima u privatnim porukama. Postavite rok ili zatvorite privatne poruke pomoću [Zatvaranja privatnih poruka](./dm-lock.mdx). Za rok dulji od 15 minuta zaslon vas također traži da uključite Zatvaranje privatnih poruka: tijekom cijelog tog roka neprovjereni računi ostaju na poslužitelju.
:::

### Privola za Activity {#consent}

<SettingsPath to={['Dolasci', 'Captcha', "Privola za Activity"]} />

Prije zagonetke Activity može prikazati korak koji obavještava člana o bilježenim podacima i traži njegovu privolu. Izbornik „**Privola za Activity**“ određuje kome se prikazuje:

| Odabir | Kome se korak prikazuje |
|---|---|
| „**Članovi iz EGP-a**“, zadano | Članovima iz Europskoga gospodarskog prostora i onima čija je zemlja nepoznata, koji se tretiraju kao članovi iz EGP-a. |
| „**Svi**“ | Svim članovima, bez obzira na zemlju. |

Na člana koji odbije primjenjuje se vaša radnja za neuspjeh, kao nakon iscrpljenih pokušaja.

### Zapisnici {#logs}

Ako je vaš poslužitelj popularan, zapisnici captche mogu zatrpati vaš glavni kanal zapisnika. Da ih pošaljete u drugi kanal, otvorite <SettingsPath to={['Dolasci', 'Captcha', 'Kanal za provjeru']} />, kliknite „**Izmijeni**“, a zatim odaberite kanal u „**Zapisnici captche**“, ispod kanala za provjeru. Bez odabranog kanala idu u kanal zapisnika poslužitelja. Ovu postavku nalazite i na kartici „**Alati**“ > „**Zapisnici RaidProtecta**“, u retku „**Captcha**“.

Kanal captche ne može primati zapisnike jer neprovjereni članovi imaju pristup njemu: RaidProtect odbija odabrati ga kao kanal zapisnika i odbija kanal koji prima zapisnike kao kanal captche.

### Upozorenja zaslona Captcha {#alerts}

RaidProtect sam otkriva probleme s dopuštenjima, kanal za provjeru nevidljiv u Discordovu [onboardingu](../guides/onboarding.md) i propuštanja uloge **@Neprovjereni**. Zaslon Captcha ih prikazuje u okvirima i nudi njihov ispravak:

<details>
<summary>Četiri moguća upozorenja i kako ih riješiti</summary>

- **Kanal nevidljiv pri dolasku:** kanal za provjeru nije ni u jednom zadanom kanalu Discordova Onboardinga. Kliknite „**Premjesti u** _kategoriju_“ ili „**Izradi novu kategoriju**“ da to ispravimo mi ili slijedite [vodič za Onboarding](../guides/onboarding.md).
- **Curenja uloge @Neprovjereni:** uloge koje Discordov Onboarding daje istodobno s ulogom **@Neprovjereni** zaobilaze provjeru, uloga **@Neprovjereni** ima dopuštenja, `@everyone` ima dopuštenje `ADMINISTRATOR` ili kanali ostaju vidljivi članovima na provjeri (ili u jailu). Gumb „**Ispravi**“ zatvara dotične kanale. Ako je to namjerno, „**Označi kao u redu**“ drži upozorenje ugašenim, kao i iznimke [revizije](./audit.md#ignore).
- **Razina provjere Visoka:** ta Discordova razina tjera na čekanje od 10 minuta prije pisanja. Captcha već filtrira ulaz: razina preporučena uz captchu je **Srednja**.
- **Nedostajuća dopuštenja:** RaidProtectu su potrebna `KICK_MEMBERS` i `MANAGE_ROLES`.

</details>

Kad se problem riješi, kliknite „**Osvježi**“.

### Testiranje captche {#test-mode}

Ništa se ne mora uključivati: član vašeg tima koji je već provjeren (vlasnik ili član s dopuštenjem **Administrator** ili **Upravljanje poslužiteljem**) uvijek može kliknuti „**Provjeri**“ da ponovno prođe captchu. Pokušaji i vrijeme rješavanja primjenjuju se kao za pridošlicu. Ništa se ne primjenjuje: zapisnik captche („**Test tima**“) navodi što bi bilo učinjeno.

Gumb „**Testiraj captchu**“, na vrhu zaslona Captcha, također otvara Activity na isti način (potrebno je isto dopuštenje), čak i prije odabira kanala za provjeru.

## <BotIcon name="Role" />Dodjela uloge nakon captche {#autorole}

<Anchor id="additional-features" />Kad je captcha aktivna, [automatske uloge](./onboarding.md#autorole) dodjeljuju se nakon njezina uspjeha. Postavljaju se u <SettingsPath to={['Dolasci', 'Automatske uloge']} />, a ne više u captchi. Možete odabrati više njih, a vaša je stara postavka ondje automatski preuzeta.

Stavite ondje ulogu koja otvara vaše kanale. Ako su vaši kanali rezervirani za tu ulogu, neprovjereni račun ih ne vidi.

## <BotIcon name="User" />Vraćanje člana na captchu {#reverify}

Račun vam se čini sumnjivim nakon dolaska ili je ušao prije nego što ste uključili captchu? Vratite ga na captchu:

<Command name="/reverify (member) [reason]" />

Možete i desnom tipkom miša kliknuti člana: **Aplikacije** → **Pošalji na captchu**.

Član gubi svoje uloge, dobiva **@Neprovjereni** i ponovno prolazi provjeru kao pridošlica. Ako je uspješno prođe, njegove mu se uloge vraćaju. Ako ne uspije, primjenjuje se vaše pravilo za neuspjeh (izbacivanje, jail ili blokiranje), kao i [rok prije izbacivanja](#timeout). Vraćanje se bilježi u njegovu dosjeu kao sankcija „**Povratak na captchu**“.

RaidProtectu su potrebna dopuštenja **Upravljanje ulogama** i **Izbacivanje članova**. Vraćanje se odbija za:

- vlasnika poslužitelja;
- člana čija je najviša uloga na razini vaše ili iznad nje;
- člana koji je već na provjeri;
- člana u jailu: najprije mu ukinite jail, inače bi ga uspješna captcha vratila u pristup koji jail oduzima.

## <BotIcon name="Key" />Propuštanje člana bez captche {#bypass}

Partner, gost ili moderator kojeg ste upravo zaposlili treba ući bez čekanja? Izuzmite ga od captche:

<Command name="/bypass captcha [user]" />

Zamijenite `[user]` njegovim [identifikatorom](../guides/id.mdx). Ima 10 minuta da se pridruži poslužitelju bez rješavanja captche: obavijestite ga. Ako je već prisutan, captcha se rješava automatski. Bez korisnika naredba prikazuje popis korisnika koji su trenutačno izuzeti.

## <BotIcon name="AntiraidWhite" />Korištenje captche uz zaštitu od raidova {#raid}

Captcha radi zajedno s ostalim zaštitama dolazaka:
- **[Auto RaidMode](./raid-mode.md#action):** uz radnju „**Pošalji na captchu**“ pridošlice iz vala prolaze captchu umjesto da budu izbačene. Uz „**Captcha zamrznuta tijekom raida**“ čekaju iza captche i prolaze je nakon vala.
- **[Minimalna starost računa](./onboarding.md#minage):** radnja „**Zadržati na ulazu**“ blokira previše nov račun na captchi koju će moći riješiti tek kad dosegne tu starost.
- **[DISCON](./discon.md#captcha):** od razine 4 captcha se uključuje ako je postavljena, čak i ako ste je isključili. Od razine 3 nameće se svim pridošlicama, bez obzira na njezino pokretanje.

## Često postavljana pitanja {#faq}

### Kako staviti captchu na svoj Discord poslužitelj?

Dodajte RaidProtect na svoj poslužitelj, zatim pokrenite `/settings`, otvorite karticu „**Dolasci**“ i kliknite „**Podesi**“ pokraj „**Captcha**“. Odaberite kanal za provjeru ili pustite RaidProtect da ga izradi, a zatim kliknite „**Uključi**“. Uloga **@Neprovjereni** i njezina dopuštenja izrađuju se umjesto vas.

### Je li RaidProtectova captcha besplatna?

Da. [Premium](/premium) dodaje opcije: [podsjetnik neprovjerenima](#reminder), [rok prije izbacivanja](#timeout) do 24 sata i ikonu vašeg poslužitelja u Activityju.

### Zašto novi članovi ne vide kanal za provjeru?

Provjerite je li kanal među zadanim kanalima Discordova onboardinga. Ako nije, zaslon Captcha prikazuje [upozorenje](#alerts) i nudi da ga premjesti u kategoriju ili izradi novu. Možete slijediti i [vodič za onboarding](../guides/onboarding.md).

### Dohvaća li captcha IP adresu članova?

Ne. Activity se otvara u Discordu i prolazi kroz njegov proxy, koji nam ne prosljeđuje IP adresu. Isto vrijedi i za provjeru u pregledniku. Vidi [Privatnost](#privacy).

### Kako natjerati člana koji je već prisutan da prođe captchu?

Upotrijebite `/reverify (user)` ili desni klik na člana pa **Aplikacije** → **Pošalji na captchu**. Gubi uloge za vrijeme provjere i vraća ih ako je uspješno prođe.

### Koliko vremena imamo za rješavanje captche?

Član ima zadano 3 pokušaja (od 1 do 10) i zadano 30 sekundi za rješavanje zagonetke (može se isključiti, do 5 minuta), računajući od prvog zadatka. Zadano se ne primjenjuje nikakav rok izbacivanja, ali možete postaviti rok do 1 sata (24 sata uz [Premium](/premium)).

### Što se događa ako član ne prođe captchu?

Kad iscrpi pokušaje, izbacuje se s poslužitelja ili se, ako ste tako odabrali, stavlja u jail ili blokira 10 minuta prije ponovnog pokušaja. Ako ne uspije i drugi put u manje od 24 h, captcha se zaključava 24 h i više ne može pokušati ponovno, čak ni ako napusti pa se vrati. Uspjeh briše zaključavanje. Vidi [zaključavanje od 24 h](#lock).

### Izbacuju li se neprovjereni članovi automatski?

Ne na novoj captchi: rok prije izbacivanja zadano je isključen. Neprovjereni članovi ostaju na poslužitelju bez pristupa kanalima. Postavite rok prije izbacivanja ili zatvorite privatne poruke poslužitelja kako biste spriječili da privatno pišu vašim članovima. Uz Premium ih [podsjetnik neprovjerenima](#reminder) podsjeća da se provjere.

### Što ako član ne može otvoriti Activity?

Dobiva poveznicu za istu provjeru u svom pregledniku, uz prijavu preko Discorda. Vidi [Ako se Activity ne otvori](#fallback).

### Moji članovi odbijaju otvoriti Activity, što učiniti?

Postavite stanje captche na „**Tipkovnica u Discordu (ne preporučuje se)**“: zadatak postaje kod koji se upisuje na tipkovnici, bez napuštanja Discorda. Tipkovnica je manje sigurna od Activityja i ne otkriva dvostruke račune. Vidi [Tipkovnica u Discordu](#keypad).

### Može li se captcha uključiti samo tijekom raida?

Da. Postavite njezino pokretanje na **Automatsko**, a radnju Auto RaidModea na „**Pošalji na captchu**“ ili „**Captcha zamrznuta tijekom raida**“. Ostatak vremena pridošlice ulaze izravno.

### Treba li uključiti Discordovu zajednicu za upotrebu captche?

Ne, captcha radi i bez zajednice. Ako je uključena, provjerite je li kanal za provjeru među zadanim kanalima [Onboardinga](../guides/onboarding.md).

### Može li se član izuzeti od captche?

Da, naredbom `/bypass captcha [user]`. Član ima 10 minuta da se pridruži bez rješavanja captche, a ako je već prisutan, captcha se rješava automatski.

### Mogu li se uloga @Neprovjereni i kanal #provjera preimenovati?

Da, možete ih slobodno preimenovati. Nemojte ih brisati, jer ih RaidProtect treba za rad captche i automatski im postavlja dopuštenja.
