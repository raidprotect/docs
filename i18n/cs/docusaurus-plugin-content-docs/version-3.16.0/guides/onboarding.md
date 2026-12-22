---
title: Uvítací proces a captcha
description: "Nastavte uvítací proces Discordu, aby captcha RaidProtectu fungovala: zviditelněte ověřovací kanál novým členům."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Pokud kanál `#ověření` není pro nové členy ve výchozím stavu viditelný, nemohou projít [captchou](../features/captcha.md) a zůstanou zablokovaní. Tento návod se týká **Onboardingu Discordu** (Nastavení serveru > Onboarding). Uvítací zprávu a automatické role RaidProtectu najdete na stránce [Příchody a uvítání](../features/onboarding.md).

Ve většině případů RaidProtect problém opraví za vás: začněte krokem 1.

## 1️⃣ Nechat RaidProtect opravit {#auto-fix}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Captcha**“.
4. Pokud rámeček upozorňuje, že ověřovací kanál **není ve výchozím stavu viditelný**, klikněte na:
   - „**Přesunout do** _kategorie_“, aby se kanál umístil do kategorie, kterou už noví členové vidí;
   - nebo „**Vytvořit novou kategorii**“, abychom vytvořili kategorii „Vítejte“ přidanou mezi výchozí kanály.

Oprávnění kanálu se při přesunu zachovají.

<Settings start="captcha" />

:::tip
Stejná obrazovka upozorňuje také na **úniky** role `@Neověřený`: role přidělené Onboardingem Discordu, které obcházejí ověření, a kanály, které členové v ověřování stále vidí. Tlačítko „**Opravit**“ příslušné kanály uzavře. Viz [upozornění na obrazovce Captcha](../features/captcha.md#alerts).
:::

## 2️⃣ Zkontrolovat oprávnění kanálu {#permissions}

RaidProtect nastavuje oprávnění kanálu `#ověření` a role `@Neověřený` sám. Pokud jste je změnili, zkontrolujte je:

1. Otevřete nastavení kanálu `#ověření` (kliknutí pravým tlačítkem > **Upravit kanál**).
2. Na záložce **Oprávnění**:
   - Ujistěte se, že `@everyone` **nemá** oprávnění kanál zobrazit.
   - Ověřte, že role `@Neověřený` **má** oprávnění **zobrazit kanál** a **zobrazit historii zpráv**.
   - `@Neověřený` **nesmí** moci posílat zprávy: ověření se provádí tlačítkem „**Ověřit**“.

## 3️⃣ Zkontrolovat uvítací kategorii {#default-category}

Pokud dáváte přednost ruční opravě:

1. Přejděte do **Nastavení serveru** > **Onboarding**.
2. V sekci **Výchozí kanály** ověřte, že kategorie obsahující `#ověření` je zaškrtnutá jako viditelná pro nové členy.
3. V případě potřeby přesuňte `#ověření` do zaškrtnuté kategorie.
4. Uložte změny.

![Snímek obrazovky kontroly uvítací kategorie](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Obnovit nastavení v RaidProtectu {#refresh-config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Captcha**“.
4. Pokud se stále zobrazuje rámeček, klikněte na „**Obnovit**“ a spusťte kontrolu znovu. Jakmile rámeček zmizí, captcha funguje správně.

## 5️⃣ Vyzkoušet s testovacím účtem {#test-account}

Abyste si ověřili, že je vše správně nastavené:

1. Připojte se na server s jiným účtem Discordu.
2. Zkontrolujte, že je kanál `#ověření` při příchodu viditelný.
3. Klikněte na „**Ověřit**“ a vyřešte puzzle.
4. Po ověření by měl mít účet přístup k ostatním kanálům.

## 🛠️ Časté problémy a řešení {#common-issues}

| Problém | Řešení |
|---------|----------|
| 🔴 Kanál `#ověření` zůstává neviditelný | Klikněte na „**Přesunout do** _kategorie_“ na obrazovce Captcha nebo kanál umístěte do **zaškrtnuté kategorie** Onboardingu Discordu. |
| 🚫 Role `@Neověřený` nemůže psát | V pořádku: člen klikne na „**Ověřit**“. |
| 🔓 Neověřený člen vidí další kanály | Klikněte na „**Opravit**“ v rámečku o úniku na obrazovce Captcha a odeberte role, které Onboarding Discordu přidělí při příchodu. |
| ❌ Captcha po úpravě nefunguje | Klikněte na „**Obnovit**“ na obrazovce Captcha (záložka „**Příchody**“ v `/settings`). |

---

✅ Dodržíte-li tyto kroky, bude váš ověřovací systém plně funkční, aby bezpečně přivítal členy a účinně blokoval boty a raidy.
