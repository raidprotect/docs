---
title: "Bot anti-raid Discord: protejează-ți serverul"
heading: "Anti-raid: blochează sosirile în masă"
sidebar_label: Anti-raid
description: "Anti-raidul RaidProtect detectează valurile de conturi de pe serverul tău Discord și le blochează automat. Setări, comenzi și întrebări frecvente."
keywords: ["atac", "raid", "intrări în masă", "server atacat", "protecție anti-raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Un [raid Discord](/learn/discord-raid) este un val de conturi care intră pe serverul tău în câteva secunde ca să îl umple cu spam sau să îți hărțuiască membrii. **Anti-raidul** RaidProtect observă acest val și îl oprește singur, chiar și când niciun moderator nu este conectat. Tu alegi ce face botul cu cei care sosesc: blochează invitațiile, îi exclude sau îi trimite la [captcha](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**La ce servește:** oprește o sosire masivă de conturi, apoi redeschide serverul după ce valul a trecut.
- <BotIcon name="Time" />**Implicit:** se declanșează la 10 sosiri în 10 secunde și durează 5 minute.
- <BotIcon name="Settings" />**Unde îl reglezi:** <SettingsPath to={['Sosiri', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Cum funcționează anti-raidul? {#raid-mode}

<Anchor id="working" />În timpul unui raid, conturile sosesc mai repede decât le pot bana moderatorii tăi. RaidProtect nu le tratează deci una câte una: trece serverul în **modul raid**, care acționează asupra tuturor sosirilor deodată.

1. **Detectează valul.** **Auto RaidMode** numără sosirile pe 10 secunde. Peste pragul tău, activează modul raid.
2. **Blochează noii sosiți.** Implicit, Discord închide invitațiile. Poți alege [altă acțiune](#action).
3. **Tratează valul.** Conturile deja intrate sunt excluse sau trimise înapoi în spatele captcha dacă ai ales o acțiune captcha.
4. **Redeschide serverul.** Modul raid se oprește după [durata aleasă](#duration), maximum 24 de ore.

Un mesaj în canalul tău de loguri anunță fiecare activare și fiecare dezactivare. [Mesajul de bun venit](./onboarding.md#welcome-message) este pus în pauză în acest timp, ca să nu umple canalul de întâmpinare.

## <BotIcon name="Settings" />Configurează anti-raidul automat {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Auto RaidMode**”.
4. Activează-l cu comutatorul din dreapta sus.

Toate setările de mai jos sunt pe acest ecran. RaidProtect are nevoie de permisiunea **Gestionează serverul**.

<Settings start="antiraid" />

### Număr de sosiri {#threshold}

<SettingsPath to={['Sosiri', 'Auto RaidMode', 'Număr de membri / 10 secunde']} />

Alege 10, 15, 20 sau 30 de membri în 10 secunde, sau o „**Valoare personalizată**”. Între 10 și 20 se potrivește majorității serverelor. Dacă la tine sosesc des mulți membri deodată, crește acest număr: altfel, un simplu anunț sau un parteneriat poate declanșa modul raid fără să existe un raid (fals pozitiv).

### Durată {#duration}

<SettingsPath to={['Sosiri', 'Auto RaidMode', 'Durată până la dezactivare']} />

Alege 1, 2, 5 sau 10 minute, sau o „**Valoare personalizată**” de la 10 secunde la 24 de ore (de exemplu `5m 30s`). Implicit, modul raid durează 5 minute.

### Acțiunea în timpul raidului {#action}

<SettingsPath to={['Sosiri', 'Auto RaidMode', 'Acțiune în timpul raidului']} />

| Acțiune | Ce se întâmplă cu conturile noi | Disponibilitate |
|---|---|---|
| „**Blochează invitațiile**” (implicit) | Discord închide invitațiile serverului, nimeni nu intră. | Gratuit, comunitate necesară |
| „**Exclude noii sosiți**” | Fiecare nou sosit este exclus, cu un mesaj privat care îl invită să revină după raid. | <PremiumTag /> |
| „**Trimite la captcha**” | Cei care sosesc trebuie să rezolve captcha ca să intre. | Gratuit, captcha activ necesar |
| „**Captcha înghețat în timpul raidului**” | Cei care sosesc așteaptă sfârșitul valului înainte să treacă de captcha. | Gratuit, captcha activ necesar |

:::warning
„**Blochează invitațiile**” cere funcțiile de comunitate ale Discord. [Verifică dacă Comunitatea este activată pe serverul tău.](../guides/community.md) Celelalte acțiuni funcționează fără ea.

Dacă alegi o acțiune captcha, dar captcha nu poate fi folosit, RaidProtect exclude valul, apoi blochează invitațiile.
:::

:::tip
Cu o acțiune captcha, setează [declanșarea captcha](./captcha.md#trigger) pe **Automată**: noii tăi membri îl trec atunci doar în timpul unui raid.
:::

#### Exclude noii sosiți <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Acțiunea „**Exclude noii sosiți**” funcționează fără comunitatea Discord. Ea înlocuiește vechiul comutator „**Mod de excludere**”. Dacă Premium expiră, acțiunea revine la „**Blochează invitațiile**”.

</PremiumCard>

### Închide mesajele private în timpul unui raid {#close-dm}

<SettingsPath to={['Sosiri', 'Auto RaidMode', 'Închide mesajele private']} />

Raiderii profită adesea de trecerea lor ca să trimită [înșelătorii](/learn/token-grabber) și phishing membrilor tăi în mesaje private. Cu această opțiune, mesajele private dintre membrii serverului se închid imediat ce Auto RaidMode se activează și revin la setarea anterioară la final.

Se aplică doar cu acțiunea „**Blochează invitațiile**”. Ca să închizi mesajele private permanent, folosește [Blocarea mesajelor private](./dm-lock.mdx).

## <BotIcon name="Alert" />Activează sau oprește modul raid manual {#enable}

Vezi un raid care începe sub prag, sau aștepți un atac? Nu aștepta detectarea.

<Command name="/raidmode [status] [duration]" />

- **Fără opțiune**, comanda afișează starea modului raid, cu un buton ca să îl activezi sau să îl oprești.
- <Anchor id="disable" />**`[status]`**: `True` ca să îl activezi, `False` ca să îl oprești.
- **`[duration]`**: de exemplu `30m` sau `2h`, maximum 24 de ore. Fără durată, se aplică cea din Auto RaidMode.

Modul raid manual aplică aceeași [acțiune](#action) ca Auto RaidMode. Comanda se poate folosi și [prin prefix](../guides/prefix.md).

Ca să închizi serverul pentru noii membri mai mult de 24 de ore, folosește mai bine [Join Lock](./join-lock.mdx) cu `/joinlock`.

## <BotIcon name="User" />Lasă un membru să intre în timpul unui raid {#bypass-raid}

Aștepți pe cineva de încredere? Dă-i 10 minute ca să intre pe server fără să fie exclus.

<Command name="/bypass raid [user]" />

Înlocuiește `[user]` cu [identificatorul](../guides/id.mdx) lui. Fără utilizator, comanda afișează lista membrilor autorizați, cel mult 7 în același timp.

:::warning
Această comandă servește doar cu acțiunea „**Exclude noii sosiți**”. Dacă invitațiile sunt blocate, Discord nu lasă pe nimeni să intre. Cu o acțiune captcha, folosește [bypass-ul captcha](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Refuză conturile prea recente {#minage}

Raidurile folosesc adesea conturi create chiar în ziua respectivă. Le poți refuza tot anul, nu doar în timpul unui val.

<FeatureCard icon="Calendar" title="Vârsta minimă a contului" to="/docs/features/onboarding#minage">

Alege vârsta cerută și ce se întâmplă cu conturile prea tinere: excludere, carantină până la vârsta cerută sau așteptare în spatele captcha.

</FeatureCard>

### Permite un cont recent {#bypass-minage}

<Command name="/bypass minage [user]" />

Totul este explicat la [bypass-ul vârstei minime](./onboarding.md#bypass-minage).

## Întrebări frecvente {#faq}

### Serverul meu Discord este atacat cu un raid, ce fac?

Activează imediat modul raid cu `/raidmode` ca să oprești sosirile. Dacă raiderii deja intrați fac spam, blochează canalele vizate cu [`/lock`](./channel-lock.md) sau trece [DISCON](./discon.md) la nivelul 1 ca să retragi de la `@everyone` dreptul de a scrie. Când s-a liniștit situația, banează conturile rămase și repară canalele sau rolurile afectate cu [copiile de rezervă](./backup.md).

### Cum îmi protejez serverul Discord împotriva raidurilor?

Activează Auto RaidMode, cere o [vârstă minimă a contului](./onboarding.md#minage) și adaugă un [captcha](./captcha.md) la intrare. [Anti-spamul](./anti-spam.mdx) se ocupă de mesajele celor care trec totuși.

### Este anti-raidul RaidProtect gratuit?

Da. Detectarea automată, comanda `/raidmode`, blocarea invitațiilor și cele două acțiuni captcha sunt gratuite. Doar acțiunea „**Exclude noii sosiți**” este rezervată serverelor [Premium](/premium).

### Modul raid s-a activat fără raid, cum evit asta?

Mulți membri au sosit în același timp, de exemplu după un anunț. Oprește-l cu `/raidmode`, apoi mărește [numărul de sosiri](#threshold) în setările Auto RaidMode.

### Care este diferența dintre anti-raid și anti-spam?

Anti-raidul urmărește **sosirile**: oprește un val de conturi care intră pe server. [Anti-spamul](./anti-spam.mdx) urmărește **mesajele**: sancționează un membru care trimite prea multe.

### Se activează modul anti-raid automat?

Da. Implicit, activăm modul raid de îndată ce 10 utilizatori intră pe serverul tău în 10 secunde. Acest prag se poate configura în setările Auto RaidMode.

### Ce face modul anti-raid cu cei care sosesc?

Depinde de acțiunea aleasă: blocarea invitațiilor (implicit), excluderea noilor sosiți ([Premium](/premium)), trimiterea lor la captcha sau punerea lor să aștepte în spatele unui captcha înghețat până la sfârșitul valului.

### Cum activez manual modul anti-raid?

Un utilizator cu permisiunea de excludere rulează comanda `/raidmode`. Un mesaj este apoi publicat în canalul de loguri ca să semnaleze activarea, iar acțiunea aleasă se aplică celor care sosesc.

### Se dezactivează modul anti-raid singur?

Da. Se oprește după durata aleasă în `/raidmode` sau, în lipsă, după durata din Auto RaidMode (5 minute implicit, maximum 24 de ore). Îl poți opri mai devreme cu aceeași comandă.

### Trebuie să activez comunitatea Discord?

Doar pentru acțiunea „**Blochează invitațiile**”, care folosește închiderea invitațiilor din Discord. Acțiunile „**Exclude noii sosiți**”, „**Trimite la captcha**” și „**Captcha înghețat în timpul raidului**” funcționează fără ea.

### Pot lăsa un membru legitim să intre în timpul unui raid?

Da, cu comanda `/bypass raid [user]` când acțiunea este „**Exclude noii sosiți**”: membrul are atunci 10 minute ca să intre fără să fie exclus (maximum 7 utilizatori în bypass în același timp). Cu acțiunile captcha, folosește `/bypass captcha [user]`.
