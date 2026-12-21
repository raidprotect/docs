---
title: Copii de rezervă
description: "Copiile de rezervă RaidProtect salvează structura serverului tău Discord (canale, roluri, permisiuni, setări, emoji-uri) și o restaurează în câteva clicuri după un raid sau o greșeală."
---

O **copie de rezervă** salvează structura serverului tău la un moment dat: categorii, canale, roluri, permisiunile canalelor, setările serverului, emoji-uri, stickere și sunete. După un raid, un cont de staff compromis sau o manevră greșită, o restaurezi din Discord: RaidProtect recreează ce lipsește sau readuce tot serverul așa cum era.

## ⚙️ Deschide copiile de rezervă {#open}

1. Folosește comanda `/backup`, sau [comanda `/settings`](../setup.md#settings) și apoi fila „**Utilitare**”.
2. În `/settings`, apasă „**Configurează**” lângă „**Copii de rezervă**”.

Meniul listează copiile de rezervă ale serverului, cu numele, data, numărul de canale și de roluri, identificatorul (de exemplu `b_4J3`) și persoana care a creat-o. O pictogramă apare după numele unei copii de rezervă când serverul s-a schimbat de atunci. Meniul arată și [cine poate restaura](#access) și [istoricul restaurărilor](#history).

Crearea și redenumirea unei copii de rezervă cer permisiunea „**Administrator**”. Ștergerea ei este rezervată celor care o pot [restaura](#access).

## 💾 Creează o copie de rezervă {#create}

1. În `/backup`, apasă „**Creează**”.
2. Dă-i un nume sau lasă câmpul gol pentru a o numi „Copie de rezervă”: data ei apare întotdeauna alături.

O copie de rezervă este păstrată până când o ștergi.

**Limite:** 1 copie de rezervă fără Premium, 5 cu [Premium](/ro/premium). Când limita este atinsă, șterge o copie de rezervă pentru a crea alta.

| Păstrat într-o copie de rezervă | Nepăstrat |
| --- | --- |
| Categorii și canale, cu permisiunile lor (overrides) | Mesajele |
| Roluri, cu permisiunile și ordinea lor | Membrii și rolurile lor |
| Setările serverului (nume, notificări, canale de sistem…) | Proprietatea serverului |
| Emoji-uri, stickere și sunete | Fișierele pe care Discord nu le mai păstrează |

RaidProtect nu copiază imaginile: un emoji, un sticker, un sunet sau pictograma serverului revin cât timp Discord păstrează fișierul original. În caz contrar, rezultatul restaurării spune asta.

## 🔎 Detaliul unei copii de rezervă {#card}

Apasă „**Deschide**” lângă o copie de rezervă pentru a vedea data ei, persoana care a creat-o și conținutul (categorii, canale, roluri).

Partea „**De la această copie**” numără ce s-a schimbat pe server de atunci: canale și roluri create, șterse sau modificate, setări ale serverului modificate, ordinea canalelor sau a rolurilor schimbată, emoji-uri, stickere și sunete modificate.

Trei butoane:

- „**Restaurează**” deschide [previzualizarea restaurării](#restore), în modul „**Recreează și restabilește**”. Un membru care nu poate restaura vede de ce deasupra copiei de rezervă, iar butonul este gri.
- „**Redenumește**” îi schimbă numele.
- „**Șterge**” o elimină, după confirmare. O copie de rezervă ștearsă nu mai poate fi recuperată. Doar cei care pot restaura au acest buton.

## ♻️ Restaurează o copie de rezervă {#restore}

O restaurare începe întotdeauna cu o **previzualizare**: RaidProtect compară serverul cu copia de rezervă și listează ce va face, fără să modifice nimic.

### Trei moduri {#modes}

Alege modul în meniul „**Mod**” al previzualizării:

| Mod | Ce face RaidProtect |
| --- | --- |
| **Recreează ce lipsește** | Recreează categoriile, canalele, rolurile, emoji-urile, stickerele și sunetele șterse. Nimic nu este șters sau redenumit: ce a fost creat de la copia de rezervă este păstrat. |
| **Recreează și restabilește** | Recreează ce lipsește și readuce ce există ca în copia de rezervă: nume, permisiuni, ordinea canalelor și a rolurilor, setările serverului. Nimic nu este șters. |
| **Înlocuiește serverul** | Aliniază serverul la copia de rezervă: recreează ce lipsește, readuce cum era ce a fost modificat, șterge ce a fost creat de atunci și restabilește ordinea canalelor și a rolurilor. Pictograma, bannerul și imaginile serverului revin și ele. |

Pentru a înlocui serverul, rescrie numele lui, apoi apasă pe „**Confirmă**”, sau pe „**Păstrează serverul așa cum este**” ca să renunți.

:::danger
O înlocuire nu se poate anula. Un canal șters își pierde mesajele, iar un rol șters este scos de la membrii săi.
:::

### Restaurează doar o parte {#partial}

În previzualizare, meniul „**Elemente**” limitează restaurarea la rolurile, canalele și categoriile pe care le alegi. Un canal își aduce categoria cu el. Restul serverului nu este atins.

Emoji-urile, stickerele, sunetele și imaginile serverului revin doar printr-o restaurare completă.

### Ce semnalează previzualizarea {#blocked}

Înainte de a porni ceva, previzualizarea spune ce nu se va putea face:

- un rol plasat deasupra rolului RaidProtect nu poate fi nici recreat, nici modificat, nici șters. Urcă rolul RaidProtect, apoi apasă „**Reîmprospătează**”;
- un rol plasat deasupra celui mai înalt rol al tău nu poate fi nici recreat, nici modificat, nici șters de tine. Proprietarul serverului sau un membru plasat mai sus o poate face;
- rolurile RaidProtect își păstrează permisiunile actuale și nu sunt șterse niciodată;
- rolul unui bot, al unei integrări sau al boost-urilor nu se recreează: doar Discord îl creează;
- un server de comunitate își păstrează întotdeauna canalul de reguli și pe cel de actualizări;
- RaidProtect nu dă o permisiune pe care nu o are el însuși și nu retrage o permisiune pe care nu o are;
- dacă unele canale setează „**Gestionează permisiunile**” în overrides, RaidProtect are nevoie de permisiunea „**Administrator**”: Discord permite asta doar unui administrator. Dă-o rolului RaidProtect în Setările serverului > Roluri, apoi relansează previzualizarea.

Previzualizarea avertizează și când un rol recreat sau modificat va primi permisiuni periculoase, mai ales când le primesc **toți membrii serverului** (@everyone). Continuă doar dacă știi de unde vin aceste permisiuni.

Spune și când un canal recreat va fi gol și ce setări ale RaidProtect vor urma ce este recreat.

### Setările RaidProtect urmează {#rewire}

Când un canal sau un rol folosit de RaidProtect este recreat, setarea care îl viza trece pe versiunea recreată: rolul de jail sau rolul de mute al [sancțiunilor](./sanctions.mdx), canalele [logurilor](./logs.md), canalul și rolul [captcha](./captcha.md), rolurile și canalele ignorate de [anti-spam](./anti-spam.mdx) și de [automod](./automod.md) și celelalte. Rezultatul spune câte setări au urmat.

Dacă canalul captcha dispăruse, captcha s-a dezactivat: reactivează-l în `/settings`.

### În timpul restaurării {#progress}

RaidProtect face aproximativ o modificare pe secundă, pas cu pas: roluri, categorii și canale, permisiunile canalelor, ordine, setările serverului, apoi emoji-uri, stickere și sunete. Restaurarea continuă dacă închizi mesajul. Rezumatul sosește în mesaj (cel mult 14 minute) și în canalul [logurilor RaidProtect](./moderation.mdx#logs), cu detaliul a ce s-a făcut: roluri și canale recreate, readuse cum erau sau șterse, ordine restabilită…

- „**Anulează restaurarea**” o oprește. Ce s-a făcut deja rămâne.
- O singură restaurare pe rând pentru fiecare server.
- Restaurările trec printr-o coadă comună, în care serverele Premium au prioritate.
- Fără Premium, o restaurare la fiecare 10 minute. Cu [Premium](/ro/premium), fără așteptare.

Dacă Discord refuză mai multe modificări la rând (o permisiune retrasă de la RaidProtect, de exemplu), restaurarea se oprește. Rezultatul listează eșecurile și motivul lor: rezolvă ce blochează, apoi relansează previzualizarea pentru a găsi ce a rămas.

## 🔐 Cine poate restaura {#access}

O restaurare recreează, modifică sau șterge canale și roluri. Implicit, **doar proprietarul serverului** poate lansa una.

Proprietarul o poate deschide administratorilor din „**Cine poate restaura**”, în `/backup`:

| Alegere | Cine restaurează |
| --- | --- |
| **Doar proprietarul** | Nimeni altcineva în afară de proprietar. Aceasta este setarea implicită. |
| **Administratorii** | Proprietarul și toți administratorii serverului. |

:::warning
Un cont de administrator compromis ar putea înlocui serverul cu o copie de rezervă. Deschide restaurarea doar administratorilor de încredere.
:::

Cei care pot restaura o copie de rezervă sunt și singurii care o pot șterge.

## 📜 Istoricul restaurărilor {#history}

Butonul „**Istoric**” din `/backup` arată ultimele 10 restaurări ale serverului, de la cea mai recentă la cea mai veche: copia de rezervă și modul folosite, numărul de modificări făcute și de eșecuri, persoana care a lansat-o și când.

Fiecare restaurare are un identificator (de exemplu `r_8KQ2ZD`), reluat în motivul modificărilor din jurnalul de audit al Discord.

[Logurile serverului](./logs.md) notează fiecare copie de rezervă creată sau ștearsă. Restaurările merg în canalul [logurilor RaidProtect](./moderation.mdx#logs).
