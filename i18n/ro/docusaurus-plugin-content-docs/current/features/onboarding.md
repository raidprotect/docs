---
title: Sosiri și bun venit
description: "Mesajul de bun venit RaidProtect îi întâmpină pe noii membri ai serverului tău Discord, le dă rolurile și filtrează conturile prea recente."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Funcția de **bun venit** RaidProtect se ocupă de noii membri ai serverului tău Discord din clipa în care sosesc: un **mesaj de bun venit** cu un card pe numele lor, **roluri automate** și o **vârstă minimă a contului** care ține la distanță conturile create pentru ocazie, adesea folosite în [raiduri](/ro/learn/discord-raid). Aceste trei setări se află în fila „**Sosiri**” din `/settings`, lângă [captcha](./captcha.md) și [Auto RaidMode](./raid-mode.md).

## ❓ Cum funcționează? {#working}

Când un utilizator intră pe serverul tău, [modul anti-raid](./raid-mode.md#action), [vârsta minimă a contului](#minage), apoi [captcha](./captcha.md) se aplică înainte de admiterea lui. Odată admis, primește [rolurile automate](#autorole) și [mesajul de bun venit](#welcome-message).

## 👋 Mesajul de bun venit {#welcome-message}

Mesajul de bun venit este trimis în canalul ales de tine când un membru este admis pe server. Conține un **card de bun venit** generat pentru fiecare membru (avatarul lui, „Bun venit pe” urmat de numele serverului și numărul lui de membru, fără a număra boții), precedat de textul tău, dacă ai scris unul. Pentru a recunoaște boții, RaidProtect are nevoie de permisiunea **Gestionează serverul**: fără ea, ecranul mesajului de bun venit te avertizează, iar numărul de pe card, ca și `{server.human_count}`, numără și boții.

<Settings start="welcome" />

### Activarea mesajului de bun venit {#welcome-config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Fă clic pe „**Configurează**”, lângă „**Mesaj de bun venit**”.
4. În „**Canal de bun venit**”, alege canalul text în care va fi trimis mesajul. Alegerea unui canal activează mesajul.

Butonul „**Elimină canalul**”, afișat sub selector când un canal este ales, îl elimină: mesajul nu mai este atunci postat public, iar doar cardul de bun venit din [Activity-ul captcha](./captcha.md#activity) rămâne activ.

Comutatorul din dreapta sus a ecranului activează sau dezactivează mesajul de bun venit. O previzualizare a mesajului apare sub ecran și se actualizează la fiecare modificare.

:::info
Canalul de bun venit nu poate fi cel al captcha, al jail-ului, al HoneyPot sau al DISCON. Dacă canalul este șters, setarea este golită.
:::

### Text și variabile {#welcome-text}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Fă clic pe „**Configurează**”, lângă „**Mesaj de bun venit**”.
4. În „**Conținutul mesajului**”, fă clic pe „**Text**”.
5. Scrie mesajul în „**Mesajul 1**” (cel mult 400 de caractere per mesaj), apoi validează. Lasă toate câmpurile goale ca să trimiți doar cardul: mesajul pleacă atunci fără text, iar cardul și [butoanele](#welcome-buttons) apar singure, fără bara colorată.

<SettingsModal name="welcomeText" />

**Mai multe mesaje alese aleatoriu:** completează și „**Mesajul 2**” ca să diversifici întâmpinarea. Fiecare sosire primește unul dintre mesajele completate, ales aleatoriu, iar previzualizarea ecranului îl arată pe primul. Ai 2 mesaje în versiunea gratuită, 4 cu [Premium](/ro/premium) („**Mesajul 3 (Premium)**” și „**Mesajul 4 (Premium)**”).

Atât timp cât nu ai setat niciodată un text, mesajul îl folosește pe cel implicit, „Bun venit `{user.mention}` pe **`{server.name}`**! 🎉”, în limba serverului. Poți folosi aceste variabile:

| Variabilă | Înlocuită cu |
|---|---|
| `{user.mention}` | Mențiunea membrului |
| `{user.name}` | Numele lui de utilizator |
| `{user.displayname}` | Numele lui afișat |
| `{user.id}` | [ID-ul](../guides/id.mdx) lui |
| `{user.created}` | Data creării contului lui, în formă relativă (de exemplu „acum 3 ani”) |
| `{server.name}` | Numele serverului |
| `{server.member_count}` | Numărul de membri ai serverului |
| `{server.human_count}` | Numărul de membri ai serverului, fără boți |
| `{server.id}` | ID-ul serverului |

:::tip
`{user.created}` ajută echipa ta să observe dintr-o privire un cont creat chiar în ziua respectivă, de exemplu: „Bun venit `{user.mention}`, cont creat `{user.created}`.”
:::

### Aspect {#welcome-look}

Butonul „**Aspect**”, din „**Conținutul mesajului**”, deschide o fereastră cu două setări:

<SettingsModal name="welcomeLook" />

| Setare | Alegeri |
|---|---|
| „**Formatul mesajului**” | „**Embed**” *(implicit)*: formatul clasic, textul și cardul într-un embed. „**Componente V2**”: textul, cardul și butoanele într-un singur bloc, cu noul aspect al Discord. |
| „**Fundalul cardului**” | „**RaidProtect**” *(implicit)*: gradientul RaidProtect. „**Uni deschis**” sau „**Uni închis**”: un fundal uni, fără gradient. „**Culoare personalizată**” (**Premium**): culoarea ta preferată, cu selectorul de culori „**Culoarea fundalului (premium)**”. |

Fără Premium, o culoare personalizată nu este salvată, dar celelalte alegeri ale tale sunt.

### Opțiuni {#welcome-mention}

Rândul „**Opțiuni**” rezumă opțiunile mesajului. Fă clic pe „**Setează**” ca să le schimbi într-o fereastră:

<SettingsModal name="welcomeOptions" />

- „**Menționează membrul**”, bifată implicit: mențiunea lui îl notifică la postarea mesajului său de bun venit. Menționează doar nou-veniții, niciodată @everyone sau rolurile.
- „**Șterge mesajul de bun venit dacă membrul pleacă repede**”, debifată implicit: dacă membrul părăsește serverul în 30 de minute (24 de ore cu [Premium](/ro/premium)), mesajul lui de bun venit este șters. Plecările în grup, de exemplu după un raid, sunt tratate împreună.

### Butoane {#welcome-buttons}

Poți adăuga sub mesaj butoane care duc către un canal al serverului, de exemplu „Citește regulamentul”.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Fă clic pe „**Configurează**”, lângă „**Mesaj de bun venit**”.
4. În „**Gestionează butoanele**”, alege „**Adaugă un buton**”.
5. Dă un nume butonului, alege canalul de legat și, dacă dorești, un **emoji**: un emoji standard sau un emoji al acestui server (`<:nume:id>`, `:nume:` sau ID-ul lui). Un emoji invalid nu împiedică salvarea: butonul este creat fără emoji.

Pentru a modifica sau a șterge un buton, selectează-l în aceeași listă.

Dacă serverul tău are un Ghid al serverului cu acțiuni, „**Gestionează butoanele**” propune și „**Adaugă din ghidul serverului**” („Preia acțiunile din ghidul serverului tău”). O fereastră „**Butoanele ghidului serverului**” listează acțiunile ghidului: fiecare acțiune bifată devine un buton către canalul ei, cu titlul și emoji-ul ei. Un buton deja existent pentru același canal este înlocuit. Totalul rămâne în limita de mai jos: peste ea, nu se salvează nimic și un mesaj indică maximul.

**Limite:** 2 butoane în versiunea gratuită, 4 butoane în versiunea [premium](/ro/premium). Dacă Premium expiră, rămân afișate doar primele 2 butoane.

### Culoare <span className="badge-premium">Premium</span> {#welcome-color}

Cu [Premium](/ro/premium), fă clic pe „**Culoare**” în „**Conținutul mesajului**” ca să alegi culoarea barei din stânga mesajului: o culoare RaidProtect din listă sau orice culoare cu selectorul de culori „**Culoare personalizată**”. Dacă o schimbi, înlocuiește culoarea aleasă din listă. Fără o alegere, mesajul preia culoarea poreclei botului, dacă l-ai [personalizat](/ro/premium), altfel culoarea implicită. Cardul de bun venit este nuanțat cu aceeași culoare.

### Aflux și raiduri {#welcome-raid}

- **Grupare:** când sosesc mulți membri deodată, sosirile sunt grupate ca să nu inunde canalul.
- **Pauză în timpul unui raid:** atât timp cât [modul anti-raid](./raid-mode.md) al RaidProtect sau [Join lock](./join-lock.mdx) este activ, nu se trimite niciun mesaj de bun venit.

## 🏷️ Roluri automate {#autorole}

Rolurile automate sunt date fiecărui membru nou din clipa sosirii sau după reușita [captcha](./captcha.md), dacă acesta este activ. Ele înlocuiesc vechiul rol automat al captcha, a cărui setare a fost preluată automat.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Fă clic pe „**Configurează**”, lângă „**Roluri automate**”.
4. Selectează unul sau mai multe roluri.

Pentru a retrage toate rolurile automate, fă clic pe „**Resetează**”.

<Settings start="autorole" />

**Limite:** 3 roluri în versiunea gratuită, 10 roluri în versiunea [premium](/ro/premium).

:::warning
Alege roluri fără permisiuni: un rol dat la sosire nu ar trebui să acorde nicio putere. RaidProtect refuză rolurile gestionate de o integrare, pe cele aflate deasupra rolului lui sau al tău, pe cele care dau o permisiune de moderare și rolul neverificat al captcha. Te avertizează dacă un rol ales primește permisiuni mai târziu. Când un rol ales are permisiuni refuzate, caseta de eroare propune un buton „**Retrage aceste permisiuni**” („**Remediază @rol**” dacă sunt mai multe roluri) care le retrage în locul tău, cu aceleași condiții ca pentru [Rolul de Tag](./tag-role.md): permisiunea **Gestionează rolurile**, rol aflat mai sus și nicio permisiune pe care nu o ai tu însuți.
:::
:::info
Dacă serverul tău folosește un alt bot pentru rolul automat, acesta riscă să dea rolul înainte de captcha. Înlocuiește-l cu rolurile automate RaidProtect.
:::

## 🤖 Sosirea boților {#bots}

Acesta este **antibotul** RaidProtect: controlează boții care intră pe serverul tău.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Fă clic pe „**Configurează**”, lângă „**Boți**”.

- **Rolurile boților**: date fiecărui bot din clipa sosirii, **în locul** [rolurilor automate](#autorole). Fără un rol ales, boții primesc rolurile automate. **Limite:** 1 rol în versiunea gratuită, 15 cu [Premium](/ro/premium).
- **Exclude boții neautorizați**: orice bot adăugat este exclus, în afară de cazul în care a fost [autorizat](#bypass-bot) înainte. Dezactivat implicit.
- **Gestionarea sosirii boților**: cine poate activa sau dezactiva excluderea și autoriza un bot cu `/bypass bot`: „**Doar proprietarul**”, „**Administratori autentificați**” (permisiunea Administrator și o sesiune [Authentication Manager](./authentication-manager.mdx) deschisă pe server) sau „**Administratori**” (permisiunea Administrator este suficientă). Proprietarul serverului poate oricând, și doar el schimbă această setare. Implicit: doar proprietarul pe serverele care aveau deja RaidProtect, administratori autentificați pe cele noi.

RaidProtect refuză rolurile gestionate de o integrare, pe cele aflate deasupra rolului lui sau al tău și pe cele care dau permisiunea **Administrator**. Un rol cu o permisiune de moderare este acceptat, cu un avertisment: rezervă-l boților de încredere.

### Autorizarea unui bot {#bypass-bot}

Folosește comanda: ```/bypass bot [bot]```

Înlocuiește `[bot]` cu botul de autorizat: va putea intra pe server **o singură dată**, în următoarele 10 minute, fără să fie exclus. Fără bot, comanda listează boții autorizați în prezent. Fiecare autorizare este notată în logurile tale.

:::info
RaidProtect are nevoie de permisiunea „**Exclude membri**” și de un rol deasupra celui al botului ca să îl excludă. Altfel, logul indică acest lucru, iar botul rămâne.
:::

## 🎂 Vârsta minimă a contului {#minage}

Pentru a întări securitatea, poți cere o vârstă minimă pentru conturile Discord ale noilor membri. Conturile create chiar înainte de un raid nu trec de poartă. Filtrul se aplică la fiecare sosire.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Fă clic pe „**Configurează**”, lângă „**Vârsta minimă a contului**”.
4. În „**Vârsta minimă a contului**”, alege 2 ore, 12 ore, 1 zi sau 2 zile ori o „**Valoare personalizată**” (de exemplu `0y 3d 1h`, cel mult 10 ani).
5. În „**Acțiune**”, alege ce se întâmplă cu conturile prea recente.

Pentru a dezactiva filtrul, fă clic pe „**Resetează**”. RaidProtect are nevoie de permisiunea `KICK_MEMBERS`.

<Settings start="minage" />

### Acțiuni {#minage-action}

| Acțiune | Efect asupra unui cont prea recent |
|---|---|
| „**Exclude**” (implicit) | Este exclus la fiecare încercare atât timp cât contul lui este prea recent. |
| „**Carantină până la vârsta cerută**” | Intră fără să vadă nimic din server (prin [rolul Jail](./sanctions.mdx#jail)) și iese din carantină imediat ce are vârsta cerută, la data indicată. |
| „**Reține la intrare**” | Este blocat pe un [captcha](./captcha.md) pe care îl poate rezolva doar după ce atinge vârsta cerută. |

Contul primește un mesaj privat cu data de la care va avea acces la server. Excluderile, carantinele și ban-urile sunt notate în canalul de loguri.

:::info
- „**Carantină până la vârsta cerută**” cere un Rol de Jail, configurat în fila „**Moderare**” > „**Sancțiuni**”. Fără el, RaidProtect îți propune să îl configurezi sau să revii la „**Ban până la vârsta cerută**”: contul iese de pe server, iar banul lui este ridicat automat la data potrivită.
- „**Reține la intrare**” cere un [captcha](./captcha.md) activ.
:::

### 🎫 Bypass pentru vârsta minimă {#bypass-minage}

Folosește comanda: ```/bypass minage [user]```

Înlocuiește `[user]` cu [ID-ul](../guides/id.mdx) dorit; acesta va avea 10 minute ca să intre pe server fără să fie blocat de vârsta cerută. Poți folosi comanda și fără a specifica un utilizator, pentru a afla lista actuală a utilizatorilor cu bypass. Ea ridică și carantina unui cont prea recent. `/unjail` nu o ridică: indică comanda de folosit.

## Întrebări frecvente {#faq}

### Când este trimis mesajul de bun venit?

Când membrul este admis: imediat la sosire dacă captcha nu se aplică, altfel după reușita captcha. Nu este trimis în timpul unui raid sau al unui Join lock.

### Se poate elimina cardul de bun venit?

Nu, cardul de bun venit este atașat fiecărui mesaj de bun venit. Îi poți schimba în schimb fundalul în [Aspect](#welcome-look): gradientul RaidProtect, un fundal uni deschis sau închis ori o culoare aleasă de tine cu Premium.

### Câte roluri automate se pot da?

3 roluri în versiunea gratuită și 10 cu Premium. Rolurile care au o permisiune de moderare sunt refuzate.

### Sunt rolurile automate date înainte de captcha?

Nu. Când captcha se aplică membrului, rolurile lui automate îi sunt date după reușita captcha.

### Ce vârstă minimă să aleg?

O valoare de la câteva ore la 1 zi este suficientă ca să îndepărteze majoritatea conturilor create pentru un raid, fără să îi deranjeze pe membrii adevărați. [Comanda `/setup`](../setup.md) fixează 6 ore implicit.

### Este banat un cont prea recent?

Nu, nu implicit: este exclus la fiecare încercare. Îl poți pune și în carantină până la vârsta cerută sau îl poți reține în spatele captcha. Banul temporar este doar o soluție de rezervă când rolul Jail nu este configurat.
