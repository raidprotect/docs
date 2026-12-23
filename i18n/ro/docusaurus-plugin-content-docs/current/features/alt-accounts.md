---
title: Conturi duble
description: "Conturile duble din RaidProtect leagă conturile aceleiași persoane pe serverul tău Discord: banul unuia se aplică și celorlalte, fără ocolire."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Conturile duble** permit echipei tale să declare că mai multe conturi Discord aparțin aceleiași persoane. [Sancțiunile](./sanctions.mdx) unuia se extind atunci la celelalte: un membru cu ban nu mai revine cu un al doilea cont pentru a ocoli sancțiunea.

<ExperimentCard title="Identity Update">

Conturile duble fac parte din **Identity Update**, aflat în experimentare și deja disponibil în beta.

</ExperimentCard>

## ❓ Cum funcționează? {#working}

- **Un grup pe persoană**: un grup adună conturile pe care echipa ta le consideră o singură persoană. Grupurile sunt proprii serverului tău: nimic nu este partajat cu alte servere.
- **Sancțiuni partajate** ([Premium](/ro/premium)): banul, excluderea, mute-ul, jail-ul și timeout-ul se extind la celelalte conturi ale grupului, în funcție de [modul](#modes) pe care îl alegi pentru fiecare sancțiune. Sancțiunea rămâne pe numele contului vizat, iar celelalte primesc statutul ei. Ea nu se extinde niciodată la conturile care moderează serverul (administrare, gestionarea serverului, ban, excludere sau timeout pentru membri), la proprietar sau la boți. Fără Premium, conturile se leagă și se consultă, dar nicio sancțiune nu se extinde: logul sancțiunii citează atunci celelalte conturi ale membrului.
- **Ridicare comună**: ridicarea sancțiunii unuia dintre conturi, oricare ar fi el, o ridică pentru toate, cu sau fără Premium.
- **Căutare grupată**: [căutarea sancțiunilor](./sanctions.mdx#search) unui cont le arată și pe cele ale celorlalte conturi din grup.
- **AutoMod-ul Discord**: timeouturile și mute-urile aplicate de AutoMod-ul Discord se extind și ele la conturile legate.
- **Depistate de captcha**: [Activity-ul captcha](./captcha.md#activity-alts) poate lega singur două conturi sigur aparținând aceleiași persoane sau [poate alerta echipa ta](#alerts) în cazul unei legături probabile. Se bazează pe dispozitiv, [niciodată pe adresa IP](#ip).
- **Loguri**: legăturile, scoaterile și schimbările de cont principal sunt înregistrate în [logurile de moderare](./moderation.mdx#logs). Logul unei sancțiuni citează conturile legate cu numele lor de utilizator și, în format embed, are un buton „**Conturi legate**” care deschide panoul `/alt` al membrului sancționat.

**Limite:** niciuna pentru numărul de conturi dintr-un grup sau pentru numărul de grupuri. O sancțiune se extinde la **10 conturi legate** deodată: următoarele sunt sancționate la următorul lor mesaj sau la sosire, iar butonul de sub sancțiune le sancționează imediat.

## 🔗 Leagă conturi cu /alt {#alt}

Folosește comanda: ```/alt [user] [other]```

- Fără opțiuni: afișează lista grupurilor de conturi legate ale serverului. Butonul „**Leagă conturi**” leagă acolo doi membri ai serverului sau două conturi absente de pe server, prin identificatorii lor.
- Cu `[user]`: afișează grupul acelui cont sau doar acel cont, dacă nu este legat de niciun altul. Fiecare cont apare acolo cu starea lui (cu ban pe server, pe server, nu este pe server, în carantină), contul principal fiind primul.
- Cu `[user]` și `[other]`: leagă direct cele două conturi, declarate ca aceeași persoană.

Dacă unul dintre conturile grupului are deja ban ([Premium](/ro/premium)), conturile legate împart același ban: RaidProtect îți propune să „**Dă ban și celorlalte**”, să „**Ridică banul**” contului cu ban pentru toate sau să decizi „**Mai târziu**”.

Înlocuiește `[user]` și `[other]` cu mențiunea sau [identificatorul](../guides/id.mdx) conturilor dorite. Boții nu pot fi legați.

Din panoul unui grup:

- „**Leagă un membru**” adaugă un cont în grup: un membru al serverului sau identificatorul Discord al unui cont absent de pe server.
- Fiecare cont are meniul lui „...”: „**Cont principal**” îl face contul care rămâne când [Un singur cont pe persoană](#single-account) este activ, „**Deschide /alt-ul lui**” îi afișează panoul, iar „**Scoate din grup**” rupe legătura. Un cont scos nu mai este tratat ca aceeași persoană, dar dacă a primit ban împreună cu grupul, banul rămâne.

Conturile legate ale unui membru le găsești și în [vizualizarea de moderare `/modview`](./moderation.mdx#modview), cu butonul „**Gestionează**”.

:::info
Comanda `/alt` și butoanele ei cer permisiunea **Interzice accesul membrilor**.
:::

## 🛠️ Configurarea conturilor duble {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă pe „**Configurează**” lângă „**Conturi duble**”.

<Settings start="alts" />

Ecranul se deschide cu setarea gratuită [Un singur cont pe persoană](#single-account), apoi urmează sancțiunile conturilor legate, marcate Premium acolo unde sunt.

### Sancțiunile conturilor legate <span className="badge-premium">Premium</span> {#modes}

Pentru fiecare sancțiune, alege cum se extinde la grup:

1. Pe ecranul Conturi duble, apasă pe „**Modifică**” lângă „**Sancțiunile conturilor legate**”.
2. În fereastră, alege un mod pentru fiecare sancțiune.

Selectorul „**Setează tot pe…**” de pe ecran aplică același mod tuturor sancțiunilor deodată.

<SettingsModal name="altsModes" />

| Mod | Efect | Sancțiuni vizate |
|---|---|---|
| „**Imediat**” *(implicit)* | Ban: toate conturile legate primesc ban imediat, prezente sau nu. Excludere: conturile legate aflate pe server sunt excluse și ele. Mute, jail și timeout: conturile prezente sunt sancționate imediat, celelalte la sosire. | Toate |
| „**Prezente imediat, celelalte la sosire**” | Conturile prezente primesc ban imediat, iar cele absente îl primesc dacă intră pe server în timpul banului. | Ban |
| „**Capcană**” | Doar contul vizat este sancționat. Un alt cont din grup care sosește sau scrie în timpul sancțiunii este considerat o ocolire și primește [sancțiunea de ocolire](#evasion). | Toate, în afară de excludere |
| „**Dezactivat**” | Sancțiunea vizează doar contul ales. | Toate |

### Sancțiune de grup {#group-sanction}

Când o sancțiune se extinde la mai multe conturi, ea apare în istoric ([`/sanctions`](./sanctions.mdx#search), `/modview`) ca **o singură sancțiune de grup** (de exemplu „**Ban de grup**”), care enumeră conturile vizate („**Conturi**”) cu starea fiecăruia. Fiecare cont își păstrează propriul rând, marcat „Face parte din sancțiunea de grup”. Anularea, ștergerea sau modificarea (motiv, durată) sancțiunii de grup acționează asupra tuturor conturilor deodată. Un cont vede doar propriul rând în `/my-sanctions`.

### Sancțiune de ocolire {#evasion}

Sancțiunea de ocolire se aplică unui cont legat prins în modul „**Capcană**”: el sosește pe server sau scrie pe el în timpul sancțiunii grupului său.

1. Pe ecranul Conturi duble, apasă pe „**Modifică**” lângă „**Sancțiune de ocolire**”.
2. În fereastră, alege „**Sancțiune**” și, dacă este nevoie, „**Durată**”.

<SettingsModal name="altsEvasion" />

- „**Restul sancțiunii**” *(implicit)*: contul împarte sancțiunea grupului până la sfârșitul ei, fără o sancțiune pe numele lui.
- **O sancțiune** (Ban, Excludere, Mute, Jail sau Timeout): ea este aplicată pe numele lui, cu durata ei proprie, și apoi este valabilă pentru tot grupul. Un mute sau un jail revine dacă contul părăsește serverul și apoi intră din nou. Lasă durata goală pentru o sancțiune permanentă (ex.: `1h`, `3d`, `2w`).

:::info
Un timeout cere întotdeauna o durată, de cel mult 28 de zile. Mute-ul și jail-ul cer ca [rolul](./sanctions.mdx#config) lor să fie configurat.
:::

### Un singur cont pe persoană {#single-account}

Cu această setare, gratuită ca și depistarea prin captcha, doar **contul principal** al fiecărui grup circulă pe server. Celelalte conturi sunt puse în **carantină** cu [rolul de jail](./sanctions.mdx#jail) (sancțiunea „**Carantină**” în istoric). Ele ies singure din carantină dacă devin contul principal sau dacă sunt scoase din grup.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă pe „**Configurează**” lângă „**Conturi duble**”.
4. Apasă pe „**Activează**” lângă „**Un singur cont pe persoană**”.

:::info
Această setare cere un [rol Jail](./sanctions.mdx#jail). Dacă nu există niciunul, o fereastră îți propune „**Activează și configurează jailul**”: setarea este activată, iar conturile secundare sunt puse în carantină de îndată ce rolul există.
:::

Pentru a schimba contul principal al unui grup, folosește `/alt` cu unul dintre conturi, apoi selectorul „**Modifică un cont din grup**”.

RaidProtect reține dacă o legătură vine de la echipa ta sau de la bot ([captcha](./captcha.md#activity-alts)). Confirmarea manuală a unei legături puse de bot o transformă într-o legătură a echipei tale, iar o legătură pusă de echipa ta nu mai devine niciodată o legătură a botului.

### Alerte de cont dublu {#alerts}

La captcha, o persoană care sosește și care este probabil legată de un membru al serverului tău alertează echipa, care leagă sau nu. O legătură pusă din oficiu nu alertează. Un membru pe care îl sancționezi și pentru care RaidProtect cunoaște conturi duble probabile îți este semnalat și el, în confirmarea sancțiunii sau printr-o alertă „**Cont dublu probabil: … (membru sancționat)**”.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă pe „**Configurează**” lângă „**Conturi duble**”.
4. Pe rândul „**Alerte de cont dublu**”, apasă pe „**Praguri**” sau pe „**Canal și rol**”. Rezumatul rândului descrie fiecare prag și numește canalul și rolul.

**Praguri:**

| Setare | Valori | Implicit |
|---|---|---|
| „**Prag de alertă**” | „**Niciodată**” (îndoielile rămân în logurile captcha), „**Slab**”, „**Probabil**” sau „**Puternic**”: încrederea de la care echipa este alertată | Probabil |
| „**Prag de legare automată**” | „**Probabil**”, „**Puternic**” sau „**Niciodată din oficiu**”: încrederea de la care captcha leagă singur. Echipa și grupurile deja formate nu sunt niciodată legate din oficiu | Puternic |

Pragul de alertă rămâne strict mai mic decât pragul de legare automată.

**Canal și rol:** alege „**Canal de alertă**” (opțional: în lipsă, canalul [rapoartelor](./reports.md), apoi logurile captcha, fără mențiune) și „**Mențiune**”: un rol, @everyone sau @here. Casetele „**Creează canalul**” și „**Creează rolul**” lasă RaidProtect să creeze un canal #alerte-conturi-duble, închis pentru @everyone, și un rol „Alerte conturi duble”; o casetă bifată are prioritate față de canalul sau rolul selectat. Rolul este avertizat la primul suspect, apoi la fiecare 5 alerte sau în fiecare oră.

Într-o alertă, fiecare cont probabil are rândul și meniul lui „...”: „**Leagă**” sau „**Păstrează nelegat**” pentru o îndoială, „**Desparte**” sau „**Păstrează legat**” pentru o legătură pusă din oficiu. O alegere înlocuiește meniul cu rezultatul și cu numele celui care a decis; alerta este tratată când toate rândurile ei sunt tratate.

## Întrebări frecvente {#faq}

### Sunt conturile duble partajate între servere?

Nu. Grupurile sunt proprii serverului tău și nimic nu este partajat cu alte servere.

### Folosește RaidProtect adresa IP pentru a depista conturile duble? {#ip}

Nu. Nu preluăm niciodată adresa IP: botul nu o primește de la Discord, iar [Activity-ul captcha](./captcha.md#privacy) trece prin proxy-ul Discord, care nu o transmite. Conturile duble sunt legate de echipa ta cu `/alt` sau depistate prin verificarea dispozitivului, făcută cu acordul membrului. O legătură care se bazează doar pe dispozitiv nu este niciodată aplicată din oficiu: ea este propusă echipei tale. Pentru a afla mai multe, citește articolul nostru despre [captcha și verificarea pe Discord](/ro/learn/captcha-discord#alts).

### Ce se întâmplă când ridic banul unuia dintre conturi?

Ridicarea sancțiunii unuia dintre conturi o ridică pentru toate conturile grupului.

### Pot lega un cont care nu este pe serverul meu?

Da. În panoul `/alt`, apasă pe „**Leagă un membru**” și introdu identificatorul lui Discord.

### Cine poate folosi /alt?

Membrii care au permisiunea **Interzice accesul membrilor**.
