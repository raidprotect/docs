---
title: Dolasci i dobrodošlica
description: "RaidProtect dobrodošlica pozdravlja nove članove vašeg Discord poslužitelja, dodjeljuje im uloge i filtrira previše nove račune."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect **dobrodošlica** brine se za nove članove vašeg Discord poslužitelja od trenutka dolaska: **poruka dobrodošlice** s karticom na njihovo ime, **automatske uloge** i **minimalna starost računa** koja drži podalje račune izrađene za tu priliku, često korištene tijekom [raidova](/hr/learn/discord-raid). Ove tri postavke nalaze se na kartici „**Dolasci**“ u `/settings`, pored [captche](./captcha.md) i [Auto RaidModea](./raid-mode.md).

## ❓ Kako to radi? {#working}

Kad korisnik uđe na vaš poslužitelj, prije njegova prihvaćanja primjenjuju se [raid način](./raid-mode.md#action), [minimalna starost računa](#minage) i zatim [captcha](./captcha.md). Nakon prihvaćanja dobiva svoje [automatske uloge](#autorole) i svoju [poruku dobrodošlice](#welcome-message).

## 👋 Poruka dobrodošlice {#welcome-message}

Poruka dobrodošlice šalje se u kanal po vašem izboru kad se član prihvati na poslužitelju. Sadrži **karticu dobrodošlice** izrađenu za svakog člana (njegov avatar, „Dobro došli na“ iza čega slijedi naziv poslužitelja i njegov redni broj člana, bez botova), kojoj prethodi vaš tekst ako ste ga napisali. Za prepoznavanje botova RaidProtectu je potrebno dopuštenje **Upravljanje poslužiteljem**: bez njega vas zaslon poruke dobrodošlice upozorava, a broj na kartici i `{server.human_count}` računaju i botove.

<Settings start="welcome" />

### Uključivanje poruke dobrodošlice {#welcome-config}

1. Upišite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Poruka dobrodošlice**“.
4. U „**Kanal dobrodošlice**“ odaberite tekstualni kanal u koji će se poruka slati. Odabirom kanala poruka se uključuje.

Gumb „**Ukloni kanal**“, prikazan ispod birača kad je kanal odabran, uklanja ga: poruka se tada više ne objavljuje javno, a aktivnom ostaje samo kartica dobrodošlice iz [Activityja captche](./captcha.md#activity).

Prekidač u gornjem desnom kutu zaslona uključuje ili isključuje poruku dobrodošlice. Pregled poruke prikazuje se ispod zaslona i ažurira se pri svakoj izmjeni.

:::info
Kanal dobrodošlice ne može biti kanal captche, jaila, HoneyPota ili DISCON-a. Ako se kanal izbriše, postavka se prazni.
:::

### Tekst i varijable {#welcome-text}

1. Upišite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Poruka dobrodošlice**“.
4. U „**Sadržaj poruke**“ kliknite „**Tekst**“.
5. Napišite svoju poruku u „**Poruka 1**“ (najviše 400 znakova po poruci), zatim potvrdite. Ostavite sva polja prazna da pošaljete samo karticu: poruka tada odlazi bez teksta, a kartica i [gumbi](#welcome-buttons) prikazuju se sami, bez obojene trake.

<SettingsModal name="welcomeText" />

**Više nasumično odabranih poruka:** ispunite i „**Poruka 2**“ da dobrodošlicu učinite raznolikijom. Svaki dolazak dobiva jednu od ispunjenih poruka, nasumično odabranu, a pregled na zaslonu prikazuje prvu. Imate 2 poruke u besplatnoj inačici i 4 uz [Premium](/hr/premium) („**Poruka 3 (Premium)**“ i „**Poruka 4 (Premium)**“).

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

Gumb „**Izgled**“, u „**Sadržaj poruke**“, otvara prozor s dvije postavke:

<SettingsModal name="welcomeLook" />

| Postavka | Izbori |
|---|---|
| „**Oblik poruke**“ | „**Embed**“ *(zadano)*: klasičan oblik, tekst i kartica u embedu. „**Komponente V2**“: tekst, kartica i gumbi u jednom bloku, s Discordovim novim rasporedom. |
| „**Pozadina kartice**“ | „**RaidProtect**“ *(zadano)*: RaidProtectov prijelaz boja. „**Jednobojna svijetla**“ ili „**Jednobojna tamna**“: jednobojna pozadina, bez prijelaza. „**Prilagođena boja**“ (**Premium**): boja po vašem izboru, s biračem boja „**Boja pozadine (premium)**“. |

Bez Premiuma prilagođena boja se ne sprema, ali ostali vaši izbori se spremaju.

### Opcije {#welcome-mention}

Redak „**Opcije**“ sažima opcije poruke. Kliknite „**Postavi**“ da ih promijenite u prozoru:

<SettingsModal name="welcomeOptions" />

- „**Spomenuti člana**“, označeno prema zadanim postavkama: njegovo spominjanje obavještava ga kad se objavi njegova poruka dobrodošlice. Spominje samo pridošlice, nikad @everyone ni uloge.
- „**Izbrisati dobrodošlicu ako član brzo ode**“, neoznačeno prema zadanim postavkama: ako član napusti poslužitelj unutar 30 minuta (24 sata uz [Premium](/hr/premium)), njegova poruka dobrodošlice se briše. Skupni odlasci, na primjer nakon raida, obrađuju se zajedno.

### Gumbi {#welcome-buttons}

Ispod poruke možete dodati gumbe koji vode u neki kanal poslužitelja, na primjer „Pročitaj pravila“.

1. Upišite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Poruka dobrodošlice**“.
4. U „**Upravljaj gumbima**“ odaberite „**Dodaj gumb**“.
5. Dajte gumbu naziv, odaberite kanal koji želite povezati i, ako želite, **emoji**: standardni emoji ili emoji ovog poslužitelja (`<:nom:id>`, `:nom:` ili njegov ID). Nevažeći emoji ne sprječava spremanje: gumb se izrađuje bez emojija.

Da biste izmijenili ili izbrisali gumb, odaberite ga na istom popisu.

Ako vaš poslužitelj ima vodič poslužitelja (Server Guide) s radnjama, „**Upravljaj gumbima**“ nudi i „**Dodaj iz vodiča poslužitelja**“ („Preuzima radnje iz vašeg vodiča poslužitelja“). Prozor „**Gumbi vodiča poslužitelja**“ popisuje radnje vodiča: svaka označena radnja postaje gumb prema svom kanalu, s njezinim nazivom i emojijem. Gumb koji već postoji za isti kanal zamjenjuje se. Ukupan broj ostaje unutar ograničenja ispod: ako se premaši, ništa se ne sprema, a poruka navodi najveći dopušteni broj.

**Ograničenja:** 2 gumba u besplatnoj inačici, 4 gumba u [premium](/hr/premium) inačici. Ako Premium istekne, prikazuju se samo prva 2 gumba.

### Boja <span className="badge-premium">Premium</span> {#welcome-color}

Uz [Premium](/hr/premium) kliknite „**Boja**“ u „**Sadržaj poruke**“ da odaberete boju trake lijevo od poruke: RaidProtectovu boju s popisa ili bilo koju boju biračem boja „**Prilagođena boja**“. Ako je promijenite, zamjenjuje boju s popisa. Bez odabira poruka preuzima boju nadimka bota ako ste ga [prilagodili](/hr/premium), a inače zadanu boju. Kartica dobrodošlice dobiva istu nijansu.

### Navala i raidovi {#welcome-raid}

- **Grupiranje:** kad mnogo članova stigne istodobno, dolasci se grupiraju kako se kanal ne bi preplavio.
- **Stanka tijekom raida:** dok je aktivan RaidProtectov [raid način](./raid-mode.md) ili [zatvaranje pridruživanja (Join Lock)](./join-lock.mdx), ne šalje se nijedna poruka dobrodošlice.

## 🏷️ Automatske uloge {#autorole}

Automatske uloge dodjeljuju se svakom novom članu čim stigne ili nakon uspješnog [captche](./captcha.md) ako je aktivna. Zamjenjuju staru automatsku ulogu captche, čija je postavka automatski preuzeta.

1. Upišite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Automatske uloge**“.
4. Odaberite jednu ili više uloga.

Da uklonite sve automatske uloge, kliknite „**Vrati na zadano**“.

<Settings start="autorole" />

**Ograničenja:** 3 uloge u besplatnoj inačici, 10 uloga u [premium](/hr/premium) inačici.

:::warning
Odaberite uloge bez dopuštenja: uloga dodijeljena pri dolasku ne bi smjela davati nikakvu moć. RaidProtect odbija uloge kojima upravlja integracija, one iznad njegove ili vaše, one koje daju moderatorsko dopuštenje i neprovjerenu ulogu captche. Upozorava vas ako odabrana uloga kasnije dobije dopuštenja. Kad odabrana uloga ima odbijena dopuštenja, okvir s pogreškom nudi gumb „**Ukloni ova dopuštenja**“ („**Ispravi @uloga**“ ako je uloga više) koji ih uklanja umjesto vas, pod istim uvjetima kao za [Ulogu za tag](./tag-role.md): dopuštenje **Upravljanje ulogama**, viša uloga i nijedno dopuštenje koje ni sami nemate.
:::
:::info
Ako vaš poslužitelj za automatsku ulogu koristi drugi bot, on može dodijeliti ulogu prije captche. Zamijenite ga RaidProtectovim automatskim ulogama.
:::

## 🤖 Dolazak botova {#bots}

To je RaidProtectov **antibot**: nadzire botove koji ulaze na vaš poslužitelj.

1. Upišite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Botovi**“.

- **Uloge botova**: dodjeljuju se svakom botu čim stigne, **umjesto** [automatskih uloga](#autorole). Ako nije odabrana nijedna uloga, botovi dobivaju automatske uloge. **Ograničenja:** 1 uloga u besplatnoj inačici, 15 uz [Premium](/hr/premium).
- **Izbaciti neodobrene botove**: svaki dodani bot se izbacuje, osim ako nije prethodno [odobren](#bypass-bot). Prema zadanim postavkama isključeno.
- **Upravljanje dolaskom botova**: tko može uključiti ili isključiti izbacivanje i odobriti bota s `/bypass bot`: „**Samo vlasnik**“, „**Autentificirani administratori**“ (dopuštenje Administrator i otvorena sesija [Authentication Managera](./authentication-manager.mdx) na poslužitelju) ili „**Administratori**“ (dovoljno je dopuštenje Administrator). Vlasnik poslužitelja uvijek može, a samo on mijenja ovu postavku. Zadano: samo vlasnik na poslužiteljima koji su već imali RaidProtect, autentificirani administratori na novima.

RaidProtect odbija uloge kojima upravlja integracija, one iznad njegove ili vaše te one koje daju dopuštenje **Administrator**. Uloga s moderatorskim dopuštenjem prihvaća se, uz upozorenje: ostavite je pouzdanim botovima.

### Odobravanje bota {#bypass-bot}

Koristite naredbu: ```/bypass bot [bot]```

Zamijenite `[bot]` botom koji želite odobriti: moći će se pridružiti poslužitelju **jednom**, u sljedećih 10 minuta, bez izbacivanja. Bez bota naredba popisuje botove koji su trenutačno odobreni. Svako odobrenje bilježi se u vašim zapisnicima.

:::info
RaidProtectu je potrebno dopuštenje „**Izbacivanje članova**“ i uloga iznad uloge bota da bi ga izbacio. Inače zapisnik to navodi, a bot ostaje.
:::

## 🎂 Minimalna starost računa {#minage}

Radi jače sigurnosti možete tražiti minimalnu starost Discord računa novih članova. Računi izrađeni neposredno prije raida ne prolaze kroz vrata. Filtar se primjenjuje pri svakom dolasku.

1. Upišite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Minimalna starost računa**“.
4. U „**Minimalna starost računa**“ odaberite 2 sata, 12 sati, 1 dan ili 2 dana ili „**Prilagođena vrijednost**“ (na primjer `0g 3d 1h`, najviše 10 godina).
5. U „**Radnja**“ odaberite što se događa s previše novim računima.

Da isključite filtar, kliknite „**Vrati na zadano**“. RaidProtectu je potrebno dopuštenje `KICK_MEMBERS`.

<Settings start="minage" />

### Radnje {#minage-action}

| Radnja | Učinak na previše nov račun |
|---|---|
| „**Izbaciti**“ (zadano) | Izbacuje se pri svakom pokušaju dok je njegov račun previše nov. |
| „**Karantena do tražene starosti**“ | Ulazi bez uvida u poslužitelj (preko [uloge Jail](./sanctions.mdx#jail)), a iz karantene izlazi čim dosegne traženu starost, na navedeni datum. |
| „**Zadržati na ulazu**“ | Zadržan je na [captchi](./captcha.md) koju može riješiti tek kad dosegne traženu starost. |

Račun prima privatnu poruku s datumom kad će imati pristup poslužitelju. Izbacivanja, karantene i banovi bilježe se u kanalu zapisnika.

:::info
- „**Karantena do tražene starosti**“ traži ulogu Jail, postavljenu na kartici „**Moderacija**“ > „**Sankcije**“. Bez nje vam RaidProtect nudi da je postavite ili da se vratite na „**Banirati do tražene starosti**“: račun izlazi s poslužitelja, a njegov ban automatski se ukida na pravi datum.
- „**Zadržati na ulazu**“ traži aktivnu [captchu](./captcha.md).
:::

### 🎫 Zaobilaženje minimalne starosti {#bypass-minage}

Koristite naredbu: ```/bypass minage [user]```

Zamijenite `[user]` željenim [ID-om](../guides/id.mdx): taj će korisnik imati 10 minuta da se pridruži poslužitelju a da ga ne zaustavi tražena starost. Naredbu možete koristiti i bez navođenja korisnika da biste vidjeli trenutačni popis korisnika sa zaobilaženjem. Ona ukida i karantenu previše novog računa. `/unjail` je ne ukida: navodi naredbu koju treba upotrijebiti.

## Često postavljana pitanja {#faq}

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
