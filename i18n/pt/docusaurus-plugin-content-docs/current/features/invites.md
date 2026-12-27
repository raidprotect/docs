---
title: "Convites do Discord: acompanhamento, limite e limpeza"
heading: "Convites: acompanhá-los, criá-los e fazer a triagem"
sidebar_label: Convites
description: "Veja quem convida no seu servidor Discord, crie convites sob medida e fique abaixo do limite de 1.000 com o comando /invites."
keywords: ["quem convidou quem", "links de convite", "criador do convite", "contador de convites", "invite tracker", "apagar convites"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Um servidor Discord não pode ter mais de **1.000 convites**: ao atingir esse número, ninguém mais pode criar um, nem seus membros nem seus parceiros. O comando `/invites` do RaidProtect mostra em que ponto está seu servidor, quem cria os convites e quais deles realmente são usados. Ele também cria convites com ajustes que o Discord não oferece na sua interface.

<InBrief>

- <BotIcon name="Invite" />**Para que serve:** acompanhar os convites do servidor, criar convites sob medida e excluir os que não servem mais.
- <BotIcon name="Settings" />**O comando:** `/invites`

</InBrief>

<Command name="/invites" />

Só você vê a resposta, e ninguém é mencionado nela. O RaidProtect também precisa da permissão **Gerenciar servidor** para ler os convites.

## <BotIcon name="Activity" />Estatísticas dos convites {#stats}

O painel “**Convites do servidor**” exibe o número de convites do servidor de um total de 1.000. Quando o servidor se aproxima do limite, ou o atinge, um aviso indica isso e lembra de excluir os convites desnecessários em Configurações do servidor > Convites.

<Settings start="invites" />

Abaixo, a seção “**Estatísticas**” detalha:

| Estatística | O que ela mostra |
|---|---|
| “**Expiração**” | A parte dos convites sem expiração, em um medidor, o número de convites com e sem expiração, e quantos expiram nas próximas 24 horas. |
| “**Usos**” | A parte dos convites já usados, em um medidor, o total de usos e o número de convites nunca usados. |
| “**Mais usados**” | Os 3 convites mais usados, com o número de usos e o criador de cada um. A URL personalizada aparece ali assim que tiver sido usada pelo menos uma vez. |
| “**Principais criadores**” | Os 3 membros que trouxeram mais pessoas. Cada linha traz os dois números: em negrito o da classificação, entre parênteses o outro. O botão ao lado do título classifica “**Por pessoas convidadas**” *(padrão, a soma dos usos dos convites deles)* ou “**Por convites**” criados. |

### Gráfico de 15 dias {#chart}

Um gráfico mostra os convites criados a cada dia nos últimos 15 dias, com o total, o período e o dia de pico. Ele é lido no registro de auditoria do Discord, então os convites excluídos desde então também contam. Sem a permissão **Ver registro de auditoria**, o RaidProtect só vê os convites ainda ativos, e o gráfico indica isso.

:::tip
Muitos convites sem expiração e nunca usados? São eles que enchem o limite. Exclua-os em Configurações do servidor > Convites, e crie convites que expiram. O [limite automático](#auto-limit) <PremiumTag /> cuida disso para você.
:::

## <BotIcon name="Invite" />Criar um convite {#create}

O botão “**Criar um convite**”, ao lado do título do painel, abre um editor. Ajuste o convite com os menus, depois clique em “**Criar**”. O botão fica cinza quando o servidor atingiu 1.000 convites.

Você precisa da permissão **Criar convite** no canal escolhido, e o RaidProtect também precisa dela.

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
Um convite nunca dá um cargo que tenha uma [permissão sensível](/learn/discord-permissions) (administrador, gerenciamento, moderação…), mesmo que seja o dono quem o cria: a [auditoria de segurança](./audit.md) sinalizaria imediatamente um convite assim. O editor recusa o cargo e nomeia as permissões em questão.
:::

## <BotIcon name="Filter" />Limite automático <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

O limite automático mantém o servidor abaixo dos 1.000 convites do Discord. O membro que quer trazer um amigo para seu canal de voz, sua equipe ou seus parceiros sempre podem criar um convite, sem que ninguém precise fazer a limpeza.

No painel do `/invites`, escolha o limite no seletor da seção “**Limite automático**”: “**Desativado**” *(padrão)*, 999, 990 ou 950 convites no máximo.

Acima do limite, cada novo convite exclui um antigo, tenha ele sido criado com o `/invites`, pelo Discord ou por outro bot:

- **Os mais antigos e os menos usados saem primeiro.** Um convite de 300 dias nunca usado sai bem antes de um convite da mesma idade usado 50 vezes.
- **Nunca são excluídos:** a URL personalizada, um convite com menos de um dia, o convite do RaidProtect para o seu servidor e o que acabou de ser criado.

Cada exclusão fica anotada no registro de auditoria do Discord. Se você tiver um canal de [logs](./logs.md) do servidor, o RaidProtect resume nele cada passagem: os convites excluídos, e quantos continuam acima do limite por falta de convites antigos o bastante.

O servidor já ultrapassa o limite escolhido? O painel indica: na próxima criação, o RaidProtect excluirá os mais antigos e os menos usados para voltar a ele. Sem a permissão **Gerenciar servidor**, ele não pode excluir nenhum convite, e o painel avisa.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Anti-spam de convites {#antispam}

Um membro cria muitos convites em pouco tempo? O anti-spam pode cuidar disso. O ajuste abre a partir do `/invites` ou do anti-spam em `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Um membro que cria convites demais em pouco tempo é sancionado, e os convites que ele acabou de criar em seguida são excluídos.

</FeatureCard>

## <BotIcon name="Trash" />Prune de convites <span className="badge-experiment">Experimento</span> {#prune}

O prune é uma grande limpeza de convites. Ele está em teste em alguns servidores. O botão “**Prune**”, sob o painel, exclui de uma só vez os convites que atendem a **todas** as condições escolhidas:

| Condição | O que ela seleciona |
|---|---|
| “**Criador do convite**” | “**Saiu do servidor**”, “**Sem nenhum cargo**” ou “**Sem nenhum cargo de uma lista**”: escolha então os cargos. Por padrão, “**Qualquer criador**”. |
| “**Canal do convite**” | Somente os convites para esse canal. |
| “**Nunca usado**” | Os convites que nunca foram usados. |
| “**Sem expiração**” | Os convites que nunca expiram. |
| “**Temporário**” | Os convites com adesão temporária. |
| “**Idade e usos**” | Os convites com mais de um número de dias, ou usados mais de um número de vezes. |

“**Prévia**” conta os convites afetados e mostra alguns deles, com o criador, os usos e o canal de cada um. Nada é excluído antes do clique em “**Excluir N convites**”. A exclusão continua mesmo se você fechar a mensagem: o resumo chega na mensagem e nos logs do servidor. A URL personalizada nunca é excluída.

| | Gratuito | <PremiumTag /> |
|---|---|---|
| Frequência | Um prune por semana | Um prune por dia |
| Convites por prune | 100 no máximo: os menos usados, depois os mais antigos | Sem limite |

## Perguntas frequentes {#faq}

### Quantos convites um servidor Discord pode ter?

No máximo 1.000. Use `/invites` para ver quantos seu servidor já tem e quantos nunca foram usados.

### Como saber quem mais convida gente em um servidor Discord?

Use `/invites` e veja “**Principais criadores**”: a seção mostra os 3 membros que trouxeram mais gente. Você também pode classificá-los pelo número de convites criados.

### Como criar um convite do Discord que dá um cargo?

Em `/invites`, clique em “**Criar um convite**”, escolha os cargos em “**Cargos dados na chegada**”, depois clique em “**Criar**”. Os cargos que têm uma permissão sensível são recusados.

### Como excluir os convites inúteis do Discord?

À mão, em Configurações do servidor > Convites. Com o [Premium](/premium), o [limite automático](#auto-limit) exclui os mais antigos e os menos usados quando o servidor ultrapassa o número escolhido.

### O que acontece quando um servidor atinge 1.000 convites?

O Discord recusa qualquer novo convite: nem os seus membros, nem a sua equipe, nem os seus parceiros conseguem criar outro enquanto você não excluir alguns. O `/invites` avisa você quando o limite se aproxima. Exclua os convites desnecessários em Configurações do servidor > Convites, ou ative o [limite automático](#auto-limit) para nunca mais atingi-lo.

### Por que o gráfico não mostra os convites excluídos?

O RaidProtect os lê no registro de auditoria do Discord, o que exige a permissão **Ver registro de auditoria**. Sem ela, apenas os convites ainda ativos são contados.

### É possível reservar um convite para certas pessoas?

Sim: na criação, preencha a lista de usuários com os IDs deles, ou anexe um arquivo. Somente esses usuários poderão entrar com este convite.

### Os convites de um membro banido continuam ativos?

Sim, enquanto ninguém os excluir: eles continuam trazendo gente. O RaidProtect pode [excluir os convites de um membro sancionado](./sanctions.mdx#delete-invites), sob pedido ou, com o Premium, depois de cada sanção que você escolher.

### Como verificar um convite de outro servidor?

Use o [`/inviteinfo`](./utilities.mdx#inviteinfo): o comando analisa um convite antes que você clique nele.
