---
title: Bezpečnostní audit
description: "Příkaz /audit od RaidProtectu analyzuje zabezpečení vašeho serveru Discordu, odhalí chyby v konfiguraci a nabídne jejich opravu jedním kliknutím."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Příkaz `/audit` analyzuje konfiguraci vašeho serveru Discordu a odhaluje bezpečnostní slabiny: příliš volná oprávnění, nedostatečnou úroveň ověření, [nechráněné administrátorské role](/cs/learn/least-privilege) a další. Většinu problémů pak nabídne opravit jedním kliknutím.

Použijte příkaz: ```/audit```

:::info
Příkaz je vyhrazen členům s oprávněním `Administrátor`. Zprávu vidíte jen vy (skrytá odpověď).
:::

## ❓ Jak audit funguje {#working}

RaidProtect vašemu serveru přidělí **celkové skóre ze 100** spolu se známkou (od **S** do **E**) a hodnocením: **Výborné** (90 a víc), **Dobré** (70 a víc), **Ke zlepšení** (40 a víc) nebo **Kritické** (méně než 40).

Zpráva je rozdělena do tří kategorií, každá s vlastním skóre:

- **Konfigurace serveru**
- **Role**
- **Kanály**

Klikněte na tlačítko „**Podrobnosti**“ u kategorie, abyste viděli výsledek každé kontroly, a pak na „**Zpět**“, abyste se vrátili ke zprávě. Tlačítko „**Aktualizovat**“ spustí analýzu znovu po vašich úpravách.

### Provedené kontroly {#checks}

| Kategorie | Kontrola |
|---|---|
| Konfigurace serveru | **Úroveň ověření** |
| Konfigurace serveru | **Filtr explicitního obsahu** |
| Konfigurace serveru | **Dvoufázové ověření (2FA) pro moderaci** |
| Konfigurace serveru | **Výchozí oznámení** |
| Konfigurace serveru | **Upozornění na raid** |
| Konfigurace serveru | **DM Lock (veřejný server)** * |
| Konfigurace serveru | **Počet botů** * |
| Role | **Oprávnění @everyone** |
| Role | **Samopřidělitelné role** |
| Role | **Role udělované pozvánkami** |
| Role | **Administrátorské role** |
| Role | **Boti s administrátorskými právy** * |
| Kanály | **Oprávnění kanálů pro @everyone** |
| Kanály | **Nadbytečná oprávnění kanálů** |
| Kanály | **Povolení psaní pro role týmu** * |
| Kanály | **Staré webhooky** * |

Kontroly označené `*` jsou **orientační**: ve zprávě se objeví, ale skóre neovlivňují. **DM Lock (veřejný server)** se zobrazuje jen na komunitních nebo veřejných serverech.

Několik upřesnění k těmto kontrolám:

- **Samopřidělitelné role:** týká se rolí, které člen získá bez moderátora, i s jejich zdrojem: uvítací proces Discordu, [automatická role](./onboarding.md#autorole) RaidProtectu, boost, předplatné, integrace nebo propojená role.
- **Povolení psaní pro role týmu:** role s moderačním oprávněním, která má na některých kanálech povolení psaní (psát, mluvit…), jež jsou už jinde pokryta. Ponecháváme je, protože týmu umožňují mluvit během [`/lock`](./channel-lock.md) nebo na úrovni 1 [DISCON](./discon.md). Jen ověřte, že každá vypsaná role je opravdu role týmu: jinak unikne zamykání.

Pokud RaidProtectu pro správné fungování chybí oprávnění, zobrazí se kromě skóre i samostatné upozornění. Kontrola, která vyžaduje chybějící oprávnění (například Spravovat webhooky), je označena jako nevyhodnocená.

:::info
Pokud RaidProtect některé kanály vašeho serveru nevidí, zpráva zobrazí rámeček „**Neúplná analýza**“: tyto kanály se neanalyzují a skóre se týká jen zbytku.
:::

## 🔧 Oprava chyb jedním kliknutím {#fix}

Kontroly, které lze opravit automaticky, zobrazují tlačítko „**Opravit**“:

| Kontrola | Použitá oprava |
|---|---|
| Úroveň ověření | Nastaví úroveň ověření serveru na **Střední** („Střední“ nebo vyšší projde, „Nízká“ dá varování, „Žádná“ selhání) |
| Filtr explicitního obsahu | Zapne filtr pro **všechny členy** |
| Výchozí oznámení | Nastaví výchozí oznámení na **pouze @zmínky** |
| Oprávnění @everyone | Odebere citlivá oprávnění roli @everyone |
| Nadbytečná oprávnění kanálů | Otevře seznam kanálů k vyčištění, pak „**Opravit vše**“ |

U **administrátorských rolí** automatická oprava neexistuje: audit nabídne jejich ochranu tlačítky „**Přidat**“ nebo „**Přidat všechny**“, která je přidají do [Authentication Manageru](./authentication-manager.mdx).

:::warning
K provedení oprav musí mít RaidProtect oprávnění `Spravovat server` a `Spravovat role`.
:::

### Nadbytečná oprávnění kanálů {#redundant}

Oprávnění kanálu je **nadbytečné**, když nic nemění: je už uděleno na úrovni serveru, už uděleno oprávněním @everyone kanálu, nebo jde o zákaz bez účinku. Aby opravdu zabíralo, je pak nutné ho měnit na několika místech, což vytváří slepá místa.

Seznam podrobně uvádí po kanálech každé oprávnění a důvod, proč je nadbytečné:

- Tlačítko „**Ignorovat**“ u kanálu ho odstraní ze seznamu, ze skóre a z „**Opravit vše**“. Můžete ho obnovit z „**Ignorované položky**“.
- Oprava kategorie opraví i kanály, které jsou s ní synchronizované.
- Oprávnění role **Administrátor** jsou vypsána zvlášť v části „**Bez účinku u role Administrátor**“: Discord je ignoruje a my je nikdy neodebíráme, protože začnou platit, pokud tato role o Administrátora přijde.

Analýza počítá s aktuálními zámky, ať už z [`/lock`](./channel-lock.md), nebo z [DISCON](./discon.md).

## ✅ Odložení záměrného upozornění {#ignore}

Některá upozornění odpovídají vědomým rozhodnutím: důvěryhodná administrátorská role, oprávnění ponechané `@everyone` s plným vědomím a podobně. Tlačítko „**Označit jako v pořádku**“, dostupné v podrobnostech kategorie, umožňuje vybrat položku a „**Ignorovat**“ ji.

Ignorované upozornění ze zprávy zmizí a už nezatěžuje vaše skóre. Seznam ignorovaných položek můžete kdykoli zobrazit (tlačítko „**Ignorované položky**“) a kteroukoli z nich obnovit tlačítkem „**Obnovit**“ nebo „**Obnovit vše**“.

## Často kladené otázky {#faq}

### Proč stačí úroveň ověření „Střední“?

Úroveň „Střední“ už vyřadí účty vytvořené před méně než 5 minutami, což zablokuje většinu jednorázových účtů. Proto ji tlačítko „**Opravit**“ nastavuje.

### Proč audit neodebírá oprávnění kanálů mým administrátorským rolím?

Discord ignoruje oprávnění kanálu u role, která má Administrátora. Vypisujeme je zvlášť a neodebíráme je: začnou znovu platit, pokud tato role o Administrátora přijde.

### Mohu kanál vyloučit z analýzy nadbytečných oprávnění?

Ano: klikněte na „**Ignorovat**“ vedle kanálu v seznamu nadbytečných oprávnění. Do skóre se už nepočítá a můžete ho obnovit z ignorovaných položek.
