---
title: "Loguri Discord: urmărește tot ce se întâmplă"
heading: "Loguri: află cine a făcut ce pe serverul tău"
sidebar_label: Logurile serverului
description: "Află cine a șters un mesaj, a creat un canal sau a schimbat un rol pe serverul tău Discord: logurile RaidProtect notează fiecare acțiune și autorul ei."
keywords: ["istoric mesaje", "mesaj șters", "mesaj editat", "jurnal", "cine a șters", "monitorizare", "canal vocal"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Un mesaj a dispărut, un canal și-a schimbat numele, un membru și-a pierdut rolul: cine a făcut asta? **Logurile serverului** RaidProtect păstrează urma a ceea ce se întâmplă pe serverul tău Discord: cine a creat un canal, a schimbat un rol, a șters un mesaj sau a deconectat un membru dintr-un canal vocal. Fiecare log începe cu autorul lui („@moderator a creat canalul #general.”) și arată starea dinainte și de după a unei modificări.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**La ce servește:** să știi cine a făcut ce, și când, pe serverul tău.
- <BotIcon name="ChannelText" />**Cum sunt organizate:** logurile sunt împărțite în 5 familii, și alegi un canal pentru fiecare.
- <BotIcon name="Settings" />**Unde le reglezi:** <SettingsPath to={['Moderare', 'Logurile serverului']} />

</InBrief>

## <BotIcon name="Settings" />Configurează logurile {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă „**Configurează**” lângă „**Logurile serverului**”.
4. Alege un canal pentru fiecare familie. [Formatul logurilor](#format) se setează în partea de sus a aceluiași ecran.

Fiecare familie grupează mai multe tipuri de loguri. Deschide o familie ca să le reglezi unul câte unul, cu două liste:

- **Tipuri trimise**: debifează un tip ca să nu mai fie trimis nicăieri.
- **Tipuri într-un alt canal**: dă un canal separat unui tip. Un tip fără canal separat folosește canalul familiei sale.

Poți folosi **3 canale de loguri diferite**, sau **15** cu <PremiumTag />. Fără Premium, doar primele 3 canale primesc loguri: celelalte sunt puse în pauză și setările lor sunt păstrate.

Logurile RaidProtect însuși (canalele „**General**”, „**Moderare**” și „**Captcha**”) se reglează separat, în <SettingsPath to={['Utilitare', 'Logurile RaidProtect']} />. Ele sunt explicate împreună cu [logurile de moderare](./moderation.mdx#logs).

## <BotIcon name="Filter" />Familiile de loguri {#families}

| Familie | Ce se înregistrează |
| --- | --- |
| **Tehnică (server, canale și roluri)** | **Server:** modificările lui.<br />**Canale:** categorii, canale, canale vocale și fire create, modificate sau șterse, inclusiv permisiunile. Fire la care s-a intrat, de la care s-a ieșit sau din care a fost scos un membru. Noua ordine a canalelor, cu canalele mutate (cel mult 15).<br />**Roluri și webhookuri:** schimbările lor și noua ordine a rolurilor.<br />**Boți și integrări:** boți adăugați sau scoși, cu rolul lor, integrări.<br />**AutoMod din Discord:** regulile lui, cu cuvintele și expresiile adăugate sau scoase.<br />**Evenimente programate:** schimbările lor și membrii interesați <PremiumTag />. |
| **Membri** | Sosiri (cu vechimea contului) și plecări (cu data sosirii și rolurile), invitații create sau șterse, regulament acceptat, roluri adăugate sau scoase, porecle, avatare, membri inactivi eliminați și boosturi. |
| **Mesaje** | Mesaje șterse, cu cine le-a șters, mesaje modificate, ștergeri în masă, mesaje fixate sau defixate. |
| **Vocal** <PremiumTag /> | Sosiri, plecări cu durata sesiunii, schimbări de canal, microfon, sunet, cameră și partajare de ecran. Acțiunile staffului (dezactivare microfon, dezactivare sunet, mutare, deconectare) sunt separate, cu autorul lor. Conferințe pornite, modificate sau încheiate și membri care vorbesc sau ridică mâna. |
| **Emoji-uri și reacții** | Emoji-uri, stickere și sunete din soundboard create, modificate sau șterse. Imaginea emoji-ului apare lângă log când este creat sau modificat. Reacțiile adăugate sau scoase <PremiumTag /> sunt debifate implicit. |

### Ce arată un log {#content}

Un mesaj modificat arată starea dinainte și de după. Pentru un mesaj lung, sunt afișate doar rândurile schimbate.

Membrii menționați într-un log apar cu numele lor, chiar dacă nu văd canalul logurilor sau tocmai au părăsit serverul. Nu primesc niciodată notificare. Invitațiile apar ca cod, nu ca link pe care se poate da clic.

Când autorul unei acțiuni a dat un **motiv** (vizibil în jurnalul de audit Discord), acesta apare în log.

### Mesaje șterse de RaidProtect {#raidprotect-deletions}

Mesajele șterse de RaidProtect însuși (anti-spam, HoneyPot, anti-înșelătorii, `/clear`) rămân în logurile modulului în cauză, fără dubluri. Când RaidProtect șterge un mesaj fără sancțiune, de exemplu în [termenul de grație înainte de sancțiune al HoneyPot](./honeypot.md#grace), logul mesajului șters se încheie cu cauza: `Honeypot (termen de grație înainte de sancțiune)`.

## <BotIcon name="Custom" />Formatul logurilor {#format}

Alege formatul din „**Formatul logurilor**”, în partea de sus a ecranului logurilor serverului.

| Format | Afișare |
| --- | --- |
| **Implicit** | Ora, pictograma, mențiunile cu numele lor, apoi detaliile. |
| **Încadrat** | Un chenar colorat pentru fiecare log, cu titlul și detaliile. |
| **Compact** <PremiumTag /> | Un rând pe log: ora, pictograma și mențiunile. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Un server care pierde Premium revine la formatul Implicit. Alegerea lui se păstrează pentru când revine.

## <BotIcon name="Search" />Butoanele logurilor {#buttons}

În funcție de tipul de log, sub el apar butoane:

| Buton | Ce face |
| --- | --- |
| „**Vezi canalul**”, „**Vezi mesajul**”, „**Vezi evenimentul**”, „**Vezi emoji-ul**” | Un link către elementul în cauză. |
| „**Rol**” | Deschide fișa [`/roleinfo`](./utilities.mdx#roleinfo) a rolului. |
| „**Canal**” | Deschide fișa [`/channel info`](./utilities.mdx#channel-info) a canalului sau a firului. |
| „**Emoji**” | Deschide fișa [`/emojis info`](./utilities.mdx#emojis-info) a emoji-ului. |
| „**Info membru**” | Deschide fișa de moderare a membrului ([`/modview`](./moderation.mdx)) într-o fereastră. Trebuie să ai acces la comanda `/modview`. |

Fereastra „**Info membru**” preia textele fișei. Ca să primești fișa întreagă în chat, cu butoanele ei, bifează „**Trimite-mi fișa completă, cu acțiunile ei**” în josul ferestrei.

## <BotIcon name="Time" />Mesaje în memorie {#cache}

Ca să regăsească conținutul unui mesaj șters, RaidProtect păstrează mesajele recente în memorie: **30 de minute** în versiunea gratuită, **24 de ore** cu [Premium](/premium). Pentru asta, activează [memorarea în cache a mesajelor](./utilities.mdx#message-cache) în fila „**Utilitare**”. Este deja activă dacă [anti-spamul](./anti-spam.mdx) sau [rapoartele](./reports.md) sunt active. Dincolo de această durată, logul arată că conținutul nu a fost păstrat. Aceeași durată se aplică pentru [`/snipe`](./moderation.mdx#snipe), partea snipe din `/modview` și caseta „**Mesaje pe server**” din [rapoarte](./reports.md).

Cu <PremiumTag />, atașamentele mesajelor șterse sunt copiate și ele în log: 10 MB pe fișier, 100 MB pe server. Cele mai vechi sunt înlocuite primele.

## Întrebări frecvente {#faq}

### Cum aflu cine a șters un mesaj pe Discord?

În [logurile serverului](#config), alege un canal pentru familia „**Mesaje**”. Fiecare mesaj șters este notat acolo, cu persoana care l-a șters. Conținutul lui este afișat dacă [memorarea în cache a mesajelor](#cache) este activă și dacă mesajul are mai puțin de 30 de minute, sau mai puțin de 24 de ore cu [Premium](/premium).

### Cum activez logurile pe un server Discord?

Rulează `/settings`, deschide fila „**Moderare**”, apoi apasă „**Configurează**” lângă „**Logurile serverului**”. Alege apoi un canal pentru fiecare familie de loguri.

### De ce nu apare conținutul unui mesaj șters în loguri?

Fie [memorarea în cache a mesajelor](#cache) era dezactivată, fie mesajul era prea vechi: RaidProtect le păstrează 30 de minute, sau 24 de ore cu [Premium](/premium). Logul arată atunci că conținutul lui nu a fost păstrat.

### Cum aflu cine a deconectat un membru dintr-un canal vocal?

Familia „**Vocal**”, rezervată [Premium](/premium), notează acțiunile staffului cu autorul lor: dezactivarea microfonului sau a sunetului, mutarea sau deconectarea unui membru.

### Sunt gratuite logurile Discord ale RaidProtect?

Da, cu 3 canale de loguri diferite și 30 de minute de mesaje în memorie. [Premium](/premium) trece la 15 canale și 24 de ore și adaugă logurile vocale, reacțiile, formatul Compact și copierea atașamentelor șterse.
