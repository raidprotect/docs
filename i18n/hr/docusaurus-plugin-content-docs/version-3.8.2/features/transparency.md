---
title: Transparentnost
description: "RaidProtectova Transparentnost pokazuje vašim članovima kako se poslužitelj moderira: periodični sažetci, javni modlog i naredba /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Transparentnost omogućuje da svojim članovima pokažete kako se poslužitelj moderira. Temelji se na tri komplementarna elementa: **periodičnim sažetcima moderacije**, **javnom modlogu** i **naredbi `/transparency`**.

## 🛠️ Podešavanje Transparentnosti {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pored „**Transparentnost**“.

Zaslon vam daje pristup „**Periodičnim sažetcima**“, „**Javnom modlogu**“ i prekidaču „**Naredba /transparency**“.

<Settings start="transparency" />

## 📊 Periodični sažetci {#recaps}

Sažetak je zbirni pregled moderatorskih radnji, koji se automatski objavljuje u kanalu prema odabranoj učestalosti.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pored „**Transparentnost**“.
4. Kliknite „**Podesi**“ pored „**Periodični sažetci**“.
5. Kliknite „**Dodaj**“ pored slobodnog mjesta.
6. Otvara se zaslon novog sažetka: podesite njegovu **učestalost**, **kanal** objave, po potrebi ulogu za **spominjanje**, a zatim kliknite „**Uključi**“ desno od naslova.

Da biste se kasnije vratili na sažetak, kliknite „**Uredi**“ pored njega na popisu.

<Settings start="recaps" />

Novi sažetak izrađuje se isključen, tjedni, objavljen oko 08:00, u kanalu javnog modloga. Dostupne učestalosti su: **Tjedno** (zadano), **Svaka dva tjedna**, **Mjesečno**, **Tromjesečno** i **Godišnje**. Dva sažetka iste učestalosti ne mogu se objavljivati u istom kanalu.

Sa zaslona sažetka možete i:

- „**Preimenuj**“ sažetak (ostavite polje prazno da se vrati naziv prema učestalosti);
- podesiti njegovo „**Vrijeme**“ objave (vidi dolje);
- kliknuti „**Napaja /transparency**“ da ga učinite izvorom [naredbe `/transparency`](#command);
- „**Izbriši**“ ga.

Sažetak sadrži:
- **ukupan broj moderatorskih radnji** u razdoblju;
- pregled po vrsti sankcije (banovi, softbanovi, izbacivanja, timeoutovi, muteovi, jailovi, upozorenja i druge radnje);
- broj **prijevara blokiranih [ScamLensom](./scam-images.md)**;
- raspodjelu između **automatskih** radnji i radnji **tima**.

**Ograničenja:** 1 sažetak u besplatnoj verziji, 5 sažetaka u [Premium](/hr/premium) verziji (na primjer tjedni sažetak za tim i mjesečni javni sažetak).

### Vrijeme objave {#recap-schedule}

1. Na zaslonu sažetka kliknite „**Vrijeme**“.
2. U prozoru odaberite „**Sat objave**“ (lokalno vrijeme, od `00:00` do `23:00`).

<SettingsModal name="recapSchedule" />

| Verzija | Trenutak objave |
|---|---|
| Besplatna | Unutar razdoblja od 12 h od odabranog sata |
| [Premium](/hr/premium) | Oko odabranog sata, s točnošću od 1 h |

Odabrani sat prati **vremensku zonu poslužitelja**, navedenu ispod retka „**Vrijeme**“. Podešava se samo jednom za cijeli poslužitelj, na kartici „**Općenito**“:

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Općenito**“.
3. Kliknite „**Uredi**“ pored „**Vremenska zona**“.
4. Odaberite svoj pomak u „**Zona (UTC)**“ ili unesite „**Vlastitu vremensku zonu**“ poput `Europe/Paris`, koja ima prednost i automatski upravlja ljetnim računanjem vremena.

<SettingsModal name="timezone" />

## 📢 Javni modlog {#modlog}

Javni modlog objavljuje **svaku moderatorsku radnju** u kanalu koji vide vaši članovi, samo s podacima koje odlučite prikazati.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pored „**Transparentnost**“.
4. Kliknite „**Podesi**“ pored „**Javni modlog**“.
5. Odaberite kanal ili kliknite „**Stvori jedan za mene**“ (RaidProtect stvara kanal `javni-modlog`, samo za čitanje za @everyone).
6. U „**Prikazani podaci**“ odaberite: „**Razlog**“, „**Moderator**“, „**Trajanje**“, „**Sankcionirani član**“ (zadano: Razlog i Trajanje).
7. U „**Objavljene sankcije**“ odaberite: „**Ručne (tim)**“ i/ili „**Automatske (RaidProtect)**“ (zadano: obje).
8. Kliknite „**Uključi**“ desno od naslova zaslona.

<Settings start="modlog" />

Kad je radnja automatska i prikaz moderatora je uključen, modlog navodi „RaidProtect“ umjesto imena moderatora.

Poruke modloga nikoga ne obavještavaju: ni sankcionirani član ni moderator ne primaju spominjanje.

## 📜 Naredba `/transparency` {#command}

Upotrijebite naredbu: ```/transparency```

Omogućuje bilo kojem članu da pogleda **posljednji izvještaj o transparentnosti** za zaključeno razdoblje (privremeni odgovor, vidljiv samo članu).

- Naredba mora biti uključena prekidačem „**Naredba /transparency**“ na zaslonu Transparentnost.
- Ako imate više sažetaka, gumb „**Napaja /transparency**“ na sažetku određuje ga kao izvor koji naredba koristi. Taj je sažetak na popisu označen s ⭐.

## Često postavljana pitanja {#faq}

### Koliko sažetaka mogu zakazati?

Samo jedan u besplatnoj verziji, do pet uz [Premium](/hr/premium).

### U koliko se sati sažetak objavljuje?

U sat koji odaberete, u vremenskoj zoni poslužitelja podešenoj na kartici „**Općenito**“ u `/settings`. U besplatnoj verziji objava se događa unutar razdoblja od 12 sati od tog sata; uz Premium, s točnošću od jednog sata.

### Vide li moji članovi tko ih je sankcionirao?

Samo ako označite „**Moderator**“ među prikazanim podacima javnog modloga. Za automatsku radnju modlog tada navodi RaidProtect.
