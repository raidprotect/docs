---
title: "DISCON: nivelul de alertă al serverului tău Discord"
heading: "DISCON: nivelul de alertă al serverului tău"
sidebar_label: DISCON
description: "Reglează nivelul de pericol al serverului tău Discord dintr-un clic: DISCON are 5 niveluri care întăresc protecțiile în timpul unui raid, apoi le retrag."
keywords: ["nivel de alertă", "urgență", "server atacat", "mod panică", "pericol"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

În timpul unui [raid](/learn/discord-raid), echipa ta nu are timp să deschidă `/settings` ca să schimbe verificarea Discord, să activeze captcha și să închidă mesajele private una câte una. **DISCON** este nivelul de pericol al serverului tău Discord, după modelul DEFCON: un clic pe panoul lui, și RaidProtect aplică dintr-o dată toate protecțiile nivelului ales. Un al doilea clic ca să cobori, și desface ce activase.

<InBrief>

- <BotIcon name="Alert" />**La ce servește:** să întărești toate protecțiile serverului dintr-un clic, apoi să revii la normal.
- <BotIcon name="Time" />**Implicit:** serverul este la nivelul 5, „Totul e în regulă”.
- <BotIcon name="Settings" />**Unde îl reglezi:** <SettingsPath to={['Protecție', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Cum funcționează? {#working}

- **Cinci niveluri**: de la nivelul 5 (calm) la nivelul 1 (catastrofă). Cu cât nivelul este mai mic, cu atât protecția este mai strictă.
- **Un panou pentru echipă**: un mesaj într-un canal rezervat staffului, cu un buton pentru fiecare nivel. Un clic schimbă nivelul.
- **Efecte calculate pentru serverul tău**: ce face un nivel depinde de configurația ta (captcha configurat sau nu, modul Comunitate, acțiunea Auto RaidMode). Scara afișată în configurare și pe panou descrie exact ce se va întâmpla la tine.
- **O revenire la starea de dinainte**: când cobori, oprim doar ce activase DISCON însuși. Un captcha, o Blocare a mesajelor private sau un mod raid activate de tine manual rămân la locul lor.
- **O schimbare mereu manuală**: nivelul nu se mișcă niciodată singur, echipa ta decide.

## <BotIcon name="Alert" />Cele cinci niveluri {#levels}

| Nivel | Nume | Ce aplicăm |
|---|---|---|
| 🔵 **DISCON 5** | Totul e în regulă | Verificare Discord medie, nimic altceva. Este nivelul implicit. |
| 🟢 **DISCON 4** | Vigilență | [Captcha](./captcha.md) activat, dacă este configurat (canal și rol). Fără captcha, verificarea Discord este ridicată în loc. |
| 🟡 **DISCON 3** | Alertă | Verificare Discord maximă, captcha activat dacă este configurat, [Blocarea mesajelor private](./dm-lock.mdx). Captcha se aplică **tuturor** celor care sosesc. |
| 🔴 **DISCON 2** | Critic | Tot nivelul 3, plus **captcha înghețat**: nimeni nu mai intră. Fără captcha, activăm în loc [modul anti-raid](./raid-mode.md). |
| ⚪ **DISCON 1** | Catastrofă | Tot nivelul 2, plus **blocarea**: `@everyone` nu mai poate scrie, reacționa, vorbi în canalele vocale sau folosi comenzi. |

### Verificarea Discord {#verification}

Fiecare nivel stabilește nivelul de verificare Discord al serverului tău: medie la nivelurile 5 și 4 (ridicată la nivelul 4 dacă captcha nu este configurat), maximă de la nivelul 3 la nivelul 1.

### Captcha la intrare și captcha înghețat {#captcha}

- **Nivelul 4**: activăm captcha dacă este configurat, chiar dacă îl dezactivaseși, fără să atingem canalul sau rolul lui. El urmează atunci setarea ta de [declanșare](./captcha.md#trigger): în modul **Automată**, încă nu se impune nimănui în afara unui raid.
- **Nivelul 3**: captcha se impune tuturor celor care sosesc, indiferent de declanșarea lui (vezi [prioritatea față de declanșatori](#priority)).
- **Nivelurile 2 și 1**: activăm captcha și îl **înghețăm**. Cei care sosesc primesc rolul de verificare și așteaptă: nu pot rezolva proba cât timp serverul rămâne la nivelul 2 sau 1. Când alerta este ridicată, trec de captcha normal, fără să fie nevoie să intre din nou. Când cobori, redăm captcha starea pe care o avea înainte.

### Blocarea mesajelor private {#dm-lock}

Începând cu nivelul 3, activăm [Blocarea mesajelor private](./dm-lock.mdx): prin mesajele private trec înșelătoriile atunci când serverul se închide. Ea cere [modul Comunitate](../guides/community.md) și permisiunea „**Gestionează serverul**” pentru RaidProtect. Fără aceste condiții, nivelul se aplică oricum, iar un avertisment te anunță că blocarea mesajelor private nu a putut fi activată.

### Blocarea de la nivelul 1 {#lockdown}

La nivelul 1, retragem rolului `@everyone` permisiunile de exprimare: trimiterea de mesaje (inclusiv în fire), adăugarea de reacții, crearea de fire, trimiterea de mesaje vocale, atașarea de fișiere, vorbitul în canalele vocale și folosirea comenzilor de aplicație. Ele sunt restabilite identic la coborâre.

## <BotIcon name="Captcha" />Condițiile nivelurilor 2 și 1 {#requirements}

Pentru ca nivelurile 2 și 1 să rețină cu adevărat la intrare pe cei care sosesc, trebuie îndeplinită una dintre aceste două condiții:

- **Un captcha configurat** (canal și rol de verificare): este soluția recomandată. Captcha înghețat îi reține pe toți, apoi îi lasă să intre pe membrii legitimi după ce situația se calmează. [Configurează captcha](./captcha.md#config).
- **Altfel, acțiunea Auto RaidMode pe „Exclude noii sosiți”** <PremiumTag />: fără captcha, activăm modul raid, iar acțiunea lui decide soarta celor care sosesc. Cu acțiunea „**Blochează invitațiile**” (setarea implicită), modul raid deschis de DISCON nu exclude pe nimeni. Reglează-o în [configurarea Auto RaidMode](./raid-mode.md#config).

Blocarea de la nivelul 1 cere și ca RaidProtect să poată modifica rolul `@everyone` (permisiunea „**Gestionează rolurile**”). Dacă nu reușește, un avertisment ți-o semnalează.

## <BotIcon name="Locking" />Ce nu blochează nivelul 1 {#lockdown-leaks}

Blocarea afectează doar rolul `@everyone`. Un membru își păstrează deci dreptul de a scrie dacă o altă sursă i-l oferă:

- **Un rol obținut fără moderator** care are el însuși aceste permisiuni: rolurile întrebărilor din Onboarding-ul Discord, [rolurile automate](./onboarding.md#autorole) ale RaidProtect.
- **O permisiune pe canal** acordată unuia dintre aceste roluri.
- **O permisiune `@everyone` acordată pe un canal** (de exemplu „Trimite mesaje” permis în `#general`).

Configurarea DISCON îți listează aceste accese într-un chenar portocaliu. Pentru a le neutraliza, retrage aceste permisiuni de la rolurile în cauză și lasă-le pentru `@everyone` la nivelul serverului: permisiunea de pe server este de ajuns, iar permisiunea de pe canal devine inutilă.

:::tip
Rolurile echipei tale își pot păstra propriile permisiuni pe canal: asta le permite să continue să modereze în timpul blocării.
:::

## <BotIcon name="Filter" />Prioritate față de declanșatorii automați {#priority}

[Captcha](./captcha.md#trigger) are o setare de declanșare (Automată, Inteligentă, Permanentă). Începând cu **nivelul 3**, DISCON trece înaintea acestei setări: captcha se aplică **tuturor** celor care sosesc, fără evaluare de la caz la caz. DISCON este o decizie a echipei tale: ea are prioritate față de un declanșator automat.

Pentru asta, captcha trebuie să fie [configurat](./captcha.md#config), cu canalul și rolul lui. Dacă este doar dezactivat, îl activăm pe durata alertei. Dacă nu a fost niciodată configurat, DISCON nu îl poate impune: verificarea Discord este întărită și, la nivelurile 2 și 1, [modul raid](./raid-mode.md) preia controlul.

## <BotIcon name="Settings" />Configurează DISCON {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă pe „**Configurează**” lângă „**DISCON**”.
4. Alege canalul panoului (text sau vocal) din selector sau apasă pe „**Creează canalul panoului**”.
5. Opțional ([Premium](/premium)), alege un canal vocal de stare sau apasă pe „**Creează canalul de stare**”.

Sub configurare găsești nivelul curent, cele cinci butoane de nivel și **scara nivelurilor**, care descrie ce va face fiecare nivel pe serverul tău.

<Settings start="discon" />

### Canalul panoului {#panel-channel}

Butoanele panoului nu cer nicio permisiune: **accesul la canal este cel care face rolul de control**. Alege deci un canal rezervat echipei tale.

- Un canal vizibil pentru tot serverul este refuzat: orice membru ar putea schimba acolo nivelul.
- Un canal vocal este potrivit și el: panoul este atunci postat în canalul lui text integrat.
- „**Creează canalul panoului**” creează un canal `#discon` invizibil pentru `@everyone`. Deschide-l apoi rolurilor echipei tale.

### Canal vocal de stare <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

Un canal vocal al cărui nume afișează nivelul curent, vizibil dintr-o privire în lista de canale: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Nimeni nu se poate conecta la el. „**Creează canalul de stare**” îl creează lângă canalul panoului, cu aceleași permisiuni.

Discord limitează redenumirea unui canal la aproximativ 2 ori la fiecare 10 minute. Dacă schimbi nivelul mai repede, numele canalului vocal poate întârzia: te poți baza atunci pe panou.

</PremiumCard>

## <BotIcon name="Display" />Panoul DISCON {#panel}

Panoul este un mesaj postat în canalul ales. Afișează nivelul curent, legenda celor cinci niveluri cu efectele lor pe serverul tău și cinci butoane de nivel. Culoarea lui urmează nivelul curent.

Ca să schimbi nivelul, apasă butonul corespunzător. Dacă nivelul nu poate fi aplicat decât parțial (captcha neconfigurat, modul Comunitate absent, permisiune lipsă), un avertisment, vizibil doar pentru tine, te anunță.

Panoul DISCON este și [locul rezervat al `/display staff`](./display.mdx#staff): poți adăuga acolo blocuri din `/display staff`, dar canalul lui se setează doar din configurarea DISCON.

## <BotIcon name="Logs" />Logurile DISCON {#logs}

Fiecare schimbare de nivel este înscrisă în [logurile serverului](./moderation.mdx#logs), cu membrul care a făcut-o:

- „**Nivelul de pericol** a fost ridicat de la 5 la 3 de @Moderator.”
- „**Nivelul de pericol** a fost coborât de la 3 la 5 de @Moderator.”

## Întrebări frecvente {#faq}

### Cum blochez un întreg server Discord în timpul unui raid?

Trece DISCON la nivelul 1 din panoul lui sau din `/settings`. `@everyone` nu mai poate scrie, reacționa, vorbi în canalele vocale sau folosi comenzi, iar permisiunile sunt restabilite identic când cobori. Ca să închizi doar anumite canale, folosește [`/lock`](./channel-lock.md).

### Ce nivel DISCON să aleg?

Rămâi la nivelul 5 când totul e în regulă și treci la nivelul 4 din vigilență. La nivelul 3, toți cei care sosesc trec de captcha, iar mesajele private sunt închise. La nivelul 2, nimeni nu mai intră, dacă captcha este configurat. Nivelul 1 împiedică în plus `@everyone` să scrie.

### Este DISCON gratuit?

Da, panoul și cele cinci niveluri sunt gratuite. Canalul vocal de stare este rezervat [Premium](/premium), la fel ca acțiunea „**Exclude noii sosiți**” din Auto RaidMode, utilă la nivelurile 2 și 1 dacă nu ai captcha.

### Cine poate schimba nivelul DISCON?

Orice persoană care vede canalul panoului. Butoanele nu verifică nicio permisiune: canalul, rezervat echipei, este cel care servește drept filtru. Administratorii pot schimba nivelul și din `/settings`.

### Se schimbă nivelul DISCON automat în timpul unui raid?

Nu. DISCON este mereu condus de echipa ta. [Auto RaidMode](./raid-mode.md) rămâne protecția automată împotriva valurilor de sosiri.

### Ce se întâmplă când cobor la nivelul 5?

Repunem verificarea medie și desfacem ce activase DISCON: captcha, modul captcha, Blocarea mesajelor private, modul anti-raid și blocarea. Ce activaseși tu înainte de a urca rămâne la locul lui.

### Funcționează nivelul 2 fără captcha?

Da, dar activează atunci modul anti-raid, care exclude pe cei care sosesc doar dacă acțiunea Auto RaidMode este „Exclude noii sosiți”. Pentru ca nivelul 2 să rețină pe toată lumea, configurează captcha.

### De ce pot unii membri să scrie încă la nivelul 1?

Blocarea retrage dreptul de a scrie doar rolului `@everyone`. Un rol primit la sosire sau o permisiune pe canal care dă permisiunea de a scrie o redă totuși. Configurarea DISCON listează aceste accese pentru ca tu să le poți retrage.

### Este canalul vocal de stare obligatoriu?

Nu, este opțional și rezervat Premium. Panoul este de ajuns pentru a conduce și a afișa nivelul.
