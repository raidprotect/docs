---
title: Audit de securitate
description: "Comanda /audit de la RaidProtect analizează securitatea serverului tău Discord, depistează breșele de configurare și îți propune să le remediezi dintr-un clic."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Comanda `/audit` analizează configurarea serverului tău Discord și identifică breșele de securitate: permisiuni prea permisive, nivel de verificare insuficient, [roluri de administrator neprotejate](/ro/learn/least-privilege) etc. Îți propune apoi să remediezi majoritatea problemelor dintr-un clic.

Folosește comanda: ```/audit```

:::info
Comanda este rezervată membrilor cu permisiunea `Administrator`. Raportul este vizibil doar pentru tine (răspuns efemer).
:::

## ❓ Cum funcționează auditul {#working}

RaidProtect atribuie serverului tău un **scor global din 100**, însoțit de o notă (de la **S** la **E**) și o apreciere: **Excelent** (90 și peste), **Bun** (70 și peste), **De îmbunătățit** (40 și peste) sau **Critic** (sub 40).

Raportul este împărțit în trei categorii, fiecare cu propriul scor:

- **Configurarea serverului**
- **Roluri**
- **Canale**

Apasă butonul „**Detalii**” al unei categorii ca să vezi rezultatul fiecărei verificări, apoi „**Înapoi**” ca să revii la raport. Butonul „**Reîmprospătează**” relansează analiza după modificările tale.

### Verificările efectuate {#checks}

| Categorie | Verificare |
|---|---|
| Configurarea serverului | **Nivel de verificare** |
| Configurarea serverului | **Filtru de conținut explicit** |
| Configurarea serverului | **Autentificare în doi pași (2FA) pentru moderare** |
| Configurarea serverului | **Notificări implicite** |
| Configurarea serverului | **Alerte de raid** |
| Configurarea serverului | **Blocarea mesajelor private (server public)** * |
| Configurarea serverului | **Număr de boți** * |
| Roluri | **Permisiunile lui @everyone** |
| Roluri | **Roluri care se atribuie singure** |
| Roluri | **Roluri acordate prin invitații** |
| Roluri | **Roluri de administrator** |
| Roluri | **Boți administratori** * |
| Canale | **Permisiunile de canal pentru @everyone** |
| Canale | **Permisiuni de canal redundante** |
| Canale | **Acordări de exprimare ale rolurilor de echipă** * |
| Canale | **Webhookuri vechi** * |

Verificările marcate cu `*` sunt **orientative**: apar în raport, dar nu influențează scorul. **Blocarea mesajelor private (server public)** apare doar pe serverele de comunitate sau publice.

Câteva precizări despre aceste verificări:

- **Roluri care se atribuie singure**: sunt vizate rolurile pe care un membru le obține fără moderator, cu sursa lor: primirea de la Discord, [rolul automat](./onboarding.md#autorole) RaidProtect, boost, abonament, integrare sau rol legat.
- **Acordări de exprimare ale rolurilor de echipă**: un rol care are o permisiune de moderare și care are, pe anumite canale, acordări de exprimare (a scrie, a vorbi…) deja acoperite în altă parte. Le păstrăm, fiindcă lasă echipa să vorbească în timpul unui [`/lock`](./channel-lock.md) sau la nivelul 1 al [DISCON](./discon.md). Verifică doar că fiecare rol listat este într-adevăr un rol de echipă: altfel, scapă de blocări.

Dacă RaidProtect nu are permisiunile necesare ca să funcționeze corect, un avertisment dedicat este afișat pe lângă scor. O verificare care cere o permisiune absentă (de exemplu Gestionează webhookurile) este semnalată ca neevaluată.

:::info
Dacă RaidProtect nu vede anumite canale ale serverului tău, raportul afișează un chenar „**Analiză incompletă**”: aceste canale nu sunt analizate, iar scorul se referă doar la restul.
:::

## 🔧 Remediază breșele dintr-un clic {#fix}

Verificările care pot fi remediate automat afișează un buton „**Remediază**”:

| Verificare | Remedierea aplicată |
|---|---|
| Nivel de verificare | Trece nivelul de verificare al serverului pe **Mediu** („Mediu” sau mai mult este validat, „Scăzut” dă un avertisment, „Niciunul” un eșec) |
| Filtru de conținut explicit | Activează filtrul pentru **toți membrii** |
| Notificări implicite | Trece notificările implicite pe **Doar @mențiuni** |
| Permisiunile lui @everyone | Retrage permisiunile sensibile ale rolului @everyone |
| Permisiuni de canal redundante | Deschide lista canalelor de curățat, apoi „**Remediază tot**” |

Pentru **rolurile de administrator**, nu există remediere automată: auditul îți propune să le protejezi cu butoanele „**Integrează**” sau „**Integrează toate**”, care le adaugă la [Authentication Manager](./authentication-manager.mdx).

:::warning
Ca să aplice remedierile, RaidProtect trebuie să aibă permisiunile `Gestionează serverul` și `Gestionează rolurile`.
:::

### Permisiuni de canal redundante {#redundant}

O permisiune de canal este **redundantă** atunci când nu schimbă nimic: este deja acordată la nivelul serverului, deja acordată de permisiunea @everyone a canalului sau este o interdicție fără efect. Trebuie atunci modificată în mai multe locuri ca să acționeze cu adevărat, ceea ce creează unghiuri moarte.

Lista detaliază, canal cu canal, fiecare permisiune și motivul pentru care este redundantă:

- Butonul „**Ignoră**” al unui canal îl scoate din listă, din scor și din „**Remediază tot**”. Îl poți restabili din „**Elemente ignorate**”.
- Remedierea unei categorii remediază și canalele sincronizate cu ea.
- Permisiunile unui rol **Administrator** sunt listate separat, în „**Fără efect asupra unui rol Administrator**”: Discord le ignoră, iar noi nu le retragem niciodată, fiindcă se vor aplica dacă acest rol pierde Administrator.

Analiza ține cont de blocările în curs, prin [`/lock`](./channel-lock.md) sau prin [DISCON](./discon.md).

## ✅ Treci peste o alertă voită {#ignore}

Unele alerte corespund unor alegeri asumate: un rol de administrator de încredere, o permisiune lăsată pentru `@everyone` în cunoștință de cauză etc. Butonul „**Marchează ca OK**”, disponibil în detaliul unei categorii, îți permite să alegi un element, apoi să îl „**Ignori**”.

O alertă ignorată dispare din raport și nu mai cântărește în scorul tău. Poți oricând să consulți lista elementelor ignorate (butonul „**Elemente ignorate**”) și să restabilești oricare dintre ele cu „**Restabilește**” sau „**Restabilește toate**”.

## Întrebări frecvente {#faq}

### De ce este suficient nivelul de verificare „Mediu”?

Nivelul „Mediu” respinge deja conturile create de mai puțin de 5 minute, ceea ce blochează majoritatea conturilor de unică folosință. Este deci nivelul pe care îl aplică butonul „**Remediază**”.

### De ce nu retrage auditul permisiunile de canal ale rolurilor mele de administrator?

Discord ignoră permisiunile de canal ale unui rol care are Administrator. Le listăm separat, fără să le retragem: vor avea din nou efect dacă acest rol pierde Administrator.

### Pot exclude un canal din analiza permisiunilor redundante?

Da: apasă „**Ignoră**” lângă canal în lista permisiunilor redundante. Nu mai contează în scor și îl poți restabili din elementele ignorate.
