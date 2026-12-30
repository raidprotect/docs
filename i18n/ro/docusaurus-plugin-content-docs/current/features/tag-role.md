---
title: "Rol de tag Discord: recompensează cine poartă tagul"
heading: "Rol de tag: recompensează cine poartă tagul tău"
sidebar_label: Rol de Tag
description: "Dă automat un rol membrilor care poartă tagul serverului tău Discord, apoi alte roluri celor care îl păstrează mult timp."
keywords: ["tag de server", "insigna serverului", "purtare tag", "recompensă"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Un membru care afișează [tagul serverului tău](https://support.discord.com/hc/ro/articles/31444248479639-Tag-du-serveur) pe profilul Discord îți reprezintă comunitatea. **Rolul de Tag** din RaidProtect îi dă automat un rol în schimb. Îți mulțumești astfel membrilor cei mai fideli și [îi încurajezi și pe ceilalți să facă la fel](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**La ce folosește:** dă un rol membrilor care poartă tagul serverului și îl retrage celor care îl scot.
- <BotIcon name="Settings" />**Unde îl reglezi:** `/tagrole` sau <SettingsPath to={['Utilitare', 'Rol de Tag']} />

</InBrief>

## <BotIcon name="TagWhite" />Cum funcționează Rolul de Tag? {#working}

Când un membru adaugă tagul serverului pe profilul lui Discord, RaidProtect îi dă rolul pe care l-ai ales. Dacă scoate tagul, rolul i se retrage.

Vedem schimbarea la următoarea actualizare a profilului membrului: poreclă, avatar, banner, roluri, tag... Un membru care purta deja tagul înainte de setarea ta primește deci rolul la următoarea modificare a profilului.

Rolul de Tag nu are niciun efect dacă serverul tău nu are încă funcția Tag de la Discord sau dacă ea nu este activată.

## <BotIcon name="Settings" />Configurează Rolul de Tag {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Utilitare**”.
3. Apasă „**Configurează**” lângă „**Rol de Tag**”.
4. Selectează un rol existent din selector sau apasă „**Creează unul pentru mine**”: creăm un rol `Tag` fără nicio permisiune.

Ca să dezactivezi Rolul de Tag, apasă „**Resetează**”. Fiecare schimbare de configurare este înscrisă în logurile serverului.

<Settings start="tagrole" />

### Comanda /tagrole {#command}

<Command name="/tagrole" />

Deschide direct ecranul de configurare a Rolului de Tag, fără să treci prin `/settings`.

### Roluri refuzate {#refused-roles}

Rolul de Tag este dat automat oricărui membru, așa că refuzăm rolurile care ar putea crea probleme.

- **Un rol deja folosit de RaidProtect**: rolul de jail, rolul de mute, rolul de verificare al captcha sau rolul automat.
- **Un rol gestionat** de o aplicație sau de boostul serverului: Discord interzice atribuirea lui manuală. Creează în schimb un rol obișnuit.
- **Un rol plasat deasupra rolului RaidProtect**: trage rolul RaidProtect deasupra în **Setări server > Roluri**.
- **Un rol plasat deasupra celui mai înalt rol al tău** (cu excepția proprietarului serverului).
- **Un rol cu [permisiuni sensibile](/learn/discord-permissions)**: Administrator, Ban, Kick, Gestionează serverul, canalele, mesajele, rolurile, webhook-urile, expresiile, evenimentele sau thread-urile. Butonul „**Retrage aceste permisiuni**”, sub eroare, le retrage în locul tău.

### Chenare de avertizare {#warnings}

Ecranul de configurare te avertizează când Rolul de Tag nu poate funcționa:

- **Permisiune lipsă**: RaidProtect are nevoie de permisiunea „**Gestionează rolurile**”. O alertă ⚠️ apare și lângă „**Rol de Tag**” în fila Utilitare din `/settings`.
- **Eticheta de server nu este activată**: serverul tău nu a activat funcția [Etichetă de server](https://support.discord.com/hc/ro/articles/31444248479639-Tag-du-serveur), așa că Rolul de Tag nu are deocamdată niciun efect.

După corectare, apasă „**Reîmprospătează**” pentru a verifica din nou.

### Când este suspendat Rolul de Tag {#suspended}

Dacă RaidProtect nu mai poate da rolul tagului (permisiunea „**Gestionează rolurile**” retrasă, rol plasat deasupra rolului lui sau care a primit o permisiune de moderare), Rolul de Tag este suspendat. Setarea lui este păstrată, ecranul și logurile tale spun de ce, iar el reia singur după ce problema e rezolvată. Dacă rolul a fost șters, alege altul.

## <BotIcon name="TrendingUp" />Trepte {#tiers}

Treptele recompensează membrii care păstrează tagul serverului: după o durată de purtare aleasă de tine, ei primesc alte roluri.

Pentru a le configura, folosește `/tagrole` (sau deschide Rolul de Tag în `/settings`), apoi deschide rândul „**Trepte**”.

- **Rolul tagului**: prima treaptă, dată imediat ce membrul afișează tagul.
- **Treptele următoare**: adaugă un rol în selector, apoi alege durata de purtare cu „**Modifică timpii de purtare**”. `0` dă rolul imediat ce membrul afișează tagul. Altfel, scrie o durată cu unitățile `m` (minute), `h` (ore), `d` (zile), `w` (săptămâni), `mo` (luni) sau `y` (an), până la 1 an (exemple: `1h`, `7d`, `1mo`). Scoate un rol din selector ca să ștergi treapta lui.
- **Trepte cumulate sau înlocuite**: membrul păstrează fiecare treaptă atinsă sau doar pe cea mai înaltă. Rolul tagului rămâne purtat în ambele cazuri.
- **Termen de grație**: dacă membrul pune tagul la loc înainte de sfârșitul acestui termen, își păstrează rolurile și vechimea. Altfel, pierde toate rolurile de treaptă și o ia de la zero. Variante posibile: niciunul, 30 de secunde, 1, 5, 15 sau 30 de minute, 1 oră.
- **Anunțul treptelor** <PremiumTag />: un mesaj în canalul ales de tine, care menționează membrul când trece o treaptă. Mesajul se personalizează cu variabile precum `{user.mention}`, `{role.mention}` sau `{duration}`.

| | Gratuit | <PremiumTag /> |
|---|---|---|
| Trepte, pe lângă rolul etichetei | 1 | 4 |
| Termen de grație | Până la 1 minut | Până la 1 oră |
| Anunțul treptelor | Nu | Da |

Treptele care depășesc limita gratuită sunt păstrate dacă serverul pierde Premium, dar nu se mai aplică până la revenirea lui: ecranul semnalează treapta în cauză.

O treaptă ștearsă rămâne pe membrii care o au deja: retrage rolul din Discord dacă e nevoie.

Un membru care are deja rolul tagului în momentul în care activezi treptele primește **30 de zile de vechime împrumutată**: este considerat că poartă tagul de 30 de zile.

Ecranul te avertizează și când un rol de treaptă nu poate fi dat: rol **șters** de pe Discord (șterge treapta respectivă), rol **gestionat de o aplicație** sau de boostul serverului, rol **deasupra rolului RaidProtect** sau permisiunea „**Gestionează rolurile**” lipsă.

### Vechimea unui membru {#seniority}

Vechimea se numără din momentul în care RaidProtect vede membrul cu eticheta. Un membru care părăsește serverul o pierde.

Butonul „**Vechimea unui membru**” reglează manual această vechime: alege membrul și de cât timp afișează tagul (`0` îl face să pornească de acum). El primește treptele pe care această vechime le atinge și le pierde pe celelalte. Membrul trebuie să afișeze tagul serverului.

## Întrebări frecvente {#faq}

### Cum dau un rol membrilor care poartă tagul serverului meu Discord?

Rulează `/tagrole`, apoi alege un rol existent sau apasă „**Creează unul pentru mine**”. RaidProtect dă apoi acest rol fiecărui membru care afișează tagul serverului și îl retrage celor care îl scot.

### Ce se întâmplă dacă un membru scoate tagul?

Pierde rolul. Cu un termen de grație, își păstrează rolurile și vechimea dacă pune tagul la loc înainte de sfârșitul termenului. Altfel, o ia de la zero.

### Este Rolul de Tag gratuit?

Da, cu o treaptă în plus față de rolul tagului și până la 1 minut de grație. [Premium](/premium) trece la 4 trepte și 1 oră și adaugă anunțul treptelor într-un canal.

### De ce un membru cu tag nu are încă rolul?

Detectăm eticheta la următoarea actualizare a profilului membrului. Cât timp nu modifică nimic (poreclă, avatar, roluri, etichetă…), rolul nu este atribuit. Echipa de suport poate lansa o sincronizare completă dacă este nevoie.

### De ce este refuzat rolul meu?

Rolul de Tag nu poate fi un rol deja folosit de RaidProtect, un rol gestionat de o aplicație, un rol plasat deasupra lui RaidProtect sau a ta, nici un rol cu permisiuni sensibile. Sub eroare, butonul „**Retrage aceste permisiuni**” le retrage de pe rol în locul tău: ai nevoie de permisiunea **Gestionează rolurile** și de un rol mai înalt decât acesta, și nu poți retrage o permisiune pe care nu o ai tu. RaidProtect trebuie și el să poată modifica acel rol.

### Cum funcționează treptele Rolului de Tag?

Rolul etichetei este prima treaptă. Fiecare rol următor este acordat după o durată de purtare a etichetei pe care o alegi, până la 1 an. Dacă un membru scoate eticheta și o pune la loc înainte de sfârșitul termenului de grație, își păstrează rolurile și vechimea; altfel o ia de la zero. Serverele gratuite au 1 treaptă pe lângă rolul etichetei și cel mult 1 minut de grație, serverele Premium 4 trepte și 1 oră. Vezi [Trepte](#tiers).

### Cine poate configura Rolul de Tag?

Administratorii din `/settings` și membrii care au permisiunea „Gestionează rolurile”, cu comanda `/tagrole`.
