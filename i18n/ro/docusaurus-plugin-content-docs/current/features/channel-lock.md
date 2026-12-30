---
title: "Blochează un canal Discord cu /lock și /unlock"
heading: "Blochează un canal sau o categorie"
sidebar_label: Blocarea canalelor
description: "Blochează un canal Discord sau o categorie întreagă cu /lock: nimeni nu mai scrie, pentru cât timp alegi sau până la /unlock."
keywords: ["interzice scrisul", "blocare canal", "închidere canal", "lock", "unlock", "blocare chat"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : ascunsă deocamdată */}

O ceartă care se încinge, spam, un anunț care trebuie să rămână vizibil? Cu `/lock`, blochezi un canal Discord: membrii îl pot citi în continuare, dar nu mai pot scrie în el. Se redeschide cu `/unlock`, sau singur după durata aleasă de tine.

<InBrief>

- <BotIcon name="Locking" />**La ce folosește:** împiedică membrii să scrie într-un canal sau într-o categorie, cât timp se liniștesc lucrurile.
- <BotIcon name="Time" />**Implicit:** canalul rămâne blocat până la `/unlock`, dacă nu indici o durată.
- <BotIcon name="SupportsCommand" />**Comenzile:** `/lock` și `/unlock`

</InBrief>

## <BotIcon name="Locking" />Blochează un canal {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect retrage rolului `@everyone` permisiunea de a trimite mesaje în canal și în subiectele sale.

- **`[#canal]`**: mențiunea sau [ID-ul](../guides/id.mdx) canalului. Fără canal, îl blocăm pe cel în care dai comanda.
- **`[durată]`**: canalul se [deblochează singur](#lock-duration) după acest interval.
- **`[motiv]`**: de ce este blocat canalul (*curățarea chatului*, *anunț important*...).
- **`--silent`**: nu se anunță nimic în canal, doar tu primești confirmarea.

Comanda acceptă canalele de text, de anunțuri, vocale, forumurile, canalele media, cele de conferință și categoriile, dar nu subiectele. Același canal poate fi blocat o singură dată la fiecare 10 minute.

:::warning
`/lock` acționează doar asupra rolului `@everyone`. Dacă un rol pe care îl are toată lumea are permisiunea explicită de a scrie în acest canal, membrii lui vor putea în continuare să discute: retrage-i această permisiune.

Pentru rolurile echipei tale, dimpotrivă, această permisiune este utilă: staff-ul păstrează dreptul de a scrie în timpul unui `/lock`. [Auditul](./audit.md) nu o mai semnalează ca redundantă.
:::

### Blocare temporară {#lock-duration}

Adaugă o `[durată]`, de exemplu `15m`, `1h` sau `2d`, iar RaidProtect **deblochează canalul automat**. Nu trebuie să te gândești la asta. Durata nu poate depăși durata maximă a unei sancțiuni.

### Blochează o categorie {#lock-category}

Indică o categorie în locul canalului: toate canalele ei vizibile (în afară de subiecte) sunt blocate dintr-o dată, iar `/unlock` pe categorie le deblochează împreună.

Un canal deja închis pentru scris (reguli, anunțuri) este lăsat așa cum este, la blocare ca și la deblocare. Când o blocare temporară a unei categorii expiră, un singur rând de log numește categoria și numărul de canale deblocate.

## <BotIcon name="Key" />Deblochează un canal {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect redă rolului `@everyone` permisiunile de a trimite mesaje așa cum erau înainte de blocare. Poți indica un `[motiv]` (*discuție redeschisă*, *anunț încheiat*...). Cu `--silent`, nu se anunță nimic în canal.

`/lock` și `/unlock` pot fi folosite și [cu prefix](../guides/prefix.md). Pentru a modifica permisiunile canalului, RaidProtect are nevoie de „**Gestionează canalele**” și „**Gestionează rolurile**”.

## <BotIcon name="Settings" />Afișează un lacăt în numele canalului {#config}

Cu această opțiune, `/lock` redenumește canalul în `🔒-numele-canalului`, iar `/unlock` scoate lacătul. Membrii văd starea canalului direct în listă. Este **dezactivată implicit**.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Utilitare**”.
3. Apasă „**Activează**” (sau „**Dezactivează**”) lângă „**Blocarea canalelor**”.

<Settings start="home:utilities" />

Redenumirea cere permisiunea „**Gestionează canalele**”.

## Întrebări frecvente {#faq}

### Cum blochez un canal pe Discord?

Scrie `/lock` în canalul de închis, sau `/lock #canal` dintr-un alt canal. Membrii nu mai pot scrie în el până când dai `/unlock`. Ai nevoie de permisiunea „**Gestionează mesajele**”.

### Cum blochez un canal Discord temporar?

Adaugă o durată la comandă, de exemplu `/lock #general 1h`. RaidProtect deblochează canalul singur la final.

### Pot bloca alt canal decât cel în care mă aflu?

Da, indică canalul ca prim argument: `/lock #general 30m Raid în desfășurare`.

### Cum blochez mai multe canale deodată?

Pune-le într-o categorie și blochează categoria cu `/lock`: toate canalele ei vizibile sunt blocate dintr-o dată. Pentru a opri discuțiile pe tot serverul în timpul unui atac, pune mai degrabă [DISCON](./discon.md) pe nivelul 1.

### De ce pot unii membri să scrie în continuare într-un canal blocat?

Blocarea retrage dreptul de a scrie doar rolului `@everyone`. Un rol care are o permisiune explicită de a scrie în acest canal o păstrează.

### Cum adaug un lacăt în numele canalelor blocate?

În `/settings`, fila Utilitare, activează „Blocarea canalelor”. Opțiunea este dezactivată implicit.
