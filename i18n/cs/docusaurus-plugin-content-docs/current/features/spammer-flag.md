---
title: "Spamerské účty na Discordu: blokace při příchodu"
heading: "Blokování účtů označených Discordem"
sidebar_label: Účty označené Discordem
description: "Dejte do karantény, vyhoďte nebo zabanujte účty, které Discord označil jako spammery, hned při příchodu na váš Discord server."
keywords: ["podezřelý účet", "spamer", "odznak spamera", "nahlášený účet"]
---

Discord některé účty označí jako spammery, ale nechá je vstupovat na servery. Funkce **Účty označené Discordem** umožňuje RaidProtectu těmto účtům uložit sankci: při jejich příchodu a hned, jakmile je označen člen, který už na serveru je.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**K čemu to je:** odstranit spamerské účty, které už Discord zná, dřív než obtěžují vaše členy.
- <BotIcon name="Sanctions" />**Ve výchozím stavu:** po zapnutí funkce je označený účet dán do karantény.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Příchody', 'Účty označené Discordem']} />

</InBrief>

## <BotIcon name="Warning" />Jak RaidProtect označené účty pozná? {#working}

Označení na těchto účtech umísťuje sám Discord. RaidProtect čte označení, která Discord zpřístupňuje, bez dalších požadavků. Existují dvě a pro každé zvolíte sankci:

| Označení | Co to je | Doba |
|---|---|---|
| „**Účet označený jako spammer**“ | Discord skrývá zprávy účtu za varování. | Označení trvá, dokud ho Discord neodebere. |
| „**Neobvyklá aktivita v soukromých zprávách**“ | Účet hromadně rozesílá soukromé zprávy. | Discord ho odebere sám, často během několika hodin. |

<ExperimentCard title="Neobvyklá aktivita v soukromých zprávách">

Toto označení je experiment, dostupný jen v beta verzi RaidProtectu.

</ExperimentCard>

## <BotIcon name="Settings" />Nastavení sankcí {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete kartu „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Účty označené Discordem**“.
4. Funkci zapněte a poté vyberte sankci pro každé označení.

Bez Premium zůstane obrazovka k nahlédnutí, ale žádná sankce se neuplatní.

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

### Potřebná oprávnění {#permissions}

Role RaidProtectu musí být **nad** nejvyšší rolí člena a RaidProtect musí mít oprávnění odpovídající sankci. Jinak se sankce neuplatní.

| Sankce | Oprávnění RaidProtectu |
|---|---|
| Karanténa | „**Spravovat role**“ |
| Vyhození | „**Vyhodit členy**“ |
| Ban | „**Zabanovat členy**“ |

## Často kladené otázky {#faq}

### Jak zablokovat spamerské účty na Discordu?

S [Premium](/premium) serverem zapněte „**Účty označené Discordem**“ v záložce „**Příchody**“ v `/settings` a zvolte karanténu, vyhození nebo ban. Sankce se uplatní hned při příchodu účtu. Pro členy, kteří spamují, aniž by je Discord označil, použijte [anti-spam](./anti-spam.mdx).

### Proč Discord označí účet jako spammera?

Rozhoduje o tom Discord, ne RaidProtect. U účtu označeného jako spammer jsou jeho zprávy skryté za varováním. Označení „**Neobvyklá aktivita v soukromých zprávách**“ cílí na účty, které hromadně posílají soukromé zprávy.

### Může RaidProtect odebrat označení spamu?

Ne, odebrat ho může jen Discord. RaidProtect karanténu zruší, když označení zmizí.

### Proč označený člen není sankcionován?

Ověřte, že je funkce zapnutá, server je Premium, sankce není „**Nic nedělat**“ a člen není bot ani člen týmu. Role RaidProtectu musí být také nad jeho rolí.

### Člen je v karanténě, jak ho propustit?

Ne příkazem `/unjail`: karanténa končí, když Discord označení odebere. Pokud si myslíte, že jde o omyl, funkci vypněte nebo přepněte sankci daného označení na „**Nic nedělat**“.

### Co se stane, když server přijde o Premium?

Žádné sankce se už neuplatňují a probíhající karantény se zruší při další zprávě nebo další aktualizaci člena.
