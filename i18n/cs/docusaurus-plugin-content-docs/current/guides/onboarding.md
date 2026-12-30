---
title: "Onboarding Discordu a captcha: jak je spojit"
sidebar_label: Onboarding a captcha
description: "Ověřovací kanál noví členové nevidí? Nastavte Onboarding Discordu tak, aby mohli projít captchou."
keywords: ["onboarding", "uvítací otázky", "výchozí kanály", "úvod do serveru"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Onboarding** Discordu určuje, které kanály noví členové vidí. Pokud `#overeni` mezi nimi není, [captchu](../features/captcha.md) nenajdou a zůstanou zablokovaní u vstupu. Ve většině případů RaidProtect problém opraví za vás: začněte krokem 1.

Onboarding najdete v **Nastavení serveru** > **Onboarding**. Uvítací zprávu a automatické role RaidProtectu najdete na stránce [Příchody a uvítání](../features/onboarding.md).

## <BotIcon name="Settings" />Krok 1: nechte RaidProtect opravit problém {#auto-fix}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Captcha**“.
4. Pokud rámeček upozorňuje, že ověřovací kanál **není ve výchozím stavu viditelný**, klikněte na:
   - „**Přesunout do** _kategorie_“, aby se kanál umístil do kategorie, kterou už noví členové vidí;
   - nebo „**Vytvořit novou kategorii**“, abychom vytvořili kategorii „Vítejte“ přidanou k výchozím kanálům.

Kanál si při přesunu zachová svá oprávnění.

<Settings start="captcha" />

Stejná obrazovka upozorňuje na **úniky** role `@Neověřený`: role udělená Onboardingem, která obchází ověření, nebo kanál, který stále vidí členové procházející ověřením. Tlačítko „**Opravit**“ dotčené kanály zavře. Viz [upozornění na obrazovce Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Krok 2: zkontrolujte oprávnění kanálu {#permissions}

RaidProtect nastavuje oprávnění kanálu `#overeni` a role `@Neověřený` sám. Pokud jste je změnili, zkontrolujte je:

1. Klikněte pravým tlačítkem na kanál `#overeni` a pak na „**Upravit kanál**“.
2. Otevřete záložku „**Oprávnění**“ a zkontrolujte, že:
   - `@everyone` **nemá** oprávnění kanál zobrazit;
   - `@Neověřený` **má** oprávnění **zobrazit kanál** a **zobrazit starší zprávy**;
   - `@Neověřený` **nemůže** posílat zprávy. To je v pořádku: ověření probíhá tlačítkem „**Ověřit**“.

## <BotIcon name="ChannelText" />Krok 3: zkontrolujte výchozí kanály {#default-category}

Pokud chcete problém opravit ručně, bez kroku 1:

1. Otevřete **Nastavení serveru** > **Onboarding**.
2. V sekci **Výchozí kanály** zkontrolujte, že je zaškrtnutá kategorie obsahující `#overeni`.
3. Pokud není, zaškrtněte ji nebo přesuňte `#overeni` do zaškrtnuté kategorie.
4. Uložte změny.

![Snímek obrazovky kontroly uvítací kategorie](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Krok 4: znovu spusťte kontrolu v RaidProtectu {#refresh-config}

<SettingsPath to={['Příchody', 'Captcha']} />

Pokud se ještě zobrazuje upozornění, klikněte na „**Aktualizovat**“. Až upozornění zmizí, captcha funguje správně.

## <BotIcon name="User" />Krok 5: vyzkoušejte to s jiným účtem {#test-account}

1. Připojte se na server s jiným účtem Discordu.
2. Zkontrolujte, že je kanál `#overeni` po příchodu vidět.
3. Klikněte na „**Ověřit**“ a vyřešte hádanku.
4. Zkontrolujte, že účet má nyní přístup k ostatním kanálům.

## <BotIcon name="Warning" />Časté problémy a řešení {#common-issues}

| Problém | Řešení |
|---------|----------|
| Kanál `#overeni` zůstává neviditelný | Klikněte na „**Přesunout do** _kategorie_“ na obrazovce Captcha nebo kanál umístěte do **zaškrtnuté kategorie** Onboardingu Discordu. |
| Role `@Neověřený` nemůže psát | To je v pořádku: člen klikne na „**Ověřit**“. |
| Neověřený člen vidí jiné kanály | Klikněte na „**Opravit**“ v upozornění na únik na obrazovce Captcha a odeberte role, které Onboarding uděluje při příchodu. |
| Captcha po úpravě nefunguje | Klikněte na „**Aktualizovat**“ na obrazovce Captcha. |

Další problémy s captchou najdete v části [poruchy](./malfunctions.md#captcha).
