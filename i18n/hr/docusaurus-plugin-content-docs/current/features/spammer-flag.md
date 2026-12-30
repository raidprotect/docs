---
title: "Spameri na Discordu: blokirajte ih pri dolasku"
heading: "Blokiranje računa koje je označio Discord"
sidebar_label: Računi koje je označio Discord
description: "Stavite u karantenu, izbacite ili banujte račune koje Discord označava kao spamere, čim se pridruže vašem Discord poslužitelju."
keywords: ["sumnjiv račun", "spamer", "oznaka spamera", "prijavljen račun"]
---

Discord neke račune označava kao spamere, ali im dopušta ulazak na poslužitelje. Uz značajku **Računi koje je označio Discord** RaidProtect sankcionira te račune: pri dolasku i čim se već prisutan član označi.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Čemu služi:** uklanjanju spam računa koje Discord već poznaje prije nego što smetaju vašim članovima.
- <BotIcon name="Sanctions" />**Zadano:** kad je značajka uključena, označeni račun stavlja se u karantenu.
- <BotIcon name="Settings" />**Gdje se podešava:** <SettingsPath to={['Dolasci', 'Računi koje je Discord označio']} />

</InBrief>

## <BotIcon name="Warning" />Kako RaidProtect prepoznaje označene račune? {#working}

Oznaku na te račune stavlja sam Discord. RaidProtect čita oznake koje Discord čini vidljivima, bez dodatnih upita. Postoje dvije, a za svaku birate sankciju:

| Oznaka | Što je to | Trajanje |
|---|---|---|
| „**Račun označen kao spamer**“ | Discord skriva poruke računa iza upozorenja. | Oznaka traje dok je Discord ne ukloni. |
| „**Neuobičajena aktivnost privatnih poruka**“ | Račun masovno šalje privatne poruke. | Discord je sam uklanja, često nakon nekoliko sati. |

<ExperimentCard title="Neuobičajena aktivnost privatnih poruka">

Ova je oznaka eksperimentalna i dostupna samo u beta verziji RaidProtecta.

</ExperimentCard>

## <BotIcon name="Settings" />Podešavanje sankcija {#config}

1. Izvršite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**“.
3. Kliknite „**Podesi**“ pokraj „**Računi koje je označio Discord**“.
4. Uključite funkciju, a zatim odaberite sankciju za svaku oznaku.

Bez Premiuma zaslon se može pregledavati, ali se nijedna sankcija ne primjenjuje.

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

### Potrebna dopuštenja {#permissions}

RaidProtectova uloga mora biti **iznad** najviše uloge člana, a RaidProtect mora imati dopuštenje koje odgovara sankciji. Inače se sankcija ne primjenjuje.

| Sankcija | Dopuštenje RaidProtecta |
|---|---|
| Karantena | „**Upravljanje ulogama**” |
| Izbacivanje | „**Izbacivanje članova**” |
| Ban | „**Zabrana članova**” |

## Često postavljana pitanja {#faq}

### Kako blokirati spam račune na Discordu?

S [Premium](/premium) poslužiteljem uključite „**Računi koje je Discord označio**” na kartici „**Dolasci**” u `/settings`, zatim odaberite karantenu, izbacivanje ili ban. Sankcija se primjenjuje čim račun stigne. Za članove koji spamiraju a da ih Discord nije označio upotrijebite [anti-spam](./anti-spam.mdx).

### Zašto Discord označava račun kao spamera?

To odlučuje Discord, a ne RaidProtect. Računu označenom kao spamer poruke se skrivaju iza upozorenja. Oznaka „**Neuobičajena aktivnost privatnih poruka**” cilja račune koji masovno šalju privatne poruke.

### Može li RaidProtect ukloniti oznaku spama?

Ne, može je ukloniti samo Discord. RaidProtect ukida karantenu kad oznaka nestane.

### Zašto označeni član nije sankcioniran?

Provjerite je li funkcija uključena, je li poslužitelj Premium, nije li sankcija „**Ne radi ništa**“ te nije li član bot ili dio tima. Uloga RaidProtecta mora biti i iznad njegove uloge.

### Član je u karanteni, kako ga osloboditi?

Ne s `/unjail`: karantena se ukida kad Discord ukloni oznaku. Ako mislite da je riječ o pogrešci, isključite funkciju ili postavite sankciju te oznake na „**Ne radi ništa**“.

### Što se događa ako moj poslužitelj izgubi Premium?

Više se ne primjenjuje nijedna sankcija, a karantene u tijeku ukidaju se pri sljedećoj poruci ili sljedećem ažuriranju člana.
