---
title: "Anti-raid za Discord: zaštitite svoj poslužitelj"
heading: "Anti-raid: blokiranje masovnih dolazaka"
sidebar_label: Anti-raid
description: "RaidProtectov anti-raid otkriva valove računa na vašem Discord poslužitelju i automatski ih blokira. Postavke, naredbe i često postavljana pitanja."
keywords: ["napad", "raid", "masovni ulasci", "napad na server", "zaštita od raida"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

[Discord raid](/learn/discord-raid) je val računa koji se u nekoliko sekundi pridruži vašem poslužitelju da ga spamira ili uznemirava vaše članove. RaidProtectov **anti-raid** prepoznaje taj val i zaustavlja ga sam, čak i kad nijedan moderator nije na mreži. Vi birate što bot radi s pridošlicama: blokira pozivnice, izbacuje ih ili ih šalje na [captchu](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Čemu služi:** zaustavljanju masovnog dolaska računa, a zatim ponovnom otvaranju poslužitelja kad val prođe.
- <BotIcon name="Time" />**Zadano:** aktivira se pri 10 dolazaka u 10 sekundi i traje 5 minuta.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Dolasci', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Kako radi anti-raid? {#raid-mode}

<Anchor id="working" />Tijekom raida računi stižu brže nego što ih moderatori mogu banovati. RaidProtect ih zato ne obrađuje jedan po jedan: poslužitelj prebacuje u **raid način**, koji djeluje na sve dolaske odjednom.

1. **Otkriva val.** **Auto RaidMode** broji dolaske u 10 sekundi. Iznad vašeg praga uključuje raid način.
2. **Blokira pridošlice.** Zadano Discord zatvara pozivnice. Možete odabrati [drugu radnju](#action).
3. **Obrađuje val.** Računi koji su već ušli izbacuju se ili vraćaju iza captche ako ste odabrali radnju s captchom.
4. **Ponovno otvara poslužitelj.** Raid način se isključuje nakon [odabranog trajanja](#duration), najviše 24 sata.

Poruka u vašem kanalu zapisnika najavljuje svako uključivanje i svako isključivanje. [Poruka dobrodošlice](./onboarding.md#welcome-message) tada je pauzirana da ne puni kanal dobrodošlice.

## <BotIcon name="Settings" />Podešavanje automatskog anti-raida {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pored „**Auto RaidMode**“.
4. Uključite ga prekidačem u gornjem desnom kutu.

Sve postavke u nastavku nalaze se na ovom zaslonu. RaidProtectu treba dopuštenje **Upravljanje poslužiteljem**.

<Settings start="antiraid" />

### Broj dolazaka {#threshold}

<SettingsPath to={['Dolasci', 'Auto RaidMode', 'Broj članova / 10 sekundi']} />

Odaberite 10, 15, 20 ili 30 članova u 10 sekundi ili „**Prilagođena vrijednost**“. Između 10 i 20 odgovara većini poslužitelja. Ako kod vas često stiže mnogo članova istodobno, povećajte taj broj: inače obična objava ili partnerstvo mogu uključiti raid način bez raida (lažno pozitivan rezultat).

### Trajanje {#duration}

<SettingsPath to={['Dolasci', 'Auto RaidMode', 'Trajanje do isključivanja']} />

Odaberite 1, 2, 5 ili 10 minuta ili „**Prilagođena vrijednost**“ od 10 sekundi do 24 sata (npr. `5m 30s`). Zadano raid način traje 5 minuta.

### Radnja tijekom raida {#action}

<SettingsPath to={['Dolasci', 'Auto RaidMode', 'Radnja tijekom raida']} />

| Radnja | Što se događa s novim računima | Dostupnost |
|---|---|---|
| „**Blokiraj pozivnice**“ (zadano) | Discord zatvara pozivnice poslužitelja, nitko ne ulazi. | Besplatno, potrebna zajednica |
| „**Izbaci pridošlice**“ | Svaka pridošlica se izbacuje, uz privatnu poruku koja je poziva da se vrati nakon raida. | <PremiumTag /> |
| „**Pošalji na captchu**“ | Pridošlice moraju riješiti captchu da uđu. | Besplatno, potrebna aktivna captcha |
| „**Captcha zamrznuta tijekom raida**“ | Pridošlice čekaju kraj vala prije nego što riješe captchu. | Besplatno, potrebna aktivna captcha |

:::warning
„**Blokiraj pozivnice**“ traži Discordove funkcije zajednice. [Provjerite je li zajednica uključena na vašem poslužitelju.](../guides/community.md) Ostale radnje rade bez nje.

Ako odaberete radnju s captchom, a captcha nije upotrebljiva, RaidProtect izbacuje val, a zatim blokira pozivnice.
:::

:::tip
S radnjom s captchom podesite [okidanje captche](./captcha.md#trigger) na **Automatski**: novi članovi tada je rješavaju samo tijekom raida.
:::

#### Izbacivanje pridošlica <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Radnja „**Izbaci pridošlice**“ radi bez Discordove zajednice. Zamjenjuje raniji prekidač „**Način izbacivanja**“. Ako Premium istekne, radnja se vraća na „**Blokiraj pozivnice**“.

</PremiumCard>

### Zatvaranje privatnih poruka tijekom raida {#close-dm}

<SettingsPath to={['Dolasci', 'Auto RaidMode', 'Zatvori privatne poruke']} />

Raideri često iskoriste dolazak da vašim članovima u privatnim porukama šalju [prijevare](/learn/token-grabber) i phishing. S ovom opcijom privatne poruke među članovima poslužitelja zatvaraju se čim se Auto RaidMode uključi, a na kraju se vraćaju na prijašnju postavku.

Primjenjuje se samo s radnjom „**Blokiraj pozivnice**“. Za trajno zatvaranje privatnih poruka upotrijebite [Zaključavanje privatnih poruka](./dm-lock.mdx).

## <BotIcon name="Alert" />Ručno uključivanje ili zaustavljanje raid načina {#enable}

Vidite da raid počinje ispod praga ili očekujete napad? Ne čekajte otkrivanje.

<Command name="/raidmode [status] [duration]" />

- **Bez opcije** naredba prikazuje stanje raid načina, s gumbom za uključivanje ili zaustavljanje.
- <Anchor id="disable" />**`[status]`**: `True` za uključivanje, `False` za zaustavljanje.
- **`[duration]`**: npr. `30m` ili `2h`, najviše 24 sata. Bez trajanja primjenjuje se ono Auto RaidModea.

Ručni raid način primjenjuje istu [radnju](#action) kao Auto RaidMode. Naredba se može koristiti i [putem prefiksa](../guides/prefix.md).

Za zatvaranje poslužitelja novim članovima dulje od 24 sata radije upotrijebite [Zaključavanje pridruživanja](./join-lock.mdx) naredbom `/joinlock`.

## <BotIcon name="User" />Dopuštanje ulaska članu tijekom raida {#bypass-raid}

Očekujete nekoga kome vjerujete? Dajte mu 10 minuta da se pridruži poslužitelju bez izbacivanja.

<Command name="/bypass raid [user]" />

Zamijenite `[user]` njegovim [ID-em](../guides/id.mdx). Bez korisnika naredba prikazuje popis dopuštenih članova, najviše 7 istodobno.

:::warning
Ova naredba služi samo uz radnju „**Izbaci pridošlice**“. Ako su pozivnice blokirane, Discord nikoga ne pušta unutra. Uz radnju s captchom upotrijebite [bypass captche](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Odbijanje presvježih računa {#minage}

Raidovi često koriste račune stvorene istog dana. Možete ih odbijati tijekom cijele godine, ne samo za vrijeme vala.

<FeatureCard icon="Calendar" title="Minimalna starost računa" to="/docs/features/onboarding#minage">

Odaberite potrebnu starost i što se događa s premladim računima: izbacivanje, karantena do potrebne starosti ili čekanje iza captche.

</FeatureCard>

### Dopuštanje novog računa {#bypass-minage}

<Command name="/bypass minage [user]" />

Sve je objašnjeno u [bypassu minimalne starosti](./onboarding.md#bypass-minage).

## Često postavljana pitanja {#faq}

### Moj Discord poslužitelj je pod raidom, što učiniti?

Odmah uključite raid način naredbom `/raidmode` da zaustavite dolaske. Ako raideri koji su već ušli spamiraju, zaključajte pogođene kanale naredbom [`/lock`](./channel-lock.md) ili [DISCON](./discon.md) prebacite na razinu 1 da `@everyone` izgubi pravo pisanja. Kad se smiri, banujte preostale račune i popravite pogođene kanale ili uloge [sigurnosnim kopijama](./backup.md).

### Kako zaštititi Discord poslužitelj od raidova?

Uključite Auto RaidMode, zahtijevajte [minimalnu starost računa](./onboarding.md#minage) i dodajte [captchu](./captcha.md) na ulazu. [Anti-spam](./anti-spam.mdx) brine o porukama onih koji ipak prođu.

### Je li RaidProtectov anti-raid besplatan?

Da. Automatsko otkrivanje, naredba `/raidmode`, blokiranje pozivnica i obje radnje s captchom besplatni su. Samo je radnja „**Izbaci pridošlice**“ rezervirana za [Premium](/premium) poslužitelje.

### Raid način se uključio bez raida, kako to izbjeći?

Mnogo članova stiglo je istodobno, npr. nakon objave. Zaustavite ga naredbom `/raidmode`, zatim povećajte [broj dolazaka](#threshold) u postavkama Auto RaidModea.

### Koja je razlika između anti-raida i anti-spama?

Anti-raid nadzire **dolaske**: zaustavlja val računa koji se pridružuju poslužitelju. [Anti-spam](./anti-spam.mdx) nadzire **poruke**: sankcionira člana koji ih šalje previše.

### Uključuje li se RaidMode automatski?

Da. Zadano uključujemo raid način čim se 10 korisnika pridruži vašem poslužitelju u 10 sekundi. Taj se prag može podesiti u postavkama Auto RaidModea.

### Što RaidMode radi novim pridošlicama?

Ovisi o odabranoj radnji: blokiranje pozivnica (zadano), izbacivanje pridošlica ([Premium](/premium)), slanje na captchu ili čekanje iza zamrznute captche do kraja vala.

### Kako ručno uključiti RaidMode?

Korisnik s dopuštenjem za izbacivanje izvršava naredbu `/raidmode`. Poruka se zatim objavljuje u kanalu zapisnika kao najava uključivanja, a odabrana radnja primjenjuje se na pridošlice.

### Isključuje li se RaidMode sam?

Da. Isključuje se nakon trajanja odabranog u `/raidmode` ili, ako ga nema, nakon trajanja Auto RaidModea (zadano 5 minuta, najviše 24 sata). Možete ga zaustaviti i ranije istom naredbom.

### Treba li uključiti Discordovu zajednicu?

Samo za radnju „**Blokiraj pozivnice**“, koja koristi Discordovo zatvaranje pozivnica. Radnje „**Izbaci pridošlice**“, „**Pošalji na captchu**“ i „**Captcha zamrznuta tijekom raida**“ rade bez nje.

### Može li se legitimnom članu dopustiti pridruživanje tijekom raida?

Da, naredbom `/bypass raid [korisnik]` kad je radnja „**Izbaci pridošlice**“: član tada ima 10 minuta da se pridruži bez izbacivanja (najviše 7 bypass korisnika istodobno). Uz radnje s captchom upotrijebite `/bypass captcha [korisnik]`.
