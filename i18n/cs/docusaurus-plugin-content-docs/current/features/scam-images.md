---
title: "Anti-scam pro Discord: blokování podvodných obrázků"
heading: "Blokování podvodných obrázků pomocí ScamLens"
sidebar_label: Podvodné obrázky
description: "ScamLens, anti-scam RaidProtectu, maže podvodné obrázky z vašeho Discord serveru a sankcionuje napadené účty. Je zapnutý hned od začátku."
keywords: ["podvod", "scam", "falešný obrázek", "falešný giveaway", "MrBeast", "krypto", "kasino", "phishing", "fotka"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Člen vašeho Discord serveru najednou pošle falešný giveaway nebo reklamu na kasino: často je to [napadený účet](/learn/token-grabber), který šíří podvod. **ScamLens**, anti-scam RaidProtectu, analyzuje odeslané obrázky, maže známé **podvodné obrázky** a sankcionuje účet, který je poslal.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**K čemu to je:** odstranit [podvodné obrázky](/learn/discord-scams) (krypto, falešné giveaway, falešné reklamy na kasina), než na ně někdo naletí.
- <BotIcon name="Time" />**Ve výchozím stavu:** zapnuto, jakmile RaidProtect přijde na váš server, bez jakéhokoli nastavování.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Ochrana', 'Automod', 'Obrázky']} />

</InBrief>

## <BotIcon name="ScamLens" />Jak to funguje? {#working}

ScamLens porovnává každý odeslaný obrázek se známými podvody. Obrázky přidané do zprávy při úpravě se analyzují stejně jako obrázky nové zprávy.

Další postup závisí na výsledku:

| Výsledek | Zpráva | Autor |
|---|---|---|
| **Jistá shoda** | Okamžitě smazána | Sankcionován. Log sankce uvádí dotčený kanál. |
| **Nejistá shoda** | Smazána pro jistotu | Žádná okamžitá sankce: [rozhodne váš tým](#incident). |
| **Podvod potvrzen později** | V tu chvíli smazána | Žádná automatická sankce: [rozhodne váš tým](#confirmed-later). |

Důvod sankce je „Zjištěn podvod (obrázky s kryptem)“. Na serveru s <PremiumTag /> dostane sankcionovaný člen i soukromou zprávu.

Text zpráv se k rozpoznání podvodu nepoužívá. Slouží jen k nalezení kopií upravené podvodné zprávy: stejný text poslaný stejným autorem do jiných kanálů se smaže spolu s ní.

ScamLens se stará jen o **obrázky**. Ostatní druhy spamu řeší [Anti-spam](./anti-spam.mdx) a [HoneyPot](./honeypot.md).

### Nejistá shoda {#incident}

Zprávy téhož člena smazané pro jistotu tvoří jeden **incident**, popsaný v jediném moderačním logu. Odešle se minutu po první zprávě, pokud člen mezitím nebyl sankcionován. Pak se doplňuje s každou novou zprávou: dotčené kanály, obrázky skryté jako spoiler.

Tlačítky „**Sankcionovat**“ a „**Ignorovat**“ v logu necháte rozhodnout svůj tým, s oprávněním `Časově omezit členy`. Pokud ScamLens potvrdí podvod do 15 minut od poslední zprávy, sankce se uplatní sama a zapíše se do logu.

### Podvod potvrzen později {#confirmed-later}

RaidProtect zprávu smaže, ale sám nesankcionuje. Karta ve vašich moderačních logech uvádí plánovanou sankci, s tlačítky „**Sankcionovat**“ a „**Ignorovat**“. K rozhodnutí je potřeba oprávnění `Časově omezit členy`. Po 24 hodinách od odeslání se žádná karta neodešle.

## <BotIcon name="Settings" />Nastavení ScamLens {#config}

ScamLens je jedním z filtrů [Automodu](./automod.md). Nastavuje se na obrazovce „**Filtr obrázků**“.

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle „**Automod**“.
4. Klikněte na „**Nastavit**“ vedle „**Obrázky**“.

<Settings start="imageFilter" />

### Zapnutí nebo vypnutí ScamLens {#toggle}

Na obrazovce „**Filtr obrázků**“ klikněte vpravo nahoře na „**Vypnout**“ (nebo „**Zapnout**“). Každá změna se zaznamená do vašich logů.

### Volba sankce a její doby {#sanction}

| Výběr | Možnosti | „**Výchozí**“ |
|---|---|---|
| „**Použitá sankce**“ | Ban, Softban, Jail, Vyhození, Timeout nebo Varování | Sankce vašeho [HoneyPotu](./honeypot.md#sanction), pokud je zapnutý, jinak timeout |
| „**Délka sankce**“ | 5 minut, 1 hodina, 1 den nebo „**Vlastní hodnota**“ (například `30m`, `2h`, `7d`) | Délka vašeho HoneyPotu, pokud je zapnutý, jinak **1 den** |

Zde zvolená délka patří jen ScamLens, nezávisle na Anti-spamu a HoneyPotu. Platí i pro sankce, které dorazí později.

- **Jail** bez nastavené role se změní na **Timeout**.
- Pokud má váš server [roli Mute](./sanctions.mdx#mute), timeout delší než váš [práh mute](./sanctions.mdx#mute-threshold) jde přes tuto roli.
- Veřejná zpráva oznamující sankci se řídí nastavením „**Veřejná zpráva o sankci**“ v [Anti-spamu](./anti-spam.mdx#public-message), které jde vypnout s <PremiumTag />.

## <BotIcon name="Custom" />Katalog obrázků <span className="badge-premium">Premium</span> {#catalog}

Globální katalog „Crypto Scam“, který spravujeme my, se uplatňuje na všech serverech.

<PremiumCard only compact>

Kromě tohoto katalogu můžete blokovat **vlastní obrázky**, ať obsahují cokoli: snímky falešného Nitra, vizuály podvodu zaměřeného na vaši komunitu, obrázky zakázané na vašem serveru…

**Limity:** 2 seznamy na server, 10 obrázků na jedno nahrání.

</PremiumCard>

### Vytvoření seznamu {#lists}

<SettingsPath to={['Ochrana', 'Automod', 'Obrázky', 'Katalog obrázků']} />

1. Klikněte na „**Vytvořit seznam**“ a pojmenujte ho.
2. Zvolte „**Kanál pro ověřování**“ seznamu.
3. Klikněte na „**Přidat obrázky**“ a pošlete až 10 obrázků. Výsledek uvádí přidané obrázky, přiřazené varianty, ignorované duplicity a odmítnuté obrázky.

Obrázky ze seznamu se smažou, jakmile se na vašem serveru znovu objeví, a jejich autor dostane [sankci filtru](#sanction), nebo [sankci seznamu](#list-sanction), pokud jste mu nějakou dali. Důvod sankce uvádí seznam („Obrázek ze seznamu ‚_název_‘“). Bez sankce se smazání zapíše do vašich moderačních logů s kanálem a seznamem.

### Sankce seznamu {#list-sanction}

Každý seznam má vlastní obrazovku. Klikněte na „**Nastavit**“ vedle seznamu, pak zvolte „**Sankce tohoto seznamu**“ a případně její dobu. „**Jako filtr**“ (výchozí) ponechává sankci filtru Obrázky.

### Smazání seznamu {#delete-list}

Na obrazovce seznamu ho „**Smazat seznam**“ po potvrzení odstraní. Je to nevratné: jeho referenční obrázky se už nezjišťují a jeho vlastní sankce zmizí. Již udělené sankce zůstávají. Seznam vytvořený s Premium jde smazat i po skončení předplatného.

### Kanál pro ověřování {#review}

Když obrázek připomíná obrázek z vašeho seznamu, ale shoda není jistá, nahlásíme ho v **kanálu pro ověřování** seznamu („Nutné ověření: seznam …“) se dvěma tlačítky:

- „**Potvrdit, je zakázaný**“: obrázek se zařadí do katalogu, zpráva se smaže a její autor je sankcionován.
- „**Zamítnout, je v pořádku**“: tento obrázek už ověření nespustí.

K rozhodnutí je potřeba oprávnění `Spravovat server`. Bez kanálu pro ověřování se o nejistých shodách nedozvíte.

## <BotIcon name="Activity" />Transparentnost {#reports}

Každý podvod zablokovaný ScamLens:

- objeví se v [přehledech Transparentnosti](./transparency.md#recaps) vašeho serveru („X podvodů zablokovaných ScamLens“);
- započítá se do počítadla nahlášených účtů [HoneyPotu](./honeypot.md);
- posiluje ochranu **všech serverů**, které používají RaidProtect.

### Naše měsíční zprávy {#recaps}

Každý měsíc zveřejňujeme **[Počasí hrozeb](/blog/tags/threats)**, veřejné shrnutí aktivity ScamLens. Kumulativní čísla od [spuštění 14. února 2026](/blog/scamlens-early-activation) na všech serverech chráněných RaidProtectem:

| Zpráva | Smazané podvodné obrázky | Identifikované napadené účty |
|---|---|---|
| [Shrnutí po 1 měsíci](/blog/scamlens-1-month-recap) *(březen 2026)* | 260 000 | 15 000 |
| [Duben 2026](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [Květen 2026](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [Červen 2026](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Často kladené otázky {#faq}

### Jak zablokovat podvodné obrázky na Discordu?

Přidejte RaidProtect na svůj server: ScamLens se zapne hned po příchodu. Maže známé podvodné obrázky a sankcionuje účet, který je posílá, bez jakéhokoli nastavování.

### Proč člen mého serveru posílá obrázky kasin nebo kryptoměn?

Jeho účet je často [napadený](/learn/token-grabber): někdo jiný ho používá k šíření podvodu. ScamLens tyto obrázky maže a [sankcionuje účet](#sanction).

### Je ScamLens zdarma?

Ano. Zjišťování známých podvodných obrázků, mazání a sankce jsou zdarma a ve výchozím stavu zapnuté. Jen [katalog obrázků](#catalog) pro blokování vlastních obrázků je vyhrazen serverům s [Premium](/premium).

### Jak zablokovat konkrétní obrázek na svém serveru Discord?

S [Premium](/premium) vytvořte [seznam obrázků](#lists) a přidejte do něj obrázek. Smaže se, jakmile se na vašem serveru znovu objeví, a jeho autor dostane sankci podle vašeho výběru.

### Musí se ScamLens nastavovat?

Ne. ScamLens je zapnutý ve výchozím nastavení, hned jak RaidProtect přijde na váš server. Jste chráněni okamžitě, bez jakéhokoli nastavování.

### Blokuje ScamLens i něco jiného než obrázky?

Ne, ScamLens se stará jen o obrázky. Ve výchozím nastavení blokuje známé podvodné obrázky. Servery s Premium mohou přidat i vlastní obrázky díky katalogu obrázků. Ostatní druhy spamu řeší [Anti-spam](./anti-spam.mdx) a [HoneyPot](./honeypot.md).

### Jaká sankce se za podvodný obrázek uděluje?

Ve výchozím stavu ScamLens uplatní sankci a délku vašeho [HoneyPotu](./honeypot.md#sanction), nebo jednodenní timeout, pokud HoneyPot zapnutý není. Jinou sankci a délku můžete zvolit v `/settings`, záložka Ochrana, modul Automod, obrazovka Filtr obrázků.

### Jak vypnout ScamLens?

V `/settings`, záložka Ochrana, klikněte na „**Nastavit**“ vedle Automodu a pak vedle Obrázků a použijte přepínač vpravo nahoře na obrazovce Filtr obrázků.
