---
title: "Schimbă limba RaidProtect"
sidebar_label: Limbă
description: "Schimbă limba RaidProtect pe serverul tău Discord: 30 de limbi, inclusiv româna, sau limba serverului tău urmărită automat."
keywords: ["traducere", "engleză", "română", "schimbare limbă"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect vorbește toate limbile Discord. Alegi limba pe care membrii tăi o văd în mesajele publice ale botului sau îl lași să urmeze limba serverului tău.

- **Mesaje publice** (loguri, captcha, rapoarte…): se afișează în limba aleasă pentru server.
- **Mesaje private sau temporare**: se afișează în limba persoanei care folosește botul, pe care o poate [alege singură](#me).

## <BotIcon name="Settings" />Schimbă limba botului {#change}

1. Dă [comanda `/settings`](./setup.md#settings).
2. În fila „**General**”, apasă „**Modifică**” lângă „**Limbă**”.
3. Alege limba dorită, apoi validează. Limbile cu alfabet latin sunt în prima listă, celelalte în a doua, „**Alte limbi**”.

<SettingsModal name="lang" />

Schimbarea este imediată și apare în logurile serverului.

### Urmează limba serverului {#follow}

Prima opțiune, „**Urmează limba serverului**”, preia limba principală definită în setările Comunității din Discord. Este setarea implicită.

## <BotIcon name="User" />Alege limba răspunsurilor tale {#me}

<Command name="/me" />

Implicit, RaidProtect îți răspunde în limba aplicației tale Discord. Ca s-o schimbi, dă `/me` și alege o limbă din listă. Se aplică răspunsurilor tale pe toate serverele și nu schimbă nimic pentru ceilalți membri.

Ca să revii la setarea inițială, alege „**Urmează limba din Discord**”.

## <BotIcon name="Language" />Limbi disponibile {#supported}

| Listă | Limbi |
|---|---|
| **Alfabet latin** | Franceză, engleză, spaniolă, germană, portugheză braziliană, italiană, turcă, vietnameză, indoneziană, cehă, daneză, croată, lituaniană, maghiară, olandeză, norvegiană, poloneză, română, finlandeză, suedeză |
| „**Alte limbi**” | Japoneză, chineză simplificată, chineză tradițională, coreeană, rusă, ucraineană, bulgară, greacă, hindi, thailandeză |

Un membru care folosește engleza britanică sau spaniola din America Latină primește engleza sau spaniola.

Lipsește o limbă? [Sugereaz-o sau votează](https://suggestions.raidprotect.bot) pentru cele deja propuse.

## Întrebări frecvente {#faq}

### Cum pun RaidProtect în română?

În `/settings`, fila „**General**”, apasă pe „**Modifică**” lângă „**Limbă**”, apoi alege româna. Poți alege limba și în timpul instalării, cu `/setup`.

### De ce îmi răspunde botul într-o altă limbă decât cea a serverului?

Răspunsurile private sau temporare se afișează în limba persoanei care folosește botul, nu în cea a serverului. Doar mesajele publice urmează limba aleasă în `/settings`. Ca s-o alegi pe a ta, folosește [`/me`](#me).
