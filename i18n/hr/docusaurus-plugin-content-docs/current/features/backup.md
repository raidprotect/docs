---
title: Sigurnosne kopije
description: "Izradite sigurnosnu kopiju svojeg Discord poslužitelja uz RaidProtect (kanali, uloge, dopuštenja, postavke, emojiji), vratite ga nakon navale i poništite promjene jednog člana u nekoliko klikova."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Navala, preuzet račun nekoga iz osoblja ili pogrešan potez? S `/backup` poslužitelj vraćate kakav je bio, bez ručnog obnavljanja svega.

| Vaša situacija | Što učiniti |
| --- | --- |
| Član je sve pokvario ili je kanal greškom izbrisan | [Povratak na prethodno stanje](#undo): poništavaju se samo odabrane promjene. |
| Pogođen je cijeli poslužitelj | [Vratite sigurnosnu kopiju](#restore): poslužitelj se vraća u stanje određenog dana. |
| Pripremate veliku promjenu | [Izradite sigurnosnu kopiju](#create) prije početka. |

## ❓ Kako to funkcionira? {#working}

RaidProtect za vas čuva dvije stvari:

- **Stanje poslužitelja** od prije 2 dana: to je [automatska sigurnosna kopija](#automatic). Pokreće se vašim prvim `/backup`.
- **Svaku promjenu učinjenu od tada**, s autorom i datumom: zahvaljujući tome možete [poništavati promjene](#undo). Ništa ne treba uključiti.

Možete dodati vlastite sigurnosne kopije. RaidProtect nikada ništa ne vraća sam: **pregled** pokazuje što će se promijeniti, a ništa se ne mijenja dok ne potvrdite.

Sve se događa u `/backup` ili u `/settings` > Alati > Sigurnosne kopije. Kliknite gumbe da biste isprobali:

<Settings start="backup" />

## 💾 Izrada sigurnosne kopije {#create}

1. U `/backup` kliknite „**Izradi**“.
2. Dajte joj naziv i pošaljite.

Čuva se dok je ne izbrišete. Imate pravo na **1 sigurnosnu kopiju** ili na **5** uz <PremiumTag />

| Sprema se | Ne sprema se |
| --- | --- |
| Kategorije, kanali i njihova dopuštenja | Poruke |
| Uloge, njihova dopuštenja i redoslijed | Članovi i njihove uloge |
| Postavke poslužitelja | |
| Emojiji, naljepnice i zvukovi | |

### Pojedinosti sigurnosne kopije {#card}

Kliknite „**Otvori**“ da biste vidjeli što sigurnosna kopija sadrži i što se na poslužitelju promijenilo od tada. Izbornik „**…**“ omogućuje preimenovanje ili brisanje.

## 🕒 Automatska sigurnosna kopija {#automatic}

Postoji jedna po poslužitelju. Pomiče se svaki dan, da uvijek imate pri ruci svježe stanje, čak i ako nikada niste izradili sigurnosnu kopiju.

**Otvorite `/backup` jednom već sada**: to je pokreće.

| | Bez Premiuma | <PremiumTag /> |
| --- | --- | --- |
| Možete se vratiti do | 2 dana | 30 dana |

- Ne ulazi u vaše ograničenje sigurnosnih kopija.
- Ako RaidProtect bude izbačen tijekom navale, ponovno ćete je pronaći kad ga opet pozovete. To radi samo ako je `/backup` već jednom bio otvoren.
- Ako je prvi put otvorite tek nakon navale, i dalje prikazuje poslužitelj prije promjena iz posljednja 2 dana (30 uz Premium).

<details>
<summary>Zašto izbornik prikazuje „U pripremi“?</summary>

RaidProtect čita vaš poslužitelj, odmah nakon prvog otvaranja `/backup`. Pričekajte nekoliko trenutaka, pa ponovno otvorite izbornik.

</details>

## ⏪ Povratak na prethodno stanje {#undo}

Povratak poništava **samo promjene koje odaberete**. Ostatak poslužitelja ostaje nedirnut.

1. U `/backup` otvorite „**Automatska sigurnosna kopija**“.
2. Po potrebi filtrirajte po članu, razdoblju ili vrsti, pa kliknite „**Prikaži promjene**“.
3. Označite promjene koje treba poništiti. S filtrom su već označene.
4. Kliknite „**Prikaži pregled**“ da provjerite što će se promijeniti.
5. Kliknite „**Poništi promjene**“.

<Settings start="backupAuto" />

### Nakon preuzetog računa {#undo-member}

1. **Oduzmite članu dopuštenja ili ga banirajte.** Inače može nastaviti dok RaidProtect popravlja.
2. U „**Filtriraj po članu**“ odaberite njegov račun.
3. U „**Filtriraj po razdoblju**“ navedite kad je sve počelo.

Sve što je od tada promijenio već je označeno: preostaje samo provjeriti pregled.

### Filtri {#undo-filters}

Tri filtra mogu se kombinirati. Za točno razdoblje kliknite „**Odaberi datume…**“ i jednostavno upišite `14/12 18:00` ili `2026-12-14 18:00`.

Jedan povratak poništava **najviše 500 promjena**. Ako ih ima više, pokrenite drugi ili [vratite sigurnosnu kopiju](#restore).

### Što se može poništiti {#undo-kinds}

| Može se poništiti | Ne može se poništiti |
| --- | --- |
| Kanali, kategorije i uloge izrađeni, izbrisani ili izmijenjeni | Izbrisane poruke |
| Postavke poslužitelja | Izbačeni ili banirani članovi |
| Emojiji, naljepnice, zvukovi, webhookovi i događaji | Uklonjeni botovi i integracije |
| Uloge dodane članu ili oduzete, nadimci | Izbrisane pozivnice, niti i pravila AutoMod |
| Dodani botovi, pozivnice, niti i pravila AutoMod | |

:::warning
Ponovno izrađen kanal vraća se **bez poruka**. Ponovno izrađen webhook mijenja adresu: zamijenite staru svugdje gdje ste je koristili.
:::

<details>
<summary>Označene promjene nema u pregledu?</summary>

Pregled kaže koliko je promjena ostavljeno po strani i zašto:

- poslužitelj je već kao prije;
- izmijenjeni kanal ili uloga više ne postoji: označite i njegovo brisanje da ga vratite;
- uloga je iznad uloge RaidProtecta: podignite ulogu RaidProtecta, pa kliknite „**Osvježi**“;
- nedostaju informacije da bi se promjena poništila.

</details>

<details>
<summary>Popis promjena je prazan?</summary>

RaidProtect čita promjene iz Discordova zapisnika revizije: treba mu dopuštenje „**Pregled zapisnika revizije**“. Ne morate uključivati [zapisnike](./logs.md).

</details>

## ♻️ Vraćanje sigurnosne kopije {#restore}

1. U `/backup` kliknite „**Otvori**“ pokraj sigurnosne kopije, a zatim „**Vrati**“.
2. Odaberite [način](#modes).
3. Pročitajte pregled i potvrdite.

<Settings start="backupRestore" />

### Koji način odabrati? {#modes}

| Način | Ponovno izrađuje što nedostaje | Vraća što se promijenilo | Briše što je novo |
| --- | :---: | :---: | :---: |
| **Ponovno izradi što nedostaje** | ✅ | ❌ | ❌ |
| **Ponovno izradi i vrati u prijašnje stanje** | ✅ | ✅ | ❌ |
| **Zamijeni poslužitelj** | ✅ | ✅ | ✅ |

Ako niste sigurni, ostanite na „**Ponovno izradi i vrati u prijašnje stanje**“: ništa se ne briše.

:::danger
„**Zamijeni poslužitelj**“ ne može se poništiti. Izbrisani kanal gubi poruke, a izbrisana uloga oduzima se njezinim članovima. Zato RaidProtect traži da prije početka prepišete naziv poslužitelja.
:::

### Vraćanje samo dijela {#partial}

U pregledu izbornik „**Elementi**“ omogućuje odabir samo nekih uloga, kanala ili kategorija. Emojiji, naljepnice, zvukovi i slike poslužitelja vraćaju se samo cjelovitim vraćanjem.

<details>
<summary>Pregled kaže da se element ne može vratiti?</summary>

| Što blokira | Što učiniti |
| --- | --- |
| Uloga je iznad uloge RaidProtecta | Podignite ulogu RaidProtecta, pa kliknite „**Osvježi**“. |
| Uloga je iznad vaše | Zamolite vlasnika ili člana s višom ulogom. |
| RaidProtect nema dopuštenje koje treba ponovno dodijeliti | Dajte ga ulozi RaidProtecta. |
| Kanal postavlja „**Upravljanje dopuštenjima**“ | Dajte RaidProtectu dopuštenje „**Administrator**“: Discord to zahtijeva. |
| Riječ je o ulozi bota ili boostova | Ništa: samo je Discord može ponovno izraditi. |

RaidProtect nikada ne briše vlastite uloge, ni kanal s pravilima i kanal s novostima zajednice.

</details>

<details>
<summary>Pregled govori o opasnim dopuštenjima?</summary>

Uloga će dobiti osjetljiva dopuštenja, ponekad čak i **svi članovi poslužitelja** (@everyone). Nastavite samo ako znate odakle dolaze.

</details>

<details>
<summary>Emoji ili slika nije vraćena?</summary>

RaidProtect ne kopira slike. Vraćaju se dok Discord čuva izvornu datoteku. Inače vam to kaže rezultat.

</details>

## ⏳ Tijekom operacije {#progress}

RaidProtect radi promjene jednu po jednu. Poruku možete zatvoriti: sve se nastavlja, a sažetak stiže u [zapisnike RaidProtecta](./moderation.mdx#logs). Možete i otkazati, ali ono što je već učinjeno ostaje.

<details>
<summary>Zašto ne počinje odmah?</summary>

Na poslužitelju se istodobno izvodi samo jedna operacija, a red čekanja dijele svi poslužitelji. Poslužitelj koji je već učinio mnogo promjena u jednom satu također malo čeka: zaslon navodi vrijeme početka, a sve kreće bez vas. [Premium](/hr/premium) poslužitelji prolaze preko reda i rade brže.

</details>

<details>
<summary>U rezultatu ima neuspjeha?</summary>

Rezultat navodi razlog svakog neuspjeha. Popravite što blokira, pa ponovno pokrenite pregled: prikazuje samo ono što je preostalo.

</details>

### Vaše postavke RaidProtecta prate promjene {#rewire}

Izbrisan, pa ponovno izrađen kanal zapisnika ili uloga jaila? RaidProtect koristi novu verziju, bez ičega za podesiti. Jedina iznimka: ako je kanal [captche](./captcha.md) nestao, ponovno uključite captchu u `/settings`.

## 🔐 Tko može vraćati? {#access}

Prema zadanim postavkama **samo vlasnik poslužitelja** može vraćati, poništavati promjene ili brisati sigurnosnu kopiju. Može to dopustiti svim administratorima u `/backup` > „**Tko može vraćati**“.

Administratori uvijek mogu izraditi sigurnosnu kopiju i vidjeti popis promjena.

:::warning
Probijen administratorski račun mogao bi zamijeniti cijeli poslužitelj. Vraćanje otvorite samo ako vjerujete svakom administratoru.
:::

## 📜 Povijest {#history}

Gumb „**Povijest**“ u `/backup` prikazuje posljednjih 10 vraćanja i povrataka: tko, kad i rezultat. [Zapisnici poslužitelja](./logs.md) bilježe i svaku izrađenu ili izbrisanu sigurnosnu kopiju.
