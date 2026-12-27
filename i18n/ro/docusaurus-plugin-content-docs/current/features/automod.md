---
title: "AutoMod Discord: blochează linkuri, cuvinte și imagini"
heading: "AutoMod: filtrează linkuri, cuvinte și imagini"
sidebar_label: Automod
description: "Blochează linkurile, cuvintele interzise, invitațiile și imaginile de înșelătorie de pe serverul tău Discord, cu AutoMod reglat din RaidProtect."
keywords: ["înjurături", "cuvinte urâte", "cuvinte interzise", "filtru", "blocare cuvânt", "blocare linkuri", "reclame", "invitații Discord", "anti-link"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un link de [înșelătorie](/learn/discord-scams), o insultă sau o invitație către alt server pot fi postate la orice oră, chiar și când niciun moderator nu e de față. **Automod** din RaidProtect șterge singur aceste conținuturi, cu filtrele lui și cu cele din **AutoMod-ul Discord**, adunate pe același ecran. Fiecare filtru are propria sancțiune pentru autorul mesajului.

<InBrief>

- <BotIcon name="Filter" />**La ce folosește:** blochează linkurile, fișierele, cuvintele, invitațiile și poreclele pe care nu le vrei.
- <BotIcon name="ScamLens" />**Implicit:** filtrul [Imagini](#images) este activ. Le activezi pe celelalte după nevoie.
- <BotIcon name="Settings" />**Unde îl reglezi:** <SettingsPath to={['Protecție', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Cum funcționează Automod? {#working}

Două instrumente au aproape același nume:

- **AutoMod-ul Discord** este integrat în Discord. Blochează mesajul **înainte de trimitere**: nimeni nu îl vede. RaidProtect îi creează și îi reglează regulile în locul tău.
- **Automod-ul RaidProtect** este ecranul care adună toate filtrele. Pentru cele pe care Discord nu le oferă, RaidProtect citește mesajul și îl șterge **imediat după trimitere**.

Iată filtrele, în ordinea în care le afișează ecranul:

| Filtru | Ce vizează | Cine îl aplică |
| --- | --- | --- |
| [Imagini](#images) | Imaginile de înșelătorie cunoscute | RaidProtect |
| [Fișiere](#files) | Extensiile refuzate, precum `.exe` | RaidProtect |
| [Linkuri](#links) | Toate linkurile sau doar cele periculoase | Discord pentru blocare, RaidProtect pentru analiză |
| [Mesaje](#rules) | Cuvintele, regex-urile și regulile gata făcute | Discord, iar RaidProtect cu <PremiumTag /> |
| [Alte servere](#servers) | Invitațiile, mesajele redirecționate și tagurile de server | RaidProtect, sau Discord dacă toate invitațiile sunt refuzate |
| [Profilurile membrilor](#profile) | Poreclele care pun probleme | Discord, iar RaidProtect cu <PremiumTag /> |
| [Filtrele Discord](#discord) | Spamul, spamul de mențiuni și cuvintele semnalate | Discord |

## <BotIcon name="Settings" />Configurează Automod {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă pe „**Configurează**” lângă „**Automod**”.
4. Apasă pe „**Configurează**” lângă filtrul pe care vrei să-l reglezi.

<Settings start="automod" />

Cât timp un filtru este dezactivat, partea de jos a ecranului lui îți amintește: „**Filtrul este dezactivat**: regulile de mai sus nu se aplică”, cu un buton „**Activează**”. Dacă părăsești ecranul unui filtru pe care l-ai modificat fără să-l activezi, RaidProtect îți propune să-l activezi înainte să pleci („**Lasă dezactivat**” este preselectat).

## <BotIcon name="ScamLens" />Imagini de înșelătorie {#images}

Filtrul **Imagini** este **activ implicit**, fără nicio configurare.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images" title="ScamLens: imagini de înșelătorie">

ScamLens șterge imaginile de înșelătorie cunoscute (înșelătorii cu cripto, giveaway-uri false, false promoții de cazinouri) și îi sancționează autorul. Descoperă cum funcționează, alegerea sancțiunii și catalogul de imagini.

</FeatureCard>

## <BotIcon name="Rules" />Extensii de fișiere {#files}

Filtrul **Extensii de fișiere** șterge fișierele cu extensie refuzată. Poți bloca anumite extensii (listă neagră) sau le poți permite doar pe unele (listă albă), pe tot serverul sau canal cu canal.

- Echipa ta (permisiunile **Gestionează serverul** sau **Gestionează mesajele**) nu este vizată niciodată.
- Contează și fișierele dintr-un mesaj redirecționat.
- Un fir urmează regulile canalului său.

### Configurare {#files-config}

<SettingsPath to={['Protecție', 'Automod', 'Fișiere']} />

1. Activează filtrul cu comutatorul din dreapta sus.
2. La „**Tot serverul**”, alege un mod: „**Dezactivat**”, „**Listă neagră**” sau „**Listă albă**”.
3. Bifează **grupuri**: Executabile, Imagini, Videoclipuri, Audio, Arhive, Documente.
4. Dacă e nevoie, scrie și alte extensii separate prin virgule, de exemplu `exe, msi`. Punctul este opțional.

O regulă acceptă cel mult 50 de extensii libere, pe lângă grupuri.

<Settings start="files" />

:::warning
O listă albă fără nicio extensie nu acceptă niciun fișier: orice fișier trimis este șters.
:::

### Reguli pe canal și pe categorie {#files-channels}

Selectorul „**Adaugă, modifică sau scoate un canal**” face totul:

- **Adaugă o regulă**: alege „**Adaugă un canal**”, apoi un canal, un fir sau o categorie. O regulă de categorie se aplică tuturor canalelor ei.
- **Modifică o regulă**: alege un canal deja reglat.
- **Scoate o regulă**: alege modul „**Șterge**”.

Regulile se adună: o extensie pe care nicio regulă nu o numește trece prin toate regulile. Dacă mai multe reguli numesc aceeași extensie, decide **cea mai precisă**: canalul, apoi categoria, apoi serverul. De exemplu, un `.exe` permis într-un canal trece în ciuda listei negre a serverului.

| | Gratuit | <PremiumTag /> |
|---|---|---|
| **Reguli pe canal** | 1 (primul canal setat) | 20 de canale sau categorii |
| **Regulă de categorie** | Nu | Da |

Fără Premium, regulile în plus sunt păstrate, dar inactive.

### Fișiere corupte {#files-disguised}

Un fișier redenumit ca să pară o imagine sau un videoclip (un `.exe` redenumit `.png`) este recunoscut: Discord nu îl poate citi ca pe o imagine adevărată.

O listă albă îl refuză mereu. Opțiunea „**Refuză mereu fișierele corupte**” îl șterge și în toate canalele, chiar și fără listă albă.

### Sancțiune {#files-sanction}

Fiecare fișier refuzat este șters împreună cu mesajul lui. În „**Sancțiunea mesajelor șterse**”, alege în plus o sancțiune pentru autorul lui sau „**Doar mesajul este șters**”. Sancțiunea se aplică cel mult o dată pe minut și pe membru.

Fiecare mesaj șters este notat în [logurile tale de moderare](./moderation.mdx#logs), cu fișierul, canalul și extensia în cauză. Sancțiunile apar în [istoricul sancțiunilor](./sanctions.mdx) cu motivul „Fișier cu extensie refuzată”.

### Excepții {#files-ignored}

În partea de jos a ecranului, apasă pe „**Modifică**” lângă „**Excepții**” pentru a alege rolurile și membrii ale căror fișiere trec mereu, cel mult 25 pentru fiecare selector. Pentru un canal, dă-i mai bine [propria regulă](#files-channels).

## <BotIcon name="Search" />Linkuri {#links}

Ecranul **Linkuri** adună tot ce ține de linkurile postate în mesaje. Sunt două moduri:

- **[Blochează linkurile](#links-block)**: toate linkurile sunt refuzate, în afară de cele pe care le permiți.
- **[Analizează linkurile](#links-scan)**: linkurile trec, iar RaidProtect le șterge doar pe cele care pun probleme.

Le poți activa pe amândouă: analiza verifică atunci ce lasă blocarea să treacă (roluri și canale exceptate, domenii permise). O singură listă de [domenii permise](#links-domains) se aplică pentru ambele.

<SettingsPath to={['Protecție', 'Automod', 'Linkuri']} />

<Settings start="links" />

### Blochează linkurile {#links-block}

Discord refuză orice mesaj care conține un link, înainte de trimitere, în afară de cele către [domeniile tale permise](#links-domains) și [site-urile de GIF-uri](#links-gifs).

Este [regula gata făcută](#rules-catalog) „**Linkuri**” de la Mesaje: are aceleași setări (excepții, mesaj pentru autor, sancțiune) și pleacă spre Discord când apeși pe „**Salvează**”.

#### GIF {#links-gifs}

Un GIF ales din Discord este de fapt un link. De aceea, regula lasă să treacă **Tenor**, **Klipy**, **Giphy** și **Imgur**. Ca să blochezi unul dintre aceste site-uri, debifează-l în „**Site-uri de GIF-uri și imagini permise**”, apoi salvează.

### Analiza linkurilor {#links-scan}

RaidProtect urmărește fiecare link postat până la destinație, chiar dacă este scurtat sau scris fără `https://`, și îl compară cu liste de site-uri rău intenționate. Mesajele modificate sunt și ele verificate. Analiza este dezactivată implicit.

<SettingsPath to={['Protecție', 'Automod', 'Linkuri', 'Analiza linkurilor']} />

1. Activează analiza cu comutatorul din dreapta sus.
2. În „**Linkuri șterse**”, bifează ce șterge RaidProtect.
3. În „**Acțiune**”, alege ce se întâmplă mai departe.

<Settings start="linkScan" />

| Tip de link | Ce conține | La început |
| --- | --- | --- |
| **Linkuri periculoase** | Phishing, înșelătorii, viruși sau IP loggere, care înregistrează adresa IP a membrilor. | Șterse |
| **Linkuri suspecte** | Imită un site cunoscut sau redirecționează în mod anormal. Fără dovadă: site-ul poate fi onest. | Semnalate |
| **Site-uri pentru adulți** | Pornografie și conținut erotic. | Trec |
| **Site-uri șocante (gore)** | Violență reală, răni. | Trec |
| **Jocuri de noroc** <PremiumTag /> | Cazinouri și pariuri online. | Trec |
| **Site-uri de întâlniri** <PremiumTag /> | Tinder, Badoo, Meetic și alte site-uri de întâlniri. | Trec |
| **Piraterie** <PremiumTag /> | Filme, seriale, jocuri și programe distribuite ilegal. | Trec |
| **Linkuri scurtate și redirecționări** <PremiumTag /> | bit.ly și altele, sau un link care duce la alt site. | Trec |

- Un link periculos sau suspect pe care îl **debifezi** rămâne semnalat echipei tale.
- Site-urile pentru adulți și cele șocante rămân permise în **canalele 18+**.
- Un **link scurtat** este mereu urmărit: dacă duce la un site periculos, este tratat ca un link periculos, fără Premium.

### Acțiune {#links-action}

Acțiunea se aplică tuturor linkurilor bifate:

- „**Doar mesajul șters**”: mesajul dispare, fără sancțiune.
- „**Șterge și trimite o alertă**”: mesajul dispare, iar echipa ta alege sancțiunea din [alertă](#links-alerts).
- **O sancțiune**: mesajul dispare, iar autorul este sancționat automat, cu durata aleasă de tine. Un membru primește cel mult o sancțiune pe minut.

Autorul unui mesaj șters este anunțat în canal printr-un mesaj scurt, șters după 8 secunde. Îl poți dezactiva în „**Alerte**”.

### Alerte {#links-alerts}

Fiecare alertă este un [raport](./reports.md): arată linkul, adresa către care duce și motivul. Echipa ta o preia, apoi poate:

- alege o sancțiune;
- șterge mesajul cu „**Șterge mesajul**” (permisiunea **Gestionează mesajele**);
- lasă site-ul să treacă pe viitor cu „**Permite acest domeniu**” (permisiunea **Gestionează serverul**).

Alertele ajung în [canalul tău de rapoarte](./reports.md#config-channel) sau în logurile tale de moderare, dacă nu ai unul. Apasă pe „**Modifică**” lângă „**Alerte**” pentru a alege alt canal, rolul de menționat sau pentru a nu menționa pe nimeni. Se trimite cel mult o mențiune la fiecare 5 minute.

### Domenii permise {#links-domains}

Aceeași listă se aplică pentru blocare și pentru analiză, subdomeniile incluse. Scrie domeniile ca `exemplu.ro`, câte unul pe linie sau separate prin virgule. Fiecare modificare se aplică imediat.

Analiza nu șterge niciodată un domeniu permis, dar rămâne atentă:

- dacă apare într-o listă de site-uri rău intenționate, primești o alertă;
- dacă redirecționează către alt site, se verifică destinația.

**Limite:** 25 de domenii, 100 cu <PremiumTag />.

### Invitații {#links-invites}

Invitațiile Discord se reglează la [Alte servere](#servers), iar ecranul Linkuri amintește ce se întâmplă cu ele. Când „**Blochează linkurile**” este activ:

- dacă Alte servere le sortează cu o listă, blocarea le lasă să treacă și listele tale decid;
- altfel, sunt blocate la fel ca celelalte linkuri.

Opțiunea „**Blochează și invitațiile**”, din regula Linkuri, le refuză pe toate, chiar și pe cele pe care listele tale le acceptă.

### Testează un link {#links-test}

În josul ecranului de analiză, apasă pe „**Testează un link**” și lipește adresa: RaidProtect o urmărește și îți spune ce ar face cu ea, fără să șteargă nimic.

### Excepții {#links-ignored}

În mod implicit, analiza nu verifică nici echipa ta (permisiunile **Gestionează serverul** sau **Gestionează mesajele**), nici boții. În „**Excepții**” poți:

- să îi incluzi, cu excepția proprietarului serverului;
- să alegi canale, roluri și membri ale căror linkuri trec mereu.

Un bot nu este niciodată sancționat, doar mesajul lui este șters.

### Setări avansate <span className="badge-premium">Premium</span> {#links-advanced}

Cu <PremiumTag />, fiecare tip de link are propria acțiune: semnalează, șterge, șterge și alertează sau șterge și sancționează. Alegi și temele permise în canalele 18+.

## <BotIcon name="Custom" />Mesaje {#rules}

Regulile **Mesaje** blochează cuvinte, regex-uri (tipare de text) sau [regulile gata făcute](#rules-catalog) ale RaidProtect. Ca [Filtrele Discord](#discord), trec prin AutoMod-ul Discord: mesajul este blocat înainte de a fi trimis.

Discord acceptă doar **6 reguli de cuvinte pe server**. RaidProtect le adună pe toate ale tale, până la **25 de reguli**. „**Loc la Discord**” arată câte din cele 6 sunt folosite, inclusiv cele ale altor administratori sau ale altor boți. Cu <PremiumTag />, RaidProtect [le aplică el însuși](#rules-raidprotect) pe cele care nu încap acolo.

<SettingsPath to={['Protecție', 'Automod', 'Mesaje']} />

<Settings start="contentRules" />

### Adaugă o regulă {#rules-add}

Alege tipul de regulă din meniul „**Adaugă o regulă…**”:

| Tip | Ce blochează regula |
| --- | --- |
| **Listă de cuvinte** | Mesajele care conțin unul dintre cuvinte sau expresii, câte una pe linie. |
| **Regex** | Mesajele în care unul dintre regex-uri găsește o porțiune, un regex pe linie. Rezervat celor obișnuiți cu ele: un regex scris greșit blochează mesaje obișnuite. |
| **Mențiuni** | Mențiunile de membri și de roluri scrise într-un mesaj: toate, în afară de cele alese, sau doar cele alese. |
| **Regulă gata făcută** | Vezi [Reguli gata făcute](#rules-catalog). |

- **Jokeri:** `cuvânt*` blochează ce începe cu „cuvânt”, `*cuvânt*` tot ce îl conține.
- **Cuvinte și regex-uri împreună:** o regulă de cuvinte poate primi și regex-uri, și invers. Ecranul ei are o linie „**Cuvinte blocate**” și o linie „**Regex**”, iar regula blochează mesajul de îndată ce una dintre ele găsește ceva.
- **Mențiuni:** ping-ul unui răspuns trece mereu, iar `@everyone` și `@here` nu sunt vizate.
- **Exemplu:** este recomandat un mesaj de blocat, pentru [verificări](#rules-checks).

Peste 25 de reguli pentru mesaje, șterge una ca să adaugi alta.

<details>
<summary>Limitele regulilor și sintaxa regex-urilor</summary>

| Element | Limită |
| --- | --- |
| **Cuvinte blocate** | 1 000 pe regulă, cel mult 60 de caractere fiecare |
| **Regex** | 10 pe regulă, cel mult 260 de caractere fiecare |
| **Membrii și rolurile unei reguli Mențiuni** | 25 de membri și 25 de roluri |
| **Cuvinte permise** | 100 pe regulă, cel mult 60 de caractere fiecare |
| **Excepții** | 25 de roluri și 25 de canale sau categorii |
| **Exemple** | 10 mesaje de blocat și 10 de lăsat să treacă |

Regex-urile se scriu în dialectul Discord (Rust): fără aserțiuni înainte sau înapoi și fără referințe înapoi. Încearcă-le mai întâi pe [regex101](https://regex101.com/?flavor=rust). Un regex pe care Discord l-ar refuza este semnalat înainte de salvare, cu porțiunea în cauză.

</details>

### Reguli gata făcute {#rules-catalog}

RaidProtect scrie și întreține aceste reguli pentru tine:

| Regulă | Ce blochează |
| --- | --- |
| **Emoji native** | Emoji-urile Unicode (😀, 🎉…), inclusiv steagurile. Emoji-urile personalizate ale serverelor trec, la fel ca cele pe care le adaugi în „**Emoji permise**”. |
| **Alfabete permise** | Mesajele scrise cu alt alfabet decât cele alese (latin, chirilic, grec, ebraic, arab, coreean, japonez, chinezesc, thailandez, indian). Cifrele, punctuația și emoji-urile trec mereu. |
| **Zalgo** | Textul încărcat cu accente suprapuse, care se revarsă peste mesajele vecine. |
| **Caractere invizibile** | Spațiile invizibile folosite pentru a ocoli filtrele sau pentru a trimite mesaje goale. |
| **Linkuri** | Mesajele care conțin un link, inclusiv linkurile mascate și linkurile scrise fără `https://` către cele mai folosite extensii de domeniu ale înșelătoriilor (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Invitații** | Toate invitațiile Discord, în afară de adresa personalizată a serverului tău. |
| **Formatare** | Formatarea aleasă: titluri mari, text mic, citate, liste, blocuri de cod, spoilere, linkuri mascate. |

Două dintre aceste reguli se activează și în altă parte în Automod:

- **Linkuri**, de pe ecranul [Linkuri](#links-block). Urmează [domeniile tale permise](#links-domains) și lasă să treacă [GIF-urile](#links-gifs), dacă nu debifezi site-ul lor.
- **Invitații**, cu modul „**Toate refuzate**” de la [Alte servere](#servers-working).

Când o regulă are o versiune nouă, linia ei „**Versiune**” o spune. Fără Premium, apasă pe „**Actualizează**”. Cu <PremiumTag />, trece singură la ultima versiune.

### Setările unei reguli {#rules-settings}

Apasă pe o regulă în „**Modifică o regulă…**” pentru a regla:

| Setare | Efect |
| --- | --- |
| „**Cuvinte permise & Excepții**” | Cuvintele, rolurile și canalele pe care regula le lasă să treacă. |
| „**Nume, mesaj și motiv**” | Numele regulii, mesajul afișat autorului mesajului blocat în locul celui de la Discord și motivul atașat sancțiunilor. |
| „**Sancțiune**” | Sancțiunea RaidProtect aplicată când regula blochează un mesaj. O regulă nouă începe cu un timeout de 10 minute. „**Niciuna, doar mesajul blocat**” nu sancționează. |
| „**Exemple**” | Mesaje pe care regula trebuie să le blocheze și altele, apropiate, pe care trebuie să le lase să treacă. Când un mesaj de lăsat să treacă este blocat, ecranul citează cuvântul sau regex-ul în cauză. |

- **Cuvinte permise:** nu declanșează niciodată regula, chiar dacă conțin un cuvânt blocat. Jokerii `*` sunt acceptați. Regulile Zalgo, Caractere invizibile și Formatare nu au.
- **Excepții:** alege roluri și canale sau categorii, cel mult 25 din fiecare. O categorie acoperă toate canalele ei. Un membru singur nu poate fi exceptat. Discord acceptă 20 de roluri pe regulă: peste această limită, regula trebuie [aplicată de RaidProtect](#rules-raidprotect).
- **Mesaj propriu unei reguli:** îi costă una dintre cele 6 reguli ale Discord, partajată doar cu regulile care au același mesaj.
- **Mai multe reguli pe același mesaj:** se aplică cea mai grea sancțiune.

### Cum afli unde se aplică o regulă {#rules-placement}

Sub descrierea regulii, o linie spune asta:

- „**Discord, regula „Mesaje”**”: Discord o aplică.
- „**RaidProtect**”: RaidProtect o aplică, cu <PremiumTag />.
- „**Neaplicată**”, cu motivul: cele 6 reguli ale Discord sunt pline, prea multe excepții sau un tipar pe care Discord nu știe să îl citească.

Când cele 6 reguli ale Discord sunt pline, locurile merg la cele mai vechi reguli. Fără Premium, lista semnalează asta: dezactivează o regulă care poate aștepta, iar locul ei revine următoarei la salvare.

### Reguli aplicate de RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

O regulă care nu încape la Discord este aplicată de RaidProtect, cu aceleași cuvinte, aceleași excepții și aceeași sancțiune. Se întâmplă când:

- cele 6 reguli de cuvinte ale Discord sunt pline;
- regula exceptează mai mult de 20 de roluri;
- Discord nu știe să citească tiparul ei;
- o [regulă de profil](#profile-raidprotect) are propriile excepții sau regula de profil a serverului aparține unui administrator ori altui bot.

Discord blochează un mesaj înainte de trimitere. RaidProtect, în schimb, îl șterge imediat după și verifică și mesajele modificate. Membrii care au permisiunea **Administrator** sau **Gestionează serverul** nu sunt vizați niciodată, la fel ca la Discord.

„**Buget de execuție**”, în capul listei, arată partea deja folosită de aceste reguli. O regulă care l-ar depăși este refuzată: ușurează-o sau dezactivează alta. Dacă o regulă devine prea grea de verificat, RaidProtect o oprește, iar ecranul ei spune asta: modifică-i tiparul ca să o repornești.

Dacă serverul pierde Premium, aceste reguli sunt păstrate, dar nu mai sunt aplicate.

</PremiumCard>

### Verificări înainte de salvare {#rules-checks}

Înainte de salvare, RaidProtect testează fiecare regulă:

- **Pe exemplele tale**, la fiecare modificare: ea trebuie să blocheze mesajele de blocat și să le lase pe celelalte să treacă.
- **Pe mesaje și porecle obișnuite**, în mai multe limbi. Dacă ar bloca o parte notabilă din ele, RaidProtect te avertizează cu exemple și refuză salvarea peste o anumită limită.
- **Față de celelalte reguli**: o regulă care ar bloca toate mesajele sau care există deja în dublu este refuzată.

O regulă de corectat împiedică salvarea: ecranul spune care și de ce.

### Salvează {#rules-save}

Modificările tale rămân în așteptare până apeși pe „**Salvează**”: ele pleacă atunci spre Discord dintr-o dată. „**Renunță la modificări**” revine la ultima versiune salvată. Ecranul Automod amintește modificările nesalvate, cu cine le-a făcut.

:::warning
RaidProtect are nevoie de permisiunea **Gestionează serverul** pentru a-și crea regulile AutoMod și de **Pune membri în timeout** pentru a aplica timeout-urile.
:::

### Regulile altor administratori {#rules-adopt}

RaidProtect nu modifică regulile de cuvinte create de un administrator sau de alt bot. Ele sunt listate în „**Regulile altor administratori**”.

Alege una în „**Adoptă o regulă…**” ca să o gestionezi din RaidProtect: devine o singură regulă, cu cuvintele, regex-urile, excepțiile și mesajul ei, iar originala este ștearsă după crearea regulilor RaidProtect.

Dacă o regulă adoptată nu găsește loc la Discord, ecranul te avertizează că originala va fi ștearsă fără a fi înlocuită: fă-i loc sau scoate-o ca să păstrezi originala.

## <BotIcon name="Invite" />Alte servere {#servers}

Filtrul **Alte servere** controlează tot ce trimite către alte servere Discord: **invitațiile**, **mesajele redirecționate**, **linkurile de canal** și **linkurile de eveniment**, precum și **tagurile de server** afișate de membrii tăi. Blochează reclama făcută fără acord, precum și serverele concurente sau rău intenționate, fără să le afecteze pe ale partenerilor tăi.

### Cum funcționează? {#servers-working}

Trei comportamente se reglează separat:

| Comportament | Ce se întâmplă dacă este refuzat |
|---|---|
| **Invitație** | Mesajul care conține invitația este șters. |
| **Mesaj redirecționat sau link de canal** | Mesajul redirecționat de pe acel server, sau care conține un link către unul dintre canalele sau evenimentele lui, este șters. |
| **Tag de server afișat** | Membrul este pus în **carantină** cu [rolul Jail](./sanctions.mdx#jail). Carantina este ridicată imediat ce își scoate tagul. |

Fiecare urmează unul dintre aceste moduri:

| Mod | Efect |
|---|---|
| „**Dezactivat**” | Nimic nu este filtrat. |
| „**Listă neagră**” | Serverele din listă sunt refuzate, celelalte trec. |
| „**Listă albă**” | Doar serverele din listă trec, toate celelalte sunt refuzate. |
| „**Toate refuzate**”, doar pentru invitații | Discord refuză orice invitație înainte de trimitere, fără să țină cont de listele tale. Este [regula gata făcută](#rules-catalog) „**Invitații**”. |

**Ce se citește.** Linkurile de invitație `ptb.` și `canary.` contează și ele. Invitațiile ascunse într-un embed, o componentă sau un mesaj redirecționat sunt citite, ca și mesajele modificate după trimitere.

**Ce trece mereu.** Propriul tău server, prin oricare dintre invitațiile lui, precum și invitațiile și tagurile serverelor RaidProtect. Echipa ta (permisiunile **Gestionează serverul** sau **Gestionează mesajele**) nu este niciodată vizată.

### Configurare {#servers-config}

<SettingsPath to={['Protecție', 'Automod', 'Alte servere']} />

Activează filtrul cu comutatorul din dreapta sus, apoi alege un mod pentru fiecare comportament.

<Settings start="serverRefs" />

:::tip
Pentru a permite doar invitațiile partenerilor tăi, setează „**Invitație**” pe „**Listă albă**” și adaugă-i pe partenerii tăi în lista albă. O listă albă goală refuză toate invitațiile către alte servere.
:::

### Liste de servere {#servers-lists}

<SettingsPath to={['Protecție', 'Automod', 'Alte servere', 'Liste']} />

Acest ecran adună, de sus în jos, lista neagră și cele două [comutatoare](#servers-switches) ale ei, lista albă și cele două comutatoare ale ei, apoi [invitațiile de prieteni și de grup](#servers-private). Fiecare listă are selectorul ei, „**Listă neagră**” și „**Listă albă**”, cu numărul de servere pe care le conține.

1. În selectorul listei, alege „**Adaugă servere**”.
2. Lipește una sau mai multe invitații încă valide (de ex. `discord.gg/exemplu`), separate prin virgule, spații sau rânduri noi.

RaidProtect citește de acolo numele și identificatorul fiecărui server. Un identificator singur nu este acceptat. O invitație invalidă sau expirată este semnalată fără să le blocheze pe celelalte. Un server deja prezent în cealaltă listă trece în lista aceasta.

Ca să scoți servere, selectează-le în selectorul listei lor.

**Limite:** 25 de servere pe listă, 50 pe listă cu <PremiumTag />. Un al doilea selector arată restul listei peste 25 de servere. Fără Premium, este estompat și anunță cele 25 de locuri în plus. Un server care revine la gratuit își păstrează intrările.

#### Comutatoarele listelor {#servers-switches}

Patru comutatoare completează listele fără să ocupe loc în ele. Fiecare se citește ca o intrare a listei lui: „**Include**” o adaugă, „**Scoate**” o elimină.

| Comutator | Listă | Efect asupra invitațiilor |
|---|---|---|
| „**Servere 18+**” | Neagră | Le refuză pe cele către un server pe care Discord îl marchează 18+. |
| „**Servere cu mai puțin de 1 000 de membri**” | Neagră | Le refuză pe cele către serverele mici. |
| „**Servere verificate**” | Albă | Le acceptă pe cele către un server verificat de Discord (mărci, editori, creatori) și serverele oficiale Discord, precum Discord Town Hall și Discord Developers. |
| „**Servere cu mai mult de 10 000 de membri**” | Albă | Le acceptă pe cele către serverele mari. |

Comutatoarele listei negre contează doar dacă „**Invitație**” este pe listă neagră, iar cele ale listei albe doar dacă este pe listă albă. Un comutator fără efect o spune sub numele lui.

Mesajele redirecționate, linkurile de canal și tagurile poartă doar identificatorul serverului: pragurile de membri și 18+ nu le privesc. Serverele verificate, în schimb, se aplică și celorlalte comportamente reglate pe listă albă.

Cu <PremiumTag />, cele două praguri de membri se personalizează: butonul „**Configurează**” înlocuiește „**Include**” și deschide o fereastră în care bifezi comutatorul și scrii numărul de membri (până la 1 000 000). Lăsat gol, pragul revine la valoarea implicită, 1 000 pentru serverele mici și 10 000 pentru cele mari.

#### Invitații de prieteni și de grup <span className="badge-premium">Premium</span> {#servers-private}

O invitație de prieten sau de grup privat nu duce la niciun server. În josul ecranului cu liste, selectorul „**Invitații de prieteni și de grup**” le reglează separat, de îndată ce modul „**Invitație**” nu este pe „**Dezactivat**”:

- „**Urmează lista**” *(implicit)*: trec în lista neagră și sunt șterse în lista albă.
- „**Mereu permise**”: acceptate, indiferent de listă.
- „**Mereu șterse**”: șterse, indiferent de listă.

Fără Premium, ele urmează mereu lista.

### Sancțiune {#servers-sanction}

Fiecare mesaj refuzat este șters. În „**Sancțiunea mesajelor șterse**”, alege în plus o sancțiune pentru autorul lui sau „**Doar mesajul este șters**”. Pentru un timeout, un jail sau un ban, alege și durata.

Sancțiunea se aplică cel mult o dată pe minut și pe membru: un membru care lipește mai multe invitații la rând este sancționat o singură dată.

Dacă [AutoMod-ul Discord](./anti-spam.mdx#automod) a blocat deja mesajul, nu mai este nimic de șters: aplicăm sancțiunea noastră doar dacă este mai gravă decât cea a Discord.

### Excepții {#servers-ignored}

Ecranul „**Excepții**” adună ce filtrul lasă mereu să treacă, cel mult 25 pentru fiecare selector. Mesajele vizate nu sunt nici șterse, nici sancționate:

- „**Canale și categorii ignorate**”: toate mesajele din aceste canale, din firele lor și din canalele acestor categorii. De exemplu, canalul tău de parteneriate. Pot fi alese și canalele de anunțuri și forumurile.
- „**Roluri ignorate**”: toate mesajele unui membru care are unul dintre aceste roluri.
- „**Membri ignorați**”: toate mesajele acestor membri. Util pentru un membru al echipei tale care postează invitațiile partenerilor fără să aibă permisiunea Gestionează mesajele.

Controlul **tagului de server** afișat rămâne activ în canalele ignorate: el vizează membrul, nu canalul în care scrie.

### Loguri {#servers-logs}

Fiecare sancțiune și fiecare carantină sunt notate în [logurile tale de moderare](./moderation.mdx#logs), cu serverul și canalul în cauză. Un mesaj șters fără sancțiune („**Doar mesajul este șters**”) este notat și el.

Sancțiunile apar în [istoricul sancțiunilor](./sanctions.mdx), cu unul dintre aceste motive:

- „Invitație către un server refuzată”;
- „Invitație de prieten sau de grup refuzată” <PremiumTag />;
- „Mesaj redirecționat, link de canal sau de eveniment al unui server refuzat”;
- „Tag de server refuzat”.

## <BotIcon name="User" />Profilurile membrilor {#profile}

Regulile **Profilurile membrilor** depistează numele care pun probleme: simboluri pentru a urca în capul listei de membri, litere stilizate, alte alfabete sau cuvinte și regex-uri alese de tine.

Membrul este **pus în carantină de Discord**: cât timp numele lui se potrivește, nu mai poate scrie, reacționa sau intra pe un canal vocal. Carantina se ridică de îndată ce își schimbă numele.

Discord acceptă doar **o regulă de profil pe server**, cu cel mult 10 regex-uri și 1 000 de cuvinte. RaidProtect le adună acolo pe toate ale tale, până la **10 reguli**: „**Regula de profil de la Discord**” arată locul folosit. Cu <PremiumTag />, RaidProtect [le aplică el însuși](#profile-raidprotect) pe cele care nu încap acolo.

<SettingsPath to={['Protecție', 'Automod', 'Profilurile membrilor']} />

<Settings start="profileRules" />

### Adaugă o regulă {#profile-add}

Alege tipul de regulă din meniul „**Adaugă o regulă…**”:

| Tip | Ce depistează regula |
| --- | --- |
| **Listă de cuvinte** | Numele care conțin unul dintre cuvinte. Aceleași limite și aceiași jokeri ca pentru [mesaje](#rules-add). |
| **Regex** | Numele în care unul dintre regex-uri găsește o porțiune. Cel mult 10, în dialectul Discord. |
| **Hoisting** | Numele care încep cu un simbol (`!`, `.`, `(`…) pentru a urca în capul listei de membri. |
| **Caractere speciale în nume** | Numele cu litere stilizate (𝓐, Ⓐ, Ａ, ᴀ), care scapă de căutare și de filtre. |
| **Alfabete permise în nume** | Numele scrise într-un alt alfabet decât cele alese (latin, chirilic, grec, ebraic, arab, coreean, japonez, chinez, thailandez, indian). Cifrele, punctuația și emoji-urile trec mereu. |

Ultimele trei sunt reguli gata făcute, întreținute de RaidProtect ca cele pentru [mesaje](#rules-catalog).

### Roluri exceptate și rol de redenumire {#profile-common}

Două setări se aplică tuturor regulilor tale de profil. Se aleg în capul ecranului „**Profilurile membrilor**”:

| Setare | Efect |
| --- | --- |
| „**Roluri exceptate**” | Membrii lor nu sunt niciodată puși în carantină din cauza numelui. Cel mult 20 de roluri. |
| „**Rol de redenumire**” | Dat membrilor puși în carantină și retras de îndată ce numele lor este corectat. Cu permisiunea **Schimbă porecla**, își pot corecta singuri numele. „**Creează unul pentru mine**” creează un rol care are doar această permisiune. |

:::warning
Pentru a da rolul de redenumire, RaidProtect are nevoie de permisiunea **Gestionează rolurile**, iar rolul lui trebuie să fie plasat deasupra rolului de redenumire. Un rol care are permisiuni de moderare sau este gestionat de o integrare nu este dat niciodată. Ecranul te avertizează dacă există o problemă.
:::

### Setările unei reguli {#profile-settings}

Apasă pe o regulă în „**Modifică o regulă…**” pentru a-i regla numele, motivul, cuvintele permise și, pentru o regulă de cuvinte sau de regex-uri, exemplele.

O regulă de cuvinte sau de regex-uri poate pune și o „**Sancțiune în plus**” față de carantină, cu motivul regulii. „**Niciuna, doar carantina**” nu sancționează. Regulile gata făcute pun în carantină, fără sancțiune.

Regulile de profil trec prin aceleași [verificări](#rules-checks) și aceeași [salvare](#rules-save) ca regulile pentru mesaje.

### Redenumire automată <span className="badge-premium">Premium</span> {#profile-rename}

Cu <PremiumTag />, RaidProtect poate corecta singur porecla unui membru pus în carantină, ceea ce ridică carantina. Comutatorul „**Redenumire automată**” se află pe ecranul fiecăreia dintre cele trei reguli gata făcute:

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

Cu <PremiumTag />, o regulă de profil poate avea propriile roluri exceptate, pe lângă cele ale tuturor regulilor: apasă pe „**Modifică**” lângă „**Cuvinte permise & Excepții**”, pe ecranul regulii. Discord nu poate face asta, deci RaidProtect aplică el însuși această regulă, ca pe cele care nu încap în regula de profil a Discord.

Numele membrilor este verificat la sosirea lor și la fiecare schimbare. Un nume refuzat pune membrul în carantină cu [rolul Jail](./sanctions.mdx#jail), iar carantina se ridică de îndată ce numele lui nu mai pune probleme. Fără rol Jail configurat, aceste reguli nu pun pe nimeni în carantină: ecranul o semnalează.

### Regula de profil a unui administrator {#profile-adopt}

Dacă un administrator sau alt bot a creat deja regula de profil a serverului, ea ocupă singurul loc: regulile tale nu încap acolo cât timp există. Cu <PremiumTag />, [RaidProtect le aplică](#profile-raidprotect) oricum.

Ca s-o preiei, alege-o în „**Adoptă regula…**”:

- cuvintele și regex-urile ei devin regulile tale;
- rolurile ei exceptate devin cele ale tuturor regulilor tale de profil;
- originala este ștearsă la salvare, chiar înainte de crearea celei a RaidProtect.

## <BotIcon name="Discord" />Filtrele Discord {#discord}

**Filtrele Discord** sunt cele trei filtre ale AutoMod din Discord, reglate din RaidProtect. Discord le aplică singur: mesajul este blocat înainte de a fi trimis și nimeni nu îl vede.

- **Spam de mențiuni**: blochează un mesaj care menționează prea mulți membri și roluri deodată.
- **Spam**: blochează mesajele pe care Discord le recunoaște drept spam. Discord decide singur ce este spam.
- **Cuvinte semnalate**: blochează cuvintele din listele pe care Discord le ține la zi.

<SettingsPath to={['Protecție', 'Automod', 'Filtrele Discord']} />

Alege un filtru, apoi activează-l cu comutatorul lui. Un filtru niciodată reglat pornește dezactivat. RaidProtect are nevoie de permisiunea **Gestionează serverul** ca să creeze și să modifice regulile AutoMod ale Discord.

### Spam de mențiuni {#discord-mentions}

- „**Mențiuni pe mesaj**”: alege cel mult 5, 10, 15, 20, 30 sau 50 de mențiuni pe mesaj (20 implicit) sau apasă pe „**Personalizat**” pentru orice număr de la 1 la 50. Fiecare membru și fiecare rol contează o dată.
- „**Detectarea raidurilor de mențiuni**”: Discord detectează și mențiunile trimise în rafală în mai multe mesaje. Este activată implicit.

### Cuvinte semnalate {#discord-words}

- „**Listele Discord**”: bifează listele de blocat: „**Vulgarități**”, „**Conținut sexual**” și „**Insulte și injurii**”. Ultimele două sunt bifate implicit.
- „**Cuvinte permise**”: cuvinte niciodată blocate, chiar dacă sunt într-o listă. Un cuvânt pe linie sau separate prin virgule, cel mult 60 de caractere pe cuvânt și cel mult 1 000 de cuvinte. Jokerii `*` ai Discord sunt acceptați.
- „**Cele mai blocate cuvinte**” <PremiumTag />: cele 20 de cuvinte din listele Discord care au blocat cele mai multe mesaje în ultimele 30 de zile. Alege-le în „**Permite**” ca să le adaugi la cuvintele tale permise. RaidProtect păstrează doar cuvântul, niciodată mesajul.

#### Cuvinte permise de RaidProtect {#discord-allowed-words}

Listele Discord blochează din greșeală anumite cuvinte în limba serverului. Opțiunea „**Cuvinte permise de RaidProtect**” le lasă să treacă: în franceză, o listă permite „retard” și toate formele lui. Bifeaz-o în fereastra cuvintelor permise.

RaidProtect ține aceste liste la zi: urmează ultima versiune cu <PremiumTag />, sau când apeși pe „**Actualizează regulile**” fără Premium.

### Setări comune {#discord-common}

Fiecare filtru are propriile setări:

| Setare | Efect |
|---|---|
| „**Excepții**” | Rolurile (cel mult 20) și canalele sau categoriile (cel mult 25) pe care filtrul le lasă să treacă. O categorie acoperă toate canalele ei. Discord nu permite exceptarea unui singur membru. |
| „**Mesaj pentru autor**” | Mesajul pe care Discord îl afișează autorului mesajului blocat. Lasă gol ca să nu afișezi niciunul. |
| „**Canalul alertei**” | Canalul în care Discord postează o alertă cu mesajul blocat. Fără canal, nu există alertă. |
| „**Sancțiune**” | Sancțiunea RaidProtect aplicată când Discord blochează un mesaj: avertisment, timeout (implicit 10 minute), jail, excludere, softban sau ban. „**Niciuna, doar mesajul blocat**” nu sancționează. |

Modificările pleacă spre Discord când salvezi.

### Reguli deja create în Discord {#discord-existing}

Discord acceptă un singur filtru de fiecare tip pe server. Dacă ai reglat deja unul în setările serverului, RaidProtect îl preia cu setările și cu numele lui: îl modifică, nu îl înlocuiește niciodată.

## Întrebări frecvente {#faq}

### Cum blochez linkurile pe serverul meu Discord?

În `/settings` > Protecție > Automod > Linkuri, activează „**Blochează linkurile**”, adaugă [domeniile tale permise](#links-domains) și salvează. Ca să lași linkurile să treacă și să le ștergi doar pe cele periculoase, activează mai degrabă [analiza linkurilor](#links-scan).

### Cum interzic cuvinte pe Discord?

În `/settings` > Protecție > Automod > Mesaje, adaugă o regulă „**Listă de cuvinte**”, scrie un cuvânt pe linie și salvează. Discord blochează atunci mesajul înainte de trimitere. Pentru insulte și conținut sexual, poți activa și listele gata făcute ale Discord în [Cuvinte semnalate](#discord-words).

### Cum blochez invitațiile către alte servere Discord?

Activează filtrul [Alte servere](#servers) și setează „**Invitație**” pe „**Toate refuzate**”: Discord refuză atunci orice invitație înainte de trimitere. Ca să lași să treacă anumite servere, alege „**Listă albă**” și adaugă-le în listă.

### Care este diferența dintre AutoMod-ul Discord și Automod-ul RaidProtect?

AutoMod-ul Discord este integrat în Discord și blochează un mesaj înainte de trimitere. Automod-ul RaidProtect reglează aceste filtre pentru tine și le adaugă pe ale lui: imagini de înșelătorie, extensii de fișiere, analiza linkurilor și sortarea invitațiilor. RaidProtect șterge atunci mesajul imediat după trimitere.

### De ce nu blochează AutoMod-ul un mesaj?

Discord nu vizează niciodată membrii care au permisiunea Administrator sau Gestionează serverul: testează cu un cont fără aceste permisiuni. Verifică apoi că ai apăsat pe „**Salvează**”, că rolul sau canalul nu este în excepții și că regula nu este marcată „[**Neaplicată**](#rules-placement)”.

### Este Automod-ul RaidProtect gratuit?

Da, toate filtrele se folosesc gratuit. [Premium](/premium) adaugă mai ales limite mai mari (domenii, servere, reguli pe canal), alte tipuri de linkuri de șters, redenumirea automată și regulile care nu încap la Discord.

### Pot partenerii mei să își partajeze în continuare invitația?

Da. Adaugă-i în lista albă a filtrului Alte servere sau lasă-i în afara listei negre. Poți și să [ignori canalul](#servers-ignored) în care publici parteneriatele.

### Ce se întâmplă când un membru scoate tagul refuzat?

Carantina lui este ridicată automat.

### Sunt moderatorii filtrați?

Nu. Membrii care au permisiunea Gestionează serverul sau Gestionează mesajele nu sunt niciodată vizați de filtrul Alte servere.
