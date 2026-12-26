---
title: "Mensagem de boas-vindas no Discord e cargos automáticos"
heading: "Chegadas: receber e filtrar os novos membros"
sidebar_label: Chegadas e boas-vindas
description: "Dê boas-vindas aos novos membros do seu servidor Discord com uma mensagem e um cartão, dê a eles um cargo automático e filtre as contas recentes."
keywords: ["boas-vindas", "mensagem de entrada", "mensagem de saída", "cargo automático", "autorole", "idade da conta", "contas recentes", "contas novas", "foto de perfil"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Um novo membro que chega ao seu servidor Discord deve se sentir esperado e receber o cargo certo, sem que ninguém da equipe precise cuidar disso. O RaidProtect envia a ele uma **mensagem de boas-vindas** com um cartão no nome dele e dá a ele seus **cargos automáticos**. Ele também controla os **bots** adicionados e mantém à distância as **contas criadas para a ocasião**, muito usadas em [raids](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Para que serve:** dar as boas-vindas a cada novo membro, dar a ele seus cargos e recusar as contas recentes demais.
- <BotIcon name="Time" />**Padrão:** nenhuma mensagem de boas-vindas enquanto você não escolher um canal.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Chegadas']} />, ao lado do [captcha](./captcha.md) e do [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />O que acontece quando um membro chega? {#working}

O RaidProtect verifica primeiro a conta, depois dá as boas-vindas. Uma conta recusada não recebe, portanto, nem cargo automático nem mensagem de boas-vindas.

1. **Ele controla a chegada.** O [modo raid](./raid-mode.md#action), a [idade mínima da conta](#minage) e depois o [captcha](./captcha.md) se aplicam, se estiverem ativos.
2. **Ele dá as boas-vindas ao membro.** Depois de admitido, o membro recebe seus [cargos automáticos](#autorole) e sua [mensagem de boas-vindas](#welcome-message).

## <BotIcon name="ChannelText" />Mensagem de boas-vindas {#welcome-message}

A mensagem de boas-vindas é enviada no canal de sua escolha quando um membro é admitido no servidor. Ela contém seu texto, se você escreveu um, e um **cartão de boas-vindas** gerado para cada membro: o avatar, “Boas-vindas a” seguido do nome do servidor, e o número do membro, sem contar os bots.

<Settings start="welcome" />

### Ativar a mensagem de boas-vindas {#welcome-config}

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Chegadas**”.
3. Clique em “**Configurar**” ao lado de “**Mensagem de boas-vindas**”.
4. Em “**Canal de boas-vindas**”, escolha o canal de texto onde a mensagem será enviada. Escolher um canal ativa a mensagem.

O canal de boas-vindas não pode ser o do captcha, do jail, do HoneyPot ou do DISCON. Se o canal for excluído, a configuração é esvaziada.

O interruptor no canto superior direito da tela ativa ou desativa a mensagem de boas-vindas. Uma prévia da mensagem é exibida abaixo da tela e é atualizada a cada modificação.

O botão “**Remover o canal**”, exibido sob o seletor quando um canal está escolhido, o remove: a mensagem deixa então de ser publicada em público, e só o cartão de boas-vindas da [Activity do captcha](./captcha.md#activity) continua ativo.

:::info
Para identificar os bots, o RaidProtect precisa da permissão **Gerenciar servidor**. Sem ela, a tela da mensagem de boas-vindas avisa você, e o número do cartão, assim como `{server.human_count}`, também contam os bots.
:::

### Texto e variáveis {#welcome-text}

<SettingsPath to={['Chegadas', 'Mensagem de boas-vindas', 'Conteúdo da mensagem', 'Texto']} />

Escreva sua mensagem em “**Mensagem 1**” (400 caracteres no máximo por mensagem), depois confirme. Deixe todos os campos vazios para enviar só o cartão: a mensagem sai então sem texto, e o cartão e os [botões](#welcome-buttons) aparecem sozinhos, sem a barra de cor.

<SettingsModal name="welcomeText" />

**Várias mensagens sorteadas:** preencha também “**Mensagem 2**” para variar as boas-vindas. Cada chegada recebe uma das mensagens preenchidas, sorteada aleatoriamente, e a prévia da tela mostra a primeira. Você tem 2 mensagens na versão gratuita, 4 com o [Premium](/premium) (“**Mensagem 3 (Premium)**” e “**Mensagem 4 (Premium)**”).

Enquanto você nunca tiver definido um texto, a mensagem usa o padrão, “Bem-vindo(a) `{user.mention}` ao **`{server.name}`**! 🎉”, no idioma do servidor. Você pode usar estas variáveis:

| Variável | Substituída por |
|---|---|
| `{user.mention}` | A menção do membro |
| `{user.name}` | Seu nome de usuário |
| `{user.displayname}` | Seu nome de exibição |
| `{user.id}` | Seu [ID](../guides/id.mdx) |
| `{user.created}` | A data de criação da conta, em tempo relativo (por exemplo “há 3 anos”) |
| `{server.name}` | O nome do servidor |
| `{server.member_count}` | O número de membros do servidor |
| `{server.human_count}` | O número de membros do servidor, sem os bots |
| `{server.id}` | O ID do servidor |

:::tip
`{user.created}` ajuda a sua equipe a identificar num relance uma conta criada no mesmo dia, por exemplo: “Bem-vindo(a) `{user.mention}`, conta criada `{user.created}`.”
:::

### Aparência {#welcome-look}

<SettingsPath to={['Chegadas', 'Mensagem de boas-vindas', 'Conteúdo da mensagem', 'Aparência']} />

O botão “**Aparência**” abre uma janela com dois ajustes:

<SettingsModal name="welcomeLook" />

| Configuração | Opções |
|---|---|
| “**Formato da mensagem**” | “**Embed**” *(padrão)*: o formato clássico, o texto e o cartão em um embed. “**Componentes V2**”: o texto, o cartão e os botões em um único bloco, com o novo layout do Discord. |
| “**Fundo do cartão**” | “**RaidProtect**” *(padrão)*: o degradê RaidProtect. “**Liso claro**” ou “**Liso escuro**”: um fundo liso, sem degradê. “**Cor personalizada**” (<PremiumTag />): a cor de sua escolha, com o seletor de cores “**Cor do fundo (premium)**”. |

Sem Premium, uma cor personalizada não é salva, mas as suas outras escolhas são.

### Opções {#welcome-mention}

<SettingsPath to={['Chegadas', 'Mensagem de boas-vindas', 'Opções']} />

A linha “**Opções**” resume as opções da mensagem. Clique em “**Ajustar**” para alterá-las em uma janela:

<SettingsModal name="welcomeOptions" />

- “**Mencionar membro**”, marcada por padrão: a menção notifica o novo membro quando a mensagem de boas-vindas dele é postada. Ela menciona apenas os recém-chegados, nunca `@everyone` nem os cargos.
- “**Excluir a boas-vindas se o membro sair logo**”, desmarcada por padrão: se o membro sair do servidor em até 30 minutos (24 horas com o [Premium](/premium)), a mensagem de boas-vindas dele é excluída. As saídas em grupo, por exemplo depois de um raid, são tratadas juntas.

### Botões {#welcome-buttons}

<SettingsPath to={['Chegadas', 'Mensagem de boas-vindas', 'Gerenciar botões']} />

Você pode adicionar sob a mensagem botões que levam a um canal do servidor, por exemplo “Ler o regulamento”. Escolha “**Adicionar um botão**”, dê um nome a ele e escolha o canal a vincular.

Você também pode dar a ele um **emoji**: um emoji padrão, ou um emoji deste servidor (`<:nome:id>`, `:nome:` ou o ID dele). Um emoji inválido não impede o salvamento: o botão é criado sem emoji.

Para modificar ou excluir um botão, selecione-o na mesma lista.

Se o seu servidor tem um guia do servidor (Server Guide) com ações, “**Gerenciar botões**” também oferece “**Adicionar a partir do guia do servidor**” (« Reaproveita as ações do seu guia de servidor »). Uma janela “**Botões do guia do servidor**” lista as ações do guia: cada ação marcada vira um botão para o canal dela, com o título e o emoji. Um botão já existente para o mesmo canal é substituído. O total continua dentro do limite abaixo: acima dele, nada é salvo e uma mensagem indica o máximo.

**Limites:** 2 botões na versão gratuita, 4 botões na versão [premium](/premium). Se o Premium expirar, apenas os 2 primeiros botões continuam exibidos.

### Cor <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Dê a sua cor à mensagem de boas-vindas: a barra à esquerda e o cartão ficam no mesmo tom.

Em “**Conteúdo da mensagem**”, clique em “**Cor**” e pegue uma cor da lista ou escolha a sua com “**Cor personalizada**”.

Sem escolha, a mensagem usa a cor do seu [bot personalizado](/premium) ou, se não houver, a cor padrão.

</PremiumCard>

### Afluxo e raids {#welcome-raid}

- **Agrupamento:** quando muitos membros chegam ao mesmo tempo, as chegadas são agrupadas para não inundar o canal.
- **Pausa durante um raid:** enquanto o [modo raid](./raid-mode.md) do RaidProtect ou o [Bloqueio de Entradas](./join-lock.mdx) estiver ativo, nenhuma mensagem de boas-vindas é enviada.

## <BotIcon name="Role" />Cargos automáticos {#autorole}

Os cargos automáticos são dados a cada novo membro assim que ele chega, ou após a aprovação no [captcha](./captcha.md) se ele estiver ativo. Eles substituem o antigo cargo automático do captcha, cuja configuração foi retomada automaticamente.

<SettingsPath to={['Chegadas', 'Cargos automáticos']} />

Selecione um ou mais cargos. Para retirar todos os cargos automáticos, clique em “**Redefinir**”.

<Settings start="autorole" />

**Limites:** 3 cargos na versão gratuita, 10 cargos na versão [premium](/premium).

**Escolha cargos sem permissão:** um cargo dado na chegada não deveria conceder nenhum poder. O RaidProtect recusa:

- os cargos gerenciados por uma integração;
- os cargos acima do dele ou do seu;
- os cargos que dão uma permissão de moderação;
- o cargo não verificado do captcha.

Ele avisa você se um cargo escolhido ganhar permissões mais tarde. Quando um cargo escolhido tem permissões recusadas, o quadro de erro propõe um botão “**Remover essas permissões**” (“**Corrigir @cargo**” se houver vários cargos) que as retira por você. As condições são as mesmas do [Cargo de Tag](./tag-role.md): permissão **Gerenciar cargos**, cargo posicionado mais acima, e nenhuma permissão que você mesmo não tenha.

:::warning
Se o seu servidor usa outro bot para o cargo automático, ele corre o risco de dar o cargo antes do captcha. Substitua-o pelos cargos automáticos do RaidProtect.
:::

## <BotIcon name="Bots" />Chegada de bots {#bots}

O **antibot** do RaidProtect controla os bots que entram no seu servidor.

<SettingsPath to={['Chegadas', 'Bots']} />

- **Cargos dos bots:** dados a cada bot assim que ele chega, **no lugar** dos [cargos automáticos](#autorole). Sem cargo escolhido, os bots recebem os cargos automáticos. **Limites:** 1 cargo na versão gratuita, 15 com o [Premium](/premium).
- **Expulsar bots não autorizados:** todo bot adicionado é expulso, a menos que tenha sido [autorizado](#bypass-bot) antes. Desativado por padrão.
- **Gestão da chegada de bots:** quem pode ativar ou desativar a expulsão, e autorizar um bot com `/bypass bot`.

| Gestão da chegada de bots | Quem pode fazer isso |
|---|---|
| “**Somente o dono**” | O dono do servidor. |
| “**Administradores autenticados**” | Os membros com a permissão Administrador e uma sessão [Authentication Manager](./authentication-manager.mdx) aberta no servidor. |
| “**Administradores**” | Os membros com a permissão Administrador, sem sessão. |

Por padrão, é somente o dono nos servidores que já tinham o RaidProtect, e os administradores autenticados nos novos. O dono do servidor sempre pode, e só ele muda esse ajuste.

Para os cargos dos bots, o RaidProtect recusa os cargos gerenciados por uma integração, os acima do dele ou do seu e os que dão a permissão **Administrador**. Um cargo com permissão de moderação é aceito, com um aviso: reserve-o aos bots de confiança.

### Autorizar um bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

Esse comando segue a [gestão da chegada de bots](#bots): por padrão, é preciso ser o dono do servidor ou um administrador autenticado. Substitua `[bot]` pelo bot a autorizar: ele poderá entrar no servidor **uma vez**, nos 10 minutos seguintes, sem ser expulso. Sem bot, o comando lista os bots atualmente autorizados. Cada autorização é registrada nos seus logs.

:::info
O RaidProtect precisa da permissão “**Expulsar membros**” e de um cargo acima do cargo do bot para expulsá-lo. Caso contrário, o log indica isso e o bot permanece.
:::

## <BotIcon name="Calendar" />Idade mínima da conta {#minage}

Os raids costumam usar contas criadas logo antes. Exija uma idade mínima para as contas Discord dos novos membros: as contas recentes demais são expulsas ou colocadas em espera. O filtro se aplica a cada chegada, não só durante um raid.

<SettingsPath to={['Chegadas', 'Idade mínima da conta']} />

1. Em “**Idade mínima da conta**”, escolha 2 horas, 12 horas, 1 dia ou 2 dias, ou um “**Valor personalizado**” (por exemplo `0y 3d 1h`, 10 anos no máximo).
2. Em “**Ação**”, escolha o que acontece com as contas recentes demais.

Para desativar o filtro, clique em “**Redefinir**”. O RaidProtect precisa da permissão `KICK_MEMBERS`.

<Settings start="minage" />

### Ações {#minage-action}

| Ação | Efeito sobre uma conta muito recente |
|---|---|
| “**Expulsar**” (padrão) | Ela é expulsa a cada tentativa enquanto sua conta for muito recente. |
| “**Quarentena até a idade exigida**” | Ela entra sem ver nada do servidor (através do [cargo Jail](./sanctions.mdx#jail)) e sai da quarentena assim que atinge a idade exigida, na data indicada. |
| “**Reter na entrada**” | Ela fica bloqueada em um [captcha](./captcha.md) que só pode resolver depois que a idade for atingida. |

A conta recebe uma mensagem privada com a data em que terá acesso ao servidor. As expulsões, as quarentenas e os banimentos são registrados no canal de logs.

Duas ações exigem outro ajuste:

- “**Quarentena até a idade exigida**” exige um Cargo de Jail, configurado na aba “**Moderação**” > “**Sanções**”. Sem ele, o RaidProtect propõe configurá-lo ou escolher no lugar “**Banir até a idade exigida**”: a conta sai do servidor e o banimento é removido automaticamente na data certa.
- “**Reter na entrada**” exige um [captcha](./captcha.md) ativo.

### Autorizar uma conta recente demais {#bypass-minage}

<Command name="/bypass minage [user]" />

Substitua `[user]` pelo [ID](../guides/id.mdx) do membro: ele tem 10 minutos para entrar no servidor sem ser bloqueado pela idade exigida. Sem usuário, o comando mostra a lista dos usuários autorizados no momento.

O comando também remove a quarentena de uma conta recente demais. O `/unjail` não a remove: ele indica o comando a usar.

## Perguntas frequentes {#faq}

### Como colocar uma mensagem de boas-vindas no Discord?

Com o RaidProtect, use `/settings`, abra a aba “**Chegadas**” e clique em “**Configurar**” ao lado de “**Mensagem de boas-vindas**”. Escolha um canal: a mensagem é ativada, com um texto padrão e um cartão no nome do membro. Depois você pode mudar o [texto](#welcome-text), a [aparência](#welcome-look) e os [botões](#welcome-buttons).

### Como dar um cargo automaticamente aos novos membros no Discord?

Em `/settings`, abra a aba “**Chegadas**”, clique em “**Configurar**” ao lado de “**Cargos automáticos**” e selecione os cargos. Cada novo membro os recebe assim que chega, ou depois da aprovação no [captcha](./captcha.md) se ele estiver ativo.

### Por que a mensagem de boas-vindas não é enviada?

Verifique se o interruptor está ativado e se um canal está escolhido: se o canal foi excluído, o ajuste é esvaziado. Com um captcha, a mensagem só sai depois da aprovação no captcha. Ela também fica em pausa durante um raid ou um [Bloqueio de Entradas](./join-lock.mdx).

### Como impedir a adição de bots em um servidor Discord?

Ative “**Expulsar bots não autorizados**” nos ajustes da [chegada de bots](#bots): todo bot adicionado é expulso, a menos que você o tenha autorizado antes com `/bypass bot [bot]`.

### A mensagem de boas-vindas é gratuita?

Sim, com o cartão, 2 mensagens sorteadas e 2 botões. O [Premium](/premium) passa para 4 mensagens e 4 botões, e adiciona a cor da mensagem e uma cor personalizada para o fundo do cartão.

### Quando a mensagem de boas-vindas é enviada?

Quando o membro é admitido: assim que ele chega, se o captcha não se aplica, caso contrário após a aprovação no captcha. Ela não é enviada durante um raid ou um Bloqueio de Entradas.

### É possível remover o cartão de boas-vindas?

Não, o cartão de boas-vindas é anexado a cada mensagem de boas-vindas. Por outro lado, você pode mudar o fundo dele na [Aparência](#welcome-look): o degradê RaidProtect, um fundo liso claro ou escuro, ou uma cor de sua escolha com o Premium.

### Quantos cargos automáticos é possível dar?

3 cargos na versão gratuita e 10 com o Premium. Os cargos que carregam uma permissão de moderação são recusados.

### Os cargos automáticos são dados antes do captcha?

Não. Quando o captcha se aplica ao membro, seus cargos automáticos são dados a ele após a aprovação no captcha.

### Qual idade mínima escolher?

Um valor de algumas horas a 1 dia basta para afastar a maioria das contas criadas para um raid, sem incomodar os membros de verdade. O [comando `/setup`](../setup.md) define 6 horas por padrão.

### Uma conta muito recente é banida?

Não, não por padrão: ela é expulsa a cada tentativa. Você também pode colocá-la em quarentena até a idade exigida ou retê-la atrás do captcha. O banimento temporário é apenas um recurso alternativo quando o cargo Jail não está configurado.
