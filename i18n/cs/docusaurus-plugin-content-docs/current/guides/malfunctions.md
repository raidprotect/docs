---
title: "RaidProtect nefunguje: co dělat?"
sidebar_label: Poruchy
description: "Chyba příkazu, anti-spam nereaguje, captcha obejita: řešení nejčastějších problémů RaidProtectu na Discordu."
keywords: ["neodpovídá", "nefunguje", "přestal fungovat", "bug", "offline", "problém", "chybějící oprávnění"]
---

RaidProtect zobrazuje chybu, nesankcionuje spamera nebo pouští členy bez captchy? Tato stránka shrnuje nejčastější problémy na serveru Discord a jejich řešení.

Nejprve zkontrolujte dvě věci, které se hodí ve většině případů níže:
- RaidProtect má oprávnění **Administrátor**;
- jeho role je umístěna na úrovni rolí administrátorů. Obrazovka [„**Hierarchie**“](../setup.md#hierarchy) v `/settings` vypíše role, které jsou nad ní.

Pokud váš problém na této stránce není nebo řešení nestačí, [kontaktujte naši podporu](https://raidprotect.bot/discord).

## Bot při zadání příkazu zobrazí chybu {#commands}

Chybová zpráva často říká, co je špatně, ale může být i obecnější. Zkuste postupně:

1. **Řiďte se tím, co bot píše.** Pokud vás žádá, abyste něco udělali, udělejte to.
2. **Zkontrolujte parametry příkazu.** V [seznamu příkazů](../commands.mdx) se podívejte, jak se píše. Hranaté závorky (`[]`) se nepíšou.
3. **Zkontrolujte oprávnění bota**: oprávnění **Administrátor** a roli na úrovni rolí administrátorů.
4. **Zkuste příkaz znovu.** Problém může být přechodný.

Chyba přetrvává? [Kontaktujte naši podporu](https://raidprotect.bot/discord).

## Kanál logů bota se nevytvořil sám {#logs}

RaidProtect vás o svých akcích informuje v kanálu logů. Vytvoří ho, když poprvé vstoupí na váš server. Pokud kanál neexistuje:

1. **Dejte botovi oprávnění Administrátor.** Otevřete nastavení rolí svého serveru a udělte je roli RaidProtect.
2. **Spusťte instalaci znovu** pomocí [příkazu `/setup`](../setup.md#install): kanál logů se vytvoří spolu s ní.
3. **Vyberte kanál sami**, pokud nic nepomohlo: <SettingsPath to={['Nástroje', 'Logy RaidProtectu']} />, tlačítko „**Nastavit**“.

Na této obrazovce vyberete obecný kanál a případně kanál pro moderaci a další pro captchu. Pokud je necháte prázdné, tyto dva použijí obecný kanál.

## Uživatel spamoval, ale bot ho nesankcionoval {#anti-spam}

Začněte simulací. Na obrazovce „**Zprávy**“ [anti-spamu](../features/anti-spam.mdx) klikněte na „**Simulovat**“. Pro daného člena, kanál a typ spamu vám RaidProtect řekne, zda by se anti-spam spustil, a pokud ne, proč (modul vypnutý, ignorovaný kanál nebo role, člen nad botem…). [Příkaz `/feedback`](../features/utilities.mdx#feedback) nabízí stejnou diagnostiku i při nahlášení chyby anti-spamu.

Možné příčiny:

- **Bot žádá, aby spam přestal, ale nesankcionuje.** Pravděpodobně mu chybí oprávnění: musí být Administrátor a mít roli na úrovni rolí administrátorů. Obrazovka [„**Hierarchie**“](../setup.md#hierarchy) v `/settings` vypíše role, které jsou nad ním.
- **Kanál je ignorovaný.** Zkontrolujte ignorované kanály v nastavení anti-spamu. Kanál, jehož název obsahuje „spam“, se také ignoruje, dokud je přepínač „**Ignorovat kanály „spam“**“ [zapnutý](../features/anti-spam.mdx#ignore).
- **Spamer patří k týmu.** Členové s oprávněním Administrátor, Spravovat server nebo Spravovat zprávy se ignorují, dokud jste sami neignorovali žádnou roli ani člena. Pokud anti-spam zkoušíte na vlastním serveru, nemusí vás tedy odhalit.
- **Spam je příliš krátký.** Anti-spam reaguje na množství zpráv, ne na jednu osamocenou zprávu.
- **Sankce je vypnutá.** Zkontrolujte sankci příslušného [spouštěče](../features/anti-spam.mdx#triggers).

Pokud se spam stále nezjistí, [napište nám na náš server podpory](https://raidprotect.bot/discord) a přiložte **snímek obrazovky problému**.

## Uživatelé se dostanou na server bez captchy {#captcha}

Příčina bývá nejčastěji v **nastavení vašeho serveru**:

- **Je captcha zapnutá?** Je to volitelná funkce. Zapněte ji v <SettingsPath to={['Příchody', 'Captcha']} /> podle [stránky o captche](../features/captcha.md#config).
- **Jaké má spuštění?** Při „**Automaticky**“ se captcha použije jen při raidu nebo vysoké úrovni [DISCON](../features/discon.md): jindy příchozí vstupují rovnou. Zvolte „**Neustále**“, aby captchou prošel každý příchozí.
- **Dává jiný bot roli při příchodu?** Tato role může odemknout vaše kanály ještě před captchou. Nahraďte ji [automatickými rolemi RaidProtectu](../features/onboarding.md#autorole), které se udělují po splnění captchy.
- **Obchází ji nějaká role nebo kanál?** Obrazovka captchy upozorní na kanály, které ověřovací role stále vidí, a na role, které dávají přístup na server bez ní, s tlačítkem pro nápravu.

Ověřovací kanál se novým členům nezobrazuje? Řiďte se návodem [Uvítání na Discordu a captcha](./onboarding.md).

## Příkaz /snipe nenajde žádnou zprávu {#snipe}

[Příkaz `/snipe`](../features/moderation.mdx#snipe) čte zprávy, které RaidProtect uchovává v paměti, po dobu 30 minut (24 hodin v [Premium](/premium)). Bez aktivního anti-spamu nebo hlášení se ve výchozím stavu nic neuchovává.

Zapněte „**Cache zpráv**“ v <SettingsPath to={['Nástroje', 'Cache zpráv']} />. Najít lze jen zprávy smazané po jeho zapnutí.

## Uživatelé mohou stále psát, když zamknu kanál {#lock}

[Příkaz `/lock`](../features/channel-lock.md#lock) **působí pouze na roli `@everyone`**. Pokud má jiná role výslovné oprávnění psát v tomto kanálu, její členové mohou dál psát.

V oprávněních kanálu nastavte u této role „**Posílat zprávy**“ na lomítko (/) místo zelené fajfky:

![Snímek obrazovky s nastavením zamknutí kanálu](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
