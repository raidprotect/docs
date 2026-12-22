---
title: Automod
description: "Automod din RaidProtect reglează AutoMod din Discord (spam de mențiuni, spam, cuvinte semnalate, propriile tale cuvinte, regex-uri, reguli gata făcute, numele membrilor), analizează linkurile și șterge automat imaginile de înșelătorie, fișierele cu extensii refuzate și trimiterile la alte servere Discord: invitații, mesaje redirecționate, linkuri de canal sau de eveniment și taguri de server."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Automod** din RaidProtect grupează filtrele care șterg automat un conținut nedorit imediat ce este postat. Fiecare filtru are propria sancțiune pentru autorul mesajului.

Filtrele apar în ordinea Imagini, Fișiere, Linkuri, Mesaje, Alte servere, Profilurile membrilor, apoi Filtrele Discord.

Pentru a-l deschide:

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă pe „**Configurează**” lângă „**Automod**”.

<Settings start="automod" />

:::tip
Cât timp un filtru este dezactivat, partea de jos a ecranului lui îți amintește asta: „**Filtrul este dezactivat**: regulile de mai sus nu se aplică”, cu un buton „**Activează**”.
:::

## 🖼️ Imagini de înșelătorie {#images}

Filtrul **Imagini** șterge imaginile de înșelătorie cunoscute (înșelătorii cu cripto, giveaway-uri false, false promoții de cazinouri) și sancționează autorul lor. Este **activ implicit**, fără nicio configurare.

Toate detaliile, sancțiunea și catalogul de imagini se găsesc pe pagina [Imagini de înșelătorie](./scam-images.md).

## 📎 Extensii de fișiere {#files}

Filtrul **Extensii de fișiere** șterge fișierele a căror extensie este refuzată. Poți bloca anumite extensii (listă neagră) sau poți permite doar anumite extensii (listă albă), pe tot serverul sau canal cu canal. Echipa ta (permisiunile **Gestionează serverul** sau **Gestionează mesajele**) nu este niciodată vizată.

Fișierele unui mesaj redirecționat contează și ele, iar un fir urmează regulile canalului său.

### Configurare {#files-config}

1. În Automod, apasă pe „**Configurează**” lângă „**Fișiere**” (filtrul Extensii de fișiere).
2. Activează filtrul cu comutatorul din dreapta sus.
3. Sub „**Tot serverul**”, alege un mod: „**Dezactivat**”, „**Listă neagră**” sau „**Listă albă**”.
4. Bifează **grupuri** (Executabile, Imagini, Videoclipuri, Audio, Arhive, Documente) și/sau introdu alte extensii separate prin virgule, de exemplu `exe, msi`. Punctul este opțional. O regulă acceptă cel mult 50 de extensii libere, pe lângă grupuri.

<Settings start="files" />

:::warning
O listă albă fără nicio extensie nu acceptă niciun fișier: orice fișier trimis este șters.
:::

### Reguli pe canal și pe categorie {#files-channels}

În selectorul „**Adaugă, modifică sau scoate un canal**”, alege „**Adaugă un canal**” pentru a da o regulă unui canal, unui fir sau unei categorii, sau alege un canal deja setat pentru a-i schimba regula. Pentru a scoate o regulă, alege modul „**Șterge**”. O regulă de categorie se aplică tuturor canalelor ei.

Regulile se adună, cu excepția unei extensii numite de mai multe reguli: decide regula **cea mai precisă** (canal, apoi categorie, apoi server). De exemplu, un `.exe` permis într-un canal trece în ciuda listei negre a serverului. O extensie pe care nicio regulă nu o numește trece prin toate regulile.

| | Gratuit | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Reguli pe canal** | 1 (primul canal setat) | 20 de canale sau categorii |
| **Regulă de categorie** | Nu | Da |

Fără Premium, regulile în plus sunt păstrate, dar inactive.

### Fișiere corupte {#files-disguised}

Un fișier redenumit pentru a trece drept imagine sau videoclip (un `.exe` redenumit în `.png`) este recunoscut: Discord nu îl poate citi ca pe o imagine adevărată. O listă albă îl refuză mereu. Opțiunea „**Refuză mereu fișierele corupte**” îl șterge și în toate canalele, chiar și fără listă albă.

### Sancțiune {#files-sanction}

Fiecare fișier refuzat este șters împreună cu mesajul lui. În „**Sancțiunea mesajelor șterse**”, alege în plus o sancțiune pentru autorul lui sau „**Doar mesajul este șters**”. Sancțiunea se aplică cel mult o dată pe minut și pe membru.

Fiecare mesaj șters este notat în [logurile tale de moderare](./moderation.mdx#logs), cu fișierul, canalul și extensia în cauză. Sancțiunile apar în [istoricul sancțiunilor](./sanctions.mdx) cu motivul „Fișier cu extensie refuzată”.

### Excepții {#files-ignored}

În partea de jos a ecranului, apasă pe „**Modifică**” lângă „**Excepții**” pentru a alege rolurile și membrii ale căror fișiere trec mereu, cel mult 25 pentru fiecare selector. Pentru un canal, dă-i mai bine [propria regulă](#files-channels).

## 🌐 Linkuri {#links}

Ecranul **Linkuri** reunește tot ce ține de linkurile postate în mesaje: blocarea lor, analiza lor, filtrarea invitațiilor și o singură listă de domenii permise.

Ai două variante:

- **[Blochează linkurile](#links-block)**: toate linkurile sunt refuzate, în afară de cele pe care le permiți.
- **[Analizează linkurile](#links-scan)**: linkurile trec, iar RaidProtect le șterge doar pe cele care pun probleme.

Le poți activa pe amândouă: analiza verifică atunci ce lasă blocarea să treacă (roluri și canale exceptate, domenii permise).

Pentru a-l deschide, apasă pe „**Configurează**” lângă „**Linkuri**” în Automod.

<Settings start="links" />

### Blochează linkurile {#links-block}

Discord refuză orice mesaj care conține un link, înainte de trimitere, în afară de cele către [domeniile tale permise](#links-domains). Este [regula gata făcută](#rules-catalog) „**Linkuri**” din Mesaje: are aceleași setări (excepții, mesaj către autor, sancțiune) și pleacă spre Discord când apeși pe „**Salvează**”.

Un GIF din selectorul Discord contează ca link. Adaugă `tenor.com` la domeniile permise ca să lași GIF-urile să treacă.

### Analiza linkurilor {#links-scan}

RaidProtect urmărește fiecare link postat până la destinație, chiar dacă este scurtat sau scris fără `https://`, și îl compară cu liste de site-uri rău intenționate. Mesajele modificate sunt și ele verificate. Analiza este dezactivată implicit:

1. În ecranul Linkuri, apasă pe „**Configurează**” lângă „**Analiza linkurilor**”.
2. Activeaz-o cu comutatorul din dreapta sus.
3. În „**Linkuri șterse**”, bifează ce șterge RaidProtect.
4. În „**Acțiune**”, alege ce se întâmplă apoi.

<Settings start="linkScan" />

| Tip de link | Ce conține | La început |
| --- | --- | --- |
| **Linkuri periculoase** | Phishing, înșelătorii, viruși sau IP loggere, care înregistrează adresa IP a membrilor. | Șterse |
| **Linkuri suspecte** | Imită un site cunoscut sau redirecționează în mod anormal. Fără dovezi: site-ul poate fi de bună-credință. | Semnalate |
| **Site-uri pentru adulți** | Pornografie și conținut erotic. | Trec |
| **Site-uri șocante (gore)** | Violență reală, răni. | Trec |
| **Jocuri de noroc** <span className="badge-premium">Premium</span> | Cazinouri și pariuri online. | Trec |
| **Site-uri de întâlniri** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic și alte site-uri de întâlniri. | Trec |
| **Piraterie** <span className="badge-premium">Premium</span> | Filme, seriale, jocuri și programe distribuite ilegal. | Trec |
| **Linkuri scurtate și redirecționări** <span className="badge-premium">Premium</span> | bit.ly și altele asemenea, sau un link care duce la alt site. | Trec |

Un link periculos sau suspect pe care îl debifezi este în continuare semnalat echipei tale. Site-urile pentru adulți și site-urile șocante rămân permise în canalele 18+. Un link scurtat este urmărit mereu: dacă duce la un site periculos, este tratat ca un link periculos, fără Premium.

### Acțiune {#links-action}

Acțiunea este valabilă pentru toate linkurile bifate:

- „**Doar mesajul șters**”: mesajul dispare, fără sancțiune.
- „**Șterge și trimite o alertă**”: mesajul dispare, iar echipa ta alege sancțiunea din [alertă](#links-alerts).
- **O sancțiune**: mesajul dispare și autorul lui este sancționat automat, cu durata aleasă de tine. Un membru primește cel mult o sancțiune pe minut.

Autorul unui mesaj șters este anunțat în canal printr-un mesaj scurt, șters după 8 secunde. Îl poți dezactiva în „**Alerte**”.

### Alerte {#links-alerts}

Fiecare alertă este un [raport](./reports.md): arată linkul, adresa la care duce și motivul. Echipa ta o preia, alege o sancțiune, șterge mesajul cu „**Șterge mesajul**” sau lasă site-ul să treacă pe viitor cu „**Permite acest domeniu**”.

Ștergerea mesajului cere permisiunea **Gestionează mesajele**, iar permiterea unui domeniu cere **Gestionează serverul**.

Alertele ajung în [canalul tău de rapoarte](./reports.md#config-channel) sau în logurile tale de moderare, dacă nu ai unul. Apasă pe „**Modifică**” lângă „**Alerte**” pentru a alege alt canal, rolul de menționat sau pentru a nu menționa pe nimeni. Se trimite cel mult o mențiune la fiecare 5 minute.

### Domenii permise {#links-domains}

O singură listă este valabilă pentru blocare și pentru analiză, inclusiv pentru subdomenii. Scrie domeniile sub forma `exemplu.ro`, câte unul pe linie sau separate prin virgule. Fiecare modificare se aplică imediat.

Un domeniu permis nu este niciodată șters de analiză. Dacă apare într-o listă de site-uri rău intenționate, primești o alertă. Dacă redirecționează către alt site, este verificată destinația.

**Limite:** 25 de domenii, 100 cu [Premium](/ro/premium).

### Invitații {#links-invites}

Invitațiile Discord se setează în [Alte servere](#servers), iar ecranul Linkuri amintește ce se întâmplă cu ele. Când „**Blochează linkurile**” este activ:

- dacă Alte servere le filtrează cu o listă, blocarea le lasă să treacă și decid listele tale;
- altfel, sunt blocate la fel ca celelalte linkuri.

Opțiunea „**Blochează și invitațiile**”, din regula Linkuri, le refuză pe toate, chiar și pe cele pe care listele tale le acceptă.

### Testează un link {#links-test}

În partea de jos a ecranului analizei, apasă pe „**Testează un link**” și lipește adresa: RaidProtect o urmărește și îți spune ce ar face cu ea, fără să șteargă nimic.

### Excepții {#links-ignored}

Implicit, analiza nu verifică nici echipa ta (permisiunile **Gestionează serverul** sau **Gestionează mesajele**), nici boții. În „**Excepții**”, îi poți include, cu excepția proprietarului serverului, și poți alege canale, roluri și membri ale căror linkuri trec mereu. Un bot nu este niciodată sancționat, doar mesajul lui este șters.

### Setări avansate <span className="badge-premium">Premium</span> {#links-advanced}

Cu [Premium](/ro/premium), fiecare tip de link are propria acțiune: semnalează, șterge, șterge și alertează sau șterge și sancționează. Alegi și temele permise în canalele 18+.

## ✉️ Mesaje {#rules}

Regulile **Mesaje** blochează în mesaje cuvinte, regex-uri sau [regulile gata făcute](#rules-catalog) ale RaidProtect. La fel ca [Filtrele Discord](#discord), trec prin AutoMod din Discord: mesajul este blocat înainte de a fi trimis.

Discord acceptă doar 6 reguli de cuvinte pe server. RaidProtect îți așază toate regulile în ele, până la **25 de reguli**: „**Loc la Discord**” arată câte dintre cele 6 sunt folosite, inclusiv cele ale altor administratori sau ale altor boți. Cu [Premium](/ro/premium), RaidProtect [aplică singur](#rules-raidprotect) regulile care nu încap.

Pentru a le deschide, apasă pe „**Configurează**” lângă „**Mesaje**” în Automod.

<Settings start="contentRules" />

### Adaugă o regulă {#rules-add}

Alege tipul regulii în meniul „**Adaugă o regulă…**”:

| Tip | Ce blochează regula |
| --- | --- |
| **Listă de cuvinte** | Mesajele care conțin unul dintre cuvinte. Un cuvânt sau o expresie pe linie, cel mult 60 de caractere fiecare și cel mult 1 000 de cuvinte. Jokerii Discord sunt acceptați: `cuvânt*` blochează ce începe cu „cuvânt”, `*cuvânt*` tot ce îl conține. |
| **Regex** | Mesajele în care unul dintre regex-uri găsește o porțiune. Un regex pe linie, cel mult 10, fiecare de cel mult 260 de caractere, în dialectul Discord (Rust): fără aserțiuni înainte sau înapoi și fără referințe înapoi. Un regex pe care Discord l-ar refuza este semnalat înainte de salvare, cu porțiunea în cauză. Rezervat celor cu experiență: un regex scris greșit blochează mesaje obișnuite. Încearcă-l mai întâi pe [regex101](https://regex101.com/?flavor=rust). |
| **Mențiuni** | Mențiunile de membri și de roluri scrise într-un mesaj: toate în afară de cele alese, sau doar cele alese (cel mult 25 de membri și 25 de roluri). Ping-ul unui răspuns trece mereu, iar `@everyone` și `@here` nu sunt vizate. |
| **Regulă gata făcută** | Vezi [Reguli gata făcute](#rules-catalog). |

O regulă de cuvinte poate primi și regex-uri, și invers: ecranul ei are o linie „**Cuvinte blocate**” și o linie „**Regex**”, iar regula blochează mesajul de îndată ce una dintre ele găsește ceva. Se recomandă un **exemplu** de mesaj de blocat: vezi [Verificări](#rules-checks).

Un server are cel mult 25 de reguli pentru mesaje. Pentru a adăuga una peste limită, șterge alta.

### Reguli gata făcute {#rules-catalog}

RaidProtect scrie și întreține aceste reguli pentru tine:

| Regulă | Ce blochează |
| --- | --- |
| **Emoji native** | Emoji-urile Unicode (😀, 🎉…), inclusiv steagurile. Emoji-urile personalizate ale serverelor trec, la fel ca cele pe care le adaugi în „**Emoji permise**”. |
| **Alfabete permise** | Mesajele scrise cu alt alfabet decât cele alese (latin, chirilic, grec, ebraic, arab, coreean, japonez, chinezesc, thailandez, indian). Cifrele, punctuația și emoji-urile trec mereu. |
| **Zalgo** | Textul încărcat cu accente suprapuse, care se revarsă peste mesajele vecine. |
| **Caractere invizibile** | Spațiile invizibile folosite pentru a ocoli filtrele sau pentru a trimite mesaje goale. |
| **Linkuri** | Mesajele care conțin un link, inclusiv linkurile ascunse și linkurile scrise fără `https://` către extensiile de domeniu cele mai folosite de înșelătorii (`.top`, `.cfd`, `.sbs`, `.xin`…). Se activează și din ecranul [Linkuri](#links-block) și ține cont de [domeniile tale permise](#links-domains). |
| **Invitații** | Toate invitațiile Discord, în afară de adresa personalizată a serverului tău. Se activează și cu modul „**Toate refuzate**” din [Alte servere](#servers-working). |
| **Formatare** | Formatarea aleasă: titluri mari, text mic, citate, liste, blocuri de cod, spoilere, linkuri mascate. |

Când o regulă are o versiune nouă, linia ei „**Versiune**” o spune. Fără Premium, apasă pe „**Actualizează**”. Cu [Premium](/ro/premium), trece singură la ultima versiune.

### Setările unei reguli {#rules-settings}

Apasă pe o regulă în „**Modifică o regulă…**” pentru a seta:

| Setare | Efect |
| --- | --- |
| „**Cuvinte permise & Excepții**” | Cuvintele permise nu declanșează niciodată regula, chiar dacă conțin un cuvânt blocat: cel mult 100, cel mult 60 de caractere fiecare, jokerii `*` sunt acceptați. Regulile Zalgo, Caractere invizibile și Formatare nu au cuvinte permise. Excepțiile sunt rolurile și canalele sau categoriile (cel mult 25 din fiecare) ale căror mesaje trec. O categorie acoperă toate canalele ei. Discord acceptă 20 de roluri pe regulă: peste această limită, regula trebuie să fie [aplicată de RaidProtect](#rules-raidprotect). Un singur membru nu poate fi exceptat. |
| „**Nume, mesaj și motiv**” | Numele regulii, mesajul afișat autorului mesajului blocat în locul celui de la Discord și motivul atașat sancțiunilor. Un mesaj propriu regulii o costă una dintre cele 6 reguli Discord, împărțită doar cu regulile care au același mesaj. |
| „**Sancțiune**” | Sancțiunea RaidProtect aplicată când regula blochează un mesaj. O regulă nouă începe cu un timeout de 10 minute. „**Niciuna, doar mesajul blocat**” nu sancționează. Dacă mai multe reguli blochează același mesaj, se aplică sancțiunea cea mai grea. |
| „**Exemple**” | Mesaje pe care regula trebuie să le blocheze și altele, apropiate, pe care trebuie să le lase să treacă. Cel mult 10 în fiecare listă. Când un mesaj care trebuia să treacă este blocat, ecranul citează cuvântul sau regex-ul responsabil. |

Sub descrierea regulii, un rând spune unde rulează: „**Discord, regula „Mesaje”**”, „**RaidProtect**” cu Premium sau „**Neaplicată**” cu motivul (cele 6 reguli Discord sunt pline, prea multe excepții, un tipar pe care Discord nu îl poate citi).

Când cele 6 reguli Discord sunt pline, locurile revin celor mai vechi reguli. Fără Premium, lista semnalează acest lucru: dezactivează o regulă care poate aștepta, iar locul ei revine următoarei la salvare. Dacă o regulă adoptată nu găsește loc, ecranul avertizează că originalul va fi șters din Discord fără a fi înlocuit: fă-i loc sau scoate-o ca să păstrezi originalul.

### Reguli aplicate de RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Cu [Premium](/ro/premium), o regulă care nu încape la Discord este aplicată de RaidProtect, cu aceleași cuvinte, aceleași excepții și aceeași sancțiune. Este cazul când:

- cele 6 reguli de cuvinte Discord sunt pline;
- regula exceptează mai mult de 20 de roluri;
- Discord nu îi poate citi tiparul;
- o [regulă de profil](#profile-raidprotect) are propriile excepții sau regula de profil a serverului aparține unui administrator ori altui bot.

Discord blochează un mesaj înainte de trimitere. RaidProtect, în schimb, îl șterge imediat după și verifică și mesajele modificate. Membrii care au permisiunea **Administrator** sau **Gestionează serverul** nu sunt vizați niciodată, la fel ca la Discord.

„**Buget de execuție**”, în partea de sus a listei, arată partea deja folosită de aceste reguli. O regulă care l-ar depăși este refuzată: simplific-o sau dezactivează alta. Dacă o regulă devine prea grea de verificat, RaidProtect o oprește, iar ecranul ei spune asta: modifică-i tiparul ca s-o repornești.

Dacă serverul pierde Premium, aceste reguli sunt păstrate, dar nu mai sunt aplicate.

### Verificări înainte de salvare {#rules-checks}

Înainte de salvare, RaidProtect testează fiecare regulă:

- exemplele ei sunt reverificate la fiecare modificare: trebuie să blocheze mesajele de blocat și să le lase pe celelalte să treacă;
- este încercată pe mesaje și pseudonime obișnuite, în mai multe limbi. Dacă ar bloca o parte însemnată din ele, RaidProtect te avertizează cu exemple și refuză să o salveze peste o anumită limită;
- o regulă care ar bloca toate mesajele sau care există deja în dublură este refuzată.

O regulă de corectat împiedică salvarea: ecranul spune care și de ce.

### Salvează {#rules-save}

Modificările tale rămân în așteptare până apeși pe „**Salvează**”: atunci pleacă spre Discord dintr-o dată. „**Renunță la modificări**” revine la ultima versiune salvată. Ecranul Automod amintește de modificările nesalvate și de cine le-a făcut.

:::warning
RaidProtect are nevoie de permisiunea **Gestionează serverul** pentru a-și crea regulile AutoMod și de **Pune membri în timeout** pentru a aplica timeout-urile.
:::

### Regulile altor administratori {#rules-adopt}

RaidProtect nu modifică regulile de cuvinte create de un administrator sau de alt bot. Ele sunt listate în „**Regulile altor administratori**”.

Alege una în „**Adoptă o regulă…**” pentru a o gestiona din RaidProtect: devine o singură regulă, cu cuvintele, regex-urile, excepțiile și mesajul ei, iar originalul este șters după ce regulile RaidProtect sunt create.

## 🔗 Alte servere {#servers}

Filtrul **Alte servere** controlează tot ce trimite către alte servere Discord: **invitațiile**, **mesajele redirecționate**, **linkurile de canal** și **linkurile de eveniment**, precum și **tagurile de server** afișate de membrii tăi. Blochează reclama făcută fără acord, precum și serverele concurente sau rău intenționate, fără să le afecteze pe ale partenerilor tăi.

### Cum funcționează? {#servers-working}

Trei comportamente se reglează separat, fiecare într-unul dintre aceste moduri:

- „**Dezactivat**”: nimic nu este filtrat.
- „**Listă neagră**”: serverele din listă sunt refuzate, celelalte trec.
- „**Listă albă**”: trec doar serverele din listă, toate celelalte sunt refuzate.
- „**Toate refuzate**”, doar pentru invitații: Discord refuză orice invitație înainte de trimitere, fără să țină cont de listele tale. Este [regula gata făcută](#rules-catalog) „**Invitații**”.

| Comportament | Ce se întâmplă dacă este refuzat |
|---|---|
| **Invitație** | Mesajul care conține invitația este șters. Linkurile `ptb.` și `canary.` contează și ele, iar invitațiile ascunse într-un embed, într-o componentă sau într-un mesaj redirecționat sunt citite, la fel ca mesajele modificate după postare. |
| **Mesaj redirecționat sau link de canal** | Mesajul redirecționat de pe acel server, sau care conține un link către unul dintre canalele sau evenimentele lui, este șters. |
| **Tag de server afișat** | Membrul este pus în **carantină** cu [rolul Jail](./sanctions.mdx#jail). Carantina este ridicată imediat ce își scoate tagul. |

Propriul tău server trece mereu, prin oricare dintre invitațiile lui, iar echipa ta (permisiunile **Gestionează serverul** sau **Gestionează mesajele**) nu este niciodată vizată. Invitațiile și tagurile serverelor RaidProtect trec și ele mereu.

### Configurare {#servers-config}

1. În Automod, apasă pe „**Configurează**” lângă „**Alte servere**”.
2. Activează filtrul cu comutatorul din dreapta sus, apoi alege un mod pentru fiecare comportament.

<Settings start="serverRefs" />

#### Invitații de prieteni și de grup <span className="badge-premium">Premium</span> {#servers-private}

O invitație de prieteni sau de grup privat nu duce la niciun server. În partea de jos a ecranului [listelor](#servers-lists), selectorul „**Invitații de prieteni și de grup**” stabilește separat ce se întâmplă cu ele, de îndată ce modul „**Invitație**” nu este pe „**Dezactivat**”:

- „**Urmează lista**” *(implicit)*: trec în lista neagră și sunt șterse în lista albă.
- „**Mereu permise**”: acceptate, indiferent de listă.
- „**Mereu șterse**”: șterse, indiferent de listă.

Fără Premium, ele urmează mereu lista.

:::tip
Dacă părăsești ecranul unui filtru pe care l-ai modificat fără să-l activezi, RaidProtect îți propune să-l activezi înainte de a pleca („**Lasă dezactivat**” este preselectat).
:::

### Sancțiune {#servers-sanction}

Fiecare mesaj refuzat este șters. În „**Sancțiunea mesajelor șterse**”, alege în plus o sancțiune pentru autorul lui sau „**Doar mesajul este șters**”. Pentru un timeout, un mute, un jail sau un ban, alege și durata.

Sancțiunea se aplică cel mult o dată pe minut și pe membru: un membru care lipește mai multe invitații la rând este sancționat o singură dată.

Dacă [AutoMod-ul Discord](./anti-spam.mdx#automod) a blocat deja mesajul, nu mai este nimic de șters: aplicăm sancțiunea noastră doar dacă este mai gravă decât cea a Discord.

### Excepții {#servers-ignored}

Ecranul „**Excepții**” adună tot ce filtrul lasă mereu să treacă, cel mult 25 pentru fiecare selector:

- „**Canale și categorii ignorate**”: de exemplu canalul tău de parteneriate. Niciun mesaj din aceste canale, din firele lor sau din canalele acestor categorii nu este șters și nici sancționat. Pot fi alese și canalele de anunțuri și forumurile.
- „**Roluri ignorate**”: niciun mesaj al unui membru care poartă unul dintre aceste roluri nu este șters și nici sancționat.
- „**Membri ignorați**”: niciun mesaj al acestor membri nu este șters și nici sancționat. Practic pentru un membru al echipei tale care postează invitațiile partenerilor tăi fără să aibă permisiunea Gestionează mesajele.

Controlul **tagului de server** afișat rămâne activ în canalele ignorate: el vizează membrul, nu canalul în care scrie.

### Liste de servere {#servers-lists}

Listele au propriul ecran: în ecranul filtrului, apasă pe „**Configurează**” lângă „**Liste**”. El reunește, de sus în jos, lista neagră și cele două comutatoare ale ei, lista albă și cele două comutatoare ale ei, apoi [invitațiile de prieteni și de grup](#servers-private).

Fiecare listă are selectorul ei, „**Listă neagră**” și „**Listă albă**”, cu numărul de servere pe care îl conține. Un al doilea selector arată continuarea listei dincolo de 25 de servere.

1. În selectorul listei, alege „**Adaugă servere**”.
2. Lipește una sau mai multe invitații încă valide (de ex. `discord.gg/exemplu`), separate prin virgule, spații sau rânduri noi: numele și identificatorul fiecărui server sunt citite din ele. Un identificator singur nu este acceptat. O invitație invalidă sau expirată este semnalată fără să le blocheze pe celelalte.

Un server deja prezent doar trece în cealaltă listă. Pentru a scoate servere, selectează-le în selectorul listei lor.

**Limite:** 25 de servere pe listă, 50 pe listă cu [Premium](/ro/premium). Fără Premium, al doilea selector este estompat și anunță cele 25 de locuri în plus; un server care revine la gratuit își păstrează intrările.

#### Comutatoarele listelor {#servers-switches}

Patru comutatoare completează listele fără să ocupe loc în ele. Fiecare se citește ca o intrare a listei sale: „**Include**” o adaugă, „**Scoate**” o elimină. Sub lista neagră:

- „**Servere 18+**”: refuză invitațiile către un server pe care Discord îl marchează 18+.
- „**Servere cu mai puțin de 1.000 de membri**”: refuză invitațiile către serverele mici.

Sub lista albă:

- „**Servere verificate**”: acceptă invitațiile către un server verificat de Discord (branduri, editori, creatori) și serverele oficiale Discord, precum Discord Town Hall și Discord Developers.
- „**Servere cu mai mult de 10.000 de membri**”: acceptă invitațiile către serverele mari.

Comutatoarele listei negre sunt utile doar dacă „**Invitație**” este pe listă neagră, iar cele ale listei albe doar dacă este pe listă albă (serverele verificate se aplică și celorlalte comportamente setate pe listă albă). Un comutator fără efect o spune sub numele lui. Mesajele redirecționate, linkurile de canal și tagurile poartă doar identificatorul serverului: pragurile de membri și 18+ nu le privesc. Serverul tău și cele ale RaidProtect trec mereu.

Cu [Premium](/ro/premium), cele două praguri de membri se pot personaliza: butonul „**Configurează**” înlocuiește „**Include**” și deschide o fereastră în care bifezi comutatorul și introduci numărul de membri (până la 1.000.000). Dacă îl lași gol, pragul revine la valoarea implicită, 1.000 pentru serverele mici și 10.000 pentru cele mari.

:::tip
Pentru a permite doar invitațiile partenerilor tăi, setează „**Invitație**” pe „**Listă albă**” și adaugă-i pe partenerii tăi în lista albă. O listă albă goală refuză toate invitațiile către alte servere.
:::

### Loguri {#servers-logs}

Fiecare sancțiune și fiecare carantină sunt notate în [logurile tale de moderare](./moderation.mdx#logs), cu serverul și canalul în cauză. Un mesaj șters fără sancțiune („**Doar mesajul este șters**”) este notat și el. Sancțiunile apar în [istoricul sancțiunilor](./sanctions.mdx), cu motivele „Invitație către un server refuzată”, „Invitație de prieteni sau de grup refuzată” (Premium), „Mesaj redirecționat, link de canal sau de eveniment al unui server refuzat” sau „Tag de server refuzat”.

## 👤 Profilurile membrilor {#profile}

Regulile **Profilurile membrilor** depistează numele problematice: simboluri pentru a urca în capul listei de membri, litere stilizate, alte alfabete sau cuvinte și regex-uri la alegerea ta. Membrul este **pus în carantină de Discord**: cât timp numele lui se potrivește, nu mai poate scrie, reacționa sau intra pe un canal vocal. Carantina se ridică de îndată ce își schimbă numele.

Discord acceptă doar **o regulă de profil pe server**, de cel mult 10 regex-uri și 1 000 de cuvinte. RaidProtect îți așază în ea toate regulile de profil, până la **10 reguli**: „**Regula de profil din Discord**” arată locul folosit. Cu [Premium](/ro/premium), RaidProtect [le aplică singur](#profile-raidprotect) pe cele care nu încap.

Pentru a le deschide, apasă pe „**Configurează**” lângă „**Profilurile membrilor**” în Automod.

<Settings start="profileRules" />

### Adaugă o regulă {#profile-add}

Alege tipul regulii în meniul „**Adaugă o regulă…**”:

| Tip | Ce depistează regula |
| --- | --- |
| **Listă de cuvinte** | Numele care conțin unul dintre cuvinte. Aceleași limite și aceiași jokeri ca pentru [mesaje](#rules-add). |
| **Regex** | Numele în care unul dintre regex-uri găsește o porțiune. Cel mult 10, în dialectul Discord. |
| **Hoisting** | Numele care încep cu un simbol (`!`, `.`, `(`…) pentru a urca în capul listei de membri. |
| **Caractere speciale în nume** | Numele cu litere stilizate (𝓐, Ⓐ, Ａ, ᴀ), care scapă de căutare și de filtre. |
| **Alfabete permise în nume** | Numele scrise într-un alt alfabet decât cele alese (latin, chirilic, grec, ebraic, arab, coreean, japonez, chinez, thailandez, indian). Cifrele, punctuația și emoji-urile trec mereu. |

Ultimele trei sunt reguli gata făcute, întreținute de RaidProtect ca cele pentru [mesaje](#rules-catalog).

### Roluri exceptate și rol de redenumire {#profile-common}

Două setări sunt valabile pentru toate regulile tale de profil. Se aleg în partea de sus a ecranului „**Profilurile membrilor**”:

| Setare | Efect |
| --- | --- |
| „**Roluri exceptate**” | Membrii lor nu sunt niciodată puși în carantină din cauza numelui. Cel mult 20 de roluri. |
| „**Rol de redenumire**” | Dat membrilor puși în carantină și retras de îndată ce numele lor este corectat. Cu permisiunea **Schimbă porecla**, își pot corecta singuri numele. „**Creează unul pentru mine**” creează un rol care are doar această permisiune. |

:::warning
Pentru a da rolul de redenumire, RaidProtect are nevoie de permisiunea **Gestionează rolurile**, iar rolul lui trebuie să fie plasat deasupra rolului de redenumire. Un rol care are permisiuni de moderare sau este gestionat de o integrare nu este dat niciodată. Ecranul te avertizează dacă există o problemă.
:::

### Setările unei reguli {#profile-settings}

Apasă pe o regulă în „**Modifică o regulă…**” pentru a-i seta numele, motivul, cuvintele permise și, pentru o regulă de cuvinte sau de regex, exemplele. O regulă de cuvinte sau de regex poate aplica și o „**Sancțiune în plus**” peste carantină, cu motivul drept justificare. „**Niciuna, doar carantina**” nu sancționează. Regulile gata făcute pun în carantină, fără sancțiune.

Regulile de profil trec prin aceleași [verificări](#rules-checks) și aceeași [salvare](#rules-save) ca regulile pentru mesaje.

### Redenumire automată <span className="badge-premium">Premium</span> {#profile-rename}

Cu [Premium](/ro/premium), RaidProtect poate corecta singur porecla unui membru pus în carantină, ceea ce ridică și carantina. Comutatorul „**Redenumire automată**” se află pe ecranul fiecăreia dintre cele trei reguli gata făcute:

| Regulă | Ce face RaidProtect |
| --- | --- |
| **Hoisting** | Elimină simbolurile de la începutul poreclei. |
| **Caractere speciale în nume** | Înlocuiește literele stilizate cu litere obișnuite. |
| **Alfabete permise în nume** | Elimină literele din celelalte alfabete sau preia un alt nume al membrului (numele afișat sau numele de utilizator). |

Un membru este redenumit doar după ce regula l-a pus în carantină. Dacă nu se găsește niciun nume corect, primește în schimb [rolul de redenumire](#profile-common).

:::warning
RaidProtect are nevoie de permisiunea **Gestionează poreclele** pentru a redenumi un membru. Fără ea, redenumirea este în pauză, iar ecranul spune asta.
:::

### Reguli de profil aplicate de RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Cu [Premium](/ro/premium), o regulă de profil poate avea propriile roluri exceptate, pe lângă cele ale tuturor regulilor: apasă pe „**Modifică**” lângă „**Cuvinte permise & Excepții**”, pe ecranul regulii. Discord nu poate face asta, așa că RaidProtect aplică singur această regulă, la fel ca pe cele care nu încap în regula de profil din Discord.

Numele membrilor este verificat la sosirea lor și la fiecare schimbare. Un nume refuzat pune membrul în carantină cu [rolul Jail](./sanctions.mdx#jail), iar carantina se ridică de îndată ce numele lui nu mai este problematic. Fără un rol Jail configurat, aceste reguli nu pun pe nimeni în carantină: ecranul semnalează acest lucru.

### Regula de profil a unui administrator {#profile-adopt}

Dacă un administrator sau un alt bot a creat deja regula de profil a serverului, ea ocupă singurul loc: regulile tale nu încap cât timp există (cu Premium, [RaidProtect le aplică](#profile-raidprotect)). Alege-o în „**Adoptă regula…**”: cuvintele și regex-urile ei devin regulile tale, rolurile ei exceptate devin cele ale tuturor regulilor tale de profil, iar originalul este șters la salvare, chiar înainte de crearea celei a RaidProtect.

## 🛡️ Filtrele Discord {#discord}

**Filtrele Discord** sunt cele trei filtre ale AutoMod din Discord, reglate din RaidProtect. Discord le aplică singur: mesajul este blocat înainte de a fi trimis și nimeni nu îl vede.

- **Spam de mențiuni**: blochează un mesaj care menționează prea mulți membri și roluri deodată.
- **Spam**: blochează mesajele pe care Discord le recunoaște drept spam. Discord decide singur ce este spam.
- **Cuvinte semnalate**: blochează cuvintele din listele pe care Discord le ține la zi.

Pentru a le deschide, apasă pe „**Configurează**” lângă „**Filtrele Discord**” în Automod, apoi alege un filtru. Fiecare filtru se activează cu comutatorul lui. Un filtru niciodată reglat pornește dezactivat.

:::warning
RaidProtect are nevoie de permisiunea **Gestionează serverul** pentru a crea și a modifica regulile AutoMod din Discord.
:::

### Spam de mențiuni {#discord-mentions}

- „**Mențiuni pe mesaj**”: alege cel mult 5, 10, 15, 20, 30 sau 50 de mențiuni pe mesaj (20 implicit) sau apasă pe „**Personalizat**” pentru orice număr de la 1 la 50. Fiecare membru și fiecare rol contează o dată.
- „**Detectarea raidurilor de mențiuni**”: Discord detectează și mențiunile trimise în rafală în mai multe mesaje. Este activată implicit.

### Cuvinte semnalate {#discord-words}

- „**Listele Discord**”: bifează listele de blocat: „**Vulgarități**”, „**Conținut sexual**” și „**Insulte și injurii**”. Ultimele două sunt bifate implicit.
- „**Cuvinte permise**”: cuvinte niciodată blocate, chiar dacă sunt într-o listă. Un cuvânt pe linie sau separate prin virgule, cel mult 60 de caractere pe cuvânt și cel mult 1 000 de cuvinte. Jokerii `*` ai Discord sunt acceptați.
- „**Cuvinte permise de RaidProtect**”: cuvinte pe care listele Discord le blochează pe nedrept în limba serverului. Pentru franceză, o listă permite „retard” (care în franceză înseamnă „întârziere”) și toate formele sale. Bifeaz-o în fereastra cuvintelor permise. RaidProtect ține aceste liste la zi: urmează ultima versiune cu [Premium](/ro/premium) sau când apeși pe „**Actualizează regulile**” fără Premium.
- „**Cele mai blocate cuvinte**” <span className="badge-premium">Premium</span>: cele 20 de cuvinte din listele Discord care au blocat cele mai multe mesaje în ultimele 30 de zile. Alege-le în „**Permite**” ca să le adaugi la cuvintele tale permise. RaidProtect păstrează doar cuvântul, niciodată mesajul.

### Setări comune {#discord-common}

Fiecare filtru are propriile setări:

| Setare | Efect |
|---|---|
| „**Excepții**” | Rolurile (cel mult 20) și canalele sau categoriile (cel mult 25) pe care filtrul le lasă să treacă. O categorie acoperă toate canalele ei. Discord nu permite exceptarea unui singur membru. |
| „**Mesaj pentru autor**” | Mesajul pe care Discord îl afișează autorului mesajului blocat. Lasă gol ca să nu afișezi niciunul. |
| „**Canalul alertei**” | Canalul în care Discord postează o alertă cu mesajul blocat. Fără canal, nu există alertă. |
| „**Sancțiune**” | Sancțiunea RaidProtect aplicată când Discord blochează un mesaj: avertisment, timeout (implicit 10 minute), mute, jail, excludere, softban sau ban. „**Niciuna, doar mesajul blocat**” nu sancționează. |

Modificările pleacă spre Discord când salvezi.

### Reguli deja create în Discord {#discord-existing}

Discord acceptă un singur filtru de fiecare tip pe server. Dacă ai reglat deja unul în setările serverului, RaidProtect îl preia cu setările și cu numele lui: îl modifică, nu îl înlocuiește niciodată.

## Întrebări frecvente {#faq}

### Cum blochez linkurile pe serverul meu Discord?

În `/settings` > Protecție > Automod > Linkuri, activează „**Blochează linkurile**”, adaugă [domeniile tale permise](#links-domains) și salvează. Ca să lași linkurile să treacă și să le ștergi doar pe cele periculoase, activează mai degrabă [analiza linkurilor](#links-scan).

### Pot partenerii mei să-și distribuie în continuare invitația?

Da. Adaugă-i în lista albă a filtrului Alte servere sau lasă-i în afara listei negre. Poți și să [ignori canalul](#servers-ignored) în care publici parteneriatele.

### Ce se întâmplă când un membru își scoate tagul refuzat?

Carantina lui este ridicată automat.

### Sunt filtrați și moderatorii?

Nu. Membrii care au permisiunea Gestionează serverul sau Gestionează mesajele nu sunt niciodată vizați de filtrul Alte servere.
