---
title: Rapoarte
description: "Sistemul de raportare din RaidProtect permite comunității tale să semnaleze conținutul și membrii suspecți, cu o gestionare clară pentru moderatorii tăi."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

Sistemul de raportare din RaidProtect permite comunității tale să semnaleze în câteva clicuri orice mesaj sau membru suspect către moderatorii tăi, printr-un clic dreapta, un buton dedicat sau comanda `/report`. Se configurează pentru a optimiza tratarea rapoartelor de către echipa ta.

## ❓ Cum funcționează rapoartele? {#working}
Membrii pot raporta un conținut prin 4 metode principale.

1. **Clic dreapta pe un mesaj**
Un membru poate face clic dreapta pe un mesaj despre care crede că încalcă regulamentul, poate selecta **`Aplicații`**, apoi poate apăsa pe **`Raportează mesajul`**. Se deschide o fereastră în care precizează motivul raportului.

2. **Clic dreapta pe un profil**
La fel, un membru poate face clic dreapta pe un profil pe care îl consideră problematic, poate alege **`Aplicații`**, apoi poate apăsa pe **`Raportează utilizatorul`**. Se deschide atunci o fereastră în care poate preciza ce raportează (poza de profil, numele de utilizator, bio, activitatea în canalele vocale, activitatea în mesajele private) și motivul. Fereastra oferă și „**Mesaje pe server**”: firul raportului preia atunci ultimele mesaje din canal, **inclusiv mesajele șterse** (marcate ca șterse, cu membrul raportat îngroșat), în intervalul [mesajelor din memorie](./logs.md#cache) (30 de minute, 24 de ore cu Premium).

3. **Buton pe un panou de informare**
Dacă funcția „Raportare” este activată pe un [panou de informare (`/display public`)](./display.mdx), un buton „**Raportează un membru**” este disponibil direct sub panou, permițând membrilor să raporteze rapid un utilizator.

4. **Comanda slash**
Membrii pot raporta un utilizator și prin comanda **`/report`**, în orice canal al serverului.

Folosește comanda: ```/report (member)```

Înlocuiește `(member)` cu utilizatorul dorit. Motivul se introduce apoi într-o fereastră, ca la clic dreapta pe un profil.

:::info
Activarea rapoartelor activează și [memorarea în cache a mesajelor](./moderation.mdx#snipe): RaidProtect păstrează mesajele în memorie 30 de minute (24 de ore cu [Premium](/ro/premium)) pentru a atașa conținutul raportat la alertă.
:::

## 🚩 Configurarea rapoartelor {#config}

Rapoartele ajung într-un **canal de rapoarte**. Dacă nu alegi unul, ele sunt trimise în canalul tău general de loguri. Toate setările se găsesc pe același ecran:

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă pe „**Configurează**” lângă „**Rapoarte**”.
4. Apasă pe „**Activează**” în dreapta titlului ecranului pentru a porni sistemul de raportare.

<Settings start="reports" />

### Configurează canalul {#config-channel}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă pe „**Configurează**” lângă „**Rapoarte**”.
4. Apasă pe „**Modifică**” lângă „**Primirea rapoartelor**”.
5. În fereastră, selectează canalul dorit (_ex.: #rapoarte sau #reports_) sau bifează „**Creează un canal pentru mine**” pentru ca RaidProtect să creeze un canal privat `rapoarte`.

Dacă nu selectezi niciun canal sau selectezi canalul de loguri, rapoartele urmează canalul tău general de loguri.

<SettingsModal name="reportChannel" />

### Configurează rolul de notificare {#config-role}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă pe „**Configurează**” lângă „**Rapoarte**”.
4. Apasă pe „**Modifică**” lângă „**Rol de notificare**”.
5. În fereastră, selectează rolul dorit (_ex.: @Moderator sau @Notificări rapoarte_) sau bifează o „**Altă mențiune**”: `@everyone`, `@here` sau „**Creează un rol pentru mine**” (RaidProtect creează rolul `Raport nou`).

Fără un rol configurat, se menționează `@here`.

<SettingsModal name="reportRole" />

:::warning
Canalul trebuie rezervat moderatorilor și administratorilor pentru a asigura o gestionare corectă a rapoartelor.
:::

### Gruparea rapoartelor {#group}

Comutatorul „**Grupare**” stabilește cum sunt prezentate mai multe rapoarte care vizează același membru:

- **Activat** *(implicit)*: rapoartele care vizează același membru sunt grupate într-o singură alertă.
- **Dezactivat**: fiecare raport creează propria alertă separată.

Apasă pe „**Activează**” sau „**Dezactivează**” lângă „**Grupare**” în ecranul Rapoarte.

<a id="config-notify"></a>

### Notificarea raportorului {#notify}

Butonul „**Modifică**” de lângă „**Notificarea raportorului**” deschide o fereastră în care alegi ce primește în mesaj privat membrul care a făcut raportul, după ce raportul este tratat:

| Nivel | Efect |
|---|---|
| **Dezactivat** | Raportorii nu primesc nicio notificare. |
| **Doar tratarea** *(implicit)* | Raportorul află că raportul său a fost tratat. |
| **Cu rezultatul** | Se indică dacă raportul a fost acceptat sau refuzat. |
| **Cu moderatorul** | Se indică și ce moderator a tratat raportul. |

Raportorul primește un singur mesaj pe raport, chiar dacă raportul a fost grupat cu altele.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Rol de încredere <span className="badge-premium">Premium</span> {#trusted-role}

„**Rolul de încredere**” permite celor mai demni de încredere membri ai tăi să acționeze imediat în caz de urgență: când un membru care are acest rol face un raport, poate bifa opțiunea „**Acțiune preventivă**” pentru a aplica utilizatorului raportat un **timeout preventiv de 24 de ore**, până când un moderator tratează raportul.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă pe „**Configurează**” lângă „**Rapoarte**”.
4. Apasă pe „**Modifică**” lângă „**Rol de încredere**”.
5. În fereastră, selectează rolul sau bifează „**Creează un rol pentru mine**” (RaidProtect creează rolul `Raportor de încredere`). Lasă câmpul gol pentru a dezactiva rolul de încredere.

Cum funcționează timeout-ul preventiv:

- Timeout-ul preventiv este **silențios**: utilizatorul raportat nu primește mesaj privat cât timp un moderator nu a confirmat sancțiunea.
- Motivul lui este „**Sancțiune preventivă:**” urmat de motivul raportului.
- Dacă raportul vizează un mesaj, acesta este șters.
- Alerta este marcată ca urgentă: mențiunea este precedată de „**🛑 Raport urgent**”.
- Sancțiunea este legată de raport: moderatorul care îl tratează o poate confirma sau anula.

:::info
Această funcție este rezervată serverelor [**Premium**](/ro/premium).
:::

### Reputația raportorilor {#bad-reporters}

Butonul „**Modifică**” de lângă „**Raportori abuzivi**” deschide fereastra „**Reputația raportorilor**”, care permite să acționezi asupra membrilor ale căror rapoarte sunt refuzate în mod repetat:

- **Prag**: numărul de rapoarte refuzate înainte de acțiune (3, 5, 6, 10 sau 15; „**Dezactivat**” implicit).
- **Fereastră**: perioada de calcul (7, 14, 30, 60 sau 90 de zile; 30 de zile implicit).
- **Acțiune** odată ce pragul este atins:
  - „**Notifică moderatorii**” *(implicit)*: se trimite o alertă cu butonul „**Blochează rapoartele**” și un buton de sancțiune (ex.: „**Avertizează raportorul**”).
  - „**Blochează automat**”: membrul nu mai poate trimite rapoarte.
  - „**Sancționează automat**”: se aplică sancțiunea configurată.
  - „**Blochează și sancționează**”: combină cele două acțiuni anterioare.
- **Sancțiune**: sancțiunea aplicată raportorului abuziv (Avertisment implicit, Timeout, Mute, Excludere sau Ban).

<SettingsModal name="reportBad" />

:::info
Fără un [rol Mute](./sanctions.mdx#mute) configurat, sancțiunea Mute se transformă într-un timeout.
:::

:::tip
Poți bloca manual un membru de la rapoarte oricând cu [comanda `/block`](./utilities.mdx#block).
:::

## Gestionează rapoartele {#manage}

Fiecare raport ajunge în canalul configurat sub forma unei alerte cu mai multe acțiuni:

- **🙋 Preia:** Apasă pe „**Preia**” pentru a le arăta celorlalți moderatori că te ocupi de acest raport. Butonul devine atunci „**Preluat**”.

- **✅ Rezolvat:** Dacă raportul este valid, dar nu este nevoie de nicio sancțiune (situație rezolvată altfel: atenționare, mesaj șters de autorul lui...), apasă pe „**Rezolvat**”. Raportul este marcat ca acceptat, fără a sancționa utilizatorul raportat. Pentru a sancționa, folosește mai bine meniul „**Sancționează acest membru…**” de mai jos.

- **❌ Refuză:** Dacă raportul nu este legitim, apasă pe „**Refuză**”. Refuzurile sunt numărate pentru [reputația raportorilor](#bad-reporters).

- **⚖️ Sancționează:** Meniul „**Sancționează acest membru…**”, disponibil după preluarea raportului, permite să aplici direct o sancțiune utilizatorului raportat, fără a părăsi canalul de rapoarte.

Când [gruparea](#group) este activată, rapoartele următoare care vizează același membru se adaugă la alerta existentă (de exemplu „**3 mesaje & 1 profil raportat de 2 utilizatori**”) în loc să creeze una nouă.

:::note
Asigură-te că moderatorii tăi sunt bine instruiți în folosirea acestei funcții și încurajează-ți membrii activi să o folosească responsabil!
:::

## Întrebări frecvente {#faq}

### Cum raportez un membru sau un mesaj?

Un membru poate face clic dreapta pe un mesaj sau pe un profil, poate alege „Aplicații”, apoi „Raportează mesajul” sau „Raportează utilizatorul”. Poate folosi și butonul unui panou de informare sau comanda `/report (member)` în orice canal: motivul se introduce apoi într-o fereastră.

### Unde ajung rapoartele?

Ele sunt trimise în canalul de rapoarte pe care îl configurezi sau, în lipsă, în canalul tău general de loguri. Acest canal trebuie rezervat moderatorilor și administratorilor pentru a asigura o tratare corectă a rapoartelor.

### Ce rol este menționat la fiecare raport?

Rolul de notificare pe care îl configurezi sau `@everyone`. Fără setare, RaidProtect menționează `@here`.

### Cum limitez rapoartele false?

Setarea „Raportori abuzivi” acționează asupra membrilor ale căror rapoarte sunt refuzate în mod repetat. Definești un prag și o fereastră de calcul, apoi o acțiune: notificarea moderatorilor, blocarea rapoartelor, sancționarea sau ambele. Poți bloca un membru și manual cu [comanda `/block`](./utilities.mdx#block).
