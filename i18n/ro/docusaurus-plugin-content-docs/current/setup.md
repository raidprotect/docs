---
title: Instalare
description: "Instalează și configurează RaidProtect pe serverul tău Discord în câteva minute, cu asistentul /setup, apoi cu panoul /settings."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Configurarea RaidProtect pe un server Discord","description":"Instalarea și configurarea botului de protecție RaidProtect cu comenzile /setup și /settings.","step":[{"@type":"HowToStep","position":1,"name":"Pornește /setup","text":"Scrie /setup într-un canal în care botul este activ pentru a deschide asistentul de instalare."},{"@type":"HowToStep","position":2,"name":"Alege modulele","text":"Selectează funcțiile de instalat din meniul „Alege modulele de instalat”, apoi apasă pe „Activează”."},{"@type":"HowToStep","position":3,"name":"Validează rezumatul","text":"Botul afișează un rezumat al a ceea ce va crea și va activa. Apasă din nou pe „Activează” pentru a aplica."},{"@type":"HowToStep","position":4,"name":"Ajustează cu /settings","text":"Folosește /settings oricând: panoul grupează setările în cinci file, General, Sosiri, Protecție, Moderare și Utilitare."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect se configurează cu două comenzi: [`/setup`](#install), un asistent care instalează dintr-o dată protecțiile esențiale, și [`/settings`](#settings), panoul în care reglezi oricând tot restul. Acest ghid îți explică cum să le folosești.

## De unde începi {#etapes}

Pentru un server care pornește de la zero, iată ordinea recomandată:

1. **Pornește [`/setup`](#install)** și alege modulele de instalat. RaidProtect creează canalul de loguri, canalele și rolurile necesare, apoi aplică modificările după un rezumat.
2. **Deschide fila „Sosiri” din [`/settings`](#settings)**: setează [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) și [primirea membrilor noi](./features/onboarding.md).
3. **Deschide fila „Moderare”**: verifică canalul de loguri și [sancțiunile](./features/sanctions.mdx) (rolurile de jail și de mute).
4. **Setează [anti-spam](./features/anti-spam.mdx)** în fila „Protecție”: o presetare este de ajuns pentru început.

:::info Comunitate Discord
[Modul Comunitate](./guides/community.md) din Discord este cerut doar de câteva setări, precum blocarea invitațiilor din Auto RaidMode și [blocarea mesajelor private](./features/dm-lock.mdx). Captcha funcționează și fără el.
:::

## Instalare ghidată {#install}

Comanda `/setup` este rezervată administratorilor. Ea instalează dintr-o dată modulele alese, cu valori implicite verificate în practică, pe care le ajustezi apoi în `/settings`.

### 🔧 Alege modulele {#recommended}

1. Rulează comanda `/setup`.
2. În meniul „**Alege modulele de instalat**”, selectează funcțiile dorite: Comenzi prin mesaje, Auto RaidMode, Captcha, Vârsta minimă a contului, Anti-spam, Rapoarte, Rol de Tag, Blocarea mesajelor private și HoneyPot. Modulele deja active sunt bifate din start.
3. Apasă pe „**Activează**”.
4. Botul rezumă ce va crea sau ce va reutiliza. Apasă din nou pe „**Activează**” pentru a aplica sau pe „**Înapoi**” pentru a modifica selecția.

<Settings start="setup" />

La validare, RaidProtect:

- creează canalul `#raidprotect-logs` dacă nu există, vizibil pentru administratori și pentru persoana care a adăugat botul;
- retrage de la `@everyone` permisiunile periculoase (Administrator, Interzice accesul membrilor, Exclude membri, Gestionează serverul, canalele, rolurile, mesajele, webhookurile și firele, Menționează @everyone, Pune membri în timeout);
- activează fiecare modul ales cu valorile lui implicite: prefix `?`, Auto RaidMode la 10 membri în 10 secunde, captcha cu canalul `#verificare` și rolul `@Neverificat`, vârstă minimă de 6 ore, anti-spam și rapoarte activate, rolul `@Tag`, blocarea mesajelor private, canalul-capcană al [HoneyPot](./features/honeypot.md).

:::tip Dezactivarea unui modul
Debifarea unui modul în `/setup` nu îl dezactivează. Pentru a opri o funcție, folosește [`/settings`](#settings).
:::

[Rolurile automate și mesajul de bun venit](./features/onboarding.md) nu fac parte din asistent: setează-le în fila „**Sosiri**” din `/settings`.

### 🧭 Noul asistent de instalare {#wizard}

Un nou asistent `/setup` înlocuiește lista de module cu un parcurs ghidat:

- **Secțiune cu secțiune**: General (cu limba serverului), Sosiri, Protecție și Moderare, câte un pas pe rând. O **vedere condensată** adună totul pe un singur ecran, la un clic distanță.
- **Propuneri adaptate**: în funcție de mărimea serverului, de faptul că este public sau de comunitate sau că are un tag, asistentul bifează din start protecțiile recomandate și spune de ce.
- **Mai multe module**: [mesajul de bun venit](./features/onboarding.md#welcome-message) (cu canalul lui), filtrul [Alte servere](./features/automod.md#servers), care șterge invitațiile către alte servere, și [slowmode-ul preventiv](./features/slowmode.md) ([Premium](/ro/premium)) pe canalul ales de tine. [DISCON](./features/discon.md) este explicat aici: este mereu activ, fără nicio instalare.
- **O verificare înainte de a începe**: semnalează permisiunile care lipsesc lui RaidProtect și rolurile aflate deasupra rolului lui, cu un buton „**Reverifică**”.
- **Un rezumat** al a ceea ce va fi creat, modificat sau setat. Nimic nu se aplică înainte de „**Instalează**”.
- **Un server deja configurat este verificat, nu refăcut**: panoul captcha existent și blocarea mesajelor private deja activă sunt păstrate.
- **Și apoi**: o previzualizare a [auditului de securitate](./features/audit.md) încheie instalarea, cu scurtături pentru a testa captcha, a personaliza mesajul de bun venit sau a deschide toate setările. Un pas eșuat se reia relansând `/setup`.

## Modifică configurația {#settings}

Comanda `/settings` deschide panoul RaidProtect. Este rezervată administratorilor și apare ca mesaj privat temporar, vizibil doar pentru tine.

### 🔍 Panoul {#menu}

Setările sunt grupate în cinci file:

- **General**: [limbă](./language.md), [comenzi prin mesaje](./guides/prefix.md), [permisiuni](./guides/prefix.md#permissions), fusul orar al serverului și [ierarhia rolurilor](#hierarchy).
- **Sosiri**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [vârsta minimă a contului](./features/onboarding.md#minage), [roluri automate](./features/onboarding.md#autorole) și [mesaj de bun venit](./features/onboarding.md#welcome-message).
- **Protecție**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtrul de imagini](./features/scam-images.md), [linkuri](./features/automod.md#links), [alte servere](./features/automod.md#servers) și [extensii de fișiere](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [slowmode preventiv](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx) și [blocarea mesajelor private](./features/dm-lock.mdx).
- **Moderare**: [sancțiuni](./features/sanctions.mdx), [conturi duble](./features/alt-accounts.md)\*, loguri, [rapoarte](./features/reports.md) și [transparență](./features/transparency.md).
- **Utilitare**: [rol de tag](./features/tag-role.md), [blocarea canalelor](./features/channel-lock.md), [rol de serviciu](./features/moderation.mdx#onduty) și memorarea în cache a mesajelor.

\* Face parte din Identity Update, aflat în experimentare și deja disponibil în beta.

Fiecare rând afișează valoarea curentă a setării și un buton: „**Configurează**” deschide un ecran dedicat, „**Modifică**” deschide o fereastră de introducere. Orice modificare se aplică imediat.

`/settings` se deschide chiar dacă RaidProtect nu are permisiunile **Gestionează canalele** sau **Gestionează rolurile**. Fiecare acțiune care are nevoie de ele („**Creează unul pentru mine**”, activarea captcha sau alegerea canalului lui, canalul HoneyPot, al jail-ului, al rapoartelor) refuză atunci, numind permisiunile care lipsesc. Pe ecranul captcha, selectorul de canal și butoanele „**Creează**” și „**Activează**” sunt estompate cât timp RaidProtect nu are **Exclude membri** și **Gestionează rolurile**.

După o actualizare, o insignă **Nou** semnalează timp de două săptămâni setările tocmai apărute, precum și fila lor cât timp nu ai deschis-o.

Explorează panoul de mai jos, butoanele pot fi apăsate:

<Settings start="home:arrivals" />

:::info Funcții Premium
Ecranele rezervate [Premium](/ro/premium) pot fi totuși consultate.
:::

### 🕒 Fus orar {#timezone}

Fusul orar este folosit pentru tot ce publică RaidProtect la oră fixă, precum [rezumatele de transparență](./features/transparency.md#recaps).

1. Rulează comanda `/settings`.
2. În fila „**General**”, apasă pe „**Modifică**” lângă „**Fus orar**”.
3. Alege decalajul tău UTC sau introdu un identificator de fus orar, precum `Europe/Paris`, pentru ca ora de vară să fie gestionată automat.

Fără setare, serverul este în UTC.

### 🪜 Ierarhia rolurilor {#hierarchy}

Discord lasă un bot să gestioneze doar rolurile aflate sub cel mai înalt rol al său. Un rol aflat deasupra lui RaidProtect nu poate fi nici dat, nici retras de el, iar el nu poate sancționa un membru care îl poartă. Ecranul „**Ierarhie**” face bilanțul:

1. Rulează comanda `/settings`.
2. În fila „**General**”, apasă pe „**Verifică**” lângă „**Ierarhie**”.

<Settings start="hierarchy" />

Ecranul arată poziția celui mai înalt rol al lui RaidProtect, apoi:

- **Setări care nu pot funcționa**: rolurile aflate deasupra lui RaidProtect pe care el trebuie totuși să le dea sau să le retragă, precum rolul de jail sau un rol automat, cu setarea care le folosește.
- **Roluri deasupra lui RaidProtect**: fiecare cu numărul lui de membri. RaidProtect nu poate sancționa acești membri.
- **Roluri gestionate de o integrare**: cele ale unui bot, ale boosturilor sau ale unui abonament. Nimeni nu le dă manual; dacă sunt deasupra lui RaidProtect, ele doar îl împiedică să sancționeze membrii care le poartă.

Pentru a remedia, deschide Setările serverului > Roluri, trage rolul lui RaidProtect deasupra rolurilor pe care trebuie să le gestioneze, apoi apasă pe „**Reverifică**”. „**Cum ridici RaidProtect**” îți reamintește acești pași.

:::info
Poți muta un rol doar sub cel mai înalt rol al tău, cu excepția cazului în care ești proprietarul serverului.
:::

### 🔄 Resetează o setare {#reset}

1. Navighează la setarea dorită.
2. Apasă pe „**Resetează**”.

Resetarea se aplică imediat, fără confirmare. Doar acțiunile distructive, precum ștergerea captcha, îți cer o confirmare.

### 🎨 Personalizează botul <span className="badge-premium">Premium</span> {#customize}

Butonul „**Personalizează**”, din josul panoului, schimbă aspectul lui RaidProtect pe serverul tău: poreclă, avatar, banner, font, efect și culorile poreclei.

<Settings start="customize" />

Imaginile acceptate sunt PNG, JPEG, GIF sau WebP, până la 10 MB. Dacă Premium se încheie, avatarul, bannerul și stilul poreclei revin la cele ale lui RaidProtect; porecla este păstrată.

## Ce configurație alegi pentru serverul tău? {#quelle-config}

Asistentul `/setup` acoperă deja esențialul. Dacă pornești de la zero sau dacă îți pregătești instalarea cu o IA, găsește ce se potrivește serverului tău: fiecare nevoie trimite la funcția care îi răspunde.

- **[Raiduri](/ro/learn/discord-raid), valuri de conturi care sosesc dintr-o dată**: [Auto RaidMode](./features/raid-mode.md) blochează sau filtrează sosirile cât timp durează atacul, iar [DISCON](./features/discon.md) îți permite să întărești tot serverul cu un singur clic.
- **[Spam](/ro/learn/spam-discord), reclame, linkuri de înșelătorie**: [anti-spam](./features/anti-spam.mdx) sancționează automat, iar [HoneyPot](./features/honeypot.md) prinde în capcană conturile de spam.
- **[Boți](/ro/learn/self-bot) care intră în masă**: [captcha](./features/captcha.md) îi pune pe toți cei care sosesc să dovedească faptul că sunt oameni, iar [vârsta minimă a contului](./features/onboarding.md#minage) îndepărtează conturile create cu o zi înainte.
- **Înșelătorii prin imagini** (giveaway-uri false, phishing): [filtrul de imagini](./features/scam-images.md) le detectează și le șterge.
- **Un risc de [nuke](/ro/learn/discord-nuke) sau conturi de staff piratate**: aplică [privilegiul minim](/ro/learn/least-privilege) și [Authentification Manager](./features/authentication-manager.mdx).
- **O comunitate care te poate ajuta la moderare**: activează [rapoartele](./features/reports.md).

Ajustează apoi [sancțiunile](./features/sanctions.mdx) (excludere, timeout, ban, jail) pentru serverul tău.

:::info O problemă de configurare?
Dacă întâmpini o problemă, consultă secțiunea [Disfuncționalități](./guides/malfunctions.md) sau intră pe [serverul nostru de suport](https://raidprotect.bot/discord) pentru ajutor.
:::
