---
title: "Role podle tagu na Discordu: odměna za nošení tagu"
heading: "Role podle tagu: odměňte ty, kdo nosí váš tag"
sidebar_label: Role podle tagu
description: "Automaticky dávejte roli členům, kteří nosí tag vašeho serveru na Discordu, a další role těm, kdo ho nosí dlouho."
keywords: ["tag serveru", "odznak serveru", "nošení tagu", "odměna"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Člen, který má na profilu Discordu [tag vašeho serveru](https://support.discord.com/hc/cs/articles/31444248479639-Tag-serveru), reprezentuje vaši komunitu. **Role podle tagu** RaidProtectu mu za to automaticky dá roli. Poděkujete tak nejvěrnějším členům a [povzbudíte ostatní, aby je následovali](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**K čemu slouží:** dát roli členům, kteří nosí tag serveru, a odebrat ji těm, kdo ho sundají.
- <BotIcon name="Settings" />**Kde ji nastavit:** `/tagrole` nebo <SettingsPath to={['Nástroje', 'Role podle tagu']} />

</InBrief>

## <BotIcon name="TagWhite" />Jak funguje Role podle tagu? {#working}

Když člen přidá tag serveru na svůj profil Discordu, RaidProtect mu dá roli, kterou jste zvolili. Pokud tag odebere, role se mu odebere.

Změnu zaznamenáme při další aktualizaci profilu člena: přezdívka, avatar, banner, role, tag… Člen, který tag nosil už před vaším nastavením, tak roli dostane při další úpravě profilu.

Role podle tagu nemá žádný účinek, pokud váš server ještě nemá funkci Tag serveru od Discordu nebo ji nemá zapnutou.

## <BotIcon name="Settings" />Nastavení Role podle tagu {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Nástroje**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Role podle tagu**“.
4. Vyberte existující roli ve výběru nebo klikněte na „**Vytvořit jeden za mě**“: vytvoříme roli `Tag` bez jakéhokoli oprávnění.

Chcete-li Roli podle tagu vypnout, klikněte na „**Resetovat**“. Každá změna nastavení se zapíše do logů serveru.

<Settings start="tagrole" />

### Příkaz /tagrole {#command}

<Command name="/tagrole" />

Otevře přímo obrazovku nastavení Role podle tagu, bez cesty přes `/settings`.

### Odmítnuté role {#refused-roles}

Role podle tagu se automaticky uděluje kterémukoli členovi, proto odmítáme role, které by mohly způsobit problém.

- **Role, kterou už RaidProtect používá**: role jailu, role ztlumení, ověřovací role captchy nebo automatická role.
- **Spravovaná role** aplikací nebo boostem serveru: Discord zakazuje její ruční přidělování. Vytvořte místo ní běžnou roli.
- **Role umístěná nad rolí RaidProtectu**: přetáhněte roli RaidProtectu výš v **Nastavení serveru > Role**.
- **Role umístěná nad vaší nejvyšší rolí** (kromě vlastníka serveru).
- **Role s [citlivými oprávněními](/learn/discord-permissions)**: Administrátor, Zabanovat členy, Vyhodit členy, Spravovat server, kanály, zprávy, role, webhooky, výrazy, události nebo vlákna. Tlačítko „**Odebrat tato oprávnění**“ pod chybou je odebere za vás.

### Upozorňující rámečky {#warnings}

Obrazovka nastavení vás upozorní, když Role podle tagu nemůže fungovat:

- **Chybí oprávnění**: RaidProtect potřebuje oprávnění „**Spravovat role**“. Upozornění ⚠️ se zobrazí také vedle „**Role podle tagu**“ na záložce Nástroje v `/settings`.
- **Tag serveru není zapnutý**: váš server nemá zapnutou funkci [Tag serveru](https://support.discord.com/hc/cs/articles/31444248479639-Tag-serveru), Role podle tagu proto zatím nemá žádný účinek.

Po nápravě klikněte na „**Obnovit**“ a znovu zkontrolujte.

### Kdy je Role podle tagu pozastavena {#suspended}

Pokud RaidProtect nemůže roli tagu dál udělovat (odebrané oprávnění „**Spravovat role**“, role umístěná nad jeho rolí nebo role, která dostala moderační oprávnění), Role podle tagu se pozastaví. Nastavení zůstane zachováno, obrazovka i vaše logy uvedou důvod a po opravě problému se sama obnoví. Pokud byla role smazána, zvolte jinou.

## <BotIcon name="TrendingUp" />Úrovně {#tiers}

Úrovně odměňují členy, kteří tag serveru drží: po době nošení, kterou zvolíte, dostanou další role.

Nastavíte je příkazem `/tagrole` (nebo otevřením Role podle tagu v `/settings`) a poté řádkem „**Úrovně**“.

- **Role tagu**: první úroveň, uděluje se hned, jakmile člen tag zobrazí.
- **Další úrovně**: přidejte roli ve výběru a pak zvolte dobu nošení tlačítkem „**Upravit doby nošení**“. `0` dá roli hned, jakmile člen tag zobrazí. Jinak zadejte dobu s jednotkami `m` (minuty), `h` (hodiny), `d` (dny), `w` (týdny), `mo` (měsíce) nebo `y` (rok), nejvýše 1 rok (příklady: `1h`, `7d`, `1mo`). Odebráním role z výběru úroveň smažete.
- **Kumulované nebo nahrazené úrovně**: člen si ponechá každou dosaženou úroveň, nebo jen nejvyšší. Role tagu zůstává v obou případech.
- **Odkladná lhůta**: pokud člen tag vrátí před koncem této lhůty, ponechá si role i délku nošení. Jinak ztratí všechny role úrovní a začíná od nuly. Možnosti: žádná, 30 sekund, 1, 5, 15 nebo 30 minut, 1 hodina.
- **Oznámení úrovní** <PremiumTag />: zpráva v kanálu podle vašeho výběru, která zmíní člena, když dosáhne nové úrovně. Zprávu přizpůsobíte proměnnými jako `{user.mention}`, `{role.mention}` nebo `{duration}`.

| | Zdarma | <PremiumTag /> |
|---|---|---|
| Úrovně navíc k roli tagu | 1 | 4 |
| Odkladná lhůta | Až 1 minuta | Až 1 hodina |
| Oznámení úrovní | Ne | Ano |

Úrovně nad bezplatný limit se zachovají, pokud server o Premium přijde, ale nepoužívají se, dokud se nevrátí: obrazovka dotčenou úroveň označí.

Smazaná úroveň zůstává členům, kteří ji už mají: v případě potřeby roli odeberte přímo na Discordu.

Člen, který už má roli tagu v okamžiku zapnutí úrovní, dostane **30 dní půjčené délky nošení**: bere se, jako by tag nosil 30 dní.

Obrazovka vás také upozorní, když roli úrovně nelze udělit: role **smazaná** na Discordu (smažte tuto úroveň), role **spravovaná aplikací** nebo boostem serveru, role **nad rolí RaidProtectu** nebo chybějící oprávnění „**Spravovat role**“.

### Délka nošení tagu {#seniority}

Délka nošení se počítá od chvíle, kdy RaidProtect vidí člena s tagem. Člen, který server opustí, ji ztrácí.

Tlačítko „**Stáří člena**“ nastaví tuto délku ručně: zvolte člena a jak dlouho tag nosí (`0` ji vynuluje od teď). Člen dostane úrovně, které tato délka splňuje, a ostatní ztratí. Člen musí zobrazovat tag serveru.

## Časté otázky {#faq}

### Jak dát roli členům, kteří nosí tag mého serveru na Discordu?

Zadejte `/tagrole` a pak vyberte existující roli nebo klikněte na „**Vytvořit jeden za mě**“. RaidProtect pak tuto roli dává každému členovi, který tag serveru zobrazuje, a odebírá ji těm, kdo ho sundají.

### Co se stane, když člen tag odebere?

Roli ztratí. S odkladnou lhůtou si role i délku nošení ponechá, pokud tag vrátí před koncem lhůty. Jinak začíná od nuly.

### Je Role podle tagu zdarma?

Ano, s 1 úrovní navíc k roli tagu a odkladnou lhůtou až 1 minuta. [Premium](/premium) zvyšuje počet na 4 úrovně a lhůtu na 1 hodinu a přidává oznámení úrovní v kanálu.

### Proč člen s tagem ještě nemá roli?

Tag zjistíme při další aktualizaci profilu člena. Dokud nic nezmění (přezdívku, avatar, role, tag…), role se nepřidělí. Podpora může v případě potřeby spustit úplnou synchronizaci.

### Proč je moje role odmítnuta?

Role podle tagu nemůže být role, kterou už RaidProtect používá, role spravovaná aplikací, role umístěná nad RaidProtectem nebo nad vámi, ani role s citlivými oprávněními. Pod chybou je můžete z role odebrat tlačítkem „**Odebrat tato oprávnění**“: potřebujete oprávnění **Spravovat role** a roli výše než tato role a nemůžete odebrat oprávnění, které sami nemáte. RaidProtect musí tuto roli také umět upravit.

### Jak fungují úrovně Role podle tagu?

Role tagu je první úroveň. Každá další role se uděluje po době nošení tagu, kterou zvolíte, nejvýše 1 rok. Pokud člen tag odebere a vrátí před koncem odkladné lhůty, ponechá si role i délku nošení; jinak začíná od nuly. Servery zdarma mají 1 úroveň navíc k roli tagu a odkladnou lhůtu nejvýše 1 minutu, servery Premium 4 úrovně a 1 hodinu. Viz [Úrovně](#tiers).

### Kdo může Roli podle tagu nastavit?

Správci v `/settings` a členové, kteří mají oprávnění „Spravovat role“, příkazem `/tagrole`.
