---
title: Zaključavanje kanala
description: "RaidProtectova naredba /lock u trenu zaključava kanal kako bi spriječila slanje poruka, privremeno ili do otključavanja."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : za sada skriveno */}

Ponekad je potrebno privremeno zaključati kanal kako korisnici u njega ne bi mogli slati poruke. Uz naredbu za zaključavanje to postaje dječja igra!

## 🔒 Zaključavanje kanala {#lock}

Koristite naredbu: ```/lock [#channel] [duration] [reason] [--silent]```

Ova naredba ulozi **@everyone** oduzima dopuštenja za slanje poruka i slanje poruka u nitima u ciljanom kanalu, čime svim korisnicima sprječava objavljivanje u njemu.

- Zamijenite `[#channel]` spominjanjem ili [ID-jem](../guides/id.mdx) kanala koji treba zaključati. Bez kanala zaključavamo onaj u kojem pokrećete naredbu. Prihvaćaju se tekstualni kanali, kanali obavijesti, glasovni kanali, forumi, kanali za medije, pozornice i kategorije; niti se ne prihvaćaju.
- Zamijenite `[reason]` kako biste naveli zašto je kanal zaključan (npr. *čišćenje chata*, *važna objava* itd.).
- Dodajte `--silent` da se u kanalu ništa ne objavi: potvrdu primate samo Vi.

:::info
Isti se kanal može zaključati samo jednom svakih 10 minuta.
:::

### Zaključavanje kategorije {#lock-category}

Zaključavanje kategorije zaključava odjednom i sve njezine vidljive kanale (osim niti), a `/unlock` na kategoriji otključava ih zajedno. Kanal koji je već zatvoren za pisanje (pravila, obavijesti) ostavlja se kakav jest, pri zaključavanju kao i pri otključavanju. Kad privremeno zaključavanje kategorije istekne, jedan redak zapisnika navodi kategoriju i broj otključanih kanala.

### Privremeno zaključavanje {#lock-duration}

Parametar `[duration]` omogućuje da se **kanal automatski otključa** nakon navedenog trajanja (npr. `15m`, `1h`, `2d`). Korisno za brzo smirivanje bez potrebe da se sjetite ručno otključati kanal. Trajanje je ograničeno na najdulje trajanje sankcije.

## 🔓 Otključavanje kanala {#unlock}

Koristite naredbu: ```/unlock [#channel] [reason] [--silent]```

Ova naredba ulozi **@everyone** vraća dopuštenja za slanje poruka onakva kakva su bila prije zaključavanja, pa korisnici u kanalu ponovno mogu objavljivati. Zamijenite `[reason]` kako biste naveli zašto je kanal otključan (npr. *rasprava ponovno otvorena*, *objava završena* itd.). Uz `--silent` u kanalu se ništa ne objavljuje.

:::warning
Da bi zaključavanje ispravno radilo, nijedna uloga otvorena svima ne smije imati izričito dopuštenje za pisanje u tom kanalu. Inače će članovi s tim ulogama i dalje moći razgovarati. Dopuštenja postavljena za uloge Vašeg tima, naprotiv, korisna su: osoblju zadržavaju riječ tijekom `/lock`, a [revizija](./audit.md) ih više ne označava kao suvišne.
:::
:::info
Naredbe `lock` i `unlock` [mogu se koristiti putem prefiksa](../guides/prefix.md). Zahtijevaju dopuštenje „**Upravljanje porukama**”. RaidProtectu su za izmjenu dopuštenja kanala potrebna dopuštenja „**Upravljanje kanalima**” i „**Upravljanje ulogama**”.
:::

## ✏️ Postavljanje lokota {#config}

Možete odabrati hoće li se zaključani kanali preimenovati s lokotom: `/lock` tada preimenuje kanal u `🔒-naziv-kanala`, a `/unlock` uklanja prefiks. Tako se stanje kanala vidi izravno na popisu kanala. Ta je opcija **prema zadanim postavkama isključena**.

Za uključivanje ili isključivanje lokota:
1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Alati**”.
3. Kliknite „**Uključi**” (ili „**Isključi**”) pokraj „**Zaključavanje kanala**”. Gumb radi kao prekidač, dovoljan je jedan klik.

<Settings start="home:utilities" />

:::info
Preimenovanje zahtijeva dopuštenje „**Upravljanje kanalima**”.
:::

## Često postavljana pitanja {#faq}

### Može li se zaključati neki drugi kanal, a ne onaj u kojem se nalazim?

Da, navedite kanal kao prvi argument: `/lock #općenito 30m Raid u tijeku`.

### Zašto neki članovi i dalje mogu pisati u zaključanom kanalu?

Zaključavanje oduzima riječ samo ulozi @everyone. Uloga koja ima izričito dopuštenje za pisanje u tom kanalu zadržava ga.

### Kako dodati lokot u naziv zaključanih kanala?

U `/settings`, na kartici Alati, uključite „Zaključavanje kanala”. Opcija je prema zadanim postavkama isključena.
