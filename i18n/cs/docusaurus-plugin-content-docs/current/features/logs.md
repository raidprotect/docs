---
title: "Logy na Discordu: kdo co na serveru udělal"
heading: "Logy: kdo co udělal na vašem serveru"
sidebar_label: Logy serveru
description: "Zjistěte, kdo smazal zprávu, vytvořil kanál nebo změnil roli na vašem Discord serveru: logy RaidProtectu zapisují každou akci i jejího autora."
keywords: ["historie zpráv", "smazaná zpráva", "upravená zpráva", "záznamy", "kdo smazal", "sledování", "hlasový kanál"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Zpráva zmizela, kanál se přejmenoval, člen přišel o roli: kdo to udělal? **Logy serveru** RaidProtectu uchovávají záznam o tom, co se na vašem Discord serveru děje: kdo vytvořil kanál, změnil roli, smazal zprávu nebo odpojil člena z hlasového kanálu. Každý log začíná svým autorem („@moderátor vytvořil kanál #obecné.“) a u změny ukazuje stav před a po.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**K čemu to je:** vědět, kdo co udělal a kdy.
- <BotIcon name="ChannelText" />**Jak je to uspořádané:** logy se dělí do 5 rodin a pro každou vyberete kanál.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Moderace', 'Logy serveru']} />

</InBrief>

## <BotIcon name="Settings" />Nastavení logů {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Logy serveru**“.
4. Vyberte kanál pro každou rodinu. [Formát logů](#format) se nastavuje nahoře na stejné obrazovce.

Každá rodina sdružuje několik typů logů. Otevřete rodinu a nastavte je jeden po druhém, pomocí dvou seznamů:

- **Odesílané typy**: zrušte zaškrtnutí typu a přestane se odesílat kamkoli.
- **Typy v jiném kanálu**: dejte typu vlastní kanál. Typ bez vlastního kanálu jde do kanálu své rodiny.

Můžete používat **3 různé kanály pro logy**, nebo **15** s <PremiumTag />. Bez Premium dostávají logy jen první 3 kanály: ostatní jsou pozastavené a jejich nastavení se uchová.

Logy samotného RaidProtectu (kanály „**Obecné**“, „**Moderace**“ a „**Captcha**“) se nastavují zvlášť v <SettingsPath to={['Nástroje', 'Logy RaidProtectu']} />. Jsou vysvětleny u [moderačních logů](./moderation.mdx#logs).

## <BotIcon name="Filter" />Rodiny logů {#families}

| Rodina | Co se zaznamenává |
| --- | --- |
| **Technické (server, kanály a role)** | **Server:** jeho změny.<br />**Kanály:** kategorie, kanály, hlasové kanály a vlákna vytvořené, upravené nebo smazané, včetně oprávnění. Vlákna, do kterých člen vstoupil, které opustil, nebo z nichž byl odebrán. Nové pořadí kanálů s přesunutými kanály (nejvýše 15).<br />**Role a webhooky:** jejich změny a nové pořadí rolí.<br />**Boti a integrace:** přidaní nebo odebraní boti s jejich rolí, integrace.<br />**AutoMod Discordu:** jeho pravidla se slovy a výrazy, které byly přidány nebo odebrány.<br />**Naplánované události:** jejich změny a zájemci <PremiumTag />. |
| **Členové** | Příchody (se stářím účtu) a odchody (s datem příchodu a rolemi), vytvořené nebo smazané pozvánky, přijatá pravidla, přidané nebo odebrané role, přezdívky, avatary, odebraní neaktivní členové a boosty. |
| **Zprávy** | Smazané zprávy včetně toho, kdo je smazal, upravené zprávy, hromadná mazání, připnuté nebo odepnuté zprávy. |
| **Hlas** <PremiumTag /> | Příchody, odchody s délkou relace, změny kanálu, mikrofon, zvuk, kamera a sdílení obrazovky. Akce týmu (ztlumení mikrofonu, ztlumení zvuku, přesun, odpojení) jsou zvlášť, s autorem. Zahájené, upravené nebo ukončené stage události a členové, kteří začnou mluvit nebo zvednou ruku. |
| **Emoji a reakce** | Vytvořená, upravená nebo smazaná emoji, nálepky a zvuky soundboardu. Obrázek emoji se při vytvoření nebo úpravě zobrazí vedle logu. Přidané nebo odebrané reakce <PremiumTag /> jsou ve výchozím stavu odškrtnuté. |

### Co log ukazuje {#content}

Upravená zpráva ukazuje stav před a po. U dlouhé zprávy se zobrazí jen změněné řádky.

Členové zmínění v logu se zobrazují svým jménem, i když nevidí kanál logů nebo právě opustili server. Nikdy nedostanou upozornění. Pozvánky se zobrazují jako kód, ne jako odkaz, na který lze kliknout.

Když autor akce uvedl **důvod** (viditelný v protokolu auditu Discordu), objeví se v logu.

### Zprávy smazané RaidProtectem {#raidprotect-deletions}

Zprávy, které smaže sám RaidProtect (anti-spam, HoneyPot, anti-scam, `/clear`), zůstávají v lozích příslušného modulu, bez duplicit. Když RaidProtect smaže zprávu bez sankce, například během [prodlevy před sankcí HoneyPotu](./honeypot.md#grace), log smazané zprávy končí příčinou: `Honeypot (odklad před sankcí)`.

## <BotIcon name="Custom" />Formát logů {#format}

Formát vyberte v „**Formát logů**“, nahoře na obrazovce logů serveru.

| Formát | Zobrazení |
| --- | --- |
| **Výchozí** | Čas, ikona, zmínky se jménem a poté podrobnosti. |
| **Rámeček** | Barevný rámeček pro každý log s názvem a podrobnostmi. |
| **Kompaktní** <PremiumTag /> | Jeden řádek na log: čas, ikona a zmínky. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Server, který o Premium přijde, se vrátí k formátu Výchozí. Jeho volba se uchovává pro případ návratu.

## <BotIcon name="Search" />Tlačítka logů {#buttons}

Podle typu logu se pod ním zobrazí tlačítka:

| Tlačítko | Co dělá |
| --- | --- |
| „**Zobrazit kanál**“, „**Zobrazit zprávu**“, „**Zobrazit událost**“, „**Zobrazit emoji**“ | Odkaz na dotčený prvek. |
| „**Role**“ | Otevře kartu role [`/roleinfo`](./utilities.mdx#roleinfo). |
| „**Kanál**“ | Otevře kartu kanálu nebo vlákna [`/channel info`](./utilities.mdx#channel-info). |
| „**Emoji**“ | Otevře kartu emoji [`/emojis info`](./utilities.mdx#emojis-info). |
| „**Info o členovi**“ | Otevře moderační kartu člena ([`/modview`](./moderation.mdx)) v okně. Musíte mít přístup k příkazu `/modview`. |

Okno „**Info o členovi**“ přebírá texty karty. Chcete-li kartu celou v chatu i s jejími tlačítky, zaškrtněte dole v okně „**Poslat mi úplnou kartu i s jejími akcemi**“.

## <BotIcon name="Time" />Zprávy v paměti {#cache}

Aby RaidProtect našel obsah smazané zprávy, uchovává nedávné zprávy v paměti: **30 minut** ve verzi zdarma, **24 hodin** s [Premium](/premium). Zapněte k tomu [ukládání zpráv do mezipaměti](./utilities.mdx#message-cache) v záložce „**Nástroje**“. Je už zapnuté, pokud je aktivní [anti-spam](./anti-spam.mdx) nebo [nahlášení](./reports.md). Po uplynutí této doby log uvede, že obsah nebyl uchován. Stejná doba platí pro [`/snipe`](./moderation.mdx#snipe), část snipe v `/modview` a políčko „**Zprávy na serveru**“ v [nahlášeních](./reports.md).

S <PremiumTag /> se do logu kopírují i přílohy smazaných zpráv: 10 MB na soubor, 100 MB na server. Nejstarší se nahrazují jako první.

## Často kladené otázky {#faq}

### Jak zjistit, kdo na Discordu smazal zprávu?

V [logech serveru](#config) vyberte kanál pro rodinu „**Zprávy**“. Zapíše se tam každá smazaná zpráva i s tím, kdo ji smazal. Její obsah se zobrazí, pokud je zapnuté [ukládání zpráv do mezipaměti](#cache) a zpráva je mladší než 30 minut, nebo než 24 hodin s [Premium](/premium).

### Jak zapnout logy na serveru Discord?

Zadejte `/settings`, otevřete záložku „**Moderace**“ a klikněte na „**Nastavit**“ vedle „**Logy serveru**“. Pak vyberte kanál pro každou rodinu logů.

### Proč se obsah smazané zprávy v lozích nezobrazuje?

Buď bylo [ukládání zpráv do mezipaměti](#cache) vypnuté, nebo byla zpráva příliš stará: RaidProtect je uchovává 30 minut, nebo 24 hodin s [Premium](/premium). Log pak uvádí, že obsah nebyl uchován.

### Jak zjistit, kdo člena odpojil z hlasového kanálu?

Rodina „**Hlas**“, vyhrazená pro [Premium](/premium), zapisuje akce týmu i s autorem: ztlumení mikrofonu, ztlumení zvuku, přesun nebo odpojení člena.

### Jsou logy RaidProtectu na Discordu zdarma?

Ano, se 3 různými kanály pro logy a 30 minutami zpráv v paměti. [Premium](/premium) zvyšuje počet na 15 kanálů a 24 hodin a přidává hlasové logy, reakce, kompaktní formát a kopírování smazaných příloh.
