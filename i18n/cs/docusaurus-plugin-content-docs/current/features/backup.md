---
title: Zálohy
description: "Zálohy RaidProtectu uloží strukturu vašeho serveru Discord (kanály, role, oprávnění, nastavení, emoji) a po nájezdu nebo chybě ji obnoví na pár kliknutí."
---

**Záloha** uloží strukturu vašeho serveru v určitém okamžiku: kategorie, kanály, role, oprávnění kanálů, nastavení serveru, emoji, nálepky a zvuky. Po nájezdu, napadeném účtu někoho z týmu nebo omylu ji obnovíte z Discordu: RaidProtect znovu vytvoří, co chybí, nebo vrátí celý server do původního stavu.

## ⚙️ Otevření záloh {#open}

1. Použijte příkaz `/backup`, nebo [příkaz `/settings`](../setup.md#settings) a poté záložku „**Nástroje**“.
2. V `/settings` klikněte na „**Nastavit**“ vedle položky „**Zálohy**“.

Nabídka vypíše zálohy serveru a u každé její název, datum, počet kanálů a rolí, identifikátor (například `b_4J3`) a autora. Za názvem zálohy se zobrazí ikona, pokud se server od té doby změnil. Nabídka také ukazuje, [kdo může obnovovat](#access), a [historii obnov](#history).

Vytvoření, přejmenování a smazání zálohy vyžaduje oprávnění „**Administrátor**“.

## 💾 Vytvoření zálohy {#create}

1. V `/backup` klikněte na „**Vytvořit**“.
2. Zadejte název, nebo nechte pole prázdné, aby se záloha jmenovala „Záloha“: datum se vedle ní zobrazí vždy.

Záloha se uchovává, dokud ji nesmažete.

**Limity:** 1 záloha bez Premia, 5 s [Premiem](/cs/premium). Po dosažení limitu smažte zálohu, abyste mohli vytvořit další.

| Uloženo v záloze | Neukládá se |
| --- | --- |
| Kategorie a kanály s jejich oprávněními (overrides) | Zprávy |
| Role s oprávněními a pořadím | Členové a jejich role |
| Nastavení serveru (název, oznámení, systémové kanály…) | Vlastnictví serveru |
| Emoji, nálepky a zvuky | Soubory, které už Discord neuchovává |

RaidProtect obrázky nekopíruje: emoji, nálepka, zvuk nebo ikona serveru se vrátí, dokud Discord uchovává původní soubor. Jinak to uvede výsledek obnovy.

## 🔎 Detail zálohy {#card}

Kliknutím na „**Otevřít**“ vedle zálohy zobrazíte její datum, autora a obsah (kategorie, kanály, role).

Část „**Od této zálohy**“ spočítá, co se na serveru od té doby změnilo: vytvořené, smazané nebo upravené kanály a role, upravená nastavení serveru, změněné pořadí kanálů nebo rolí, upravené emoji, nálepky a zvuky.

Tři tlačítka:

- „**Obnovit**“ otevře [náhled obnovy](#restore).
- „**Přejmenovat**“ změní její název.
- „**Smazat**“ ji odstraní po potvrzení. Smazanou zálohu nelze získat zpět.

## ♻️ Obnova zálohy {#restore}

Obnova vždy začíná **náhledem**: RaidProtect porovná server se zálohou a vypíše, co udělá, aniž by cokoli změnil.

### Dva režimy {#modes}

| Režim | Co RaidProtect dělá |
| --- | --- |
| **Znovu vytvořit, co chybí** | Znovu vytvoří smazané kategorie, kanály, role, emoji, nálepky a zvuky. Nic se nemaže ani nepřejmenovává: co vzniklo od zálohy, zůstane. |
| **Nahradit server** | Srovná server se zálohou: znovu vytvoří, co chybí, vrátí do původního stavu, co se změnilo, smaže, co vzniklo později, a obnoví pořadí kanálů a rolí. Vrátí se i ikona, banner a obrázky serveru. |

Pro nahrazení serveru potvrďte opsáním jeho názvu.

:::danger
Nahrazení nelze vrátit. Smazaný kanál přijde o své zprávy a smazaná role se odebere jejím členům.
:::

### Obnova jen části {#partial}

V náhledu nabídka „**Prvky**“ omezí obnovu na role, kanály a kategorie, které vyberete. Kanál si vezme s sebou svou kategorii. Zbytek serveru se nedotkne.

Emoji, nálepky, zvuky a obrázky serveru se vrátí jen při úplné obnově.

### Na co náhled upozorní {#blocked}

Než cokoli spustíte, náhled uvede, co nepůjde udělat:

- roli umístěnou nad rolí RaidProtectu nelze znovu vytvořit, upravit ani smazat. Posuňte roli RaidProtectu výš a klikněte na „**Aktualizovat**“;
- roli umístěnou nad vaší nejvyšší rolí nemůžete znovu vytvořit, upravit ani smazat. Může to udělat vlastník serveru nebo člen umístěný výš;
- role RaidProtectu si ponechají svá současná oprávnění a nikdy se nesmažou;
- role bota, integrace nebo boostů se znovu nevytvoří: vytváří ji jen Discord;
- komunitní server si vždy ponechá kanál s pravidly a kanál s aktualizacemi;
- RaidProtect nedá oprávnění, které sám nemá, a neodebere oprávnění, které nemá;
- pokud kanály v overrides nastavují oprávnění „**Spravovat oprávnění**“, potřebuje RaidProtect oprávnění „**Administrátor**“: Discord to dovolí jen administrátorovi. Přidělte ho roli RaidProtectu v Nastavení serveru > Role a pak spusťte náhled znovu.

Náhled také upozorní, když znovu vytvořená nebo upravená role dostane nebezpečná oprávnění, a hlavně když je dostanou **všichni členové serveru** (@everyone). Pokračujte, jen pokud víte, odkud tato oprávnění pocházejí.

Upozorní také, když bude znovu vytvořený kanál prázdný, a která nastavení RaidProtectu budou následovat znovu vytvořené prvky.

### Nastavení RaidProtectu následují {#rewire}

Když se znovu vytvoří kanál nebo role, které RaidProtect používá, nastavení, jež na ně odkazovalo, přejde na nově vytvořenou verzi: role jailu nebo mute v [sankcích](./sanctions.mdx), kanály [logů](./logs.md), kanál a role [captchy](./captcha.md), role a kanály ignorované [anti-spamem](./anti-spam.mdx) a [automodem](./automod.md) a další. Výsledek uvede, kolik nastavení následovalo.

Pokud kanál captchy zmizel, captcha se vypnula: zapněte ji znovu v `/settings`.

### Během obnovy {#progress}

RaidProtect provádí zhruba jednu změnu za sekundu, krok za krokem: role, kategorie a kanály, oprávnění kanálů, pořadí, nastavení serveru a nakonec emoji, nálepky a zvuky. Obnova pokračuje, i když zprávu zavřete. Souhrn dorazí do zprávy (nejpozději za 14 minut) a do [logů serveru](./logs.md).

- „**Zrušit obnovu**“ ji zastaví. Co už je hotové, zůstane.
- Na serveru probíhá vždy jen jedna obnova.
- Obnovy procházejí společnou frontou, v níž mají přednost servery Premium.
- Bez Premia jedna obnova za 10 minut. S [Premiem](/cs/premium) bez čekání.

Pokud Discord odmítne několik změn po sobě (například odebrané oprávnění RaidProtectu), obnova se zastaví. Výsledek uvede selhání a jejich důvod: opravte, co brání, a znovu spusťte náhled, abyste našli zbytek.

## 🔐 Kdo může obnovovat {#access}

Obnova znovu vytváří, upravuje nebo maže kanály a role. Ve výchozím stavu ji může spustit **jen vlastník serveru**.

Vlastník ji může otevřít administrátorům v „**Kdo může obnovovat**“ v `/backup`:

| Volba | Kdo obnovuje |
| --- | --- |
| **Jen vlastník** | Nikdo kromě vlastníka. Výchozí nastavení. |
| **Administrátoři po ověření** | Vlastník a administrátoři, kteří se před každou obnovou ověří. Doporučeno při otevření obnovy. |
| **Administrátoři** | Vlastník a administrátoři, bez dalšího ověření. |

:::tip
Napadený administrátorský účet by mohl server nahradit zálohou. Ověření před obnovou tomu brání.
:::

Na serveru, který používá [Authentication Manager](./authentication-manager.mdx) (alespoň jedna aktivní chráněná role), obnova vyžaduje ověření vaším profilem: PIN, OTP nebo passkey. Svůj profil vytvořte nebo do něj přidejte metodu pomocí [`/auth-profile`](./authentication-manager.mdx#auth-profile).

## 📜 Historie obnov {#history}

Tlačítko „**Historie**“ v `/backup` ukáže posledních 10 obnov serveru od nejnovější po nejstarší: použitou zálohu a režim, počet provedených změn a selhání, kdo obnovu spustil a kdy.

Každá obnova má identifikátor (například `r_8KQ2ZD`), který je uveden v důvodu změn v protokolu auditu Discordu.

[Logy serveru](./logs.md) zaznamenávají každou vytvořenou, smazanou nebo obnovenou zálohu.
