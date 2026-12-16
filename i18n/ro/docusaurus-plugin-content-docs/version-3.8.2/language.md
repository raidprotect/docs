---
title: Limbă
description: "Schimbă limba RaidProtect pentru a o potrivi comunității tale: botul vorbește 11 limbi, de la franceză la japoneză, sau o urmează pe cea a serverului tău Discord."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect îți permite să alegi limba folosită de bot, pentru a se potrivi cât mai bine comunității tale Discord.

**Mesaje publice:** limba configurată se aplică mesajelor publice trimise de RaidProtect pe serverul tău (loguri, captcha, rapoarte etc.).

**Mesaje efemere:** mesajele private sau temporare rămân afișate în limba utilizatorului care interacționează cu botul.

## 🌐 Lista limbilor acceptate {#supported}

- **Franceză**
- **Engleză**
- **Spaniolă**
- **Germană**
- **Portugheză braziliană**
- **Italiană**
- **Turcă**
- **Vietnameză**
- **Japoneză**
- **Chineză simplificată**
- **Chineză tradițională**

Sunt propuse doar limbile traduse integral. Răspunsurile efemere adresate unui membru care folosește Discord într-o altă limbă se afișează în engleză.

## ⚙️ Schimbă limba botului {#change}

1. Dă [comanda `/settings`](./setup.md#settings).
2. În fila „**General**”, apasă „**Modifică**” lângă „**Limbă**”.
3. Alege limba dorită din listă, apoi confirmă.

<SettingsModal name="lang" />

Schimbarea este imediată și apare în logurile serverului.

### Urmează limba serverului {#follow}

Prima opțiune, „**Urmează limba serverului**”, preia limba principală definită în setările Comunității din Discord. Este setarea implicită. Dacă această limbă nu face parte dintre limbile acceptate, RaidProtect vorbește engleza.

:::info
Suportul lingvistic al RaidProtect este în continuă evoluție! [Sugerează](https://suggestions.raidprotect.bot) limbile pe care vrei să le vezi pe bot sau [votează](https://suggestions.raidprotect.bot) limbile propuse pentru a le vedea adăugate.
:::
