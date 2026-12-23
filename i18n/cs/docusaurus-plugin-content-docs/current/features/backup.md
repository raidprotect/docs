---
title: Zálohy
description: "Zálohujte svůj server Discord s RaidProtectem (kanály, role, oprávnění, nastavení, emoji), obnovte ho po nájezdu a vraťte změny jednoho člena na pár kliknutí."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Nájezd, napadený účet někoho z týmu nebo chybný krok? S `/backup` vrátíte server do původního stavu, aniž byste všechno dělali znovu ručně.

| Vaše situace | Co udělat |
| --- | --- |
| Člen všechno rozbil, nebo byl omylem smazán kanál | [Vrátit změny](#undo): vrátí se jen ty, které si vyberete. |
| Zasažen je celý server | [Obnovit zálohu](#restore): server se vrátí do stavu z určitého dne. |
| Chystáte velkou změnu | [Vytvořte zálohu](#create), než začnete. |

## ❓ Jak to funguje? {#working}

RaidProtect pro vás uchovává dvě věci:

- **Stav serveru** před 2 dny: je to [automatická záloha](#automatic). Začíná vaším prvním `/backup`.
- **Každou změnu provedenou od té doby**, s autorem a datem: díky tomu můžete [vracet změny](#undo). Není třeba nic zapínat.

Můžete přidat vlastní zálohy. RaidProtect nikdy nic neobnovuje sám: **náhled** ukáže, co se změní, a nic se nehne, dokud nepotvrdíte.

Všechno probíhá v `/backup` nebo v `/settings` > Nástroje > Zálohy. Klikejte na tlačítka a vyzkoušejte si to:

<Settings start="backup" />

## 💾 Vytvoření zálohy {#create}

1. V `/backup` klikněte na „**Vytvořit**“.
2. Zadejte název a odešlete.

Uchovává se, dokud ji nesmažete. Máte nárok na **1 zálohu**, nebo na **5** s <PremiumTag />

| Uloženo | Neuloženo |
| --- | --- |
| Kategorie, kanály a jejich oprávnění | Zprávy |
| Role, jejich oprávnění a pořadí | Členové a jejich role |
| Nastavení serveru | |
| Emoji, nálepky a zvuky | |

### Podrobnosti zálohy {#card}

Klikněte na „**Otevřít**“ a uvidíte, co záloha obsahuje a co se na serveru od té doby změnilo. Nabídka „**…**“ umožňuje zálohu přejmenovat nebo smazat.

## 🕒 Automatická záloha {#automatic}

Je jedna na server. Posouvá se každý den, abyste měli vždy po ruce čerstvý stav, i když jste nikdy žádnou zálohu nevytvořili.

**Otevřete `/backup` jednou už teď**: tím se spustí.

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

## ⏪ Vrácení změn {#undo}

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

Všechno, co od té doby změnil, je už zaškrtnuté: stačí zkontrolovat náhled.

### Filtry {#undo-filters}

Tři filtry se kombinují. Pro přesné období klikněte na „**Vybrat data…**“ a jednoduše napište `14/12 18:00` nebo `2026-12-14 18:00`.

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
Znovu vytvořený kanál se vrátí **bez zpráv**. Znovu vytvořený webhook změní adresu: starou nahraďte všude, kde jste ji používali.
:::

<details>
<summary>Zaškrtnutá změna v náhledu chybí?</summary>

Náhled říká, kolik změn zůstalo stranou a proč:

- server je už jako předtím;
- upravený kanál nebo role už neexistuje: zaškrtněte také jeho smazání, abyste ho získali zpět;
- role je nad rolí RaidProtectu: zvyšte roli RaidProtectu a klikněte na „**Obnovit**“;
- chybí informace, aby se změna dala vrátit.

</details>

<details>
<summary>Seznam změn je prázdný?</summary>

RaidProtect čte změny z protokolu auditu Discordu: potřebuje oprávnění „**Zobrazit protokol auditu**“. Nemusíte zapínat [logy](./logs.md).

</details>

## ♻️ Obnovení zálohy {#restore}

1. V `/backup` klikněte na „**Otevřít**“ vedle zálohy a poté na „**Obnovit**“.
2. Vyberte [režim](#modes).
3. Přečtěte si náhled a potvrďte.

<Settings start="backupRestore" />

### Jaký režim zvolit? {#modes}

| Režim | Vytvoří, co chybí | Vrátí, co se změnilo | Smaže, co je nové |
| --- | :---: | :---: | :---: |
| **Znovu vytvořit, co chybí** | ✅ | ❌ | ❌ |
| **Znovu vytvořit a obnovit** | ✅ | ✅ | ❌ |
| **Nahradit server** | ✅ | ✅ | ✅ |

Když si nejste jistí, zůstaňte u „**Znovu vytvořit a obnovit**“: nic se nemaže.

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
| Jde o roli bota nebo boostů | Nic: jen Discord ji může znovu vytvořit. |

RaidProtect nikdy nemaže vlastní role, ani kanál s pravidly a kanál s aktualitami komunitního serveru.

</details>

<details>
<summary>Náhled mluví o nebezpečných oprávněních?</summary>

Role dostane citlivá oprávnění, někdy dokonce **všichni členové serveru** (@everyone). Pokračujte, jen pokud víte, odkud pocházejí.

</details>

<details>
<summary>Emoji nebo obrázek se nevrátil?</summary>

RaidProtect obrázky nekopíruje. Vrátí se, dokud Discord uchovává původní soubor. Jinak vám to řekne výsledek.

</details>

## ⏳ Během operace {#progress}

RaidProtect provádí změny jednu po druhé. Zprávu můžete zavřít: všechno pokračuje a souhrn dorazí do [logů RaidProtectu](./moderation.mdx#logs). Můžete také zrušit, ale co už je hotové, zůstane.

<details>
<summary>Proč to nezačne hned?</summary>

Na serveru běží vždy jen jedna operace a fronta je sdílená mezi všemi servery. Server, který už za hodinu provedl hodně změn, také chvíli čeká: obrazovka uvádí čas startu a všechno se spustí bez vás. Servery [Premium](/cs/premium) předbíhají ostatní a jsou rychlejší.

</details>

<details>
<summary>Ve výsledku jsou selhání?</summary>

Výsledek uvádí důvod každého selhání. Opravte, co brání, a znovu spusťte náhled: ukáže jen to, co zbývá udělat.

</details>

### Vaše nastavení RaidProtectu se přizpůsobí {#rewire}

Smazaný a znovu vytvořený kanál logů nebo role jailu? RaidProtect použije novou verzi, bez ničeho k nastavování. Jediná výjimka: pokud kanál [captchy](./captcha.md) zmizel, zapněte captchu znovu v `/settings`.

## 🔐 Kdo může obnovovat? {#access}

Ve výchozím stavu může obnovovat, vracet změny nebo mazat zálohu **jen vlastník serveru**. Může to povolit všem správcům v `/backup` > „**Kdo může obnovovat**“.

Správci mohou zálohu vždy vytvořit a vidět seznam změn.

:::warning
Napadený účet správce by mohl nahradit celý server. Obnovu otevřete, jen pokud důvěřujete každému správci.
:::

## 📜 Historie {#history}

Tlačítko „**Historie**“ v `/backup` ukazuje posledních 10 obnov a vrácení změn: kdo, kdy a výsledek. [Logy serveru](./logs.md) zaznamenávají také každou vytvořenou nebo smazanou zálohu.
