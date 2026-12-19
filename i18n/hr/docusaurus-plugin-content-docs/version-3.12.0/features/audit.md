---
title: Sigurnosna revizija
description: "RaidProtectova naredba /audit analizira sigurnost vašeg Discord poslužitelja, otkriva propuste u podešavanju i nudi njihov ispravak jednim klikom."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Naredba `/audit` analizira podešavanje vašeg Discord poslužitelja i otkriva sigurnosne propuste: pretjerano popustljiva dopuštenja, nedovoljnu razinu provjere, [nezaštićene administratorske uloge](/hr/learn/least-privilege) itd. Zatim nudi ispravak većine problema jednim klikom.

Upotrijebite naredbu: ```/audit```

:::info
Naredba je rezervirana za članove s dopuštenjem `Administrator`. Izvještaj vidite samo vi (privremeni odgovor).
:::

## ❓ Kako radi revizija {#working}

RaidProtect vašem poslužitelju dodjeljuje **ukupni rezultat od 100**, uz ocjenu (od **S** do **E**) i procjenu: **Izvrsno** (90 i više), **Dobro** (70 i više), **Treba poboljšati** (40 i više) ili **Kritično** (manje od 40).

Izvještaj je podijeljen u tri kategorije, svaka sa svojim rezultatom:

- **Konfiguracija poslužitelja**
- **Uloge**
- **Kanali**

Kliknite gumb „**Detalji**“ neke kategorije kako biste vidjeli rezultat svake provjere, a zatim „**Natrag**“ za povratak na izvještaj. Gumb „**Osvježi**“ ponovno pokreće analizu nakon vaših izmjena.

### Provedene provjere {#checks}

| Kategorija | Provjera |
|---|---|
| Konfiguracija poslužitelja | **Razina provjere** |
| Konfiguracija poslužitelja | **Filtar eksplicitnog sadržaja** |
| Konfiguracija poslužitelja | **Dvofaktorska autentifikacija (2FA) za moderaciju** |
| Konfiguracija poslužitelja | **Zadane obavijesti** |
| Konfiguracija poslužitelja | **Upozorenja o raidu** |
| Konfiguracija poslužitelja | **DM Lock (javni poslužitelj)** * |
| Konfiguracija poslužitelja | **Broj botova** * |
| Uloge | **Dopuštenja uloge @everyone** |
| Uloge | **Uloge koje si članovi sami dodjeljuju** |
| Uloge | **Uloge koje dodjeljuju pozivnice** |
| Uloge | **Administratorske uloge** |
| Uloge | **Botovi administratori** * |
| Kanali | **Dopuštenja kanala za @everyone** |
| Kanali | **Suvišna dopuštenja kanala** |
| Kanali | **Odobrenja govora za uloge tima** * |
| Kanali | **Stari webhookovi** * |

Provjere označene s `*` su **informativne**: pojavljuju se u izvještaju, ali ne utječu na rezultat. **DM Lock (javni poslužitelj)** pojavljuje se samo na poslužiteljima zajednice ili javnim poslužiteljima.

Nekoliko pojašnjenja o tim provjerama:

- **Uloge koje si članovi sami dodjeljuju:** riječ je o ulogama koje član dobiva bez moderatora, uz njihov izvor: Discordov doček, [automatska uloga](./onboarding.md#autorole) RaidProtecta, boost, pretplata, integracija ili povezana uloga.
- **Odobrenja govora za uloge tima:** uloga koja nosi dopuštenje moderacije i koja na nekim kanalima ima odobrenja govora (pisanje, govor…) koja su već pokrivena drugdje. Zadržavamo ih jer ostavljaju riječ timu tijekom [`/lock`](./channel-lock.md) ili na razini 1 [DISCON-a](./discon.md). Samo provjerite je li svaka navedena uloga doista uloga tima: ako nije, izmiče zaključavanjima.

Ako RaidProtectu nedostaju dopuštenja za ispravan rad, uz rezultat se prikazuje posebno upozorenje. Provjera koja traži nedostajuće dopuštenje (na primjer Upravljanje webhookovima) označava se kao neprocijenjena.

:::info
Ako RaidProtect ne vidi neke kanale vašeg poslužitelja, izvještaj prikazuje okvir „**Nepotpuna analiza**“: ti kanali se ne analiziraju, a rezultat se odnosi samo na ostalo.
:::

## 🔧 Ispravak propusta jednim klikom {#fix}

Provjere koje se mogu automatski ispraviti prikazuju gumb „**Ispravi**“:

| Provjera | Primijenjeni ispravak |
|---|---|
| Razina provjere | Postavlja razinu provjere poslužitelja na **Srednja** („Srednja“ ili viša je prihvaćena, „Niska“ daje upozorenje, „Nema“ neuspjeh) |
| Filtar eksplicitnog sadržaja | Uključuje filtar za **sve članove** |
| Zadane obavijesti | Postavlja zadane obavijesti na **samo @spominjanja** |
| Dopuštenja uloge @everyone | Uklanja osjetljiva dopuštenja uloge @everyone |
| Suvišna dopuštenja kanala | Otvara popis kanala za čišćenje, zatim „**Ispravi sve**“ |

Za **administratorske uloge** ne postoji automatski ispravak: revizija vam nudi da ih zaštitite gumbima „**Uključi**“ ili „**Uključi sve**“, koji ih dodaju u [Authentication Manager](./authentication-manager.mdx).

:::warning
Za primjenu ispravaka RaidProtect mora imati dopuštenja `Upravljanje poslužiteljem` i `Upravljanje ulogama`.
:::

### Suvišna dopuštenja kanala {#redundant}

Dopuštenje kanala je **suvišno** kad ništa ne mijenja: već je odobreno na razini poslužitelja, već ga odobrava dopuštenje @everyone kanala ili je riječ o uskrati bez učinka. Tada ga treba izmijeniti na više mjesta da bi doista djelovalo, što stvara slijepe točke.

Popis po kanalima detaljno navodi svako dopuštenje i razlog zašto je suvišno:

- Gumb „**Zanemari**“ kanala uklanja ga s popisa, iz rezultata i iz „**Ispravi sve**“. Možete ga vratiti iz „**Zanemarene stavke**“.
- Ispravak kategorije ispravlja i kanale koji su s njom sinkronizirani.
- Dopuštenja uloge **Administrator** navode se zasebno, u „**Bez učinka na ulogu Administrator**“: Discord ih zanemaruje, a mi ih nikad ne uklanjamo jer će se primjenjivati ako ta uloga izgubi Administratora.

Analiza uzima u obzir zaključavanja u tijeku, putem [`/lock`](./channel-lock.md) ili [DISCON-a](./discon.md).

## ✅ Odbacivanje namjernog upozorenja {#ignore}

Neka upozorenja odgovaraju svjesnim odlukama: pouzdana administratorska uloga, dopuštenje namjerno ostavljeno za `@everyone` itd. Gumb „**Označi kao u redu**“, dostupan u detaljima kategorije, omogućuje odabir stavke, a zatim njezino „**Zanemari**“.

Zanemareno upozorenje nestaje iz izvještaja i više ne utječe na vaš rezultat. U svakom trenutku možete pogledati popis zanemarenih stavki (gumb „**Zanemarene stavke**“) i vratiti bilo koju od njih s „**Vrati**“ ili „**Vrati sve**“.

## Često postavljana pitanja {#faq}

### Zašto je razina provjere „Srednja“ dovoljna?

Razina „Srednja“ već odbija račune stvorene prije manje od 5 minuta, što blokira većinu jednokratnih računa. Zato je to razina koju primjenjuje gumb „**Ispravi**“.

### Zašto revizija ne uklanja dopuštenja kanala mojih administratorskih uloga?

Discord zanemaruje dopuštenja kanala uloge koja ima Administratora. Navodimo ih zasebno i ne uklanjamo: ponovno će djelovati ako ta uloga izgubi Administratora.

### Mogu li isključiti kanal iz analize suvišnih dopuštenja?

Da: kliknite „**Zanemari**“ pored kanala na popisu suvišnih dopuštenja. Više se ne računa u rezultat, a možete ga vratiti iz zanemarenih stavki.
