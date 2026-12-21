---
title: Imagini de înșelătorie
description: "ScamLens, sistemul anti-înșelătorie RaidProtect, detectează și șterge automat imaginile de înșelătorie de pe serverul tău Discord. Activ implicit, fără configurare."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect îți protejează automat serverul împotriva **imaginilor de înșelătorie** (înșelătorii cu cripto, giveawayuri false, promoții false de cazinouri). Această protecție se numește **ScamLens**: analizează imaginile postate, șterge pe cele care sunt înșelătorii cunoscute și sancționează contul de la originea mesajului (adesea un [cont spart](/ro/learn/token-grabber)).

<AntiScamMockup />

:::tip Nu este nevoie de nicio configurare
ScamLens este **activat implicit de îndată ce RaidProtect ajunge pe serverul tău**. Ești protejat imediat, fără să configurezi nimic.
:::

## ❓ Cum funcționează? {#working}

ScamLens compară fiecare imagine postată cu înșelătoriile cunoscute, inclusiv imaginile adăugate la un mesaj prin editarea lui: sunt analizate ca cele ale unui mesaj nou. Textul mesajelor nu servește la recunoașterea unei înșelătorii. Servește doar la găsirea copiilor unui mesaj de înșelătorie modificat: același text postat de același autor în alte canale este șters odată cu el.

În funcție de potrivirea găsită:

- **Potrivire sigură**: mesajul este **șters** imediat, iar autorul lui este **sancționat**. Logul sancțiunii precizează canalul vizat.
- **Potrivire nesigură**: mesajul este șters **prin precauție**, fără sancțiune. Mesajele șterse astfel de la același membru formează un **incident**, descris într-un singur log de moderare: pleacă la un minut după primul mesaj, în afară de cazul în care membrul a fost sancționat între timp, apoi se completează la fiecare mesaj nou (canalele vizate, imaginile ascunse ca spoiler). Butoanele sale „**Sancționează**” și „**Ignoră**” lasă echipa ta să decidă, cu permisiunea `Moderează membrii`. Dacă ScamLens confirmă înșelătoria în cele 15 minute de după ultimul mesaj, sancțiunea este aplicată de la sine și notată în log.
- **Înșelătorie confirmată mai târziu**: RaidProtect șterge mesajul, dar nu sancționează de la sine. Un card din logurile tale de moderare indică sancțiunea prevăzută, cu butoanele „**Sancționează**” și „**Ignoră**”. Ai nevoie de permisiunea `Moderează membrii` pentru a decide. După 24 de ore de la trimitere, niciun card nu mai este trimis.

Motivul sancțiunii este „Înșelătorie (imagini cripto) detectată”. Pe un server [Premium](/ro/premium), membrul sancționat primește și un mesaj privat.

ScamLens se ocupă doar de **imagini**. Celelalte tipuri de spam sunt gestionate de [Anti-spam](./anti-spam.mdx) și de [HoneyPot](./honeypot.md).

## 🔧 Configurează ScamLens {#config}

ScamLens se setează în modulul **Automod** din fila „**Protecție**”, pe ecranul „**Filtru de imagini**”.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă „**Configurează**” lângă „**Automod**”.
4. Apasă „**Configurează**” lângă „**Imagini**”.

<Settings start="imageFilter" />

### Activează sau dezactivează ScamLens {#toggle}

Pe ecranul „**Filtru de imagini**”, apasă „**Dezactivează**” (sau „**Activează**”) în dreapta sus. Fiecare schimbare este consemnată în logurile tale.

### Alege sancțiunea și durata ei {#sanction}

În selectorul „**Sancțiune aplicată**”, alege:
- „**Implicit**”: sancțiunea [HoneyPot](./honeypot.md#sanction) dacă este activ, altfel un timeout;
- sau o sancțiune precisă: Ban, Softban, Jail, Excludere, Mute, Timeout sau Avertisment.

În selectorul „**Durata sancțiunii**”, alege 5 minute, 1 oră, 1 zi sau „**Valoare personalizată**” (de exemplu `30m`, `2h`, `7d`). Opțiunea „**Implicit**” urmează durata din HoneyPot dacă este activ, altfel **1 zi**. O durată aleasă aici este proprie ScamLens, independentă de Anti-spam și de HoneyPot. Se aplică și sancțiunilor venite mai târziu.

:::info
- Un **Jail** sau un **Mute** fără rol configurat devine un **Timeout**.
- Mesajul public care anunță sancțiunea urmează setarea „**Mesaj public de sancțiune**” din [Anti-spam](./anti-spam.mdx#public-message), care se poate dezactiva în Premium.
:::

## 🗂️ Catalogul de imagini <span className="badge-premium">Premium</span> {#catalog}

Pe lângă catalogul global „Crypto Scam”, gestionat de noi și aplicat pe toate serverele, serverele [Premium](/ro/premium) pot bloca **propriile imagini**, indiferent de conținutul lor: capturi de ecran cu Nitro fals, vizuale ale unei înșelătorii care vizează comunitatea ta, imagini interzise pe serverul tău…

**Limite:** 2 liste pe server, 10 imagini pe trimitere.

### Creează o listă {#lists}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă „**Configurează**” lângă „**Automod**”.
4. Apasă „**Configurează**” lângă „**Imagini**”.
5. În „**Catalog de imagini**”, apasă „**Creează o listă**” și dă-i un nume.
6. Alege „**Canalul de verificare**” al listei.
7. Apasă „**Adaugă imagini**” și trimite până la 10 imagini. Rezultatul indică imaginile adăugate, variantele atașate, dublurile ignorate și imaginile refuzate.

Imaginile unei liste sunt șterse de îndată ce reapar pe serverul tău, iar autorul lor primește sancțiunea aleasă mai sus sau pe cea a listei, dacă i-ai dat una (vezi mai jos). Motivul sancțiunii numește lista („Imagine din lista „_nume_””). Fără sancțiune, ștergerea este notată în logurile tale de moderare, cu canalul și lista.

### Sancțiunea unei liste {#list-sanction}

Fiecare listă are propriul ecran. Apasă „**Setează**” lângă listă, apoi alege „**Sancțiunea acestei liste**” și, la nevoie, durata ei. „**Ca filtrul**” (implicit) păstrează sancțiunea filtrului Imagini.

### Șterge o listă {#delete-list}

Pe ecranul listei, „**Șterge lista**” o elimină după confirmare: imaginile ei de referință nu mai sunt detectate, iar sancțiunea ei proprie dispare. Sancțiunile deja aplicate rămân. Este definitiv. O listă creată în Premium se poate șterge chiar și după încheierea abonamentului.

### Canalul de verificare {#review}

Când o imagine seamănă cu o imagine din lista ta, fără o potrivire sigură, o semnalăm în **canalul de verificare** al listei („Verificare necesară: lista …”), cu două butoane:
- „**Confirmă, este interzisă**”: imaginea intră în catalog, mesajul este șters, iar autorul lui sancționat;
- „**Respinge, este în regulă**”: această imagine nu va mai declanșa o verificare.

Ai nevoie de permisiunea `Gestionează serverul` ca să decizi. Fără canal de verificare, potrivirile nesigure rămân silențioase.

## 📊 Transparență {#reports}

Fiecare înșelătorie blocată de ScamLens:

- apare în [rezumatele de Transparență](./transparency.md#recaps) ale serverului tău („X înșelătorii blocate de ScamLens”);
- este numărată în contorul de conturi semnalate din [HoneyPot](./honeypot.md);
- întărește protecția **tuturor serverelor** care folosesc RaidProtect.

### Rapoartele noastre lunare {#recaps}

În fiecare lună publicăm **[Starea amenințărilor](/blog/tags/threats)**, un bilanț public al activității ScamLens. Cifre cumulate de la [lansarea din 14 februarie 2026](/blog/scamlens-early-activation), pe toate serverele protejate de RaidProtect:

| Raport | Imagini de înșelătorie șterse | Conturi sparte identificate |
|---|---|---|
| [Bilanț după 1 lună](/blog/scamlens-1-month-recap) *(martie 2026)* | 260.000 | 15.000 |
| [Aprilie 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Mai 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Iunie 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Întrebări frecvente {#faq}

### Trebuie să configurez ScamLens?

Nu. ScamLens este activat implicit de îndată ce RaidProtect ajunge pe serverul tău. Ești protejat imediat, fără să configurezi nimic.

### Blochează ScamLens altceva decât imagini?

Nu, ScamLens se ocupă doar de imagini. Implicit, blochează imaginile de înșelătorie cunoscute. Serverele Premium pot adăuga și propriile imagini, datorită catalogului de imagini. Celelalte tipuri de spam sunt gestionate de [Anti-spam](./anti-spam.mdx) și de [HoneyPot](./honeypot.md).

### Ce sancțiune se aplică unei imagini de înșelătorie?

Implicit, ScamLens aplică sancțiunea și durata din [HoneyPot](./honeypot.md#sanction) sau un Timeout de o zi dacă HoneyPot nu este activat. Poți alege altă sancțiune și altă durată în /settings, fila Protecție, modulul Automod, ecranul Filtru de imagini.

### Cum dezactivez ScamLens?

În /settings, fila Protecție, apasă „Configurează” lângă Automod, apoi lângă Imagini și folosește comutatorul din dreapta sus a ecranului Filtru de imagini.
