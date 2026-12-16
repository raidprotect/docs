---
title: Rol de Tag
description: "Rolul de Tag din RaidProtect atribuie automat un rol membrilor care afișează eticheta serverului tău Discord și le răsplătește implicarea."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Rolul de Tag permite atribuirea automată a unui rol membrilor care adaugă [eticheta serverului tău](https://support.discord.com/hc/ro/articles/31444248479639-Tag-du-serveur) în profilul lor Discord. Atribuind un rol acestor membri, le apreciezi implicarea și îi încurajezi să reprezinte activ serverul tău. Este o metodă simplă, dar eficientă, de a întări identitatea colectivă, răsplătind în același timp cei mai fideli ambasadori ai comunității tale.

## ❓ Cum funcționează Rolul de Tag {#working}

Funcționarea este simplă. Imediat ce un membru adaugă eticheta serverului în profilul său Discord, RaidProtect îi atribuie automat un rol specific.
Dacă membrul scoate eticheta, rolul îi este retras.

Detectăm schimbarea la următoarea actualizare a profilului membrului (poreclă, avatar, banner, roluri, etichetă…).

:::info
Dacă Tagul nu este activat sau serverul tău nu are încă această funcție, Rolul de Tag nu va avea niciun efect.
:::

## 🎖️ Configurarea Rolului de Tag {#config}

Configurarea se face în câteva clicuri:
1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Utilitare**”.
3. Apasă „**Configurează**” lângă „**Rol de Tag**”.
4. Selectează un rol existent din selector sau apasă „**Creează unul pentru mine**”: creăm un rol `Tag` fără nicio permisiune.
5. Poți dezactiva oricând Rolul de Tag apăsând butonul „**Resetează**”.

Fiecare schimbare a configurației Rolului de Tag este înscrisă în logurile serverului tău.

<Settings start="tagrole" />

:::tip
Membrii tăi vor primi rolul la următoarea modificare a profilului (Poreclă, Avatar, Banner, Roluri, Etichetă…).
:::

### Comanda /tagrole {#command}

Folosește comanda: ```/tagrole```

Deschide direct ecranul de configurare a Rolului de Tag, fără să treacă prin `/settings`. Este rezervată membrilor care au permisiunea „**Gestionează rolurile**”.

### Roluri refuzate {#refused-roles}

Rolul de Tag este dat automat oricărui membru, așa că refuzăm rolurile care ar putea crea probleme.

- **Un rol deja folosit de RaidProtect**: rolul de jail, rolul de mute, rolul de verificare al captcha sau rolul automat.
- **Un rol gestionat** de o aplicație sau de boostul serverului: Discord interzice atribuirea lui manuală. Creează în schimb un rol obișnuit.
- **Un rol plasat deasupra rolului RaidProtect**: trage rolul RaidProtect deasupra în **Setări server > Roluri**.
- **Un rol plasat deasupra celui mai înalt rol al tău** (cu excepția proprietarului serverului).
- **Un rol cu permisiuni sensibile**: Administrator, Interzice accesul membrilor, Exclude membri, Gestionează serverul, canalele, mesajele, rolurile, webhookurile, expresiile, evenimentele sau firele.

### Chenare de avertizare {#warnings}

Ecranul de configurare te avertizează când Rolul de Tag nu poate funcționa:

- **Permisiune lipsă**: RaidProtect are nevoie de permisiunea „**Gestionează rolurile**”. O alertă ⚠️ apare și lângă „**Rol de Tag**” în fila Utilitare din `/settings`.
- **Eticheta de server nu este activată**: serverul tău nu a activat funcția [Etichetă de server](https://support.discord.com/hc/ro/articles/31444248479639-Tag-du-serveur), așa că Rolul de Tag nu are deocamdată niciun efect.

După corectare, apasă „**Reîmprospătează**” pentru a verifica din nou.

## Întrebări frecvente {#faq}

### De ce un membru cu tag nu are încă rolul?

Detectăm eticheta la următoarea actualizare a profilului membrului. Cât timp nu modifică nimic (poreclă, avatar, roluri, etichetă…), rolul nu este atribuit. Echipa de suport poate lansa o sincronizare completă dacă este nevoie.

### De ce este refuzat rolul meu?

Rolul de Tag nu poate fi un rol deja folosit de RaidProtect, un rol gestionat de o aplicație, un rol plasat deasupra lui RaidProtect sau deasupra ta, nici un rol cu permisiuni sensibile. Sub eroare, butonul „**Retrage aceste permisiuni**” le retrage din rol în locul tău: ai nevoie de permisiunea **Gestionează rolurile** și de un rol mai înalt decât acesta, și nu poți retrage o permisiune pe care nu o ai tu însuți. RaidProtect trebuie, de asemenea, să poată modifica acest rol.

### Cine poate configura Rolul de Tag?

Administratorii din `/settings` și membrii care au permisiunea „Gestionează rolurile”, cu comanda `/tagrole`.
