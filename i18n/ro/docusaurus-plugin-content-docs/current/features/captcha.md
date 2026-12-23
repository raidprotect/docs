---
title: Captcha (Verificare)
description: "Captcha RaidProtect blochează selfboții și raidurile: fiecare membru nou trebuie să dovedească că este om înainte de a accesa serverul tău Discord."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

**Captcha** RaidProtect îi cere fiecărui membru nou să rezolve un mic puzzle înainte de a accesa serverul tău Discord, ceea ce blochează [selfboții](/ro/learn/self-bot) și [raidurile](/ro/learn/discord-raid), filtrând conturile care nu sunt umane.

Este una dintre cele mai populare funcții RaidProtect și rămâne complet opțională. Tu alegi când o impui: la fiecare sosire, doar în timpul unui raid sau și pentru conturile suspecte.

:::tip De ce un captcha?
Un raid se bazează aproape întotdeauna pe conturi de unică folosință, create în serie, care intră toate în câteva secunde. Un om rezolvă un mic puzzle fără efort; un script nu reușește sau este depistat. Captcha oprește astfel aceste conturi **înainte** să poată scrie un singur mesaj.
:::

## ❓ Cum funcționează captcha {#working}

Captcha se bazează pe un rol **@Neverificat** și un canal **#verificare**. Când un utilizator intră pe serverul tău:
- **Punere în așteptare:** îi dăm rolul **@Neverificat**, care îi limitează accesul doar la canalul **#verificare**. Este menționat acolo, apoi mențiunea este ștearsă: astfel regăsește canalul.
- **Proba:** în canal, apasă butonul „**Verifică**” din mesajul „**Sistem de verificare**” și rezolvă un puzzle în [Activity RaidProtect](#activity), fără să părăsească Discord. Dacă ai ales [tastatura în Discord](#keypad), introduce în schimb un cod afișat într-o imagine.
- **Reușită:** rolul **@Neverificat** este retras, iar membrul accesează serverul. [Rolurile automate](./onboarding.md#autorole) și [mesajul de bun venit](./onboarding.md#welcome-message) pleacă în acel moment.
- **Eșec:** când își epuizează încercările, este exclus, pus în jail sau blocat câteva minute înainte de a putea încerca din nou, în funcție de setarea ta. Fiecare ciclu de încercări epuizat este notat pe membru, chiar dacă părăsește serverul (inclusiv după o încercare ratată): [un al doilea eșec în mai puțin de 24 h](#lock) blochează captcha pentru 24 h.
- **Loguri:** fiecare sosire este notată în canalul de loguri cu data creării contului, la fel ca reușitele, eșecurile și termenele expirate. Logul unei reușite indică proba trecută („**Puzzle din Activity**”, „**Tastatură în Discord**” sau „**Cod introdus**”) și timpul necesar.
- **Diagnostic:** RaidProtect depistează singur problemele de permisiuni, de vizibilitate a canalului în [Onboardingul](../guides/onboarding.md) Discord și scurgerile rolului **@Neverificat**, și îți propune să le remediezi.

Mesajul „**Sistem de verificare**” rămâne pe loc pentru toți cei care sosesc: un singur mesaj, mereu același, și nimeni nu poate scrie în **#verificare**. Butonul său „**Tradu**” îl traduce în limba membrului. Dacă mesajul este șters, RaidProtect îl repostează singur la următoarea sosire, la deschiderea ecranului Captcha sau cu `/display`.

:::info
**Fără excludere implicit.** Un captcha nou nu exclude membrii care nu îl rezolvă: rămân pe server, fără acces, până când sunt verificați. Poți seta un [termen până la excludere](#timeout).
:::
:::warning
**Gestionarea permisiunilor:** permisiunile rolului **@Neverificat** sunt configurate automat de RaidProtect. Poți redenumi rolul și canalul, dar nu le șterge. RaidProtect are nevoie de permisiunile `KICK_MEMBERS` și `MANAGE_ROLES` și trebuie plasat deasupra rolului **@Neverificat**.
:::

### Puzzle-ul din Activity {#activity}

Butonul „**Verifică**” deschide **Activity RaidProtect**: membrul rezolvă un mic puzzle direct în Discord, pe computer ca și pe mobil, în culorile serverului tău și cu linkurile de canal din [Onboardingul](../guides/onboarding.md) tău. Pe un server [Premium](/ro/premium) care are o pictogramă, aceasta se afișează în locul siglei RaidProtect. După verificare, își descoperă acolo [cardul de bun venit](./onboarding.md#welcome-message).

Activity alege la întâmplare una dintre cele două probe ale sale, dintre cele bifate în [Dificultate](#difficulty):

- **Trage piesa:** membrul trage sigla (sau pictograma serverului tău) până la locul ei.
- **Unește punctele:** membrul trasează o linie care unește punctele în ordine (de la 1 la 4, de exemplu), fără să ridice degetul.

În timpul unui raid, sau pentru un membru care tocmai a eșuat, Activity poate servi o probă mai exigentă. Fiecare probă verifică și gestul membrului: un traseu prea perfect, reluat sau produs de un script este depistat, chiar și atunci când piesa ajunge la locul potrivit.

<details>
<summary>Toate cazurile: puzzle ratat, robot, verificare de către echipă, acord refuzat</summary>

- **Puzzle ratat:** fiecare eșec consumă o încercare, iar sancțiunea prevăzută se aplică atunci când încercările sunt epuizate. Activity anunță mai întâi membrul despre rezultat, apoi sancțiunea este aplicată.
- **Reușită:** membrul este verificat când părăsește ecranul de reușită. Dacă apasă „**Verifică**” între timp, validarea sa se aplică imediat, în loc să relanseze Activity.
- **Robot:** un captcha rezolvat de un automat este sancționat imediat, ca la epuizarea încercărilor: excludere, jail sau blocare, în funcție de setarea ta.
- **Verificare de către echipa ta:** în caz de îndoială, membrul rămâne blocat la intrare, fără ca vreun termen să curgă, iar echipa ta primește un raport automat al captcha. Acesta ajunge în canalul [rapoartelor](./reports.md), în lipsa acestuia în [logurile captcha](#logs), iar în lipsa lor în logurile serverului. Odată ce raportul este preluat, propune „**Lasă să intre**”, „**Leagă de alt membru**” (cu [Identity Update](#activity-alts)) și „**Refuză**”, care aplică acțiunea ta de eșec a captcha (excludere, jail sau blocare): meniul sancțiunilor nu apare acolo.
- **Jail după încercări epuizate:** acest jail nu are durată și deschide și un raport de verificare. „**Lasă să intre**” ridică jailul și validează membrul; în caz contrar, sancționează-l.
- **Acord refuzat:** dacă etapa de [consimțământ](#consent) este afișată și membrul refuză verificarea dispozitivului său, suferă acțiunea de eșec ca după încercări epuizate (excludere, jail sau blocare).
- **Ștergerea datelor:** un membru poate cere ștergerea datelor sale de verificare la [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Trece atunci din nou prin captcha, iar sancțiunile sale rămân.

</details>

### Dacă Activity nu se deschide {#fallback}

Pe unele dispozitive, Activity nu pornește. După câteva secunde, membrul primește atunci un buton „**Verifică în browser**”: aceeași verificare se deschide în browserul său, unde se conectează cu Discord. Linkul trece prin proxy-ul Discord, deci RaidProtect nu își vede nici așa adresa IP. Dacă nici pagina nu se deschide, o nouă apăsare pe „**Verifică**” retrimite același link.

### Tastatura în Discord {#keypad}

Unii membri ezită să deschidă o Activity, pe care o iau drept o înșelătorie. Le poți propune în schimb un captcha care rămâne complet în Discord: în selectorul „**Stare**”, alege „**Tastatură în Discord (nerecomandat)**”.

- Butonul „**Verifică**” îi trimite membrului, într-un mesaj efemer, o imagine cu un cod de 5 caractere (cifre și litere de la A la F) și o tastatură de 16 taste, amestecate la fiecare captcha. „**Șterge**” reia introducerea.
- Codul este evaluat odată ce este complet. Un cod greșit costă o încercare, cu aceleași [încercări și aceeași acțiune de eșec](#difficulty) ca puzzle-ul.
- În caz de reușită, membrul vede în cât timp accesează serverul (cam cincisprezece secunde) și poate apăsa „**Primește notificări despre sancțiuni**” pentru a adăuga RaidProtect la contul său: va fi anunțat despre o sancțiune chiar și după ce a părăsit serverul.
- Mesajul „**Sistem de verificare**” rămâne același, iar [testul echipei](#test-mode) servește tastatura: se afișează doar rezultatul, nu se aplică nimic.

:::warning De ce nerecomandat?
Tastatura nu depistează conturile duble, iar un robot o rezolvă mai ușor decât Activity. Ecranul Captcha o amintește sub stare. Păstrează Activity, cu excepția cazului în care membrii tăi o refuză cu adevărat.
:::

Trecerea de la Activity la tastatură, sau invers, păstrează mesajul captcha pe loc. [Consimțământul Activity](#consent) nu se aplică tastaturii: selectorul său dispare de pe ecran.

### Confidențialitate: fără adresă IP {#privacy}

RaidProtect nu preia adresa IP a membrilor care trec prin captcha, iar Activity o arată ea însăși membrului.

- **Verificarea dispozitivului:** pentru a depista automatele și conturile duble, Activity verifică dispozitivul membrului. Ceea ce preluăm servește la recunoașterea unui dispozitiv deja văzut, nu la a afla cine îl folosește. Etapa care informează membrul și îi cere acordul se setează cu [consimțământul](#consent).

<details>
<summary>Ce preia RaidProtect și ce nu preia</summary>

- **În Discord, fără site extern:** Activity se deschide în Discord, iar schimburile sale trec prin proxy-ul Discord, care nu ne transmite adresa IP a membrului. Nu o vedem niciodată, deci nu o putem nici păstra, nici compara. Este valabil și pentru [verificarea în browser](#fallback). Nici botul însuși nu o primește: Discord nu o dă niciunui bot.
- **Echipa ta vede doar rezultatul:** reușită, eșec, verificare sau legătură de conturi duble, niciodată caracteristicile dispozitivului.

</details>

Un membru poate cere ștergerea datelor sale de verificare la [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Pentru a înțelege diferitele moduri de a verifica membrii, citește articolul nostru despre [captcha și verificarea pe Discord](/ro/learn/captcha-discord).

### Conturi duble depistate de captcha <span className="badge-experiment">Experimentare</span> {#activity-alts}

Cu [Identity Update](./alt-accounts.md), Activity depistează și noii sosiți care sunt probabil ținuți de aceeași persoană ca un membru al serverului tău:

<details>
<summary>Legătură sigură, legătură probabilă, legătură neaplicată: ce se întâmplă în fiecare caz</summary>

- **Legătură sigură:** conturile sunt legate automat în [`/alt`](./alt-accounts.md#alt). Logurile captcha o semnalează, cu „**Desparte**” și „**Păstrează legat**” în meniul „...” al contului. Dacă grupul este sancționat, sau dacă [Un singur cont pe persoană](./alt-accounts.md#single-account) reține conturile sale secundare, noul sosit primește sancțiunea grupului sau trece în carantină.
- **Legătură probabilă:** dacă [Un singur cont pe persoană](./alt-accounts.md#single-account) este activ, membrul trece la verificare. „**Leagă de alt membru**” îi leagă în `/alt` și îl lasă să intre; dacă niciun cont nu a fost depistat, o fereastră îți cere să alegi membrul („**Cont deja pe server**”). Altfel, membrul intră, iar echipa ta primește o [alertă de cont dublu](./alt-accounts.md#alerts): fiecare cont probabil are acolo rândul său, cu „**Leagă**” și „**Păstrează nelegat**” în meniul lui „...”. O alegere închide rândul și numește cine a făcut-o; alerta este tratată când toate rândurile ei sunt tratate.
- **Legătură sigură neaplicată:** nimic nu este legat automat dacă un cont din grup face parte din echipa serverului, dacă noul sosit este legat de mai multe grupuri `/alt` sau dacă cele două conturi au deja fiecare grupul lor (două grupuri nu sunt niciodată fuzionate automat). Legătura îți este atunci propusă în același mod.

</details>

Ți se arată doar conturile serverului tău: nu se spune nimic despre celelalte servere. Încrederea de la care echipa este alertată și cea de la care captcha leagă singur se setează în [alertele de cont dublu](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

Depistarea conturilor duble face parte din **Identity Update**, aflat în experimentare: nu este încă disponibil pe toate serverele.

</ExperimentCard>

## 🚪 Cum configurezi captcha? {#config}

Configurarea captcha este simplă și rapidă.

1. Dă [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Captcha**”.
4. Alege canalul în care se vor face captcha-urile sau folosește butonul „**Creează unul pentru mine**”.
5. Apasă „**Activează**”. Rolul **@Neverificat** este creat, iar permisiunile sale sunt setate în toate canalele.

Captcha pornește cu declanșarea **Permanentă**, cu 3 încercări, 30 de secunde pentru a rezolva puzzle-ul și fără termen până la excludere. Apoi ajustezi fiecare setare din ecranul Captcha, ale cărui secțiuni următoare îi urmează ordinea, de sus în jos.

<Settings start="captcha" />

### Stare {#display-mode}

Selectorul „**Stare**” pornește sau oprește captcha:

| Alegere | Efect |
|---|---|
| „**Activat**” | Mesajul „**Sistem de verificare**” este postat în canal, iar cei care sosesc trec prin captcha conform [declanșării](#trigger) sale. |
| „**Tastatură în Discord (nerecomandat)**” | Ca „**Activat**”, dar proba este un cod de introdus pe o [tastatură în Discord](#keypad), fără Activity. |
| „**Dezactivat**” | Nicio verificare: cei care sosesc accesează direct serverul. Configurarea ta este păstrată. |
| „**Șterge**” | Șterge configurarea și rolul de verificare. RaidProtect îți cere o confirmare. |

:::tip
Pentru ca captcha să fie discret în afara raidurilor, setează mai degrabă [declanșarea](#trigger) pe **Automată** decât să îl dezactivezi.
:::

### Declanșare {#trigger}

Selectorul „**Declanșare**” alege când cei care sosesc trec prin captcha:

| Declanșare | Când se aplică captcha |
|---|---|
| **Permanentă**, implicit | La fiecare sosire, fără condiții. |
| **Automată** | Doar în timpul unui raid sau al unui nivel DISCON ridicat. Ceilalți care sosesc intră direct. |
| **Inteligentă** | Ca Automată, plus conturile care par suspecte. |

Cu **Automată**, captcha se impune în timpul unui raid doar dacă [Auto RaidMode](./raid-mode.md#action) este setat pe „**Trimite la captcha**” sau „**Captcha înghețat în timpul raidului**”, și în timpul unei alerte [DISCON](./discon.md) începând cu nivelul 3.

Declanșarea **Inteligentă** evaluează profilul fiecărui nou sosit. Un membru aprobat manual de echipa ta nu este niciodată considerat suspect.

### Canal și rol {#channel}

- **Canal de verificare:** butonul „**Modifică**” schimbă canalul în care este postat mesajul „**Sistem de verificare**”. O pictogramă de alertă apare acolo când canalul are o problemă, vezi [alertele ecranului](#alerts). Același ecran alege și canalul [logurilor captcha](#logs).
- **Rolul membrilor aflați în verificare:** rolul **@Neverificat**, creat la activare. Nu se schimbă din ecran, dar îl poți redenumi în setările serverului.

### Dificultate {#difficulty}

Rândul „**Dificultate**” rezumă aceste setări. Apasă „**Modifică**” alături pentru a le schimba într-o fereastră.

<SettingsModal name="captchaDifficulty" />

| Setare | Valori | Implicit |
|---|---|---|
| „**Încercări**” | de la 1 la 10 încercări | 3 încercări |
| „**Încercări epuizate**” | „**Încercări epuizate: Exclude**”, „**Încercări epuizate: Jail**” sau „**Încercări epuizate: Blochează 10 min**” | Exclude |
| „**Timp de rezolvare**” | Dezactivat, 15, 30 sau 45 de secunde, 1, 2, 3 sau 5 minute: timpul acordat pentru a rezolva puzzle-ul, socotit de la prima probă | 30 de secunde |
| „**Probe propuse**” | „**Puzzle**” (trage piesa până la locul ei) și „**Unește punctele**”, cel puțin una: fiecare probă nouă este aleasă la întâmplare dintre cele bifate. Doar cu Activity | Amândouă |

:::info
Alegerea „**Încercări epuizate: Jail**” îl pune pe membru în [jail](./sanctions.mdx#jail) în loc să îl excludă. Pentru aceasta este nevoie de un Rol de Jail configurat în fila „**Moderare**” > „**Sancțiuni**”. Alegerea „**Încercări epuizate: Blochează 10 min**” îl păstrează pe membru pe server: așteaptă 10 minute, apoi reîncepe cu încercări noi.
:::

:::note
Indiferent de acțiunea aleasă, un al doilea ciclu de încercări epuizat în mai puțin de 24 h blochează captcha pentru 24 h: vezi [blocarea de 24 h](#lock).
:::

:::tip Exemplu de setare
Pentru un server de comunitate deschis tuturor, păstrează declanșarea **Permanentă**, 3 încercări și 30 de secunde, cu „**Încercări epuizate: Blochează 10 min**”: un membru real care greșește încearcă repede din nou, în timp ce un script își pierde vremea. Pentru un server mai închis, în care se intră mai ales pe bază de invitație, preferă declanșarea **Automată**: captcha se impune doar în timpul unui raid sau al unei alerte DISCON ridicate, conform [Auto RaidMode](./raid-mode.md#action).
:::

### Memento pentru neverificați <span className="badge-premium">Premium</span> {#reminder}

Un membru care nu a rezolvat captcha îl uită adesea. Cu [Premium](/ro/premium), RaidProtect îl readuce în atenție: în zilele alese, menționează rolul **@Neverificat** în canalul captcha, apoi șterge mesajul după una-două secunde. Fiecare membru care nu l-a rezolvat primește o notificare care îl readuce la captcha, fără ca în canal să rămână vreo urmă.

Apasă „**Memento**”, lângă rândul „**Memento pentru neverificați**”, pentru a-l seta într-o fereastră:

| Setare | Valori |
|---|---|
| „**Frecvență**” | „**În fiecare zi**” sau una din 2 până la 7 zile |
| „**Interval, în fusul orar al serverului**” | un interval de 3 ore, de la „**Între orele 0 și 3**” la „**Între orele 21 și 0**” |
| „**Cu excepția acestor zile**” | zilele săptămânii în care mementoul nu pleacă, de exemplu weekendul |

Ora de trimitere se schimbă în fiecare zi în interiorul intervalului, conform [fusului orar al serverului](./transparency.md#recap-schedule). Nu se trimite nimic dacă niciun membru nu are rolul **@Neverificat**. Dacă RaidProtect nu poate scrie în canalul captcha, rândul „**Memento pentru neverificați**” afișează o alertă și numește permisiunile care lipsesc.

### Blocare de 24 h la al doilea eșec {#lock}

Fiecare ciclu de încercări epuizat este notat pe membru, chiar dacă părăsește serverul după aceea; un membru care pleacă după o încercare ratată este numărat și el. Un **al doilea eșec în mai puțin de 24 h** blochează captcha pentru 24 h: membrul nu mai poate reîncerca, nici dacă iese și revine pe server.

- Cu acțiunea „**Blocare**”, blocarea este prelungită până la sfârșitul acestei blocări, iar logul de eșec o indică.
- O reușită la captcha șterge blocarea.
- Nu ai nimic de setat: blocarea se aplică fiecărui server care folosește captcha și privește doar acel server.

### Termen până la excludere {#timeout}

Selectorul „**Termen până la excludere**” propune „**Dezactivat**” (implicit), 5, 15 sau 30 de minute, 1 oră sau o „**Valoare personalizată**” de la 30 de secunde la 1 oră, până la 24 de ore cu [Premium](/ro/premium). Acest termen este socotit de la sosirea membrului: dacă nu este verificat la timp, suferă acțiunea ta de eșec (excludere, jail sau blocare). Termenul rezistă unei reporniri a botului.

:::warning
Cu termenul dezactivat, conturile neverificate rămân pe server și pot scrie în mesaje private membrilor tăi. Setează un termen sau blochează mesajele private cu [Blocarea mesajelor private](./dm-lock.mdx). Peste 15 minute, ecranul îți cere și să activezi Blocarea mesajelor private: pe tot acest termen, conturile neverificate rămân pe server.
:::

:::tip Ce termen să alegi?
Un termen de 15 până la 30 de minute îi lasă unui membru real timp să revină pe Discord și să treacă prin captcha, evacuând totodată conturile care nu vor mai reveni niciodată.
:::

### Consimțământul Activity {#consent}

Înainte de puzzle, Activity poate afișa o etapă care informează membrul despre datele preluate și îi cere acordul. Selectorul „**Consimțământul Activity**” alege cui i se afișează:

| Alegere | Cui i se afișează etapa |
|---|---|
| „**Membrii din SEE**”, implicit | Membrilor din Spațiul Economic European și celor a căror țară este necunoscută, tratați ca membri din SEE. |
| „**Toată lumea**” | Tuturor membrilor, indiferent de țara lor. |

Un membru care refuză suferă acțiunea ta de eșec, ca după încercări epuizate.

### Loguri {#logs}

Dacă serverul tău este popular, logurile legate de captcha pot aglomera canalul tău principal de loguri. Pentru a le trimite într-un alt canal, apasă „**Modifică**” lângă canalul de verificare, apoi alege unul în „**Logurile captcha**”, sub acest canal. Fără un canal ales, ajung în canalul de loguri al serverului. Găsești această setare și în fila „**Utilitare**” > „**Logurile RaidProtect**”, pe rândul „**Captcha**”.

Canalul captcha nu poate primi loguri, fiindcă membrii neverificați au acces la el: RaidProtect refuză să îl aleagă drept canal de loguri și refuză un canal care primește loguri drept canal captcha.

### Alertele ecranului Captcha {#alerts}

Ecranul Captcha afișează casete atunci când ceva împiedică verificarea să funcționeze bine:

<details>
<summary>Cele patru alerte posibile și cum le rezolvi</summary>

- **Canal invizibil la sosire:** canalul de verificare nu se află în niciun canal implicit al Onboardingului Discord. Apasă „**Mută în** _categorie_” sau „**Creează o categorie nouă**” pentru ca noi să remediem, sau urmează [ghidul Onboardingului](../guides/onboarding.md).
- **Scurgeri ale rolului @Neverificat:** roluri acordate de Onboardingul Discord în același timp cu **@Neverificat** ocolesc verificarea, rolul **@Neverificat** are permisiuni, **@everyone** are permisiunea `ADMINISTRATOR` sau canale rămân vizibile membrilor aflați în verificare (sau în jail). Butonul „**Remediază**” închide canalele în cauză. Dacă este intenționat, „**Marchează ca OK**” păstrează alerta stinsă, ca excepțiile [auditului](./audit.md#ignore).
- **Nivel de verificare Ridicat:** acest nivel Discord îi face pe membri să aștepte 10 minute înainte de a putea scrie. Captcha filtrează deja intrarea: nivelul recomandat cu captcha este **Mediu**.
- **Permisiuni lipsă:** RaidProtect are nevoie de `KICK_MEMBERS` și `MANAGE_ROLES`.

</details>

După ce ai rezolvat problema, apasă „**Reîmprospătează**”.

### Testează captcha {#test-mode}

Nu e nimic de activat: un membru al echipei tale deja verificat (proprietarul sau un membru cu permisiunea **Administrator** sau **Gestionează serverul**) poate oricând să apese „**Verifică**” pentru a reface captcha. Încercările și timpul de rezolvare se aplică ca pentru un nou sosit. Nu se aplică nimic: logul captcha („**Test al echipei**”) spune ce s-ar fi făcut.

Butonul „**Testează captcha**”, din partea de sus a ecranului Captcha, deschide și el Activity în același mod (aceeași permisiune necesară), inclusiv înainte de a fi ales un canal de verificare.

## ✨ Funcții suplimentare {#additional-features}

### Rol automat {#autorole}

Rolul automat nu se mai setează în captcha: s-a alăturat [Rolurilor automate](./onboarding.md#autorole) din fila „**Sosiri**”, care acceptă mai multe roluri. Vechea ta setare a fost preluată acolo automat. Când captcha este activ, aceste roluri sunt acordate după reușita captcha.

:::tip Acordă rolul de membru după verificare
Pune în rolurile automate pe cel care îți deschide canalele: este acordat doar la reușita captcha, deci un cont care nu a fost verificat nu îți vede canalele, dacă acestea sunt rezervate acelui rol.
:::

### Retrimite un membru la captcha {#reverify}

Un cont ți se pare suspect după sosire sau a fost verificat înainte să activezi captcha? Retrimite-l la captcha:

- cu comanda ```/reverify (member) [reason]```;
- sau cu clic dreapta pe membru: **Aplicații** → **Trimite la captcha**.

Membrul pierde rolurile, primește **@Neverificat** și reface verificarea ca un nou sosit. Dacă o trece, rolurile îi sunt redate. Dacă eșuează, se aplică regula ta de eșec (excludere, jail sau blocare), precum și [termenul până la excludere](#timeout). Retrimiterea este înregistrată în cazierul său ca o sancțiune „**Retrimitere la captcha**”.

Este nevoie de permisiunea **Pune membri în timeout**, iar RaidProtect are nevoie de **Gestionează rolurile** și **Exclude membri**. Retrimiterea este refuzată pentru proprietarul serverului, pentru un membru al cărui cel mai înalt rol este la nivelul tău sau deasupra, pentru un membru deja în verificare și pentru un membru aflat în jail: ridică mai întâi jailul, altfel reușita captcha i-ar reda accesul pe care jailul i-l retrage.

### Bypass captcha {#bypass}

Folosește comanda: ```/bypass captcha [user]```

Înlocuiește `[user]` cu [ID-ul](../guides/id.mdx) dorit; acesta va avea 10 minute pentru a intra pe server fără să fie nevoit să rezolve captcha. Dacă utilizatorul este deja prezent, captcha va fi rezolvat automat. Poți folosi comanda și fără a specifica un utilizator, pentru a afla lista actuală a utilizatorilor cu bypass.

:::tip Pentru cine să o folosești?
Pentru o persoană de încredere care trebuie să intre fără să aștepte: un partener, un invitat, un moderator pe care tocmai l-ai recrutat. Anunț-o să intre în cele 10 minute care urmează comenzii.
:::

## 🤝 Captcha și anti-raid, mai bine împreună {#raid}

Captcha lucrează cu celelalte protecții ale sosirilor:
- **[Auto RaidMode](./raid-mode.md#action):** cu acțiunea „**Trimite la captcha**”, cei care sosesc într-un val trec prin captcha în loc să fie excluși. Cu „**Captcha înghețat în timpul raidului**”, aceștia așteaptă în fața captcha și îl trec după val.
- **[Vârstă minimă a contului](./onboarding.md#minage):** acțiunea „**Reține la intrare**” blochează un cont prea recent pe un captcha pe care îl va putea rezolva doar după ce atinge vârsta cerută.
- **[DISCON](./discon.md#captcha):** începând cu nivelul 4, captcha este activat dacă este configurat, chiar dacă îl dezactivaseși. Începând cu nivelul 3, se impune tuturor celor care sosesc, indiferent de declanșarea sa.

## Întrebări frecvente {#faq}

### Cât timp ai la dispoziție pentru a rezolva captcha?

Membrul are implicit 3 încercări (de la 1 la 10) și implicit 30 de secunde pentru a rezolva puzzle-ul (poate fi dezactivat, până la 5 minute), socotite de la prima probă. Implicit nu se aplică niciun termen de excludere, dar poți seta unul de până la 1 oră (24 de ore cu [Premium](/ro/premium)).

### Ce se întâmplă dacă un membru eșuează la captcha?

Când își epuizează încercările, este exclus de pe server sau, dacă ai ales astfel, pus în jail ori blocat 10 minute înainte de a putea încerca din nou. Fiecare ciclu epuizat este notat pe membru, chiar dacă părăsește serverul, după o încercare ratată ca la epuizarea încercărilor: dacă eșuează a doua oară în mai puțin de 24 h, captcha este blocat 24 h și nu mai poate reîncerca, nici dacă iese și revine. O reușită șterge blocarea. Vezi [blocarea de 24 h](#lock).

### Membrii neverificați sunt excluși automat?

Nu pe un captcha nou: termenul până la excludere este dezactivat implicit. Membrii neverificați rămân pe server, fără acces la canale. Setează un termen până la excludere sau blochează mesajele private ale serverului, pentru a-i împiedica să scrie în privat membrilor tăi. Cu Premium, [memento-ul pentru neverificați](#reminder) le amintește să se verifice.

### Ce faci dacă un membru nu poate deschide Activity?

Primește un link pentru a face aceeași verificare în browserul său, conectându-se cu Discord. Vezi [Dacă Activity nu se deschide](#fallback).

### Membrii mei refuză să deschidă Activity, ce faci?

Treci starea captcha pe „**Tastatură în Discord (nerecomandat)**”: proba devine un cod de introdus pe o tastatură, fără să părăsești Discord. Tastatura este mai puțin sigură decât Activity și nu depistează conturile duble. Vezi [Tastatura în Discord](#keypad).

### Se poate activa captcha doar în timpul unui raid?

Da. Setează declanșarea pe **Automată** și acțiunea Auto RaidMode pe „**Trimite la captcha**” sau „**Captcha înghețat în timpul raidului**”. În restul timpului, cei care sosesc intră direct.

### Trebuie activată comunitatea Discord pentru a folosi captcha?

Nu, captcha funcționează fără comunitate. Dacă aceasta este activată, verifică dacă canalul de verificare face parte din canalele implicite ale [Onboardingului](../guides/onboarding.md).

### Se poate scuti un membru de captcha?

Da, cu comanda `/bypass captcha [user]`. Membrul are 10 minute pentru a intra fără să rezolve captcha, iar dacă este deja prezent, captcha este rezolvat automat.

### Se pot redenumi rolul @Neverificat și canalul #verificare?

Da, le poți redenumi liber. Nu le șterge, deoarece RaidProtect are nevoie de ele pentru ca captcha să funcționeze și le configurează automat permisiunile.
