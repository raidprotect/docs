---
title: "Anti-scam Discord: blochează imaginile de înșelătorie"
heading: "Blochează imaginile de înșelătorie cu ScamLens"
sidebar_label: Imagini de înșelătorie
description: "ScamLens, anti-scam-ul RaidProtect, șterge imaginile de înșelătorie de pe serverul tău Discord și sancționează conturile sparte. Activ implicit."
keywords: ["înșelătorie", "scam", "imagine falsă", "giveaway fals", "MrBeast", "crypto", "cazinou", "phishing", "poză"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un membru al serverului tău Discord postează brusc un giveaway fals sau o promoție de cazinou: este adesea un [cont spart](/learn/token-grabber) care răspândește o înșelătorie. **ScamLens**, anti-scam-ul RaidProtect, analizează imaginile postate, șterge **imaginile de înșelătorie** cunoscute și sancționează contul care le-a trimis.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**La ce folosește:** scoate imaginile de [înșelătorie](/learn/discord-scams) (cripto, giveaway-uri false, false promoții de cazinouri) înainte ca un membru să cadă în capcană.
- <BotIcon name="Time" />**Implicit:** activ de îndată ce RaidProtect ajunge pe serverul tău, fără nicio configurare.
- <BotIcon name="Settings" />**Unde îl reglezi:** <SettingsPath to={['Protecție', 'Automod', 'Imagini']} />

</InBrief>

## <BotIcon name="ScamLens" />Cum funcționează? {#working}

ScamLens compară fiecare imagine postată cu înșelătoriile cunoscute. Imaginile adăugate la un mesaj prin modificarea lui sunt analizate ca cele ale unui mesaj nou.

Ce urmează depinde de rezultat:

| Rezultat | Mesaj | Autor |
|---|---|---|
| **Potrivire sigură** | Șters imediat | Sancționat. Logul sancțiunii precizează canalul vizat. |
| **Potrivire nesigură** | Șters prin precauție | Fără sancțiune imediată: [echipa ta decide](#incident). |
| **Înșelătorie confirmată mai târziu** | Șters în acel moment | Fără sancțiune automată: [echipa ta decide](#confirmed-later). |

Motivul sancțiunii este „Fraudă (imagini crypto) detectată”. Pe un server <PremiumTag />, membrul sancționat primește și un mesaj privat.

Textul mesajelor nu servește la recunoașterea unei înșelătorii. Servește doar la regăsirea copiilor unui mesaj de înșelătorie modificat: același text postat de același autor în alte canale este șters odată cu el.

ScamLens se ocupă doar de **imagini**. Celelalte tipuri de spam sunt gestionate de [Anti-spam](./anti-spam.mdx) și de [HoneyPot](./honeypot.md).

### Potrivire nesigură {#incident}

Mesajele șterse prin precauție ale aceluiași membru formează un **incident**, descris într-un singur log de moderare. Acesta pleacă la un minut după primul mesaj, în afară de cazul în care membrul a fost sancționat între timp. Se completează apoi la fiecare mesaj nou: canale vizate, imagini ascunse ca spoiler.

Butoanele „**Sancționează**” și „**Ignoră**” din log lasă echipa ta să decidă, cu permisiunea `Pune membri în timeout`. Dacă ScamLens confirmă înșelătoria în cele 15 minute de după ultimul mesaj, sancțiunea este aplicată de la sine și notată în log.

### Înșelătorie confirmată mai târziu {#confirmed-later}

RaidProtect șterge mesajul, dar nu sancționează de la sine. Un card din logurile tale de moderare indică sancțiunea prevăzută, cu butoanele „**Sancționează**” și „**Ignoră**”. Este nevoie de permisiunea `Pune membri în timeout` ca să decizi. La peste 24 de ore după trimitere, nu se mai trimite niciun card.

## <BotIcon name="Settings" />Configurează ScamLens {#config}

ScamLens este unul dintre filtrele [Automod](./automod.md). Se reglează pe ecranul „**Filtru de imagini**”.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă „**Configurează**” lângă „**Automod**”.
4. Apasă „**Configurează**” lângă „**Imagini**”.

<Settings start="imageFilter" />

### Activează sau dezactivează ScamLens {#toggle}

Pe ecranul „**Filtru de imagini**”, apasă „**Dezactivează**” (sau „**Activează**”) în dreapta sus. Fiecare schimbare este consemnată în logurile tale.

### Alege sancțiunea și durata ei {#sanction}

| Selector | Alegeri posibile | „**Implicit**” |
|---|---|---|
| „**Sancțiune aplicată**” | Ban, Softban, Jail, Excludere, Timeout sau Avertisment | Sancțiunea [HoneyPot](./honeypot.md#sanction)-ului tău dacă este activ, altfel un timeout |
| „**Durata sancțiunii**” | 5 minute, 1 oră, 1 zi sau „**Valoare personalizată**” (de exemplu `30m`, `2h`, `7d`) | Durata HoneyPot-ului tău dacă este activ, altfel **1 zi** |

O durată aleasă aici este proprie ScamLens, independentă de Anti-spam și de HoneyPot. Se aplică și sancțiunilor sosite mai târziu.

- Un **Jail** fără rol configurat devine un **Timeout**.
- Dacă serverul tău are un [rol Mute](./sanctions.mdx#mute), un timeout mai lung decât [pragul Mute](./sanctions.mdx#mute-threshold) trece prin acest rol.
- Mesajul public care anunță sancțiunea urmează setarea „**Mesaj public de sancțiune**” din [Anti-spam](./anti-spam.mdx#public-message), dezactivabil cu <PremiumTag />.

## <BotIcon name="Custom" />Catalog de imagini <span className="badge-premium">Premium</span> {#catalog}

Catalogul global „Crypto Scam”, gestionat de noi, se aplică pe toate serverele.

<PremiumCard only compact>

Pe lângă acest catalog, poți bloca **propriile imagini**, oricare ar fi conținutul lor: capturi de Nitro fals, vizualuri ale unei înșelătorii care vizează comunitatea ta, imagini interzise pe serverul tău…

**Limite:** 2 liste pe server, 10 imagini pe trimitere.

</PremiumCard>

### Creează o listă {#lists}

<SettingsPath to={['Protecție', 'Automod', 'Imagini', 'Catalog de imagini']} />

1. Apasă pe „**Creează o listă**” și dă-i un nume.
2. Alege „**Canalul de verificare**” al listei.
3. Apasă pe „**Adaugă imagini**” și trimite până la 10 imagini. Rezultatul indică imaginile adăugate, variantele atașate, dublurile ignorate și imaginile refuzate.

Imaginile unei liste sunt șterse de îndată ce reapar pe serverul tău, iar autorul lor primește [sancțiunea filtrului](#sanction) sau [pe cea a listei](#list-sanction), dacă i-ai dat una. Motivul sancțiunii numește lista („Imagine din lista „_nume_””). Fără sancțiune, ștergerea este notată în logurile tale de moderare, cu canalul și lista.

### Sancțiunea unei liste {#list-sanction}

Fiecare listă are propriul ecran. Apasă „**Setează**” lângă listă, apoi alege „**Sancțiunea acestei liste**” și, la nevoie, durata ei. „**Ca filtrul**” (implicit) păstrează sancțiunea filtrului Imagini.

### Șterge o listă {#delete-list}

Pe ecranul listei, „**Șterge lista**” o elimină după confirmare. Este definitiv: imaginile ei de referință nu mai sunt detectate, iar sancțiunea ei proprie dispare. Sancțiunile deja date rămân. O listă creată cu Premium se poate șterge chiar și după încheierea abonamentului.

### Canalul de verificare {#review}

Când o imagine seamănă cu o imagine din lista ta, fără o potrivire sigură, o semnalăm în **canalul de verificare** al listei („Verificare necesară: lista …”), cu două butoane:

- „**Confirmă, este interzisă**”: imaginea intră în catalog, mesajul este șters, iar autorul lui sancționat.
- „**Respinge, este în regulă**”: această imagine nu va mai declanșa o verificare.

Este nevoie de permisiunea `Gestionează serverul` ca să decizi. Fără canal de verificare, nu ești avertizat despre potrivirile nesigure.

## <BotIcon name="Activity" />Transparență {#reports}

Fiecare înșelătorie blocată de ScamLens:

- apare în [recapitulările Transparență](./transparency.md#recaps) ale serverului tău („X înșelătorii blocate de ScamLens”);
- este numărată în contorul de conturi semnalate al [HoneyPot](./honeypot.md);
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

### Cum blochez imaginile de înșelătorie pe Discord?

Adaugă RaidProtect pe serverul tău: ScamLens este activat de la sosirea lui. Șterge imaginile de înșelătorie cunoscute și sancționează contul care le postează, fără nicio configurare.

### De ce postează un membru al serverului meu imagini de cazinou sau de cripto?

Contul lui este adesea [spart](/learn/token-grabber): altcineva îl folosește ca să răspândească înșelătoria. ScamLens șterge aceste imagini și [sancționează contul](#sanction).

### Este ScamLens gratuit?

Da. Detectarea imaginilor de înșelătorie cunoscute, ștergerea și sancțiunea sunt gratuite și active implicit. Doar [catalogul de imagini](#catalog), pentru a bloca propriile imagini, este rezervat serverelor [Premium](/premium).

### Cum blochez o imagine anume pe serverul meu Discord?

Cu [Premium](/premium), creează o [listă de imagini](#lists) și adaugă imaginea în ea. Este ștearsă de îndată ce reapare pe serverul tău, iar autorul ei primește sancțiunea aleasă de tine.

### Trebuie să configurez ScamLens?

Nu. ScamLens este activat implicit de îndată ce RaidProtect ajunge pe serverul tău. Ești protejat imediat, fără să configurezi nimic.

### Blochează ScamLens altceva decât imaginile?

Nu, ScamLens se ocupă doar de imagini. Implicit, blochează imaginile de înșelătorie cunoscute. Serverele Premium pot adăuga și propriile imagini, datorită catalogului de imagini. Celelalte tipuri de spam sunt gestionate de [Anti-spam](./anti-spam.mdx) și de [HoneyPot](./honeypot.md).

### Ce sancțiune se aplică unei imagini de înșelătorie?

Implicit, ScamLens aplică sancțiunea și durata [HoneyPot](./honeypot.md#sanction)-ului tău sau un timeout de o zi dacă HoneyPot nu este activat. Poți alege altă sancțiune și altă durată în `/settings`, fila Protecție, modulul Automod, ecranul Filtru de imagini.

### Cum dezactivez ScamLens?

În `/settings`, fila Protecție, apasă pe „**Configurează**” lângă Automod, apoi lângă Imagini, și folosește comutatorul din dreapta sus al ecranului Filtru de imagini.
