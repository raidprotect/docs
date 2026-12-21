---
title: Podvodné obrázky
description: "ScamLens, ochrana RaidProtectu proti podvodům, automaticky odhaluje a maže podvodné obrázky na vašem serveru Discordu. Aktivní ve výchozím nastavení, bez konfigurace."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect váš server automaticky chrání před **podvodnými obrázky** (krypto podvody, falešné giveaway, falešné nabídky kasin). Tato ochrana se jmenuje **ScamLens**: analyzuje zveřejněné obrázky, maže ty, které jsou známými podvody, a sankcionuje účet, ze kterého zpráva přišla (často [napadený účet](/cs/learn/token-grabber)).

<AntiScamMockup />

:::tip Není třeba nic nastavovat
ScamLens je **zapnutý ve výchozím nastavení, hned jak RaidProtect přijde na váš server**. Jste chráněni okamžitě, bez jakéhokoli nastavování.
:::

## ❓ Jak to funguje? {#working}

ScamLens porovnává každý zveřejněný obrázek se známými podvody, včetně obrázků přidaných do zprávy její úpravou: analyzují se stejně jako obrázky nové zprávy. Text zpráv se k rozpoznání podvodu nepoužívá. Slouží jen k nalezení kopií upraveného podvodného sdělení: stejný text zveřejněný stejným autorem v jiných kanálech se smaže spolu s ním.

Podle nalezené shody:

- **Jistá shoda:** zpráva se okamžitě **smaže** a její autor je **sankcionován**. Log sankce uvádí dotčený kanál.
- **Nejistá shoda:** zpráva se smaže **pro jistotu**, bez sankce. Takto smazané zprávy jednoho člena tvoří jeden **incident**, popsaný v jediném moderátorském logu: odešle se minutu po první zprávě, pokud člen mezitím nebyl sankcionován, a poté se doplňuje s každou další zprávou (dotčené kanály, obrázky skryté jako spoiler). Tlačítka „**Sankcionovat**“ a „**Ignorovat**“ nechají rozhodnout váš tým, s oprávněním `Časově omezit členy`. Pokud ScamLens podvod potvrdí do 15 minut po poslední zprávě, sankce se uplatní sama a zapíše se do logu.
- **Podvod potvrzený později:** RaidProtect zprávu smaže, ale sám nesankcionuje. Karta ve vašich moderátorských lozích ukáže plánovanou sankci s tlačítky „**Sankcionovat**“ a „**Ignorovat**“. K rozhodnutí je potřeba oprávnění `Časově omezit členy`. Po 24 hodinách od odeslání se žádná karta neodešle.

Důvod sankce je „Zjištěn podvod (obrázky s kryptem)“. Na serveru s [Premium](/cs/premium) dostane sankcionovaný člen i soukromou zprávu.

ScamLens se stará jen o **obrázky**. Ostatní druhy spamu řeší [Anti-spam](./anti-spam.mdx) a [HoneyPot](./honeypot.md).

## 🔧 Nastavení ScamLens {#config}

ScamLens se nastavuje v modulu **Automod** na záložce „**Ochrana**“, na obrazovce „**Filtr obrázků**“.

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle „**Automod**“.
4. Klikněte na „**Nastavit**“ vedle „**Obrázky**“.

<Settings start="imageFilter" />

### Zapnutí nebo vypnutí ScamLens {#toggle}

Na obrazovce „**Filtr obrázků**“ klikněte vpravo nahoře na „**Vypnout**“ (nebo „**Zapnout**“). Každá změna se zaznamená do vašich logů.

### Volba sankce a její doby {#sanction}

Ve výběru „**Použitá sankce**“ zvolte:
- „**Výchozí**“: sankci vašeho [HoneyPotu](./honeypot.md#sanction), pokud je aktivní, jinak časový limit (Timeout);
- nebo konkrétní sankci: Ban, Softban, Jail, Vyhození, Mute, Timeout nebo Varování.

Ve výběru „**Délka sankce**“ zvolte 5 minut, 1 hodinu, 1 den nebo „**Vlastní hodnota**“ (například `30m`, `2h`, `7d`). Možnost „**Výchozí**“ se řídí délkou vašeho HoneyPotu, pokud je aktivní, jinak **1 den**. Zde zvolená doba platí jen pro ScamLens, nezávisle na Anti-spamu a HoneyPotu. Uplatní se i na sankce, které přijdou později.

:::info
- **Jail** nebo **Mute** bez nastavené role se změní na **Timeout**.
- Veřejná zpráva oznamující sankci se řídí nastavením „**Veřejná zpráva o sankci**“ v [Anti-spamu](./anti-spam.mdx#public-message), které lze v Premium vypnout.
:::

## 🗂️ Katalog obrázků <span className="badge-premium">Premium</span> {#catalog}

Kromě globálního katalogu „Crypto Scam“, který spravujeme my a který platí na všech serverech, mohou servery s [Premium](/cs/premium) blokovat **vlastní obrázky**, ať obsahují cokoli: snímky falešného Nitra, vizuály podvodu zaměřeného na vaši komunitu, obrázky zakázané na vašem serveru…

**Limity:** 2 seznamy na server, 10 obrázků na jedno nahrání.

### Vytvoření seznamu {#lists}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle „**Automod**“.
4. Klikněte na „**Nastavit**“ vedle „**Obrázky**“.
5. V části „**Katalog obrázků**“ klikněte na „**Vytvořit seznam**“ a pojmenujte ho.
6. Zvolte „**Kanál pro ověřování**“ seznamu.
7. Klikněte na „**Přidat obrázky**“ a pošlete až 10 obrázků. Výsledek uvádí přidané obrázky, přiřazené varianty, ignorované duplicity a odmítnuté obrázky.

Obrázky ze seznamu se smažou, jakmile se na vašem serveru znovu objeví, a jejich autor dostane sankci zvolenou výše, nebo sankci seznamu, pokud jste mu nějakou dali (viz níže). Důvod sankce uvádí název seznamu („Obrázek ze seznamu ‚_název_‘“). Bez sankce se smazání zapíše do vašich moderačních logů s kanálem a seznamem.

### Sankce seznamu {#list-sanction}

Každý seznam má vlastní obrazovku. Klikněte na „**Nastavit**“ vedle seznamu, pak zvolte „**Sankce tohoto seznamu**“ a případně její dobu. „**Jako filtr**“ (výchozí) ponechává sankci filtru Obrázky.

### Smazání seznamu {#delete-list}

Na obrazovce seznamu ho „**Smazat seznam**“ po potvrzení vymaže: jeho referenční obrázky se už nezjišťují a jeho vlastní sankce zmizí. Už udělené sankce zůstávají. Je to nevratné. Seznam vytvořený v Premium lze smazat i po skončení předplatného.

### Kanál pro ověřování {#review}

Když obrázek připomíná obrázek z vašeho seznamu, ale shoda není jistá, nahlásíme ho v **kanálu pro ověřování** seznamu („Nutné ověření: seznam …“) se dvěma tlačítky:
- „**Potvrdit, je zakázaný**“: obrázek se přidá do katalogu, zpráva se smaže a její autor je sankcionován;
- „**Zamítnout, je v pořádku**“: tento obrázek už ověření nespustí.

K rozhodnutí je potřeba oprávnění `Spravovat server`. Bez kanálu pro ověřování zůstávají nejisté shody tiché.

## 📊 Transparentnost {#reports}

Každý podvod zablokovaný ScamLens:

- se objeví v [přehledech Transparentnosti](./transparency.md#recaps) vašeho serveru („X podvodů zablokovaných ScamLens“);
- se započítá do počítadla nahlášených účtů [HoneyPotu](./honeypot.md);
- posílí ochranu **všech serverů**, které RaidProtect používají.

### Naše měsíční zprávy {#recaps}

Každý měsíc zveřejňujeme **[Předpověď hrozeb](/blog/tags/threats)**, veřejný přehled činnosti ScamLens. Čísla jsou kumulativní od [spuštění 14. února 2026](/blog/scamlens-early-activation) a týkají se všech serverů chráněných RaidProtectem:

| Zpráva | Smazané podvodné obrázky | Identifikované napadené účty |
|---|---|---|
| [Přehled po 1 měsíci](/blog/scamlens-1-month-recap) *(březen 2026)* | 260 000 | 15 000 |
| [Duben 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Květen 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Červen 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Často kladené otázky {#faq}

### Musím ScamLens nastavovat?

Ne. ScamLens je zapnutý ve výchozím nastavení, hned jak RaidProtect přijde na váš server. Jste chráněni okamžitě, bez jakéhokoli nastavování.

### Blokuje ScamLens i něco jiného než obrázky?

Ne, ScamLens se stará jen o obrázky. Ve výchozím nastavení blokuje známé podvodné obrázky. Servery s Premium mohou přidat i vlastní obrázky díky katalogu obrázků. Ostatní druhy spamu řeší [Anti-spam](./anti-spam.mdx) a [HoneyPot](./honeypot.md).

### Jaká sankce se na podvodný obrázek uplatní?

Ve výchozím nastavení ScamLens uplatní sankci a dobu vašeho [HoneyPotu](./honeypot.md#sanction), nebo Timeout na jeden den, pokud HoneyPot není zapnutý. Jinou sankci a jinou dobu můžete zvolit v /settings, na záložce Ochrana, v modulu Automod, na obrazovce Filtr obrázků.

### Jak ScamLens vypnu?

V /settings na záložce Ochrana klikněte na „Nastavit“ vedle Automodu, pak vedle Obrázků a použijte přepínač vpravo nahoře na obrazovce Filtr obrázků.
