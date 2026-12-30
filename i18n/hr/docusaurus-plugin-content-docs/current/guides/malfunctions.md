---
title: "RaidProtect ne radi: što učiniti?"
sidebar_label: Kvarovi
description: "Pogreška naredbe, antispam ne reagira, captcha zaobiđena: rješenja za najčešće probleme RaidProtecta na Discordu."
keywords: ["ne odgovara", "ne radi", "prestao raditi", "bug", "offline", "problem", "nedostaje dozvola"]
---

RaidProtect prikazuje pogrešku, ne sankcionira spamera ili pušta članove bez captche? Ova stranica okuplja najčešće probleme na Discord poslužitelju i način njihova rješavanja.

Prvo provjerite dvije stvari, korisne u većini slučajeva u nastavku:
- RaidProtect ima dopuštenje **Administrator**;
- njegova je uloga na razini administratorskih uloga. Zaslon [„**Hijerarhija**”](../setup.md#hierarchy) u `/settings` navodi uloge koje su iznad njega.

Ako vašeg problema nema na ovoj stranici ili rješenje nije dovoljno, [obratite se našoj podršci](https://raidprotect.bot/discord).

## Bot prikazuje pogrešku kad izvršim naredbu {#commands}

Poruka o pogrešci često kaže što nije u redu, ali može biti i općenitija. Pokušajte ovim redom:

1. **Slijedite što piše.** Ako bot od vas traži da nešto učinite, učinite to.
2. **Provjerite parametre naredbe.** U [popisu naredbi](../commands.mdx) pogledajte kako se piše. Uglate zagrade (`[]`) ne treba tipkati.
3. **Provjerite dopuštenja bota**: dopuštenje **Administrator** i ulogu na razini administratorskih uloga.
4. **Ponovite naredbu.** Problem može biti prolazan.

Pogreška ostaje? [Obratite se našoj podršci](https://raidprotect.bot/discord).

## Kanal zapisnika bota nije se sam izradio {#logs}

RaidProtect vas o svojim radnjama obavještava u kanalu zapisnika. Izrađuje ga kad prvi put uđe na vaš poslužitelj. Ako kanal ne postoji:

1. **Dodijelite botu dopuštenje Administrator.** Otvorite postavke uloga svog poslužitelja i dodijelite ga ulozi RaidProtect.
2. **Ponovno pokrenite instalaciju** [naredbom `/setup`](../setup.md#install): uz nju se izrađuje i kanal zapisnika.
3. **Sami odaberite kanal** ako ništa ne pomaže: <SettingsPath to={['Alati', 'Zapisnici RaidProtecta']} />, gumb „**Postavi**”.

Na tom zaslonu birate opći kanal i, po želji, kanal za moderiranje i još jedan za captchu. Ako ih ostavite praznima, ta dva koriste opći kanal.

## Korisnik je slao spam, ali ga bot nije sankcionirao {#anti-spam}

Počnite simulacijom. Na zaslonu „**Poruke**” [antispama](../features/anti-spam.mdx) kliknite „**Simuliraj**”. Za zadanog člana, kanal i vrstu spama RaidProtect vam kaže bi li se antispam aktivirao, a ako ne, zašto (modul isključen, kanal ili uloga zanemareni, član iznad bota…). [Naredba `/feedback`](../features/utilities.mdx#feedback) nudi istu dijagnostiku kad prijavljujete grešku antispama.

Mogući uzroci:

- **Bot traži prestanak spama, ali ne sankcionira.** Vjerojatno mu nedostaje dopuštenje: mora biti Administrator, s ulogom na razini administratorskih uloga. Zaslon [„**Hijerarhija**”](../setup.md#hierarchy) u `/settings` navodi uloge koje su iznad njega.
- **Kanal je zanemaren.** Provjerite zanemarene kanale u postavkama antispama. Kanal čije ime sadrži „spam” također se zanemaruje dok je prekidač „**Zanemari kanale „spam“**” [uključen](../features/anti-spam.mdx#ignore).
- **Spamer je član osoblja.** Članovi s dopuštenjem Administrator, Upravljanje poslužiteljem ili Upravljanje porukama zanemaruju se dok sami niste zanemarili nijednu ulogu ni člana. Ako antispam testirate na vlastitom poslužitelju, možda vas neće otkriti.
- **Spam je prekratak.** Antispam reagira na količinu poruka, a ne na jednu poruku.
- **Sankcija je isključena.** Provjerite sankciju dotičnog [okidača](../features/anti-spam.mdx#triggers).

Ako se spam i dalje ne otkriva, [obratite nam se na našem poslužitelju podrške](https://raidprotect.bot/discord) uz **snimku zaslona problema**.

## Korisnici ulaze na poslužitelj bez prolaska captche {#captcha}

Uzrok se najčešće nalazi u **postavkama vašeg poslužitelja**:

- **Je li captcha uključena?** To je neobavezna značajka. Uključite je u <SettingsPath to={['Dolasci', 'Captcha']} />, slijedeći [stranicu o captchi](../features/captcha.md#config).
- **Koji je njezin okidač?** Na „**Automatsko**” captcha se primjenjuje samo tijekom raida ili na visokoj razini [DISCON](../features/discon.md): ostalo vrijeme pridošlice ulaze izravno. Odaberite „**Uvijek**” da svaka pridošlica prolazi captchu.
- **Dodjeljuje li neki drugi bot ulogu pri dolasku?** Ta uloga može otvoriti vaše kanale prije captche. Zamijenite je [automatskim ulogama RaidProtecta](../features/onboarding.md#autorole), koje se dodjeljuju nakon uspješne captche.
- **Zaobilazi li je neka uloga ili kanal?** Zaslon captche prijavljuje kanale koje uloga provjere još vidi i uloge koje daju pristup poslužitelju bez prolaska captche, uz gumb za ispravak.

Kanal za provjeru se ne prikazuje novim članovima? Slijedite vodič [Discord onboarding i captcha](./onboarding.md).

## Naredba /snipe ne pronalazi nijednu poruku {#snipe}

[Naredba `/snipe`](../features/moderation.mdx#snipe) čita poruke koje RaidProtect drži u memoriji 30 minuta (24 sata na [Premiumu](/premium)). Bez aktivnog antispama ili prijava prema zadanim se postavkama ništa ne čuva.

Uključite „**Predmemorija poruka**” u <SettingsPath to={['Alati', 'Predmemorija poruka']} />. Mogu se pronaći samo poruke izbrisane nakon uključivanja.

## Korisnici i dalje mogu govoriti kad zaključam kanal {#lock}

[Naredba `/lock`](../features/channel-lock.md#lock) **djeluje samo na ulogu `@everyone`**. Ako neka druga uloga ima izričito dopuštenje pisanja u tom kanalu, njezini članovi i dalje mogu govoriti.

U dopuštenjima kanala za tu ulogu vratite „**Slanje poruka**” na kosu crtu (/) umjesto zelene kvačice:

![Snimka zaslona podešavanja zaključavanja kanala](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
