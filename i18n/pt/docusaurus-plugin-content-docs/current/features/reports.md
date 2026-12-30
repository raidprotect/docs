---
title: "Denúncia no Discord: deixe seus membros alertarem"
heading: "Denúncias: deixe seus membros alertarem você"
sidebar_label: Denúncias
description: "Deixe seus membros denunciarem uma mensagem ou um perfil no seu servidor Discord. Seus moderadores recebem um alerta e tratam tudo a partir de um único canal."
keywords: ["reclamação", "denunciar membro", "denunciar mensagem", "chamar os mods", "report", "avisar moderadores"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Seus moderadores não conseguem ler todos os canais do seu servidor Discord o tempo todo, mas seus membros veem os problemas passar. Com a **denúncia** do RaidProtect, eles alertam a sua equipe sobre uma mensagem ou um membro suspeito, com um clique direito, um botão ou o comando `/report`. Cada alerta chega a um canal em que seus moderadores podem tratá-lo e sancionar.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Para que serve:** receber no mesmo lugar tudo o que seus membros julgam suspeito.
- <BotIcon name="ChannelText" />**Por padrão:** os alertas chegam ao seu canal de logs geral e mencionam `@here`.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Moderação', 'Denúncias']} />

</InBrief>

## <BotIcon name="Report" />Como denunciar uma mensagem ou um membro? {#working}

Depois que as denúncias estão [ativadas](#config), seus membros têm 4 métodos. Após um clique direito ou o comando, uma janela se abre para informar o motivo.

1. **Clique direito em uma mensagem:** escolher “**Aplicativos**” e depois “**Denunciar Mensagem**”.
2. **Clique direito em um perfil:** escolher “**Aplicativos**” e depois “**Denunciar Usuário**”.
3. **Botão de um painel de informação:** se a funcionalidade “Denúncia” estiver ativada em um [painel `/display public`](./display.mdx), um botão “**Denunciar um membro**” aparece diretamente sob o painel.
4. **Comando `/report`:** ele pode ser usado em qualquer canal do servidor.

<Command name="/report (member)" />

Troque `(member)` pelo usuário desejado.

### O que o membro pode denunciar {#content}

Para um membro, denunciado por um clique direito no perfil ou com `/report`, a janela também pergunta o que está errado: foto de perfil, nome de usuário, bio, atividade em voz ou atividade em mensagens privadas.

Ela também oferece “**Mensagens no servidor**”. O tópico da denúncia reúne então as últimas mensagens do canal, **incluindo as apagadas**: elas aparecem marcadas como apagadas, e o membro denunciado aparece em negrito. O RaidProtect volta tão longe quanto as [mensagens em memória](./logs.md#cache): 30 minutos, ou 24 horas em um servidor <PremiumTag />.

:::info
Ativar as denúncias também ativa o [cache de mensagens](./moderation.mdx#snipe): é ele que permite anexar o conteúdo denunciado ao alerta.
:::

## <BotIcon name="Settings" />Configuração das denúncias {#config}

1. Execute o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Moderação**”.
3. Clique em “**Configurar**” ao lado de “**Denúncias**”.
4. Clique em “**Ativar**” à direita do título da tela para ligar o sistema de denúncias.

Todas as configurações abaixo ficam nesta tela.

<Settings start="reports" />

### Configurar o canal {#config-channel}

<SettingsPath to={['Moderação', 'Denúncias', 'Recebimento de denúncias']} />

Clique em “**Editar**” e depois selecione o canal desejado (_ex.: #denuncias ou #reports_). Você também pode marcar “**Criar um canal para mim**” para que o RaidProtect crie um canal privado `denúncias`.

Se você não selecionar nenhum canal, ou selecionar o canal de logs, as denúncias seguem o seu canal de logs geral.

<SettingsModal name="reportChannel" />

:::warning
O canal deve ser reservado a moderadores e administradores, a fim de garantir uma gestão correta das denúncias.
:::

### Configurar o cargo de notificação {#config-role}

<SettingsPath to={['Moderação', 'Denúncias', 'Cargo de notificação']} />

Clique em “**Editar**” e depois selecione o cargo a mencionar (_ex.: @Moderador ou @Notifs reports_), ou marque uma “**Outra menção**”: `@everyone`, `@here` ou “**Criar um cargo para mim**” (o RaidProtect cria o cargo `Nova denúncia`).

Sem cargo configurado, é `@here` que é mencionado.

<SettingsModal name="reportRole" />

### Agrupamento das denúncias {#group}

<SettingsPath to={['Moderação', 'Denúncias', 'Agrupamento']} />

Quando várias denúncias visam o mesmo membro, você pode recebê-las juntas ou separadas. Clique em “**Ativar**” ou “**Desativar**”:

- **Ativado** *(padrão)*: elas são agrupadas em um único alerta. As denúncias seguintes se somam a ele, por exemplo “**3 mensagens & 1 perfil denunciado por 2 usuários**”.
- **Desativado**: cada denúncia cria o próprio alerta.

<a id="config-notify"></a>

### Notificação do denunciante {#notify}

<SettingsPath to={['Moderação', 'Denúncias', 'Notificação do denunciante']} />

Clique em “**Editar**” para escolher o que o membro que fez a denúncia recebe em DM depois que a denúncia é tratada:

| Nível | Efeito |
|---|---|
| **Desativado** | Os denunciantes não recebem nenhuma notificação. |
| **Somente tratamento** *(padrão)* | Informa-se ao denunciante que a sua denúncia foi processada. |
| **Com o desfecho** | Indica-se se a denúncia foi aceita ou recusada. |
| **Com o moderador** | Indica-se também qual moderador processou a denúncia. |

O denunciante recebe apenas uma mensagem por denúncia, mesmo que ela tenha sido agrupada com outras.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Cargo de confiança <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderação', 'Denúncias', 'Cargo de confiança']} />

<PremiumCard only compact>

O “**Cargo de confiança**” permite que seus membros mais confiáveis ajam imediatamente em caso de urgência. Quando um membro com esse cargo faz uma denúncia, ele pode marcar “**Ação preventiva**”: o usuário denunciado recebe um **timeout preventivo de 24 horas**, enquanto um moderador não trata a denúncia.

Clique em “**Editar**” e depois selecione o cargo, ou marque “**Criar um cargo para mim**” (o RaidProtect cria o cargo `Denunciante de confiança`). Deixe o campo vazio para desativar o cargo de confiança.

Funcionamento do timeout preventivo:

- Ele é **silencioso**: o usuário denunciado não recebe DM enquanto um moderador não confirmar a sanção.
- O motivo dele é “**Sanção preventiva:**” seguido do motivo da denúncia.
- Se a denúncia for sobre uma mensagem, essa mensagem é excluída.
- O alerta é marcado como urgente: a menção é precedida de “**🛑 Denúncia urgente**”.
- A sanção fica vinculada à denúncia: o moderador que a processa pode confirmá-la ou cancelá-la.

</PremiumCard>

### Reputação dos denunciantes {#bad-reporters}

<SettingsPath to={['Moderação', 'Denúncias', 'Falsos denunciantes']} />

Alguns membros denunciam errado, vez após vez. Clique em “**Editar**” para abrir a janela “**Reputação dos denunciantes**” e decidir o que fazer quando muitas denúncias deles são recusadas:

| Configuração | Função | Valores | Padrão |
|---|---|---|---|
| **Limite** | Número de denúncias recusadas antes da ação | 3, 5, 6, 10 ou 15 | “**Desativado**” |
| **Janela** | Período de cálculo | 7, 14, 30, 60 ou 90 dias | 30 dias |
| **Ação** | O que acontece quando o limite é atingido | Veja abaixo | “**Notificar os moderadores**” |
| **Sanção** | A sanção aplicada ao falso denunciante | Aviso, Timeout, Expulsão ou Banimento | Aviso |

As ações possíveis:

- “**Notificar os moderadores**”: um alerta é enviado com o botão “**Bloquear as denúncias**” e um botão de sanção (ex.: “**Avisar o denunciante**”).
- “**Bloquear automaticamente**”: o membro não pode mais enviar denúncias.
- “**Punir automaticamente**”: a sanção configurada é aplicada.
- “**Bloquear e punir**”: combina as duas ações anteriores.

<SettingsModal name="reportBad" />

Você também pode bloquear um membro das denúncias por conta própria a qualquer momento com o [comando `/block`](./utilities.mdx#block).

:::info
Se o seu servidor tiver um [cargo Mute](./sanctions.mdx#mute), um timeout mais longo que o seu [limite de Mute](./sanctions.mdx#mute-threshold) passa por esse cargo.
:::

## <BotIcon name="Sanctions" />Gerenciar as denúncias {#manage}

Cada denúncia chega ao canal configurado na forma de um alerta com várias ações:

- “**Assumir**” avisa os outros moderadores de que você está cuidando dessa denúncia. O botão passa então a “**Assumido**”.
- “**Sancionar este membro…**” é um menu, disponível depois que a denúncia é assumida. Ele aplica diretamente uma sanção ao usuário denunciado, sem sair do canal de denúncias.
- “**Resolvido**” marca a denúncia como aceita, sem sancionar o usuário denunciado. Use-o se a denúncia é válida mas a situação já foi resolvida: advertência, mensagem apagada pelo autor…
- “**Recusar**” descarta uma denúncia que não é legítima. As recusas contam para a [reputação dos denunciantes](#bad-reporters).

:::note
Garanta que seus moderadores saibam usar essas ações, e incentive seus membros ativos a denunciar de forma responsável.
:::

## Perguntas frequentes {#faq}

### Como denunciar um membro ou uma mensagem?

Um membro pode clicar com o botão direito em uma mensagem ou em um perfil, escolher “**Aplicativos**” e depois “**Denunciar Mensagem**” ou “**Denunciar Usuário**”. Ele também pode usar o botão de um painel de informação, ou o comando `/report (membro)` em qualquer canal: o motivo é então digitado em uma janela.

### Como adicionar um botão de denúncia em um servidor Discord?

Crie um [painel de informação](./display.mdx) com `/display public` e ative a funcionalidade “Denúncia”. Um botão “**Denunciar um membro**” aparece sob o painel, no canal que você escolher.

### Para onde vão as denúncias?

Elas são enviadas ao canal de denúncias que você configura ou, na falta dele, ao seu canal de logs geral. Esse canal deve ser reservado aos moderadores e administradores para garantir um tratamento correto das denúncias.

### Qual cargo é mencionado a cada denúncia?

O cargo de notificação que você configura, ou `@everyone`. Sem configuração, o RaidProtect menciona `@here`.

### O membro que denuncia é avisado do desfecho?

Sim, por padrão: ele recebe uma mensagem privada quando a denúncia foi tratada. Você também pode informar a ele o desfecho e o nome do moderador, ou não enviar nada, com a configuração [Notificação do denunciante](#notify).

### Dá para ver as mensagens apagadas de um membro denunciado?

Sim, se a denúncia envolver as “**Mensagens no servidor**”: o tópico reúne as últimas mensagens do canal, inclusive as que foram apagadas, no limite de 30 minutos (24 horas em um servidor [Premium](/premium)).

### Como limitar as denúncias falsas?

A configuração “**Falsos denunciantes**” age sobre os membros cujas denúncias são recusadas com frequência. Você define um limite e uma janela de cálculo, e depois uma ação: notificar os moderadores, bloquear as denúncias, sancionar, ou os dois. Você também pode bloquear um membro manualmente com o [comando `/block`](./utilities.mdx#block).

### As denúncias do RaidProtect são gratuitas?

Sim. Só o [cargo de confiança](#trusted-role) e a memória das mensagens estendida a 24 horas são reservados aos servidores [Premium](/premium).
