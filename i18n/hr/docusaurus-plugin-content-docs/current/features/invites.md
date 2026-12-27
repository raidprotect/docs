---
title: "Pozivnice na Discordu: praćenje, ograničenje i čišćenje"
heading: "Pozivnice: pratite ih, izrađujte i sređujte"
sidebar_label: Pozivnice
description: "Saznajte tko poziva na vaš Discord poslužitelj, izradite pozivnice po mjeri i ostanite ispod ograničenja od 1.000 naredbom /invites."
keywords: ["tko je pozvao", "linkovi pozivnica", "autor pozivnice", "brojač pozivnica"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discord poslužitelj ne može imati više od **1.000 pozivnica**: kad se taj broj dosegne, nitko ih više ne može izrađivati, ni vaši članovi ni partneri. Naredba `/invites` RaidProtecta pokazuje vam kako stoji vaš poslužitelj, tko izrađuje pozivnice i koje se doista koriste. Izrađuje i pozivnice s postavkama koje Discord ne nudi u svom sučelju.

<InBrief>

- <BotIcon name="Invite" />**Čemu služi:** prati pozivnice poslužitelja, izrađuje ih po mjeri i briše one koje više ne služe.
- <BotIcon name="Settings" />**Naredba:** `/invites`

</InBrief>

<Command name="/invites" />

Odgovor vidite samo vi i nitko se u njemu ne spominje. RaidProtectu je također potrebno dopuštenje **Upravljanje poslužiteljem** da bi čitao pozivnice.

## <BotIcon name="Activity" />Statistika pozivnica {#stats}

Ploča „**Pozivnice poslužitelja**“ prikazuje broj pozivnica poslužitelja od 1.000. Kad se poslužitelj približi ograničenju ili ga dosegne, okvir to javlja i podsjeća da treba izbrisati nepotrebne pozivnice u Postavkama poslužitelja > Pozivnice.

<Settings start="invites" />

Ispod toga odjeljak „**Statistika**“ detaljno prikazuje:

| Statistika | Što prikazuje |
|---|---|
| „**Istek**“ | Udio pozivnica bez isteka, kao mjerač, broj pozivnica s istekom i bez njega te koliko ih istječe u sljedeća 24 sata. |
| „**Korištenja**“ | Udio već iskorištenih pozivnica, kao mjerač, ukupan broj korištenja i broj nikad iskorištenih pozivnica. |
| „**Najkorištenije**“ | 3 najkorištenije pozivnice, s brojem korištenja i njihovim autorom. Prilagođeni URL prikazuje se čim je iskorišten barem jednom. |
| „**Najaktivniji autori**“ | 3 člana koja su dovela najviše ljudi. Svaki redak daje oba broja: podebljan je onaj prema kojem se rangira, u zagradama je drugi. Gumb pored naslova rangira ili „**Prema pozvanim osobama**“ *(zadano, zbroj korištenja njihovih pozivnica)* ili „**Prema pozivnicama**“ koje su izradili. |

### Grafikon za 15 dana {#chart}

Grafikon prikazuje pozivnice izrađene svaki dan u zadnjih 15 dana, s ukupnim brojem, razdobljem i danom vrhunca. Čita se iz Discordova zapisnika revizije, pa se računaju i pozivnice izbrisane u međuvremenu. Bez dopuštenja **Pregled zapisnika revizije** RaidProtect vidi samo pozivnice koje su još aktivne, a grafikon to navodi.

:::tip
Mnogo pozivnica bez isteka koje nikad nisu iskorištene? One pune ograničenje. Izbrišite ih u Postavkama poslužitelja > Pozivnice i radije izrađujte pozivnice koje istječu. [Automatsko ograničenje](#auto-limit) <PremiumTag /> to radi umjesto vas.
:::

## <BotIcon name="Invite" />Izrada pozivnice {#create}

Gumb „**Izradi pozivnicu**“ pokraj naslova ploče otvara uređivač. Postavite pozivnicu njegovim izbornicima, a zatim kliknite „**Izradi**“. Gumb je zasivljen kad poslužitelj dosegne 1.000 pozivnica.

Potrebno vam je dopuštenje **Izrada pozivnice** u odabranom kanalu, a potrebno je i RaidProtectu.

| Postavka | Izbori |
|---|---|
| „**Kanal**“ | Kanal u koji stižu gosti: tekstualni, obavijesti, glasovni, pozornica, forum ili mediji. |
| „**Istek**“ | 30 minuta, 1 sat, 6 sati, 12 sati, 1 dan, 7 dana *(zadano)* ili Nikad, ili „**Prilagođeno**“: trajanje od 1 minute do 7 dana, na primjer `2h30m` ili `3d`. |
| „**Najveći broj korištenja**“ | Bez ograničenja *(zadano)*, 1, 5, 10, 25, 50 ili 100 korištenja, ili „**Prilagođeno**“: broj od 1 do 100. |
| „**Uloge dodijeljene pri dolasku**“ | Uloge koje dobiva član koji se pridruži putem te pozivnice. |
| „**Privremeno članstvo**“ | Kad je uključeno, član koji je došao putem te pozivnice izbacuje se kad se odspoji, osim ako je u međuvremenu dobio ulogu. |
| „**Popis korisnika**“ | Neobavezno: samo ti korisnici moći će upotrijebiti pozivnicu. Popunjava se klikom na „**Izradi**“. |

**Popis korisnika:** u prozor koji se otvori pri izradi zalijepite [identifikatore](../guides/id.mdx) odvojene zarezima ili priložite datoteku `.csv` ili `.txt` s jednim identifikatorom po retku, čak i za korisnike koji nisu na poslužitelju. Ostavite prazno da je svi mogu upotrijebiti. Discord primjenjuje popis u pozadini: može proći nekoliko trenutaka dok ne stupi na snagu.

Kad je pozivnica izrađena, RaidProtect sažima njezine postavke: kanal, istek, korištenja, uloge i popis korisnika.

:::warning Odbijene uloge
Pozivnica nikad ne daje ulogu koja nosi [osjetljivo dopuštenje](/learn/discord-permissions) (administrator, upravljanje, moderacija…), čak i ako je izrađuje vlasnik: [sigurnosna revizija](./audit.md) odmah bi označila takvu pozivnicu. Uređivač odbija ulogu i navodi dopuštenja o kojima je riječ.
:::

## <BotIcon name="Filter" />Automatsko ograničenje <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Automatsko ograničenje drži poslužitelj ispod Discordovih 1.000 pozivnica. Član koji želi dovesti prijatelja u svoj glasovni kanal, vaš tim ili vaši partneri uvijek mogu izraditi pozivnicu, a nitko ne mora čistiti.

U ploči `/invites` odaberite ograničenje u izborniku odjeljka „**Automatsko ograničenje**“: „**Isključeno**“ *(zadano)*, najviše 999, 990 ili 950 pozivnica.

Iznad ograničenja svaka nova pozivnica briše jednu staru, bez obzira na to je li izrađena putem `/invites`, iz Discorda ili drugim botom:

- **Prve odlaze najstarije i najmanje korištene.** Pozivnica stara 300 dana koja nikad nije iskorištena odlazi mnogo prije pozivnice iste starosti iskorištene 50 puta.
- **Nikad se ne brišu:** prilagođeni URL, pozivnica mlađa od jednog dana, RaidProtectova pozivnica za vaš poslužitelj i ona koja je upravo izrađena.

Svako brisanje bilježi se u Discordovu zapisniku revizije. Ako imate kanal [zapisnika](./logs.md) poslužitelja, RaidProtect u njemu sažima svaki prolaz: izbrisane pozivnice i koliko ih ostaje iznad ograničenja zbog nedostatka dovoljno starih pozivnica.

Poslužitelj već premašuje odabrano ograničenje? Ploča to navodi: pri sljedećoj izradi RaidProtect će izbrisati najstarije i najmanje korištene pozivnice kako bi se vratio ispod njega. Bez dopuštenja **Upravljanje poslužiteljem** ne može izbrisati nijednu pozivnicu, a ploča to javlja.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Antispam pozivnica {#antispam}

Član izrađuje mnogo pozivnica u kratkom roku? Antispam se može pobrinuti za to. Postavka se otvara iz `/invites` ili iz antispama u `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Član koji u kratkom roku izradi previše pozivnica sankcionira se, a pozivnice koje je upravo uzastopno izradio brišu se.

</FeatureCard>

## <BotIcon name="Trash" />Prune pozivnica <span className="badge-experiment">Eksperiment</span> {#prune}

Prune je veliko čišćenje pozivnica. Testira se na nekoliko poslužitelja. Gumb „**Prune**“, ispod ploče, odjednom briše pozivnice koje ispunjavaju **sve** odabrane uvjete:

| Uvjet | Što zadržava |
|---|---|
| „**Autor pozivnice**“ | „**Napustio poslužitelj**“, „**Bez ijedne uloge**“ ili „**Bez ijedne uloge s popisa**“: tada odaberite uloge. Prema zadanim postavkama „**Bilo koji autor**“. |
| „**Kanal pozivnice**“ | Samo pozivnice prema tom kanalu. |
| „**Nikad iskorištena**“ | Pozivnice koje nikad nisu iskorištene. |
| „**Bez isteka**“ | Pozivnice koje nikad ne istječu. |
| „**Privremeno članstvo**“ | Pozivnice s privremenim članstvom. |
| „**Starost i korištenja**“ | Pozivnice starije od određenog broja dana ili iskorištene više od određenog broja puta. |

„**Pregled**“ broji pozivnice na koje se odnosi i prikazuje nekoliko njih, s njihovim autorom, korištenjima i kanalom. Ništa se ne briše prije klika na „**Izbriši: N pozivnica**“. Brisanje se nastavlja čak i ako zatvorite poruku: sažetak stiže u poruci i u zapisnicima poslužitelja. Prilagođeni URL nikad se ne briše.

| | Besplatno | <PremiumTag /> |
|---|---|---|
| Učestalost | Jedan prune tjedno | Jedan prune dnevno |
| Pozivnice po pruneu | Najviše 100: najmanje korištene, zatim najstarije | Bez ograničenja |

## Često postavljana pitanja {#faq}

### Koliko pozivnica može imati Discord poslužitelj?

Najviše 1.000. Pokrenite `/invites` da vidite koliko ih vaš poslužitelj već ima i koliko ih nikad nije iskorišteno.

### Kako saznati tko poziva najviše ljudi na Discord poslužitelju?

Pokrenite `/invites` i pogledajte „**Najaktivniji autori**“: odjeljak prikazuje 3 člana koja su dovela najviše ljudi. Možete ih rangirati i prema broju izrađenih pozivnica.

### Kako izraditi Discord pozivnicu koja daje ulogu?

U `/invites` kliknite „**Izradi pozivnicu**“, odaberite uloge u „**Uloge dodijeljene pri dolasku**“, a zatim kliknite „**Izradi**“. Uloge s osjetljivim dopuštenjem se odbijaju.

### Kako izbrisati nepotrebne Discord pozivnice?

Ručno, u Postavkama poslužitelja > Pozivnice. Uz [Premium](/premium) [automatsko ograničenje](#auto-limit) briše najstarije i najmanje korištene pozivnice kad poslužitelj premaši odabrani broj.

### Što se događa kad poslužitelj dosegne 1.000 pozivnica?

Discord odbija svaku novu pozivnicu: ni vaši članovi, ni vaš tim, ni vaši partneri ne mogu ih više izrađivati dok neke ne izbrišete. `/invites` vas upozorava kad se približite ograničenju. Izbrišite nepotrebne pozivnice u Postavkama poslužitelja > Pozivnice ili uključite [automatsko ograničenje](#auto-limit) kako ga više nikad ne biste dosegli.

### Zašto grafikon ne prikazuje izbrisane pozivnice?

RaidProtect ih čita iz Discordova zapisnika revizije, što zahtijeva dopuštenje **Pregled zapisnika revizije**. Bez njega se računaju samo pozivnice koje su još aktivne.

### Može li se pozivnica rezervirati za određene osobe?

Da: pri izradi popunite popis korisnika njihovim identifikatorima ili priložite datoteku. Samo ti korisnici moći će se pridružiti putem te pozivnice.

### Ostaju li pozivnice baniranog člana aktivne?

Da, sve dok ih nitko ne izbriše: i dalje dovode ljude. RaidProtect može [izbrisati pozivnice sankcioniranog člana](./sanctions.mdx#delete-invites), na zahtjev ili, uz Premium, nakon svake sankcije po vašem izboru.

### Kako provjeriti pozivnicu s drugog poslužitelja?

Upotrijebite [`/inviteinfo`](./utilities.mdx#inviteinfo): naredba analizira pozivnicu prije nego što kliknete na nju.
