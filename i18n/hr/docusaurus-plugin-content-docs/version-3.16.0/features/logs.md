---
title: Zapisnici poslužitelja
description: "RaidProtectovi zapisnici prate sve što se događa na Vašem Discord poslužitelju: kanale, uloge, članove, poruke, glasovne kanale, emojije i reakcije, uz autora svake radnje."
---

**Zapisnici poslužitelja** bilježe što se događa na Vašem poslužitelju: tko je izradio kanal, promijenio ulogu, izbrisao poruku ili odspojio člana iz glasovnog kanala. Svaki zapisnik počinje svojim autorom („@moderator je izradio kanal #općenito.”) i prikazuje stanje prije i poslije izmjene.

## ⚙️ Postavljanje zapisnika {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**”.
3. Kliknite „**Postavi**” pokraj „**Zapisnici poslužitelja**”.
4. Odaberite kanal za svaku obitelj. [Oblik zapisnika](#format) podešava se na vrhu istog zaslona.

Otvorite obitelj kako biste podesili njezine vrste, pomoću dva popisa:

- **Poslane vrste**: odznačite vrstu da se više nigdje ne šalje.
- **Vrste u drugom kanalu**: dodijelite vrsti zaseban kanal. Vrsta bez zasebnog kanala slijedi kanal svoje obitelji.

**Ograničenja:** 3 različita kanala zapisnika u besplatnoj verziji, 15 uz [Premium](/hr/premium). Bez Premiuma zapisnike primaju samo prva 3 kanala: ostali se pauziraju, a njihove se postavke čuvaju.

RaidProtectovi vlastiti zapisnici (kanali „**Općenito**”, „**Moderacija**” i „**Captcha**”) postavljaju se zasebno, na kartici „**Alati**” > „**Zapisnici RaidProtecta**”: pogledajte [zapisnike moderacije](./moderation.mdx#logs).

## 📚 Obitelji zapisnika {#families}

| Obitelj | Što se bilježi |
| --- | --- |
| **Tehnički (poslužitelj, kanali i uloge)** | Izmjene poslužitelja. Kategorije, kanali, glasovni kanali i niti koji su izrađeni, izmijenjeni, izbrisani, kojima se netko pridružio ili ih napustio ili iz kojih je član uklonjen, uključujući dopuštenja, te novi redoslijed kanala (s premještenim kanalima, najviše 15). Uloge (i njihov novi redoslijed) i webhookovi. Botovi koji su dodani ili uklonjeni zajedno sa svojom ulogom, integracije, Discordova pravila AutoModa (s dodanim ili uklonjenim riječima i izrazima) i zakazani događaji. Članovi zainteresirani za događaj dostupni su samo uz [Premium](/hr/premium). |
| **Članovi** | Dolasci (sa starošću računa) i odlasci (s datumom dolaska i ulogama), izrađene ili izbrisane pozivnice, prihvaćena pravila, dodane ili uklonjene uloge, nadimci, avatari, neaktivni članovi koji su uklonjeni i boostovi. |
| **Poruke** | Izbrisane poruke, uz podatak tko ih je izbrisao, izmijenjene poruke, skupna brisanja, prikvačene ili otkvačene poruke. |
| **Glas** <span className="badge-premium">Premium</span> | Dolasci, odlasci s trajanjem sesije, promjene kanala, mikrofon, zvuk, kamera i dijeljenje zaslona. Radnje osoblja (utišavanje, gluhoća, premještanje, odspajanje) bilježe se zasebno, uz njihova autora. Pokrenute, izmijenjene ili završene pozornice te članovi koji preuzmu riječ ili podignu ruku. |
| **Emojiji i reakcije** | Emojiji, naljepnice i zvukovi soundboarda koji su izrađeni, izmijenjeni ili izbrisani. Slika emojija prikazuje se pokraj zapisa kad je emoji izrađen ili izmijenjen. Dodane ili uklonjene reakcije dostupne su samo uz [Premium](/hr/premium) i prema zadanim su postavkama odznačene. |

Izmijenjena poruka prikazuje stanje prije i poslije. Kod duge poruke prikazuju se samo promijenjeni retci.

Članovi spomenuti u zapisniku prikazuju se svojim imenom, čak i ako ne vide kanal zapisnika ili su upravo napustili poslužitelj. Nikad ne primaju obavijest. Pozivnice se prikazuju kao kod, a ne kao poveznica na koju se može kliknuti.

Kad je autor radnje naveo **razlog** (vidljiv u Discordovu zapisniku revizije), on se prikazuje u zapisniku. Zapisnici povezani s ulogom imaju gumb „**Uloga**” koji otvara njezin karton [`/roleinfo`](./utilities.mdx#roleinfo), oni povezani s kanalom ili nitima imaju gumb „**Kanal**” prema [`/channel info`](./utilities.mdx#channel-info), a oni povezani s emojijem imaju gumb „**Emoji**” prema [`/emojis info`](./utilities.mdx#emojis-info).

Poruke koje je izbrisao sam RaidProtect (anti-spam, HoneyPot, zaštita od prijevara, `/clear`) ostaju u zapisnicima pripadajućeg modula, bez duplikata. Kad RaidProtect izbriše poruku bez sankcije, na primjer tijekom [HoneyPotova odgode prije sankcije](./honeypot.md#grace), zapisnik izbrisane poruke završava uzrokom: `Honeypot (odgoda prije sankcije)`.

## 🎨 Oblik zapisnika {#format}

Oblik odaberite u „**Oblik zapisnika**”, na vrhu zaslona zapisnika poslužitelja.

| Oblik | Prikaz |
| --- | --- |
| **Zadano** | Vrijeme, ikona, spominjanja s imenom, zatim pojedinosti. |
| **Okvir** | Obojeni okvir za svaki zapisnik, s naslovom i pojedinostima. |
| **Kompaktno** <span className="badge-premium">Premium</span> | Jedan redak po zapisniku: vrijeme, ikona i spominjanja. |

Poslužitelj koji izgubi Premium vraća se na oblik Zadano. Njegov se odabir čuva za slučaj povratka.

## 🔘 Gumbi zapisnika {#buttons}

Ovisno o vrsti zapisnika, prilažu se gumbi: „**Prikaži kanal**”, „**Prikaži poruku**”, „**Prikaži događaj**”, „**Prikaži emoji**” (poveznice) i „**Podaci o članu**”. „**Podaci o članu**” otvara moderacijski karton člana ([`/modview`](./moderation.mdx)) u prozoru koji preuzima njegove tekstove; potvrdni okvir „**Pošaljite mi cijeli karton, s njegovim radnjama**”, na dnu prozora, šalje cijeli karton natrag u chat, s njegovim gumbima. Morate imati pristup naredbi `/modview`.

## 💾 Poruke u memoriji {#cache}

Kako bi mogao pronaći sadržaj izbrisane poruke, RaidProtect čuva nedavne poruke u memoriji: **30 minuta** u besplatnoj verziji, **24 sata** uz [Premium](/hr/premium). Nakon toga zapisnik navodi da sadržaj nije sačuvan. Isti vremenski okvir vrijedi za [`/snipe`](./moderation.mdx#snipe), dio snipe u `/modview` i potvrdni okvir „**Poruke na poslužitelju**” u [prijavama](./reports.md).

Uz Premium se i privici izbrisanih poruka kopiraju u zapisnik (10 MB po datoteci, 100 MB po poslužitelju, najstariji se zamjenjuju prvi).
