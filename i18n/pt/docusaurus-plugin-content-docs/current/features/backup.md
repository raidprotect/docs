---
title: Backups
description: "Faça backup do seu servidor do Discord com o RaidProtect (canais, cargos, permissões, configurações, emojis), restaure-o depois de um raid e desfaça as alterações de um membro em poucos cliques."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Um raid, uma conta da equipe hackeada ou um erro de manipulação? Com `/backup`, você deixa o servidor como estava, sem refazer tudo à mão.

| Sua situação | O que fazer |
| --- | --- |
| Um membro quebrou tudo, ou um canal foi excluído por engano | [Voltar atrás](#undo): só as alterações escolhidas são desfeitas. |
| O servidor inteiro foi afetado | [Restaurar um backup](#restore): o servidor volta ao estado de um dia específico. |
| Você vai fazer uma grande mudança | [Crie um backup](#create) antes de começar. |

## ❓ Como funciona? {#working}

O RaidProtect guarda duas coisas para você:

- **O estado do servidor** de 2 dias atrás: é o [backup automático](#automatic). Ele começa no seu primeiro `/backup`.
- **Cada alteração feita desde então**, com o autor e a data: é isso que permite [voltar atrás](#undo). Não há nada para ativar.

Você pode adicionar seus próprios backups. O RaidProtect nunca restaura nada por conta própria: uma **prévia** mostra o que vai mudar, e nada se mexe até você confirmar.

Tudo acontece em `/backup`, ou em `/settings` > Utilitários > Backups. Clique nos botões para testar:

<Settings start="backup" />

## 💾 Criar um backup {#create}

1. Em `/backup`, clique em “**Criar**”.
2. Dê um nome a ele e envie.

Ele é mantido até você excluí-lo. Você tem direito a **1 backup**, ou a **5** com <PremiumTag />

| Guardado | Não guardado |
| --- | --- |
| Categorias, canais e suas permissões | As mensagens |
| Cargos, suas permissões e sua ordem | Os membros e seus cargos |
| Configurações do servidor | |
| Emojis, stickers e sons | |

### Os detalhes de um backup {#card}

Clique em “**Abrir**” para ver o que um backup contém e o que mudou no servidor desde então. O menu “**…**” permite renomeá-lo ou excluí-lo.

## 🕒 O backup automático {#automatic}

Há um por servidor. Ele avança todo dia, para você sempre ter um estado recente à mão, mesmo que nunca tenha criado um backup.

**Abra `/backup` uma vez agora mesmo**: é isso que o inicia.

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

## ⏪ Voltar atrás {#undo}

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

Tudo o que ele alterou desde então já está marcado: só falta conferir a prévia.

### Os filtros {#undo-filters}

Os três filtros se combinam. Para um período específico, clique em “**Escolher datas…**” e escreva simplesmente `14/12 18:00`, `ontem 18:00` ou `14 de dezembro`.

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
Um canal recriado volta **sem as mensagens**. Um webhook recriado muda de endereço: troque o antigo em todos os lugares onde você o usava.
:::

<details>
<summary>Uma alteração marcada não aparece na prévia?</summary>

A prévia diz quantas alterações ficam de lado, e por quê:

- o servidor já está como antes;
- o canal ou o cargo modificado não existe mais: marque também a exclusão dele para recuperá-lo;
- o cargo está acima do cargo do RaidProtect: suba o cargo do RaidProtect e clique em “**Atualizar**”;
- faltam informações para desfazer.

</details>

<details>
<summary>A lista de alterações está vazia?</summary>

O RaidProtect lê as alterações no registro de auditoria do Discord: ele precisa da permissão “**Ver registro de auditoria**”. Você não precisa ativar os [logs](./logs.md).

</details>

## ♻️ Restaurar um backup {#restore}

1. Em `/backup`, clique em “**Abrir**” ao lado de um backup e depois em “**Restaurar**”.
2. Escolha um [modo](#modes).
3. Leia a prévia e confirme.

<Settings start="backupRestore" />

### Qual modo escolher? {#modes}

| Modo | Recria o que falta | Devolve o que mudou | Exclui o que é novo |
| --- | :---: | :---: | :---: |
| **Recriar o que falta** | ✅ | ❌ | ❌ |
| **Recriar e restabelecer** | ✅ | ✅ | ❌ |
| **Substituir o servidor** | ✅ | ✅ | ✅ |

Na dúvida, fique com “**Recriar e restabelecer**”: nada é excluído.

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
| Um canal define “**Gerenciar permissões**” | Dê a permissão “**Administrador**” ao RaidProtect: o Discord exige. |
| É o cargo de um bot ou dos boosts | Nada: só o Discord pode recriá-lo. |

O RaidProtect nunca exclui os próprios cargos, nem o canal de regras e o de atualizações de um servidor de comunidade.

</details>

<details>
<summary>A prévia fala de permissões perigosas?</summary>

Um cargo vai receber permissões sensíveis, às vezes até **todos os membros do servidor** (@everyone). Só continue se souber de onde elas vêm.

</details>

<details>
<summary>Um emoji ou uma imagem não voltou?</summary>

O RaidProtect não copia as imagens. Elas voltam enquanto o Discord guardar o arquivo original. Caso contrário, o resultado avisa.

</details>

## ⏳ Durante a operação {#progress}

O RaidProtect faz as alterações uma a uma. Você pode fechar a mensagem: tudo continua, e o resumo chega nos [logs do RaidProtect](./moderation.mdx#logs). Você também pode cancelar, mas o que já foi feito continua feito.

<details>
<summary>Por que não começa na hora?</summary>

Só uma operação roda por vez em cada servidor, e há uma fila compartilhada entre todos os servidores. Um servidor que já fez muitas alterações em uma hora também espera um pouco: a tela mostra o horário de início, e tudo começa sem você. Os servidores [Premium](/pt/premium) passam na frente e são mais rápidos.

</details>

<details>
<summary>Há falhas no resultado?</summary>

O resultado dá o motivo de cada falha. Corrija o que bloqueia e refaça a prévia: ela só mostra o que ainda falta fazer.

</details>

### Suas configurações do RaidProtect acompanham {#rewire}

Um canal de logs ou um cargo de jail excluído e depois recriado? O RaidProtect usa a nova versão, sem nada para configurar. Só uma exceção: se o canal do [captcha](./captcha.md) tinha sumido, ative o captcha de novo em `/settings`.

## 🔐 Quem pode restaurar? {#access}

Por padrão, **somente o dono do servidor** pode restaurar, voltar atrás ou excluir um backup. Ele pode liberar isso para todos os administradores em `/backup` > “**Quem pode restaurar**”.

Os administradores sempre podem criar um backup e ver a lista de alterações.

:::warning
Uma conta de administrador hackeada poderia substituir o servidor inteiro. Só abra a restauração se confiar em cada administrador.
:::

## 📜 Histórico {#history}

O botão “**Histórico**” de `/backup` mostra as 10 últimas restaurações e voltas atrás: quem, quando e o resultado. Os [logs do servidor](./logs.md) também registram cada backup criado ou excluído.
