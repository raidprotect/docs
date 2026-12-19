---
title: Sigurnosne kopije
description: "RaidProtectove sigurnosne kopije bilježe strukturu vašeg Discord poslužitelja (kanale, uloge, dopuštenja, postavke, emojije) i vraćaju je u nekoliko klikova nakon navale ili pogreške."
---

**Sigurnosna kopija** bilježi strukturu vašeg poslužitelja u određenom trenutku: kategorije, kanale, uloge, dopuštenja kanala, postavke poslužitelja, emojije, naljepnice i zvukove. Nakon navale, preuzetog računa nekog iz osoblja ili pogrešnog poteza vraćate je iz Discorda: RaidProtect ponovno stvara ono što nedostaje ili vraća cijeli poslužitelj u prijašnje stanje.

## ⚙️ Otvaranje sigurnosnih kopija {#open}

1. Pokrenite naredbu `/backup` ili [naredbu `/settings`](../setup.md#settings), a zatim karticu „**Alati**”.
2. U `/settings` kliknite „**Podesi**” pokraj „**Sigurnosne kopije**”.

Izbornik navodi sigurnosne kopije poslužitelja, uz naziv, datum, broj kanala i uloga, identifikator (poput `b_4J3`) i autora svake od njih. Ikona slijedi naziv sigurnosne kopije kad se poslužitelj od tada promijenio. Izbornik prikazuje i [tko može vraćati](#access) te [povijest vraćanja](#history).

Za izradu i preimenovanje sigurnosne kopije potrebno je dopuštenje „**Administrator**”. Brisanje je rezervirano za one koji je mogu [vratiti](#access).

## 💾 Izrada sigurnosne kopije {#create}

1. U `/backup` kliknite „**Izradi**”.
2. Dajte joj naziv ili ostavite polje prazno da se zove „Sigurnosna kopija”: datum se uvijek prikazuje pokraj nje.

Sigurnosna kopija čuva se dok je ne izbrišete.

**Ograničenja:** 1 sigurnosna kopija bez Premiuma, 5 uz [Premium](/hr/premium). Kad se dosegne ograničenje, izbrišite jednu sigurnosnu kopiju da biste izradili drugu.

| Sprema se u sigurnosnu kopiju | Ne sprema se |
| --- | --- |
| Kategorije i kanali, s njihovim dopuštenjima (overrides) | Poruke |
| Uloge, s dopuštenjima i redoslijedom | Članovi i njihove uloge |
| Postavke poslužitelja (naziv, obavijesti, sistemski kanali…) | Vlasništvo nad poslužiteljem |
| Emojiji, naljepnice i zvukovi | Datoteke koje Discord više ne čuva |

RaidProtect ne kopira slike: emoji, naljepnica, zvuk ili ikona poslužitelja vraćaju se sve dok Discord čuva izvornu datoteku. Inače to navodi rezultat vraćanja.

## 🔎 Pojedinosti sigurnosne kopije {#card}

Kliknite „**Otvori**” pokraj sigurnosne kopije da biste vidjeli njezin datum, autora i sadržaj (kategorije, kanale, uloge).

Dio „**Od ove kopije**” broji što se od tada promijenilo na poslužitelju: kanale i uloge koji su izrađeni, izbrisani ili izmijenjeni, izmijenjene postavke poslužitelja, promijenjen redoslijed kanala ili uloga, izmijenjene emojije, naljepnice i zvukove.

Tri gumba:

- „**Vrati**” otvara [pregled vraćanja](#restore), u načinu „**Ponovno izradi i vrati u prijašnje stanje**”. Član koji ne može vraćati vidi razlog iznad sigurnosne kopije, a gumb je zasivljen.
- „**Preimenuj**” mijenja joj naziv.
- „**Izbriši**” je uklanja, nakon potvrde. Izbrisana sigurnosna kopija ne može se pronaći. Ovaj gumb imaju samo oni koji mogu vraćati.

## ♻️ Vraćanje sigurnosne kopije {#restore}

Vraćanje uvijek počinje **pregledom**: RaidProtect uspoređuje poslužitelj sa sigurnosnom kopijom i navodi što će učiniti, bez ikakve izmjene.

### Tri načina {#modes}

Odaberite način u izborniku „**Način**” u pregledu:

| Način | Što radi RaidProtect |
| --- | --- |
| **Ponovno stvori što nedostaje** | Ponovno stvara izbrisane kategorije, kanale, uloge, emojije, naljepnice i zvukove. Ništa se ne briše niti preimenuje: ono što je izrađeno nakon sigurnosne kopije ostaje. |
| **Ponovno izradi i vrati u prijašnje stanje** | Ponovno stvara što nedostaje i vraća ono što postoji kako je bilo u sigurnosnoj kopiji: nazive, dopuštenja, redoslijed kanala i uloga, postavke poslužitelja. Ništa se ne briše. |
| **Zamijeni poslužitelj** | Poravnava poslužitelj sa sigurnosnom kopijom: ponovno stvara što nedostaje, vraća kako je bilo ono što je izmijenjeno, briše ono što je izrađeno nakon toga i obnavlja redoslijed kanala i uloga. Vraćaju se i ikona, banner i slike poslužitelja. |

Za zamjenu poslužitelja prepišite njegov naziv, zatim kliknite „**Potvrdi**”, ili „**Ostavi poslužitelj kakav jest**” da odustanete.

:::danger
Zamjena se ne može poništiti. Izbrisani kanal gubi svoje poruke, a izbrisana uloga uklanja se njezinim članovima.
:::

### Vraćanje samo dijela {#partial}

U pregledu izbornik „**Elementi**” ograničava vraćanje na uloge, kanale i kategorije koje odaberete. Kanal sa sobom nosi svoju kategoriju. Ostatak poslužitelja ostaje netaknut.

Emojiji, naljepnice, zvukovi i slike poslužitelja vraćaju se samo potpunim vraćanjem.

### Na što pregled upozorava {#blocked}

Prije pokretanja bilo čega, pregled navodi što se neće moći učiniti:

- uloga smještena iznad RaidProtectove uloge ne može se ponovno stvoriti, izmijeniti ni izbrisati. Podignite RaidProtectovu ulogu, a zatim kliknite „**Osvježi**”;
- ulogu smještenu iznad vaše najviše uloge ne možete sami ponovno stvoriti, izmijeniti ni izbrisati. Vlasnik poslužitelja ili član smješten više to može učiniti;
- RaidProtectove uloge zadržavaju svoja trenutačna dopuštenja i nikad se ne brišu;
- uloga bota, integracije ili boostova ne stvara se ponovno: stvara je samo Discord;
- poslužitelj zajednice uvijek zadržava svoj kanal s pravilima i kanal s ažuriranjima;
- RaidProtect ne daje dopuštenje koje sam nema i ne uklanja dopuštenje koje nema;
- ako neki kanali u svojim overridesima podešavaju „**Upravljanje dopuštenjima**”, RaidProtect treba dopuštenje „**Administrator**”: Discord to dopušta samo administratoru. Dodijelite ga RaidProtectovoj ulozi u Postavke poslužitelja > Uloge, a zatim ponovno pokrenite pregled.

Pregled upozorava i kad će ponovno stvorena ili izmijenjena uloga dobiti opasna dopuštenja, a osobito kad ih dobivaju **svi članovi poslužitelja** (@everyone). Nastavite samo ako znate odakle ta dopuštenja dolaze.

Navodi i kad će ponovno stvoren kanal biti prazan te koje će RaidProtectove postavke pratiti ponovno stvoreno.

### RaidProtectove postavke prate promjene {#rewire}

Kad se ponovno stvori kanal ili uloga koju RaidProtect koristi, postavka koja je na nju upućivala prelazi na ponovno stvorenu inačicu: jail uloga ili mute uloga u [sankcijama](./sanctions.mdx), kanali [zapisnika](./logs.md), kanal i uloge [captche](./captcha.md), uloge i kanali koje ignoriraju [anti-spam](./anti-spam.mdx) i [automod](./automod.md) te ostalo. Rezultat navodi koliko je postavki pratilo promjenu.

Ako je kanal captche nestao, captcha se isključila: ponovno je uključite u `/settings`.

### Tijekom vraćanja {#progress}

RaidProtect radi otprilike jednu promjenu u sekundi, korak po korak: uloge, kategorije i kanali, dopuštenja kanala, redoslijed, postavke poslužitelja, a zatim emojiji, naljepnice i zvukovi. Vraćanje se nastavlja ako zatvorite poruku. Sažetak stiže u poruci (najkasnije za 14 minuta) i u kanal [zapisnika RaidProtecta](./moderation.mdx#logs), s pojedinostima o tome što je učinjeno: uloge i kanali ponovno stvoreni, vraćeni kako su bili ili izbrisani, obnovljen redoslijed…

- „**Poništi vraćanje**” ga zaustavlja. Ono što je već učinjeno ostaje.
- Samo jedno vraćanje istodobno po poslužitelju.
- Vraćanja prolaze kroz zajednički red čekanja u kojem Premium poslužitelji idu preko reda.
- Bez Premiuma jedno vraćanje svakih 10 minuta. Uz [Premium](/hr/premium) nema čekanja.

Ako Discord odbije nekoliko promjena zaredom (na primjer uklonjeno dopuštenje RaidProtectu), vraćanje se zaustavlja. Rezultat navodi neuspjehe i njihov razlog: otklonite što blokira, a zatim ponovno pokrenite pregled da biste pronašli ostatak.

## 🔐 Tko može vraćati {#access}

Vraćanje ponovno stvara, mijenja ili briše kanale i uloge. Prema zadanim postavkama pokrenuti ga može **samo vlasnik poslužitelja**.

Vlasnik ga može otvoriti administratorima u „**Tko može vraćati**”, u `/backup`:

| Odabir | Tko vraća |
| --- | --- |
| **Samo vlasnik** | Nitko osim vlasnika. To je zadana postavka. |
| **Administratori** | Vlasnik i svi administratori poslužitelja. |

:::warning
Preuzeti administratorski račun mogao bi zamijeniti poslužitelj sigurnosnom kopijom. Vraćanje otvorite samo administratorima kojima vjerujete.
:::

Oni koji mogu vratiti sigurnosnu kopiju jedini je mogu i izbrisati.

## 📜 Povijest vraćanja {#history}

Gumb „**Povijest**” u `/backup` prikazuje 10 posljednjih vraćanja poslužitelja, od najnovijeg do najstarijeg: korištenu sigurnosnu kopiju i način, broj učinjenih promjena i neuspjeha, tko ga je pokrenuo i kada.

Svako vraćanje ima identifikator (poput `r_8KQ2ZD`), koji se ponavlja u razlogu promjena u zapisniku revizije Discorda.

[Zapisnici poslužitelja](./logs.md) bilježe svaku izrađenu ili izbrisanu sigurnosnu kopiju. Vraćanja idu u kanal [zapisnika RaidProtecta](./moderation.mdx#logs).
