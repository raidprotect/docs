---
title: Računi koje je označio Discord
description: "RaidProtect sankcionira račune koje Discord označi kao spamere ili s neobičnom aktivnošću u privatnim porukama: karantena, izbacivanje ili ban, čim račun stigne."
---

Discord neke račune označava kao spamere, ali im i dalje dopušta pridruživanje poslužiteljima. Funkcija **Računi koje je označio Discord** u RaidProtectu, rezervirana za [Premium](/hr/premium) poslužitelje, primjenjuje sankciju na te račune: pri dolasku i čim se označi član koji je već na poslužitelju.

<PremiumCard only />

## ❓ Kako radi {#working}

RaidProtect čita oznake koje Discord čini vidljivima, bez dodatnog upita. Postoje dvije oznake, svaka sa svojom sankcijom:

| Oznaka | Što je to | Trajanje |
|---|---|---|
| „**Račun označen kao spamer**“ | Discord skriva poruke računa iza upozorenja. | Oznaka traje dok je Discord ne ukloni. |
| „**Neobična aktivnost u privatnim porukama**“ | Račun masovno šalje privatne poruke. | Discord je sam uklanja, često nakon nekoliko sati. |

:::info Samo beta
Oznaka „**Neobična aktivnost u privatnim porukama**“ dostupna je samo u beta verziji RaidProtecta.
:::

## 🛠️ Postavljanje {#config}

1. Izvršite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pokraj „**Računi koje je označio Discord**“.
4. Uključite funkciju, a zatim odaberite sankciju za svaku oznaku.

Djelovanje na označene račune rezervirano je za Premium poslužitelje: bez Premiuma zaslon se može pregledavati, ali se nijedna sankcija ne primjenjuje.

### Sankcije {#actions}

| Sankcija | Učinak |
|---|---|
| „**Ne radi ništa**“ | Oznaka se zanemaruje. |
| „**Karantena**“, zadano | Član dobiva [ulogu Jail](./sanctions.mdx#jail). Karantena se ukida kad Discord ukloni oznaku. |
| „**Izbacivanje**“ | Član se izbacuje, i ponovno pri povratku ako je još označen. |
| „**Ban**“ | Trajan za oznaku spamera; za aktivnost u privatnim porukama do kraja oznake. |

- **Karantena zahtijeva ulogu Jail** podešenu na kartici „**Moderacija**“ > „**Sankcije**“. Bez nje je RaidProtect odbija uključiti i javlja vam to.
- **`/unjail` ne ukida karantenu**: ona završava kad Discord ukloni oznaku ili kad isključite funkciju.
- **Dvije oznake istodobno**: primjenjuje se teža od dviju sankcija.

Sankcije se pojavljuju u [`/sanctions`](./sanctions.mdx#search) s moderatorom „**Discordova oznaka**“.

### Koga se nikad ne cilja {#exempt}

- **botovi**;
- **tim**: članovi koji imaju dopuštenje „**Upravljanje poslužiteljem**“ ili „**Upravljanje porukama**“ (administratori su također obuhvaćeni).

Uloga RaidProtecta mora biti **iznad** najviše uloge člana, a RaidProtect mora imati odgovarajuće dopuštenje („**Upravljanje ulogama**“, „**Izbacivanje članova**“ ili „**Zabrana članova**“). Inače se sankcija ne primjenjuje.

## Često postavljana pitanja {#faq}

### Zašto označeni član nije sankcioniran?

Provjerite je li funkcija uključena, je li poslužitelj Premium, nije li sankcija „**Ne radi ništa**“ te nije li član bot ili dio tima. Uloga RaidProtecta mora biti i iznad njegove uloge.

### Član je u karanteni, kako ga osloboditi?

Ne s `/unjail`: karantena se ukida kad Discord ukloni oznaku. Ako mislite da je riječ o pogrešci, isključite funkciju ili postavite sankciju te oznake na „**Ne radi ništa**“.

### Što se događa ako moj poslužitelj izgubi Premium?

Više se ne primjenjuje nijedna sankcija, a karantene u tijeku ukidaju se pri sljedećoj poruci ili sljedećem ažuriranju člana.
