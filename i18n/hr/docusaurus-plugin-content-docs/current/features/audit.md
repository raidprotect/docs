---
title: "Sigurnosna revizija Discord poslužitelja: provjera"
heading: "Sigurnosna revizija: pronađite slabosti svog poslužitelja"
sidebar_label: Revizija
description: "Provjerite sigurnost svog Discord poslužitelja naredbom /audit: ocjena od 100, popis propusta i gumb koji većinu ispravlja."
keywords: ["siguran server", "provjera sigurnosti", "opasne dozvole", "sigurnosne rupe", "dijagnostika"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Jedno suvišno dopuštenje za `@everyone` ili [nezaštićena administratorska uloga](/learn/least-privilege) dovoljni su da ugroze Discord poslužitelj, a takvi se propusti lako previde. **Sigurnosna revizija** RaidProtecta analizira konfiguraciju Vašeg poslužitelja, navodi propuste i nudi da većinu ispravite jednim klikom.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Čemu služi:** pronalazi opasne postavke poslužitelja i ispravlja ih.
- <BotIcon name="TrendingUp" />**Rezultat:** ocjena od 100 i razred, od S do E.
- <BotIcon name="SupportsCommand" />**Naredba:** `/audit`

</InBrief>

## <BotIcon name="Search" />Pokretanje sigurnosne revizije {#working}

<Command name="/audit" />

Izvještaj vidite samo Vi (privremeni odgovor). RaidProtect Vašem poslužitelju dodjeljuje **ukupnu ocjenu od 100**, uz razred (od **S** do **E**) i procjenu:

| Ocjena | Procjena |
|---|---|
| 90 i više | **Izvrsno** |
| 70 i više | **Dobro** |
| 40 i više | **Treba poboljšati** |
| Manje od 40 | **Kritično** |

Izvještaj je podijeljen u tri kategorije, svaka sa svojom ocjenom: **Konfiguracija poslužitelja**, **Uloge** i **Kanali**.

- „**Detalji**“ prikazuje rezultat svake provjere u kategoriji.
- „**Natrag**“ vraća na izvještaj.
- „**Osvježi**“ ponovno pokreće analizu nakon Vaših izmjena.

### Provedene provjere {#checks}

**Informativne** provjere pojavljuju se u izvještaju, ali ne utječu na ocjenu.

| Kategorija | Ulaze u ocjenu | Informativne |
|---|---|---|
| **Konfiguracija poslužitelja** | Razina provjere, filtar eksplicitnog sadržaja, dvofaktorska autentifikacija (2FA) za moderaciju, zadane obavijesti, upozorenja o raidu | DM Lock (javni poslužitelj), broj botova |
| **Uloge** | Dopuštenja uloge `@everyone`, uloge koje se mogu samostalno dodijeliti, uloge dodijeljene pozivnicama, administratorske uloge | Administratorski botovi |
| **Kanali** | Dopuštenja kanala za `@everyone`, suvišna dopuštenja kanala | Dopuštenja za govor uloga tima, stari [webhookovi](/learn/discord-webhook) |

Nekoliko pojašnjenja o tim provjerama:

- **DM Lock (javni poslužitelj):** pojavljuje se samo na poslužiteljima zajednice ili javnim poslužiteljima.
- **Uloge koje se mogu samostalno dodijeliti:** uloge koje član dobiva bez moderatora. Izvještaj navodi njihov izvor: Discordov doček, [automatska uloga](./onboarding.md#autorole) RaidProtecta, boost, pretplata, integracija ili povezana uloga.
- **Dopuštenja za govor uloga tima:** uloga s moderatorskim dopuštenjem koja na nekim kanalima ima dopuštenja za govor (pisanje, govorenje…) koja su već pokrivena drugdje. Zadržavamo ih jer timu ostavljaju riječ tijekom [`/lock`](./channel-lock.md) ili na razini 1 [DISCON-a](./discon.md). Provjerite je li svaka navedena uloga doista uloga tima: u suprotnom izmiče zaključavanjima.

### Kad revizija ne vidi sve {#incomplete}

- **Nedostaje dopuštenje:** ako RaidProtectu za ispravan rad nedostaju dopuštenja, uz ocjenu se prikazuje upozorenje. Provjera koja traži dopuštenje koje nedostaje (na primjer Upravljanje webhookovima) označava se kao neprocijenjena.
- **Nevidljiv kanal:** ako RaidProtect ne vidi neke kanale, izvještaj prikazuje okvir „**Nepotpuna analiza**“. Ti kanali nisu analizirani, a ocjena se odnosi samo na ostatak.

## <BotIcon name="Custom" />Ispravljanje propusta jednim klikom {#fix}

Provjere koje se mogu automatski ispraviti prikazuju gumb „**Ispravi**“:

| Provjera | Primijenjeni ispravak |
|---|---|
| Razina provjere | Postavlja razinu provjere poslužitelja na **Srednja** („Srednja“ ili viša je prihvaćena, „Niska“ daje upozorenje, „Nema“ neuspjeh) |
| Filtar eksplicitnog sadržaja | Uključuje filtar za **sve članove** |
| Zadane obavijesti | Postavlja zadane obavijesti na **samo @spominjanja** |
| Dopuštenja uloge `@everyone` | Uklanja osjetljiva dopuštenja uloge `@everyone` |
| Suvišna dopuštenja kanala | Otvara popis kanala za čišćenje, zatim „**Ispravi sve**“ |

Za **administratorske uloge** ne postoji automatski ispravak: revizija vam nudi da ih zaštitite gumbima „**Uključi**“ ili „**Uključi sve**“, koji ih dodaju u [Authentication Manager](./authentication-manager.mdx).

:::warning
Za primjenu ispravaka RaidProtect mora imati dopuštenja `Upravljanje poslužiteljem` i `Upravljanje ulogama`.
:::

### Suvišna dopuštenja kanala {#redundant}

Dopuštenje kanala **suvišno** je kad ništa ne mijenja: već je dodijeljeno na razini poslužitelja, već ga daje dopuštenje `@everyone` tog kanala ili je riječ o zabrani bez učinka. Kad ga jednom poželite promijeniti, treba ga izmijeniti na više mjesta da bi doista djelovalo, a lako je zaboraviti neko od njih.

Popis po kanalima detaljno navodi svako dopuštenje i razlog zašto je suvišno:

- Gumb „**Zanemari**“ kanala uklanja ga s popisa, iz rezultata i iz „**Ispravi sve**“. Možete ga vratiti iz „**Zanemarene stavke**“.
- Ispravak kategorije ispravlja i kanale koji su s njom sinkronizirani.
- Dopuštenja uloge **Administrator** navode se zasebno, u „**Bez učinka na ulogu Administrator**“: Discord ih zanemaruje, a mi ih nikad ne uklanjamo jer će se primjenjivati ako ta uloga izgubi Administratora.

Analiza uzima u obzir zaključavanja u tijeku, putem [`/lock`](./channel-lock.md) ili [DISCON-a](./discon.md).

## <BotIcon name="Success" />Zanemarivanje namjernog upozorenja {#ignore}

Neka upozorenja odgovaraju svjesnim odlukama: pouzdana administratorska uloga, dopuštenje namjerno ostavljeno za `@everyone` i slično.

1. Otvorite „**Detalje**“ kategorije.
2. Kliknite „**Označi kao u redu**“.
3. Odaberite stavku, zatim „**Zanemari**“.

Zanemareno upozorenje nestaje iz izvještaja i više ne utječe na ocjenu. Gumb „**Zanemarene stavke**“ u svakom trenutku prikazuje njihov popis: „**Vrati**“ vraća jednu u analizu, „**Vrati sve**“ vraća sve.

## Često postavljana pitanja {#faq}

### Kako saznati je li moj Discord poslužitelj dobro zaštićen?

Pokrenite RaidProtectovu naredbu `/audit`. Ona provjerava konfiguraciju poslužitelja, uloge i kanale te daje ocjenu od 100: od 90 je izvrsna, ispod 40 je kritična. Potrebno je dopuštenje `Administrator`.

### Kako zaštititi Discord poslužitelj?

Počnite s [osnovnim postavkama](/learn/secure-discord-server) koje revizija djelomično provjerava: razina provjere „**Srednja**“ ili viša, filtar eksplicitnog sadržaja uključen za sve članove, dvofaktorska autentifikacija obavezna za moderaciju i nijedno osjetljivo dopuštenje za `@everyone`. Zatim zaštitite svoje administratorske uloge s pomoću [Authentication Managera](./authentication-manager.mdx).

### Koja dopuštenja treba oduzeti ulozi `@everyone` na Discordu?

Sva koja služe za upravljanje ili moderaciju, jer ih koristi svaki član poslužitelja: Administrator, Upravljanje poslužiteljem, Upravljanje ulogama, Upravljanje kanalima, Upravljanje webhookovima, Upravljanje porukama, Upravljanje nitima, Upravljanje nadimcima, Upravljanje izrazima, Upravljanje događajima, Banovanje članova, Izbacivanje članova, Stavljanje članova na timeout, Pregled zapisnika revizije i Spominjanje `@everyone`. To je načelo [najmanjih ovlasti](/learn/least-privilege). Revizija ih pronalazi u provjeri „**Dopuštenja uloge `@everyone`**“, a gumb „**Ispravi**“ ih uklanja. Provjerava i dopuštenja koja su `@everyone` dodijeljena kanal po kanal.

### Zašto revizija prikazuje „Nepotpuna analiza“?

RaidProtect ne vidi neke kanale Vašeg poslužitelja. Oni nisu analizirani, a ocjena se odnosi samo na ostatak. Dajte RaidProtectu pristup tim kanalima, zatim kliknite „**Osvježi**“.

### Zašto je dovoljna razina provjere „Srednja“?

Razina „Srednja“ već odbija račune stvorene prije manje od 5 minuta, što blokira većinu jednokratnih računa. Zato je to razina koju primjenjuje gumb „**Ispravi**“.

### Zašto revizija ne uklanja dopuštenja kanala mojim administratorskim ulogama?

Discord zanemaruje dopuštenja kanala uloge koja ima Administratora. Navodimo ih zasebno i ne uklanjamo: ponovno će djelovati ako ta uloga izgubi Administratora.

### Mogu li isključiti kanal iz analize suvišnih dopuštenja?

Da: kliknite „**Zanemari**“ pored kanala na popisu suvišnih dopuštenja. Više se ne računa u rezultat, a možete ga vratiti iz zanemarenih stavki.
