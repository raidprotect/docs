---
title: "Transparentnost moderace na Discordu"
heading: "Transparentnost: ukažte členům svou moderaci"
sidebar_label: Transparentnost
description: "Ukažte členům, jak se váš Discord server moderuje: pravidelné přehledy, sankce zveřejněné v kanálu a příkaz /transparency."
keywords: ["veřejné tresty", "oznamovat bany", "zobrazit tresty", "veřejné bany"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Na Discord serveru vaši členové nevidí, co dělá váš moderátorský tým. **Transparentnost** RaidProtectu jim to ukáže, aniž byste museli psát jakékoli zprávy.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**K čemu to je:** ukázat členům, kolik sankcí padlo, jaké, a pokud chcete, i kým.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Moderace', 'Transparentnost']} />

</InBrief>

## <BotIcon name="Info" />Jak Transparentnost funguje? {#working}

Má tři části, které můžete kombinovat:

| Část | Co vidí vaši členové |
|---|---|
| [Pravidelné přehledy](#recaps) | Číselné shrnutí moderace zveřejňované v kanálu v pravidelných intervalech. |
| [Veřejný modlog](#modlog) | Každá moderační akce zvlášť v kanálu. |
| [Příkaz `/transparency`](#command) | Poslední zpráva zobrazená na požádání. |

## <BotIcon name="Settings" />Nastavení Transparentnosti {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle „**Transparentnost**“.

Obrazovka vám zpřístupní „**Pravidelné přehledy**“, „**Veřejný modlog**“ a přepínač „**Příkaz /transparency**“.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Pravidelné přehledy {#recaps}

Přehled je číselné shrnutí moderačních akcí, automaticky zveřejněné v kanálu ve zvolené frekvenci. Obsahuje:

- **celkový počet moderačních akcí** za dané období;
- rozdělení podle typu sankce (bany, softbany, vyhození, timeouty, mute, jail, varování a další akce);
- počet **podvodů zablokovaných [ScamLensem](./scam-images.md)**;
- rozdělení na **automatické** akce a akce **týmu**.

### Vytvoření přehledu {#create-recap}

<SettingsPath to={['Moderace', 'Transparentnost', 'Pravidelné přehledy']} />

1. Klikněte na „**Přidat**“ vedle volného místa.
2. Otevře se obrazovka nového přehledu: nastavte jeho **frekvenci**, **kanál** pro zveřejnění, případně roli ke **zmínění** a pak klikněte na „**Zapnout**“ vpravo od názvu.

Chcete-li se k přehledu později vrátit, klikněte v seznamu na „**Upravit**“ vedle něj.

<Settings start="recaps" />

Nový přehled se vytvoří vypnutý. Ve výchozím stavu je týdenní a zveřejňuje se kolem 08:00 v kanálu veřejného modlogu.

Dostupné frekvence jsou: **Týdně**, **Každé dva týdny**, **Měsíčně**, **Čtvrtletně** a **Ročně**. Dva přehledy se stejnou frekvencí nelze zveřejňovat ve stejném kanálu.

Na obrazovce přehledu můžete také:

- „**Přejmenovat**“ přehled (nechte pole prázdné, aby se převzal název frekvence);
- nastavit „**Čas**“ zveřejnění (viz níže);
- kliknout na „**Plnit /transparency**“, aby se stal zdrojem [příkazu `/transparency`](#command);
- „**Smazat**“ ho.

Máte nárok na **1 přehled**, nebo na **5** s <PremiumTag /> (například týdenní přehled pro tým a měsíční veřejný).

### Čas zveřejnění {#recap-schedule}

1. Na obrazovce přehledu klikněte na „**Čas**“.
2. V okně zvolte „**Hodina zveřejnění**“ (místní čas, od `00:00` do `23:00`).

<SettingsModal name="recapSchedule" />

| Verze | Okamžik zveřejnění |
|---|---|
| Zdarma | V rozmezí 12 h od zvolené hodiny |
| <PremiumTag /> | Kolem zvolené hodiny, s přesností na 1 h |

Zvolená hodina se řídí **časovým pásmem serveru**, které připomíná pod řádkem „**Čas**“. Nastavuje se jednou pro celý server:

<SettingsPath to={['Obecné', 'Časové pásmo']} />

Klikněte na „**Upravit**“ a vyberte svůj posun v „**Pásmo (UTC)**“, nebo zadejte „**Vlastní časové pásmo**“, například `Europe/Prague`, které má přednost a automaticky řeší letní čas.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Veřejný modlog {#modlog}

Veřejný modlog zveřejňuje **každou moderační akci** v kanálu viditelném pro vaše členy, jen s těmi informacemi, které se rozhodnete zobrazit.

<SettingsPath to={['Moderace', 'Transparentnost', 'Veřejný modlog']} />

1. Vyberte kanál, nebo klikněte na „**Vytvořit jeden za mě**“ (RaidProtect vytvoří kanál `public-modlog`, jen pro čtení pro `@everyone`).
2. V „**Zobrazené informace**“ vyberte: „**Důvod**“, „**Moderátor**“, „**Délka**“, „**Sankcionovaný člen**“ (výchozí: Důvod a Délka).
3. V „**Zveřejňované sankce**“ vyberte: „**Ruční (tým)**“ a/nebo „**Automatické (RaidProtect)**“ (výchozí: obojí).
4. Klikněte na „**Zapnout**“ vpravo od názvu obrazovky.

<Settings start="modlog" />

Když je akce automatická a je zapnuté zobrazení moderátora, modlog uvede „RaidProtect“ místo jména moderátora.

Zprávy modlogu nikoho neupozorňují: sankcionovaný člen ani moderátor nedostanou zmínku.

## <BotIcon name="Search" />Příkaz `/transparency` {#command}

<Command name="/transparency" />

Použít ho může kterýkoli člen a zobrazit si **poslední zprávu o transparentnosti**, za poslední uplynulé období. Odpověď vidí jen on.

- Příkaz je nutné zapnout přepínačem „**Příkaz /transparency**“ na obrazovce Transparentnost.
- Pokud máte víc přehledů, tlačítko „**Plnit /transparency**“ u přehledu ho určí jako zdroj, který příkaz používá. Tento přehled je v seznamu označen ⭐.

## Často kladené otázky {#faq}

### Jak ukázat členům sankce na Discordu?

Zapněte [veřejný modlog](#modlog): RaidProtect zveřejní každou moderační akci v kanálu podle vaší volby s informacemi, které zaškrtnete. Chcete-li ukázat jen čísla, naplánujte raději [pravidelný přehled](#recaps).

### Je Transparentnost zdarma?

Ano. Bezplatná verze zahrnuje 1 přehled zveřejňovaný v rozmezí 12 hodin. [Premium](/premium) umožňuje naplánovat jich 5, zveřejňovaných s přesností na hodinu.

### Dostane sankcionovaný člen upozornění z veřejného modlogu?

Ne. Zprávy modlogu nezmiňují ani sankcionovaného člena, ani moderátora.

### Kolik přehledů mohu naplánovat?

Jen jeden ve verzi zdarma, až pět s [Premium](/premium).

### V kolik hodin se přehled zveřejní?

V hodinu, kterou zvolíte, v časovém pásmu serveru nastaveném na záložce „**Obecné**“ v `/settings`. Ve verzi zdarma se zveřejňuje v rozmezí 12 hodin od této hodiny, s Premium s přesností na hodinu.

### Vidí moji členové, kdo je sankcionoval?

Jen pokud v zobrazených informacích veřejného modlogu zaškrtnete „**Moderátor**“. U automatické akce modlog pak uvede RaidProtect.
