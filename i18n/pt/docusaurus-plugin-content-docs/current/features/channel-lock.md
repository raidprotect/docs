---
title: "Bloquear um canal do Discord: /lock e /unlock"
heading: "Bloquear um canal ou uma categoria"
sidebar_label: Bloqueio de canais
description: "Bloqueie um canal do Discord ou uma categoria inteira com /lock: ninguém mais escreve, pelo tempo que você escolher ou até o /unlock."
keywords: ["impedir de escrever", "trancar canal", "fechar canal", "lock", "unlock", "somente leitura"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : masquée pour le moment */}

Uma discussão que esquenta, spam, um anúncio que deve ficar visível? Com `/lock`, você bloqueia um canal do Discord: os membros ainda podem lê-lo, mas não podem mais escrever. Ele é reaberto com `/unlock`, ou sozinho depois do tempo que você escolher.

<InBrief>

- <BotIcon name="Locking" />**Para que serve:** impedir que os membros escrevam em um canal ou categoria, até a calma voltar.
- <BotIcon name="Time" />**Por padrão:** o canal fica bloqueado até o `/unlock`, a menos que você informe uma duração.
- <BotIcon name="SupportsCommand" />**Os comandos:** `/lock` e `/unlock`

</InBrief>

## <BotIcon name="Locking" />Bloquear um canal {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

O RaidProtect retira do cargo `@everyone` a permissão de enviar mensagens no canal e nos seus tópicos.

- **`[#channel]`**: a menção ou o [ID](../guides/id.mdx) do canal. Sem canal, bloqueamos aquele em que você executa o comando.
- **`[duration]`**: o canal é [desbloqueado sozinho](#lock-duration) depois desse prazo.
- **`[reason]`**: por que o canal está bloqueado (*limpeza do chat*, *anúncio importante*...).
- **`--silent`**: nada é anunciado no canal, só você recebe a confirmação.

O comando aceita canais de texto, de anúncios, de voz, fóruns, de mídia, de palco e categorias, mas não tópicos. Um mesmo canal só pode ser bloqueado uma vez a cada 10 minutos.

:::warning
`/lock` só age sobre `@everyone`. Se um cargo que todo mundo tem possui a permissão explícita de escrever nesse canal, os membros dele ainda poderão conversar: retire-lhe essa permissão.

Para os cargos da sua equipe, ao contrário, essa permissão é útil: a equipe continua podendo falar durante um `/lock`. A [auditoria](./audit.md) não a aponta mais como redundante.
:::

### Bloqueio temporário {#lock-duration}

Adicione uma `[duration]`, por exemplo `15m`, `1h` ou `2d`, e o RaidProtect **desbloqueia o canal automaticamente**. Você não precisa se lembrar disso. A duração não pode ultrapassar a duração máxima de uma sanção.

### Bloquear uma categoria {#lock-category}

Informe uma categoria no lugar do canal: todos os canais visíveis dela (exceto tópicos) são bloqueados de uma vez, e `/unlock` na categoria os desbloqueia juntos.

Um canal que já está fechado para escrita (regras, anúncios) é deixado como está, tanto ao bloquear quanto ao desbloquear. Quando um bloqueio temporário de categoria expira, uma única linha de log cita a categoria e o número de canais desbloqueados.

## <BotIcon name="Key" />Desbloquear um canal {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

O RaidProtect devolve ao `@everyone` as permissões de enviar mensagens como eram antes do bloqueio. Você pode informar um `[reason]` (*conversa reaberta*, *anúncio encerrado*...). Com `--silent`, nada é anunciado no canal.

`/lock` e `/unlock` também podem ser [usados por prefixo](../guides/prefix.md). Para modificar as permissões do canal, o RaidProtect precisa de “**Gerenciar canais**” e “**Gerenciar cargos**”.

## <BotIcon name="Settings" />Mostrar um cadeado no nome do canal {#config}

Com esta opção, `/lock` renomeia o canal para `🔒-nome-do-canal` e `/unlock` retira o cadeado. Os seus membros veem o estado do canal direto na lista. Ela vem **desativada por padrão**.

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Utilitários**”.
3. Clique em “**Ativar**” (ou “**Desativar**”) ao lado de “**Bloqueio de canal**”.

<Settings start="home:utilities" />

A renomeação exige a permissão “**Gerenciar canais**”.

## Perguntas frequentes {#faq}

### Como bloquear um canal no Discord?

Digite `/lock` no canal a fechar, ou `/lock #canal` a partir de outro canal. Os membros não podem mais escrever nele até você usar `/unlock`. É preciso a permissão “**Gerenciar mensagens**”.

### Como bloquear um canal do Discord temporariamente?

Adicione uma duração ao comando, por exemplo `/lock #geral 1h`. O RaidProtect desbloqueia o canal sozinho no fim.

### Dá para bloquear um canal diferente daquele em que estou?

Sim, indique o canal como primeiro argumento: `/lock #geral 30m Raid em andamento`.

### Como bloquear vários canais de uma vez?

Reúna-os em uma categoria e bloqueie a categoria com `/lock`: todos os canais visíveis dela são bloqueados de uma vez. Para silenciar o servidor inteiro durante um ataque, coloque antes o [DISCON](./discon.md) no nível 1.

### Por que alguns membros ainda conseguem escrever em um canal bloqueado?

O bloqueio só retira a palavra do cargo `@everyone`. Um cargo que tenha permissão explícita para escrever nesse canal a mantém.

### Como adicionar um cadeado ao nome dos canais bloqueados?

Em `/settings`, aba Utilitários, ative “Bloqueio de canal”. A opção está desativada por padrão.
