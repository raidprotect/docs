---
title: "Sigurnosna kopija Discord poslužitelja: izrada i vraćanje"
heading: "Sigurnosne kopije: vratite poslužitelj nakon problema"
sidebar_label: Sigurnosne kopije
description: "Izradite sigurnosnu kopiju Discord poslužitelja s RaidProtectom, vratite ga nakon raida ili poništite promjene jednog člana u nekoliko klikova."
keywords: ["backup", "vraćanje servera", "vraćanje obrisanog kanala", "obrisani kanali", "nuke", "uništen server", "zlonamjerni moderator", "kopija servera", "poništavanje promjena"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Raid, [hakiran račun osoblja](/learn/hacked-account) ili pogrešan potez? Uz RaidProtectovu sigurnosnu kopiju svoj Discord poslužitelj vraćate u prijašnje stanje, bez ručnog ponovnog slaganja.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Čemu služi:** vraćanju kanala, uloga i njihovih dopuštenja nakon raida ili pogreške.
- <BotIcon name="Time" />**Zadano:** automatska sigurnosna kopija omogućuje povratak do 2 dana unatrag. Počinje s vašim prvim `/backup`.
- <BotIcon name="Settings" />**Gdje je naći:** `/backup` ili <SettingsPath to={['Alati', 'Sigurnosne kopije']} />

</InBrief>

| Vaša situacija | Što učiniti |
| --- | --- |
| Član je [sve pokvario](/learn/discord-nuke) ili je kanal greškom izbrisan | [Povratak](#undo): poništavaju se samo odabrane promjene. |
| Pogođen je cijeli poslužitelj | [Vraćanje sigurnosne kopije](#restore): poslužitelj dobiva stanje točno određenog dana. |
| Pripremate veliku promjenu | [Izradite sigurnosnu kopiju](#create) prije početka. |

## <BotIcon name="Info" />Kako radi? {#working}

RaidProtect za vas čuva dvije stvari:

- **Stanje poslužitelja** od prije 2 dana: to je [automatska sigurnosna kopija](#automatic). Počinje s vašim prvim `/backup`.
- **Svaku promjenu od tada**, s autorom i datumom: to omogućuje [povratak](#undo). Ništa se ne uključuje.

Možete dodati vlastite sigurnosne kopije. RaidProtect nikad ništa ne vraća sam: **pregled** pokazuje što će se promijeniti i ništa se ne mijenja dok ne potvrdite.

<Command name="/backup" />

Sve se događa u ovoj naredbi. Kliknite gumbe da isprobate:

<Settings start="backup" />

## <BotIcon name="Backup" />Izrada sigurnosne kopije {#create}

1. U `/backup` kliknite „**Izradi**“.
2. Dajte joj naziv i pošaljite.

Čuva se dok je ne izbrišete. Imate pravo na **1 sigurnosnu kopiju**, odnosno **5** uz <PremiumTag />.

| Sprema se | Ne sprema se |
| --- | --- |
| Kategorije, kanali i njihova dopuštenja | Poruke |
| Uloge, njihova dopuštenja i redoslijed | Članovi i njihove uloge |
| Postavke poslužitelja | |
| Emojiji, naljepnice i zvukovi | |

### Pojedinosti sigurnosne kopije {#card}

Kliknite „**Otvori**“ da biste vidjeli što sigurnosna kopija sadrži i što se na poslužitelju promijenilo od tada. Izbornik „**…**“ omogućuje preimenovanje ili brisanje.

## <BotIcon name="Time" />Automatska sigurnosna kopija {#automatic}

Postoji jedna po poslužitelju. Pomiče se svaki dan, da uvijek imate pri ruci svježe stanje, čak i ako nikada niste izradili sigurnosnu kopiju.

**Otvorite `/backup` jednom već sada**: time se ona pokreće.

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

## <BotIcon name="Rollback" />Povratak {#undo}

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

Sve što je od tada promijenio već je označeno: preostaje provjeriti pregled.

### Filtri {#undo-filters}

Sva se tri filtra kombiniraju. Za točno razdoblje kliknite „**Odaberi datume…**“ i upišite npr. `14/12 18:00` ili `2026-12-14 18:00`.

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
Ponovno izrađen kanal vraća se **bez svojih poruka**. Ponovno izrađen [webhook](/learn/discord-webhook) mijenja adresu: zamijenite staru svugdje gdje ste je koristili.
:::

<details>
<summary>Označene promjene nema u pregledu?</summary>

Pregled kaže koliko je promjena izostavljeno i zašto:

- poslužitelj je već kakav je bio;
- izmijenjeni kanal ili uloga više ne postoji: označite i njegovo brisanje da ga vratite;
- uloga je iznad RaidProtectove: podignite RaidProtectovu ulogu, pa kliknite „**Osvježi**“;
- nedostaju informacije da bi se promjena poništila.

</details>

<details>
<summary>Popis promjena je prazan?</summary>

RaidProtect čita promjene u Discordovu zapisniku radnji: treba mu dopuštenje „**Pregled zapisnika revizije**“. Ne morate uključivati [zapisnike](./logs.md).

</details>

## <BotIcon name="Refresh" />Vraćanje sigurnosne kopije {#restore}

1. U `/backup` kliknite „**Otvori**“ pokraj sigurnosne kopije, a zatim „**Vrati**“.
2. Odaberite [način](#modes).
3. Pročitajte pregled i potvrdite.

<Settings start="backupRestore" />

### Koji način odabrati? {#modes}

| Način | Ponovno izrađuje što nedostaje | Vraća što se promijenilo | Briše što je novo |
| --- | :---: | :---: | :---: |
| **Ponovno izradi što nedostaje** | Da | Ne | Ne |
| **Ponovno izradi i vrati u prijašnje stanje** | Da | Da | Ne |
| **Zamijeni poslužitelj** | Da | Da | Da |

U slučaju sumnje zadržite „**Ponovno izradi i vrati u prijašnje stanje**“: ništa se ne briše.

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
| Kanal postavlja „**Upravljanje dozvolama**“ | Dajte RaidProtectu dopuštenje „**Administrator**“: Discord to zahtijeva. |
| Riječ je o ulozi bota ili boostova | Ništa: samo je Discord može ponovno izraditi. |

RaidProtect nikada ne briše vlastite uloge, ni kanal s pravilima i kanal s novostima zajednice.

</details>

<details>
<summary>Pregled govori o opasnim dopuštenjima?</summary>

Uloga će dobiti osjetljiva dopuštenja, ponekad čak i **svi članovi poslužitelja** (`@everyone`). Nastavite samo ako znate odakle dolaze.

</details>

<details>
<summary>Emoji ili slika nije vraćena?</summary>

RaidProtect ne kopira slike. Vraćaju se dok Discord čuva izvornu datoteku. Inače vam to kaže rezultat.

</details>

## <BotIcon name="Activity" />Tijekom operacije {#progress}

RaidProtect izvodi promjene jednu po jednu. Poruku možete zatvoriti: sve se nastavlja, a sažetak stiže u [zapisnike RaidProtecta](./moderation.mdx#logs). Možete i otkazati, ali ono što je već učinjeno ostaje.

<details>
<summary>Zašto ne počinje odmah?</summary>

Po poslužitelju se istodobno izvodi samo jedna operacija, a red čekanja dijele svi poslužitelji. Poslužitelj koji je u jednom satu već napravio mnogo promjena također malo čeka: zaslon prikazuje vrijeme početka, a sve se pokreće bez vas. [Premium](/premium) poslužitelji idu preda i brže prolaze.

</details>

<details>
<summary>U rezultatu ima neuspjeha?</summary>

Rezultat navodi razlog svakog neuspjeha. Ispravite što blokira, pa ponovno pokrenite pregled: prikazuje samo što je ostalo za učiniti.

</details>

### Vaše postavke RaidProtecta prate promjene {#rewire}

Izbrisan pa ponovno izrađen kanal zapisnika ili uloga jaila? RaidProtect koristi novu verziju, bez ikakvog podešavanja. Jedina iznimka: ako je kanal [captche](./captcha.md) nestao, ponovno uključite captchu u `/settings`.

## <BotIcon name="Key" />Tko može vraćati? {#access}

Prema zadanim postavkama **samo vlasnik poslužitelja** može vraćati, poništavati promjene ili brisati sigurnosnu kopiju. Može to dopustiti svim administratorima u `/backup` > „**Tko može vraćati**“.

Administratori uvijek mogu izraditi sigurnosnu kopiju i vidjeti popis promjena.

:::warning
Probijen administratorski račun mogao bi zamijeniti cijeli poslužitelj. Vraćanje otvorite samo ako vjerujete svakom administratoru.
:::

## <BotIcon name="AuditLogs" />Povijest {#history}

Gumb „**Povijest**“ u `/backup` prikazuje posljednjih 10 vraćanja i povrataka: tko, kada i rezultat. [Zapisnici poslužitelja](./logs.md) bilježe i svaku izrađenu ili izbrisanu sigurnosnu kopiju.

## Često postavljana pitanja {#faq}

### Kako vratiti izbrisani Discord kanal?

Pokrenite `/backup` i otvorite „**Automatska sigurnosna kopija**“. Kliknite „**Prikaži promjene**“, označite brisanje kanala, provjerite pregled, pa kliknite „**Poništi promjene**“. Kanal se ponovno izrađuje s dopuštenjima, ali bez poruka. Možete se vratiti 2 dana unatrag, 30 uz [Premium](/premium). Zadano to može učiniti [samo vlasnik poslužitelja](#access).

### Mogu li se vratiti poruke izbrisanog Discord kanala?

Ne. Sigurnosna kopija sadrži kanale, uloge, dopuštenja i postavke poslužitelja, nikad poruke. Ponovno izrađen kanal vraća se prazan.

### Kako napraviti sigurnosnu kopiju Discord poslužitelja?

Pokrenite `/backup`, kliknite „**Izradi**“, dajte sigurnosnoj kopiji naziv, pa pošaljite. Čuva se dok je ne izbrišete. Uz to RaidProtect svaki dan ažurira automatsku sigurnosnu kopiju, čim jednom otvorite `/backup`.

### Što učiniti ako je račun osoblja hakiran?

Najprije članu oduzmite dopuštenja ili ga banirajte. Zatim u `/backup` otvorite „**Automatska sigurnosna kopija**“ i filtrirajte promjene po tom članu: možete [poništiti sve što je promijenio](#undo-member) bez diranja ostatka poslužitelja.

### Je li sigurnosna kopija poslužitelja besplatna?

Da. Imate pravo na 1 sigurnosnu kopiju koju sami izradite, uz automatsku koja seže 2 dana unatrag. Uz [Premium](/premium) dobivate 5 sigurnosnih kopija i 30 dana, a vaše operacije idu preda u redu čekanja.
