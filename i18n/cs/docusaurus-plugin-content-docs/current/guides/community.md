---
title: "Zapnutí komunity na serveru Discord"
sidebar_label: Zapnutí komunity
description: "Zapněte komunitu na svém Discord serveru ve čtyřech krocích a odemkněte uzavření soukromých zpráv a blokování pozvánek v RaidProtectu."
keywords: ["komunitní server", "zapnout komunitu", "community", "community server"]
---

Komunita je režim Discordu, který na vašem serveru odemyká další bezpečnostní nastavení. Některé ochrany RaidProtectu na něm závisejí. Tento návod ukazuje, jak ji zapnout.

Komunita je nutná pro:
- [Uzavření soukromých zpráv](../features/dm-lock.mdx);
- [režim raidu](../features/raid-mode.md) a [Uzavření příchodů](../features/join-lock.mdx), **jen** s akcí během raidu „**Zablokovat pozvánky**“ (výchozí nastavení).

[Captcha](../features/captcha.md) a ostatní akce režimu raidu („**Vyhazovat nově příchozí**“, „**Poslat na captchu**“, „**Captcha pozastavená během raidu**“) fungují i bez komunity.

## <BotIcon name="ServerOwner" />Než začnete {#requirement}

Musíte být administrátorem serveru Discord.

## <BotIcon name="Succeed" />Zapnutí komunity {#steps}

1. **Otevřete nastavení svého serveru.** Klikněte vlevo nahoře na název serveru a pak na „**Nastavení serveru**“.

2. **Otevřete záložku „Povolit komunitu“** v postranním panelu a klikněte na „**Začít**“. Pokud se záložka jmenuje „**Přehled komunity**“, komunita je už zapnutá: nemusíte nic dělat.

   ![Snímek obrazovky zapnutí komunity Discordu](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Projděte průvodce Discordu**:
   - zapněte ověření e-mailem pro všechny členy;
   - zapněte filtr explicitního obsahu;
   - vyberte kanál s pravidly a kanál s oznámeními;
   - přijměte zásady pro komunitní servery.

4. **Klikněte na „Dokončit nastavení“.** Na vašem serveru se pak zobrazí odznak „Komunita“.

## <BotIcon name="Settings" />Zapnutí ochran RaidProtectu {#use}

Komunita je zapnutá? Nastavte teď ochrany, které ji potřebovaly, pomocí [příkazu `/settings`](../setup.md#settings):

- **[Uzavření soukromých zpráv](../features/dm-lock.mdx)**: <SettingsPath to={['Ochrana', 'Uzavření soukromých zpráv']} />, tlačítko „**Upravit**“.
- **[Režim raidu](../features/raid-mode.md#config)**: <SettingsPath to={['Příchody', 'Auto RaidMode']} />, tlačítko „**Nastavit**“.

Pokud vás rámeček vyzýval k zapnutí komunity, klikněte na „**Obnovit**“: po zapnutí komunity zmizí.

## Často kladené otázky {#faq}

### Zveřejní zapnutí komunity server Discord?

Ne. Discord to uvádí na stránce zapnutí: komunita váš server nezviditelní ve vyhledávání v Objevování serverů.

### Lze RaidProtect používat bez zapnutí komunity?

Ano. [Captcha](../features/captcha.md) funguje bez ní a [režim raidu](../features/raid-mode.md#action) také, pokud zvolíte jinou akci než „**Zablokovat pozvánky**“. [Uzavření soukromých zpráv](../features/dm-lock.mdx) naopak komunitu vyžaduje vždy.
