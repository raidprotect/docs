---
title: "Instalare RaidProtect pe serverul tău Discord"
sidebar_label: Instalare
description: "Instalează RaidProtect pe serverul tău Discord în câteva minute: asistentul /setup activează protecțiile recomandate, /settings le reglează pe restul."
keywords: ["instalare", "invitare bot", "adăugare bot", "configurare", "primii pași", "prima utilizare"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Instalarea RaidProtect pe un server Discord","description":"Instalează și configurează botul de protecție RaidProtect cu comenzile /setup și /settings.","step":[{"@type":"HowToStep","position":1,"name":"Pornește /setup","text":"Scrie /setup într-un canal în care botul este activ ca să deschizi asistentul de instalare."},{"@type":"HowToStep","position":2,"name":"Alege protecțiile","text":"Parcurge secțiunile General, Sosiri, Protecție și Moderare. Protecțiile recomandate pentru serverul tău sunt deja bifate: ajustează-le."},{"@type":"HowToStep","position":3,"name":"Validează rezumatul","text":"Botul afișează un rezumat al a ceea ce va crea, modifica și regla. Apasă „Instalează” ca să îl aplici."},{"@type":"HowToStep","position":4,"name":"Ajustează cu /settings","text":"Folosește /settings oricând: panoul de control grupează setările în cinci file, General, Sosiri, Protecție, Moderare și Utilitare."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Tocmai ai adăugat RaidProtect pe serverul tău Discord? Două comenzi sunt de ajuns ca să îl configurezi: [`/setup`](#install) instalează dintr-o dată protecțiile recomandate, iar [`/settings`](#settings) îți permite apoi să reglezi tot, oricând vrei. Botul nu este încă pe serverul tău? [Invită-l](https://raidprotect.bot/invite) mai întâi.

## <BotIcon name="Info" />De unde începi {#etapes}

Pentru un server care pornește de la zero, urmează această ordine:

1. **Verifică locul botului.** RaidProtect are nevoie de permisiunea **Administrator** și de un rol la nivelul celui al administratorilor: nu poate sancționa membrii [aflați deasupra lui](#hierarchy).
2. **Pornește [`/setup`](#install)** și alege protecțiile de instalat. RaidProtect creează canalul de loguri, canalele și rolurile necesare, după ce îți arată un rezumat.
3. **Reglează sosirile** în fila „**Sosiri**” din [`/settings`](#settings): [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) și [întâmpinarea noilor membri](./features/onboarding.md).
4. **Reglează sancțiunile** în fila „**Moderare**”: [rolurile de jail și de mute](./features/sanctions.mdx). [Canalul de loguri](./features/moderation.mdx#logs) al RaidProtect se verifică în fila „**Utilitare**”.
5. **Reglează [anti-spamul](./features/anti-spam.mdx)** în fila „**Protecție**”: un preset este de ajuns ca să începi.

:::info Comunitate Discord
Doar câteva setări cer [modul Comunitate](./guides/community.md) din Discord, precum blocarea invitațiilor din Auto RaidMode și [blocarea mesajelor private](./features/dm-lock.mdx). Captcha funcționează fără el.
:::

## <BotIcon name="Succeed" />Instalează protecțiile cu /setup {#install}

<Command name="/setup" />

Asistentul te ghidează secțiune cu secțiune. Nimic nu este creat sau modificat înainte de rezumatul final, cu excepția limbii, care se aplică imediat ce o alegi.

### Urmează asistentul {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Rulează comanda `/setup`. Dacă RaidProtect nu are toate permisiunile, sau dacă există roluri deasupra celui al lui, asistentul te anunță. Când apare un buton „**Reverifică**”, corectează, apoi apasă pe el.
2. Parcurge secțiunile **General**, **Sosiri**, **Protecție** și **Moderare** cu „**Următorul**”. În fiecare, bifează protecțiile dorite. Ca să vezi totul pe un singur ecran, apasă „**Vedere condensată**”.
3. Apasă „**Continuă**” ca să afișezi rezumatul a ceea ce va fi creat, modificat sau reglat.
4. Apasă „**Instalează**” ca să aplici.

Asistentul bifează deja protecțiile recomandate pentru serverul tău, după mărimea lui, după cum este public, de comunitate sau are un tag, și îți spune de ce. Iată ce propune fiecare secțiune, cu ce setare de pornire:

| Secțiune | Protecție | Setare de pornire |
|---|---|---|
| **General** | [Limba](./language.md) serverului | Cea a serverului tău Discord |
| | [Comenzi prin mesaje](./guides/prefix.md) | Prefix `?` |
| **Sosiri** | [Auto RaidMode](./features/raid-mode.md) | 10 membri în 10 secunde |
| | [Captcha](./features/captcha.md) | Canalul `#verificare` și rolul `@Neverificat` |
| | [Vârsta minimă a contului](./features/onboarding.md#minage) | 6 ore |
| | [Mesaj de bun venit](./features/onboarding.md#welcome-message) | În canalul ales de tine |
| **Protecție** | [Anti-spam](./features/anti-spam.mdx) | Activat |
| | [Alte servere](./features/automod.md#servers) | Șterge invitațiile către alte servere |
| | [HoneyPot](./features/honeypot.md) | Un canal-capcană |
| | [Slowmode preventiv](./features/slowmode.md) <PremiumTag /> | Pe canalul ales de tine |
| | [Blocarea mesajelor private](./features/dm-lock.mdx) | Activată |
| **Moderare** | [Rapoarte](./features/reports.md) | Activate |
| | [Rol de Tag](./features/tag-role.md) | Rolul `@Tag` |

[DISCON](./features/discon.md) este explicat și în asistent: este mereu activ, nu ai nimic de instalat. [Rolurile automate](./features/onboarding.md#autorole) nu sunt acolo: reglează-le în fila „**Sosiri**” din `/settings`.

### Ce schimbă RaidProtect pe serverul tău {#changes}

Pe lângă protecțiile alese, instalarea:

- **creează canalul `#raidprotect-logs`** dacă nu există, vizibil pentru administratori și pentru persoana care a adăugat botul;
- **retrage de la `@everyone` permisiunile periculoase**: Administrator, Banează, Exclude, Gestionează serverul, canalele, rolurile, mesajele, webhookurile și firele, Menționează `@everyone`, Timeout.

La final, o previzualizare a [auditului de securitate](./features/audit.md) îți arată ce se mai poate îmbunătăți. Scurtături îți permit să testezi captcha, să personalizezi mesajul de bun venit sau să deschizi toate setările.

### Repornește /setup mai târziu {#rerun}

Poți reporni `/setup` pe un server deja configurat, sau ca să reiei un pas eșuat. Protecțiile active sunt deja bifate și nu sunt refăcute: panoul captcha existent și blocarea mesajelor private deja activă sunt păstrate.

:::warning Dezactivarea unei protecții
Debifarea unei protecții în `/setup` nu o dezactivează. Ca să o oprești, folosește [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Modifică configurația cu /settings {#settings}

<Command name="/settings" />

Această comandă deschide panoul de control al RaidProtect, într-un mesaj temporar vizibil doar pentru tine.

### Panoul de control {#menu}

Explorează-l mai jos, butoanele se pot apăsa:

<Settings start="home:arrivals" />

Fiecare rând afișează valoarea curentă a setării și un buton: „**Configurează**” deschide un ecran dedicat, „**Modifică**” deschide o fereastră de introducere. Orice modificare se aplică imediat.

| Filă | Ce reglezi acolo |
|---|---|
| **General** | [Limba](./language.md), [comenzile prin mesaje](./guides/prefix.md), [permisiunile](./guides/prefix.md#permissions), [fusul orar](#timezone) al serverului și [ierarhia rolurilor](#hierarchy) |
| **Sosiri** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [vârsta minimă a contului](./features/onboarding.md#minage), [rolurile automate](./features/onboarding.md#autorole) și [mesajul de bun venit](./features/onboarding.md#welcome-message) |
| **Protecție** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtrul de imagini](./features/scam-images.md), [linkuri](./features/automod.md#links), [alte servere](./features/automod.md#servers) și [extensii de fișiere](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [slowmode preventiv](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) și [blocarea mesajelor private](./features/dm-lock.mdx) |
| **Moderare** | [Sancțiuni](./features/sanctions.mdx), [politici de moderare](./features/sanctions.mdx#escalation), [conturi duble](./features/alt-accounts.md) (Identity Update, experiment rezervat serverelor Premium), [logurile serverului](./features/logs.md), [rapoarte](./features/reports.md) și [transparență](./features/transparency.md) |
| **Utilitare** | [Copii de rezervă](./features/backup.md), [rol de tag](./features/tag-role.md), [blocarea canalelor](./features/channel-lock.md), [rol de serviciu](./features/moderation.mdx#onduty), [logurile RaidProtect](./features/moderation.mdx#logs) și memorarea în cache a mesajelor |

Ecranele rezervate [Premium](/premium) rămân consultabile. După o actualizare, o insignă **Nou** semnalează timp de două săptămâni setările care tocmai au apărut, precum și fila lor cât timp nu ai deschis-o.

<details>
<summary>Un buton este estompat sau o acțiune este refuzată</summary>

`/settings` se deschide chiar dacă RaidProtect nu are permisiunile **Gestionează canalele** sau **Gestionează rolurile**. Fiecare acțiune care are nevoie de ele („**Creează unul pentru mine**”, activarea captcha sau alegerea canalului lui, canalul HoneyPot, al jail-ului, al rapoartelor) este refuzată și numește permisiunile lipsă.

Pe ecranul captcha, selectorul de canal și butoanele „**Creează**” și „**Activează**” sunt estompate cât timp RaidProtect nu are **Exclude membri** și **Gestionează rolurile**.

</details>

### Ierarhia rolurilor {#hierarchy}

Discord lasă un bot să gestioneze doar rolurile aflate sub cel mai înalt rol al lui. Dacă un rol este deasupra RaidProtect, botul nu îl poate nici da, nici retrage, nici sancționa un membru care îl poartă. Ecranul „**Ierarhie**” îți arată rolurile în cauză:

<SettingsPath to={['General', 'Ierarhie']} />

Apasă „**Verifică**”.

<Settings start="hierarchy" />

Ecranul arată poziția celui mai înalt rol al lui RaidProtect, apoi:

- **Setări care nu pot funcționa**: rolurile aflate deasupra lui RaidProtect pe care el trebuie totuși să le dea sau să le retragă, precum rolul de jail sau un rol automat, cu setarea care le folosește.
- **Roluri deasupra lui RaidProtect**: fiecare cu numărul lui de membri. RaidProtect nu poate sancționa acești membri.
- **Roluri gestionate de o integrare**: cele ale unui bot, ale boosturilor sau ale unui abonament. Nimeni nu le dă manual; când sunt deasupra RaidProtect, îl împiedică doar să sancționeze membrii care le poartă.

**Ca să corectezi**, deschide Setările serverului > Roluri și trage rolul RaidProtect deasupra rolurilor pe care trebuie să le gestioneze. Apasă apoi „**Reverifică**”. „**Cum ridici RaidProtect**” reamintește acești pași.

:::info
Poți muta un rol doar sub cel mai înalt rol al tău, cu excepția cazului în care ești proprietarul serverului.
:::

### Fus orar {#timezone}

<SettingsPath to={['General', 'Fus orar']} />

Servește pentru tot ce publică RaidProtect la oră fixă, precum [rezumatele de transparență](./features/transparency.md#recaps). Apasă „**Modifică**”, apoi alege decalajul UTC sau scrie un identificator de fus orar, precum `Europe/Paris`, ca ora de vară să fie gestionată automat. Fără setare, serverul este în UTC.

### Resetează o setare {#reset}

Deschide setarea în `/settings`, apoi apasă „**Resetează**”. Se resetează imediat, fără confirmare. Doar acțiunile distructive, precum ștergerea captcha, îți cer confirmare.

### Personalizează botul <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Butonul „**Personalizează**”, din josul panoului, schimbă aspectul lui RaidProtect pe serverul tău: poreclă, avatar, banner, font, efect și culorile poreclei.

Imaginile acceptate sunt PNG, JPEG, GIF sau WebP, până la 10 MB. Dacă Premium se încheie, avatarul, bannerul și stilul poreclei revin la cele ale RaidProtect; porecla este păstrată.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Ce configurație pentru serverul tău? {#quelle-config}

Asistentul `/setup` acoperă deja esențialul. Ca să mergi mai departe, sau ca să îți pregătești instalarea cu o IA, pornește de la ce te îngrijorează:

| Problema ta | Ce trebuie reglat |
|---|---|
| [Raiduri](/learn/discord-raid): valuri de conturi care sosesc dintr-odată | [Auto RaidMode](./features/raid-mode.md) blochează sau filtrează sosirile cât timp durează atacul. [DISCON](./features/discon.md) îți permite să întărești tot serverul dintr-un clic. |
| [Spam](/learn/spam-discord), reclame, linkuri de înșelătorie | [Anti-spamul](./features/anti-spam.mdx) sancționează automat. [HoneyPot](./features/honeypot.md) prinde conturile de spam. |
| [Boți](/learn/self-bot) care intră în masă | [Captcha](./features/captcha.md) îi pune pe toți cei care sosesc să dovedească că sunt oameni. [Vârsta minimă a contului](./features/onboarding.md#minage) îndepărtează conturile create cu o zi înainte. |
| Înșelătorii în imagini (giveaway-uri false, phishing) | [Filtrul de imagini](./features/scam-images.md) le detectează și le șterge. |
| Un risc de [nuke](/learn/discord-nuke) sau conturi de staff compromise | Aplică [privilegiul minim](/learn/least-privilege) și folosește [Authentication Manager](./features/authentication-manager.mdx). |
| O comunitate care te poate ajuta să moderezi | Activează [rapoartele](./features/reports.md). |

Ajustează apoi [sancțiunile](./features/sanctions.mdx) (excludere, timeout, ban, jail) pentru serverul tău.

O problemă de configurare? Consultă [defecțiunile](./guides/malfunctions.md) sau intră pe [serverul nostru de suport](https://raidprotect.bot/discord).

## Întrebări frecvente {#faq}

### Cum adaug RaidProtect pe un server Discord?

[Invită RaidProtect](https://raidprotect.bot/invite) de pe site-ul nostru oficial, dă-i permisiunea Administrator, apoi pornește `/setup`. Circulă copii ale botului sub același nume: nu folosi alt link.

### Cine poate folosi /setup și /settings?

Ambele comenzi sunt rezervate administratorilor serverului.

### De ce are nevoie RaidProtect de permisiunea Administrator?

Îi permite să modereze automat toate canalele tale. Pune și rolul lui la nivelul celui al administratorilor: Discord nu îl lasă să sancționeze un membru al cărui rol este deasupra celui al lui.

### Cum dezactivez o funcție RaidProtect?

Deschide `/settings`, intră în fila funcției și dezactivează-o. Să repornești `/setup` și să debifezi protecția nu este de ajuns.
