---
title: Pozivnice
description: "RaidProtectova naredba /invites prikazuje pozivnice vašeg Discord poslužitelja u odnosu na ograničenje od 1.000, s njihovom statistikom, izrađuje napredne pozivnice i održava poslužitelj ispod ograničenja."
---

Discord ne prihvaća više od **1.000 pozivnica** po poslužitelju: kad se taj broj dosegne, nitko ih više ne može izrađivati, ni vaši članovi ni vaši partneri. Naredba `/invites` pokazuje gdje je vaš poslužitelj, tko izrađuje pozivnice i koje se zaista koriste, a izrađuje i pozivnice s postavkama koje Discord ne nudi u svojem sučelju.

Upotrijebite naredbu: ```/invites```

Odgovor je privremen: vidite ga samo vi i u njemu se nitko ne spominje. Naredba prema zadanim postavkama traži dopuštenje **Upravljanje poslužiteljem**, a RaidProtectu je ono potrebno i za čitanje pozivnica.

## 📊 Statistika pozivnica {#stats}

Ploča „**Pozivnice poslužitelja**“ prikazuje broj pozivnica poslužitelja od 1.000. Kad se poslužitelj približi ograničenju ili ga dosegne, okvir to javlja i podsjeća da treba izbrisati nepotrebne pozivnice u Postavkama poslužitelja > Pozivnice.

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
Mnogo pozivnica bez isteka koje nikad nisu iskorištene? Upravo one pune ograničenje. Izbrišite ih u Postavkama poslužitelja > Pozivnice, a umjesto njih izradite pozivnice koje istječu. [Automatsko ograničenje](#auto-limit) to radi umjesto vas.
:::

## ➕ Izrada pozivnice {#create}

Gumb „**Izradi pozivnicu**“, pored naslova ploče, otvara uređivač. Podesite pozivnicu njegovim izbornicima, a zatim kliknite „**Izradi**“.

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
Pozivnica nikad ne daje ulogu koja nosi osjetljivo dopuštenje (administrator, upravljanje, moderacija…), čak i ako je izrađuje vlasnik: [sigurnosna revizija](./audit.md) odmah bi označila takvu pozivnicu. Uređivač odbija ulogu i navodi dopuštenja o kojima je riječ.
:::

:::info
Za izradu pozivnice potrebno je dopuštenje **Izrada pozivnice** u odabranom kanalu, a potrebno je i RaidProtectu. Gumb je zasivljen kad poslužitelj dosegne 1.000 pozivnica.
:::

## 🔢 Automatsko ograničenje <span className="badge-premium">Premium</span> {#auto-limit}

Kad se dosegne 1.000 pozivnica, nitko ih više ne može izrađivati: ni član koji želi dovesti prijatelja u svoj glasovni kanal, ni vaš tim, ni vaši partneri. Automatsko ograničenje drži poslužitelj ispod Discordovih 1.000: svatko i dalje može izraditi pozivnicu kad mu zatreba, a nitko ne mora čistiti.

U ploči `/invites` odaberite ograničenje u izborniku odjeljka „**Automatsko ograničenje**“: „**Isključeno**“ *(zadano)*, najviše 999, 990 ili 950 pozivnica.

Iznad ograničenja svaka nova pozivnica briše jednu staru, bez obzira na to je li izrađena putem `/invites`, iz Discorda ili drugim botom:

- **najstarije i najmanje korištene odlaze prve.** Pozivnica stara 300 dana koja nikad nije iskorištena odlazi znatno prije pozivnice iste starosti iskorištene 50 puta;
- **nikad se ne brišu:** prilagođeni URL, pozivnica mlađa od jednog dana, RaidProtectova pozivnica za vaš poslužitelj i ona koja je upravo izrađena.

Svako brisanje bilježi se u Discordovu zapisniku revizije. Ako imate kanal [zapisnika](./logs.md) poslužitelja, RaidProtect u njemu sažima svaki prolaz: izbrisane pozivnice i koliko ih ostaje iznad ograničenja zbog nedostatka dovoljno starih pozivnica.

:::tip
Poslužitelj već premašuje odabrano ograničenje? Ploča to navodi: pri sljedećoj izradi RaidProtect će izbrisati najstarije i najmanje korištene pozivnice kako bi se vratio ispod ograničenja.
:::

:::warning
Bez dopuštenja **Upravljanje poslužiteljem** RaidProtect ne može izbrisati nijednu pozivnicu, a ploča to navodi.
:::

## 🛡️ Anti-spam pozivnica {#antispam}

Član koji u kratkom roku stvori previše pozivnica sankcionira se, a pozivnice iz navale se brišu. Postavka se otvara iz `/invites` ili iz anti-spama u `/settings`: vidi [Anti-spam pozivnica](./anti-spam.mdx#invites).

## 🧹 Prune pozivnica <span className="badge-experiment">Eksperiment</span> {#prune}

Prune se testira na nekoliko poslužitelja. Gumb „**Prune**“, ispod ploče, odjednom briše pozivnice koje ispunjavaju **sve** odabrane uvjete:

| Uvjet | Što zadržava |
|---|---|
| „**Autor pozivnice**“ | „**Napustio poslužitelj**“, „**Bez ijedne uloge**“ ili „**Bez ijedne uloge s popisa**“: tada odaberite uloge. Prema zadanim postavkama „**Bilo koji autor**“. |
| „**Kanal pozivnice**“ | Samo pozivnice prema tom kanalu. |
| „**Nikad iskorištena**“ | Pozivnice koje nikad nisu iskorištene. |
| „**Bez isteka**“ | Pozivnice koje nikad ne istječu. |
| „**Privremeno članstvo**“ | Pozivnice s privremenim članstvom. |
| „**Starost i korištenja**“ | Pozivnice starije od određenog broja dana ili iskorištene više od određenog broja puta. |

„**Pregled**“ broji pozivnice na koje se odnosi i prikazuje nekoliko njih, s njihovim autorom, korištenjima i kanalom. Ništa se ne briše prije klika na „**Izbriši: N pozivnica**“. Brisanje se nastavlja čak i ako zatvorite poruku: sažetak stiže u poruci i u zapisnicima poslužitelja. Prilagođeni URL nikad se ne briše.

| | Besplatno | <span className="badge-premium">Premium</span> |
|---|---|---|
| Učestalost | Jedan prune tjedno | Jedan prune dnevno |
| Pozivnice po pruneu | Najviše 100: najmanje korištene, zatim najstarije | Bez ograničenja |

## Često postavljana pitanja {#faq}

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
