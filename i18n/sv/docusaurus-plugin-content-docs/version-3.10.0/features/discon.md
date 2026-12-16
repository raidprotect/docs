---
title: DISCON
description: "RaidProtects DISCON ställer in farenivån på din Discord-server med ett klick: 5 nivåer som skärper skydden under en raid."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**DISCON** är din servers farenivå, efter förebild av DEFCON. Under en [raid](/sv/learn/discord-raid) behöver ditt team inte längre öppna `/settings` för att ändra Discords verifiering, aktivera captchan och stänga DM ett i taget: ett klick på DISCON-panelen, så tillämpar vi alla skydd för den valda nivån på en gång. Ett andra klick, så ångrar vi det vi hade aktiverat.

## ❓ Hur fungerar det? {#working}

- **Fem nivåer**: från nivå 5 (lugnt) till nivå 1 (katastrof). Ju lägre nivå, desto strängare skydd.
- **En panel för teamet**: ett meddelande som postas i en kanal som är förbehållen personalen, med en knapp per nivå. Ett klick räcker för att byta nivå.
- **Effekter som räknas ut för din server**: vad en nivå gör beror på din konfiguration (om captchan är konfigurerad eller inte, Community-läget, Auto RaidModes åtgärd). Skalan som visas i konfigurationen och på panelen beskriver exakt vad som kommer att hända hos dig.
- **En ren återgång**: när nivån sänks stänger vi bara av det som DISCON själv har aktiverat. En captcha, stängda DM eller ett RaidMode som du hade aktiverat för hand ligger kvar.
- **Manuell ändring**: nivån ändras aldrig av sig själv, det är ditt team som bestämmer.

## 🚦 De fem nivåerna {#levels}

| Nivå | Namn | Vad vi tillämpar |
|---|---|---|
| 🔵 **DISCON 5** | Lugnt | Medelhög verifiering på Discord, inget annat. Det är standardnivån. |
| 🟢 **DISCON 4** | Skärpt beredskap | [Captcha](./captcha.md) aktiverad om den är konfigurerad (kanal och roll). Utan captcha höjs Discords verifiering till hög i stället. |
| 🟡 **DISCON 3** | Larm | Högsta verifiering på Discord, captcha aktiverad om den är konfigurerad, [stängda DM](./dm-lock.mdx). Captchan gäller för **alla** som ansluter. |
| 🔴 **DISCON 2** | Kritisk | Allt från nivå 3, plus **fryst captcha**: ingen släpps in. Utan captcha aktiverar vi [RaidMode](./raid-mode.md) i stället. |
| ⚪ **DISCON 1** | Katastrof | Allt från nivå 2, plus **låsning**: @everyone kan inte längre skriva, reagera, prata i röstkanaler eller använda kommandon. |

### Verifiering på Discord {#verification}

Varje nivå fastställer serverns verifieringsnivå på Discord: medelhög på nivå 5 och 4 (hög på nivå 4 om captchan inte är konfigurerad), högsta från nivå 3 till nivå 1.

### Captcha vid ankomst och fryst captcha {#captcha}

- **Nivå 4**: vi aktiverar captchan om den är konfigurerad, även om du hade avaktiverat den, utan att röra dess kanal eller roll. Den följer då din inställning för [utlösning](./captcha.md#trigger): i läget **Automatisk** gäller den fortfarande ingen utanför en raid.
- **Nivå 3**: captchan gäller alla som ansluter, oavsett dess utlösning (se [företräde framför utlösarna](#priority)).
- **Nivå 2 och 1**: vi aktiverar captchan och **fryser** den. De som ansluter får verifieringsrollen och väntar bakom dörren: de kan inte lösa uppgiften så länge nivån gäller. När nivån har sänkts klarar de captchan som vanligt, utan att behöva ansluta på nytt. När nivån sänks ger vi captchan tillbaka det tillstånd den hade tidigare.

### Stängda DM {#dm-lock}

Från nivå 3 aktiverar vi [stängda DM](./dm-lock.mdx): det är via DM som bedrägerierna går när servern stänger sig. Det kräver [Community-läget](../guides/community.md) och behörigheten ”**Hantera server**” för RaidProtect. Utan de här förutsättningarna tillämpas nivån ändå, och en varning talar om att DM-blockeringen inte kunde aktiveras.

### Låsningen på nivå 1 {#lockdown}

På nivå 1 tar vi bort uttrycksbehörigheterna från rollen **@everyone**: skicka meddelanden (även i trådar), lägga till reaktioner, skapa trådar, skicka röstmeddelanden, bifoga filer, prata i röstkanaler och använda appkommandon. De återställs exakt som de var när nivån sänks.

## 🧩 Förutsättningar för nivå 2 och 1 {#requirements}

För att nivå 2 och 1 verkligen ska hålla kvar dem som ansluter vid ingången måste ett av de här två villkoren vara uppfyllt:

- **En konfigurerad captcha** (verifieringskanal och verifieringsroll): det är den rekommenderade lösningen. Den frusna captchan håller kvar alla och släpper sedan in de legitima medlemmarna när det har lugnat sig. [Konfigurera captchan](./captcha.md#config).
- **Annars Auto RaidModes åtgärd satt till ”Kicka nyanlända”**: utan captcha aktiverar vi RaidMode, och det är dess åtgärd som avgör vad som händer med dem som ansluter. Med åtgärden ”**Blockera inbjudningar**” (standardinställningen) kickar RaidMode som öppnats av DISCON ingen. Ställ in den i [konfigurationen av Auto RaidMode](./raid-mode.md#config).

Låsningen på nivå 1 kräver också att RaidProtect kan ändra rollen @everyone (behörigheten ”**Hantera roller**”). Om den inte kan det varnar vi dig.

## 🔓 Vad nivå 1 inte låser {#lockdown-leaks}

Låsningen rör bara rollen **@everyone**. En medlem behåller alltså ordet om någon annan källa ger det:

- **En roll som fåtts utan moderator** och som själv har de här behörigheterna: rollerna från frågorna i Discords välkomstflöde, RaidProtects [automatiska roller](./onboarding.md#autorole).
- **En kanalbehörighet** som är satt för någon av de här rollerna.
- **En @everyone-behörighet satt på en kanal** (till exempel ”Skicka meddelanden” tillåtet i `#allmänt`).

DISCON-konfigurationen listar de här åtkomsterna i en orange ruta. Om du vill neutralisera dem tar du bort behörigheterna från de berörda rollerna och låter @everyone ha dem på servernivå: serverbehörigheten räcker, behörigheten på kanalen blir överflödig.

:::tip
Ditt teams roller kan behålla sina egna kanalbehörigheter: det är det som låter dem fortsätta moderera under låsningen.
:::

## ⚖️ Företräde framför de automatiska utlösarna {#priority}

[Captchan](./captcha.md#trigger) har en inställning för utlösning (Automatisk, Smart, Alltid). Från och med **nivå 3** går DISCON före den inställningen: captchan gäller **alla** som ansluter, utan bedömning i varje enskilt fall. DISCON är ett beslut av ditt team, och en automatisk utlösare diskuterar det inte.

För det måste captchan vara [konfigurerad](./captcha.md#config), med sin kanal och sin roll. Om den bara är avaktiverad aktiverar vi den så länge larmet pågår. Om den aldrig har konfigurerats kan DISCON inte påtvinga den: Discords verifiering skärps och, på nivå 2 och 1, tar [RaidMode](./raid-mode.md) över.

## 🛠️ Konfigurera DISCON {#config}

1. Kör [kommandot `/settings`](../setup.md#settings).
2. Öppna fliken ”**Skydd**”.
3. Klicka på ”**Konfigurera**” bredvid ”**DISCON**”.
4. Välj panelens kanal (text eller röst) i väljaren, eller klicka på ”**Skapa panelkanalen**”.
5. Som tillval ([Premium](/sv/premium)) väljer du en statusröstkanal, eller klickar på ”**Skapa statuskanalen**”.

Under konfigurationen hittar du den aktuella nivån, de fem nivåknapparna och **nivåskalan**, som beskriver vad varje nivå kommer att göra på din server.

<Settings start="discon" />

### Panelkanal {#panel-channel}

Panelens knappar kräver ingen behörighet: **det är åtkomsten till kanalen som fungerar som kontroll**. Välj därför en kanal som är förbehållen ditt team.

- En kanal som syns för hela servern nekas: vilken medlem som helst skulle kunna ändra nivån där.
- En röstkanal går också bra: panelen postas då i dess inbyggda textkanal.
- ”**Skapa panelkanalen**” skapar en kanal `#discon` som är osynlig för @everyone. Öppna den sedan för ditt teams roller.

### Statusröstkanal <span className="badge-premium">Premium</span> {#voice}

En röstkanal vars namn visar den aktuella nivån, synlig med en blick i kanallistan: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Ingen kan ansluta till den. ”**Skapa statuskanalen**” skapar den bredvid panelkanalen, med samma behörigheter.

:::info
Discord begränsar namnbyten på en kanal till ungefär 2 gånger var 10:e minut. Om du byter nivå snabbare kan röstkanalens namn släpa efter: panelen är fortfarande referensen.
:::

## 📟 DISCON-panelen {#panel}

Panelen är ett meddelande som postas i den valda kanalen. Den visar den aktuella nivån, teckenförklaringen för de fem nivåerna med deras effekter på din server och fem nivåknappar. Dess färg följer den aktuella nivån.

Om du vill byta nivå klickar du bara på motsvarande knapp. Om nivån bara kan tillämpas delvis (captcha inte konfigurerad, Community-läget saknas, en behörighet saknas) talar en tillfällig varning om det.

DISCON-panelen är också [den reserverade platsen för `/display staff`](./display.mdx#staff): du kan lägga till block där från `/display staff`, men dess kanal ställs bara in från DISCON-konfigurationen.

## 📑 DISCON-loggar {#logs}

Varje nivåbyte skrivs in i dina [serverloggar](./moderation.mdx#logs), med medlemmen som gjorde det:

- ”**Farenivån** höjdes från 5 till 3 av @Moderator.”
- ”**Farenivån** sänktes från 3 till 5 av @Moderator.”

## Vanliga frågor {#faq}

### Vem kan ändra DISCON-nivån?

Alla som ser panelens kanal. Knapparna kontrollerar ingen behörighet: det är kanalen, som är förbehållen teamet, som fungerar som filter. Administratörer kan också byta nivå från `/settings`.

### Ändras DISCON-nivån automatiskt under en raid?

Nej. DISCON styrs alltid av ditt team. [Auto RaidMode](./raid-mode.md) är fortfarande det automatiska skyddet mot vågor av anslutningar.

### Vad händer när man går tillbaka till nivå 5?

Vi återställer medelhög verifiering och ångrar det DISCON hade aktiverat: captcha, captchans läge, stängda DM, RaidMode och låsning. Det du själv hade aktiverat innan du höjde nivån ligger kvar.

### Fungerar nivå 2 utan captcha?

Ja, men då aktiverar den RaidMode, som bara kickar dem som ansluter om Auto RaidModes åtgärd är ”Kicka nyanlända”. Konfigurera captchan om du vill att nivå 2 ska hålla kvar alla.

### Varför kan vissa medlemmar fortfarande skriva på nivå 1?

Låsningen tar bara bort ordet från rollen @everyone. En roll som ges vid ankomsten eller en kanalbehörighet som ger rätt att skriva gör att de ändå kan det. DISCON-konfigurationen listar de här åtkomsterna så att du kan ta bort dem.

### Är statusröstkanalen obligatorisk?

Nej, den är valfri och förbehållen Premium. Panelen räcker för att styra och visa nivån.
