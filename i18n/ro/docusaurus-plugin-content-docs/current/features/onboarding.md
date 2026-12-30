---
title: "Mesaj de bun venit Discord și roluri automate"
heading: "Sosiri: întâmpină și filtrează membrii noi"
sidebar_label: Sosiri și bun venit
description: "Întâmpină noii membri ai serverului tău Discord cu un mesaj și un card, dă-le un rol automat și filtrează conturile create recent."
keywords: ["bun venit", "mesaj de întâmpinare", "la revedere", "rol automat", "autorole", "vechime cont", "conturi noi", "poză de profil"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Un membru nou care ajunge pe serverul tău Discord trebuie să se simtă așteptat și să primească rolul potrivit, fără ca cineva din echipă să se ocupe de asta. RaidProtect îi trimite un **mesaj de bun venit** cu un card pe numele lui și îi dă **rolurile automate**. Controlează și **boții** adăugați și ține la distanță **conturile create pentru ocazie**, folosite des la [raiduri](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**La ce folosește:** întâmpină fiecare membru nou, îi dă rolurile și refuză conturile prea recente.
- <BotIcon name="Time" />**Implicit:** niciun mesaj de bun venit cât timp nu ai ales un canal.
- <BotIcon name="Settings" />**Unde îl reglezi:** <SettingsPath to={['Sosiri']} />, lângă [captcha](./captcha.md) și [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Ce se întâmplă când sosește un membru? {#working}

RaidProtect verifică mai întâi contul, apoi îl întâmpină. Un cont refuzat nu primește deci nici rol automat, nici mesaj de bun venit.

1. **Controlează sosirea.** [Modul raid](./raid-mode.md#action), [vârsta minimă a contului](#minage), apoi [captcha](./captcha.md) se aplică, dacă sunt active.
2. **Întâmpină membrul.** Odată admis, membrul primește [rolurile automate](#autorole) și [mesajul de bun venit](#welcome-message).

## <BotIcon name="ChannelText" />Mesaj de bun venit {#welcome-message}

Mesajul de bun venit este trimis în canalul ales de tine când un membru este admis pe server. Conține textul tău, dacă ai scris unul, și un **card de bun venit** generat pentru fiecare membru: avatarul lui, „Bun venit pe” urmat de numele serverului și numărul lui de membru, fără a număra boții.

<Settings start="welcome" />

### Activarea mesajului de bun venit {#welcome-config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Fă clic pe „**Configurează**”, lângă „**Mesaj de bun venit**”.
4. În „**Canal de bun venit**”, alege canalul text în care va fi trimis mesajul. Alegerea unui canal activează mesajul.

Canalul de bun venit nu poate fi cel al captcha, al jail-ului, al HoneyPot sau al DISCON. Dacă canalul este șters, setarea este golită.

Comutatorul din dreapta sus a ecranului activează sau dezactivează mesajul de bun venit. O previzualizare a mesajului apare sub ecran și se actualizează la fiecare modificare.

Butonul „**Elimină canalul**”, afișat sub selector când un canal este ales, îl elimină: mesajul nu mai este atunci postat public, iar doar cardul de bun venit din [Activity-ul captcha](./captcha.md#activity) rămâne activ.

:::info
Ca să recunoască boții, RaidProtect are nevoie de permisiunea **Gestionează serverul**. Fără ea, ecranul mesajului de bun venit te avertizează, iar numărul de pe card, ca și `{server.human_count}`, numără și boții.
:::

### Text și variabile {#welcome-text}

<SettingsPath to={['Sosiri', 'Mesaj de bun venit', 'Conținutul mesajului', 'Text']} />

Scrie mesajul în „**Mesajul 1**” (cel mult 400 de caractere pe mesaj), apoi validează. Lasă toate câmpurile goale ca să trimiți doar cardul: mesajul pleacă atunci fără text, iar cardul și [butoanele](#welcome-buttons) apar singure, fără bara de culoare.

<SettingsModal name="welcomeText" />

**Mai multe mesaje alese aleatoriu:** completează și „**Mesajul 2**” ca să diversifici întâmpinarea. Fiecare sosire primește unul dintre mesajele completate, ales aleatoriu, iar previzualizarea ecranului îl arată pe primul. Ai 2 mesaje în versiunea gratuită, 4 cu [Premium](/premium) („**Mesajul 3 (Premium)**” și „**Mesajul 4 (Premium)**”).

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

<SettingsPath to={['Sosiri', 'Mesaj de bun venit', 'Conținutul mesajului', 'Aspect']} />

Butonul „**Aspect**” deschide o fereastră cu două setări:

<SettingsModal name="welcomeLook" />

| Setare | Alegeri |
|---|---|
| „**Formatul mesajului**” | „**Embed**” *(implicit)*: formatul clasic, textul și cardul într-un embed. „**Componente V2**”: textul, cardul și butoanele într-un singur bloc, cu noul aspect al Discord. |
| „**Fundalul cardului**” | „**RaidProtect**” *(implicit)*: gradientul RaidProtect. „**Uni deschis**” sau „**Uni închis**”: un fundal uni, fără gradient. „**Culoare personalizată**” (<PremiumTag />): culoarea aleasă de tine, cu selectorul de culori „**Culoarea fundalului (premium)**”. |

Fără Premium, o culoare personalizată nu este salvată, dar celelalte alegeri ale tale sunt.

### Opțiuni {#welcome-mention}

<SettingsPath to={['Sosiri', 'Mesaj de bun venit', 'Opțiuni']} />

Rândul „**Opțiuni**” rezumă opțiunile mesajului. Fă clic pe „**Setează**” ca să le schimbi într-o fereastră:

<SettingsModal name="welcomeOptions" />

- „**Menționează membrul**”, bifată implicit: mențiunea lui îl notifică la postarea mesajului său de bun venit. Menționează doar nou-veniții, niciodată `@everyone` sau rolurile.
- „**Șterge mesajul de bun venit dacă membrul pleacă repede**”, debifată implicit: dacă membrul părăsește serverul în 30 de minute (24 de ore cu [Premium](/premium)), mesajul lui de bun venit este șters. Plecările în grup, de exemplu după un raid, sunt tratate împreună.

### Butoane {#welcome-buttons}

<SettingsPath to={['Sosiri', 'Mesaj de bun venit', 'Gestionează butoanele']} />

Poți adăuga sub mesaj butoane care duc la un canal al serverului, de exemplu „Citește regulamentul”. Alege „**Adaugă un buton**”, dă-i un nume și alege canalul de legat.

Îi poți da și un **emoji**: un emoji standard sau un emoji al acestui server (`<:nume:id>`, `:nume:` sau identificatorul lui). Un emoji invalid nu împiedică salvarea: butonul este creat fără emoji.

Pentru a modifica sau a șterge un buton, selectează-l în aceeași listă.

Dacă serverul tău are un Ghid al serverului cu acțiuni, „**Gestionează butoanele**” propune și „**Adaugă din ghidul serverului**” („Preia acțiunile din ghidul serverului tău”). O fereastră „**Butoanele ghidului serverului**” listează acțiunile ghidului: fiecare acțiune bifată devine un buton către canalul ei, cu titlul și emoji-ul ei. Un buton deja existent pentru același canal este înlocuit. Totalul rămâne în limita de mai jos: peste ea, nu se salvează nimic și un mesaj indică maximul.

**Limite:** 2 butoane în versiunea gratuită, 4 butoane în versiunea [premium](/premium). Dacă Premium expiră, rămân afișate doar primele 2 butoane.

### Culoare <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Dă mesajului de bun venit culoarea ta: bara din stânga și cardul primesc aceeași nuanță.

În „**Conținutul mesajului**”, fă clic pe „**Culoare**”, apoi ia o culoare din listă sau alege-o pe a ta cu „**Culoare personalizată**”.

Fără o alegere, mesajul ia culoarea [botului tău personalizat](/premium), altfel culoarea implicită.

</PremiumCard>

### Aflux și raiduri {#welcome-raid}

- **Grupare:** când sosesc mulți membri deodată, sosirile sunt grupate ca să nu inunde canalul.
- **Pauză în timpul unui raid:** atât timp cât [modul anti-raid](./raid-mode.md) al RaidProtect sau [Join lock](./join-lock.mdx) este activ, nu se trimite niciun mesaj de bun venit.

## <BotIcon name="Role" />Roluri automate {#autorole}

Rolurile automate sunt date fiecărui membru nou din clipa sosirii sau după reușita [captcha](./captcha.md), dacă acesta este activ. Ele înlocuiesc vechiul rol automat al captcha, a cărui setare a fost preluată automat.

<SettingsPath to={['Sosiri', 'Roluri automate']} />

Selectează unul sau mai multe roluri. Ca să scoți toate rolurile automate, apasă pe „**Resetează**”.

<Settings start="autorole" />

**Limite:** 3 roluri în versiunea gratuită, 10 roluri în versiunea [premium](/premium).

**Alege roluri fără permisiuni:** un rol dat la sosire nu ar trebui să acorde nicio putere. RaidProtect refuză:

- rolurile gestionate de o integrare;
- rolurile plasate deasupra rolului lui sau al tău;
- rolurile care dau o permisiune de moderare;
- rolul neverificat al captcha.

Te avertizează dacă un rol ales primește permisiuni mai târziu. Când un rol ales are permisiuni refuzate, mesajul de eroare propune un buton „**Retrage aceste permisiuni**” („**Remediază @rol**” dacă sunt mai multe roluri) care le retrage în locul tău. Condițiile sunt aceleași ca la [Rolul de Tag](./tag-role.md): permisiunea **Gestionează rolurile**, rolul plasat mai sus și nicio permisiune pe care nu o ai tu însuți.

:::warning
Dacă serverul tău folosește un alt bot pentru rolul automat, acesta riscă să dea rolul înainte de captcha. Înlocuiește-l cu rolurile automate RaidProtect.
:::

## <BotIcon name="Bots" />Sosirea boților {#bots}

**Antibotul** RaidProtect controlează boții care se alătură serverului tău.

<SettingsPath to={['Sosiri', 'Boți']} />

- **Rolurile boților:** date fiecărui bot de la sosire, **în locul** [rolurilor automate](#autorole). Fără rol ales, boții primesc rolurile automate. **Limite:** 1 rol în versiunea gratuită, 15 cu [Premium](/premium).
- **Exclude boții neautorizați:** orice bot adăugat este exclus, în afară de cazul în care a fost [autorizat](#bypass-bot) înainte. Dezactivat implicit.
- **Gestionarea sosirii boților:** cine poate activa sau dezactiva excluderea și autoriza un bot cu `/bypass bot`.

| Gestionarea sosirii boților | Cine o poate face |
|---|---|
| „**Doar proprietarul**” | Proprietarul serverului. |
| „**Administratori autentificați**” | Membrii cu permisiunea Administrator și o sesiune [Authentication Manager](./authentication-manager.mdx) deschisă pe server. |
| „**Administratori**” | Membrii cu permisiunea Administrator, fără sesiune. |

Implicit, doar proprietarul pe serverele care aveau deja RaidProtect și administratorii autentificați pe cele noi. Proprietarul serverului poate oricând, și doar el schimbă această setare.

Pentru rolurile boților, RaidProtect refuză rolurile gestionate de o integrare, pe cele plasate deasupra rolului lui sau al tău și pe cele care dau permisiunea **Administrator**. Un rol cu o permisiune de moderare este acceptat, cu un avertisment: rezervă-l boților de încredere.

### Autorizarea unui bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

Această comandă urmează [gestionarea sosirii boților](#bots): implicit, trebuie să fii proprietarul serverului sau un administrator autentificat. Înlocuiește `[bot]` cu botul de autorizat: va putea intra pe server **o singură dată**, în următoarele 10 minute, fără să fie exclus. Fără bot, comanda listează boții autorizați în prezent. Fiecare autorizare este notată în loguri.

:::info
RaidProtect are nevoie de permisiunea „**Exclude membri**” și de un rol deasupra celui al botului ca să îl excludă. Altfel, logul indică acest lucru, iar botul rămâne.
:::

## <BotIcon name="Calendar" />Vârsta minimă a contului {#minage}

Raidurile folosesc adesea conturi create chiar înainte. Cere o vârstă minimă pentru conturile Discord ale membrilor noi: conturile prea recente sunt excluse sau puse în așteptare. Filtrul se aplică la fiecare sosire, nu doar în timpul unui raid.

<SettingsPath to={['Sosiri', 'Vârsta minimă a contului']} />

1. În „**Vârsta minimă a contului**”, alege 2 ore, 12 ore, 1 zi sau 2 zile, ori o „**Valoare personalizată**” (de exemplu `0y 3d 1h`, cel mult 10 ani).
2. În „**Acțiune**”, alege ce se întâmplă cu conturile prea recente.

Pentru a dezactiva filtrul, fă clic pe „**Resetează**”. RaidProtect are nevoie de permisiunea `KICK_MEMBERS`.

<Settings start="minage" />

### Acțiuni {#minage-action}

| Acțiune | Efect asupra unui cont prea recent |
|---|---|
| „**Exclude**” (implicit) | Este exclus la fiecare încercare atât timp cât contul lui este prea recent. |
| „**Carantină până la vârsta cerută**” | Intră fără să vadă nimic din server (prin [rolul Jail](./sanctions.mdx#jail)) și iese din carantină imediat ce are vârsta cerută, la data indicată. |
| „**Reține la intrare**” | Este blocat pe un [captcha](./captcha.md) pe care îl poate rezolva doar după ce atinge vârsta cerută. |

Contul primește un mesaj privat cu data de la care va avea acces la server. Excluderile, carantinele și ban-urile sunt notate în canalul de loguri.

Două acțiuni cer o altă setare:

- „**Carantină până la vârsta cerută**” cere un rol Jail, configurat în fila „**Moderare**” > „**Sancțiuni**”. Fără el, RaidProtect îți propune să îl configurezi sau să alegi în schimb „**Ban până la vârsta cerută**”: contul iese de pe server, iar banul lui este ridicat automat la data potrivită.
- „**Reține la intrare**” cere un [captcha](./captcha.md) activ.

### Autorizarea unui cont prea recent {#bypass-minage}

<Command name="/bypass minage [user]" />

Înlocuiește `[user]` cu [ID-ul](../guides/id.mdx) membrului: are 10 minute ca să intre pe server fără să fie blocat de vârsta cerută. Fără utilizator, comanda afișează lista utilizatorilor autorizați în acest moment.

Comanda ridică și carantina unui cont prea recent. `/unjail` nu o ridică: îți indică comanda de folosit.

## Întrebări frecvente {#faq}

### Cum pun un mesaj de bun venit pe Discord?

Cu RaidProtect, dă `/settings`, deschide fila „**Sosiri**” și apasă pe „**Configurează**” lângă „**Mesaj de bun venit**”. Alege un canal: mesajul este activat, cu un text implicit și un card pe numele membrului. Poți apoi schimba [textul](#welcome-text), [aspectul](#welcome-look) și [butoanele](#welcome-buttons).

### Cum dau automat un rol membrilor noi pe Discord?

În `/settings`, deschide fila „**Sosiri**”, apasă pe „**Configurează**” lângă „**Roluri automate**” și selectează rolurile. Fiecare membru nou le primește de la sosire sau după reușita [captcha](./captcha.md), dacă este activ.

### De ce nu se trimite mesajul de bun venit?

Verifică dacă comutatorul este activat și dacă un canal este ales: dacă canalul a fost șters, setarea este golită. Cu un captcha, mesajul pleacă doar după reușita captcha. Este pus în pauză și în timpul unui raid sau al unui [Join lock](./join-lock.mdx).

### Cum împiedic adăugarea de boți pe un server Discord?

Activează „**Exclude boții neautorizați**” în setările [sosirii boților](#bots): orice bot adăugat este exclus, în afară de cazul în care l-ai autorizat înainte cu `/bypass bot [bot]`.

### Este mesajul de bun venit gratuit?

Da, cu cardul, 2 mesaje alese aleatoriu și 2 butoane. [Premium](/premium) trece la 4 mesaje și 4 butoane și adaugă culoarea mesajului și o culoare personalizată pentru fundalul cardului.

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
