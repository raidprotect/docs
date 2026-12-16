---
title: Poruchy a potíže
description: "Potíže s RaidProtectem? Najdete tu řešení nejčastějších poruch, abyste svého bota rychle uvedli do pořádku."
---

Potíže s RaidProtectem? Řešení tu nejspíš najdete.

Občas se stane, že nefunguje všechno tak, jak má. Tady jsou **nejčastější problémy**, na které můžete narazit, a jak je vyřešit. 🤗 

Pokud tato stránka na váš problém odpověď nemá, [**klidně se obraťte na naši podporu**](https://raidprotect.bot/discord), ráda vám pomůže!

## Bot při zadání příkazu zobrazí chybu {#commands}

Pokud se příkaz nepodaří provést, **RaidProtect může místo očekávaného výsledku zobrazit chybu**. Ve většině případů zpráva obsahuje nápovědu, ale může jít i o obecnější hlášení. Takto problém ve většině případů vyřešíte. 🧐 

- **Udělejte, co zpráva říká.** Některé chyby problém jasně vysvětlují. Pokud vás bot o něco žádá, udělejte to.

- **Zkontrolujte parametry příkazu.** Příkaz může být jednoduše špatně napsaný, v nápovědě se podívejte, jak se používá. Nezapomeňte, že hranaté závorky ([]) se nepíšou.

- **Zkontrolujte oprávnění bota.** Bot musí mít oprávnění **Administrátor** a v pořadí rolí být na úrovni administrátorů.

- **Zkuste příkaz znovu.** Někdy se problém vyřeší sám, aniž bychom věděli proč.

Pokud i po těchto radách chyba přetrvává, [obraťte se na naši podporu](https://raidprotect.bot/discord), abychom vám mohli pomoci. 🤝 

## Kanál logů bota se nevytvořil sám {#logs}

Aby vás RaidProtect informoval o svých akcích, potřebuje kanál logů. Tento kanál se vytvoří automaticky, když se bot poprvé připojí, ale občas se žádný nevytvoří. Takto to napravíte. ⚙️ 

- **Ujistěte se, že bot je Administrátor.** Aby bot správně fungoval, je nutné mu dát oprávnění Administrátor. Pokud to nebylo provedeno, otevřete nastavení rolí a toto oprávnění udělte roli RaidProtect. Pak už stačí bota ručně inicializovat, aby vše fungovalo (viz hned níže)!

- **Ověřte, že je bot správně inicializovaný.** Normálně se to dělá automaticky, ale inicializaci můžete vynutit [příkazem `/setup`](../setup.md#install). Kanál logů by se měl vytvořit automaticky.

- **Nastavte kanál ručně.** Pokud nic nepomáhá, nepanikařte, kanál logů si můžete zvolit sami! Použijte [příkaz `/settings`](../setup.md#settings), otevřete záložku „**Nástroje**“ a klikněte na „**Nastavit**“ vedle „**Logy RaidProtectu**“. Můžete tam zvolit obecný kanál a případně i kanál určený pro moderaci a další pro captchu: když zůstanou prázdné, oba spadnou zpět na obecný kanál.

## Uživatel spamoval, ale bot ho nesankcionoval {#anti-spam}

[Anti-spam](../features/anti-spam.mdx) je jedna z hlavních funkcí RaidProtectu a může být nepříjemné, když nefunguje. Ale buďte v klidu, většinou nejde o nic vážného. 😇 

- **Pokud anti-spam vyzve k ukončení spamu**, ale nesankcionuje, je to nejspíš způsobeno chybějícími oprávněními. Pamatujte, že bot musí mít oprávnění Administrátor a v pořadí rolí být na úrovni administrátorů. Obrazovka [„**Hierarchie**“](../setup.md#hierarchy) v `/settings` vypisuje role umístěné nad ním.

- **Zkontrolujte nastavení anti-spamu.** Je to jednoduché, ale někteří zapomenou, že nějaký kanál ignorovali. Kanál, jehož název obsahuje „spam“, se také vždy ignoruje.

- **Spusťte simulaci.** Na obrazovce „**Zprávy**“ anti-spamu vám tlačítko „**Simulovat**“ pro zadaného člena, kanál a druh spamu řekne, zda by se anti-spam spustil, a pokud ne, proč (modul vypnutý, ignorovaný kanál nebo role, člen nad botem…). [Příkaz `/feedback`](../features/utilities.mdx#feedback) nabízí tuto diagnostiku také při hlášení chyby anti-spamu.

- **Zkontrolujte oprávnění spamera.** Členové týmu (Administrátor, Spravovat server, Spravovat zprávy) se ignorují, dokud jste sami neignorovali žádnou roli ani člena. Pokud anti-spam zkoušíte na vlastním serveru, nemusí vás tedy odhalit.

- **Je spam dost dlouhý?** Anti-spam reaguje na objem zpráv, ne na jednotlivou zprávu. Nespěchejte a ověřte, že sankce příslušné [spouštěcí podmínky](../features/anti-spam.mdx#triggers) není vypnutá.

Pokud se spam i přesto stále neodhalí, [napište nám na našem serveru podpory](https://raidprotect.bot/discord) a přiložte **snímek obrazovky s problémem**.

## Uživatelé se dostanou na server bez captchy {#captcha}

Tento problém je poměrně běžný, ale závisí na **nastavení vašeho serveru**. Podíváme se, jak ho napravit. 🏥 

- **Máte automatickou roli?** Pokud jste nastavili bota (jiného než RaidProtect), aby novým příchozím na vašem serveru přidělil roli, může to captchu rušit. Nahraďte ho [automatickými rolemi RaidProtectu](../features/onboarding.md#autorole), které se udělují po úspěšném splnění captchy.

- **Zapnuli jste captchu?** Je to volitelná funkce: zapněte ji na záložce „**Příchody**“ v [`/settings`](../setup.md#settings). Více se dozvíte na [stránce věnované captche](../features/captcha.md#config).

- **Jak se spouští?** U možnosti „**Automaticky**“ se captcha uplatní jen během raidu nebo při vysoké úrovni [DISCON](../features/discon.md): jindy příchozí vstupují rovnou. Zvolte „**Neustále**“, aby captchou prošel každý příchozí.

- **Obchází ji nějaká role nebo kanál?** Obrazovka captchy upozorní na kanály, které ověřovací role stále vidí, a na role, které dávají přístup k serveru bez jejího splnění, s tlačítkem pro nápravu.

## Příkaz /snipe nenajde žádnou zprávu {#snipe}

[Příkaz `/snipe`](../features/moderation.mdx#snipe) čte zprávy, které si RaidProtect uchovává v paměti 30 minut (24 hodin v [Premium](/cs/premium)). Bez aktivního anti-spamu nebo nahlášení je toto ukládání do mezipaměti ve výchozím nastavení vypnuté: zapněte „**Cache zpráv**“ na záložce „**Nástroje**“ v [`/settings`](../setup.md#settings). Najít lze jen zprávy smazané po jeho zapnutí.

## Uživatelé mohou stále psát, když zamknu kanál {#lock}

Příkaz pro zamknutí vypadá jako kouzlo, ale má i své slabiny. Jak je [uvedeno v této dokumentaci](../features/channel-lock.md#lock), příkaz **působí jen na roli @everyone**. To znamená, že pokud má v kanálu, který chcete zamknout, nějaká role výslovně oprávnění psát, bude moci psát i přesto. Obrázek řekne víc než tisíc slov, takže tady je, jak to vypadá v praxi. 🔍 

![Snímek obrazovky s nastavením zamknutí kanálu](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
