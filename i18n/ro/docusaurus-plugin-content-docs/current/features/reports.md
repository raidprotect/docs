---
title: "Raportare pe Discord: lasă membrii să alerteze"
heading: "Raportări: lasă-ți membrii să te alerteze"
sidebar_label: Rapoarte
description: "Lasă-ți membrii să raporteze un mesaj sau un profil pe serverul tău Discord. Moderatorii primesc o alertă și o tratează dintr-un singur canal."
keywords: ["plângere", "raportare membru", "raportare mesaj", "alertare moderatori", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Moderatorii tăi nu pot citi mereu toate canalele serverului tău Discord, dar membrii văd problemele trecând. Cu **raportarea** RaidProtect, ei alertează echipa despre un mesaj sau un membru suspect, cu un clic dreapta, un buton sau comanda `/report`. Fiecare alertă ajunge într-un canal unde moderatorii o pot trata și sancționa.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**La ce folosește:** să primești într-un singur loc tot ce membrii tăi consideră suspect.
- <BotIcon name="ChannelText" />**Implicit:** alertele ajung în canalul tău general de loguri și menționează `@here`.
- <BotIcon name="Settings" />**Unde se setează:** <SettingsPath to={['Moderare', 'Rapoarte']} />

</InBrief>

## <BotIcon name="Report" />Cum raportezi un mesaj sau un membru? {#working}

După ce rapoartele sunt [activate](#config), membrii tăi au 4 metode. După clic dreapta sau comandă, se deschide o fereastră pentru a preciza motivul.

1. **Clic dreapta pe un mesaj:** alege „**Aplicații**”, apoi „**Raportează mesajul**”.
2. **Clic dreapta pe un profil:** alege „**Aplicații**”, apoi „**Raportează utilizatorul**”.
3. **Butonul unui panou de informare:** dacă funcția „Raportare” este activată pe un [panou `/display public`](./display.mdx), un buton „**Raportează un membru**” apare chiar sub panou.
4. **Comanda `/report`:** se folosește în orice canal al serverului.

<Command name="/report (member)" />

Înlocuiește `(member)` cu utilizatorul dorit.

### Ce poate raporta membrul {#content}

Pentru un membru, raportat cu clic dreapta pe profil sau cu `/report`, fereastra întreabă și ce anume este problematic: poza de profil, numele de utilizator, bio, activitatea în canalele vocale sau activitatea în mesajele private.

Propune și „**Mesaje pe server**”. Firul raportului preia atunci ultimele mesaje din canal, **inclusiv mesajele șterse**: ele sunt marcate ca șterse, iar membrul raportat apare cu litere aldine. RaidProtect merge înapoi atât cât permit [mesajele din memorie](./logs.md#cache): 30 de minute sau 24 de ore pe un server <PremiumTag />.

:::info
Activarea rapoartelor activează și [păstrarea mesajelor în memorie](./moderation.mdx#snipe): ea permite atașarea conținutului raportat la alertă.
:::

## <BotIcon name="Settings" />Configurarea rapoartelor {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă pe „**Configurează**” lângă „**Rapoarte**”.
4. Apasă pe „**Activează**” în dreapta titlului ecranului pentru a porni sistemul de raportare.

Toate setările de mai jos se află pe acest ecran.

<Settings start="reports" />

### Configurează canalul {#config-channel}

<SettingsPath to={['Moderare', 'Rapoarte', 'Primirea rapoartelor']} />

Apasă pe „**Modifică**”, apoi selectează canalul dorit (_ex.: #rapoarte sau #reports_). Poți bifa și „**Creează un canal pentru mine**” ca RaidProtect să creeze un canal privat `rapoarte`.

Dacă nu selectezi niciun canal sau selectezi canalul de loguri, rapoartele urmează canalul tău general de loguri.

<SettingsModal name="reportChannel" />

:::warning
Canalul trebuie rezervat moderatorilor și administratorilor pentru a asigura o gestionare corectă a rapoartelor.
:::

### Configurează rolul de notificare {#config-role}

<SettingsPath to={['Moderare', 'Rapoarte', 'Rol de notificare']} />

Apasă pe „**Modifică**”, apoi selectează rolul de menționat (_ex.: @Moderator sau @Notifs reports_) sau bifează o „**Altă mențiune**”: `@everyone`, `@here` sau „**Creează un rol pentru mine**” (RaidProtect creează rolul `Raport nou`).

Fără un rol configurat, se menționează `@here`.

<SettingsModal name="reportRole" />

### Gruparea rapoartelor {#group}

<SettingsPath to={['Moderare', 'Rapoarte', 'Grupare']} />

Când mai multe rapoarte vizează același membru, le poți primi împreună sau separat. Apasă pe „**Activează**” sau „**Dezactivează**”:

- **Activat** *(implicit)*: sunt grupate într-o singură alertă. Rapoartele următoare se adaugă la ea, de exemplu „**3 mesaje & 1 profil raportate de 2 utilizatori**”.
- **Dezactivat**: fiecare raport creează propria alertă.

<a id="config-notify"></a>

### Notificarea raportorului {#notify}

<SettingsPath to={['Moderare', 'Rapoarte', 'Notificarea raportorului']} />

Apasă pe „**Modifică**” pentru a alege ce primește în mesaj privat membrul care a făcut raportul, după ce raportul a fost tratat:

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

<SettingsPath to={['Moderare', 'Rapoarte', 'Rol de încredere']} />

<PremiumCard only compact>

„**Rolul de încredere**” le permite membrilor tăi cei mai de încredere să acționeze imediat în caz de urgență. Când un membru cu acest rol face un raport, poate bifa „**Acțiune preventivă**”: utilizatorul raportat primește un **timeout preventiv de 24 de ore**, până când un moderator tratează raportul.

Apasă pe „**Modifică**”, apoi selectează rolul sau bifează „**Creează un rol pentru mine**” (RaidProtect creează rolul `Raportor de încredere`). Lasă câmpul gol pentru a dezactiva rolul de încredere.

Cum funcționează timeout-ul preventiv:

- Este **silențios**: utilizatorul raportat nu primește mesaj privat până când un moderator nu confirmă sancțiunea.
- Motivul lui este „**Sancțiune preventivă:**” urmat de motivul raportului.
- Dacă raportul vizează un mesaj, acesta este șters.
- Alerta este marcată ca urgentă: mențiunea este precedată de „**🛑 Raport urgent**”.
- Sancțiunea este legată de raport: moderatorul care îl tratează o poate confirma sau anula.

</PremiumCard>

### Reputația raportorilor {#bad-reporters}

<SettingsPath to={['Moderare', 'Rapoarte', 'Raportori abuzivi']} />

Unii membri raportează pe nedrept, din nou și din nou. Apasă pe „**Modifică**” pentru a deschide fereastra „**Reputația raportorilor**” și a decide ce se întâmplă când prea multe dintre rapoartele lor sunt refuzate:

| Setare | Rol | Valori | Implicit |
|---|---|---|---|
| **Prag** | Numărul de rapoarte refuzate înainte de acțiune | 3, 5, 6, 10 sau 15 | „**Dezactivat**” |
| **Fereastră** | Perioada de calcul | 7, 14, 30, 60 sau 90 de zile | 30 de zile |
| **Acțiune** | Ce se întâmplă după atingerea pragului | Vezi mai jos | „**Notifică moderatorii**” |
| **Sancțiune** | Sancțiunea aplicată raportorului abuziv | Avertisment, Timeout, Expulzare sau Ban | Avertisment |

Acțiunile posibile:

- „**Notifică moderatorii**”: se trimite o alertă cu butonul „**Blochează rapoartele**” și un buton de sancțiune (ex.: „**Avertizează raportorul**”).
- „**Blochează automat**”: membrul nu mai poate trimite rapoarte.
- „**Sancționează automat**”: se aplică sancțiunea configurată.
- „**Blochează și sancționează**”: combină cele două acțiuni de mai sus.

<SettingsModal name="reportBad" />

Poți și tu să blochezi oricând un membru din rapoarte cu [comanda `/block`](./utilities.mdx#block).

:::info
Dacă serverul tău are un [rol Mute](./sanctions.mdx#mute), un timeout mai lung decât [pragul Mute](./sanctions.mdx#mute-threshold) trece prin acest rol.
:::

## <BotIcon name="Sanctions" />Tratează rapoartele {#manage}

Fiecare raport ajunge în canalul configurat sub forma unei alerte cu mai multe acțiuni:

- „**Preia**” le arată celorlalți moderatori că te ocupi de acest raport. Butonul devine apoi „**Preluat**”.
- „**Sancționează acest membru…**” este un meniu, disponibil după preluarea raportului. Aplică direct o sancțiune utilizatorului raportat, fără să părăsești canalul de rapoarte.
- „**Rezolvat**” marchează raportul ca acceptat, fără a sancționa utilizatorul raportat. Folosește-l dacă raportul este valid, dar situația este deja rezolvată: avertisment verbal, mesaj șters de autorul lui…
- „**Refuză**” înlătură un raport nelegitim. Refuzurile contează pentru [reputația raportorilor](#bad-reporters).

:::note
Asigură-te că moderatorii tăi știu să folosească aceste acțiuni și încurajează-ți membrii activi să raporteze responsabil.
:::

## Întrebări frecvente {#faq}

### Cum raportezi un membru sau un mesaj?

Un membru poate da clic dreapta pe un mesaj sau pe un profil, alege „**Aplicații**”, apoi „**Raportează mesajul**” sau „**Raportează utilizatorul**”. Poate folosi și butonul unui panou de informare sau comanda `/report (member)` în orice canal: motivul se scrie apoi într-o fereastră.

### Cum adaugi un buton de raportare pe un server Discord?

Creează un [panou de informare](./display.mdx) cu `/display public` și activează funcția „Raportare”. Un buton „**Raportează un membru**” apare sub panou, în canalul ales de tine.

### Unde ajung rapoartele?

Ele sunt trimise în canalul de rapoarte pe care îl configurezi sau, în lipsă, în canalul tău general de loguri. Acest canal trebuie rezervat moderatorilor și administratorilor pentru a asigura o tratare corectă a rapoartelor.

### Ce rol este menționat la fiecare raport?

Rolul de notificare pe care îl configurezi sau `@everyone`. Fără setare, RaidProtect menționează `@here`.

### Este anunțat membrul care raportează despre urmare?

Da, implicit: primește un mesaj privat când raportul lui a fost tratat. Îi poți indica și rezultatul și numele moderatorului sau poți să nu trimiți nimic, cu setarea [Notificarea raportorului](#notify).

### Se pot vedea mesajele șterse ale unui membru raportat?

Da, dacă raportul vizează „**Mesaje pe server**”: firul preia ultimele mesaje din canal, inclusiv cele șterse, în limita a 30 de minute (24 de ore pe un server [Premium](/premium)).

### Cum limitezi rapoartele false?

Setarea „**Raportori abuzivi**” acționează asupra membrilor ale căror rapoarte sunt refuzate regulat. Definești un prag și o fereastră de calcul, apoi o acțiune: notifici moderatorii, blochezi rapoartele, sancționezi sau ambele. Poți bloca și manual un membru cu [comanda `/block`](./utilities.mdx#block).

### Sunt gratuite rapoartele RaidProtect?

Da. Doar [rolul de încredere](#trusted-role) și memoria mesajelor extinsă la 24 de ore sunt rezervate serverelor [Premium](/premium).
