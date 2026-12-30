---
title: "Onboarding en captcha op Discord: samen laten werken"
sidebar_label: Onboarding en captcha
description: "Is het verificatiekanaal onzichtbaar voor je nieuwe leden? Stel de Onboarding van Discord in zodat ze de captcha kunnen doorlopen."
keywords: ["Discord-onboarding", "welkomstvragen", "standaardkanalen", "welkomstscherm"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

De **Onboarding** van Discord bepaalt welke kanalen je nieuwe leden zien. Hoort `#verificatie` daar niet bij, dan vinden ze de [captcha](../features/captcha.md) niet en blijven ze bij de ingang vastzitten. In de meeste gevallen herstelt RaidProtect het probleem voor je: begin met stap 1.

De Onboarding vind je bij **Serverinstellingen** > **Onboarding**. Voor het welkomstbericht en de automatische rollen van RaidProtect lees je liever de pagina [Aankomsten en welkom](../features/onboarding.md).

## <BotIcon name="Settings" />Stap 1: laat RaidProtect het herstellen {#auto-fix}

1. Gebruik het [commando `/settings`](../setup.md#settings).
2. Open het tabblad “**Aankomsten**”.
3. Klik op “**Configureren**” naast “**Captcha**”.
4. Als een kader meldt dat het verificatiekanaal **niet standaard zichtbaar is**, klik dan op:
   - “**Verplaatsen naar** _categorie_” om het kanaal in een categorie te zetten die nieuwe leden al zien;
   - of “**Nieuwe categorie maken**” zodat wij een categorie “Welkom” aanmaken die aan de standaardkanalen wordt toegevoegd.

Het kanaal behoudt zijn machtigingen wanneer het wordt verplaatst.

<Settings start="captcha" />

Hetzelfde scherm meldt ook de **lekken** van de rol `@Niet geverifieerd`: een rol die de Onboarding geeft en de verificatie omzeilt, of een kanaal dat nog zichtbaar is voor leden in verificatie. De knop “**Herstellen**” sluit de betrokken kanalen. Zie de [alerts van het Captcha-scherm](../features/captcha.md#alerts).

## <BotIcon name="Key" />Stap 2: controleer de machtigingen van het kanaal {#permissions}

RaidProtect stelt zelf de machtigingen in van het kanaal `#verificatie` en van de rol `@Niet geverifieerd`. Als je ze hebt gewijzigd, controleer ze dan:

1. Klik met de rechtermuisknop op het kanaal `#verificatie` en klik op **Kanaal bewerken**.
2. Open het tabblad **Machtigingen** en controleer dat:
   - `@everyone` **niet** de machtiging heeft om het kanaal te zien;
   - `@Niet geverifieerd` **wel** de machtigingen **Kanaal bekijken** en **Berichtgeschiedenis lezen** heeft;
   - `@Niet geverifieerd` **geen** berichten kan verzenden. Dat is normaal: de verificatie gaat via de knop “**Verifiëren**”.

## <BotIcon name="ChannelText" />Stap 3: controleer de standaardkanalen {#default-category}

Wil je het liever met de hand herstellen, zonder stap 1:

1. Open **Serverinstellingen** > **Onboarding**.
2. Controleer in het gedeelte **Standaardkanalen** dat de categorie met `#verificatie` is aangevinkt.
3. Is dat niet zo, vink haar dan aan of verplaats `#verificatie` naar een aangevinkte categorie.
4. Sla de wijzigingen op.

![Schermafbeelding van de controle van de welkomstcategorie](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Stap 4: de verificatie in RaidProtect opnieuw starten {#refresh-config}

<SettingsPath to={['Aankomsten', 'Captcha']} />

Wordt er nog een kader getoond, klik dan op “**Vernieuwen**”. Verdwijnt het kader, dan werkt de captcha goed.

## <BotIcon name="User" />Stap 5: testen met een ander account {#test-account}

1. Join de server met een ander Discord-account.
2. Controleer of het kanaal `#verificatie` bij de aankomst zichtbaar is.
3. Klik op “**Verifiëren**” en los de puzzel op.
4. Controleer of het account nu toegang heeft tot de andere kanalen.

## <BotIcon name="Warning" />Veelvoorkomende problemen en oplossingen {#common-issues}

| Probleem | Oplossing |
|---------|----------|
| Het kanaal `#verificatie` blijft onzichtbaar | Klik op “**Verplaatsen naar** _categorie_” op het Captcha-scherm, of zet het kanaal in een **aangevinkte categorie** van de Onboarding. |
| De rol `@Niet geverifieerd` kan niet schrijven | Dat is normaal: het lid klikt op “**Verifiëren**”. |
| Een niet-geverifieerd lid ziet andere kanalen | Klik op “**Herstellen**” in het lekkenkader van het Captcha-scherm en verwijder de rollen die de Onboarding bij aankomst geeft. |
| De captcha werkt niet na een wijziging | Klik op “**Vernieuwen**” op het Captcha-scherm. |

Voor andere problemen met de captcha lees je de [storingen](./malfunctions.md#captcha).
