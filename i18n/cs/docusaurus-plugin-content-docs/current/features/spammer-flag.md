---
title: Účty označené Discordem
description: "RaidProtect sankcionuje účty, které Discord označí jako spammery nebo s neobvyklou aktivitou v soukromých zprávách: karanténa, vyhození nebo ban hned po příchodu účtu."
---

Discord některé účty označuje jako spammery, ale nechává je vstupovat na servery. Funkce **Účty označené Discordem** v RaidProtectu, vyhrazená serverům [Premium](/cs/premium), na tyto účty uplatní sankci: při příchodu a také hned, jakmile je označen člen, který už na serveru je.

<PremiumCard only />

## ❓ Jak to funguje {#working}

RaidProtect čte označení, která Discord zpřístupňuje, bez dalšího dotazu. Existují dvě označení, každé s vlastní sankcí:

| Označení | Co to je | Doba |
|---|---|---|
| „**Účet označený jako spammer**“ | Discord skrývá zprávy účtu za varování. | Označení trvá, dokud ho Discord neodebere. |
| „**Neobvyklá aktivita v soukromých zprávách**“ | Účet hromadně rozesílá soukromé zprávy. | Discord ho odebere sám, často během několika hodin. |

:::info Jen beta
Označení „**Neobvyklá aktivita v soukromých zprávách**“ je dostupné jen v betě RaidProtectu.
:::

## 🛠️ Nastavení {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete kartu „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Účty označené Discordem**“.
4. Funkci zapněte a poté vyberte sankci pro každé označení.

Zasahovat proti označeným účtům mohou jen servery Premium: bez Premium lze obrazovku prohlížet, ale žádná sankce se neuplatní.

### Sankce {#actions}

| Sankce | Účinek |
|---|---|
| „**Nic nedělat**“ | Označení se ignoruje. |
| „**Karanténa**“, výchozí | Člen dostane [roli jailu](./sanctions.mdx#jail). Karanténa skončí, když Discord označení odebere. |
| „**Vyhození**“ | Člen je vyhozen a při návratu znovu, pokud je stále označený. |
| „**Ban**“ | Trvalý u označení spammera; u aktivity v soukromých zprávách do konce označení. |

- **Karanténa vyžaduje nastavenou roli jailu** na kartě „**Moderace**“ > „**Sankce**“. Bez ní ji RaidProtect odmítne zapnout a řekne vám to.
- **`/unjail` karanténu neukončí**: končí, když Discord označení odebere, nebo když funkci vypnete.
- **Dvě označení současně**: uplatní se přísnější ze dvou sankcí.

Sankce se objeví v [`/sanctions`](./sanctions.mdx#search) s moderátorem „**Označení Discordu**“.

### Koho se to nikdy netýká {#exempt}

- **boti**;
- **tým**: členové s oprávněním „**Spravovat server**“ nebo „**Spravovat zprávy**“ (administrátoři jsou také pokryti).

Role RaidProtectu musí být **nad** nejvyšší rolí člena a RaidProtect musí mít odpovídající oprávnění („**Spravovat role**“, „**Vyhodit členy**“ nebo „**Zabanovat členy**“). Jinak se sankce neuplatní.

## Často kladené otázky {#faq}

### Proč označený člen není sankcionován?

Ověřte, že je funkce zapnutá, server je Premium, sankce není „**Nic nedělat**“ a člen není bot ani člen týmu. Role RaidProtectu musí být také nad jeho rolí.

### Člen je v karanténě, jak ho propustit?

Ne příkazem `/unjail`: karanténa končí, když Discord označení odebere. Pokud si myslíte, že jde o omyl, funkci vypněte nebo přepněte sankci daného označení na „**Nic nedělat**“.

### Co se stane, když server přijde o Premium?

Žádné sankce se už neuplatňují a probíhající karantény se zruší při další zprávě nebo další aktualizaci člena.
