---
title: Transparentnost
description: "Transparentnost od RaidProtectu ukazuje vašim členům, jak se server moderuje: pravidelné přehledy, veřejný modlog a příkaz /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Transparentnost umožňuje ukázat vašim členům, jak se server moderuje. Stojí na třech doplňujících se prvcích: **pravidelných přehledech moderace**, **veřejném modlogu** a **příkazu `/transparency`**.

## 🛠️ Nastavení Transparentnosti {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle „**Transparentnost**“.

Obrazovka vám zpřístupní „**Pravidelné přehledy**“, „**Veřejný modlog**“ a přepínač „**Příkaz /transparency**“.

<Settings start="transparency" />

## 📊 Pravidelné přehledy {#recaps}

Přehled je souhrn moderačních akcí, který se automaticky zveřejňuje v kanálu podle zvolené frekvence.

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle „**Transparentnost**“.
4. Klikněte na „**Nastavit**“ vedle „**Pravidelné přehledy**“.
5. Klikněte na „**Přidat**“ vedle volného místa.
6. Otevře se obrazovka nového přehledu: nastavte jeho **frekvenci**, **kanál** zveřejnění, případně roli ke **zmínění**, a pak klikněte na „**Zapnout**“ vpravo od nadpisu.

Chcete-li se k přehledu později vrátit, klikněte v seznamu na „**Upravit**“ vedle něj.

<Settings start="recaps" />

Nový přehled se vytvoří vypnutý, týdenní, zveřejňovaný kolem 08:00 v kanálu veřejného modlogu. Dostupné frekvence jsou: **Týdně** (výchozí), **Každé dva týdny**, **Měsíčně**, **Čtvrtletně** a **Ročně**. Dva přehledy se stejnou frekvencí nelze zveřejňovat ve stejném kanálu.

Na obrazovce přehledu můžete také:

- „**Přejmenovat**“ přehled (nechte pole prázdné, aby se převzal název frekvence);
- nastavit „**Čas**“ zveřejnění (viz níže);
- kliknout na „**Plnit /transparency**“, aby se stal zdrojem [příkazu `/transparency`](#command);
- „**Smazat**“ ho.

Přehled obsahuje:
- **celkový počet moderačních akcí** za období;
- rozpis podle druhu sankce (bany, softbany, vyhození, timeouty, mute, jaily, varování a další akce);
- počet **podvodů zablokovaných [ScamLens](./scam-images.md)**;
- rozdělení na **automatické** akce a akce **týmu**.

**Limity:** 1 přehled ve verzi zdarma, 5 přehledů ve verzi [Premium](/cs/premium) (například týdenní přehled pro tým a veřejný měsíční přehled).

### Čas zveřejnění {#recap-schedule}

1. Na obrazovce přehledu klikněte na „**Čas**“.
2. V okně zvolte „**Hodina zveřejnění**“ (místní čas, od `00:00` do `23:00`).

<SettingsModal name="recapSchedule" />

| Verze | Okamžik zveřejnění |
|---|---|
| Zdarma | V rozmezí 12 h od zvolené hodiny |
| [Premium](/cs/premium) | Kolem zvolené hodiny, s přesností na 1 h |

Zvolená hodina se řídí **časovým pásmem serveru**, které je uvedeno pod řádkem „**Čas**“. Nastavuje se jednou pro celý server na záložce „**Obecné**“:

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Obecné**“.
3. Klikněte na „**Upravit**“ vedle „**Časové pásmo**“.
4. Zvolte svůj posun v „**Pásmo (UTC)**“ nebo zadejte „**Vlastní timezone**“, například `Europe/Paris`, která má přednost a automaticky řeší letní čas.

<SettingsModal name="timezone" />

## 📢 Veřejný modlog {#modlog}

Veřejný modlog zveřejňuje **každou moderační akci** v kanálu viditelném pro vaše členy, jen s těmi informacemi, které se rozhodnete zobrazit.

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle „**Transparentnost**“.
4. Klikněte na „**Nastavit**“ vedle „**Veřejný modlog**“.
5. Vyberte kanál, nebo klikněte na „**Vytvořit jeden za mě**“ (RaidProtect vytvoří kanál `public-modlog`, pro @everyone jen ke čtení).
6. V části „**Zobrazené informace**“ zvolte: „**Důvod**“, „**Moderátor**“, „**Délka**“, „**Sankcionovaný člen**“ (výchozí: Důvod a Délka).
7. V části „**Zveřejňované sankce**“ zvolte: „**Ruční (tým)**“ a/nebo „**Automatické (RaidProtect)**“ (výchozí: obojí).
8. Klikněte na „**Zapnout**“ vpravo od nadpisu obrazovky.

<Settings start="modlog" />

Když je akce automatická a zobrazení moderátora je zapnuté, modlog místo jména moderátora uvede „RaidProtect“.

Zprávy modlogu nikoho neupozorňují: sankcionovaný člen ani moderátor nedostanou zmínku.

## 📜 Příkaz `/transparency` {#command}

Použijte příkaz: ```/transparency```

Umožňuje komukoli z členů zobrazit **poslední zprávu o transparentnosti** za uzavřené období (skrytá odpověď, viditelná jen pro člena).

- Příkaz je nutné zapnout přepínačem „**Příkaz /transparency**“ na obrazovce Transparentnost.
- Pokud máte víc přehledů, tlačítko „**Plnit /transparency**“ u přehledu ho určí jako zdroj, který příkaz používá. Tento přehled je v seznamu označen ⭐.

## Často kladené otázky {#faq}

### Kolik přehledů mohu naplánovat?

Jen jeden ve verzi zdarma, až pět s [Premium](/cs/premium).

### V kolik hodin se přehled zveřejní?

V hodinu, kterou zvolíte, v časovém pásmu serveru nastaveném na záložce „**Obecné**“ v `/settings`. Ve verzi zdarma se zveřejňuje v rozmezí 12 hodin od této hodiny, s Premium s přesností na hodinu.

### Vidí moji členové, kdo je sankcionoval?

Jen pokud v zobrazených informacích veřejného modlogu zaškrtnete „**Moderátor**“. U automatické akce modlog pak uvede RaidProtect.
