---
title: Transparență
description: "Transparența RaidProtect arată membrilor tăi cum este moderat serverul: rezumate periodice, modlog public și comanda /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Transparența îți permite să arăți membrilor tăi cum este moderat serverul. Se bazează pe trei elemente complementare: **rezumate periodice de moderare**, un **modlog public** și **comanda `/transparency`**.

## 🛠️ Configurarea Transparenței {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă „**Configurează**” lângă „**Transparență**”.

Ecranul îți dă acces la „**Rezumate periodice**”, la „**Modlog public**” și la comutatorul „**Comanda /transparency**”.

<Settings start="transparency" />

## 📊 Rezumate periodice {#recaps}

Un rezumat este o sinteză agregată a acțiunilor de moderare, publicată automat într-un canal, după frecvența aleasă.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă „**Configurează**” lângă „**Transparență**”.
4. Apasă „**Configurează**” lângă „**Rezumate periodice**”.
5. Apasă „**Adaugă**” lângă un loc liber.
6. Se deschide ecranul noului rezumat: setează **frecvența**, **canalul** de publicare și, eventual, un rol de **menționat**, apoi apasă „**Activează**” în dreapta titlului.

Ca să revii mai târziu asupra unui rezumat, apasă „**Modifică**” lângă el în listă.

<Settings start="recaps" />

Un rezumat nou este creat dezactivat, săptămânal, publicat în jurul orei 08:00, în canalul modlogului public. Frecvențele disponibile sunt: **Săptămânal** (implicit), **La două săptămâni**, **Lunar**, **Trimestrial** și **Anual**. Două rezumate cu aceeași frecvență nu pot fi publicate în același canal.

Din ecranul unui rezumat, poți și:

- să „**Redenumești**” rezumatul (lasă câmpul gol ca să reiei numele frecvenței);
- să îi setezi ora de publicare cu „**Oră**” (vezi mai jos);
- să apeși „**Alimentează /transparency**” ca să îl faci sursa [comenzii `/transparency`](#command);
- să îl „**Ștergi**”.

Rezumatul conține:
- **numărul total de acțiuni de moderare** din perioadă;
- detaliul pe tipuri de sancțiune (banuri, softbanuri, excluderi, timeouturi, mute-uri, jailuri, avertismente și alte acțiuni);
- numărul de **înșelătorii blocate de [ScamLens](./scam-images.md)**;
- repartizarea între acțiunile **automate** și cele **ale echipei**.

**Limite:** 1 rezumat în versiunea gratuită, 5 rezumate în versiunea [Premium](/ro/premium) (de exemplu un rezumat săptămânal pentru echipă și un rezumat lunar public).

### Ora de publicare {#recap-schedule}

1. Pe ecranul unui rezumat, apasă „**Oră**”.
2. În fereastră, alege „**Ora de publicare**” (ora locală, de la `00:00` la `23:00`).

<SettingsModal name="recapSchedule" />

| Versiune | Momentul publicării |
|---|---|
| Gratuită | Într-un interval de 12 h începând de la ora aleasă |
| [Premium](/ro/premium) | În jurul orei alese, cu o marjă de 1 h |

Ora aleasă urmează **fusul orar al serverului**, amintit sub rândul „**Oră**”. Acesta se setează o singură dată pentru tot serverul, în fila „**General**”:

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**General**”.
3. Apasă „**Modifică**” lângă „**Fus orar**”.
4. Alege decalajul tău în „**Fus (UTC)**” sau scrie un „**Timezone personalizat**” precum `Europe/Paris`, care are prioritate și gestionează automat ora de vară.

<SettingsModal name="timezone" />

## 📢 Modlog public {#modlog}

Modlogul public publică **fiecare acțiune de moderare** într-un canal vizibil pentru membrii tăi, cu doar informațiile pe care alegi să le afișezi.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă „**Configurează**” lângă „**Transparență**”.
4. Apasă „**Configurează**” lângă „**Modlog public**”.
5. Selectează un canal sau apasă „**Creează unul pentru mine**” (RaidProtect creează canalul `public-modlog`, doar pentru citire pentru @everyone).
6. În „**Informații afișate**”, alege: „**Motiv**”, „**Moderator**”, „**Durată**”, „**Membru sancționat**” (implicit: Motiv și Durată).
7. În „**Sancțiuni publicate**”, alege: „**Manuale (echipă)**” și/sau „**Automate (RaidProtect)**” (implicit: ambele).
8. Apasă „**Activează**” în dreapta titlului ecranului.

<Settings start="modlog" />

Când acțiunea este automată și afișarea moderatorului este activată, modlogul indică „RaidProtect” în locul numelui moderatorului.

Mesajele modlogului nu notifică pe nimeni: nici membrul sancționat, nici moderatorul nu primesc vreo mențiune.

## 📜 Comanda `/transparency` {#command}

Folosește comanda: ```/transparency```

Permite oricărui membru să consulte **ultimul raport de transparență** al perioadei încheiate (răspuns efemer, vizibil doar pentru membru).

- Comanda trebuie activată cu comutatorul „**Comanda /transparency**” de pe ecranul Transparență.
- Dacă ai mai multe rezumate, butonul „**Alimentează /transparency**” de pe un rezumat îl desemnează ca sursă folosită de comandă. Acest rezumat este marcat cu o ⭐ în listă.

## Întrebări frecvente {#faq}

### Câte rezumate pot programa?

Unul singur în versiunea gratuită, până la cinci cu [Premium](/ro/premium).

### La ce oră este publicat rezumatul?

La ora pe care o alegi, în fusul orar al serverului setat în fila „**General**” din `/settings`. În versiunea gratuită, publicarea are loc într-un interval de 12 ore începând de la această oră; cu Premium, cu o marjă de o oră.

### Văd membrii mei cine i-a sancționat?

Doar dacă bifezi „**Moderator**” în informațiile afișate ale modlogului public. Pentru o acțiune automată, modlogul indică atunci RaidProtect.
