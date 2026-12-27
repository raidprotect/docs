---
title: "Raportează un mesaj sau un cont către Discord"
heading: "Raportează un mesaj, un cont sau un server către Discord"
sidebar_label: Raportează o încălcare către Discord
description: "Raportează un mesaj, un profil sau un server către Discord, pas cu pas: unde apeși, ce dovezi păstrezi și ce se întâmplă apoi."
keywords: ["raportare la Discord", "contactare Discord", "Trust and Safety", "hărțuire", "amenințări"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

Un utilizator îți hărțuiește membrii, distribuie conținut ilegal sau publică informații private? Banul îți protejează serverul, dar contul lui rămâne activ în altă parte. Raportează-l echipei **Trust & Safety** a Discord: dacă încălcarea se confirmă, riscă un avertisment și chiar ștergerea contului.

## <BotIcon name="Warning" />Ce încălcări trebuie raportate? {#types-of-violations}

- **De raportat către Discord:** comportamentele **dăunătoare pentru comunitate** (spam, promovarea de conținut ilegal etc.) și **atingerile grave aduse unei persoane** (doxxing, hărțuire).
- **De rezolvat fără Discord:** pentru comportamentele mai puțin grave, **dă ban** utilizatorului de pe serverul tău sau [blochează-l](https://support.discordapp.com/hc/ro/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9) pe tot Discordul.
- **Dacă nu ești moderator pe server:** anunță și echipa lui de moderare, care trebuie să acționeze.

Regulile Discord sunt descrise în [Ghidul comunității](https://discord.com/guidelines). [Termenii serviciului](https://discord.com/terms) sunt mai juridici și mai greu de citit.

## <BotIcon name="Report" />Raportează din Discord {#report-to-tns}

Este metoda cea mai rapidă: Discord primește direct mesajul, cu autorul și data lui.

<Figure caption="Raportarea se face din meniul mesajului.">
  <ReportScene />
</Figure>

### Un mesaj {#report-message}

1. Dă **clic dreapta** pe mesaj sau **apasă lung** pe mobil.
2. Alege „**Raportează mesajul**”.
3. Alege încălcarea, precizeaz-o pe ecranul următor, apoi trimite.

:::warning
**Raportează înainte să ștergi.** După ce mesajul a fost șters, nu îl mai poți raporta. Banarea autorului împreună cu ștergerea mesajelor lui recente are același efect.
:::

### Un profil {#report-profile}

Numele de utilizator, avatarul sau biografia încalcă regulile? Deschide profilul, apasă pe **cele trei puncte**, apoi pe „**Raportează profilul**”. Bifează ce este problematic.

### Un server {#report-server}

Pe mobil, atinge **numele serverului**, apoi derulează până la „**Raportează serverul**”. Dacă nu găsești opțiunea, raportează mai multe mesaje de pe server: ele arată încălcarea.

## <BotIcon name="Search" />Păstrează dovezile {#evidence}

<Anchor id="recover-evidences" />Păstrează **linkul** fiecărui mesaj, mai ales pentru fapte repetate sau o plângere: clic dreapta pe mesaj, apoi „**Copiază linkul mesajului**”. Notează și [ID-ul](./id.mdx) contului, care rămâne același chiar dacă își schimbă numele.

O captură de ecran singură nu dovedește prea mult pentru Discord, fiindcă e ușor de falsificat. Rămâne totuși utilă pentru echipa ta.

:::danger
În caz de pericol imediat, contactează mai întâi serviciile de urgență din țara ta. Discord nu poate interveni în locul lor.
:::

## <BotIcon name="Info" />Raportează un conținut ilegal în Uniunea Europeană {#dsa}

Dacă locuiești în Uniunea Europeană, poți raporta un conținut ilegal și cu formularul **[discord.com/report](https://discord.com/report)**. Acesta cere linkul mesajului.

## <BotIcon name="Time" />Și după aceea? {#discord-response}

- **Raportul tău este anonim.** Discord nu îi spune persoanei cine a raportat-o.
- **Termenul depinde de gravitate.** Pentru formularul european, Discord își propune 24-48 de ore pentru cazurile grave și cam o săptămână pentru celelalte.
- **Nu primești mereu un răspuns.** Discord poate șterge conținutul, avertiza sau suspenda contul, fără să îți dea detalii.
- **Nu trimite același raport de zece ori:** dublurile încetinesc procesarea.

Între timp, protejează-ți serverul: [dă ban](../features/moderation.mdx#ban) contului și păstrează o evidență cu [logurile](../features/logs.md).
