---
title: "Discord zapisnici: pratite sve što se događa na poslužitelju"
heading: "Zapisnici: tko je što učinio na vašem poslužitelju"
sidebar_label: Zapisnici poslužitelja
description: "Saznajte tko je izbrisao poruku, izradio kanal ili promijenio ulogu na Vašem Discord poslužitelju: RaidProtectovi zapisnici bilježe svaku radnju i njezina autora."
keywords: ["povijest poruka", "obrisana poruka", "uređena poruka", "dnevnik", "tko je obrisao", "nadzor", "glasovni kanal"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Poruka je nestala, kanal je promijenio ime, član je izgubio ulogu: tko je to učinio? RaidProtectovi **zapisnici poslužitelja** bilježe što se događa na Vašem Discord poslužitelju: tko je izradio kanal, promijenio ulogu, izbrisao poruku ili odspojio člana iz glasovnog kanala. Svaki zapisnik počinje svojim autorom („@moderator je izradio kanal #općenito.”) i prikazuje stanje prije i poslije izmjene.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Čemu služi:** da znate tko je što učinio i kada na Vašem poslužitelju.
- <BotIcon name="ChannelText" />**Kako je posloženo:** zapisnici su razvrstani u 5 obitelji, a Vi za svaku birate kanal.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Moderacija', 'Zapisnici poslužitelja']} />

</InBrief>

## <BotIcon name="Settings" />Podešavanje zapisnika {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**”.
3. Kliknite „**Postavi**” pokraj „**Zapisnici poslužitelja**”.
4. Odaberite kanal za svaku obitelj. [Oblik zapisnika](#format) podešava se na vrhu istog zaslona.

Svaka obitelj okuplja više vrsta zapisnika. Otvorite obitelj da ih podesite jednu po jednu, pomoću dva popisa:

- **Poslane vrste**: odznačite vrstu da se više nigdje ne šalje.
- **Vrste u drugom kanalu**: dodijelite vrsti zaseban kanal. Vrsta bez zasebnog kanala slijedi kanal svoje obitelji.

Možete koristiti **3 različita kanala zapisnika**, ili **15** uz <PremiumTag />. Bez Premiuma zapisnike primaju samo prva 3 kanala: ostali su pauzirani, a njihove se postavke zadržavaju.

Zapisnici samog RaidProtecta (kanali „**Općenito**”, „**Moderacija**” i „**Captcha**”) podešavaju se zasebno, u <SettingsPath to={['Alati', 'Zapisnici RaidProtecta']} />. Objašnjeni su uz [zapisnike moderacije](./moderation.mdx#logs).

## <BotIcon name="Filter" />Obitelji zapisnika {#families}

| Obitelj | Što se bilježi |
| --- | --- |
| **Tehnički (poslužitelj, kanali i uloge)** | **Poslužitelj:** njegove izmjene.<br />**Kanali:** kategorije, kanali, glasovni kanali i niti izrađeni, izmijenjeni ili izbrisani, uključujući dopuštenja. Niti kojima se član pridružio, koje je napustio ili iz kojih je uklonjen. Novi redoslijed kanala, s premještenim kanalima (najviše 15).<br />**Uloge i webhookovi:** njihove promjene i novi redoslijed uloga.<br />**Botovi i integracije:** dodani ili uklonjeni botovi s njihovom ulogom, integracije.<br />**Discordov AutoMod:** njegova pravila, s dodanim ili uklonjenim riječima i izrazima.<br />**Zakazani događaji:** njihove promjene i zainteresirani članovi <PremiumTag />. |
| **Članovi** | Dolasci (sa starošću računa) i odlasci (s datumom dolaska i ulogama), izrađene ili izbrisane pozivnice, prihvaćena pravila, dodane ili uklonjene uloge, nadimci, avatari, neaktivni članovi koji su uklonjeni i boostovi. |
| **Poruke** | Izbrisane poruke, uz podatak tko ih je izbrisao, izmijenjene poruke, skupna brisanja, prikvačene ili otkvačene poruke. |
| **Glasovni kanali** <PremiumTag /> | Dolasci, odlasci s trajanjem sesije, promjene kanala, mikrofon, zvuk, kamera i dijeljenje ekrana. Radnje osoblja (utišavanje, gluhoća, premještanje, odspajanje) bilježe se zasebno, s autorom. Pokrenute, izmijenjene ili završene konferencije te članovi koji govore ili dižu ruku. |
| **Emojiji i reakcije** | Emojiji, naljepnice i zvukovi soundboarda izrađeni, izmijenjeni ili izbrisani. Slika emojija prikazuje se uz zapisnik kad je izrađen ili izmijenjen. Dodane ili uklonjene reakcije <PremiumTag /> zadano su neoznačene. |

### Što prikazuje zapisnik {#content}

Izmijenjena poruka prikazuje stanje prije i poslije. Kod duge poruke prikazuju se samo promijenjeni retci.

Članovi spomenuti u zapisniku prikazuju se svojim imenom, čak i ako ne vide kanal zapisnika ili su upravo napustili poslužitelj. Nikad ne primaju obavijest. Pozivnice se prikazuju kao kod, a ne kao poveznica na koju se može kliknuti.

Kad je autor radnje naveo **razlog** (vidljiv u Discordovu zapisniku revizije), on se pojavljuje u zapisniku.

### Poruke koje je izbrisao RaidProtect {#raidprotect-deletions}

Poruke koje je izbrisao sam RaidProtect (anti-spam, HoneyPot, zaštita od prijevara, `/clear`) ostaju u zapisnicima dotičnog modula, bez duplikata. Kad RaidProtect izbriše poruku bez sankcije, primjerice tijekom [odgode HoneyPota prije sankcije](./honeypot.md#grace), zapisnik izbrisane poruke završava uzrokom: `Honeypot (odgoda prije sankcije)`.

## <BotIcon name="Custom" />Oblik zapisnika {#format}

Oblik odaberite u „**Oblik zapisnika**”, na vrhu zaslona zapisnika poslužitelja.

| Oblik | Prikaz |
| --- | --- |
| **Zadano** | Vrijeme, ikona, spominjanja s imenom, zatim pojedinosti. |
| **Okvir** | Obojeni okvir za svaki zapisnik, s naslovom i pojedinostima. |
| **Kompaktno** <PremiumTag /> | Jedan redak po zapisniku: vrijeme, ikona i spominjanja. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Poslužitelj koji izgubi Premium vraća se na oblik Zadano. Njegov se odabir čuva za slučaj povratka.

## <BotIcon name="Search" />Gumbi zapisnika {#buttons}

Ovisno o vrsti zapisnika, ispod se prikazuju gumbi:

| Gumb | Što radi |
| --- | --- |
| „**Prikaži kanal**”, „**Prikaži poruku**”, „**Prikaži događaj**”, „**Prikaži emoji**” | Poveznica na dotični element. |
| „**Uloga**” | Otvara karticu uloge [`/roleinfo`](./utilities.mdx#roleinfo). |
| „**Kanal**” | Otvara karticu kanala ili niti [`/channel info`](./utilities.mdx#channel-info). |
| „**Emoji**” | Otvara karticu emojija [`/emojis info`](./utilities.mdx#emojis-info). |
| „**Podaci o članu**” | Otvara moderacijsku karticu člana ([`/modview`](./moderation.mdx)) u prozoru. Potreban je pristup naredbi `/modview`. |

Prozor „**Podaci o članu**” preuzima tekstove kartice. Da biste cijelu karticu primili u chatu, s njezinim gumbima, označite „**Pošaljite mi cijeli karton, s njegovim radnjama**” pri dnu prozora.

## <BotIcon name="Time" />Poruke u memoriji {#cache}

Da bi se mogao pronaći sadržaj izbrisane poruke, RaidProtect čuva nedavne poruke u memoriji: **30 minuta** u besplatnoj verziji, **24 sata** uz [Premium](/premium). Zato uključite [predmemoriju poruka](./utilities.mdx#message-cache) na kartici „**Alati**”. Već je uključena ako su aktivni [anti-spam](./anti-spam.mdx) ili [prijave](./reports.md). Nakon toga zapisnik navodi da sadržaj nije sačuvan. Isto trajanje vrijedi za [`/snipe`](./moderation.mdx#snipe), dio snipea u `/modview` i okvir „**Poruke na poslužitelju**” u [prijavama](./reports.md).

Uz <PremiumTag /> prilozi izbrisanih poruka također se kopiraju u zapisnik: 10 MB po datoteci, 100 MB po poslužitelju. Najstariji se zamjenjuju prvi.

## Često postavljana pitanja {#faq}

### Kako saznati tko je izbrisao poruku na Discordu?

U [zapisnicima poslužitelja](#config) odaberite kanal za obitelj „**Poruke**”. Svaka izbrisana poruka tamo se bilježi, s osobom koja ju je izbrisala. Njezin se sadržaj prikazuje ako je [predmemorija poruka](#cache) aktivna i ako je poruka mlađa od 30 minuta, odnosno 24 sata uz [Premium](/premium).

### Kako uključiti zapisnike na Discord poslužitelju?

Pokrenite `/settings`, otvorite karticu „**Moderacija**”, zatim kliknite „**Postavi**” pokraj „**Zapisnici poslužitelja**”. Potom odaberite kanal za svaku obitelj zapisnika.

### Zašto se sadržaj izbrisane poruke ne pojavljuje u zapisnicima?

Ili je [predmemorija poruka](#cache) bila isključena, ili je poruka bila prestara: RaidProtect ih čuva 30 minuta, odnosno 24 sata uz [Premium](/premium). Zapisnik tada navodi da sadržaj nije sačuvan.

### Kako saznati tko je odspojio člana iz glasovnog kanala?

Obitelj „**Glasovni kanali**”, rezervirana za [Premium](/premium), bilježi radnje osoblja s njihovim autorom: utišavanje, gluhoća, premještanje ili odspajanje člana.

### Jesu li RaidProtectovi Discord zapisnici besplatni?

Da, uz 3 različita kanala zapisnika i 30 minuta poruka u memoriji. [Premium](/premium) donosi 15 kanala i 24 sata te dodaje glasovne zapisnike, reakcije, kompaktni oblik i kopiranje izbrisanih priloga.
