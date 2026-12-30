---
title: "Transparentnost moderacije na Discordu"
heading: "Transparentnost: pokažite članovima svoju moderaciju"
sidebar_label: Transparentnost
description: "Pokažite članovima kako se moderira vaš Discord poslužitelj: redoviti sažetci, sankcije objavljene u kanalu i naredba /transparency."
keywords: ["javne kazne", "objava banova", "prikaz kazni", "javni banovi"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Na Discord poslužitelju članovi ne vide što radi vaš moderatorski tim. **Transparentnost** RaidProtecta to im pokazuje, a vi ne morate pisati nikakva izvješća.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Čemu služi:** pokazuje članovima koliko se sankcija izriče, koje su i, ako želite, tko ih izriče.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Moderacija', 'Transparentnost']} />

</InBrief>

## <BotIcon name="Info" />Kako radi Transparentnost? {#working}

Ima tri dijela koje možete kombinirati:

| Dio | Što vide vaši članovi |
|---|---|
| [Periodični sažetci](#recaps) | Brojčani sažetak moderacije, objavljen u redovitim razmacima u kanalu. |
| [Javni modlog](#modlog) | Svaka moderatorska radnja, jedna po jedna, u kanalu. |
| [Naredba `/transparency`](#command) | Posljednje izvješće, prikazano na zahtjev. |

## <BotIcon name="Settings" />Podešavanje Transparentnosti {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pored „**Transparentnost**“.

Zaslon vam daje pristup „**Periodičnim sažetcima**“, „**Javnom modlogu**“ i prekidaču „**Naredba /transparency**“.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Periodični sažetci {#recaps}

Sažetak je brojčani pregled moderatorskih radnji, automatski objavljen u kanalu s odabranom učestalošću. Sadrži:

- **ukupan broj moderatorskih radnji** u razdoblju;
- raspodjelu po vrsti sankcije (banovi, softbanovi, izbacivanja, timeoutovi, muteovi, zatvaranja, upozorenja i druge radnje);
- broj **prijevara blokiranih pomoću [ScamLensa](./scam-images.md)**;
- raspodjelu između **automatskih** radnji i radnji **tima**.

### Izrada sažetka {#create-recap}

<SettingsPath to={['Moderacija', 'Transparentnost', 'Periodični sažetci']} />

1. Kliknite „**Dodaj**“ pokraj slobodnog mjesta.
2. Otvara se zaslon novog sažetka: podesite njegovu **učestalost**, **kanal** objave, po želji ulogu za **spominjanje**, zatim kliknite „**Uključi**“ desno od naslova.

Da biste se kasnije vratili na sažetak, kliknite „**Uredi**“ pored njega na popisu.

<Settings start="recaps" />

Novi sažetak izrađuje se isključen. Zadano je tjedan, a objavljuje se oko 08:00 u kanalu javnog modloga.

Dostupne učestalosti: **Tjedno**, **Svaka dva tjedna**, **Mjesečno**, **Tromjesečno** i **Godišnje**. Dva sažetka iste učestalosti ne mogu se objavljivati u istom kanalu.

Sa zaslona sažetka možete i:

- „**Preimenuj**“ sažetak (ostavite polje prazno da se vrati naziv prema učestalosti);
- podesiti njegovo „**Vrijeme**“ objave (vidi dolje);
- kliknuti „**Napaja /transparency**“ da ga učinite izvorom [naredbe `/transparency`](#command);
- „**Izbriši**“ ga.

Imate pravo na **1 sažetak**, a uz <PremiumTag /> na **5** (na primjer tjedni sažetak za tim i mjesečni javni sažetak).

### Vrijeme objave {#recap-schedule}

1. Na zaslonu sažetka kliknite „**Vrijeme**“.
2. U prozoru odaberite „**Sat objave**“ (lokalno vrijeme, od `00:00` do `23:00`).

<SettingsModal name="recapSchedule" />

| Verzija | Trenutak objave |
|---|---|
| Besplatna | Unutar razdoblja od 12 h od odabranog sata |
| <PremiumTag /> | Oko odabranog sata, s točnošću od 1 h |

Odabrani sat prati **vremensku zonu poslužitelja**, navedenu ispod retka „**Vrijeme**“. Podešava se samo jednom za cijeli poslužitelj:

<SettingsPath to={['Općenito', 'Vremenska zona']} />

Kliknite „**Izmijeni**“, zatim odaberite pomak u „**Zona (UTC)**“ ili upišite „**Vlastita vremenska zona**“ poput `Europe/Paris`, koja ima prednost i sama upravlja ljetnim računanjem vremena.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Javni modlog {#modlog}

Javni modlog objavljuje **svaku moderatorsku radnju** u kanalu koji vide vaši članovi, samo s podacima koje odlučite prikazati.

<SettingsPath to={['Moderacija', 'Transparentnost', 'Javni modlog']} />

1. Odaberite kanal ili kliknite „**Stvori jedan za mene**“ (RaidProtect stvara kanal `public-modlog`, samo za čitanje za `@everyone`).
2. U „**Prikazani podaci**“ odaberite: „**Razlog**“, „**Moderator**“, „**Trajanje**“, „**Sankcionirani član**“ (zadano: Razlog i Trajanje).
3. U „**Objavljene sankcije**“ odaberite: „**Ručne (tim)**“ i/ili „**Automatske (RaidProtect)**“ (zadano: obje).
4. Kliknite „**Uključi**“ desno od naslova zaslona.

<Settings start="modlog" />

Kad je radnja automatska, a prikaz moderatora uključen, modlog navodi „RaidProtect“ umjesto imena moderatora.

Poruke modloga nikoga ne obavještavaju: ni sankcionirani član ni moderator ne primaju spominjanje.

## <BotIcon name="Search" />Naredba `/transparency` {#command}

<Command name="/transparency" />

Može je upotrijebiti bilo koji član za pregled **posljednjeg izvješća o transparentnosti**, onog za zadnje završeno razdoblje. Odgovor vidi samo on.

- Naredba mora biti uključena prekidačem „**Naredba /transparency**“ na zaslonu Transparentnost.
- Ako imate više sažetaka, gumb „**Napaja /transparency**“ na sažetku određuje ga kao izvor koji naredba koristi. Taj je sažetak na popisu označen s ⭐.

## Često postavljana pitanja {#faq}

### Kako pokazati sankcije članovima na Discordu?

Uključite [javni modlog](#modlog): RaidProtect objavljuje svaku moderatorsku radnju u kanalu po vašem izboru, s podacima koje označite. Ako želite pokazati samo brojke, radije zakažite [periodični sažetak](#recaps).

### Je li Transparentnost besplatna?

Da. Besplatna verzija uključuje 1 sažetak, objavljen unutar razdoblja od 12 sati. [Premium](/premium) omogućuje zakazivanje 5 sažetaka, objavljenih s točnošću od jednog sata.

### Dobiva li sankcionirani član obavijest od javnog modloga?

Ne. Poruke modloga ne spominju ni sankcioniranog člana ni moderatora.

### Koliko sažetaka mogu zakazati?

Samo jedan u besplatnoj verziji, do pet uz [Premium](/premium).

### U koliko se sati sažetak objavljuje?

U sat koji odaberete, u vremenskoj zoni poslužitelja podešenoj na kartici „**Općenito**“ u `/settings`. U besplatnoj verziji objava se događa unutar razdoblja od 12 sati od tog sata; uz Premium, s točnošću od jednog sata.

### Vide li moji članovi tko ih je sankcionirao?

Samo ako označite „**Moderator**“ među prikazanim podacima javnog modloga. Za automatsku radnju modlog tada navodi RaidProtect.
