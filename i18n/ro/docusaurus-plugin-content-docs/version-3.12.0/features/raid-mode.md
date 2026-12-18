---
title: Anti-raid
description: "Modul anti-raid RaidProtect blochează instantaneu sosirile în masă pe serverul tău Discord, automat de îndată ce este detectat un val suspect."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : învechit în 3.5.0 (arată excluderea ca unică acțiune a modului anti-raid) */}

## Mod anti-raid {#raid-mode}

**Modul anti-raid** RaidProtect este o funcție de urgență care tratează utilizatorii noi ce încearcă să intre pe serverul tău în timpul unui [val suspect de sosiri](/ro/learn/discord-raid), pentru cel mult 24 de ore. Botul nostru de protecție îl activează singur de îndată ce detectează un val, iar tu îl poți porni și manual. Alegi ce facem cu cei care sosesc: blocăm invitațiile, îi excludem sau îi trimitem la [captcha](./captcha.md). Ca să închizi durabil serverul pentru membrii noi, folosește [comanda `/joinlock`](./join-lock.mdx).

### ❓ Cum funcționează modul anti-raid? {#working}

- **Detecție:** **Auto RaidMode** activează modul anti-raid atunci când prea mulți utilizatori intră pe serverul tău în același timp. Implicit, se declanșează la 10 sosiri în 10 secunde.
- **Reacție:** în timpul modului anti-raid, cei care sosesc sunt tratați conform [acțiunii din timpul raidului](#action) pe care ai ales-o. Conturile valului care a declanșat modul sunt tratate și ele: excluse sau trimise înapoi în spatele captcha, cu acțiunile captcha.
- **Sfârșit:** modul anti-raid se oprește singur după [durata configurată](#duration), 5 minute implicit.
- **Loguri:** un mesaj este postat în canalul de loguri la fiecare activare și dezactivare.
- **Bun venit:** [mesajul de bun venit](./onboarding.md#welcome-message) tace în timpul valului, ca să nu inunde canalul de bun venit.

:::warning
Cu acțiunea „**Blochează invitațiile**” (implicită), funcțiile de comunitate ale Discord sunt indispensabile modului anti-raid. [Urmează ghidul nostru ca să verifici activarea comunității pe serverul tău.](../guides/community.md) Celelalte acțiuni funcționează fără comunitate.
:::

#### Activare {#enable}

Un utilizator cu permisiunea de excludere poate activa manual modul anti-raid.

Folosește comanda: ```/raidmode [status] [duration]```

- Fără opțiuni, comanda afișează starea modului anti-raid, cu un buton pentru a-l activa sau dezactiva.
- Înlocuiește `[status]` cu **True** ca să îl activezi, cu **False** ca să îl dezactivezi.
- Înlocuiește `[duration]` cu durata dorită (de exemplu `30m` sau `2h`, maximum 24 de ore). Fără durată, o preluăm pe cea din Auto RaidMode.

Un mesaj este postat automat în canalul de loguri ca să semnaleze activarea. Modul anti-raid manual aplică aceeași [acțiune](#action) ca Auto RaidMode.

#### Dezactivare {#disable}

Modul anti-raid se dezactivează singur la sfârșitul duratei. Îl poți opri și mai devreme cu comanda `/raidmode`, după ce amenințarea a trecut. 😇

:::info
Comanda `raidmode` este [utilizabilă prin prefix](../guides/prefix.md).
:::

### 🚨 Configurarea modului anti-raid automat {#config}

Dacă serverul tău primește des mulți membri noi simultan, este înțelept să modifici pragul ca să eviți falsele pozitive. Toate setările se găsesc pe același ecran.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Auto RaidMode**”.

Comutatorul din dreapta sus a ecranului activează sau dezactivează Auto RaidMode. RaidProtect are nevoie de permisiunea `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Pragul de membri {#threshold}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Auto RaidMode**”.
4. La „**Număr de membri / 10 secunde**”, alege 10, 15, 20 sau 30 de membri, sau o „**Valoare personalizată**”.

Pragul se numără pe o fereastră de 10 secunde. Valoarea implicită este de 10 membri.

:::note
Recomandăm o valoare între 10 și 20 de membri în 10 secunde pentru o bună eficiență a sistemului.
:::

#### Durata modului anti-raid {#duration}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Auto RaidMode**”.
4. La „**Durată până la dezactivare**”, alege 1, 2, 5 sau 10 minute, sau o „**Valoare personalizată**” de la 10 secunde la 24 de ore (de exemplu `5m 30s`).

Durata implicită este de 5 minute.

#### Acțiunea în timpul raidului {#action}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Auto RaidMode**”.
4. La „**Acțiune în timpul raidului**”, alege acțiunea de aplicat celor care sosesc.

| Acțiune | Efect asupra celor care sosesc | Disponibilitate |
|---|---|---|
| „**Blochează invitațiile**” (implicit) | Discord închide invitațiile serverului, nimeni nou nu mai intră. | Gratuit, comunitate necesară |
| „**Exclude noii sosiți**” | Fiecare nou sosit este exclus și primește un mesaj privat care îl invită să revină după dezactivarea modului anti-raid. | [Premium](/ro/premium) |
| „**Trimite la captcha**” | Cei care sosesc trec prin captcha în loc să fie excluși. | Gratuit, captcha activ necesar |
| „**Captcha înghețat în timpul raidului**” | Cei care sosesc așteaptă în spatele captcha și îl trec după val. | Gratuit, captcha activ necesar |

:::tip
Cu acțiunile captcha, setează [declanșarea captcha](./captcha.md#trigger) pe **Automată**: captcha se impune atunci doar în timpul raidurilor, iar cei care sosesc intră direct în restul timpului.
:::

#### Modul de excludere <span className="badge-premium">Premium</span> {#kick-mode}

Vechiul comutator „**Mod de excludere**” a devenit acțiunea „**Exclude noii sosiți**” din [acțiunea în timpul raidului](#action). Rămâne rezervată serverelor [**Premium**](/ro/premium) și funcționează fără comunitatea Discord. Dacă Premium expiră, acțiunea revine la „**Blochează invitațiile**”. La fel, o acțiune captcha al cărei captcha nu poate fi folosit cade pe modul normal (valul este exclus, apoi invitațiile sunt blocate), niciodată pe excludere.

#### Închide automat mesajele private {#close-dm}

Poți configura **Auto RaidMode** să **închidă automat mesajele private ale serverului** de îndată ce se activează. Asta adaugă un strat de protecție în timpul unui raid: conturile noi nu mai pot contacta în privat membrii tăi ca să îi [păcălească prin phishing](/ro/learn/token-grabber) sau să îi înșele.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Auto RaidMode**”.
4. Apasă „**Activează**” lângă „**Închide mesajele private**”.

Când modul anti-raid se termină, mesajele private revin la configurația lor anterioară.

:::info
Această opțiune se aplică doar cu acțiunea „**Blochează invitațiile**”, care trece prin acțiunile de securitate ale Discord. Este complementară [Blocării permanente a mesajelor private](./dm-lock.mdx): fără blocare permanentă, mesajele private sunt închise doar în timpul unui raid activ.
:::

### 🎫 Bypass pentru modul anti-raid {#bypass-raid}

Aștepți un membru legitim în timp ce un raid este în curs? Permite-i să intre în ciuda modului anti-raid:

Folosește comanda: ```/bypass raid [user]```

Înlocuiește `[user]` cu [ID-ul](../guides/id.mdx) dorit; acesta va avea 10 minute să intre pe server fără să fie exclus de modul anti-raid. Poți folosi comanda și fără să specifici un utilizator, ca să afli lista actuală a utilizatorilor cu bypass (maximum 7 utilizatori simultan).

:::warning
Bypassul modului anti-raid se aplică doar cu acțiunea „**Exclude noii sosiți**”: un utilizator blocat la nivelul invitației nu poate primi bypass. Cu acțiunile captcha, folosește mai degrabă [bypassul captcha](./captcha.md#bypass).
:::

## Vârstă minimă {#minage}

Vârsta minimă a contului are propria secțiune în pagina [Sosiri și bun venit](./onboarding.md#minage): setarea vechimii, alegerea acțiunii (excludere, jail până la vârsta cerută, reținere la intrare) și bypass.

### 🎂 Bypass pentru vârsta minimă a contului {#bypass-minage}

Folosește comanda ```/bypass minage [user]```, detaliată în [bypassul vârstei minime](./onboarding.md#bypass-minage).

## Întrebări frecvente {#faq}

### Se activează modul anti-raid automat?

Da. Implicit, activăm modul anti-raid de îndată ce 10 utilizatori intră pe serverul tău în 10 secunde. Acest prag se poate configura în setările Auto RaidMode.

### Ce face modul anti-raid cu cei care sosesc?

Depinde de acțiunea aleasă: blocarea invitațiilor (implicit), excluderea noilor sosiți ([Premium](/ro/premium)), trimiterea lor la captcha sau punerea lor să aștepte în spatele unui captcha înghețat până la sfârșitul valului.

### Cum activez manual modul anti-raid?

Un utilizator cu permisiunea de excludere rulează comanda `/raidmode`. Un mesaj este apoi publicat în canalul de loguri ca să semnaleze activarea, iar acțiunea aleasă se aplică celor care sosesc.

### Se dezactivează modul anti-raid singur?

Da. Se oprește după durata aleasă în `/raidmode` sau, în lipsa ei, după durata din Auto RaidMode (5 minute implicit, maximum 24 de ore). Îl poți opri mai devreme cu aceeași comandă.

### Trebuie să activez comunitatea Discord?

Doar pentru acțiunea „**Blochează invitațiile**”, care folosește închiderea invitațiilor din Discord. Acțiunile „**Exclude noii sosiți**”, „**Trimite la captcha**” și „**Captcha înghețat în timpul raidului**” funcționează fără ea.

### Pot lăsa un membru legitim să intre în timpul unui raid?

Da, cu comanda `/bypass raid [user]` când acțiunea este „**Exclude noii sosiți**”: membrul are atunci 10 minute să intre fără să fie exclus (maximum 7 utilizatori cu bypass în același timp). Cu acțiunile captcha, folosește `/bypass captcha [user]`.
