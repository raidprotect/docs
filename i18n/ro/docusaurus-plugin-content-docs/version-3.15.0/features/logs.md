---
title: Logurile serverului
description: "Logurile RaidProtect urmăresc tot ce se întâmplă pe serverul tău Discord: canale, roluri, membri, mesaje, vocal, emoji și reacții, cu autorul fiecărei acțiuni."
---

**Logurile serverului** păstrează o urmă a ceea ce se întâmplă pe serverul tău: cine a creat un canal, a schimbat un rol, a șters un mesaj sau a deconectat un membru dintr-un canal vocal. Fiecare log începe cu autorul său („@moderator a creat canalul #general.”) și arată starea dinainte și de după a unei modificări.

## ⚙️ Configurează logurile {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Moderare**”.
3. Apasă „**Configurează**” lângă „**Logurile serverului**”.
4. Alege un canal pentru fiecare familie. [Formatul logurilor](#format) se setează în partea de sus a aceluiași ecran.

Deschide o familie pentru a-i seta tipurile, cu două liste:

- **Tipuri trimise**: debifează un tip ca să nu mai fie trimis nicăieri.
- **Tipuri într-un alt canal**: dă un canal separat unui tip. Un tip fără canal separat folosește canalul familiei sale.

**Limite:** 3 canale de loguri diferite în versiunea gratuită, 15 cu [Premium](/ro/premium). Fără Premium, doar primele 3 canale primesc loguri: celelalte sunt puse pe pauză, iar setările lor se păstrează.

Logurile RaidProtect însuși (canalele „**General**”, „**Moderare**” și „**Captcha**”) se setează separat, în fila „**Utilitare**” > „**Logurile RaidProtect**”: vezi [logurile de moderare](./moderation.mdx#logs).

## 📚 Familii de loguri {#families}

| Familie | Ce se înregistrează |
| --- | --- |
| **Tehnică (server, canale și roluri)** | Modificările serverului. Categorii, canale, canale vocale și fire create, modificate, șterse, în care s-a intrat, din care s-a ieșit sau din care a fost scos un membru, inclusiv permisiunile, și noua ordine a canalelor (cu canalele mutate, cel mult 15). Roluri (și noua lor ordine) și webhookuri. Boți adăugați sau scoși, cu rolul lor, integrări, regulile AutoMod din Discord (cu cuvintele și expresiile adăugate sau scoase) și evenimente programate. Membrii interesați de un eveniment sunt rezervați pentru [Premium](/ro/premium). |
| **Membri** | Sosiri (cu vechimea contului) și plecări (cu data sosirii și rolurile), invitații create sau șterse, regulament acceptat, roluri adăugate sau scoase, porecle, avatare, membri inactivi eliminați și boosturi. |
| **Mesaje** | Mesaje șterse, cu cine le-a șters, mesaje modificate, ștergeri în masă, mesaje fixate sau defixate. |
| **Vocal** <span className="badge-premium">Premium</span> | Intrări, ieșiri cu durata sesiunii, schimbări de canal, microfon, sunet, cameră și partajare de ecran. Acțiunile echipei (dezactivarea microfonului, dezactivarea sunetului, mutarea, deconectarea) sunt separate, cu autorul lor. Stage-uri începute, modificate sau încheiate și membri care vorbesc sau ridică mâna. |
| **Emoji-uri și reacții** | Emoji-uri, stickere și sunete din soundboard create, modificate sau șterse. Imaginea emoji-ului apare lângă log când acesta este creat sau modificat. Reacțiile adăugate sau scoase sunt rezervate pentru [Premium](/ro/premium) și sunt debifate implicit. |

Un mesaj modificat arată starea dinainte și de după. Pentru un mesaj lung, sunt afișate doar rândurile schimbate.

Membrii menționați într-un log apar cu numele lor, chiar dacă nu văd canalul logurilor sau tocmai au părăsit serverul. Nu primesc niciodată notificare. Invitațiile apar ca cod, nu ca link pe care se poate da clic.

Când autorul unei acțiuni a dat un **motiv** (vizibil în jurnalul de audit din Discord), acesta apare în log. Logurile legate de un rol au un buton „**Rol**” care deschide fișa sa [`/roleinfo`](./utilities.mdx#roleinfo), cele legate de un canal sau de un fir au un buton „**Canal**” către [`/channel info`](./utilities.mdx#channel-info), iar cele legate de un emoji au un buton „**Emoji**” către [`/emojis info`](./utilities.mdx#emojis-info).

Mesajele șterse chiar de RaidProtect (anti-spam, HoneyPot, anti-înșelăciune, `/clear`) rămân în logurile modulului respectiv, fără dubluri. Când RaidProtect șterge un mesaj fără sancțiune, de exemplu în timpul [întârzierii înainte de sancțiune a HoneyPot](./honeypot.md#grace), logul mesajului șters se încheie cu cauza: `Honeypot (termen de grație înainte de sancțiune)`.

## 🎨 Formatul logurilor {#format}

Alege formatul din „**Formatul logurilor**”, în partea de sus a ecranului logurilor serverului.

| Format | Afișare |
| --- | --- |
| **Implicit** | Ora, pictograma, mențiunile cu numele lor, apoi detaliile. |
| **Încadrat** | Un chenar colorat pentru fiecare log, cu titlul și detaliile. |
| **Compact** <span className="badge-premium">Premium</span> | Un rând pentru fiecare log: ora, pictograma și mențiunile. |

Un server care pierde Premium revine la formatul Implicit. Alegerea lui se păstrează pentru când revine.

## 🔘 Butoanele logurilor {#buttons}

În funcție de tipul logului, se atașează butoane: „**Vezi canalul**”, „**Vezi mesajul**”, „**Vezi evenimentul**”, „**Vezi emoji-ul**” (linkuri) și „**Info membru**”. „**Info membru**” deschide fișa de moderare a membrului ([`/modview`](./moderation.mdx)) într-o fereastră care preia textele ei; caseta „**Trimite-mi fișa completă, cu acțiunile ei**”, din partea de jos a ferestrei, trimite întreaga fișă în chat, cu butoanele ei. Trebuie să ai acces la comanda `/modview`.

## 💾 Mesaje păstrate în memorie {#cache}

Pentru a regăsi conținutul unui mesaj șters, RaidProtect păstrează mesajele recente în memorie: **30 de minute** în versiunea gratuită, **24 de ore** cu [Premium](/ro/premium). După aceea, logul arată că conținutul nu a fost păstrat. Aceeași fereastră se aplică pentru [`/snipe`](./moderation.mdx#snipe), partea snipe din `/modview` și caseta „**Mesaje pe server**” din [rapoarte](./reports.md).

Cu Premium, atașamentele mesajelor șterse sunt copiate și ele în log (10 MB per fișier, 100 MB per server, cele mai vechi sunt înlocuite primele).
