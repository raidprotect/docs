---
title: Zapnutí komunity
description: "Zapněte komunitu Discordu na svém serveru a odemkněte bezpečnostní nastavení, která RaidProtect potřebuje: Uzavření soukromých zpráv, režim raidu a další."
---

Zapnutí komunity zpřístupní několik pokročilých bezpečnostních nastavení Discordu, která některé funkce RaidProtectu potřebují:
- [Uzavření soukromých zpráv](../features/dm-lock.mdx) (**DM Lock**);
- [režim raidu](../features/raid-mode.md) a [Uzavření příchodů](../features/join-lock.mdx), **jen** s akcí během raidu „**Zablokovat pozvánky**“ (výchozí nastavení).

[Captcha](../features/captcha.md) a ostatní akce režimu raidu („**Vyhazovat nově příchozí**“, „**Poslat na captchu**“, „**Captcha pozastavená během raidu**“) fungují i bez komunity.

## 🚦 Předpoklady {#requirement}

- Být administrátorem serveru Discord.

## 🚩 Zapnutí komunitních funkcí {#steps}

1. **Otevřete nastavení svého serveru**
   - Klikněte na název serveru vlevo nahoře > „Nastavení serveru“.

2. **Přejděte do sekce „Komunita“**
   - V postranním panelu přejděte na záložku **Povolit komunitu** a klikněte na **Začít**.

:::note
Pokud je na vašem serveru komunita už zapnutá, bude se sekce jmenovat **Přehled komunity**.
:::

3. **Projděte průvodce zapnutím**
   - Zapněte ověření e-mailem pro všechny členy.
   - Zapněte filtr explicitního obsahu.
   - Nastavte kanál s pravidly a kanál s oznámeními.
   - Přijměte zásady pro komunitní servery.

4. **Dokončete nastavení**
   - Klikněte na „Dokončit nastavení“. Po dokončení zapnutí se na vašem serveru zobrazí odznak „Komunita“.

![Snímek obrazovky zapnutí komunity Discordu](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 Použití modulů DM Lock a režimu raidu po zapnutí {#use}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Pro [Uzavření soukromých zpráv](../features/dm-lock.mdx) otevřete záložku „**Ochrana**“ a klikněte na „**Upravit**“ vedle položky „**Uzavření soukromých zpráv**“.
3. Pro [režim raidu](../features/raid-mode.md#config) otevřete záložku „**Příchody**“ a klikněte na „**Nastavit**“ vedle položky „**Auto RaidMode**“.

Pokud vás rámeček vyzýval k zapnutí komunity, klikněte na „**Obnovit**“: po zapnutí komunity zmizí.
