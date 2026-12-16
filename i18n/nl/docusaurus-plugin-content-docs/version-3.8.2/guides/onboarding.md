---
title: Onboarding en captcha
description: "Stel de Discord-onboarding in zodat de captcha van RaidProtect werkt: maak het verificatiekanaal zichtbaar voor nieuwe leden."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Als het kanaal `#verificatie` niet standaard zichtbaar is voor nieuwe leden, kunnen ze de [captcha](../features/captcha.md) niet doorlopen en blijven ze vastzitten. Deze gids gaat over de **Onboarding van Discord** (Serverinstellingen > Onboarding). Voor het welkomstbericht en de automatische rollen van RaidProtect lees je de pagina [Aankomsten en welkom](../features/onboarding.md).

In de meeste gevallen lost RaidProtect het probleem voor je op: begin bij stap 1.

## 1️⃣ RaidProtect het laten oplossen {#auto-fix}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Configureren**” naast “**Captcha**”.
4. Als een kader meldt dat het verificatiekanaal **niet standaard zichtbaar is**, klik dan op:
   - “**Verplaatsen naar** _categorie_” om het kanaal in een categorie te zetten die al zichtbaar is voor nieuwe leden;
   - of “**Nieuwe categorie maken**” zodat wij een categorie “Welkom” maken die aan de standaardkanalen wordt toegevoegd.

De machtigingen van het kanaal blijven behouden bij het verplaatsen.

<Settings start="captcha" />

:::tip
Hetzelfde scherm meldt de **lekken** van de rol `@Niet geverifieerd`: rollen die door de Discord-onboarding worden gegeven en de verificatie omzeilen, en kanalen die nog zichtbaar zijn voor leden die worden geverifieerd. De knop “**Herstellen**” sluit de betreffende kanalen. Zie de [waarschuwingen van het captchascherm](../features/captcha.md#alerts).
:::

## 2️⃣ De machtigingen van het kanaal controleren {#permissions}

RaidProtect stelt zelf de machtigingen in van het kanaal `#verificatie` en van de rol `@Niet geverifieerd`. Als je ze hebt gewijzigd, controleer ze dan:

1. Open de instellingen van het kanaal `#verificatie` (rechtsklikken > **Kanaal bewerken**).
2. In het tabblad **Machtigingen**:
   - Zorg dat `@everyone` de machtiging om het kanaal te bekijken **niet** heeft.
   - Controleer dat de rol `@Niet geverifieerd` de machtigingen **Kanaal bekijken** en **Berichtgeschiedenis lezen** **heeft**.
   - `@Niet geverifieerd` **mag geen** berichten kunnen versturen: de verificatie gebeurt met de knop “**Verifiëren**”.

## 3️⃣ De welkomstcategorie controleren {#default-category}

Als je het liever handmatig oplost:

1. Ga naar **Serverinstellingen** > **Onboarding**.
2. Controleer in het gedeelte **Standaardkanalen** dat de categorie met `#verificatie` is aangevinkt als zichtbaar voor nieuwe leden.
3. Verplaats `#verificatie` indien nodig naar een aangevinkte categorie.
4. Sla de wijzigingen op.

![Schermafbeelding van de controle van de welkomstcategorie](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ De configuratie in RaidProtect vernieuwen {#refresh-config}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Configureren**” naast “**Captcha**”.
4. Als er nog een kader wordt getoond, klik dan op “**Vernieuwen**” om de controle opnieuw uit te voeren. Zodra het kader verdwijnt, werkt de captcha goed.

## 5️⃣ Testen met een testaccount {#test-account}

Om te bevestigen dat alles goed is ingesteld:

1. Join de server met een ander Discord-account.
2. Controleer dat het kanaal `#verificatie` bij aankomst zichtbaar is.
3. Klik op “**Verifiëren**” en los de puzzel op.
4. Na de verificatie zou het account toegang moeten hebben tot de andere kanalen.

## 🛠️ Veelvoorkomende problemen en oplossingen {#common-issues}

| Probleem | Oplossing |
|---------|----------|
| 🔴 Het kanaal `#verificatie` blijft onzichtbaar | Klik op het captchascherm op “**Verplaatsen naar** _categorie_”, of zet het kanaal in een **aangevinkte categorie** van de Discord-onboarding. |
| 🚫 De rol `@Niet geverifieerd` kan niet schrijven | Normaal: het lid klikt op “**Verifiëren**”. |
| 🔓 Een niet-geverifieerd lid ziet andere kanalen | Klik op “**Herstellen**” in het lekkenkader van het captchascherm en haal de rollen weg die de Discord-onboarding bij aankomst geeft. |
| ❌ De captcha werkt niet na een wijziging | Klik op “**Vernieuwen**” op het captchascherm (tabblad “**Aankomsten**” van `/settings`). |

---

✅ Als je deze stappen volgt, is je verificatiesysteem volledig klaar om leden veilig te verwelkomen en bots of raids doeltreffend te blokkeren.
