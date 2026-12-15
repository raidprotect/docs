---
title: Storingen
description: "Een probleem met RaidProtect? Hier vind je de oplossingen voor de meest voorkomende storingen, zodat je bot weer gewoon werkt."
---

Een probleem met RaidProtect? De oplossing staat er hier waarschijnlijk tussen.

Soms werkt niet alles zoals bedoeld. Hier zijn de **meest voorkomende problemen** die je kunt tegenkomen, en hoe je ze oplost. 🤗 

Als deze pagina geen antwoord geeft op een probleem dat je hebt, [**neem dan gerust contact op met onze support**](https://raidprotect.bot/discord), die je graag helpt!

## De bot toont een foutmelding als ik een opdracht uitvoer {#commands}

Als de opdracht niet succesvol wordt uitgevoerd, kan **RaidProtect een foutmelding tonen** in plaats van het verwachte resultaat. Meestal staat er een aanwijzing in het bericht, maar het kan ook een algemener bericht zijn. Zo los je dit probleem in de meeste gevallen op. 🧐 

- **Doe wat er staat.** Sommige fouten leggen het probleem duidelijk uit. Als de bot je vraagt iets te doen, doe het dan.

- **Controleer de parameters van de opdracht.** Misschien is de opdracht gewoon verkeerd geschreven, kijk in de help hoe je haar gebruikt. Vergeet niet dat de vierkante haken ([]) niet moeten worden meegetypt.

- **Controleer de machtigingen van de bot.** Hij moet de machtiging **Beheerder** hebben en in de rolvolgorde op het niveau van de beheerders staan.

- **Probeer de opdracht opnieuw.** Soms lost het probleem zich op zonder dat je weet waarom.

Als je ondanks deze tips een foutmelding blijft krijgen, [neem dan contact op met onze support](https://raidprotect.bot/discord) zodat we je kunnen helpen. 🤝 

## Het logkanaal van de bot is niet vanzelf aangemaakt {#logs}

Om je te waarschuwen voor de acties die hij onderneemt, heeft RaidProtect een logkanaal nodig. Dit kanaal wordt automatisch aangemaakt wanneer de bot voor het eerst joint, maar soms wordt er geen kanaal aangemaakt. Zo los je dat op. ⚙️ 

- **Zorg dat de bot echt Beheerder is.** Voor een goede werking moet je de bot de machtiging Beheerder geven. Als dat niet is gebeurd, ga dan naar de rolinstellingen en geef deze machtiging aan de rol RaidProtect. Daarna hoef je de bot alleen nog handmatig te initialiseren zodat alles werkt (zie hieronder)!

- **Controleer of de bot goed is geïnitialiseerd.** Dat gebeurt normaal automatisch, maar je kunt de initialisatie forceren met de [opdracht `/setup`](../setup.md#install). Het logkanaal zou dan automatisch moeten worden aangemaakt.

- **Stel handmatig een kanaal in.** Als niets werkt, geen paniek: je kunt zelf het logkanaal kiezen! Gebruik de [opdracht `/settings`](../setup.md#settings), open het tabblad “**Hulpmiddelen**” en klik op “**Instellen**” naast “**RaidProtect-logs**”. Daar kun je een algemeen kanaal kiezen en, als je wilt, een kanaal voor moderatie en een voor de captcha: als je die twee leeg laat, vallen ze terug op het algemene kanaal.

## Een gebruiker heeft gespamd, maar de bot heeft hem niet gesanctioneerd {#anti-spam}

De [antispam](../features/anti-spam.mdx) is een van de belangrijkste functies van RaidProtect, en het is vervelend als hij niet werkt. Maar geen zorgen, meestal is er niets ernstigs aan de hand. 😇 

- **Als de antispam vraagt om te stoppen met spammen**, maar niet sanctioneert, komt dat waarschijnlijk door ontbrekende machtigingen. Denk eraan: de bot moet de machtiging Beheerder hebben en in de rolvolgorde op het niveau van de beheerders staan. Het scherm [“**Hiërarchie**”](../setup.md#hierarchy) van `/settings` toont de rollen die boven hem staan.

- **Controleer de configuratie van de antispam.** Het is doodsimpel, maar sommigen vergeten dat ze een kanaal hebben genegeerd. Een kanaal waarvan de naam “spam” bevat, wordt ook altijd genegeerd.

- **Start een simulatie.** In het scherm “**Berichten**” van de antispam zegt de knop “**Simuleren**” je, voor een bepaald lid, kanaal en type spam, of de antispam zou afgaan en zo niet, waarom niet (module uit, kanaal of rol genegeerd, lid boven de bot…). De [opdracht `/feedback`](../features/utilities.mdx#feedback) biedt deze diagnose ook aan wanneer je een bug van de antispam meldt.

- **Controleer de machtigingen van de spammer.** Teamleden (Beheerder, Server beheren, Berichten beheren) worden genegeerd zolang je zelf geen enkele rol of lid hebt genegeerd. Als je de antispam op je eigen server test, kan het dus zijn dat hij je niet detecteert.

- **Is de spam lang genoeg?** De antispam reageert op een hoeveelheid berichten, niet op een los bericht. Wees niet te ongeduldig en controleer of de sanctie van de betreffende [trigger](../features/anti-spam.mdx#triggers) niet is uitgeschakeld.

Als een spambericht ondanks dit toch niet wordt gedetecteerd, [neem dan contact met ons op via onze supportserver](https://raidprotect.bot/discord) en voeg een **screenshot van het probleem** toe.

## Gebruikers komen op de server zonder de captcha te doorlopen {#captcha}

Dit probleem komt vrij vaak voor, maar hangt af van **de configuratie van je server**. Laten we kijken hoe je het oplost. 🏥 

- **Heb je een automatische rol?** Als je een bot (anders dan RaidProtect) hebt ingesteld om nieuwkomers op je server een rol te geven, kan dat de captcha verstoren. Vervang hem door de [automatische rollen van RaidProtect](../features/onboarding.md#autorole), die worden gegeven nadat de captcha is geslaagd.

- **Heb je de captcha ingeschakeld?** Het is een optionele functie: schakel haar in op het tabblad “**Aankomsten**” van [`/settings`](../setup.md#settings). Lees de [pagina over de captcha](../features/captcha.md#config) voor meer informatie.

- **Wat is de activering?** Bij “**Automatisch**” geldt de captcha alleen tijdens een raid of bij een hoog [DISCON](../features/discon.md)-niveau: de rest van de tijd komen nieuwkomers direct binnen. Kies “**Altijd**” zodat elke nieuwkomer de captcha doorloopt.

- **Omzeilt een rol of een kanaal hem?** Het scherm van de captcha meldt de kanalen die nog zichtbaar zijn voor de verificatierol en de rollen die toegang tot de server geven zonder de captcha te doorlopen, met een knop om dat te corrigeren.

## De opdracht /snipe vindt geen enkel bericht {#snipe}

De [opdracht `/snipe`](../features/moderation.mdx#snipe) leest de berichten die RaidProtect 30 minuten in het geheugen bewaart (24 uur met [Premium](/nl/premium)). Zonder actieve antispam of meldingen is deze caching standaard uitgeschakeld: schakel “**Berichtencache**” in op het tabblad “**Hulpmiddelen**” van [`/settings`](../setup.md#settings). Alleen berichten die na de activering zijn verwijderd, kunnen worden teruggevonden.

## Gebruikers kunnen nog steeds praten als ik een kanaal vergrendel {#lock}

De vergrendelopdracht lijkt magisch, maar heeft ook haar zwakke punten. Zoals [in deze documentatie vermeld](../features/channel-lock.md#lock), **werkt de opdracht alleen op de rol @everyone**. Dat betekent dat als in het kanaal dat je wilt vergrendelen een rol uitdrukkelijk de machtiging heeft om te praten, die rol dat toch nog kan doen. Een beeld zegt meer dan duizend woorden, hier is hoe dat er concreet uitziet. 🔍 

![Screenshot van de configuratie van de kanaalvergrendeling](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
