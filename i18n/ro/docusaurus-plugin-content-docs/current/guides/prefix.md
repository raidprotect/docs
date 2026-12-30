---
title: "Comenzi cu prefix pe Discord"
sidebar_label: Comenzi prin mesaje
description: "Scrie ?ban sau ?mute într-un canal Discord: activează comenzile cu prefix RaidProtect, alege prefixul și configurează permisiunile."
keywords: ["semnul exclamării", "fără slash", "comenzi vechi", "prefix"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Preferi să scrii `?ban` într-un canal în loc să completezi o comandă slash? RaidProtect acceptă și comenzile cu prefix pe Discord, numite **comenzi prin mesaje** în setările lui.

<Anchor id="disabled" />Implicit, sunt dezactivate și funcționează doar comenzile slash (`/`). Acestea rămân disponibile chiar și cu un prefix.

## <BotIcon name="Settings" />Alege prefixul {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. În fila „**General**”, apasă „**Modifică**” lângă „**Comenzi prin mesaje**”.
3. Alege un prefix din listă (`?`, `!`, `>` sau `$`) sau scrie-l pe al tău în „**Prefix personalizat**” (cel mult trei caractere, are prioritate față de listă).
4. Bifează „**Ștergere la invocare**” dacă vrei ca RaidProtect să șteargă mesajul care conține comanda imediat ce l-a citit.

Ca să oprești comenzile prin mesaje, alege „**Dezactivat**” în aceeași listă.

<SettingsModal name="prefix" />

:::tip
Evită un prefix deja folosit de alt bot de pe serverul tău: comenzile lor ar intra în conflict.
:::

## <BotIcon name="SupportsCommand" />Comenzi disponibile cu un prefix {#activated}

Tabelul folosește prefixul `?`: înlocuiește-l cu al tău. [Regulile de scriere](../commands.mdx#prefix) (ordinea opțiunilor, durata, motivul) se găsesc în lista comenzilor.

| Comandă | Alte nume |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Aplică permisiunile comenzilor {#permissions}

În Discord, **Setări server → Integrări → RaidProtect** îți permite să autorizezi sau să interzici fiecare comandă pe rol, membru sau canal. Dar Discord aplică aceste permisiuni doar comenzilor slash.

O opțiune RaidProtect le extinde la comenzile prin mesaje și la sancțiunile din meniul „**Sancționează**” (clic dreapta pe un membru):

<SettingsPath to={['General', 'Permisiuni']} />

Apasă „**Modifică**”, apoi bifează „**Aplică permisiunile integrărilor**”.

<SettingsModal name="permissions" />

Un membru care are voie să folosească `/ban` va putea atunci să dea ban din meniul „**Sancționează**”, iar un membru căruia `/ban` îi este interzis nu va mai putea folosi `?ban`. Opțiunea este dezactivată implicit.

:::warning
Meniul **Integrări** din Discord este disponibil doar în aplicația pentru PC și pe Web, nu pe mobil.
:::

## Întrebări frecvente {#faq}

### Cum scriu o comandă cu prefix pe Discord?

Scrie prefixul, numele comenzii, apoi opțiunile ei în ordine, fără numele lor. De exemplu, `?warn @membru ai încălcat din nou regula 3 a serverului`: tot ce urmează după membru devine motivul.

### Care este diferența dintre o comandă slash și o comandă cu prefix?

Cu o comandă slash, Discord îți propune fiecare opțiune într-o interfață: nu ai nimic de memorat. O comandă cu prefix se scrie într-un mesaj obișnuit: trebuie să știi sintaxa, dar este mai rapidă de la tastatură.

### Merg toate comenzile RaidProtect cu un prefix?

Nu, doar cele din [tabelul de mai sus](#activated). Celelalte, precum `/sanctions`, `/modview`, `/snipe` sau `/audit`, se folosesc doar cu slash.
