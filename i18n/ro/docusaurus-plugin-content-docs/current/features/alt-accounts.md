---
title: "Conturi duble pe Discord: depistează-le și sancționează-le"
heading: "Conturi duble: depistează-le și sancționează-le"
sidebar_label: Conturi duble
description: "Depistează conturile duble de pe serverul tău Discord, leagă-le cu /alt și împiedică un membru cu ban să revină cu un al doilea cont."
keywords: ["cont dublu", "al doilea cont", "alt cont", "multiaccount", "ocolire ban", "banat care revine", "evitare ban"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Banezi un membru de pe serverul tău Discord, iar el revine a doua zi cu un al doilea cont. **Conturile duble** din RaidProtect îi permit echipei tale să declare că mai multe conturi aparțin aceleiași persoane. [Sancțiunile](./sanctions.mdx) unuia se extind apoi la celelalte.

<ExperimentCard title="Identity Update">

**Identity Update** este un experiment rezervat serverelor <PremiumTag />.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**La ce folosește:** leagă conturile aceleiași persoane, ca să nu-și ocolească sancțiunile.
- <BotIcon name="Alert" />**Implicit:** la captcha, un cont dublu probabil alertează echipa ta; botul leagă singur doar conturile cu încrederea „**Puternic**”.
- <BotIcon name="Settings" />**Unde se reglează:** <SettingsPath to={['Moderare', 'Conturi duble']} />

</InBrief>

## <BotIcon name="User" />Cum funcționează conturile duble? {#working}

Un **grup** adună conturile pe care echipa ta le consideră aceeași persoană. Grupurile sunt proprii serverului tău: nimic nu este partajat cu alte servere. Un cont intră într-un grup în două moduri:

- **De către echipa ta**, cu [comanda `/alt`](#alt).
- **De către captcha**: [Activity-ul captcha](./captcha.md#activity-alts) poate lega singur două conturi sigure că sunt aceeași persoană sau poate [alerta echipa ta](#alerts) despre o legătură probabilă. Se sprijină pe dispozitiv, [niciodată pe adresa IP](#ip).

Odată conturile legate:

- **Sancțiuni partajate** <PremiumTag />: banul, excluderea, mute-ul, jailul și timeout-ul se extind la celelalte conturi ale grupului, în funcție de [modul](#modes) pe care îl alegi pentru fiecare sancțiune. Sancțiunea rămâne pe numele contului vizat, celelalte primesc starea ei. Timeout-urile și mute-urile puse de AutoMod-ul Discord se extind și ele.
- **Ridicare comună**: ridicarea sancțiunii unuia dintre conturi, oricare ar fi, o ridică pentru toate.
- **Căutare grupată**: [căutarea sancțiunilor](./sanctions.mdx#search) unui cont le arată și pe cele ale celorlalte conturi din grup.
- **Loguri**: legăturile, scoaterile și schimbările de cont principal sunt înregistrate în [logurile de moderare](./moderation.mdx#logs). Logul unei sancțiuni citează conturile legate cu numele lor de utilizator și, în format embed, are un buton „**Conturi legate**” care deschide panoul `/alt` al membrului sancționat.

O sancțiune nu se extinde **niciodată** la conturile care moderează serverul (administrare, gestionarea serverului, interzicerea accesului, excluderea sau suspendarea membrilor), la proprietar sau la boți.

**Limite:** niciuna pentru numărul de conturi dintr-un grup sau numărul de grupuri. O sancțiune se extinde la **10 conturi legate** deodată: următoarele sunt sancționate la următorul lor mesaj sau la sosire, iar butonul de sub sancțiune le sancționează imediat.

## <BotIcon name="Invite" />Leagă conturi cu /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Fără opțiuni**, comanda afișează lista grupurilor de conturi legate ale serverului. Butonul „**Leagă conturi**” leagă acolo doi membri ai serverului sau două conturi absente, după ID.
- **Cu `[user]`**, afișează grupul acelui cont, sau doar contul respectiv dacă nu este legat de niciun altul. Fiecare cont apare cu starea lui (cu ban pe server, pe server, nu este pe server, în carantină), contul principal primul.
- **Cu `[user]` și `[other]`**, leagă direct cele două conturi, declarate ca aceeași persoană.

Înlocuiește `[user]` și `[other]` cu mențiunea sau [ID-ul](../guides/id.mdx) conturilor dorite. Boții nu pot fi legați. Butoanele din `/alt` cer aceeași permisiune ca și comanda.

Dacă unul dintre conturile grupului are deja ban, conturile legate împart același ban <PremiumTag />. RaidProtect îți propune să „**Dai ban și celorlalte**”, să „**Ridici banul**” contului cu ban pentru toate sau să decizi „**Mai târziu**”.

### Gestionează un grup {#manage-group}

Din panoul unui grup, „**Leagă un membru**” adaugă un cont: un membru al serverului sau ID-ul Discord al unui cont absent de pe server. Fiecare cont are și meniul lui „...”:

- „**Cont principal**” îl face contul care rămâne atunci când [Un singur cont pe persoană](#single-account) este activ.
- „**Deschide /alt-ul lui**” afișează panoul lui.
- „**Scoate din grup**” rupe legătura. Un cont scos nu mai este tratat ca aceeași persoană, dar dacă a primit ban odată cu grupul, rămâne cu ban.

Conturile legate ale unui membru le găsești și în [vizualizarea de moderare `/modview`](./moderation.mdx#modview), cu butonul „**Gestionează**”.

## <BotIcon name="Settings" />Configurarea conturilor duble {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă pe „**Configurează**” lângă „**Conturi duble**”.

<Settings start="alts" />

Ecranul se deschide pe setarea [Un singur cont pe persoană](#single-account), apoi urmează sancțiunile conturilor legate.

### Sancțiunile conturilor legate <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderare', 'Conturi duble', 'Sancțiunile conturilor legate']} />

<PremiumCard only compact>

Pentru fiecare sancțiune, alege cum se extinde la grup: apasă „**Modifică**”, apoi alege un mod pentru fiecare. Selectorul „**Setează tot pe…**” de pe ecran aplică același mod tuturor sancțiunilor deodată.

</PremiumCard>

<SettingsModal name="altsModes" />

| Mod | Efect | Sancțiuni vizate |
|---|---|---|
| „**Imediat**” *(implicit)* | Ban: toate conturile legate primesc ban imediat, prezente sau nu. Excludere: conturile legate aflate pe server sunt excluse și ele. Mute, jail și timeout: conturile prezente sunt sancționate imediat, celelalte la sosire. | Toate |
| „**Prezente imediat, celelalte la sosire**” | Conturile prezente primesc ban imediat, iar cele absente îl primesc dacă intră pe server în timpul banului. | Ban |
| „**Capcană**” | Doar contul vizat este sancționat. Un alt cont din grup care sosește sau scrie în timpul sancțiunii este considerat o ocolire și primește [sancțiunea de ocolire](#evasion). | Toate, în afară de excludere |
| „**Dezactivat**” | Sancțiunea vizează doar contul ales. | Toate |

### Sancțiune de grup {#group-sanction}

Când o sancțiune se extinde la mai multe conturi, istoricul ([`/sanctions`](./sanctions.mdx#search), `/modview`) afișează **o singură sancțiune de grup**, de exemplu „**Ban de grup**”. Ea listează conturile vizate („**Conturi**”) cu starea fiecăruia.

- Anularea, ștergerea sau modificarea (motiv, durată) sancțiunii de grup acționează asupra tuturor conturilor deodată.
- Fiecare cont își păstrează propriul rând, marcat „Face parte din sancțiunea de grup”. Este singurul pe care îl vede în `/my-sanctions`.

### Sancțiune de ocolire {#evasion}

<SettingsPath to={['Moderare', 'Conturi duble', 'Sancțiune de ocolire']} />

Se aplică unui cont legat tratat în modul „**Capcană**”: ajunge pe server sau scrie pe el în timpul sancțiunii grupului său. Apasă „**Modifică**”, apoi alege „**Sancțiunea**” și, la nevoie, „**Durata**” ei:

- „**Restul sancțiunii**” *(implicit)*: contul împarte sancțiunea grupului până la sfârșitul ei, fără o sancțiune pe numele lui.
- **O sancțiune** (Ban, Excludere, Mute, Jail sau Timeout): ea este aplicată pe numele lui, cu durata ei proprie, și apoi este valabilă pentru tot grupul. Un mute sau un jail revine dacă contul părăsește serverul și apoi intră din nou. Lasă durata goală pentru o sancțiune permanentă (ex.: `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Un timeout cere întotdeauna o durată, de cel mult 28 de zile. Mute-ul și jail-ul cer ca [rolul](./sanctions.mdx#config) lor să fie configurat.
:::

### Un singur cont pe persoană {#single-account}

<SettingsPath to={['Moderare', 'Conturi duble', 'Un singur cont pe persoană']} />

Apasă „**Activează**” pentru ca doar **contul principal** al fiecărui grup să circule pe server. Celelalte conturi sunt puse în **carantină** cu [rolul de jail](./sanctions.mdx#jail) (sancțiunea „**Carantină**” în istoric). Ies singure din ea dacă devin contul principal sau dacă sunt scoase din grup.

:::info
Această setare cere un [rol Jail](./sanctions.mdx#jail). Dacă nu există niciunul, o fereastră îți propune „**Activează și configurează jailul**”: setarea este activată, iar conturile secundare sunt puse în carantină de îndată ce rolul există.
:::

Pentru a schimba contul principal al unui grup, folosește `/alt` cu unul dintre conturi, apoi selectorul „**Modifică un cont din grup**”.

RaidProtect reține dacă o legătură vine de la echipa ta sau de la bot ([captcha](./captcha.md#activity-alts)). Confirmarea manuală a unei legături puse de bot o transformă într-o legătură a echipei tale, iar o legătură pusă de echipa ta nu mai devine niciodată o legătură a botului.

### Alerte de cont dublu {#alerts}

<SettingsPath to={['Moderare', 'Conturi duble', 'Alerte de cont dublu']} />

Echipa ta este alertată în două cazuri:

- **La captcha**, când un nou sosit este probabil legat de un membru al serverului tău. Echipa ta alege dacă leagă sau nu. O legătură pusă din oficiu nu alertează.
- **La o sancțiune**, când RaidProtect cunoaște conturi duble probabile ale membrului sancționat. Ți le semnalează în confirmarea sancțiunii sau printr-o alertă „**Cont dublu probabil: … (membru sancționat)**”.

Apasă „**Praguri**” sau „**Canal și rol**” pentru a seta aceste alerte. Rezumatul rândului descrie fiecare prag și numește canalul și rolul.

**Praguri:**

| Setare | Valori | Implicit |
|---|---|---|
| „**Prag de alertă**” | „**Niciodată**” (îndoielile rămân în logurile captcha), „**Slab**”, „**Probabil**” sau „**Puternic**”: încrederea de la care echipa este alertată | Probabil |
| „**Prag de legare automată**” | „**Probabil**”, „**Puternic**” sau „**Niciodată din oficiu**”: încrederea de la care captcha leagă singur. Echipa și grupurile deja formate nu sunt niciodată legate din oficiu | Puternic |

Pragul de alertă rămâne strict mai mic decât pragul de legare automată.

**Canal și rol:**

- „**Canal de alertă**”: opțional. Fără canal ales, alertele ajung în canalul [rapoartelor](./reports.md), apoi în logurile captcha, fără mențiune.
- „**Mențiune**”: un rol, `@everyone` sau `@here`. Rolul este anunțat la primul suspect, apoi la fiecare 5 alerte sau în fiecare oră.
- „**Creează canalul**” și „**Creează rolul**”: RaidProtect creează un canal #alerte-conturi-duble, închis pentru `@everyone`, și un rol „Alerte conturi duble”. O casetă bifată are prioritate față de canalul sau rolul selectat.

**Tratează o alertă:** fiecare cont probabil are rândul și meniul lui „...”. Alege „**Leagă**” sau „**Păstrează nelegat**” pentru o îndoială, „**Desparte**” sau „**Păstrează legat**” pentru o legătură pusă din oficiu. O alegere înlocuiește meniul cu rezultatul și numele celui care a decis; alerta este tratată când toate rândurile ei sunt tratate.

## Întrebări frecvente {#faq}

### Cum aflu dacă un membru are un cont dublu pe Discord?

Cu [captcha](./captcha.md#activity-alts) din RaidProtect, un nou sosit probabil ținut de aceeași persoană ca un membru al serverului tău este semnalat echipei tale. Pentru a vedea conturile deja legate de un membru, folosește `/alt` cu mențiunea sau [ID-ul](../guides/id.mdx) lui.

### Cum împiedic un membru cu ban să revină cu alt cont?

Leagă-i conturile cu `/alt`. În modul „**Imediat**”, banul dat unuia îl dă și tuturor celorlalte, chiar și celor care nu sunt pe server. Extinderea sancțiunilor este rezervată serverelor [Premium](/premium).

### Cum interzic conturile duble pe un server Discord?

Activează [Un singur cont pe persoană](#single-account): doar contul principal al fiecărui grup păstrează accesul la server, celelalte sunt puse în carantină cu rolul Jail. Setarea acționează asupra conturilor legate, de echipa ta sau de captcha.

### Sunt conturile duble partajate între servere?

Nu. Grupurile sunt proprii serverului tău și nimic nu este partajat cu alte servere.

### Folosește RaidProtect adresa IP pentru a depista conturile duble? {#ip}

Nu. Nu preluăm niciodată adresa IP: botul nu o primește de la Discord, iar [Activity-ul captcha](./captcha.md#privacy) trece prin proxy-ul Discord, care nu o transmite. Conturile duble sunt legate de echipa ta cu `/alt` sau depistate prin verificarea dispozitivului, făcută cu acordul membrului. O legătură care se bazează doar pe dispozitiv nu este niciodată aplicată din oficiu: ea este propusă echipei tale. Pentru a afla mai multe, citește articolul nostru despre [captcha și verificarea pe Discord](/learn/captcha-discord#alts).

### Ce se întâmplă când ridic banul unuia dintre conturi?

Ridicarea sancțiunii unuia dintre conturi o ridică pentru toate conturile grupului.

### Pot lega un cont care nu este pe serverul meu?

Da. În panoul `/alt`, apasă pe „**Leagă un membru**” și introdu identificatorul lui Discord.

### Cine poate folosi /alt?

Membrii care au permisiunea **Interzice accesul membrilor**.
