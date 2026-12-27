---
title: "Pozvánky na Discordu: přehled, limit a úklid"
heading: "Pozvánky: sledujte je, vytvářejte a třiďte"
sidebar_label: Pozvánky
description: "Zjistěte, kdo zve na váš Discord server, vytvářejte pozvánky na míru a zůstaňte pod limitem 1 000 příkazem /invites."
keywords: ["kdo pozval", "odkazy s pozvánkou", "autor pozvánky", "počítadlo pozvánek"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discord server nemůže mít víc než **1 000 pozvánek**: když se tento počet dosáhne, už žádnou nevytvoří nikdo, ani vaši členové, ani partneři. Příkaz `/invites` RaidProtectu ukáže, jak na tom váš server je, kdo pozvánky vytváří a které se skutečně používají. Vytváří také pozvánky s nastavením, které Discord ve svém rozhraní nenabízí.

<InBrief>

- <BotIcon name="Invite" />**K čemu to je:** sledovat pozvánky serveru, vytvářet je na míru a mazat ty, které už nejsou potřeba.
- <BotIcon name="Settings" />**Příkaz:** `/invites`

</InBrief>

<Command name="/invites" />

Odpověď vidíte jen vy a nikdo v ní není zmíněn. RaidProtect také potřebuje oprávnění **Spravovat server**, aby mohl pozvánky číst.

## <BotIcon name="Activity" />Statistiky pozvánek {#stats}

Panel „**Pozvánky serveru**“ zobrazuje počet pozvánek serveru z 1 000. Když se server blíží limitu nebo ho dosáhl, upozorní na to rámeček s připomenutím, že nepotřebné pozvánky je třeba smazat v Nastavení serveru > Pozvánky.

<Settings start="invites" />

Pod ním oddíl „**Statistiky**“ rozebírá:

| Statistika | Co ukazuje |
|---|---|
| „**Vypršení**“ | Podíl pozvánek bez vypršení jako ukazatel, počet pozvánek s vypršením a bez něj a kolik jich vyprší do 24 hodin. |
| „**Použití**“ | Podíl už použitých pozvánek jako ukazatel, celkový počet použití a počet pozvánek, které nebyly nikdy použity. |
| „**Nejpoužívanější**“ | 3 nejpoužívanější pozvánky s počtem použití a jejich tvůrcem. Vlastní URL se tu objeví, jakmile byla použita aspoň jednou. |
| „**Nejčastější tvůrci**“ | 3 členové, kteří přivedli nejvíc lidí. Každý řádek uvádí oba údaje: tučně ten, podle kterého se řadí, v závorce druhý. Tlačítko vedle nadpisu řadí buď „**Podle pozvaných lidí**“ *(výchozí, součet použití jejich pozvánek)*, nebo „**Podle pozvánek**“ vytvořených. |

### Graf za 15 dní {#chart}

Graf ukazuje pozvánky vytvořené v jednotlivých dnech za posledních 15 dní, s celkovým počtem, obdobím a dnem maxima. Čte se z protokolu auditu Discordu, takže se počítají i pozvánky, které byly mezitím smazány. Bez oprávnění **Zobrazit protokol auditu** RaidProtect vidí jen pozvánky, které jsou stále aktivní, a graf to uvádí.

:::tip
Máte hodně pozvánek bez vypršení, které nikdy nebyly použity? Právě ty zaplňují limit. Smažte je v Nastavení serveru > Pozvánky a vytvářejte raději pozvánky, které vyprší. [Automatický limit](#auto-limit) <PremiumTag /> to udělá za vás.
:::

## <BotIcon name="Invite" />Vytvoření pozvánky {#create}

Tlačítko „**Vytvořit pozvánku**“ vedle nadpisu panelu otevře editor. Nastavte pozvánku v jeho menu a klikněte na „**Vytvořit**“. Tlačítko je zašedlé, když server dosáhl 1 000 pozvánek.

Potřebujete oprávnění **Vytvořit pozvánku** ve zvoleném kanálu a RaidProtect ho potřebuje také.

| Nastavení | Možnosti |
|---|---|
| „**Kanál**“ | Kanál, kam pozvaní přijdou: textový, oznámení, hlasový, konferenční, fórum nebo média. |
| „**Vypršení**“ | 30 minut, 1 hodina, 6 hodin, 12 hodin, 1 den, 7 dní *(výchozí)* nebo Nikdy, případně „**Vlastní**“: doba od 1 minuty do 7 dnů, například `2h30m` nebo `3d`. |
| „**Max. počet použití**“ | Bez limitu *(výchozí)*, 1, 5, 10, 25, 50 nebo 100 použití, případně „**Vlastní**“: číslo od 1 do 100. |
| „**Role udělené při příchodu**“ | Role, které dostane člen připojený přes tuto pozvánku. |
| „**Dočasné členství**“ | Když je zapnuté, člen, který přišel přes tuto pozvánku, je při odpojení vyhozen, pokud mezitím nezískal roli. |
| „**Seznam uživatelů**“ | Volitelný: pozvánku budou moci použít jen tito uživatelé. Vyplňuje se po kliknutí na „**Vytvořit**“. |

**Seznam uživatelů:** v okně, které se při vytvoření otevře, vložte [ID](../guides/id.mdx) oddělená čárkami nebo přiložte soubor `.csv` či `.txt` s jedním ID na řádek, i pro uživatele, kteří na serveru nejsou. Necháte-li pole prázdné, bude ji moci použít kdokoli. Discord seznam uplatňuje na pozadí: může chvíli trvat, než začne platit.

Po vytvoření pozvánky RaidProtect shrne její nastavení: kanál, vypršení, použití, role a seznam uživatelů.

:::warning Odmítnuté role
Pozvánka nikdy neudělí roli s [citlivým oprávněním](/learn/discord-permissions) (administrátor, správa, moderace…), ani když ji vytváří majitel: [bezpečnostní audit](./audit.md) by takovou pozvánku okamžitě nahlásil. Editor roli odmítne a pojmenuje dotčená oprávnění.
:::

## <BotIcon name="Filter" />Automatický limit <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Automatický limit drží server pod 1 000 pozvánkami Discordu. Člen, který chce přivést kamaráda do svého hlasového kanálu, váš tým nebo vaši partneři mohou pozvánku vždy vytvořit, aniž by někdo musel uklízet.

V panelu `/invites` zvolte limit ve výběru v oddílu „**Automatický limit**“: „**Vypnuto**“ *(výchozí)*, nejvýše 999, 990 nebo 950 pozvánek.

Nad limitem každá nová pozvánka smaže jednu starou, ať už byla vytvořena příkazem `/invites`, z Discordu, nebo jiným botem:

- **Nejstarší a nejméně používané odcházejí první.** Pozvánka stará 300 dní a nikdy nepoužitá odejde mnohem dřív než pozvánka stejného stáří použitá 50krát.
- **Nikdy se nesmažou:** vlastní URL, pozvánka mladší než jeden den, pozvánka RaidProtectu pro váš server a ta, která byla právě vytvořena.

Každé smazání se zaznamená do protokolu auditu Discordu. Pokud máte kanál [logů](./logs.md) serveru, RaidProtect do něj každý průchod shrne: smazané pozvánky a kolik jich zůstává nad limitem, protože nebyly dost staré pozvánky.

Je server už nad zvoleným limitem? Panel to uvede: při příštím vytvoření RaidProtect smaže nejstarší a nejméně používané pozvánky, aby se k limitu vrátil. Bez oprávnění **Spravovat server** nemůže smazat žádnou pozvánku a panel na to upozorní.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Anti-spam pozvánek {#antispam}

Vytváří člen za krátkou dobu mnoho pozvánek? Může to zvládnout anti-spam. Nastavení otevřete z `/invites` nebo z anti-spamu v `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Člen, který za krátkou dobu vytvoří příliš mnoho pozvánek, je sankcionován a pozvánky, které těsně předtím vytvořil, se smažou.

</FeatureCard>

## <BotIcon name="Trash" />Prune pozvánek <span className="badge-experiment">Experiment</span> {#prune}

Prune je velký úklid pozvánek. Testuje se na několika serverech. Tlačítko „**Prune**“ pod panelem smaže najednou pozvánky, které splňují **všechny** zvolené podmínky:

| Podmínka | Co vybírá |
|---|---|
| „**Tvůrce pozvánky**“ | „**Opustil server**“, „**Bez jakékoli role**“ nebo „**Bez jakékoli role ze seznamu**“: pak zvolte role. Ve výchozím nastavení „**Tvůrce nehraje roli**“. |
| „**Kanál pozvánky**“ | Jen pozvánky do tohoto kanálu. |
| „**Nikdy nepoužitá**“ | Pozvánky, které nikdy nebyly použity. |
| „**Bez vypršení**“ | Pozvánky, které nikdy nevyprší. |
| „**Dočasné členství**“ | Pozvánky s dočasným členstvím. |
| „**Stáří a použití**“ | Pozvánky starší než určitý počet dní nebo použité víckrát než určitý počet. |

„**Náhled**“ spočítá dotčené pozvánky a ukáže několik z nich s tvůrcem, použitím a kanálem. Nic se nesmaže, dokud neklepnete na „**Smazat pozvánky**“ s počtem. Mazání pokračuje, i když zprávu zavřete: shrnutí přijde ve zprávě a v logech serveru. Vlastní URL se nikdy nemaže.

| | Zdarma | <PremiumTag /> |
|---|---|---|
| Četnost | Jeden prune týdně | Jeden prune denně |
| Pozvánek na prune | Nejvýše 100: nejdřív nejméně používané, pak nejstarší | Bez limitu |

## Často kladené otázky {#faq}

### Kolik pozvánek může mít Discord server?

Nejvýše 1 000. Zadejte `/invites` a uvidíte, kolik jich váš server už má a kolik se nikdy nepoužilo.

### Jak zjistit, kdo na Discord serveru zve nejvíc lidí?

Zadejte `/invites` a podívejte se na „**Nejčastější tvůrci**“: oddíl ukazuje 3 členy, kteří přivedli nejvíc lidí. Můžete je seřadit i podle počtu vytvořených pozvánek.

### Jak vytvořit pozvánku na Discordu, která uděluje roli?

V `/invites` klikněte na „**Vytvořit pozvánku**“, vyberte role v „**Role udělené při příchodu**“ a klikněte na „**Vytvořit**“. Role s citlivým oprávněním se odmítnou.

### Jak smazat nepotřebné pozvánky na Discordu?

Ručně v Nastavení serveru > Pozvánky. S [Premium](/premium) [automatický limit](#auto-limit) smaže nejstarší a nejméně používané pozvánky, když server překročí zvolený počet.

### Co se stane, když server dosáhne 1 000 pozvánek?

Discord odmítne každou novou pozvánku: vaši členové, tým ani partneři už žádnou nevytvoří, dokud některé nesmažete. `/invites` vás upozorní, když se limit blíží. Nepotřebné pozvánky smažte v Nastavení serveru > Pozvánky, nebo zapněte [automatický limit](#auto-limit), abyste ho už nikdy nedosáhli.

### Proč graf nezobrazuje smazané pozvánky?

RaidProtect je čte z protokolu auditu Discordu, což vyžaduje oprávnění **Zobrazit protokol auditu**. Bez něj se počítají jen pozvánky, které jsou stále aktivní.

### Lze pozvánku vyhradit jen některým lidem?

Ano: při vytvoření vyplňte seznam uživatelů jejich ID nebo přiložte soubor. Jen tito uživatelé se pak přes tuto pozvánku budou moci připojit.

### Zůstanou pozvánky zabanovaného člena aktivní?

Ano, dokud je nikdo nesmaže: dál přivádějí lidi. RaidProtect může [smazat pozvánky sankcionovaného člena](./sanctions.mdx#delete-invites), na požádání nebo v Premium po každé sankci, kterou zvolíte.

### Jak ověřím pozvánku z jiného serveru?

Použijte [`/inviteinfo`](./utilities.mdx#inviteinfo): příkaz pozvánku analyzuje, než na ni klepnete.
