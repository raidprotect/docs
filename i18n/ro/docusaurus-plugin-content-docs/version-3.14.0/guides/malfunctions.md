---
title: Probleme de funcționare
description: "O problemă cu RaidProtect? Găsești aici soluțiile pentru cele mai frecvente probleme de funcționare, ca să-ți pui botul din nou pe picioare."
---

O problemă cu RaidProtect? Soluția se găsește probabil aici.

Uneori, nu totul funcționează așa cum era prevăzut. Iată **cele mai frecvente probleme** pe care le poți întâlni și cum să le rezolvi. 🤗 

Dacă această pagină nu răspunde unei probleme pe care o întâmpini, [**nu ezita să contactezi suportul nostru**](https://raidprotect.bot/discord), care te va ajuta cu plăcere!

## Botul afișează o eroare când dau o comandă {#commands}

Dacă o comandă nu se execută cu succes, **RaidProtect poate afișa o eroare** în locul rezultatului așteptat. În cele mai multe cazuri, mesajul conține o indicație, dar se poate să fie unul mai general. Iată cum rezolvi această problemă în majoritatea cazurilor. 🧐 

- **Fă ce ți se indică.** Unele erori explică limpede problema. Dacă botul îți cere să faci ceva, fă-o.

- **Verifică parametrii comenzii.** Se poate ca pur și simplu comanda să fie scrisă greșit, uită-te în ajutor ca să vezi cum se folosește. Nu uita că parantezele pătrate ([]) nu se includ.

- **Verifică permisiunile botului.** Acesta trebuie să aibă permisiunea **Administrator** și să fie la nivelul administratorilor în ierarhia rolurilor.

- **Reia comanda.** Uneori, problema se rezolvă fără să știm de ce.

Dacă tot primești o eroare după ce ai urmat aceste sfaturi, [contactează suportul nostru](https://raidprotect.bot/discord) ca să te putem ajuta. 🤝 

## Canalul de loguri al botului nu s-a creat singur {#logs}

Ca să te anunțe despre acțiunile pe care le face, RaidProtect are nevoie de un canal de loguri. Acest canal este creat automat când botul intră prima dată, dar uneori nu se creează niciun canal. Iată cum remediezi problema. ⚙️ 

- **Asigură-te că botul este Administrator.** Pentru buna funcționare a botului, este necesar să îi dai permisiunea Administrator. Dacă nu este făcut, mergi în setările rolurilor și acordă această permisiune rolului RaidProtect. Îți rămâne doar să inițializezi manual botul ca totul să funcționeze (vezi imediat mai jos)!

- **Verifică dacă botul este inițializat corect.** Acest lucru se face în mod normal automat, dar poți forța inițializarea cu [comanda `/setup`](../setup.md#install). Canalul de loguri ar trebui să se creeze automat.

- **Setează manual un canal.** Dacă nimic nu funcționează, nu intra în panică, poți alege tu însuți canalul de loguri! Rulează [comanda `/settings`](../setup.md#settings), deschide fila „**Utilitare**”, apoi apasă „**Configurează**” lângă „**Logurile RaidProtect**”. Poți alege acolo un canal general și, dacă vrei, un canal dedicat moderării și altul pentru captcha: lăsate goale, aceste două revin la canalul general.

## Un utilizator a făcut spam, dar botul nu l-a sancționat {#anti-spam}

[Anti-spam](../features/anti-spam.mdx) este una dintre funcțiile principale ale RaidProtect și poate fi enervant dacă nu funcționează. Dar fii liniștit, de cele mai multe ori nu este nimic grav. 😇 

- **Dacă anti-spam cere oprirea spamului**, dar nu sancționează, probabil este vorba de lipsa permisiunilor. Ține minte, botul trebuie să aibă permisiunea Administrator și să fie la nivelul administratorilor în ierarhia rolurilor. Ecranul [„**Ierarhie**”](../setup.md#hierarchy) din `/settings` listează rolurile plasate deasupra lui.

- **Verifică configurarea anti-spam.** Este o prostie, dar unii uită că au ignorat un canal. Un canal al cărui nume conține „spam” este, de asemenea, mereu ignorat.

- **Pornește o simulare.** În ecranul „**Mesaje**” al anti-spam, butonul „**Simulează**” îți spune, pentru un membru, un canal și un tip de spam date, dacă anti-spam s-ar declanșa și, dacă nu, de ce (modul oprit, canal sau rol ignorat, membru deasupra botului…). [Comanda `/feedback`](../features/utilities.mdx#feedback) propune și ea acest diagnostic când raportezi un bug de anti-spam.

- **Verifică permisiunile spammerului.** Membrii staff-ului (Administrator, Gestionează serverul, Gestionează mesajele) sunt ignorați atâta timp cât nu ai ignorat tu însuți niciun rol sau membru. Dacă testezi anti-spam pe propriul server, este deci posibil să nu te detecteze.

- **Este spamul destul de lung?** Anti-spam reacționează la un volum de mesaje, nu la un mesaj izolat. Nu te grăbi prea tare și verifică dacă sancțiunea [declanșatorului](../features/anti-spam.mdx#triggers) în cauză nu este dezactivată.

Dacă, în ciuda tuturor, un spam tot nu este detectat, [contactează-ne pe serverul nostru de suport](https://raidprotect.bot/discord) atașând o **captură de ecran a problemei**.

## Utilizatorii au acces la server fără să treacă de captcha {#captcha}

Această problemă este destul de frecventă, dar depinde de **configurarea serverului tău**. Să vedem cum o remediezi. 🏥 

- **Ai un rol automat?** Dacă ai configurat un bot (altul decât RaidProtect) să dea un rol celor care sosesc pe serverul tău, acesta poate interfera cu captcha. Înlocuiește-l cu [rolurile automate RaidProtect](../features/onboarding.md#autorole), date după ce captcha este trecut.

- **Ai activat captcha?** Este o funcție opțională: activeaz-o în fila „**Sosiri**” din [`/settings`](../setup.md#settings). Consultă [pagina dedicată captcha](../features/captcha.md#config) ca să afli mai multe.

- **Care este declanșarea lui?** Pe „**Automată**”, captcha se aplică doar în timpul unui raid sau al unui nivel [DISCON](../features/discon.md) ridicat: în restul timpului, cei care sosesc intră direct. Alege „**Permanentă**” ca fiecare nou sosit să treacă prin captcha.

- **Îl ocolește un rol sau un canal?** Ecranul captcha semnalează canalele încă vizibile pentru rolul de verificare și rolurile care dau acces la server fără să treacă de el, cu un buton pentru a corecta.

## Comanda /snipe nu găsește niciun mesaj {#snipe}

[Comanda `/snipe`](../features/moderation.mdx#snipe) citește mesajele pe care RaidProtect le păstrează în memorie timp de 30 de minute (24 de ore în [Premium](/ro/premium)). Fără anti-spam sau raportări active, această memorare în cache este oprită implicit: activează „**Memorarea în cache a mesajelor**” în fila „**Utilitare**” din [`/settings`](../setup.md#settings). Pot fi regăsite doar mesajele șterse după activarea ei.

## Utilizatorii pot în continuare să vorbească când blochez un canal {#lock}

Comanda de blocare pare magică, dar are și ea punctele ei slabe. Așa cum este [notat în această documentație](../features/channel-lock.md#lock), comanda **acționează doar asupra rolului @everyone**. Asta înseamnă că, dacă în canalul pe care vrei să îl blochezi un rol are explicit permisiunea de a vorbi, va putea să o facă totuși. Fiindcă o imagine face cât o mie de cuvinte, iată cum arată concret. 🔍 

![Captură de ecran a configurării blocării canalului](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
