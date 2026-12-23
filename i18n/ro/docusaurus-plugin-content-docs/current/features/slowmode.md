---
title: Slowmode preventiv
description: "Slowmode-ul preventiv din RaidProtect ajustează automat modul lent al canalelor serverului tău Discord pentru a păstra un ritm de mesaje ușor de citit."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Slowmode-ul preventiv** din RaidProtect, rezervat serverelor [Premium](/ro/premium), ajustează automat [modul lent](./moderation.mdx#slowmode) al canalelor tale pentru a menține un **ritm de mesaje** pe minut. Când un canal se aprinde (anunț, live, aflux de membri noi, început de [raid](/ro/learn/discord-raid)), creștem modul lent; când se liniștește, îl coborâm la loc. Moderatorii tăi nu mai trebuie să supravegheze chatul pentru a-l regla manual.

<PremiumCard only />

## ❓ Cum funcționează? {#working}

- **Un ritm de mesaje**: pentru fiecare canal reglat, alegi câte mesaje pe minut poate primi (30 implicit). Peste această valoare, modul lent crește singur.
- **Limite**: modul lent rămâne mereu între **slowmode-ul minim** și **slowmode-ul maxim** pe care le-ai fixat pentru canal.
- **O ajustare continuă**: ajustăm modul lent după ritmul real și el crește imediat când un canal se aprinde.
- **O coborâre treptată**: când canalul se liniștește, modul lent revine puțin câte puțin spre minim.
- **Jurnal de audit**: fiecare schimbare poartă motivul „Slowmode automat”.

## 🛠️ Configurarea slowmode-ului preventiv {#config}

### Adaugă un canal reglat {#add}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă „**Configurează**” lângă „**Slowmode preventiv**”.
4. Apasă „**Adaugă**” lângă un loc liber.
5. Alege canalul (canal text, de anunțuri, vocal sau Stage: modul lent al unui canal vocal reglează chatul text integrat al acestuia).

<Settings start="slowmode" />

**Limite:** 6 canale reglate per server.

:::warning Permisiuni necesare
RaidProtect trebuie să aibă permisiunea `Gestionează canalele` în fiecare canal reglat.
:::

### Reglează un canal {#channel}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă „**Configurează**” lângă „**Slowmode preventiv**”.
4. Apasă „**Modifică**” lângă canal.
5. Alege „**Ritm de mesaje**”, „**Slowmode minim**” și „**Slowmode maxim**”.

<Settings start="slowmodeChannel" />

| Setare | Valori propuse | Implicit |
|---|---|---|
| **Ritm de mesaje** | de la 5 la 120 de mesaje pe minut | 30 de mesaje / min |
| **Slowmode minim** | de la 0 la 10 secunde | 0 secunde (fără minim) |
| **Slowmode maxim** | de la 5 secunde la 10 minute | 2 minute |

Pentru o valoare care nu se află în listă, apasă „**Personalizează**” și introdu propriile valori (de exemplu `40` de mesaje pe minut, un minim de `0s`, un maxim de `2m 30s`). Modul lent nu poate depăși 6 ore, limita Discord.

<SettingsModal name="slowmodeCustom" />

Din ecranul unui canal, mai poți:
- opri sau relua reglarea cu comutatorul din dreapta sus. Oprirea reglării aduce modul lent al canalului la 0;
- apăsa „**Aplică tuturor canalelor reglate**” pentru a copia aceste setări pe toate canalele tale reglate;
- apăsa „**Șterge**” pentru a elibera locul.

## 🕒 Slowmode preventiv și comanda /slowmode {#manual}

Dacă un moderator folosește [comanda `/slowmode`](./moderation.mdx#slowmode) pe un canal reglat, valoarea sa manuală este aplicată, iar **reglarea automată este dezactivată** pentru acel canal. Un mesaj te anunță. Pentru a relua reglarea, reactivează-o din ecranul canalului în `/settings`.

## Întrebări frecvente {#faq}

### Ce diferență este între slowmode-ul preventiv și anti-spam?

[Anti-spamul](./anti-spam.mdx) sancționează membrii care fac spam. Slowmode-ul preventiv nu sancționează pe nimeni: încetinește un canal întreg când ritmul general devine prea mare, pentru a păstra o discuție ușor de citit.

### Câte canale se pot regla?

Până la 6 canale per server, fiecare cu ritmul său de mesaje și cu limitele sale.

### Este slowmode-ul preventiv gratuit?

Nu, este rezervat serverelor Premium.

### Ce se întâmplă dacă setez modul lent manual?

Comanda /slowmode aplică valoarea ta și dezactivează reglarea automată a acelui canal. O poți reactiva în /settings, fila Protecție, Slowmode preventiv.
