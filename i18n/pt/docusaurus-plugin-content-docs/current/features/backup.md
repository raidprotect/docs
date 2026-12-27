---
title: "Backup de servidor Discord: criar e restaurar"
heading: "Backups: restaurar o seu servidor após um problema"
sidebar_label: Backups
description: "Faça backup do seu servidor Discord (canais, cargos, permissões), restaure-o depois de um raid e desfaça as alterações de um membro em poucos cliques."
keywords: ["backup", "restaurar servidor", "recuperar canal apagado", "canais excluídos", "nuke", "servidor destruído", "mod traidor", "copiar servidor", "desfazer"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Um raid, uma [conta da equipe invadida](/learn/hacked-account) ou um erro de manipulação? Com o backup do RaidProtect, você deixa seu servidor Discord como antes, sem refazer tudo à mão.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Para que serve:** recuperar seus canais, seus cargos e as permissões deles depois de um raid ou de um erro.
- <BotIcon name="Time" />**Por padrão:** um backup automático permite voltar até 2 dias. Ele começa no seu primeiro `/backup`.
- <BotIcon name="Settings" />**Onde encontrar:** `/backup`, ou <SettingsPath to={['Utilitários', 'Backups']} />

</InBrief>

| Sua situação | O que fazer |
| --- | --- |
| Um membro [estragou tudo](/learn/discord-nuke), ou um canal foi excluído por engano | [Voltar atrás](#undo): só as alterações escolhidas são desfeitas. |
| O servidor inteiro foi afetado | [Restaurar um backup](#restore): o servidor volta ao estado de um dia preciso. |
| Você vai fazer uma grande mudança | [Crie um backup](#create) antes de começar. |

## <BotIcon name="Info" />Como funciona? {#working}

O RaidProtect guarda duas coisas para você:

- **O estado do servidor** de 2 dias atrás: é o [backup automático](#automatic). Ele começa no seu primeiro `/backup`.
- **Cada alteração feita desde então**, com o autor e a data: é isso que permite [voltar atrás](#undo). Não há nada para ativar.

Você pode somar seus próprios backups. O RaidProtect nunca restaura nada por conta própria: uma **prévia** mostra o que vai mudar, e nada se move enquanto você não confirmar.

<Command name="/backup" />

Tudo acontece neste comando. Clique nos botões para testar:

<Settings start="backup" />

## <BotIcon name="Backup" />Criar um backup {#create}

1. Em `/backup`, clique em “**Criar**”.
2. Dê um nome a ele e envie.

Ele é guardado até você excluí-lo. Você tem direito a **1 backup**, ou **5** com <PremiumTag />.

| Guardado | Não guardado |
| --- | --- |
| Categorias, canais e suas permissões | As mensagens |
| Cargos, suas permissões e sua ordem | Os membros e seus cargos |
| Configurações do servidor | |
| Emojis, stickers e sons | |

### Os detalhes de um backup {#card}

Clique em “**Abrir**” para ver o que um backup contém e o que mudou no servidor desde então. O menu “**…**” permite renomeá-lo ou excluí-lo.

## <BotIcon name="Time" />O backup automático {#automatic}

Há um por servidor. Ele avança todo dia, para você sempre ter um estado recente à mão, mesmo que nunca tenha criado um backup.

**Abra `/backup` uma vez agora**: é isso que o inicia.

| | Sem Premium | <PremiumTag /> |
| --- | --- | --- |
| Você pode voltar até | 2 dias | 30 dias |

- Ele não conta no seu limite de backups.
- Se o RaidProtect for expulso durante um raid, você o encontra de volta ao convidá-lo de novo. Isso só funciona se `/backup` já tiver sido aberto uma vez.
- Aberto pela primeira vez depois de um raid, ele ainda mostra o servidor de antes das alterações dos últimos 2 dias (30 com o Premium).

<details>
<summary>Por que o menu mostra “Em preparação”?</summary>

O RaidProtect está lendo seu servidor, logo depois da primeira abertura de `/backup`. Espere alguns instantes e abra o menu de novo.

</details>

## <BotIcon name="Rollback" />Voltar atrás {#undo}

Voltar atrás desfaz **somente as alterações que você escolher**. O resto do servidor não se mexe.

1. Em `/backup`, abra o “**Backup automático**”.
2. Se precisar, filtre por membro, por período ou por tipo e clique em “**Ver as alterações**”.
3. Marque as alterações a desfazer. Com um filtro, elas já estão marcadas.
4. Clique em “**Ver a prévia**” para conferir o que vai mudar.
5. Clique em “**Voltar atrás**”.

<Settings start="backupAuto" />

### Depois de uma conta hackeada {#undo-member}

1. **Retire as permissões do membro, ou bana-o.** Caso contrário, ele pode recomeçar enquanto o RaidProtect repara.
2. Em “**Filtrar por membro**”, escolha a conta dele.
3. Em “**Filtrar por período**”, indique quando tudo começou.

Tudo o que ele alterou desde então já está marcado: basta conferir a prévia.

### Os filtros {#undo-filters}

Os três filtros se combinam. Para um período preciso, clique em “**Escolher datas…**” e escreva, por exemplo, `14/12 18:00`, `ontem 18:00` ou `14 de dezembro`.

Voltar atrás desfaz **no máximo 500 alterações**. Se houver mais, faça uma segunda vez, ou [restaure um backup](#restore).

### O que pode ser desfeito {#undo-kinds}

| Pode ser desfeito | Não pode ser desfeito |
| --- | --- |
| Canais, categorias e cargos criados, excluídos ou modificados | Mensagens excluídas |
| Configurações do servidor | Membros expulsos ou banidos |
| Emojis, stickers, sons, webhooks e eventos | Bots e integrações removidos |
| Cargos dados ou retirados de um membro, apelidos | Convites, tópicos e regras do AutoMod excluídos |
| Bots, convites, tópicos e regras do AutoMod adicionados | |

:::warning
Um canal recriado volta **sem as mensagens**. Um [webhook](/learn/discord-webhook) recriado muda de endereço: troque o antigo em todos os lugares onde você o usava.
:::

<details>
<summary>Uma alteração marcada não aparece na prévia?</summary>

A prévia diz quantas alterações são deixadas de lado, e por quê:

- o servidor já está como antes;
- o canal ou o cargo alterado não existe mais: marque também a exclusão dele para recuperá-lo;
- o cargo está acima do cargo do RaidProtect: suba o cargo do RaidProtect e clique em “**Atualizar**”;
- faltam informações para desfazer.

</details>

<details>
<summary>A lista de alterações está vazia?</summary>

O RaidProtect lê as alterações no registro de auditoria do Discord: ele precisa da permissão “**Ver registro de auditoria**”. Você não precisa ativar os [logs](./logs.md).

</details>

## <BotIcon name="Refresh" />Restaurar um backup {#restore}

1. Em `/backup`, clique em “**Abrir**” ao lado de um backup e depois em “**Restaurar**”.
2. Escolha um [modo](#modes).
3. Leia a prévia e confirme.

<Settings start="backupRestore" />

### Qual modo escolher? {#modes}

| Modo | Recria o que falta | Devolve o que mudou | Exclui o que é novo |
| --- | :---: | :---: | :---: |
| **Recriar o que falta** | Sim | Não | Não |
| **Recriar e restabelecer** | Sim | Sim | Não |
| **Substituir o servidor** | Sim | Sim | Sim |

Em caso de dúvida, mantenha “**Recriar e restabelecer**”: nada é excluído.

:::danger
“**Substituir o servidor**” não pode ser desfeito. Um canal excluído perde as mensagens, e um cargo excluído é retirado dos membros. Por isso o RaidProtect pede que você digite o nome do servidor antes de começar.
:::

### Restaurar só uma parte {#partial}

Na prévia, o menu “**Itens**” permite escolher só alguns cargos, canais ou categorias. Os emojis, stickers, sons e imagens do servidor só voltam com uma restauração completa.

<details>
<summary>A prévia diz que um item não pode ser restaurado?</summary>

| O que bloqueia | O que fazer |
| --- | --- |
| O cargo está acima do cargo do RaidProtect | Suba o cargo do RaidProtect e clique em “**Atualizar**”. |
| O cargo está acima do seu | Peça ao dono, ou a um membro de cargo mais alto. |
| O RaidProtect não tem a permissão a devolver | Dê a permissão ao cargo do RaidProtect. |
| Um canal define “**Gerenciar permissões**” | Dê a permissão “**Administrador**” ao RaidProtect: o Discord exige isso. |
| É o cargo de um bot ou dos boosts | Nada: só o Discord pode recriá-lo. |

O RaidProtect nunca exclui os próprios cargos, nem o canal de regras e o de atualizações de um servidor de comunidade.

</details>

<details>
<summary>A prévia fala de permissões perigosas?</summary>

Um cargo vai receber permissões sensíveis, às vezes até **todos os membros do servidor** (`@everyone`). Só continue se souber de onde elas vêm.

</details>

<details>
<summary>Um emoji ou uma imagem não voltou?</summary>

O RaidProtect não copia as imagens. Elas voltam enquanto o Discord guardar o arquivo original. Caso contrário, o resultado avisa.

</details>

## <BotIcon name="Activity" />Durante a operação {#progress}

O RaidProtect faz as alterações uma a uma. Você pode fechar a mensagem: tudo continua, e o resumo chega nos [logs do RaidProtect](./moderation.mdx#logs). Você também pode cancelar, mas o que já foi feito permanece.

<details>
<summary>Por que não começa na hora?</summary>

Só uma operação roda por vez em cada servidor, e uma fila de espera é compartilhada entre todos os servidores. Um servidor que já fez muitas alterações em uma hora também espera um pouco: a tela mostra o horário de início, e tudo começa sem você. Os servidores [Premium](/premium) passam na frente e vão mais rápido.

</details>

<details>
<summary>Há falhas no resultado?</summary>

O resultado informa o motivo de cada falha. Corrija o que está bloqueando e depois relance a prévia: ela mostra só o que falta fazer.

</details>

### Suas configurações do RaidProtect acompanham {#rewire}

Um canal de logs ou um cargo de jail foi excluído e depois recriado? O RaidProtect usa a nova versão, sem nada para configurar. Única exceção: se o canal do [captcha](./captcha.md) tiver desaparecido, reative o captcha em `/settings`.

## <BotIcon name="Key" />Quem pode restaurar? {#access}

Por padrão, **somente o dono do servidor** pode restaurar, voltar atrás ou excluir um backup. Ele pode liberar isso para todos os administradores em `/backup` > “**Quem pode restaurar**”.

Os administradores sempre podem criar um backup e ver a lista de alterações.

:::warning
Uma conta de administrador hackeada poderia substituir o servidor inteiro. Só abra a restauração se confiar em cada administrador.
:::

## <BotIcon name="AuditLogs" />Histórico {#history}

O botão “**Histórico**” de `/backup` mostra as 10 últimas restaurações e voltas atrás: quem, quando e o resultado. Os [logs do servidor](./logs.md) também registram cada backup criado ou excluído.

## Perguntas frequentes {#faq}

### Como recuperar um canal Discord excluído?

Use `/backup` e abra o “**Backup automático**”. Clique em “**Ver as alterações**”, marque a exclusão do canal, confira a prévia e clique em “**Voltar atrás**”. O canal é recriado com as permissões, mas sem as mensagens. Você pode voltar até 2 dias, 30 com o [Premium](/premium). Por padrão, [só o dono do servidor](#access) pode fazer isso.

### Dá para recuperar as mensagens de um canal Discord excluído?

Não. Um backup contém os canais, os cargos, as permissões e as configurações do servidor, nunca as mensagens. Um canal recriado volta vazio.

### Como fazer um backup do seu servidor Discord?

Use `/backup`, clique em “**Criar**”, dê um nome ao backup e envie. Ele é guardado até você excluí-lo. Além disso, o RaidProtect atualiza um backup automático todos os dias, assim que você abrir `/backup` uma vez.

### O que fazer se uma conta da equipe foi invadida?

Primeiro, retire as permissões do membro ou bana-o. Em `/backup`, abra então o “**Backup automático**” e filtre as alterações por esse membro: você pode [desfazer tudo o que ele alterou](#undo-member) sem mexer no resto do servidor.

### O backup de servidor é gratuito?

Sim. Você tem direito a 1 backup criado por você, além do backup automático que volta 2 dias. Com o [Premium](/premium), você passa a 5 backups e a 30 dias, e suas operações passam na frente na fila de espera.
