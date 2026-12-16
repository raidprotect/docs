---
title: Blocarea canalelor
description: "Comanda /lock din RaidProtect blochează un canal într-o clipă pentru a opri trimiterea de mesaje, temporar sau până la deblocare."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : ascunsă deocamdată */}

Uneori este nevoie să blochezi temporar un canal pentru a-i împiedica pe utilizatori să trimită mesaje în el. Cu comanda de blocare, devine o joacă de copii!

## 🔒 Blochează un canal {#lock}

Folosește comanda: ```/lock [#channel] [duration] [reason] [--silent]```

Această comandă retrage rolului **@everyone** permisiunile de a trimite mesaje și de a trimite mesaje în fire, în canalul vizat, împiedicând astfel toți utilizatorii să posteze în el.

- Înlocuiește `[#channel]` cu mențiunea sau cu [ID-ul](../guides/id.mdx) canalului de blocat. Fără canal, îl blocăm pe cel în care rulezi comanda. Sunt acceptate canalele text, de anunțuri, vocale, forumurile, canalele media, canalele Stage și categoriile; firele nu sunt acceptate.
- Înlocuiește `[reason]` pentru a arăta de ce este blocat canalul (de exemplu: *curățarea chatului*, *anunț important* etc.).
- Adaugă `--silent` pentru a nu anunța nimic în canal: doar tu primești confirmarea.

:::info
Același canal poate fi blocat o singură dată la fiecare 10 minute.
:::

### Blochează o categorie {#lock-category}

Blocarea unei categorii blochează și toate canalele ei vizibile (în afară de fire) dintr-o dată, iar `/unlock` pe categorie le deblochează împreună. Un canal deja închis pentru scris (reguli, anunțuri) este lăsat așa cum este, la blocare ca și la deblocare. Când o blocare temporară a unei categorii expiră, un singur rând de log numește categoria și numărul de canale deblocate.

### Blocare temporară {#lock-duration}

Parametrul `[duration]` permite **deblocarea automată a canalului** după durata indicată (de exemplu `15m`, `1h`, `2d`). Util pentru o liniștire rapidă, fără să trebuiască să te gândești să deblochezi manual canalul. Durata este plafonată la durata maximă a unei sancțiuni.

## 🔓 Deblochează un canal {#unlock}

Folosește comanda: ```/unlock [#channel] [reason] [--silent]```

Această comandă redă rolului **@everyone** permisiunile de a trimite mesaje așa cum erau înainte de blocare, permițând din nou utilizatorilor să posteze în canal. Înlocuiește `[reason]` pentru a arăta de ce este deblocat canalul (de exemplu: *discuție redeschisă*, *anunț încheiat* etc.). Cu `--silent`, nu se anunță nimic în canal.

:::warning
Pentru ca blocarea să funcționeze corect, niciun rol deschis tuturor nu trebuie să aibă o permisiune explicită de a scrie în acest canal. Altfel, membrii cu acele roluri vor putea în continuare să discute. Permisiunile acordate rolurilor echipei tale, în schimb, sunt utile: ele păstrează dreptul de a scrie pentru echipă în timpul unui `/lock`, iar [auditul](./audit.md) nu le mai semnalează ca redundante.
:::
:::info
Comenzile `lock` și `unlock` pot fi [folosite prin prefix](../guides/prefix.md). Ele cer permisiunea „**Gestionează mesajele**”. RaidProtect are nevoie de permisiunile „**Gestionează canalele**” și „**Gestionează rolurile**” pentru a modifica permisiunile canalului.
:::

## ✏️ Configurarea lacătului {#config}

Poți alege dacă canalele blocate sunt redenumite cu un lacăt: `/lock` redenumește atunci canalul în `🔒-numele-canalului`, iar `/unlock` scoate prefixul. Astfel, starea canalului se vede direct în lista de canale. Această opțiune este **dezactivată implicit**.

Pentru a activa sau a dezactiva lacătul:
1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Utilitare**”.
3. Apasă „**Activează**” (sau „**Dezactivează**”) lângă „**Blocarea canalelor**”. Butonul funcționează ca un comutator, un simplu clic este de ajuns.

<Settings start="home:utilities" />

:::info
Redenumirea cere permisiunea „**Gestionează canalele**”.
:::

## Întrebări frecvente {#faq}

### Pot bloca un alt canal decât cel în care mă aflu?

Da, indică canalul ca prim argument: `/lock #general 30m Raid în desfășurare`.

### De ce pot unii membri să scrie în continuare într-un canal blocat?

Blocarea retrage dreptul de a scrie doar rolului @everyone. Un rol care are o permisiune explicită de a scrie în acest canal o păstrează.

### Cum adaug un lacăt în numele canalelor blocate?

În `/settings`, fila Utilitare, activează „Blocarea canalelor”. Opțiunea este dezactivată implicit.
