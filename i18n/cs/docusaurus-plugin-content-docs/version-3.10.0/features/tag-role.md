---
title: Role podle tagu
description: "Role podle tagu v RaidProtectu automaticky přiděluje roli členům, kteří nosí tag vašeho serveru Discord, a odměňuje jejich zapojení."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Role podle tagu umožňuje automaticky přidělit roli členům, kteří si do svého profilu na Discordu přidají [tag vašeho serveru](https://support.discord.com/hc/cs/articles/31444248479639-Tag-serveru). Přidělením role těmto členům oceňujete jejich zapojení a podporujete je v tom, aby váš server aktivně reprezentovali. Je to jednoduchý, ale účinný způsob, jak posílit společnou identitu a zároveň odměnit nejvěrnější ambasadory vaší komunity.

## ❓ Jak Role podle tagu funguje {#working}

Fungování je jednoduché. Jakmile člen přidá tag serveru do svého profilu na Discordu, RaidProtect mu automaticky přidělí určitou roli.
Pokud člen tag odebere, role se mu odebere také.

Změnu zjistíme při další aktualizaci profilu člena (přezdívka, avatar, banner, role, tag…).

:::info
Pokud tag není zapnutý nebo váš server tuto funkci ještě nemá, Role podle tagu nebude mít žádný účinek.
:::

## 🎖️ Nastavení Role podle tagu {#config}

Nastavení zvládnete na pár kliknutí:
1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Nástroje**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Role podle tagu**“.
4. Vyberte existující roli ve výběru nebo klikněte na „**Vytvořit jeden za mě**“: vytvoříme roli `Tag` bez jakéhokoli oprávnění.
5. Roli podle tagu můžete kdykoli vypnout kliknutím na tlačítko „**Resetovat**“.

Každá změna nastavení Role podle tagu se zapíše do logů vašeho serveru.

<Settings start="tagrole" />

:::tip
Vaši členové roli dostanou při další úpravě svého profilu (přezdívka, avatar, banner, role, tag…).
:::

### Příkaz /tagrole {#command}

Použijte příkaz: ```/tagrole```

Otevře přímo obrazovku nastavení Role podle tagu, bez průchodu přes `/settings`. Je vyhrazen členům, kteří mají oprávnění „**Spravovat role**“.

### Odmítnuté role {#refused-roles}

Role podle tagu se automaticky uděluje kterémukoli členovi, proto odmítáme role, které by mohly způsobit problém.

- **Role, kterou už RaidProtect používá**: role jailu, role ztlumení, ověřovací role captchy nebo automatická role.
- **Spravovaná role** aplikací nebo boostem serveru: Discord zakazuje její ruční přidělování. Vytvořte místo ní běžnou roli.
- **Role umístěná nad rolí RaidProtectu**: přetáhněte roli RaidProtectu výš v **Nastavení serveru > Role**.
- **Role umístěná nad vaší nejvyšší rolí** (kromě vlastníka serveru).
- **Role s citlivými oprávněními**: Administrátor, Zabanovat členy, Vyhodit členy, Spravovat server, kanály, zprávy, role, webhooky, výrazy, události nebo vlákna.

### Upozorňující rámečky {#warnings}

Obrazovka nastavení vás upozorní, když Role podle tagu nemůže fungovat:

- **Chybí oprávnění**: RaidProtect potřebuje oprávnění „**Spravovat role**“. Upozornění ⚠️ se zobrazí také vedle „**Role podle tagu**“ na záložce Nástroje v `/settings`.
- **Tag serveru není zapnutý**: váš server nemá zapnutou funkci [Tag serveru](https://support.discord.com/hc/cs/articles/31444248479639-Tag-serveru), Role podle tagu proto zatím nemá žádný účinek.

Po nápravě klikněte na „**Obnovit**“ a znovu zkontrolujte.

## 🪜 Úrovně {#tiers}

Úrovně odměňují členy, kteří si tag serveru ponechají: po době nošení, kterou zvolíte, získají další role.

Nastavíte je příkazem `/tagrole` (nebo otevřením Role podle tagu v `/settings`) a poté řádkem „**Úrovně**“.

- **Role tagu**: první úroveň, udělená hned, jakmile člen tag zobrazuje.
- **Další úrovně**: přidejte roli ve výběru a zvolte dobu nošení pomocí „**Upravit doby nošení**“. `0` dá roli hned, jakmile člen tag zobrazuje. Jinak zapište délku s jednotkami `m` (minuty), `h` (hodiny), `d` (dny), `w` (týdny), `mo` (měsíce) nebo `y` (rok), nejvýše 1 rok (příklady: `1h`, `7d`, `1mo`). Odebráním role z výběru její úroveň zrušíte.
- **Kumulované nebo nahrazované úrovně**: člen si ponechá každou dosaženou úroveň, nebo jen nejvyšší. Role tagu zůstává v obou případech.
- **Odkladná lhůta**: pokud člen tag vrátí před jejím koncem, ponechá si role i délku nošení. Jinak ztratí všechny role úrovní a začíná od nuly. Na výběr: žádná, 30 sekund, 1, 5, 15 nebo 30 minut, 1 hodina.
- <span className="badge-premium">Premium</span> **Oznámení úrovní**: zpráva v kanálu podle vašeho výběru, která zmíní člena, když dosáhne nové úrovně. Zprávu upravíte proměnnými jako `{user.mention}`, `{role.mention}` nebo `{duration}`.

| | Zdarma | Premium |
|---|---|---|
| Úrovně navíc k roli tagu | 1 | 4 |
| Odkladná lhůta | Až 1 minuta | Až 1 hodina |
| Oznámení úrovní | ❌ | ✅ |

Úrovně nad limitem verze zdarma se zachovají, když server o Premium přijde, ale neuplatňují se až do jeho návratu: obrazovka dotčenou úroveň označí.

Člen, který má roli tagu už ve chvíli, kdy úrovně zapnete, dostane **30 dní započítané délky nošení**: počítá se, jako by tag nosil 30 dní.

Obrazovka vás také upozorní, když roli úrovně nelze udělit: role **smazaná** na Discordu (úroveň smažte), role **spravovaná aplikací** nebo boostem serveru, role **nad rolí RaidProtectu**, nebo chybějící oprávnění „**Spravovat role**“.

### Délka nošení tagu {#seniority}

Délka nošení se počítá od chvíle, kdy RaidProtect vidí člena s tagem. Člen, který server opustí, ji ztrácí.

Tlačítko „**Délka nošení tagu**“ nastaví tuto délku ručně: vyberte člena a od kdy tag zobrazuje (`0` ho nechá začít znovu od teď). Získá úrovně, kterých tato délka dosahuje, a ztratí ostatní. Člen musí zobrazovat tag serveru.

:::info
Pokud RaidProtect už nemůže roli tagu udělovat (odebráno oprávnění „**Spravovat role**“, role umístěná nad jeho rolí nebo která dostala moderátorské oprávnění), Role podle tagu se pozastaví: nastavení zůstane zachováno, obrazovka a vaše logy uvedou proč a po opravě problému se sama obnoví. Pokud byla role smazána, zvolte jinou. Smazaná úroveň zůstává členům, kteří ji už mají: v případě potřeby roli odeberte v Discordu.
:::

## Časté otázky {#faq}

### Proč člen s tagem ještě nemá roli?

Tag zjistíme při další aktualizaci profilu člena. Dokud nic nezmění (přezdívku, avatar, role, tag…), role se nepřidělí. Podpora může v případě potřeby spustit úplnou synchronizaci.

### Proč je moje role odmítnuta?

Role podle tagu nemůže být role, kterou už RaidProtect používá, role spravovaná aplikací, role umístěná nad RaidProtectem nebo nad vámi, ani role s citlivými oprávněními. Pod chybou tlačítko „**Odebrat tato oprávnění**“ tato oprávnění z role odebere za vás: je potřeba oprávnění **Spravovat role** a role výše než tato a nemůžete odebrat oprávnění, které sami nemáte. RaidProtect musí tuto roli také moci upravit.

### Jak fungují úrovně Role podle tagu?

Role tagu je první úroveň. Každá další role se uděluje po době nošení tagu, kterou zvolíte, nejvýše 1 rok. Pokud člen tag odebere a vrátí před koncem odkladné lhůty, ponechá si role i délku nošení; jinak začíná od nuly. Servery zdarma mají 1 úroveň navíc k roli tagu a odkladnou lhůtu nejvýše 1 minutu, servery Premium 4 úrovně a 1 hodinu. Viz [Úrovně](#tiers).

### Kdo může Roli podle tagu nastavit?

Správci v `/settings` a členové, kteří mají oprávnění „Spravovat role“, příkazem `/tagrole`.
