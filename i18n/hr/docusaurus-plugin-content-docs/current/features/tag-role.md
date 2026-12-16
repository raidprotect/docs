---
title: Uloga za tag
description: "RaidProtectova uloga za tag automatski dodjeljuje ulogu članovima koji ističu oznaku Vašeg Discord poslužitelja i nagrađuje njihov angažman."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Uloga za tag automatski dodjeljuje ulogu članovima koji svom Discord profilu dodaju [oznaku Vašeg poslužitelja](https://support.discord.com/hc/hr/articles/31444248479639). Dodjeljivanjem uloge tim članovima cijenite njihov angažman i potičete ih da aktivno predstavljaju Vaš poslužitelj. To je jednostavan, ali učinkovit način da ojačate zajednički identitet i istodobno nagradite najvjernije ambasadore svoje zajednice.

## ❓ Kako funkcionira uloga za tag {#working}

Funkcioniranje je jednostavno. Čim član doda oznaku poslužitelja na svoj Discord profil, RaidProtect mu automatski dodjeljuje posebnu ulogu.
Ako član ukloni oznaku, uloga mu se oduzima.

Promjenu otkrivamo pri sljedećem ažuriranju profila člana (nadimak, avatar, baner, uloge, oznaka…).

:::info
Ako oznaka nije uključena ili Vaš poslužitelj još nema tu značajku, uloga za tag neće imati nikakav učinak.
:::

## 🎖️ Postavljanje uloge za tag {#config}

Postavljanje traje samo nekoliko klikova:
1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Alati**”.
3. Kliknite „**Postavi**” pokraj „**Uloga za tag**”.
4. Odaberite postojeću ulogu putem odabirnika ili kliknite „**Stvori jedan za mene**”: stvaramo ulogu `Tag` bez ikakvih dopuštenja.
5. Ulogu za tag možete u svakom trenutku isključiti klikom na gumb „**Vrati na zadano**”.

Svaka promjena postavki uloge za tag upisuje se u zapisnike Vašeg poslužitelja.

<Settings start="tagrole" />

:::tip
Vaši će članovi dobiti ulogu pri sljedećoj izmjeni profila (nadimak, avatar, baner, uloge, oznaka…).
:::

### Naredba /tagrole {#command}

Koristite naredbu: ```/tagrole```

Ona izravno otvara zaslon postavki uloge za tag, bez prolaska kroz `/settings`. Rezervirana je za članove koji imaju dopuštenje „**Upravljanje ulogama**”.

### Odbijene uloge {#refused-roles}

Uloga za tag automatski se daje bilo kojem članu: zato odbijamo uloge koje bi mogle stvoriti probleme.

- **Uloga koju RaidProtect već koristi**: uloga jaila, uloga mutea, uloga provjere captche ili automatska uloga.
- **Upravljana uloga** koju vodi aplikacija ili boost poslužitelja: Discord zabranjuje njezino ručno dodjeljivanje. Umjesto nje stvorite običnu ulogu.
- **Uloga postavljena iznad RaidProtectove uloge**: povucite RaidProtectovu ulogu iznad nje u **Postavke poslužitelja > Uloge**.
- **Uloga postavljena iznad Vaše najviše uloge** (osim za vlasnika poslužitelja).
- **Uloga s osjetljivim dopuštenjima**: Administrator, zabrana, izbacivanje, upravljanje poslužiteljem, kanalima, porukama, ulogama, webhookovima, izrazima, događajima ili nitima.

### Okviri upozorenja {#warnings}

Zaslon postavki upozorava Vas kad uloga za tag ne može raditi:

- **Nedostaje dopuštenje**: RaidProtectu je potrebno dopuštenje „**Upravljanje ulogama**”. Upozorenje ⚠️ prikazuje se i pokraj „**Uloga za tag**” na kartici Alati u `/settings`.
- **Oznaka poslužitelja nije uključena**: Vaš poslužitelj nije uključio značajku [Oznaka poslužitelja](https://support.discord.com/hc/hr/articles/31444248479639), pa uloga za tag za sada nema nikakav učinak.

Nakon ispravka kliknite „**Osvježi**” kako biste ponovno provjerili.

## 🪜 Razine {#tiers}

Razine nagrađuju članove koji zadrže tag poslužitelja: nakon vremena nošenja koje sami odaberete dobivaju dodatne uloge.

Za postavljanje upišite `/tagrole` (ili otvorite Ulogu za tag u `/settings`), zatim otvorite redak „**Razine**“.

- **Uloga za tag**: prva razina, dodjeljuje se čim član prikaže tag.
- **Sljedeće razine**: dodajte ulogu u izborniku, zatim odaberite njezino vrijeme nošenja s „**Uredi vremena nošenja**“. `0` daje ulogu čim član prikaže tag. Inače upišite trajanje s jedinicama `m` (minute), `h` (sati), `d` (dani), `w` (tjedni), `mo` (mjeseci) ili `y` (godina), do 1 godine (primjeri: `1h`, `7d`, `1mo`). Uklonite ulogu iz izbornika kako biste izbrisali njezinu razinu.
- **Zbrojene ili zamijenjene razine**: član zadržava svaku dosegnutu razinu ili samo najvišu. Uloga za tag ostaje dodijeljena u oba slučaja.
- **Odgodno razdoblje**: ako član vrati tag prije isteka tog roka, zadržava svoje uloge i staž. Inače gubi sve uloge razina i kreće ispočetka. Moguće vrijednosti: nijedno, 30 sekundi, 1, 5, 15 ili 30 minuta, 1 sat.
- <span className="badge-premium">Premium</span> **Obavijest o razinama**: poruka u kanalu po vašem izboru koja spominje člana kad dosegne razinu. Poruka se prilagođava varijablama poput `{user.mention}`, `{role.mention}` ili `{duration}`.

| | Besplatno | Premium |
|---|---|---|
| Razine, uz ulogu za tag | 1 | 4 |
| Odgodno razdoblje | Do 1 minute | Do 1 sat |
| Obavijest o razinama | ❌ | ✅ |

Razine iznad besplatnog ograničenja zadržavaju se ako poslužitelj izgubi Premium, ali se ne primjenjuju dok se ne vrati: zaslon označava zahvaćenu razinu.

Član koji već ima ulogu taga u trenutku kad uključite razine dobiva **30 dana posuđenog staža**: smatra se da tag nosi 30 dana.

Zaslon vas upozorava i kad se uloga razine ne može dodijeliti: uloga je **izbrisana** na Discordu (izbrišite tu razinu), uloga je **pod upravom aplikacije** ili boosta poslužitelja, uloga je **iznad uloge RaidProtecta** ili nedostaje dopuštenje „**Upravljanje ulogama**“.

### Staž člana {#seniority}

Staž se računa od trenutka kad RaidProtect vidi člana s tagom. Član koji napusti poslužitelj gubi ga.

Gumb „**Staž člana**“ ručno postavlja taj staž: odaberite člana i koliko dugo prikazuje tag (`0` ga vraća na početak od sada). Član dobiva razine koje taj staž doseže, a ostale gubi. Član mora prikazivati tag poslužitelja.

:::info
Ako RaidProtect više ne može dodjeljivati ulogu za tag (uklonjeno dopuštenje „**Upravljanje ulogama**“, uloga postavljena iznad njegove ili koja je dobila dopuštenje za moderaciju), uloga za tag se suspendira: postavka se čuva, zaslon i vaši zapisnici navode razlog, a nastavlja sama kad se problem ispravi. Ako je uloga izbrisana, odaberite drugu. Izbrisana razina ostaje članovima koji je već imaju: po potrebi uklonite ulogu putem Discorda.
:::

## Često postavljana pitanja {#faq}

### Zašto član s oznakom još nema ulogu?

Oznaku otkrivamo pri sljedećem ažuriranju profila člana. Dok ne izmijeni ništa (nadimak, avatar, uloge, oznaku…), uloga se ne dodjeljuje. Podrška po potrebi može pokrenuti potpunu sinkronizaciju.

### Zašto je moja uloga odbijena?

Uloga za tag ne može biti uloga koju RaidProtect već koristi, uloga kojom upravlja aplikacija, uloga postavljena iznad RaidProtecta ili iznad Vas, niti uloga s osjetljivim dopuštenjima. Ispod pogreške gumb „**Ukloni ova dopuštenja**” uklanja ih s uloge umjesto Vas: potrebno je dopuštenje **Upravljanje ulogama** i uloga viša od ove, a ne možete ukloniti dopuštenje koje ni sami nemate. RaidProtect također mora moći izmijeniti tu ulogu.

### Kako funkcioniraju razine uloge za tag?

Uloga taga prva je razina. Svaka sljedeća uloga dodjeljuje se nakon vremena nošenja taga koje odaberete, do 1 godine. Ako član ukloni tag pa ga vrati prije isteka odgodnog razdoblja, zadržava svoje uloge i staž; inače kreće ispočetka. Besplatni poslužitelji imaju 1 razinu uz ulogu taga i odgodno razdoblje do najviše 1 minute, Premium poslužitelji 4 razine i 1 sat. Vidi [Razine](#tiers).

### Tko može postaviti ulogu za tag?

Administratori putem `/settings`, a članovi koji imaju dopuštenje „Upravljanje ulogama” putem naredbe `/tagrole`.
