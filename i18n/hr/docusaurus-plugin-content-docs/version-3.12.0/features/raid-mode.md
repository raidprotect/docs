---
title: Anti-raid
description: "RaidProtectov RaidMode odmah blokira masovna pridruživanja na vašem Discord poslužitelju, automatski čim se otkrije sumnjivi val."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : zastarjelo od 3.5.0 (prikazuje izbacivanje kao jedinu radnju RaidModea) */}

## RaidMode {#raid-mode}

RaidProtectov **RaidMode** hitna je funkcija koja obrađuje nove korisnike koji se pokušavaju pridružiti vašem poslužitelju tijekom [sumnjivog vala pridruživanja](/hr/learn/discord-raid), najviše 24 sata. Naš bot za zaštitu uključuje ga sam čim otkrije val, a možete ga pokrenuti i ručno. Vi birate što radimo s pridošlicama: blokiranje pozivnica, izbacivanje ili slanje na [captchu](./captcha.md). Za trajno zatvaranje poslužitelja za nove članove upotrijebite [naredbu `/joinlock`](./join-lock.mdx).

### ❓ Kako radi RaidMode? {#working}

- **Otkrivanje:** **Auto RaidMode** uključuje RaidMode kad se previše korisnika pridruži vašem poslužitelju istodobno. Prema zadanim postavkama aktivira se pri 10 pridruživanja u 10 sekundi.
- **Reakcija:** tijekom RaidModea pridošlice se obrađuju prema [radnji tijekom raida](#action) koju ste odabrali. Obrađuju se i računi iz vala koji je pokrenuo način rada: izbacuju se ili se, uz radnje captche, vraćaju iza captche.
- **Završetak:** RaidMode se sam isključuje nakon [podešenog trajanja](#duration), prema zadanim postavkama 5 minuta.
- **Zapisnici:** poruka se objavljuje u kanalu zapisnika pri svakom uključivanju i isključivanju.
- **Dobrodošlica:** [poruka dobrodošlice](./onboarding.md#welcome-message) šuti tijekom vala kako ne bi preplavila kanal dobrodošlice.

:::warning
Uz radnju „**Blokiraj pozivnice**“ (zadano) Discordove funkcije zajednice neophodne su za RaidMode. [Slijedite naš vodič kako biste provjerili je li zajednica uključena na vašem poslužitelju.](../guides/community.md) Ostale radnje rade bez zajednice.
:::

#### Uključivanje {#enable}

Korisnik s dopuštenjem za izbacivanje može ručno uključiti RaidMode.

Upotrijebite naredbu: ```/raidmode [status] [duration]```

- Bez opcija naredba prikazuje stanje RaidModea s gumbom za uključivanje ili isključivanje.
- Zamijenite `[status]` s **True** za uključivanje, **False** za isključivanje.
- Zamijenite `[duration]` željenim trajanjem (na primjer `30m` ili `2h`, najviše 24 sata). Bez trajanja preuzimamo ono Auto RaidModea.

Poruka se automatski objavljuje u kanalu zapisnika kao najava uključivanja. Ručni RaidMode primjenjuje istu [radnju](#action) kao Auto RaidMode.

#### Isključivanje {#disable}

RaidMode se sam isključuje na kraju svojeg trajanja. Možete ga zaustaviti i ranije naredbom `/raidmode`, kad prijetnja prođe. 😇

:::info
Naredba `raidmode` [može se koristiti s prefiksom](../guides/prefix.md).
:::

### 🚨 Podešavanje automatskog RaidModea {#config}

Ako vaš poslužitelj često istodobno dočekuje mnogo novih članova, preporučljivo je promijeniti prag kako bi se izbjegli lažno pozitivni rezultati. Sve postavke nalaze se na istom zaslonu.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Auto RaidMode**“.

Prekidač gore desno na zaslonu uključuje ili isključuje Auto RaidMode. RaidProtectu je potrebno dopuštenje `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Prag broja članova {#threshold}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Auto RaidMode**“.
4. U „**Broj članova / 10 sekundi**“ odaberite 10, 15, 20 ili 30 članova ili „**Prilagođena vrijednost**“.

Prag se računa na prozoru od 10 sekundi. Zadana vrijednost je 10 članova.

:::note
Preporučujemo vrijednost između 10 i 20 članova u 10 sekundi za dobru učinkovitost sustava.
:::

#### Trajanje RaidModea {#duration}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Auto RaidMode**“.
4. U „**Trajanje do isključivanja**“ odaberite 1, 2, 5 ili 10 minuta ili „**Prilagođena vrijednost**“ od 10 sekundi do 24 sata (na primjer `5m 30s`).

Zadano trajanje je 5 minuta.

#### Radnja tijekom raida {#action}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Auto RaidMode**“.
4. U „**Radnja tijekom raida**“ odaberite radnju koja će se primijeniti na pridošlice.

| Radnja | Učinak na pridošlice | Dostupnost |
|---|---|---|
| „**Blokiraj pozivnice**“ (zadano) | Discord zatvara pozivnice poslužitelja, nitko novi ne ulazi. | Besplatno, potrebna zajednica |
| „**Izbaci pridošlice**“ | Svaka pridošlica se izbacuje i prima privatnu poruku s pozivom da se vrati kad se RaidMode isključi. | [Premium](/hr/premium) |
| „**Pošalji na captchu**“ | Pridošlice prolaze captchu umjesto da budu izbačene. | Besplatno, potrebna aktivna captcha |
| „**Captcha zamrznuta tijekom raida**“ | Pridošlice čekaju iza captche i prolaze je nakon vala. | Besplatno, potrebna aktivna captcha |

:::tip
Uz radnje captche postavite [pokretanje captche](./captcha.md#trigger) na **Automatski**: captcha se tada nameće samo tijekom raidova, a vaše pridošlice ostalo vrijeme ulaze izravno.
:::

#### Način izbacivanja <span className="badge-premium">Premium</span> {#kick-mode}

Bivši prekidač „**Način izbacivanja**“ postao je radnja „**Izbaci pridošlice**“ među [radnjama tijekom raida](#action). I dalje je rezervirana za [**Premium**](/hr/premium) poslužitelje i radi bez Discordove zajednice. Ako Premium istekne, radnja se vraća na „**Blokiraj pozivnice**“. Isto tako, radnja captche čija captcha nije upotrebljiva vraća se na normalan način rada (val se izbacuje, zatim se pozivnice blokiraju), nikad na izbacivanje.

#### Automatsko zatvaranje privatnih poruka {#close-dm}

**Auto RaidMode** možete podesiti da **automatski zatvori privatne poruke poslužitelja** čim se uključi. To dodaje sloj zaštite tijekom raida: novi računi više ne mogu privatno kontaktirati vaše članove kako bi ih [phishali](/hr/learn/token-grabber) ili prevarili.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Auto RaidMode**“.
4. Kliknite „**Uključi**“ pored „**Zatvori privatne poruke**“.

Kad RaidMode završi, privatne poruke vraćaju se na prethodnu postavku.

:::info
Ova se opcija primjenjuje samo uz radnju „**Blokiraj pozivnice**“, koja koristi Discordove sigurnosne radnje. Dopunjuje [trajno zatvaranje privatnih poruka](./dm-lock.mdx): bez trajnog zatvaranja privatne su poruke zatvorene samo tijekom aktivnog raida.
:::

### 🎫 Zaobilaženje RaidModea {#bypass-raid}

Očekujete legitimnog člana dok je raid u tijeku? Dopustite mu da se pridruži unatoč RaidModeu:

Upotrijebite naredbu: ```/bypass raid [user]```

Zamijenite `[user]` željenim [identifikatorom](../guides/id.mdx); taj korisnik imat će 10 minuta da se pridruži poslužitelju bez izbacivanja od strane RaidModea. Naredbu možete upotrijebiti i bez navođenja korisnika kako biste vidjeli trenutačni popis korisnika sa zaobilaženjem (najviše 7 korisnika istodobno).

:::warning
Zaobilaženje RaidModea primjenjuje se samo uz radnju „**Izbaci pridošlice**“: korisnik blokiran na razini pozivnice ne može dobiti zaobilaženje. Uz radnje captche umjesto toga upotrijebite [zaobilaženje captche](./captcha.md#bypass).
:::

## Minimalna starost {#minage}

Minimalna starost računa ima vlastiti odjeljak na stranici [Dolasci i dobrodošlica](./onboarding.md#minage): podešavanje starosti, odabir radnje (izbacivanje, jail do tražene starosti, zadržavanje pri ulasku) i zaobilaženje.

### 🎂 Zaobilaženje minimalne starosti računa {#bypass-minage}

Upotrijebite naredbu ```/bypass minage [user]```, opisanu u [zaobilaženju minimalne starosti](./onboarding.md#bypass-minage).

## Često postavljana pitanja {#faq}

### Uključuje li se RaidMode automatski?

Da. Prema zadanim postavkama uključujemo RaidMode čim se 10 korisnika pridruži vašem poslužitelju u 10 sekundi. Taj se prag može podesiti u postavkama Auto RaidModea.

### Što RaidMode radi novim pridošlicama?

Ovisi o odabranoj radnji: blokiranje pozivnica (zadano), izbacivanje pridošlica ([Premium](/hr/premium)), slanje na captchu ili čekanje iza zamrznute captche do kraja vala.

### Kako ručno uključiti RaidMode?

Korisnik s dopuštenjem za izbacivanje izvršava naredbu `/raidmode`. Poruka se zatim objavljuje u kanalu zapisnika kao najava uključivanja, a odabrana radnja primjenjuje se na pridošlice.

### Isključuje li se RaidMode sam?

Da. Isključuje se nakon trajanja odabranog u `/raidmode` ili, ako ga nema, nakon trajanja Auto RaidModea (prema zadanim postavkama 5 minuta, najviše 24 sata). Možete ga zaustaviti i ranije istom naredbom.

### Treba li uključiti Discordovu zajednicu?

Samo za radnju „**Blokiraj pozivnice**“, koja koristi Discordovo zatvaranje pozivnica. Radnje „**Izbaci pridošlice**“, „**Pošalji na captchu**“ i „**Captcha zamrznuta tijekom raida**“ rade bez nje.

### Može li se legitimnom članu dopustiti pridruživanje tijekom raida?

Da, naredbom `/bypass raid [user]` kad je radnja „**Izbaci pridošlice**“: član tada ima 10 minuta da se pridruži bez izbacivanja (najviše 7 korisnika sa zaobilaženjem istodobno). Uz radnje captche upotrijebite `/bypass captcha [user]`.
