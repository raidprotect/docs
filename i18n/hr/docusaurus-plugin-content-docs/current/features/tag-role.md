---
title: "Uloga za tag na Discordu: nagradite nositelje vašeg taga"
heading: "Uloga za tag: nagradite one koji nose vaš tag"
sidebar_label: Uloga za tag
description: "Automatski dodijelite ulogu članovima koji nose tag vašeg Discord poslužitelja, a zatim i dodatne uloge onima koji ga nose dugo."
keywords: ["tag servera", "značka servera", "nošenje taga", "nagrada"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Član koji na svom Discord profilu prikazuje [tag vašeg poslužitelja](https://support.discord.com/hc/hr/articles/31444248479639) predstavlja vašu zajednicu. **Uloga za tag** RaidProtecta zauzvrat mu automatski daje ulogu. Tako zahvaljujete svojim najvjernijim članovima i [potičete druge da učine isto](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Čemu služi:** daje ulogu članovima koji nose tag poslužitelja, a oduzima je onima koji ga uklone.
- <BotIcon name="Settings" />**Gdje se podešava:** `/tagrole` ili <SettingsPath to={['Alati', 'Uloga za tag']} />

</InBrief>

## <BotIcon name="TagWhite" />Kako radi uloga za tag? {#working}

Kad član doda tag poslužitelja na svoj Discord profil, RaidProtect mu daje ulogu koju ste odabrali. Ako tag ukloni, uloga mu se oduzima.

Promjenu vidimo pri sljedećem ažuriranju članova profila: nadimak, avatar, banner, uloge, tag... Član koji je tag nosio već prije vašeg podešavanja zato ulogu dobiva pri sljedećoj izmjeni profila.

Uloga za tag nema učinka ako vaš poslužitelj još nema Discordovu značajku Oznaka poslužitelja ili ona nije uključena.

## <BotIcon name="Settings" />Podešavanje uloge za tag {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Alati**”.
3. Kliknite „**Postavi**” pokraj „**Uloga za tag**”.
4. Odaberite postojeću ulogu putem odabirnika ili kliknite „**Stvori jedan za mene**”: stvaramo ulogu `Tag` bez ikakvih dopuštenja.

Za isključivanje uloge za tag kliknite „**Vrati na zadano**”. Svaka promjena podešavanja upisuje se u zapisnike vašeg poslužitelja.

<Settings start="tagrole" />

### Naredba /tagrole {#command}

<Command name="/tagrole" />

Izravno otvara zaslon za podešavanje uloge za tag, bez prolaska kroz `/settings`.

### Odbijene uloge {#refused-roles}

Uloga za tag automatski se daje bilo kojem članu: zato odbijamo uloge koje bi mogle stvoriti probleme.

- **Uloga koju RaidProtect već koristi**: uloga jaila, uloga mutea, uloga provjere captche ili automatska uloga.
- **Upravljana uloga** koju vodi aplikacija ili boost poslužitelja: Discord zabranjuje njezino ručno dodjeljivanje. Umjesto nje stvorite običnu ulogu.
- **Uloga postavljena iznad RaidProtectove uloge**: povucite RaidProtectovu ulogu iznad nje u **Postavke poslužitelja > Uloge**.
- **Uloga postavljena iznad Vaše najviše uloge** (osim za vlasnika poslužitelja).
- **Uloga s [osjetljivim dopuštenjima](/learn/discord-permissions)**: Administrator, Banovanje, Izbacivanje, Upravljanje poslužiteljem, kanalima, porukama, ulogama, webhookovima, izrazima, događajima ili nitima. Gumb „**Ukloni ova dopuštenja**” ispod pogreške uklanja ih umjesto vas.

### Okviri upozorenja {#warnings}

Zaslon postavki upozorava Vas kad uloga za tag ne može raditi:

- **Nedostaje dopuštenje**: RaidProtectu je potrebno dopuštenje „**Upravljanje ulogama**”. Upozorenje ⚠️ prikazuje se i pokraj „**Uloga za tag**” na kartici Alati u `/settings`.
- **Oznaka poslužitelja nije uključena**: Vaš poslužitelj nije uključio značajku [Oznaka poslužitelja](https://support.discord.com/hc/hr/articles/31444248479639), pa uloga za tag za sada nema nikakav učinak.

Nakon ispravka kliknite „**Osvježi**” kako biste ponovno provjerili.

### Kad je uloga za tag obustavljena {#suspended}

Ako RaidProtect više ne može dodijeliti ulogu taga (dopuštenje „**Upravljanje ulogama**” je oduzeto, uloga je postavljena iznad njegove ili je dobila moderatorsko dopuštenje), uloga za tag se obustavlja. Podešavanje se čuva, zaslon i vaši zapisnici navode razlog, a uloga se sama nastavlja kad se problem ispravi. Ako je uloga obrisana, odaberite drugu.

## <BotIcon name="TrendingUp" />Razine {#tiers}

Razine nagrađuju članove koji zadrže tag poslužitelja: nakon vremena nošenja koje odaberete dobivaju dodatne uloge.

Za postavljanje upišite `/tagrole` (ili otvorite Ulogu za tag u `/settings`), zatim otvorite redak „**Razine**“.

- **Uloga taga**: prva razina, dodjeljuje se čim član prikaže tag.
- **Sljedeće razine**: dodajte ulogu u odabirniku, zatim odaberite njezino vrijeme nošenja gumbom „**Izmijeni vrijeme nošenja**”. `0` daje ulogu čim član prikaže tag. Inače upišite trajanje s jedinicama `m` (minute), `h` (sati), `d` (dani), `w` (tjedni), `mo` (mjeseci) ili `y` (godina), do 1 godine (primjeri: `1h`, `7d`, `1mo`). Uklonite ulogu iz odabirnika da biste obrisali njezinu razinu.
- **Zbrajanje ili zamjena razina**: član zadržava svaku postignutu razinu ili samo najvišu. Uloga taga u oba se slučaja zadržava.
- **Odgodno razdoblje**: ako član vrati tag prije isteka tog roka, zadržava svoje uloge i staž. Inače gubi sve uloge razina i kreće ispočetka. Moguće vrijednosti: nijedno, 30 sekundi, 1, 5, 15 ili 30 minuta, 1 sat.
- **Najava razina** <PremiumTag />: poruka u kanalu po vašem izboru koja spominje člana kad dosegne razinu. Poruka se prilagođava varijablama poput `{user.mention}`, `{role.mention}` ili `{duration}`.

| | Besplatno | <PremiumTag /> |
|---|---|---|
| Razine, uz ulogu za tag | 1 | 4 |
| Odgodno razdoblje | Do 1 minute | Do 1 sat |
| Najava razina | Ne | Da |

Razine iznad besplatnog ograničenja čuvaju se ako poslužitelj izgubi Premium, ali ne primjenjuju se dok se ne vrati: zaslon označava dotičnu razinu.

Obrisana razina ostaje članovima koji je već imaju: po potrebi uklonite ulogu putem Discorda.

Član koji već ima ulogu taga u trenutku kad uključite razine dobiva **30 dana posuđenog staža**: smatra se da tag nosi 30 dana.

Zaslon vas upozorava i kad se uloga razine ne može dodijeliti: uloga je **obrisana** na Discordu (obrišite tu razinu), uloga je **pod upravom aplikacije** ili boosta poslužitelja, uloga je **iznad RaidProtectove uloge** ili nedostaje dopuštenje „**Upravljanje ulogama**”.

### Staž člana {#seniority}

Staž se računa od trenutka kad RaidProtect vidi člana s tagom. Član koji napusti poslužitelj gubi ga.

Gumb „**Staž člana**” ručno podešava taj staž: odaberite člana i koliko dugo prikazuje tag (`0` ga vraća na početak od sada). Dobiva razine koje taj staž doseže, a ostale gubi. Član mora prikazivati tag poslužitelja.

## Često postavljana pitanja {#faq}

### Kako dati ulogu članovima koji nose tag mog Discord poslužitelja?

Upišite `/tagrole`, zatim odaberite postojeću ulogu ili kliknite „**Stvori jedan za mene**”. RaidProtect zatim daje tu ulogu svakom članu koji prikazuje tag poslužitelja, a oduzima je onima koji ga uklone.

### Što se događa ako član ukloni tag?

Gubi ulogu. Uz odgodno razdoblje zadržava uloge i staž ako vrati tag prije isteka roka. Inače kreće ispočetka.

### Je li uloga za tag besplatna?

Da, s 1 razinom uz ulogu taga i do 1 minute odgodnog razdoblja. [Premium](/premium) omogućuje 4 razine i 1 sat, a dodaje i najavu razina u kanalu.

### Zašto član s oznakom još nema ulogu?

Oznaku otkrivamo pri sljedećem ažuriranju profila člana. Dok ne izmijeni ništa (nadimak, avatar, uloge, oznaku…), uloga se ne dodjeljuje. Podrška po potrebi može pokrenuti potpunu sinkronizaciju.

### Zašto je moja uloga odbijena?

Uloga za tag ne može biti uloga koju RaidProtect već koristi, uloga pod upravom aplikacije, uloga iznad RaidProtecta ili iznad vas, niti uloga s osjetljivim dopuštenjima. Gumb „**Ukloni ova dopuštenja**” ispod pogreške uklanja ih iz uloge umjesto vas: trebate dopuštenje **Upravljanje ulogama** i ulogu višu od te, a ne možete ukloniti dopuštenje koje ni sami nemate. RaidProtect također mora moći mijenjati tu ulogu.

### Kako funkcioniraju razine uloge za tag?

Uloga taga prva je razina. Svaka sljedeća uloga dodjeljuje se nakon vremena nošenja taga koje odaberete, do 1 godine. Ako član ukloni tag pa ga vrati prije isteka odgodnog razdoblja, zadržava svoje uloge i staž; inače kreće ispočetka. Besplatni poslužitelji imaju 1 razinu uz ulogu taga i odgodno razdoblje do najviše 1 minute, Premium poslužitelji 4 razine i 1 sat. Vidi [Razine](#tiers).

### Tko može postaviti ulogu za tag?

Administratori putem `/settings`, a članovi koji imaju dopuštenje „Upravljanje ulogama” putem naredbe `/tagrole`.
