---
title: "Audit de securitate Discord: verifică-ți serverul"
heading: "Audit de securitate: găsește breșele serverului tău"
sidebar_label: Audit de securitate
description: "Verifică securitatea serverului tău Discord cu /audit: un scor din 100, lista breșelor și un buton care le remediază pe cele mai multe."
keywords: ["server securizat", "verificare securitate", "permisiuni periculoase", "vulnerabilități", "diagnostic"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

O permisiune în plus pentru `@everyone` sau un [rol de administrator neprotejat](/learn/least-privilege) este suficient ca să pună un server Discord în pericol, iar aceste breșe trec ușor neobservate. **Auditul de securitate** RaidProtect analizează configurația serverului tău, listează breșele și îți propune să le remediezi pe cele mai multe dintr-un clic.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**La ce folosește:** depistează setările periculoase ale serverului tău și le remediază.
- <BotIcon name="TrendingUp" />**Rezultat:** un scor din 100 și o notă, de la S la E.
- <BotIcon name="SupportsCommand" />**Comandă:** `/audit`

</InBrief>

## <BotIcon name="Search" />Lansează auditul de securitate {#working}

<Command name="/audit" />

Doar tu vezi raportul (răspuns efemer). RaidProtect atribuie serverului tău un **scor global din 100**, însoțit de o notă (de la **S** la **E**) și de o apreciere:

| Scor | Apreciere |
|---|---|
| 90 și peste | **Excelent** |
| 70 și peste | **Bun** |
| 40 și peste | **De îmbunătățit** |
| Sub 40 | **Critic** |

Raportul este împărțit în trei categorii, fiecare cu propriul scor: **Configurarea serverului**, **Roluri** și **Canale**.

- „**Detalii**” afișează rezultatul fiecărei verificări dintr-o categorie.
- „**Înapoi**” revine la raport.
- „**Actualizează**” relansează analiza după modificările tale.

### Verificările efectuate {#checks}

Verificările **orientative** apar în raport, dar nu influențează scorul.

| Categorie | Contează în scor | Orientative |
|---|---|---|
| **Configurarea serverului** | Nivelul de verificare, filtrul de conținut explicit, autentificarea în doi pași (2FA) pentru moderare, notificările implicite, alertele de raid | DM Lock (server public), numărul de boți |
| **Roluri** | Permisiunile lui `@everyone`, rolurile care se pot obține singur, rolurile date prin invitații, rolurile de administrator | Boți administratori |
| **Canale** | Permisiunile de canal pentru `@everyone`, permisiunile de canal redundante | Permisiunile de expresie ale rolurilor de echipă, [webhook-uri](/learn/discord-webhook) vechi |

Câteva precizări despre aceste verificări:

- **DM Lock (server public)**: apare doar pe serverele de comunitate sau publice.
- **Roluri care se pot obține singur**: sunt rolurile pe care un membru le obține fără moderator. Raportul indică sursa lor: primirea Discord, [rolul automat](./onboarding.md#autorole) RaidProtect, boost, abonament, integrare sau rol legat.
- **Permisiunile de expresie ale rolurilor de echipă**: un rol care are o permisiune de moderare și care are, pe anumite canale, permisiuni de expresie (scris, vorbit…) acordate deja în altă parte. Le păstrăm, pentru că lasă echipei cuvântul în timpul unui [`/lock`](./channel-lock.md) sau la nivelul 1 al [DISCON](./discon.md). Verifică dacă fiecare rol listat este într-adevăr un rol de echipă: altfel, scapă de blocări.

### Când auditul nu vede totul {#incomplete}

- **Permisiune lipsă:** dacă RaidProtect nu are permisiuni necesare ca să funcționeze corect, un avertisment apare pe lângă scor. O verificare care cere o permisiune absentă (de exemplu Gestionează webhook-urile) este semnalată ca neevaluată.
- **Canal invizibil:** dacă RaidProtect nu vede anumite canale, raportul afișează un mesaj „**Analiză incompletă**”. Aceste canale nu sunt analizate, iar scorul privește doar restul.

## <BotIcon name="Custom" />Remediază breșele dintr-un clic {#fix}

Verificările care pot fi remediate automat afișează un buton „**Remediază**”:

| Verificare | Remedierea aplicată |
|---|---|
| Nivel de verificare | Trece nivelul de verificare al serverului pe **Mediu** („Mediu” sau mai mult este validat, „Scăzut” dă un avertisment, „Niciunul” un eșec) |
| Filtru de conținut explicit | Activează filtrul pentru **toți membrii** |
| Notificări implicite | Trece notificările implicite pe **Doar @mențiuni** |
| Permisiunile lui `@everyone` | Retrage permisiunile sensibile ale rolului `@everyone` |
| Permisiuni de canal redundante | Deschide lista canalelor de curățat, apoi „**Remediază tot**” |

Pentru **rolurile de administrator**, nu există remediere automată: auditul îți propune să le protejezi cu butoanele „**Integrează**” sau „**Integrează toate**”, care le adaugă la [Authentication Manager](./authentication-manager.mdx).

:::warning
Ca să aplice remedierile, RaidProtect trebuie să aibă permisiunile `Gestionează serverul` și `Gestionează rolurile`.
:::

### Permisiuni de canal redundante {#redundant}

O permisiune de canal este **redundantă** atunci când nu schimbă nimic: este deja acordată la nivelul serverului, deja acordată de permisiunea `@everyone` a canalului sau este o interdicție fără efect. Când vrei să o schimbi, trebuie modificată în mai multe locuri ca să aibă efect cu adevărat, și este ușor să uiți una.

Lista detaliază, canal cu canal, fiecare permisiune și motivul pentru care este redundantă:

- Butonul „**Ignoră**” al unui canal îl scoate din listă, din scor și din „**Remediază tot**”. Îl poți restabili din „**Elemente ignorate**”.
- Remedierea unei categorii remediază și canalele sincronizate cu ea.
- Permisiunile unui rol **Administrator** sunt listate separat, în „**Fără efect asupra unui rol Administrator**”: Discord le ignoră, iar noi nu le retragem niciodată, fiindcă se vor aplica dacă acest rol pierde Administrator.

Analiza ține cont de blocările în curs, prin [`/lock`](./channel-lock.md) sau prin [DISCON](./discon.md).

## <BotIcon name="Success" />Ignoră o alertă asumată {#ignore}

Unele alerte corespund unor alegeri asumate: un rol de administrator de încredere, o permisiune lăsată pentru `@everyone` în cunoștință de cauză etc.

1. Deschide „**Detalii**” ale categoriei.
2. Apasă pe „**Marchează ca OK**”.
3. Alege elementul, apoi „**Ignoră**”.

O alertă ignorată dispare din raport și nu mai cântărește în scorul tău. Butonul „**Elemente ignorate**” afișează oricând lista: „**Restabilește**” readuce unul în analiză, „**Restabilește toate**” le readuce pe toate.

## Întrebări frecvente {#faq}

### Cum aflu dacă serverul meu Discord este bine securizat?

Lansează comanda `/audit` a RaidProtect. Verifică configurația serverului, rolurile și canalele, apoi dă un scor din 100: de la 90 este excelent, sub 40 este critic. Este nevoie de permisiunea `Administrator`.

### Cum îmi securizez serverul Discord?

Începe cu [setările esențiale](/learn/secure-discord-server), pe care auditul le verifică în parte: un nivel de verificare „**Mediu**” sau mai mare, filtrul de conținut explicit activ pentru toți membrii, autentificarea în doi pași cerută pentru moderare și nicio permisiune sensibilă pentru `@everyone`. Protejează apoi rolurile de administrator cu [Authentication Manager](./authentication-manager.mdx).

### Ce permisiuni să retrag de la `@everyone` pe Discord?

Pe toate cele care servesc la gestionare sau moderare, pentru că fiecare membru al serverului beneficiază de ele: Administrator, Gestionează serverul, Gestionează rolurile, Gestionează canalele, Gestionează webhook-urile, Gestionează mesajele, Gestionează firele, Gestionează poreclele, Gestionează expresiile, Gestionează evenimentele, Banează membri, Exclude membri, Pune membri în timeout, Vezi jurnalul de audit și Menționează `@everyone`. Este principiul [privilegiului minim](/learn/least-privilege). Auditul le depistează la verificarea „**Permisiunile lui `@everyone`**”, iar butonul „**Remediază**” le retrage. Verifică și permisiunile date lui `@everyone` canal cu canal.

### De ce afișează auditul „Analiză incompletă”?

RaidProtect nu vede anumite canale ale serverului tău. Ele nu sunt analizate, iar scorul privește doar restul. Dă-i RaidProtect acces la aceste canale, apoi apasă pe „**Actualizează**”.

### De ce este suficient nivelul de verificare „Mediu”?

Nivelul „Mediu” respinge deja conturile create de mai puțin de 5 minute, ceea ce blochează majoritatea conturilor de unică folosință. Este deci nivelul pe care îl aplică butonul „**Remediază**”.

### De ce nu retrage auditul permisiunile de canal ale rolurilor mele de administrator?

Discord ignoră permisiunile de canal ale unui rol care are Administrator. Le listăm separat, fără să le retragem: vor avea din nou efect dacă acest rol pierde Administrator.

### Pot exclude un canal din analiza permisiunilor redundante?

Da: apasă „**Ignoră**” lângă canal în lista permisiunilor redundante. Nu mai contează în scor și îl poți restabili din elementele ignorate.
