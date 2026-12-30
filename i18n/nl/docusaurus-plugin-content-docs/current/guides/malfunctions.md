---
title: "RaidProtect werkt niet: wat nu?"
sidebar_label: Storingen
description: "Foutmelding bij een commando, antispam die niet reageert, captcha omzeild: oplossingen voor de meest voorkomende problemen met RaidProtect op Discord."
keywords: ["reageert niet", "werkt niet", "doet het niet meer", "bug", "offline", "probleem", "ontbrekende rechten"]
---

RaidProtect toont een foutmelding, sanctioneert een spammer niet of laat leden zonder captcha binnen? Deze pagina bundelt de meest voorkomende problemen op een Discord-server en vertelt hoe je ze oplost.

Controleer eerst twee dingen, die in de meeste gevallen hieronder nuttig zijn:
- RaidProtect heeft de machtiging **Beheerder**;
- zijn rol staat op dezelfde hoogte als die van de beheerders. Het scherm [“**Hiërarchie**”](../setup.md#hierarchy) van `/settings` toont de rollen die boven hem staan.

Staat je probleem niet op deze pagina, of is de oplossing niet genoeg? [Neem contact op met onze support](https://raidprotect.bot/discord).

## De bot toont een foutmelding als ik een opdracht uitvoer {#commands}

De foutmelding zegt vaak wat er mis is, maar kan ook algemener zijn. Probeer in deze volgorde:

1. **Volg wat er staat.** Vraagt de bot je iets te doen, doe dat dan.
2. **Controleer de parameters van het commando.** Kijk in de [lijst met commando's](../commands.mdx) hoe je het schrijft. De haken (`[]`) typ je niet mee.
3. **Controleer de machtigingen van de bot**: de machtiging **Beheerder** en een rol op dezelfde hoogte als de beheerders.
4. **Probeer het commando opnieuw.** Het probleem kan van tijdelijke aard zijn.

Blijft de fout bestaan? [Neem contact op met onze support](https://raidprotect.bot/discord).

## Het logkanaal van de bot is niet vanzelf aangemaakt {#logs}

RaidProtect meldt zijn acties in een logkanaal. Hij maakt dat aan wanneer hij je server voor het eerst joint. Bestaat het kanaal niet:

1. **Geef de bot de machtiging Beheerder.** Open de rolinstellingen van je server en geef haar aan de rol RaidProtect.
2. **Start de installatie opnieuw** met het [commando `/setup`](../setup.md#install): het logkanaal wordt daarbij aangemaakt.
3. **Kies zelf een kanaal** als niets helpt: <SettingsPath to={['Hulpmiddelen', 'RaidProtect-logs']} />, knop “**Configureren**”.

Op dit scherm kies je een algemeen kanaal en, als je dat wilt, een kanaal voor de moderatie en een ander voor de captcha. Laat je die twee leeg, dan gebruiken ze het algemene kanaal.

## Een gebruiker heeft gespamd, maar de bot heeft hem niet gesanctioneerd {#anti-spam}

Begin met een simulatie. Klik in het scherm “**Berichten**” van de [antispam](../features/anti-spam.mdx) op “**Simuleren**”. Voor een bepaald lid, kanaal en type spam zegt RaidProtect je of de antispam zou afgaan en zo niet, waarom niet (module uit, kanaal of rol genegeerd, lid boven de bot…). Het [commando `/feedback`](../features/utilities.mdx#feedback) biedt deze diagnose ook aan wanneer je een bug van de antispam meldt.

Dit zijn de mogelijke oorzaken:

- **De bot vraagt te stoppen met spammen, maar sanctioneert niet.** Er ontbreekt waarschijnlijk een machtiging: hij moet Beheerder zijn, met een rol op dezelfde hoogte als de beheerders. Het scherm [“**Hiërarchie**”](../setup.md#hierarchy) van `/settings` toont de rollen die boven hem staan.
- **Het kanaal wordt genegeerd.** Controleer de genegeerde kanalen in de configuratie van de antispam. Een kanaal met “spam” in de naam wordt ook genegeerd, zolang de schakelaar “**"Spam"-kanalen negeren**” [aan staat](../features/anti-spam.mdx#ignore).
- **De spammer hoort bij de staf.** Leden met Beheerder, Server beheren of Berichten beheren worden genegeerd zolang je zelf geen rol of lid hebt genegeerd. Test je de antispam op je eigen server, dan merkt hij jou dus mogelijk niet op.
- **De spam is te kort.** De antispam reageert op een hoeveelheid berichten, niet op één los bericht.
- **De sanctie is uitgeschakeld.** Controleer die van de betreffende [trigger](../features/anti-spam.mdx#triggers).

Wordt een spam nog steeds niet gedetecteerd, [neem dan contact met ons op via onze supportserver](https://raidprotect.bot/discord) met een **schermafbeelding van het probleem**.

## Gebruikers komen op de server zonder de captcha te doorlopen {#captcha}

De oorzaak ligt meestal in **de configuratie van je server**:

- **Is de captcha ingeschakeld?** Het is een optionele functie. Schakel hem in bij <SettingsPath to={['Aankomsten', 'Captcha']} />, volgens de [pagina over de captcha](../features/captcha.md#config).
- **Wat is de activering?** Bij “**Automatisch**” geldt de captcha alleen tijdens een raid of bij een hoog [DISCON](../features/discon.md)-niveau: de rest van de tijd komen nieuwkomers direct binnen. Kies “**Altijd**” zodat elke nieuwkomer de captcha doorloopt.
- **Geeft een andere bot bij aankomst een rol?** Die rol kan je kanalen openen vóór de captcha. Vervang haar door de [automatische rollen van RaidProtect](../features/onboarding.md#autorole), die na een geslaagde captcha worden gegeven.
- **Omzeilt een rol of kanaal hem?** Het captcha-scherm meldt de kanalen die nog zichtbaar zijn voor de verificatierol en de rollen die toegang tot de server geven zonder hem te doorlopen, met een knop om het te herstellen.

Verschijnt het verificatiekanaal niet voor nieuwe leden? Volg de gids [Onboarding en captcha](./onboarding.md).

## De opdracht /snipe vindt geen enkel bericht {#snipe}

Het [commando `/snipe`](../features/moderation.mdx#snipe) leest de berichten die RaidProtect in het geheugen houdt, gedurende 30 minuten (24 uur met [Premium](/premium)). Zonder actieve antispam of meldingen wordt standaard niets bewaard.

Schakel “**Berichtencache**” in bij <SettingsPath to={['Hulpmiddelen', 'Berichtencache']} />. Alleen berichten die na het inschakelen zijn verwijderd, kunnen worden teruggevonden.

## Gebruikers kunnen nog steeds praten als ik een kanaal vergrendel {#lock}

Het [commando `/lock`](../features/channel-lock.md#lock) **werkt alleen op de rol `@everyone`**. Heeft een andere rol de expliciete machtiging om in dit kanaal te schrijven, dan kunnen haar leden nog steeds praten.

Zet in de machtigingen van het kanaal “**Berichten verzenden**” voor die rol op het schuine streepje (/), in plaats van het groene vinkje:

![Screenshot van de configuratie van de kanaalvergrendeling](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
