---
title: "Bezpečnostní audit Discord serveru: zkontrolujte si ho"
heading: "Bezpečnostní audit: najděte slabiny svého serveru"
sidebar_label: Bezpečnostní audit
description: "Zkontrolujte zabezpečení svého Discord serveru příkazem /audit: skóre ze 100, seznam slabin a tlačítko, které většinu z nich opraví."
keywords: ["zabezpečený server", "kontrola zabezpečení", "nebezpečná oprávnění", "slabiny", "diagnostika"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Jedno zbytečné oprávnění pro `@everyone` nebo [nechráněná role administrátora](/learn/least-privilege) stačí, aby byl Discord server v ohrožení, a tyto slabiny snadno uniknou pozornosti. **Bezpečnostní audit** RaidProtectu zanalyzuje konfiguraci vašeho serveru, vypíše slabiny a nabídne opravu většiny z nich jedním kliknutím.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**K čemu to je:** najít nebezpečná nastavení serveru a opravit je.
- <BotIcon name="TrendingUp" />**Výsledek:** skóre ze 100 a známka od S do E.
- <BotIcon name="SupportsCommand" />**Příkaz:** `/audit`

</InBrief>

## <BotIcon name="Search" />Spuštění bezpečnostního auditu {#working}

<Command name="/audit" />

Zprávu vidíte jen vy (dočasná odpověď). RaidProtect v ní přidělí vašemu serveru **celkové skóre ze 100** se známkou (od **S** do **E**) a hodnocením:

| Skóre | Hodnocení |
|---|---|
| 90 a více | **Výborné** |
| 70 a více | **Dobré** |
| 40 a více | **Ke zlepšení** |
| Méně než 40 | **Kritické** |

Zpráva je rozdělena do tří kategorií, každá s vlastním skóre: **Konfigurace serveru**, **Role** a **Kanály**.

- „**Podrobnosti**“ zobrazí výsledek každé kontroly v kategorii.
- „**Zpět**“ se vrátí ke zprávě.
- „**Aktualizovat**“ spustí analýzu znovu po vašich úpravách.

### Provedené kontroly {#checks}

**Orientační** kontroly se ve zprávě zobrazí, ale skóre neovlivňují.

| Kategorie | Počítají se do skóre | Orientační |
|---|---|---|
| **Konfigurace serveru** | Úroveň ověření, filtr explicitního obsahu, dvoufázové ověření (2FA) pro moderování, výchozí oznámení, upozornění na raid | DM Lock (veřejný server), počet botů |
| **Role** | Oprávnění `@everyone`, role, které si členové přidělí sami, role získané přes pozvánky, role administrátorů | Boti s oprávněním administrátora |
| **Kanály** | Oprávnění kanálů pro `@everyone`, nadbytečná oprávnění kanálů | Povolení rolí týmu, staré [webhooky](/learn/discord-webhook) |

Několik upřesnění k těmto kontrolám:

- **DM Lock (veřejný server)**: zobrazí se jen na komunitních nebo veřejných serverech.
- **Role, které si členové přidělí sami**: role, které člen získá bez moderátora. Zpráva uvádí jejich zdroj: uvítání Discordu, [automatická role](./onboarding.md#autorole) RaidProtectu, boost, předplatné, integrace nebo propojená role.
- **Povolení rolí týmu**: role s moderátorským oprávněním, která má v některých kanálech povolení (psát, mluvit…), jež už platí jinde. Ponecháváme je, protože týmu dovolují psát během [`/lock`](./channel-lock.md) nebo na úrovni 1 [DISCONu](./discon.md). Ověřte, že každá uvedená role je opravdu rolí týmu: jinak se uzamčením vyhne.

### Když audit nevidí všechno {#incomplete}

- **Chybějící oprávnění:** pokud RaidProtectu chybí oprávnění potřebná ke správné funkci, zobrazí se kromě skóre upozornění. Kontrola, která vyžaduje chybějící oprávnění (například Spravovat webhooky), je označena jako nevyhodnocená.
- **Neviditelný kanál:** pokud RaidProtect některé kanály nevidí, zpráva zobrazí panel „**Neúplná analýza**“. Tyto kanály se neanalyzují a skóre se týká jen zbytku.

## <BotIcon name="Custom" />Oprava slabin jedním kliknutím {#fix}

Kontroly, které lze opravit automaticky, zobrazují tlačítko „**Opravit**“:

| Kontrola | Použitá oprava |
|---|---|
| Úroveň ověření | Nastaví úroveň ověření serveru na **Střední** („Střední“ nebo vyšší projde, „Nízká“ dá varování, „Žádná“ selhání) |
| Filtr explicitního obsahu | Zapne filtr pro **všechny členy** |
| Výchozí oznámení | Nastaví výchozí oznámení na **pouze @zmínky** |
| Oprávnění `@everyone` | Odebere citlivá oprávnění roli `@everyone` |
| Nadbytečná oprávnění kanálů | Otevře seznam kanálů k vyčištění, pak „**Opravit vše**“ |

U **administrátorských rolí** automatická oprava neexistuje: audit nabídne jejich ochranu tlačítky „**Přidat**“ nebo „**Přidat všechny**“, která je přidají do [Authentication Manageru](./authentication-manager.mdx).

:::warning
K provedení oprav musí mít RaidProtect oprávnění `Spravovat server` a `Spravovat role`.
:::

### Nadbytečná oprávnění kanálů {#redundant}

Oprávnění kanálu je **nadbytečné**, když nic nemění: je už udělené na úrovni serveru, už udělené oprávněním `@everyone` kanálu, nebo jde o zákaz bez účinku. Až ho budete chtít změnit, musíte ho upravit na několika místech, aby opravdu zabralo, a snadno na některé zapomenete.

Seznam podrobně uvádí po kanálech každé oprávnění a důvod, proč je nadbytečné:

- Tlačítko „**Ignorovat**“ u kanálu ho odstraní ze seznamu, ze skóre a z „**Opravit vše**“. Můžete ho obnovit z „**Ignorované položky**“.
- Oprava kategorie opraví i kanály, které jsou s ní synchronizované.
- Oprávnění role **Administrátor** jsou vypsána zvlášť v části „**Bez účinku u role Administrátor**“: Discord je ignoruje a my je nikdy neodebíráme, protože začnou platit, pokud tato role o Administrátora přijde.

Analýza počítá s aktuálními zámky, ať už z [`/lock`](./channel-lock.md), nebo z [DISCON](./discon.md).

## <BotIcon name="Success" />Vyřazení záměrného upozornění {#ignore}

Některá upozornění odpovídají vědomým rozhodnutím: důvěryhodná role administrátora, oprávnění ponechané `@everyone` s plným vědomím a podobně.

1. Otevřete „**Podrobnosti**“ kategorie.
2. Klikněte na „**Označit jako v pořádku**“.
3. Vyberte položku a pak „**Ignorovat**“.

Ignorované upozornění zmizí ze zprávy a už nesnižuje vaše skóre. Tlačítko „**Ignorované položky**“ kdykoli zobrazí jejich seznam: „**Obnovit**“ vrátí jednu zpět do analýzy, „**Obnovit vše**“ všechny.

## Často kladené otázky {#faq}

### Jak zjistit, jestli je můj Discord server dobře zabezpečený?

Spusťte příkaz `/audit` RaidProtectu. Zkontroluje konfiguraci serveru, role a kanály a dá skóre ze 100: od 90 je výborné, pod 40 kritické. Potřebujete oprávnění `Administrátor`.

### Jak zabezpečit Discord server?

Začněte [body](/learn/secure-discord-server), které audit kontroluje: úroveň ověření „**Střední**“ nebo vyšší, filtr explicitního obsahu zapnutý pro všechny členy, dvoufázové ověření vyžadované pro moderování a žádná citlivá oprávnění pro `@everyone`. Pak ochraňte role administrátorů pomocí [Authentication Manageru](./authentication-manager.mdx).

### Která oprávnění odebrat roli `@everyone` na Discordu?

Všechna, která slouží ke správě nebo moderování, protože z nich těží každý člen serveru: Administrátor, Spravovat server, Spravovat role, Spravovat kanály, Spravovat webhooky, Spravovat zprávy, Spravovat vlákna, Spravovat přezdívky, Spravovat výrazy, Spravovat události, Zabanovat členy, Vyhodit členy, Časově omezit členy, Zobrazit protokol auditu a Zmiňovat `@everyone`. Je to princip [nejmenších oprávnění](/learn/least-privilege). Audit je najde v kontrole „**Oprávnění `@everyone`**“ a tlačítko „**Opravit**“ je odebere. Kontroluje také oprávnění udělená `@everyone` v jednotlivých kanálech.

### Proč audit zobrazuje „Neúplná analýza“?

RaidProtect některé kanály vašeho serveru nevidí. Neanalyzují se a skóre se týká jen zbytku. Dejte RaidProtectu k těmto kanálům přístup a klikněte na „**Aktualizovat**“.

### Proč stačí úroveň ověření „Střední“?

Úroveň „Střední“ už vyřadí účty vytvořené před méně než 5 minutami, což zablokuje většinu jednorázových účtů. Proto ji tlačítko „**Opravit**“ nastavuje.

### Proč audit neodebírá oprávnění kanálů mým rolím administrátorů?

Discord ignoruje oprávnění kanálu u role, která má Administrátora. Vypisujeme je zvlášť a neodebíráme je: začnou znovu platit, pokud tato role o Administrátora přijde.

### Mohu vyloučit kanál z analýzy nadbytečných oprávnění?

Ano: klikněte na „**Ignorovat**“ vedle kanálu v seznamu nadbytečných oprávnění. Do skóre se už nepočítá a můžete ho obnovit z ignorovaných položek.
