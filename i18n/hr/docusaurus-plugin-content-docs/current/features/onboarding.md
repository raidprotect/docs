---
title: "Poruka dobrodošlice na Discordu i automatske uloge"
heading: "Dolasci: dočekajte i filtrirajte nove članove"
sidebar_label: Dolasci i dobrodošlica
description: "Dočekajte nove članove svog Discord poslužitelja porukom i karticom, dodijelite im automatsku ulogu i filtrirajte nove račune."
keywords: ["dobrodošlica", "poruka dobrodošlice", "poruka pri odlasku", "automatska uloga", "autorole", "starost računa", "novi računi", "profilna slika"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Novi član koji stigne na Vaš Discord poslužitelj treba se osjećati očekivano i dobiti pravu ulogu, a da se time nitko iz tima ne mora baviti. RaidProtect mu šalje **poruku dobrodošlice** s karticom na njegovo ime i dodjeljuje mu **automatske uloge**. Nadzire i dodane **botove** te drži podalje **račune izrađene za tu priliku**, koji se često koriste u [raidovima](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Čemu služi:** dočekuje svakog novog člana, dodjeljuje mu uloge i odbija previše nove račune.
- <BotIcon name="Time" />**Prema zadanim postavkama:** nema poruke dobrodošlice dok ne odaberete kanal.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Dolasci']} />, uz [captchu](./captcha.md) i [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Što se događa kad član stigne? {#working}

RaidProtect najprije provjerava račun, a zatim ga dočekuje. Odbijeni račun stoga ne dobiva ni automatsku ulogu ni poruku dobrodošlice.

1. **Kontrolira dolazak.** [Raid način](./raid-mode.md#action), [minimalna starost računa](#minage) i zatim [captcha](./captcha.md) primjenjuju se ako su aktivni.
2. **Dočekuje člana.** Nakon prihvaćanja član dobiva [automatske uloge](#autorole) i [poruku dobrodošlice](#welcome-message).

## <BotIcon name="ChannelText" />Poruka dobrodošlice {#welcome-message}

Poruka dobrodošlice šalje se u kanal po Vašem izboru kad se član prihvati na poslužitelju. Sadrži Vaš tekst, ako ste ga napisali, i **karticu dobrodošlice** izrađenu za svakog člana: njegov avatar, „Dobro došli na“ i naziv poslužitelja te njegov redni broj člana, bez botova.

<Settings start="welcome" />

### Uključivanje poruke dobrodošlice {#welcome-config}

1. Upišite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Poruka dobrodošlice**“.
4. U „**Kanal dobrodošlice**“ odaberite tekstualni kanal u koji će se poruka slati. Odabirom kanala poruka se uključuje.

Kanal dobrodošlice ne može biti kanal captche, jaila, HoneyPota ili DISCON-a. Ako se kanal izbriše, postavka se prazni.

Prekidač u gornjem desnom kutu zaslona uključuje ili isključuje poruku dobrodošlice. Pregled poruke prikazuje se ispod zaslona i ažurira se pri svakoj izmjeni.

Gumb „**Ukloni kanal**“, prikazan ispod birača kad je kanal odabran, uklanja ga: poruka se tada više ne objavljuje javno, a aktivnom ostaje samo kartica dobrodošlice iz [Activityja captche](./captcha.md#activity).

:::info
Za prepoznavanje botova RaidProtectu je potrebno dopuštenje **Upravljanje poslužiteljem**. Bez njega Vas zaslon poruke dobrodošlice upozorava, a broj na kartici i `{server.human_count}` računaju i botove.
:::

### Tekst i varijable {#welcome-text}

<SettingsPath to={['Dolasci', 'Poruka dobrodošlice', 'Sadržaj poruke', 'Tekst']} />

Napišite poruku u „**Poruka 1**“ (najviše 400 znakova po poruci), zatim potvrdite. Ostavite sva polja prazna da pošaljete samo karticu: poruka tada odlazi bez teksta, a kartica i [gumbi](#welcome-buttons) prikazuju se sami, bez trake u boji.

<SettingsModal name="welcomeText" />

**Više nasumično odabranih poruka:** ispunite i „**Poruka 2**“ da dobrodošlicu učinite raznolikijom. Svaki dolazak dobiva jednu od ispunjenih poruka, nasumično odabranu, a pregled na zaslonu prikazuje prvu. Imate 2 poruke u besplatnoj inačici i 4 uz [Premium](/premium) („**Poruka 3 (Premium)**“ i „**Poruka 4 (Premium)**“).

Dok nikad niste postavili tekst, poruka koristi zadani, „Dobro došli `{user.mention}` na **`{server.name}`**! 🎉“, na jeziku poslužitelja. Možete koristiti ove varijable:

| Varijabla | Zamjenjuje se |
|---|---|
| `{user.mention}` | Spominjanjem člana |
| `{user.name}` | Njegovim korisničkim imenom |
| `{user.displayname}` | Njegovim prikaznim imenom |
| `{user.id}` | Njegovim [ID-om](../guides/id.mdx) |
| `{user.created}` | Datumom izrade njegova računa, u relativnom obliku (na primjer „prije 3 godine“) |
| `{server.name}` | Nazivom poslužitelja |
| `{server.member_count}` | Brojem članova poslužitelja |
| `{server.human_count}` | Brojem članova poslužitelja, bez botova |
| `{server.id}` | ID-om poslužitelja |

:::tip
`{user.created}` pomaže vašem timu da na prvi pogled uoči račun izrađen istog dana, na primjer: „Dobro došli `{user.mention}`, račun izrađen `{user.created}`.“
:::

### Izgled {#welcome-look}

<SettingsPath to={['Dolasci', 'Poruka dobrodošlice', 'Sadržaj poruke', 'Izgled']} />

Gumb „**Izgled**“ otvara prozor s dvije postavke:

<SettingsModal name="welcomeLook" />

| Postavka | Izbori |
|---|---|
| „**Oblik poruke**“ | „**Embed**“ *(zadano)*: klasičan oblik, tekst i kartica u embedu. „**Komponente V2**“: tekst, kartica i gumbi u jednom bloku, s Discordovim novim rasporedom. |
| „**Pozadina kartice**“ | „**RaidProtect**“ *(zadano)*: RaidProtectov prijelaz boja. „**Jednobojna svijetla**“ ili „**Jednobojna tamna**“: jednobojna pozadina, bez prijelaza. „**Prilagođena boja**“ (<PremiumTag />): boja po Vašem izboru, s biračem boje „**Boja pozadine (premium)**“. |

Bez Premiuma prilagođena boja se ne sprema, ali ostali vaši izbori se spremaju.

### Opcije {#welcome-mention}

<SettingsPath to={['Dolasci', 'Poruka dobrodošlice', 'Opcije']} />

Redak „**Opcije**“ sažima opcije poruke. Kliknite „**Postavi**“ da ih promijenite u prozoru:

<SettingsModal name="welcomeOptions" />

- „**Spomenuti člana**“, označeno prema zadanim postavkama: njegovo spominjanje obavještava ga kad se objavi njegova poruka dobrodošlice. Spominje samo pridošlice, nikad `@everyone` ni uloge.
- „**Izbrisati dobrodošlicu ako član brzo ode**“, neoznačeno prema zadanim postavkama: ako član napusti poslužitelj unutar 30 minuta (24 sata uz [Premium](/premium)), njegova poruka dobrodošlice se briše. Skupni odlasci, na primjer nakon raida, obrađuju se zajedno.

### Gumbi {#welcome-buttons}

<SettingsPath to={['Dolasci', 'Poruka dobrodošlice', 'Upravljaj gumbima']} />

Ispod poruke možete dodati gumbe koji vode u kanal poslužitelja, na primjer „Pročitaj pravila“. Odaberite „**Dodaj gumb**“, dajte mu naziv i odaberite kanal na koji vodi.

Možete mu dati i **emoji**: standardni emoji ili emoji ovog poslužitelja (`<:nom:id>`, `:nom:` ili njegov identifikator). Nevažeći emoji ne sprječava spremanje: gumb se izrađuje bez emojija.

Da biste izmijenili ili izbrisali gumb, odaberite ga na istom popisu.

Ako vaš poslužitelj ima vodič poslužitelja (Server Guide) s radnjama, „**Upravljaj gumbima**“ nudi i „**Dodaj iz vodiča poslužitelja**“ („Preuzima radnje iz vašeg vodiča poslužitelja“). Prozor „**Gumbi vodiča poslužitelja**“ popisuje radnje vodiča: svaka označena radnja postaje gumb prema svom kanalu, s njezinim nazivom i emojijem. Gumb koji već postoji za isti kanal zamjenjuje se. Ukupan broj ostaje unutar ograničenja ispod: ako se premaši, ništa se ne sprema, a poruka navodi najveći dopušteni broj.

**Ograničenja:** 2 gumba u besplatnoj inačici, 4 gumba u [premium](/premium) inačici. Ako Premium istekne, prikazuju se samo prva 2 gumba.

### Boja <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Dajte poruci dobrodošlice svoju boju: traka lijevo i kartica dobivaju istu nijansu.

U „**Sadržaj poruke**“ kliknite „**Boja**“, pa uzmite boju s popisa ili odaberite svoju pomoću „**Prilagođena boja**“.

Bez odabira poruka preuzima boju Vašeg [prilagođenog bota](/premium), a inače zadanu boju.

</PremiumCard>

### Navala i raidovi {#welcome-raid}

- **Grupiranje:** kad mnogo članova stigne istodobno, dolasci se grupiraju kako se kanal ne bi preplavio.
- **Stanka tijekom raida:** dok je aktivan RaidProtectov [raid način](./raid-mode.md) ili [zatvaranje pridruživanja (Join Lock)](./join-lock.mdx), ne šalje se nijedna poruka dobrodošlice.

## <BotIcon name="Role" />Automatske uloge {#autorole}

Automatske uloge dodjeljuju se svakom novom članu čim stigne ili nakon uspješnog [captche](./captcha.md) ako je aktivna. Zamjenjuju staru automatsku ulogu captche, čija je postavka automatski preuzeta.

<SettingsPath to={['Dolasci', 'Automatske uloge']} />

Odaberite jednu ili više uloga. Za uklanjanje svih automatskih uloga kliknite „**Vrati na zadano**“.

<Settings start="autorole" />

**Ograničenja:** 3 uloge u besplatnoj inačici, 10 uloga u [premium](/premium) inačici.

**Birajte uloge bez dopuštenja:** uloga dodijeljena pri dolasku ne bi smjela davati nikakvu moć. RaidProtect odbija:

- uloge kojima upravlja integracija;
- uloge postavljene iznad njegove ili Vaše uloge;
- uloge koje daju moderatorsko dopuštenje;
- neverificiranu ulogu captche.

Upozorava Vas ako odabrana uloga kasnije dobije dopuštenja. Kad odabrana uloga nosi odbijena dopuštenja, okvir s pogreškom nudi gumb „**Ukloni ova dopuštenja**“ („**Ispravi @uloga**“ ako je uloga više) koji ih uklanja umjesto Vas. Uvjeti su isti kao za [ulogu oznake](./tag-role.md): dopuštenje **Upravljanje ulogama**, uloga postavljena više i nijedno dopuštenje koje ni sami nemate.

:::warning
Ako vaš poslužitelj za automatsku ulogu koristi drugi bot, on može dodijeliti ulogu prije captche. Zamijenite ga RaidProtectovim automatskim ulogama.
:::

## <BotIcon name="Bots" />Dolazak botova {#bots}

RaidProtectov **antibot** nadzire botove koji se pridružuju Vašem poslužitelju.

<SettingsPath to={['Dolasci', 'Botovi']} />

- **Uloge botova:** dodjeljuju se svakom botu čim stigne, **umjesto** [automatskih uloga](#autorole). Bez odabrane uloge botovi dobivaju automatske uloge. **Ograničenja:** 1 uloga u besplatnoj inačici, 15 uz [Premium](/premium).
- **Izbaciti neodobrene botove:** svaki dodani bot se izbacuje, osim ako je prethodno [odobren](#bypass-bot). Prema zadanim postavkama isključeno.
- **Upravljanje dolaskom botova:** tko može uključiti ili isključiti izbacivanje te odobriti bota naredbom `/bypass bot`.

| Upravljanje dolaskom botova | Tko to može |
|---|---|
| „**Samo vlasnik**“ | Vlasnik poslužitelja. |
| „**Autentificirani administratori**“ | Članovi s dopuštenjem Administrator i otvorenom sesijom [Authentication Managera](./authentication-manager.mdx) na poslužitelju. |
| „**Administratori**“ | Članovi s dopuštenjem Administrator, bez sesije. |

Prema zadanim postavkama to je samo vlasnik na poslužiteljima koji su već imali RaidProtect, a autentificirani administratori na novima. Vlasnik poslužitelja to uvijek može, i samo on mijenja ovu postavku.

Za uloge botova RaidProtect odbija uloge kojima upravlja integracija, one iznad svoje ili Vaše uloge te one koje daju dopuštenje **Administrator**. Uloga s moderatorskim dopuštenjem prihvaća se, uz upozorenje: rezervirajte je za pouzdane botove.

### Odobravanje bota {#bypass-bot}

<Command name="/bypass bot [bot]" />

Ova naredba slijedi [upravljanje dolaskom botova](#bots): prema zadanim postavkama morate biti vlasnik poslužitelja ili autentificirani administrator. Zamijenite `[bot]` botom koji treba odobriti: moći će se pridružiti poslužitelju **jednom**, unutar sljedećih 10 minuta, bez izbacivanja. Bez bota naredba navodi trenutačno odobrene botove. Svako se odobrenje bilježi u Vašim zapisnicima.

:::info
RaidProtectu je potrebno dopuštenje „**Izbacivanje članova**“ i uloga iznad uloge bota da bi ga izbacio. Inače zapisnik to navodi, a bot ostaje.
:::

## <BotIcon name="Calendar" />Minimalna starost računa {#minage}

Raidovi često koriste račune izrađene neposredno prije. Zahtijevajte minimalnu starost Discord računa novih članova: previše novi računi izbacuju se ili stavljaju na čekanje. Filtar se primjenjuje pri svakom dolasku, ne samo tijekom raida.

<SettingsPath to={['Dolasci', 'Minimalna starost računa']} />

1. U „**Minimalna starost računa**“ odaberite 2 sata, 12 sati, 1 dan ili 2 dana ili „**Prilagođena vrijednost**“ (na primjer `0y 3d 1h`, najviše 10 godina).
2. U „**Radnja**“ odaberite što se događa s previše novim računima.

Da isključite filtar, kliknite „**Vrati na zadano**“. RaidProtectu je potrebno dopuštenje `KICK_MEMBERS`.

<Settings start="minage" />

### Radnje {#minage-action}

| Radnja | Učinak na previše nov račun |
|---|---|
| „**Izbaciti**“ (zadano) | Izbacuje se pri svakom pokušaju dok je njegov račun previše nov. |
| „**Karantena do tražene starosti**“ | Ulazi bez uvida u poslužitelj (preko [uloge Jail](./sanctions.mdx#jail)), a iz karantene izlazi čim dosegne traženu starost, na navedeni datum. |
| „**Zadržati na ulazu**“ | Zadržan je na [captchi](./captcha.md) koju može riješiti tek kad dosegne traženu starost. |

Račun prima privatnu poruku s datumom kad će imati pristup poslužitelju. Izbacivanja, karantene i banovi bilježe se u kanalu zapisnika.

Dvije radnje traže drugu postavku:

- „**Karantena do tražene starosti**“ traži ulogu Jail, postavljenu na kartici „**Moderacija**“ > „**Sankcije**“. Bez nje Vam RaidProtect nudi da je postavite ili da umjesto toga odaberete „**Banirati do tražene starosti**“: račun napušta poslužitelj, a njegov ban ukida se automatski na pravi datum.
- „**Zadržati na ulazu**“ traži aktivnu [captchu](./captcha.md).

### Odobravanje previše novog računa {#bypass-minage}

<Command name="/bypass minage [user]" />

Zamijenite `[user]` [identifikatorom](../guides/id.mdx) člana: ima 10 minuta da se pridruži poslužitelju bez blokade zbog tražene starosti. Bez korisnika naredba prikazuje popis trenutačno odobrenih korisnika.

Naredba ukida i karantenu previše novog računa. `/unjail` je ne ukida: navodi naredbu koju treba koristiti.

## Često postavljana pitanja {#faq}

### Kako postaviti poruku dobrodošlice na Discordu?

S RaidProtectom pokrenite `/settings`, otvorite karticu „**Dolasci**“ i kliknite „**Podesi**“ pokraj „**Poruka dobrodošlice**“. Odaberite kanal: poruka se uključuje, s zadanim tekstom i karticom na ime člana. Zatim možete promijeniti [tekst](#welcome-text), [izgled](#welcome-look) i [gumbe](#welcome-buttons).

### Kako automatski dodijeliti ulogu novim članovima na Discordu?

U `/settings` otvorite karticu „**Dolasci**“, kliknite „**Podesi**“ pokraj „**Automatske uloge**“ i odaberite uloge. Svaki novi član dobiva ih čim stigne ili nakon uspješne [captche](./captcha.md) ako je aktivna.

### Zašto se poruka dobrodošlice ne šalje?

Provjerite je li prekidač uključen i je li kanal odabran: ako je kanal izbrisan, postavka se prazni. Uz captchu poruka se šalje tek nakon uspješne captche. Pauzira se i tijekom raida ili [zatvaranja pridruživanja](./join-lock.mdx).

### Kako spriječiti dodavanje botova na Discord poslužitelj?

Uključite „**Izbaciti neodobrene botove**“ u postavkama [dolaska botova](#bots): svaki dodani bot se izbacuje, osim ako ste ga prethodno odobrili naredbom `/bypass bot [bot]`.

### Je li poruka dobrodošlice besplatna?

Da, s karticom, 2 nasumično odabrane poruke i 2 gumba. [Premium](/premium) povećava to na 4 poruke i 4 gumba te dodaje boju poruke i prilagođenu boju pozadine kartice.

### Kada se šalje poruka dobrodošlice?

Kad se član prihvati: čim stigne ako se captcha ne primjenjuje, a inače nakon uspješne captche. Ne šalje se tijekom raida ni zatvaranja pridruživanja (Join Lock).

### Može li se ukloniti kartica dobrodošlice?

Ne, kartica dobrodošlice prilaže se svakoj poruci dobrodošlice. Međutim, možete promijeniti njezinu pozadinu u [Izgledu](#welcome-look): RaidProtectov prijelaz boja, jednobojna svijetla ili tamna pozadina ili boja po vašem izboru uz Premium.

### Koliko se automatskih uloga može dodijeliti?

3 uloge u besplatnoj inačici i 10 uz Premium. Uloge koje nose moderatorsko dopuštenje odbijaju se.

### Dodjeljuju li se automatske uloge prije captche?

Ne. Kad se captcha primjenjuje na člana, njegove automatske uloge dodjeljuju mu se nakon uspješne captche.

### Koju minimalnu starost odabrati?

Vrijednost od nekoliko sati do 1 dana dovoljna je da odbije većinu računa izrađenih za raid, bez smetanja pravim članovima. [Naredba `/setup`](../setup.md) prema zadanim postavkama postavlja 6 sati.

### Banira li se previše nov račun?

Ne, ne prema zadanim postavkama: izbacuje se pri svakom pokušaju. Možete ga i staviti u karantenu do tražene starosti ili zadržati iza captche. Privremeni ban samo je zamjensko rješenje kad uloga Jail nije postavljena.
