---
title: "RaidProtect nu funcționează: ce faci?"
sidebar_label: Probleme de funcționare
description: "Eroare la comandă, anti-spam care nu reacționează, captcha ocolit: soluții pentru cele mai frecvente probleme RaidProtect pe Discord."
keywords: ["nu răspunde", "nu merge", "nu mai funcționează", "bug", "offline", "problemă", "permisiune lipsă"]
---

RaidProtect afișează o eroare, nu sancționează un spammer sau lasă membri să intre fără captcha? Această pagină adună cele mai frecvente probleme de pe un server Discord și cum le rezolvi.

Verifică mai întâi două lucruri, utile în majoritatea cazurilor de mai jos:
- RaidProtect are permisiunea **Administrator**;
- rolul lui este plasat la nivelul administratorilor. Ecranul [„**Ierarhie**”](../setup.md#hierarchy) din `/settings` listează rolurile plasate deasupra lui.

Dacă problema ta nu este în această pagină sau dacă soluția nu ajunge, [contactează suportul nostru](https://raidprotect.bot/discord).

## Botul afișează o eroare când dau o comandă {#commands}

Mesajul de eroare indică adesea ce nu merge, dar poate fi și unul mai general. Încearcă în această ordine:

1. **Fă ce ți se indică.** Dacă botul îți cere să faci ceva, fă-o.
2. **Verifică parametrii comenzii.** Uită-te în [lista comenzilor](../commands.mdx) ca să vezi cum se scrie. Parantezele pătrate (`[]`) nu se tastează.
3. **Verifică permisiunile botului**: permisiunea **Administrator** și un rol la nivelul administratorilor.
4. **Reia comanda.** Problema poate fi trecătoare.

Eroarea persistă? [Contactează suportul nostru](https://raidprotect.bot/discord).

## Canalul de loguri al botului nu s-a creat singur {#logs}

RaidProtect te anunță despre acțiunile lui într-un canal de loguri. Îl creează când intră pe serverul tău pentru prima dată. Dacă canalul nu există:

1. **Dă-i botului permisiunea Administrator.** Deschide setările rolurilor serverului și acordă-o rolului RaidProtect.
2. **Relansează instalarea** cu [comanda `/setup`](../setup.md#install): canalul de loguri se creează odată cu ea.
3. **Alege tu un canal** dacă nimic nu merge: <SettingsPath to={['Utilitare', 'Logurile RaidProtect']} />, butonul „**Configurează**”.

Pe acest ecran alegi un canal general și, dacă vrei, un canal pentru moderare și altul pentru captcha. Lăsate goale, acestea două folosesc canalul general.

## Un utilizator a făcut spam, dar botul nu l-a sancționat {#anti-spam}

Începe cu o simulare. În ecranul „**Mesaje**” al [anti-spam](../features/anti-spam.mdx), apasă „**Simulează**”. Pentru un membru, un canal și un tip de spam date, RaidProtect îți spune dacă anti-spam s-ar declanșa și, dacă nu, de ce (modul oprit, canal sau rol ignorat, membru deasupra botului…). [Comanda `/feedback`](../features/utilities.mdx#feedback) propune și ea acest diagnostic când raportezi un bug de anti-spam.

Iată cauzele posibile:

- **Botul cere oprirea spamului, dar nu sancționează.** Probabil îi lipsește o permisiune: trebuie să fie Administrator, cu un rol la nivelul administratorilor. Ecranul [„**Ierarhie**”](../setup.md#hierarchy) din `/settings` listează rolurile plasate deasupra lui.
- **Canalul este ignorat.** Verifică canalele ignorate din configurarea anti-spam. Un canal al cărui nume conține „spam” este ignorat și el, atâta timp cât comutatorul „**Ignoră canalele „spam””** este [activat](../features/anti-spam.mdx#ignore).
- **Spammerul face parte din staff.** Membrii care au Administrator, Gestionează serverul sau Gestionează mesajele sunt ignorați atâta timp cât nu ai ignorat tu niciun rol sau membru. Dacă testezi anti-spam pe propriul server, este deci posibil să nu te detecteze.
- **Spamul este prea scurt.** Anti-spam reacționează la un volum de mesaje, nu la un mesaj izolat.
- **Sancțiunea este dezactivată.** Verifică-o pe cea a [declanșatorului](../features/anti-spam.mdx#triggers) în cauză.

Dacă un spam tot nu este detectat, [contactează-ne pe serverul nostru de suport](https://raidprotect.bot/discord) cu o **captură de ecran a problemei**.

## Utilizatorii au acces la server fără să treacă de captcha {#captcha}

Cauza se află cel mai des în **configurarea serverului tău**:

- **Este captcha activat?** Este o funcție opțională. Activeaz-o în <SettingsPath to={['Sosiri', 'Captcha']} />, urmând [pagina captcha](../features/captcha.md#config).
- **Care este declanșarea lui?** Pe „**Automată**”, captcha se aplică doar în timpul unui raid sau al unui nivel [DISCON](../features/discon.md) ridicat: în restul timpului, cei care sosesc intră direct. Alege „**Permanentă**” ca fiecare nou sosit să treacă prin captcha.
- **Dă un alt bot un rol la sosire?** Acel rol poate deschide canalele tale înainte de captcha. Înlocuiește-l cu [rolurile automate RaidProtect](../features/onboarding.md#autorole), date după ce captcha este trecut.
- **Îl ocolește un rol sau un canal?** Ecranul captcha semnalează canalele încă vizibile pentru rolul de verificare și rolurile care dau acces la server fără să treacă de el, cu un buton pentru a corecta.

Canalul de verificare nu apare pentru membrii noi? Urmează ghidul [Onboarding Discord și captcha](./onboarding.md).

## Comanda /snipe nu găsește niciun mesaj {#snipe}

[Comanda `/snipe`](../features/moderation.mdx#snipe) citește mesajele pe care RaidProtect le păstrează în memorie timp de 30 de minute (24 de ore în [Premium](/premium)). Fără anti-spam sau raportări active, nu se păstrează nimic implicit.

Activează „**Memorarea în cache a mesajelor**” în <SettingsPath to={['Utilitare', 'Memorarea în cache a mesajelor']} />. Pot fi regăsite doar mesajele șterse după activare.

## Utilizatorii pot în continuare să vorbească când blochez un canal {#lock}

[Comanda `/lock`](../features/channel-lock.md#lock) **acționează doar asupra rolului `@everyone`**. Dacă un alt rol are permisiunea explicită de a scrie în acel canal, membrii lui pot în continuare să vorbească.

În permisiunile canalului, pune „**Trimite mesaje**” pe bara oblică (/) pentru acel rol, în loc de bifa verde:

![Captură de ecran a configurării blocării canalului](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
