---
title: Kvarovi
description: "Imate problem s RaidProtectom? Ovdje pronađite rješenja za najčešće kvarove kako biste svoj bot vratili u red."
---

Imate problem s RaidProtectom? Rješenje se sigurno nalazi ovdje.

Ponekad se dogodi da sve ne radi kako treba. Ovo su **najčešći problemi** na koje možete naići i način na koji ih riješiti. 🤗 

Ako ova stranica ne daje odgovor na problem koji imate, [**slobodno se obratite našoj podršci**](https://raidprotect.bot/discord), koja će vam rado pomoći!

## Bot prikazuje pogrešku kad izvršim naredbu {#commands}

Ako se naredba ne izvrši uspješno, **RaidProtect može prikazati pogrešku** umjesto očekivanog rezultata. U većini slučajeva poruka sadrži uputu, ali može biti i općenitija. Evo kako riješiti taj problem u većini slučajeva. 🧐 

- **Učinite što je navedeno.** Neke pogreške jasno objašnjavaju problem. Ako bot od vas traži da nešto učinite, učinite to.

- **Provjerite parametre naredbe.** Moguće je da je naredba jednostavno pogrešno napisana, pogledajte u pomoći kako se koristi. Ne zaboravite da se uglate zagrade ([]) ne upisuju.

- **Provjerite dopuštenja bota.** Bot mora imati dopuštenje **Administrator** i biti na razini administratora u redoslijedu uloga.

- **Ponovno pokušajte naredbu.** Ponekad se problem riješi sam od sebe, a da se ne zna zašto.

Ako i dalje dobivate pogrešku unatoč tim savjetima, [obratite se našoj podršci](https://raidprotect.bot/discord) kako bismo vam mogli pomoći. 🤝 

## Kanal zapisnika bota nije se sam izradio {#logs}

Kako bi vas obavijestio o radnjama koje poduzima, RaidProtectu je potreban kanal zapisnika. Taj se kanal automatski izrađuje kad se bot prvi put pridruži, ali ponekad se nijedan kanal ne izradi. Evo kako to ispraviti. ⚙️ 

- **Provjerite je li bot doista Administrator.** Za ispravan rad bota potrebno mu je dati dopuštenje Administrator. Ako to nije učinjeno, otvorite postavke uloga i dodijelite to dopuštenje ulozi RaidProtect. Preostaje vam ručno inicijalizirati bota kako bi sve radilo (vidi odmah ispod)!

- **Provjerite je li bot ispravno inicijaliziran.** To se normalno radi automatski, ali inicijalizaciju možete prisiliti [naredbom `/setup`](../setup.md#install). Kanal zapisnika trebao bi se izraditi automatski.

- **Ručno odredite kanal.** Ako ništa ne pomaže, bez panike, kanal zapisnika možete odabrati sami! Pokrenite [naredbu `/settings`](../setup.md#settings), otvorite karticu „**Alati**“, a zatim kliknite „**Podesi**“ pored „**Zapisnici RaidProtecta**“. Tamo možete odabrati opći kanal i, ako želite, jedan kanal posvećen moderaciji i drugi captchi: ako ih ostavite praznima, ta se dva vraćaju na opći kanal.

## Korisnik je slao spam, ali ga bot nije sankcionirao {#anti-spam}

[Anti-spam](../features/anti-spam.mdx) jedna je od glavnih RaidProtectovih funkcija i može biti neugodno ako ne radi. No budite mirni, većinu vremena nije riječ ni o čemu ozbiljnom. 😇 

- **Ako anti-spam traži da se spam prekine**, ali ne sankcionira, to je najvjerojatnije zbog nedostatka dopuštenja. Sjetite se, bot mora imati dopuštenje Administrator i biti na razini administratora u redoslijedu uloga. Zaslon [„**Hijerarhija**“](../setup.md#hierarchy) u `/settings` navodi uloge postavljene iznad njega.

- **Provjerite podešavanje anti-spama.** Glupo je, ali neki zaboravljaju da su zanemarili neki kanal. Kanal čiji naziv sadrži „spam“ također se uvijek zanemaruje.

- **Pokrenite simulaciju.** Na zaslonu „**Poruke**“ anti-spama gumb „**Simuliraj**“ za zadanog člana, kanal i vrstu spama kaže bi li se anti-spam aktivirao, a ako ne, zašto (modul isključen, kanal ili uloga zanemareni, član iznad bota…). [Naredba `/feedback`](../features/utilities.mdx#feedback) nudi tu dijagnostiku i kad prijavljujete bug anti-spama.

- **Provjerite dopuštenja pošiljatelja spama.** Članovi osoblja (Administrator, Upravljanje poslužiteljem, Upravljanje porukama) zanemaruju se sve dok sami niste zanemarili nijednu ulogu ni člana. Ako anti-spam testirate na vlastitom poslužitelju, može vas stoga ne otkriti.

- **Je li spam dovoljno dug?** Anti-spam reagira na količinu poruka, a ne na izoliranu poruku. Ne budite prenagljeni i provjerite da sankcija odgovarajućeg [okidača](../features/anti-spam.mdx#triggers) nije isključena.

Ako se unatoč tome spam i dalje ne otkriva, [obratite nam se na našem poslužitelju podrške](https://raidprotect.bot/discord) i priložite **snimku zaslona problema**.

## Korisnici ulaze na poslužitelj bez prolaska captche {#captcha}

Taj je problem relativno čest, ali ovisi o **podešavanju vašeg poslužitelja**. Pogledajmo kako ga ispraviti. 🏥 

- **Imate li automatsku ulogu?** Ako ste podesili bota (koji nije RaidProtect) da novim pridošlicama na vašem poslužitelju daje ulogu, to može ometati captchu. Zamijenite ga [RaidProtectovim automatskim ulogama](../features/onboarding.md#autorole), koje se daju nakon uspješne captche.

- **Jeste li uključili captchu?** To je neobavezna funkcija: uključite je na kartici „**Dolasci**“ u [`/settings`](../setup.md#settings). Za više informacija pogledajte [stranicu posvećenu captchi](../features/captcha.md#config).

- **Kako je podešeno pokretanje?** Kad je „**Automatsko**“, captcha se primjenjuje samo tijekom raida ili visoke razine [DISCON-a](../features/discon.md): ostalo vrijeme pridošlice ulaze izravno. Odaberite „**Uvijek**“ da svaka pridošlica prolazi captchu.

- **Zaobilazi li je neka uloga ili kanal?** Zaslon captche navodi kanale koje uloga provjere još vidi i uloge koje daju pristup poslužitelju bez prolaska captche, s gumbom za ispravak.

## Naredba /snipe ne pronalazi nijednu poruku {#snipe}

[Naredba `/snipe`](../features/moderation.mdx#snipe) čita poruke koje RaidProtect drži u memoriji 30 minuta (24 sata uz [Premium](/hr/premium)). Bez aktivnog anti-spama ili prijava to je predmemoriranje prema zadanim postavkama isključeno: uključite „**Predmemorija poruka**“ na kartici „**Alati**“ u [`/settings`](../setup.md#settings). Mogu se pronaći samo poruke izbrisane nakon što je uključeno.

## Korisnici i dalje mogu govoriti kad zaključam kanal {#lock}

Naredba za zaključavanje djeluje čarobno, ali ima i svoje slabosti. Kao što je [navedeno u ovoj dokumentaciji](../features/channel-lock.md#lock), naredba **djeluje samo na ulogu @everyone**. To znači da ako u kanalu koji želite zaključati neka uloga izričito ima dopuštenje za govor, moći će govoriti unatoč tome. Slika govori više od tisuću riječi, pa evo kako to izgleda u praksi. 🔍 

![Snimka zaslona podešavanja zaključavanja kanala](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
