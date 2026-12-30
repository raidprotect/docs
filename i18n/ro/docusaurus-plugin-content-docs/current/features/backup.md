---
title: "Copie de rezervă server Discord: creează și restaurează"
heading: "Copii de rezervă: restaurează serverul după o problemă"
sidebar_label: Copii de rezervă
description: "Fă copii de rezervă ale serverului tău Discord, restaurează-l după un raid și anulează modificările unui membru în câteva clicuri."
keywords: ["backup", "restaurare server", "recuperare canal șters", "canale șterse", "nuke", "server distrus", "moderator rău intenționat", "copie server", "anulare modificări"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Un raid, un [cont de staff compromis](/learn/hacked-account) sau o greșeală de manevrare? Cu copiile de rezervă RaidProtect, readuci serverul tău Discord cum era, fără să refaci totul manual.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**La ce servește:** să-ți regăsești canalele, rolurile și permisiunile lor după un raid sau o greșeală.
- <BotIcon name="Time" />**Implicit:** o copie de rezervă automată îți permite să te întorci cu 2 zile. Pornește la primul tău `/backup`.
- <BotIcon name="Settings" />**Unde o găsești:** `/backup` sau <SettingsPath to={['Utilitare', 'Copii de rezervă']} />

</InBrief>

| Situația ta | Ce ai de făcut |
| --- | --- |
| Un membru a [stricat tot](/learn/discord-nuke), sau un canal a fost șters din greșeală | [Revino la starea anterioară](#undo): sunt anulate doar modificările alese. |
| Tot serverul este afectat | [Restaurează o copie de rezervă](#restore): serverul revine la starea dintr-o zi precisă. |
| Pregătești o schimbare mare | [Creează o copie de rezervă](#create) înainte să începi. |

## <BotIcon name="Info" />Cum funcționează? {#working}

RaidProtect păstrează două lucruri pentru tine:

- **Starea serverului** de acum 2 zile: este [copia de rezervă automată](#automatic). Pornește la primul tău `/backup`.
- **Fiecare modificare făcută de atunci**, cu autorul și data ei: asta îți permite să [revii la starea anterioară](#undo). Nimic de activat.

Poți adăuga propriile copii de rezervă. RaidProtect nu restaurează niciodată nimic singur: o **previzualizare** arată ce se va schimba, și nimic nu se mișcă până nu confirmi.

<Command name="/backup" />

Totul se întâmplă în această comandă. Apasă butoanele ca să încerci:

<Settings start="backup" />

## <BotIcon name="Backup" />Creează o copie de rezervă {#create}

1. În `/backup`, apasă „**Creează**”.
2. Dă-i un nume, apoi trimite.

Este păstrată până o ștergi. Ai dreptul la **1 copie de rezervă**, sau **5** cu <PremiumTag />.

| Păstrat | Nepăstrat |
| --- | --- |
| Categorii, canale și permisiunile lor | Mesajele |
| Roluri, permisiunile și ordinea lor | Membrii și rolurile lor |
| Setările serverului | |
| Emoji-uri, stickere și sunete | |

### Detaliul unei copii de rezervă {#card}

Apasă „**Deschide**” ca să vezi ce conține o copie de rezervă și ce s-a schimbat pe server de atunci. Meniul „**…**” permite să o redenumești sau să o ștergi.

## <BotIcon name="Time" />Copia de rezervă automată {#automatic}

Există una pe server. Avansează în fiecare zi, ca să ai mereu o stare recentă la îndemână, chiar dacă nu ai creat niciodată o copie de rezervă.

**Deschide `/backup` o dată chiar acum**: asta o pornește.

| | Fără Premium | <PremiumTag /> |
| --- | --- | --- |
| Poți merge înapoi până la | 2 zile | 30 de zile |

- Nu intră în limita ta de copii de rezervă.
- Dacă RaidProtect este expulzat în timpul unui raid, o regăsești când îl inviți din nou. Funcționează doar dacă `/backup` a mai fost deschis o dată înainte.
- Deschisă pentru prima dată după un raid, arată totuși serverul dinaintea modificărilor din ultimele 2 zile (30 cu Premium).

<details>
<summary>De ce meniul afișează „În pregătire”?</summary>

RaidProtect îți citește serverul, imediat după prima deschidere a `/backup`. Așteaptă câteva momente, apoi redeschide meniul.

</details>

## <BotIcon name="Rollback" />Revino la starea anterioară {#undo}

Revenirea la starea anterioară anulează **doar modificările pe care le alegi**. Restul serverului nu se mișcă.

1. În `/backup`, deschide „**Copie de rezervă automată**”.
2. Dacă e nevoie, filtrează după membru, după perioadă sau după tip, apoi apasă „**Vezi modificările**”.
3. Bifează modificările de anulat. Cu un filtru, sunt deja bifate.
4. Apasă „**Vezi previzualizarea**” ca să verifici ce se va schimba.
5. Apasă „**Revino la starea anterioară**”.

<Settings start="backupAuto" />

### După un cont compromis {#undo-member}

1. **Retrage-i membrului permisiunile, sau banează-l.** Altfel poate relua în timp ce RaidProtect repară.
2. În „**Filtrează după membru**”, alege contul lui.
3. În „**Filtrează după perioadă**”, indică momentul în care a început totul.

Tot ce a schimbat de atunci este deja bifat: rămâne doar să verifici previzualizarea.

### Filtrele {#undo-filters}

Cele trei filtre se combină. Pentru o perioadă precisă, apasă „**Alege date…**” și scrie, de exemplu, `14/12 18:00` sau `2026-12-14 18:00`.

O revenire la starea anterioară anulează **cel mult 500 de modificări**. Dincolo de această limită, pornește una a doua, sau [restaurează o copie de rezervă](#restore).

### Ce se anulează {#undo-kinds}

| Se anulează | Nu se anulează |
| --- | --- |
| Canale, categorii și roluri create, șterse sau modificate | Mesaje șterse |
| Setările serverului | Membri expulzați sau banați |
| Emoji-uri, stickere, sunete, webhookuri și evenimente | Boți și integrări eliminate |
| Roluri date sau retrase unui membru, porecle | Invitații, thread-uri și reguli AutoMod șterse |
| Boți, invitații, thread-uri și reguli AutoMod adăugate | |

:::warning
Un canal recreat revine **fără mesajele lui**. Un [webhook](/learn/discord-webhook) recreat își schimbă adresa: înlocuiește-o pe cea veche peste tot unde o foloseai.
:::

<details>
<summary>O modificare bifată nu apare în previzualizare?</summary>

Previzualizarea spune câte modificări sunt lăsate deoparte și de ce:

- serverul este deja cum era;
- canalul sau rolul modificat nu mai există: bifează și ștergerea lui ca să îl regăsești;
- rolul este deasupra celui al RaidProtect: urcă rolul RaidProtect, apoi apasă „**Reîmprospătează**”;
- lipsesc informații pentru a o anula.

</details>

<details>
<summary>Lista modificărilor este goală?</summary>

RaidProtect citește modificările din jurnalul de acțiuni al Discord: are nevoie de permisiunea „**Vezi jurnalul de audit**”. Nu trebuie să activezi [logurile](./logs.md).

</details>

## <BotIcon name="Refresh" />Restaurează o copie de rezervă {#restore}

1. În `/backup`, apasă „**Deschide**” lângă o copie de rezervă, apoi „**Restaurează**”.
2. Alege un [mod](#modes).
3. Citește previzualizarea, apoi confirmă.

<Settings start="backupRestore" />

### Ce mod să alegi? {#modes}

| Mod | Recreează ce lipsește | Readuce ce s-a schimbat | Șterge ce este nou |
| --- | :---: | :---: | :---: |
| **Recreează ce lipsește** | Da | Nu | Nu |
| **Recreează și restabilește** | Da | Da | Nu |
| **Înlocuiește serverul** | Da | Da | Da |

Dacă ai îndoieli, păstrează „**Recreează și restabilește**”: nimic nu este șters.

:::danger
„**Înlocuiește serverul**” nu se anulează. Un canal șters își pierde mesajele, iar un rol șters este retras membrilor lui. De aceea RaidProtect îți cere să copiezi numele serverului înainte de a începe.
:::

### Restaurează doar o parte {#partial}

În previzualizare, meniul „**Elemente**” permite să alegi doar anumite roluri, canale sau categorii. Emoji-urile, stickerele, sunetele și imaginile serverului revin doar cu o restaurare completă.

<details>
<summary>Previzualizarea spune că un element nu poate fi restaurat?</summary>

| Ce blochează | Ce ai de făcut |
| --- | --- |
| Rolul este deasupra celui al RaidProtect | Urcă rolul RaidProtect, apoi apasă „**Reîmprospătează**”. |
| Rolul este deasupra rolului tău | Cere proprietarului, sau unui membru aflat mai sus. |
| RaidProtect nu are permisiunea de redat | Dă-o rolului RaidProtect. |
| Un canal reglează „**Gestionează permisiunile**” | Dă permisiunea „**Administrator**” RaidProtect: Discord o cere. |
| Este rolul unui bot sau al boosturilor | Nimic: doar Discord îl poate recrea. |

RaidProtect nu șterge niciodată propriile roluri, nici canalul regulilor și cel al actualizărilor dintr-un server de comunitate.

</details>

<details>
<summary>Previzualizarea vorbește despre permisiuni periculoase?</summary>

Un rol va primi permisiuni sensibile, uneori chiar **toți membrii serverului** (`@everyone`). Continuă doar dacă știi de unde vin.

</details>

<details>
<summary>Un emoji sau o imagine nu a revenit?</summary>

RaidProtect nu copiază imaginile. Ele revin cât timp Discord păstrează fișierul original. Altfel, rezultatul îți spune.

</details>

## <BotIcon name="Activity" />În timpul operațiunii {#progress}

RaidProtect face modificările una câte una. Poți închide mesajul: totul continuă, iar rezumatul ajunge în [logurile RaidProtect](./moderation.mdx#logs). Poți și să anulezi, dar ce s-a făcut deja rămâne.

<details>
<summary>De ce nu pornește imediat?</summary>

O singură operațiune rulează o dată pe server, iar o coadă de așteptare este comună tuturor serverelor. Un server care a făcut deja multe modificări într-o oră așteaptă și el puțin: ecranul arată ora de pornire, și totul începe fără tine. Serverele [Premium](/premium) trec înaintea celorlalte și merg mai repede.

</details>

<details>
<summary>Există eșecuri în rezultat?</summary>

Rezultatul dă motivul fiecărei erori. Corectează ce blochează, apoi relansează previzualizarea: ea arată doar ce mai rămâne de făcut.

</details>

### Setările tale RaidProtect urmează {#rewire}

Un canal de loguri sau un rol de jail șters, apoi recreat? RaidProtect folosește noua versiune, fără nimic de reglat. Singura excepție: dacă canalul [captcha](./captcha.md) dispăruse, reactivează captcha în `/settings`.

## <BotIcon name="Key" />Cine poate restaura? {#access}

Implicit, **doar proprietarul serverului** poate restaura, reveni la starea anterioară sau șterge o copie de rezervă. Îl poate permite tuturor administratorilor în `/backup` > „**Cine poate restaura**”.

Administratorii pot oricând să creeze o copie de rezervă și să vadă lista modificărilor.

:::warning
Un cont de administrator compromis ar putea înlocui tot serverul. Deschide restaurarea doar dacă ai încredere în fiecare administrator.
:::

## <BotIcon name="AuditLogs" />Istoric {#history}

Butonul „**Istoric**” din `/backup` arată ultimele 10 restaurări și reveniri la starea anterioară: cine, când și rezultatul. [Logurile serverului](./logs.md) notează și fiecare copie de rezervă creată sau ștearsă.

## Întrebări frecvente {#faq}

### Cum recuperez un canal Discord șters?

Rulează `/backup` și deschide „**Copie de rezervă automată**”. Apasă „**Vezi modificările**”, bifează ștergerea canalului, verifică previzualizarea, apoi apasă „**Revino la starea anterioară**”. Canalul este recreat cu permisiunile lui, dar fără mesaje. Te poți întoarce cu 2 zile, 30 cu [Premium](/premium). Implicit, [doar proprietarul serverului](#access) poate face asta.

### Pot recupera mesajele unui canal Discord șters?

Nu. O copie de rezervă conține canalele, rolurile, permisiunile și setările serverului, niciodată mesajele. Un canal recreat revine gol.

### Cum fac o copie de rezervă a serverului meu Discord?

Rulează `/backup`, apasă „**Creează**”, dă un nume copiei de rezervă, apoi trimite. Este păstrată până o ștergi. În plus, RaidProtect actualizează zilnic o copie de rezervă automată, de îndată ce ai deschis `/backup` o dată.

### Ce fac dacă un cont de staff a fost compromis?

Retrage-i mai întâi permisiunile membrului sau banează-l. În `/backup`, deschide apoi „**Copie de rezervă automată**” și filtrează modificările pe acest membru: poți [anula tot ce a schimbat](#undo-member) fără să atingi restul serverului.

### Este copia de rezervă a serverului gratuită?

Da. Ai dreptul la 1 copie de rezervă creată de tine, pe lângă copia automată care merge înapoi cu 2 zile. Cu [Premium](/premium), treci la 5 copii de rezervă și 30 de zile, iar operațiunile tale trec înaintea celorlalte în coadă.
