---
title: Convites
description: "O comando /invites do RaidProtect mostra os convites do seu servidor Discord em relação ao limite de 1.000, com as suas estatísticas, e cria convites avançados."
---

O Discord não aceita mais de **1.000 convites** por servidor: quando esse número é atingido, ninguém mais consegue criar um, nem os seus membros nem os seus parceiros. O comando `/invites` mostra em que ponto o seu servidor está, quem cria os convites e quais deles realmente são usados, e cria convites com configurações que o Discord não oferece na sua interface.

Use o comando: ```/invites```

A resposta é efêmera: só você a vê, e nada nela menciona ninguém. O comando exige por padrão a permissão **Gerenciar servidor**, e o RaidProtect também precisa dela para ler os convites.

## 📊 Estatísticas dos convites {#stats}

O painel “**Convites do servidor**” exibe o número de convites do servidor de um total de 1.000. Quando o servidor se aproxima do limite, ou o atinge, um aviso indica isso e lembra de excluir os convites desnecessários em Configurações do servidor > Convites.

Abaixo, a seção “**Estatísticas**” detalha:

| Estatística | O que ela mostra |
|---|---|
| “**Expiração**” | A parte dos convites sem expiração, em um medidor, o número de convites com e sem expiração, e quantos expiram nas próximas 24 horas. |
| “**Usos**” | A parte dos convites já usados, em um medidor, o total de usos e o número de convites nunca usados. |
| “**Mais usados**” | Os 3 convites mais usados, com o número de usos e o criador de cada um. |
| “**Principais criadores**” | Os 3 membros que trouxeram mais pessoas. Cada linha traz os dois números: em negrito o da classificação, entre parênteses o outro. O botão ao lado do título classifica “**Por pessoas convidadas**” *(padrão, a soma dos usos dos convites deles)* ou “**Por convites**” criados. |

### Gráfico de 15 dias {#chart}

Um gráfico mostra os convites criados a cada dia nos últimos 15 dias, com o total, o período e o dia de pico. Ele é lido no registro de auditoria do Discord, então os convites excluídos desde então também contam. Sem a permissão **Ver registro de auditoria**, o RaidProtect só vê os convites ainda ativos, e o gráfico indica isso.

:::tip
Muitos convites sem expiração e nunca usados? São eles que enchem o limite. Exclua-os em Configurações do servidor > Convites e prefira criar convites que expiram.
:::

## ➕ Criar um convite {#create}

O botão “**Criar um convite**”, ao lado do título do painel, abre um editor. Ajuste o convite com os menus e clique em “**Criar**”.

| Configuração | Opções |
|---|---|
| “**Canal**” | O canal onde os convidados chegam: texto, anúncios, voz, palco, fórum ou mídia. |
| “**Expiração**” | 30 minutos, 1 hora, 6 horas, 12 horas, 1 dia, 7 dias *(padrão)* ou Nunca, ou “**Personalizado**”: uma duração de 1 minuto a 7 dias, por exemplo `2h30m` ou `3d`. |
| “**Máximo de usos**” | Sem limite *(padrão)*, 1, 5, 10, 25, 50 ou 100 usos, ou “**Personalizado**”: um número de 1 a 100. |
| “**Cargos dados na chegada**” | Os cargos que um membro recebe ao entrar por este convite. |
| “**Adesão temporária**” | Se ativada, um membro que entrou por este convite é expulso ao se desconectar, a menos que tenha recebido um cargo nesse meio-tempo. |
| “**Lista de usuários**” | Opcional: somente esses usuários poderão usar o convite. Ela é preenchida ao clicar em “**Criar**”. |

**Lista de usuários:** na janela que se abre na criação, cole [IDs](../guides/id.mdx) separados por vírgulas, ou anexe um arquivo `.csv` ou `.txt` com um ID por linha, mesmo de usuários que não estão no servidor. Deixe vazio para que todos possam usá-lo. O Discord aplica a lista em segundo plano: ela pode levar alguns instantes para entrar em vigor.

Depois que o convite é criado, o RaidProtect resume as configurações dele: canal, expiração, usos, cargos e lista de usuários.

:::warning Cargos recusados
Um convite nunca dá um cargo que tenha uma permissão sensível (administrador, gerenciamento, moderação…), mesmo que seja o dono quem o cria: a [auditoria de segurança](./audit.md) sinalizaria imediatamente um convite assim. O editor recusa o cargo e nomeia as permissões em questão.
:::

:::info
Para criar um convite, você precisa da permissão **Criar convite** no canal escolhido, e o RaidProtect também. O botão fica desabilitado quando o servidor atinge 1.000 convites.
:::

## Perguntas frequentes {#faq}

### O que acontece quando um servidor atinge 1.000 convites?

O Discord recusa qualquer novo convite: nem os seus membros, nem a sua equipe, nem os seus parceiros conseguem criar outro enquanto você não excluir alguns. O `/invites` avisa você quando o limite se aproxima.

### Por que o gráfico não mostra os convites excluídos?

O RaidProtect os lê no registro de auditoria do Discord, o que exige a permissão **Ver registro de auditoria**. Sem ela, apenas os convites ainda ativos são contados.

### É possível reservar um convite para certas pessoas?

Sim: na criação, preencha a lista de usuários com os IDs deles, ou anexe um arquivo. Somente esses usuários poderão entrar com este convite.

### Como verificar um convite de outro servidor?

Use o [`/inviteinfo`](./utilities.mdx#inviteinfo): o comando analisa um convite antes que você clique nele.
