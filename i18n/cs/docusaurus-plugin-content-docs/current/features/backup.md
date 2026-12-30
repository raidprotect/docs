---
title: "Záloha Discord serveru: vytvoření a obnova"
heading: "Zálohy: obnovte server po problému"
sidebar_label: Zálohy
description: "Zálohujte svůj server Discord s RaidProtectem (kanály, role, oprávnění, nastavení, emoji), obnovte ho po nájezdu a vraťte změny jednoho člena na pár kliknutí."
keywords: ["backup", "obnovit server", "obnovit smazaný kanál", "smazané kanály", "nuke", "zničený server", "zlý moderátor", "kopie serveru", "vrátit změny"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Raid, [napadený účet týmu](/learn/hacked-account) nebo omyl? Se zálohou RaidProtectu vrátíte svůj Discord server do původního stavu, aniž byste museli všechno předělávat ručně.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**K čemu to je:** získat zpět kanály, role a jejich oprávnění po raidu nebo po chybě.
- <BotIcon name="Time" />**Výchozí stav:** automatická záloha vám umožní vrátit se o 2 dny. Začne fungovat prvním `/backup`.
- <BotIcon name="Settings" />**Kde ji najít:** `/backup`, nebo <SettingsPath to={['Nástroje', 'Zálohy']} />

</InBrief>

| Vaše situace | Co udělat |
| --- | --- |
| Člen [všechno rozbil](/learn/discord-nuke), nebo byl omylem smazán kanál | [Vrátit změny](#undo): zruší se jen ty změny, které vyberete. |
| Postižený je celý server | [Obnovit zálohu](#restore): server se vrátí do stavu z konkrétního dne. |
| Chystáte velkou změnu | [Vytvořte zálohu](#create), než začnete. |

## <BotIcon name="Info" />Jak to funguje? {#working}

RaidProtect pro vás uchovává dvě věci:

- **Stav serveru** před 2 dnů: je to [automatická záloha](#automatic). Začne fungovat prvním `/backup`.
- **Každou změnu od té doby** s jejím autorem a datem: díky tomu můžete [vrátit změny](#undo). Nic se nemusí zapínat.

Můžete přidat vlastní zálohy. RaidProtect nikdy nic neobnovuje sám: **náhled** ukáže, co se změní, a nic se nepohne, dokud to nepotvrdíte.

<Command name="/backup" />

Všechno se děje v tomto příkazu. Kliknutím na tlačítka si ho vyzkoušejte:

<Settings start="backup" />

## <BotIcon name="Backup" />Vytvoření zálohy {#create}

1. V `/backup` klikněte na „**Vytvořit**“.
2. Zadejte název a odešlete.

Uchovává se, dokud ji nesmažete. Máte nárok na **1 zálohu**, nebo na **5** s <PremiumTag />.

| Uloženo | Neuloženo |
| --- | --- |
| Kategorie, kanály a jejich oprávnění | Zprávy |
| Role, jejich oprávnění a pořadí | Členové a jejich role |
| Nastavení serveru | |
| Emoji, nálepky a zvuky | |

### Podrobnosti zálohy {#card}

Klikněte na „**Otevřít**“ a uvidíte, co záloha obsahuje a co se na serveru od té doby změnilo. Nabídka „**…**“ umožňuje zálohu přejmenovat nebo smazat.

## <BotIcon name="Time" />Automatická záloha {#automatic}

Je jedna na server. Posouvá se každý den, abyste měli vždy po ruce čerstvý stav, i když jste nikdy žádnou zálohu nevytvořili.

**Otevřete `/backup` hned teď jednou**: tím se spustí.

| | Bez Premium | <PremiumTag /> |
| --- | --- | --- |
| Můžete se vrátit až | 2 dny | 30 dní |

- Nepočítá se do vašeho limitu záloh.
- Pokud je RaidProtect během nájezdu vyhozen, po novém pozvání ji najdete zpět. Funguje to jen tehdy, když už byl `/backup` jednou otevřen.
- I když ji poprvé otevřete až po nájezdu, ukáže server před změnami z posledních 2 dnů (30 s Premiem).

<details>
<summary>Proč nabídka ukazuje „Připravuje se“?</summary>

RaidProtect načítá váš server, hned po prvním otevření `/backup`. Chvíli počkejte a pak nabídku otevřete znovu.

</details>

## <BotIcon name="Rollback" />Vrácení změn {#undo}

Vrácení změn vrátí **jen ty změny, které si vyberete**. Zbytek serveru se nehne.

1. V `/backup` otevřete „**Automatická záloha**“.
2. Podle potřeby filtrujte podle člena, období nebo typu a klikněte na „**Zobrazit změny**“.
3. Zaškrtněte změny, které se mají vrátit. S filtrem jsou už zaškrtnuté.
4. Klikněte na „**Zobrazit náhled**“ a zkontrolujte, co se změní.
5. Klikněte na „**Vrátit změny**“.

<Settings start="backupAuto" />

### Po napadení účtu {#undo-member}

1. **Odeberte členovi oprávnění, nebo ho zabanujte.** Jinak může začít znovu, zatímco RaidProtect opravuje.
2. V „**Filtrovat podle člena**“ vyberte jeho účet.
3. V „**Filtrovat podle období**“ uveďte, kdy všechno začalo.

Všechno, co od té doby změnil, je už zaškrtnuté: zbývá jen zkontrolovat náhled.

### Filtry {#undo-filters}

Tři filtry se kombinují. Pro přesné období klikněte na „**Vybrat data…**“ a napište například `14/12 18:00` nebo `2026-12-14 18:00`.

Jedno vrácení změn vrátí **nejvýše 500 změn**. Pokud je jich víc, spusťte druhé, nebo [obnovte zálohu](#restore).

### Co se dá vrátit {#undo-kinds}

| Dá se vrátit | Nedá se vrátit |
| --- | --- |
| Vytvořené, smazané nebo upravené kanály, kategorie a role | Smazané zprávy |
| Nastavení serveru | Vyhození nebo zabanovaní členové |
| Emoji, nálepky, zvuky, webhooky a události | Odebraní boti a integrace |
| Role přidané nebo odebrané členovi, přezdívky | Smazané pozvánky, vlákna a pravidla AutoMod |
| Přidaní boti, pozvánky, vlákna a pravidla AutoMod | |

:::warning
Znovu vytvořený kanál se vrátí **bez zpráv**. Znovu vytvořený [webhook](/learn/discord-webhook) změní adresu: starou nahraďte všude, kde jste ji používali.
:::

<details>
<summary>Zaškrtnutá změna v náhledu chybí?</summary>

Náhled uvádí, kolik změn se vynechává a proč:

- server je už ve stavu jako dřív;
- upravený kanál nebo role už neexistuje: zaškrtněte také jeho smazání, abyste ho získali zpět;
- role je nad rolí RaidProtectu: posuňte roli RaidProtectu výš a klikněte na „**Aktualizovat**“;
- chybí informace, aby se změna dala vrátit.

</details>

<details>
<summary>Seznam změn je prázdný?</summary>

RaidProtect čte změny v protokolu auditu Discordu: potřebuje oprávnění „**Zobrazit protokol auditu**“. [Logy](./logs.md) zapínat nemusíte.

</details>

## <BotIcon name="Refresh" />Obnova zálohy {#restore}

1. V `/backup` klikněte na „**Otevřít**“ vedle zálohy a poté na „**Obnovit**“.
2. Vyberte [režim](#modes).
3. Přečtěte si náhled a potvrďte.

<Settings start="backupRestore" />

### Jaký režim zvolit? {#modes}

| Režim | Vytvoří, co chybí | Vrátí, co se změnilo | Smaže, co je nové |
| --- | :---: | :---: | :---: |
| **Znovu vytvořit, co chybí** | Ano | Ne | Ne |
| **Znovu vytvořit a obnovit** | Ano | Ano | Ne |
| **Nahradit server** | Ano | Ano | Ano |

Máte-li pochybnosti, ponechte „**Znovu vytvořit a obnovit**“: nic se nesmaže.

:::danger
„**Nahradit server**“ nejde vrátit. Smazaný kanál přijde o zprávy a smazaná role se členům odebere. RaidProtect proto před začátkem chce, abyste přepsali název serveru.
:::

### Obnovit jen část {#partial}

V náhledu nabídka „**Položky**“ umožňuje vybrat jen některé role, kanály nebo kategorie. Emoji, nálepky, zvuky a obrázky serveru se vrátí jen při úplné obnově.

<details>
<summary>Náhled říká, že položku nejde obnovit?</summary>

| Co brání | Co udělat |
| --- | --- |
| Role je nad rolí RaidProtectu | Zvyšte roli RaidProtectu a klikněte na „**Obnovit**“. |
| Role je nad vaší | Požádejte vlastníka, nebo člena umístěného výš. |
| RaidProtect nemá oprávnění, které má znovu přidělit | Dejte ho roli RaidProtectu. |
| Kanál nastavuje „**Spravovat oprávnění**“ | Dejte RaidProtectu oprávnění „**Administrátor**“: Discord to vyžaduje. |
| Jde o roli bota nebo boostů | Nic: znovu ji může vytvořit jen Discord. |

RaidProtect nikdy nemaže vlastní role, ani kanál s pravidly a kanál s aktualitami komunitního serveru.

</details>

<details>
<summary>Náhled mluví o nebezpečných oprávněních?</summary>

Role dostane citlivá oprávnění, někdy dokonce **všichni členové serveru** (`@everyone`). Pokračujte, jen pokud víte, odkud pocházejí.

</details>

<details>
<summary>Emoji nebo obrázek se nevrátil?</summary>

RaidProtect obrázky nekopíruje. Vrátí se, dokud Discord uchovává původní soubor. Jinak vám to řekne výsledek.

</details>

## <BotIcon name="Activity" />Během operace {#progress}

RaidProtect provádí změny jednu po druhé. Zprávu můžete zavřít: všechno pokračuje a shrnutí dorazí do [logů RaidProtectu](./moderation.mdx#logs). Operaci můžete také zrušit, ale co už je hotové, zůstane.

<details>
<summary>Proč to nezačne hned?</summary>

Na serveru běží vždy jen jedna operace a fronta je sdílená všemi servery. Server, který udělal za hodinu už hodně změn, také chvíli počká: obrazovka uvádí čas zahájení a všechno se spustí i bez vás. Servery [Premium](/premium) jdou před ostatními a jsou rychlejší.

</details>

<details>
<summary>Ve výsledku jsou selhání?</summary>

Výsledek uvádí důvod každého selhání. Opravte, co brání, a znovu spusťte náhled: ukáže jen to, co zbývá udělat.

</details>

### Vaše nastavení RaidProtectu se přizpůsobí {#rewire}

Smazali jste a znovu vytvořili kanál logů nebo roli jailu? RaidProtect použije novou verzi, nic nemusíte nastavovat. Jediná výjimka: pokud zmizel kanál [captchy](./captcha.md), zapněte captchu znovu v `/settings`.

## <BotIcon name="Key" />Kdo může obnovovat? {#access}

Ve výchozím stavu může obnovovat, vracet změny nebo mazat zálohu **jen vlastník serveru**. Může to povolit všem správcům v `/backup` > „**Kdo může obnovovat**“.

Správci mohou zálohu vždy vytvořit a vidět seznam změn.

:::warning
Napadený účet správce by mohl nahradit celý server. Obnovu otevřete, jen pokud důvěřujete každému správci.
:::

## <BotIcon name="AuditLogs" />Historie {#history}

Tlačítko „**Historie**“ v `/backup` ukáže posledních 10 obnov a vrácení změn: kdo, kdy a s jakým výsledkem. [Logy serveru](./logs.md) zaznamenávají také každou vytvořenou nebo smazanou zálohu.

## Často kladené otázky {#faq}

### Jak získat zpět smazaný kanál na Discordu?

Zadejte `/backup` a otevřete „**Automatická záloha**“. Klikněte na „**Zobrazit změny**“, zaškrtněte smazání kanálu, zkontrolujte náhled a klikněte na „**Vrátit změny**“. Kanál se znovu vytvoří s oprávněními, ale bez zpráv. Vrátit se můžete o 2 dny, s [Premiem](/premium) o 30. Ve výchozím stavu to může udělat [jen vlastník serveru](#access).

### Dají se získat zprávy smazaného kanálu na Discordu?

Ne. Záloha obsahuje kanály, role, oprávnění a nastavení serveru, nikdy zprávy. Znovu vytvořený kanál se vrátí prázdný.

### Jak vytvořit zálohu Discord serveru?

Zadejte `/backup`, klikněte na „**Vytvořit**“, pojmenujte zálohu a odešlete. Uchovává se, dokud ji nesmažete. RaidProtect navíc každý den aktualizuje automatickou zálohu, jakmile jste jednou otevřeli `/backup`.

### Co dělat, když byl napaden účet člena týmu?

Nejdřív členovi odeberte oprávnění, nebo ho zabanujte. V `/backup` pak otevřete „**Automatická záloha**“ a vyfiltrujte změny podle tohoto člena: můžete [vrátit všechno, co změnil](#undo-member), aniž byste se dotkli zbytku serveru.

### Je záloha serveru zdarma?

Ano. Máte nárok na 1 zálohu vytvořenou vámi navíc k automatické záloze, která sahá 2 dny zpět. S [Premiem](/premium) získáte 5 záloh a 30 dní a vaše operace jdou ve frontě před ostatními.
