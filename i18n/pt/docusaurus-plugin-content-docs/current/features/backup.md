---
title: Backups
description: "Os backups do RaidProtect guardam a estrutura do seu servidor do Discord (canais, cargos, permissões, configurações, emojis) e a restauram em poucos cliques após um raid ou um erro."
---

Um **backup** guarda a estrutura do seu servidor em um dado momento: categorias, canais, cargos, permissões dos canais, configurações do servidor, emojis, stickers e sons. Depois de um raid, de uma conta da equipe hackeada ou de um erro de manipulação, você o restaura pelo Discord: o RaidProtect recria o que falta, ou deixa o servidor inteiro como estava.

## ⚙️ Abrir os backups {#open}

1. Use o comando `/backup`, ou o [comando `/settings`](../setup.md#settings) e depois a aba “**Utilitários**”.
2. Em `/settings`, clique em “**Configurar**” ao lado de “**Backups**”.

O menu lista os backups do servidor, com o nome de cada um, a data, o número de canais e de cargos, o identificador (como `b_4J3`) e a pessoa que o criou. Um ícone aparece depois do nome de um backup quando o servidor mudou desde então. O menu também mostra [quem pode restaurar](#access) e o [histórico das restaurações](#history).

Criar e renomear um backup exige a permissão “**Administrador**”. Excluí-lo é reservado a quem pode [restaurá-lo](#access).

## 💾 Criar um backup {#create}

1. Em `/backup`, clique em “**Criar**”.
2. Dê um nome a ele, ou deixe o campo vazio para chamá-lo de “Backup”: a data sempre aparece ao lado.

Um backup é mantido até você excluí-lo.

**Limites:** 1 backup sem Premium, 5 com o [Premium](/pt/premium). Quando o limite é atingido, exclua um backup para criar outro.

| Guardado em um backup | Não guardado |
| --- | --- |
| Categorias e canais, com suas permissões (overrides) | As mensagens |
| Cargos, com suas permissões e sua ordem | Os membros e seus cargos |
| Configurações do servidor (nome, notificações, canais do sistema...) | A propriedade do servidor |
| Emojis, stickers e sons | Os arquivos que o Discord não guarda mais |

O RaidProtect não copia as imagens: um emoji, um sticker, um som ou o ícone do servidor volta enquanto o Discord guardar o arquivo original. Caso contrário, o resultado da restauração avisa.

## 🔎 Os detalhes de um backup {#card}

Clique em “**Abrir**” ao lado de um backup para ver a data, a pessoa que o criou e o conteúdo (categorias, canais, cargos).

A parte “**Desde este backup**” conta o que mudou no servidor desde então: canais e cargos criados, excluídos ou modificados, configurações do servidor modificadas, ordem dos canais ou dos cargos alterada, emojis, stickers e sons modificados.

Três botões:

- “**Restaurar**” abre a [prévia da restauração](#restore), no modo “**Recriar e restabelecer**”. Um membro que não pode restaurar vê o motivo acima do backup, e o botão fica cinza.
- “**Renomear**” muda o nome.
- “**Excluir**” o remove, após uma confirmação. Um backup excluído não pode ser recuperado. Só quem pode restaurar tem esse botão.

## ♻️ Restaurar um backup {#restore}

Uma restauração sempre começa com uma **prévia**: o RaidProtect compara o servidor com o backup e lista o que vai fazer, sem modificar nada.

### Três modos {#modes}

Escolha o modo no menu “**Modo**” da prévia:

| Modo | O que o RaidProtect faz |
| --- | --- |
| **Recriar o que falta** | Recria as categorias, canais, cargos, emojis, stickers e sons excluídos. Nada é excluído nem renomeado: o que foi criado desde o backup é mantido. |
| **Recriar e restabelecer** | Recria o que falta e devolve o que existe ao estado do backup: nomes, permissões, ordem dos canais e dos cargos, configurações do servidor. Nada é excluído. |
| **Substituir o servidor** | Alinha o servidor com o backup: recria o que falta, devolve ao estado anterior o que foi modificado, exclui o que foi criado desde então e restabelece a ordem dos canais e dos cargos. O ícone, o banner e as imagens do servidor também voltam. |

Para substituir o servidor, copie o nome dele e clique em “**Confirmar**”, ou em “**Manter o servidor como está**” para desistir.

:::danger
Uma substituição não pode ser desfeita. Um canal excluído perde suas mensagens, e um cargo excluído é removido de seus membros.
:::

### Restaurar só uma parte {#partial}

Na prévia, o menu “**Elementos**” limita a restauração aos cargos, canais e categorias que você escolher. Um canal leva sua categoria junto. O resto do servidor não é tocado.

Os emojis, stickers, sons e imagens do servidor só voltam com uma restauração completa.

### O que a prévia sinaliza {#blocked}

Antes de iniciar qualquer coisa, a prévia avisa o que não poderá ser feito:

- um cargo posicionado acima do cargo do RaidProtect não pode ser recriado, modificado nem excluído. Suba o cargo do RaidProtect e clique em “**Atualizar**”;
- um cargo posicionado acima do seu cargo mais alto não pode ser recriado, modificado nem excluído por você. O dono do servidor, ou um membro posicionado mais alto, pode fazer isso;
- os cargos do RaidProtect mantêm suas permissões atuais e nunca são excluídos;
- o cargo de um bot, de uma integração ou dos boosts não é recriado: só o Discord o cria;
- um servidor de comunidade sempre mantém o canal de regras e o de atualizações;
- o RaidProtect não concede uma permissão que ele mesmo não tem, e não retira uma permissão que não tem;
- se canais definem “**Gerenciar permissões**” nos seus overrides, o RaidProtect precisa da permissão “**Administrador**”: o Discord só permite isso a um administrador. Dê essa permissão ao cargo do RaidProtect em Configurações do servidor > Cargos e gere a prévia novamente.

A prévia também avisa quando um cargo recriado ou modificado vai receber permissões perigosas, e principalmente quando são **todos os membros do servidor** (@everyone) que as recebem. Só continue se você souber de onde vêm essas permissões.

Ela também avisa quando um canal recriado ficará vazio e quais configurações do RaidProtect acompanharão o que for recriado.

### As configurações do RaidProtect acompanham {#rewire}

Quando um canal ou um cargo usado pelo RaidProtect é recriado, a configuração que apontava para ele passa para a versão recriada: cargo de jail ou de mute das [sanções](./sanctions.mdx), canais dos [logs](./logs.md), canal e cargo do [captcha](./captcha.md), cargos e canais ignorados pelo [anti-spam](./anti-spam.mdx) e pelo [automod](./automod.md), e os demais. O resultado informa quantas configurações acompanharam.

Se o canal do captcha tinha desaparecido, o captcha foi desativado: ative-o de novo em `/settings`.

### Durante a restauração {#progress}

O RaidProtect faz cerca de uma alteração por segundo, etapa por etapa: cargos, categorias e canais, permissões dos canais, ordem, configurações do servidor, depois emojis, stickers e sons. A restauração continua se você fechar a mensagem. O resumo chega na mensagem (14 minutos no máximo) e no canal dos [logs do RaidProtect](./moderation.mdx#logs), com o detalhe do que foi feito: cargos e canais recriados, devolvidos ao estado anterior ou excluídos, ordem restabelecida…

- “**Cancelar a restauração**” a interrompe. O que já foi feito permanece.
- Apenas uma restauração por vez por servidor.
- As restaurações passam por uma fila comum, em que os servidores Premium passam na frente.
- Sem Premium, uma restauração a cada 10 minutos. Com o [Premium](/pt/premium), sem espera.

Se o Discord recusar várias alterações seguidas (uma permissão retirada do RaidProtect, por exemplo), a restauração para. O resultado lista as falhas e o motivo: corrija o que bloqueia e inicie a prévia de novo para encontrar o que sobrou.

## 🔐 Quem pode restaurar {#access}

Uma restauração recria, modifica ou exclui canais e cargos. Por padrão, **somente o dono do servidor** pode iniciar uma.

O dono pode abri-la aos administradores em “**Quem pode restaurar**”, em `/backup`:

| Opção | Quem restaura |
| --- | --- |
| **Somente o dono** | Ninguém além do dono. É a configuração padrão. |
| **Os administradores** | O dono e todos os administradores do servidor. |

:::warning
Uma conta de administrador hackeada poderia substituir o servidor por um backup. Só abra a restauração a administradores de confiança.
:::

Quem pode restaurar um backup é também a única pessoa que pode excluí-lo.

## 📜 Histórico das restaurações {#history}

O botão “**Histórico**” de `/backup` mostra as 10 últimas restaurações do servidor, da mais recente à mais antiga: o backup e o modo usados, o número de alterações feitas e de falhas, a pessoa que a iniciou e quando.

Cada restauração tem um identificador (como `r_8KQ2ZD`), incluído no motivo das alterações do registro de auditoria do Discord.

Os [logs do servidor](./logs.md) registram cada backup criado ou excluído. As restaurações vão para o canal dos [logs do RaidProtect](./moderation.mdx#logs).
