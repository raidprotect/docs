---
title: "Jak nahlásit zprávu nebo účet Discordu"
heading: "Jak nahlásit zprávu, účet nebo server Discordu"
sidebar_label: Nahlášení porušení Discordu
description: "Nahlaste zprávu, profil nebo server Discordu krok za krokem: kam kliknout, jaké důkazy uschovat a co se děje potom."
keywords: ["nahlásit Discordu", "kontaktovat Discord", "Trust and Safety", "obtěžování", "výhrůžky"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

Uživatel obtěžuje vaše členy, šíří nelegální obsah nebo zveřejňuje soukromé údaje? Ban chrání váš server, ale jeho účet jinde funguje dál. Nahlaste ho týmu **Trust & Safety** Discordu: pokud se porušení potvrdí, hrozí mu upozornění až smazání účtu.

## <BotIcon name="Warning" />Která porušení nahlásit? {#types-of-violations}

- **Nahlaste Discordu:** chování **škodlivé pro komunitu** (spam, propagace nelegálního obsahu…) a **závažné útoky na osobu** (doxxing, obtěžování).
- **Vyřešte bez Discordu:** u méně závažného chování uživatele na svém serveru **zabanujte** nebo ho v celém Discordu [zablokujte](https://support.discordapp.com/hc/cs/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9).
- **Pokud nejste moderátor serveru:** upozorněte také jeho moderátorský tým, který musí zasáhnout.

Pravidla Discordu popisují jeho [Zásady komunity](https://discord.com/guidelines). [Podmínky služby](https://discord.com/terms) jsou právnické a hůř se čtou.

## <BotIcon name="Report" />Nahlášení přímo v Discordu {#report-to-tns}

Je to nejrychlejší způsob: Discord dostane zprávu přímo, i s autorem a datem.

<Figure caption="Nahlášení se dělá z nabídky zprávy.">
  <ReportScene />
</Figure>

### Zpráva {#report-message}

1. Klikněte na zprávu **pravým tlačítkem**, na mobilu ji **dlouze stiskněte**.
2. Vyberte “**Nahlásit zprávu**”.
3. Vyberte porušení, na další obrazovce ho upřesněte a odešlete.

:::warning
**Nahlaste dřív, než smažete.** Smazanou zprávu už nahlásit nelze. Stejný účinek má ban autora spojený se smazáním jeho posledních zpráv.
:::

### Profil {#report-profile}

Porušuje pravidla přezdívka, avatar nebo bio? Otevřete profil, klikněte na **tři tečky** a pak na “**Nahlásit profil**”. Zaškrtněte, co vadí.

### Server {#report-server}

Na mobilu klepněte na **název serveru** a sjeďte k “**Nahlásit server**”. Pokud možnost nenajdete, nahlaste několik zpráv ze serveru: právě ty porušení dokládají.

## <BotIcon name="Search" />Uschování důkazů {#evidence}

<Anchor id="recover-evidences" />Uschovejte **odkaz** na každou zprávu, zejména při opakovaném chování nebo trestním oznámení: klikněte na zprávu pravým tlačítkem a pak na “**Kopírovat odkaz na zprávu**”. Zapište si také [ID](./id.mdx) účtu, které zůstává stejné, i když si uživatel změní přezdívku.

Samotný snímek obrazovky Discordu příliš nedokazuje, protože se snadno falšuje. Pro váš tým je ale užitečný.

:::danger
Při bezprostředním nebezpečí se nejdřív obraťte na tísňové služby své země. Discord je nemůže nahradit.
:::

## <BotIcon name="Info" />Nahlášení nelegálního obsahu v Evropské unii {#dsa}

Pokud žijete v Evropské unii, můžete nelegální obsah nahlásit také formulářem **[discord.com/report](https://discord.com/report)**. Žádá o odkaz na zprávu.

## <BotIcon name="Time" />Co bude potom? {#discord-response}

- **Vaše nahlášení je anonymní.** Discord dotyčné osobě neřekne, kdo ji nahlásil.
- **Doba závisí na závažnosti.** U evropského formuláře cílí Discord na 24 až 48 hodin u závažných případů a asi týden u ostatních.
- **Odpověď nedostanete vždy.** Discord může obsah smazat, účet upozornit nebo pozastavit, aniž by vám sdělil podrobnosti.
- **Neposílejte stejné nahlášení desetkrát:** duplicity zpomalují zpracování.

Mezitím chraňte svůj server: účet [zabanujte](../features/moderation.mdx#ban) a uchovejte záznam v [lozích](../features/logs.md).
