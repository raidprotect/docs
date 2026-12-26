---
title: "Transparența moderării pe Discord"
heading: "Transparență: arată-ți moderarea membrilor"
sidebar_label: Transparență
description: "Arată-le membrilor cum este moderat serverul tău Discord: rezumate periodice, sancțiuni publicate într-un canal și comanda /transparency."
keywords: ["sancțiuni publice", "anunțare banuri", "afișare sancțiuni", "banuri publice"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Pe un server Discord, membrii tăi nu văd ce face echipa de moderare. **Transparența** din RaidProtect le arată, fără să scrii tu vreun raport.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**La ce folosește:** le arată membrilor câte sancțiuni se dau, care, și de către cine, dacă vrei.
- <BotIcon name="Settings" />**Unde o reglezi:** <SettingsPath to={['Moderare', 'Transparență']} />

</InBrief>

## <BotIcon name="Info" />Cum funcționează Transparența? {#working}

Are trei părți, pe care le poți combina:

| Parte | Ce văd membrii tăi |
|---|---|
| [Rezumate periodice](#recaps) | Un rezumat cu cifre al moderării, publicat la intervale regulate într-un canal. |
| [Modlog public](#modlog) | Fiecare acțiune de moderare, una câte una, într-un canal. |
| [Comanda `/transparency`](#command) | Ultimul raport, afișat la cerere. |

## <BotIcon name="Settings" />Configurează Transparența {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă „**Configurează**” lângă „**Transparență**”.

Ecranul îți dă acces la „**Rezumate periodice**”, la „**Modlog public**” și la comutatorul „**Comanda /transparency**”.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Rezumate periodice {#recaps}

Un rezumat este o sinteză cu cifre a acțiunilor de moderare, publicată automat într-un canal, cu frecvența aleasă. Conține:

- **numărul total de acțiuni de moderare** din perioadă;
- detaliul pe tip de sancțiune (banuri, softbanuri, kick-uri, timeout-uri, mute-uri, jail-uri, avertismente și alte acțiuni);
- numărul de **escrocherii blocate de [ScamLens](./scam-images.md)**;
- repartizarea între acțiunile **automate** și cele **ale echipei**.

### Creează un rezumat {#create-recap}

<SettingsPath to={['Moderare', 'Transparență', 'Rezumate periodice']} />

1. Apasă „**Adaugă**” lângă un loc liber.
2. Se deschide ecranul noului rezumat: reglează **frecvența**, **canalul** de publicare, eventual un rol de **menționat**, apoi apasă „**Activează**” în dreapta titlului.

Ca să revii mai târziu asupra unui rezumat, apasă „**Modifică**” lângă el în listă.

<Settings start="recaps" />

Un rezumat nou este creat dezactivat. Implicit, este săptămânal și publicat în jur de 08:00 în canalul modlogului public.

Frecvențele disponibile sunt: **Săptămânal**, **La două săptămâni**, **Lunar**, **Trimestrial** și **Anual**. Două rezumate cu aceeași frecvență nu pot fi publicate în același canal.

Din ecranul unui rezumat, poți și:

- să „**Redenumești**” rezumatul (lasă câmpul gol ca să reiei numele frecvenței);
- să îi setezi ora de publicare cu „**Oră**” (vezi mai jos);
- să apeși „**Alimentează /transparency**” ca să îl faci sursa [comenzii `/transparency`](#command);
- să îl „**Ștergi**”.

Ai dreptul la **1 rezumat**, sau la **5** cu <PremiumTag /> (de exemplu un rezumat săptămânal pentru echipă și unul lunar public).

### Ora de publicare {#recap-schedule}

1. Pe ecranul unui rezumat, apasă „**Oră**”.
2. În fereastră, alege „**Ora de publicare**” (ora locală, de la `00:00` la `23:00`).

<SettingsModal name="recapSchedule" />

| Versiune | Momentul publicării |
|---|---|
| Gratuită | Într-un interval de 12 h începând de la ora aleasă |
| <PremiumTag /> | În jurul orei alese, cu o marjă de 1 h |

Ora aleasă urmează **fusul orar al serverului**, amintit sub rândul „**Oră**”. Se reglează o singură dată pentru tot serverul:

<SettingsPath to={['General', 'Fus orar']} />

Apasă „**Modifică**”, apoi alege decalajul în „**Fus (UTC)**” sau introdu un „**Timezone personalizat**” precum `Europe/Paris`, care are prioritate și gestionează automat ora de vară.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Modlog public {#modlog}

Modlogul public publică **fiecare acțiune de moderare** într-un canal vizibil pentru membrii tăi, cu doar informațiile pe care alegi să le afișezi.

<SettingsPath to={['Moderare', 'Transparență', 'Modlog public']} />

1. Selectează un canal sau apasă „**Creează unul pentru mine**” (RaidProtect creează canalul `public-modlog`, doar pentru citire pentru `@everyone`).
2. În „**Informații afișate**”, alege: „**Motiv**”, „**Moderator**”, „**Durată**”, „**Membru sancționat**” (implicit: Motiv și Durată).
3. În „**Sancțiuni publicate**”, alege: „**Manuale (echipă)**” și/sau „**Automate (RaidProtect)**” (implicit: ambele).
4. Apasă „**Activează**” în dreapta titlului ecranului.

<Settings start="modlog" />

Când acțiunea este automată și afișarea moderatorului este activată, modlogul indică „RaidProtect” în locul numelui moderatorului.

Mesajele modlogului nu notifică pe nimeni: nici membrul sancționat, nici moderatorul nu primesc vreo mențiune.

## <BotIcon name="Search" />Comanda `/transparency` {#command}

<Command name="/transparency" />

Orice membru o poate folosi pentru a consulta **ultimul raport de transparență**, cel al ultimei perioade încheiate. Doar el vede răspunsul.

- Comanda trebuie activată cu comutatorul „**Comanda /transparency**” de pe ecranul Transparență.
- Dacă ai mai multe rezumate, butonul „**Alimentează /transparency**” de pe un rezumat îl desemnează ca sursă folosită de comandă. Acest rezumat este marcat cu o ⭐ în listă.

## Întrebări frecvente {#faq}

### Cum arăt sancțiunile membrilor mei pe Discord?

Activează [modlogul public](#modlog): RaidProtect publică fiecare acțiune de moderare în canalul ales, cu informațiile pe care le bifezi. Dacă vrei să arăți doar cifre, programează mai bine un [rezumat periodic](#recaps).

### Este Transparența gratuită?

Da. Versiunea gratuită include 1 rezumat, publicat într-un interval de 12 ore. [Premium](/premium) permite programarea a 5, publicate cu o marjă de o oră.

### Primește membrul sancționat o notificare de la modlogul public?

Nu. Mesajele modlogului nu menționează nici membrul sancționat, nici moderatorul.

### Câte rezumate pot programa?

Unul singur în versiunea gratuită, până la cinci cu [Premium](/premium).

### La ce oră este publicat rezumatul?

La ora pe care o alegi, în fusul orar al serverului setat în fila „**General**” din `/settings`. În versiunea gratuită, publicarea are loc într-un interval de 12 ore începând de la această oră; cu Premium, cu o marjă de o oră.

### Văd membrii mei cine i-a sancționat?

Doar dacă bifezi „**Moderator**” în informațiile afișate ale modlogului public. Pentru o acțiune automată, modlogul indică atunci RaidProtect.
