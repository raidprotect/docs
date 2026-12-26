---
title: "Slowmode automat Discord: încetinește un canal"
heading: "Slowmode preventiv: încetinește un canal care se aprinde"
sidebar_label: Slowmode preventiv
description: "Slowmode-ul preventiv reglează singur modul lent al canalelor tale Discord: crește când mesajele curg prea repede și scade la loc când se liniștește."
keywords: ["mod lent", "slowmode", "încetinire chat", "prea multe mesaje", "canal prea rapid"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Un anunț, un live, un aflux de membri noi sau începutul unui [raid](/learn/discord-raid), iar canalul derulează prea repede ca să mai poată fi citit. **Slowmode-ul preventiv** din RaidProtect ajustează atunci automat [modul lent](./moderation.mdx#slowmode) al canalelor tale Discord: crește când un canal se aprinde și scade când se liniștește. Moderatorii tăi nu mai trebuie să-l regleze manual.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**La ce folosește:** păstrează un canal lizibil când sosesc multe mesaje, fără să sancționeze pe nimeni.
- <BotIcon name="Filter" />**Implicit:** 30 de mesaje pe minut, cu un mod lent între 0 secunde și 2 minute.
- <BotIcon name="Settings" />**Unde îl reglezi:** <SettingsPath to={['Protecție', 'Slowmode preventiv']} />

</InBrief>

## <BotIcon name="Time" />Cum funcționează slowmode-ul preventiv? {#working}

Un mod lent fix îi încurcă pe toți când canalul e liniștit și poate să nu fie de ajuns când se aprinde. RaidProtect îl adaptează deci la numărul real de mesaje trimise.

1. **Stabilești un ritm.** Pentru fiecare canal reglat, alegi câte mesaje pe minut poate primi (30 implicit).
2. **Modul lent crește.** De îndată ce canalul depășește acest ritm, mărim imediat intervalul dintre două mesaje ale aceluiași membru.
3. **Scade la loc.** Când canalul se liniștește, modul lent revine treptat spre minim.

Modul lent rămâne mereu între **slowmode-ul minim** și **slowmode-ul maxim** pe care le-ai fixat pentru canal. În jurnalul de audit Discord, fiecare schimbare poartă motivul „Slowmode automat”.

## <BotIcon name="Settings" />Configurează slowmode-ul preventiv {#config}

### Adaugă un canal reglat {#add}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă „**Configurează**” lângă „**Slowmode preventiv**”.
4. Apasă „**Adaugă**” lângă un loc liber.
5. Alege canalul: text, de anunțuri, vocal sau de conferință.

<Settings start="slowmode" />

Poți regla **6 canale** per server. Pentru un canal vocal, modul lent se aplică canalului text integrat.

:::warning Permisiune necesară
RaidProtect trebuie să aibă permisiunea `Gestionează canalele` în fiecare canal reglat.
:::

### Reglează un canal {#channel}

<SettingsPath to={['Protecție', 'Slowmode preventiv']} />

Apasă „**Modifică**” lângă canal, apoi alege „**Ritm de mesaje**”, „**Slowmode minim**” și „**Slowmode maxim**”.

<Settings start="slowmodeChannel" />

| Setare | Valori propuse | Implicit |
|---|---|---|
| **Ritm de mesaje** | de la 5 la 120 de mesaje pe minut | 30 de mesaje / min |
| **Slowmode minim** | de la 0 la 10 secunde | 0 secunde (fără minim) |
| **Slowmode maxim** | de la 5 secunde la 10 minute | 2 minute |

Pentru o valoare care nu se află în listă, apasă „**Personalizează**” și introdu propriile valori (de exemplu `40` de mesaje pe minut, un minim de `0s`, un maxim de `2m 30s`). Modul lent nu poate depăși 6 ore, limita Discord.

<SettingsModal name="slowmodeCustom" />

Din ecranul unui canal, mai poți:

- **oprești sau repornești reglarea** cu comutatorul din dreapta sus. Oprirea readuce modul lent al canalului la 0;
- **copiezi aceste setări** pe toate canalele tale reglate cu „**Aplică pe toate canalele reglate**”;
- **eliberezi locul** cu „**Șterge**”.

## <BotIcon name="ChannelText" />Reglează modul lent manual cu /slowmode {#manual}

Dacă un moderator folosește [comanda `/slowmode`](./moderation.mdx#slowmode) pe un canal reglat, valoarea lui este aplicată, iar **reglarea automată este dezactivată** pentru acel canal. Un mesaj anunță asta. Ca s-o repornești, reactivează-o din ecranul canalului, în `/settings`.

## Întrebări frecvente {#faq}

### Cum pun un slowmode automat pe Discord?

Cu un server [Premium](/premium), deschide `/settings`, fila „**Protecție**”, apoi „**Slowmode preventiv**” și [adaugă un canal](#add). RaidProtect ajustează apoi modul lent în funcție de numărul de mesaje pe minut.

### Este slowmode-ul preventiv gratuit?

Nu, este rezervat serverelor [Premium](/premium). [Comanda `/slowmode`](./moderation.mdx#slowmode), care reglează manual modul lent al unui canal, nu este afectată.

### Care este durata maximă a slowmode-ului pe Discord?

6 ore între două mesaje: este limita Discord. Cu slowmode-ul preventiv, alegi maximul fiecărui canal, 2 minute implicit.

### Care e diferența dintre slowmode-ul preventiv și anti-spam?

[Anti-spamul](./anti-spam.mdx) sancționează membrii care fac spam. Slowmode-ul preventiv nu sancționează pe nimeni: încetinește un canal întreg când ritmul general devine prea mare, pentru a păstra o discuție ușor de citit.

### Câte canale pot fi reglate?

Până la 6 canale per server, fiecare cu propriul ritm de mesaje, minim și maxim.

### Ce se întâmplă dacă reglez modul lent manual?

Comanda `/slowmode` aplică valoarea ta și dezactivează reglarea automată a canalului. O poți reactiva în `/settings`, fila „**Protecție**”, „**Slowmode preventiv**”.
