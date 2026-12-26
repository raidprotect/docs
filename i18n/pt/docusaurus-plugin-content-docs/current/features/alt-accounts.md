---
title: "Contas duplicadas no Discord: detectar e sancionar"
heading: "Contas duplicadas: detectá-las e sancioná-las"
sidebar_label: Contas duplicadas
description: "Detecte contas duplicadas no seu servidor Discord, vincule-as com /alt e impeça um membro banido de voltar com uma segunda conta."
keywords: ["conta fake", "segunda conta", "outra conta", "conta secundária", "burlar ban", "banido voltou", "evasão de ban"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Você bane um membro do seu servidor Discord, e ele volta no dia seguinte com uma segunda conta. As **contas duplicadas** do RaidProtect permitem que sua equipe declare que várias contas pertencem à mesma pessoa. As [sanções](./sanctions.mdx) de uma se estendem então às outras.

<ExperimentCard title="Identity Update">

A **Identity Update** é um experimento exclusivo para servidores <PremiumTag />.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Para que serve:** vincular as contas de uma mesma pessoa, para que ela não escape das sanções.
- <BotIcon name="Alert" />**Padrão:** no captcha, uma provável conta duplicada alerta sua equipe; o bot só vincula sozinho as contas com confiança “**Forte**”.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Moderação', 'Contas duplicadas']} />

</InBrief>

## <BotIcon name="User" />Como funcionam as contas duplicadas? {#working}

Um **grupo** reúne as contas que sua equipe considera como uma mesma pessoa. Os grupos são próprios do seu servidor: nada é compartilhado com outros servidores. Uma conta entra em um grupo de duas formas:

- **Pela sua equipe**, com o [comando `/alt`](#alt).
- **Pelo captcha**: a [Activity do captcha](./captcha.md#activity-alts) pode vincular sozinha duas contas com certeza de serem a mesma pessoa, ou [alertar sua equipe](#alerts) sobre um vínculo provável. Ela se baseia no dispositivo, [nunca no endereço IP](#ip).

Depois que as contas são vinculadas:

- **Sanções compartilhadas** <PremiumTag />: banimento, expulsão, mute, jail e timeout se estendem às outras contas do grupo, conforme o [modo](#modes) que você escolhe para cada sanção. A sanção continua no nome da conta visada, as outras recebem o status dela. Os timeouts e mutes aplicados pelo AutoMod do Discord também se estendem.
- **Remoção conjunta**: remover a sanção de qualquer uma das contas a remove para todas.
- **Busca agrupada**: [buscar as sanções](./sanctions.mdx#search) de uma conta também mostra as das outras contas do grupo.
- **Logs**: os vínculos, as remoções e as mudanças de conta principal são registrados nos [logs de moderação](./moderation.mdx#logs). O log de uma sanção cita as contas vinculadas com o nome de usuário delas e, no formato embed, traz um botão “**Contas vinculadas**” que abre o painel `/alt` do membro sancionado.

Uma sanção **nunca** se estende às contas que moderam o servidor (administração, gerenciamento do servidor, banimento, expulsão ou castigo de membros), ao dono nem aos bots.

**Limites:** nenhum quanto ao número de contas por grupo nem ao número de grupos. Uma sanção se estende a **10 contas vinculadas** de uma vez: as seguintes são sancionadas na próxima mensagem ou na chegada, e o botão sob a sanção as sanciona imediatamente.

## <BotIcon name="Invite" />Vincular contas com /alt {#alt}

<Command name="/alt [membro] [outra]" />

<Settings start="alt:panel" />

- **Sem opção**, o comando mostra a lista dos grupos de contas vinculadas do servidor. O botão “**Vincular contas**” vincula ali dois membros do servidor, ou duas contas ausentes pelos IDs.
- **Com `[membro]`**, mostra o grupo dessa conta, ou só essa conta se ela não estiver vinculada a nenhuma outra. Cada conta aparece com seu estado (banida do servidor, no servidor, fora do servidor, em quarentena), a conta principal em primeiro.
- **Com `[membro]` e `[outra]`**, vincula diretamente as duas contas, declaradas como a mesma pessoa.

Substitua `[membro]` e `[outra]` pela menção ou pelo [ID](../guides/id.mdx) das contas desejadas. Os bots não podem ser vinculados. Os botões do `/alt` exigem a mesma permissão que o comando.

Se uma das contas do grupo já estiver banida, as contas vinculadas compartilham o mesmo ban <PremiumTag />. O RaidProtect propõe “**Banir também**” as outras contas, “**Remover o banimento**” da conta banida para todas, ou decidir “**Mais tarde**”.

### Gerenciar um grupo {#manage-group}

No painel de um grupo, “**Vincular um membro**” adiciona uma conta: um membro do servidor, ou o ID do Discord de uma conta ausente do servidor. Cada conta também tem seu menu « ... »:

- “**Conta principal**” a torna a conta que permanece quando [Uma conta por pessoa](#single-account) está ativo.
- “**Abrir o /alt dela**” mostra o painel dela.
- “**Remover do grupo**” desfaz o vínculo. Uma conta removida deixa de ser tratada como a mesma pessoa, mas se foi banida junto com o grupo, continua banida.

Você também encontra as contas vinculadas de um membro na [visão de moderação `/modview`](./moderation.mdx#modview), com o botão “**Gerenciar**”.

## <BotIcon name="Settings" />Configuração das contas duplicadas {#config}

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Moderação**”.
3. Clique em “**Configurar**” ao lado de “**Contas duplicadas**”.

<Settings start="alts" />

A tela abre no ajuste [Uma conta por pessoa](#single-account), seguido das sanções das contas vinculadas.

### Sanções das contas vinculadas <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderação', 'Contas duplicadas', 'Sanções das contas vinculadas']} />

<PremiumCard only compact>

Para cada sanção, escolha como ela se estende ao grupo: clique em “**Editar**”, depois escolha um modo para cada uma. O seletor “**Definir tudo como…**” da tela aplica o mesmo modo a todas as sanções de uma vez.

</PremiumCard>

<SettingsModal name="altsModes" />

| Modo | Efeito | Sanções envolvidas |
|---|---|---|
| “**Imediato**” *(padrão)* | Banimento: todas as contas vinculadas são banidas imediatamente, presentes ou não. Expulsão: as contas vinculadas presentes no servidor também são expulsas. Mute, jail e timeout: as contas presentes são sancionadas imediatamente, as outras na chegada. | Todas |
| “**Presentes na hora, as outras na chegada**” | As contas presentes são banidas imediatamente, as contas ausentes são banidas se entrarem no servidor durante o ban. | Banimento |
| “**Armadilha**” | Somente a conta visada é sancionada. Outra conta do grupo que chegue ou escreva durante a sanção é considerada uma evasão e recebe a [sanção de evasão](#evasion). | Todas, exceto a expulsão |
| “**Desativado**” | A sanção atinge apenas a conta escolhida. | Todas |

### Sanção em grupo {#group-sanction}

Quando uma sanção se estende a várias contas, o histórico ([`/sanctions`](./sanctions.mdx#search), `/modview`) mostra **uma única sanção de grupo**, por exemplo “**Banimento em grupo**”. Ela lista as contas envolvidas (“**Contas**”) com o estado de cada uma.

- Cancelar, excluir ou editar (motivo, duração) a sanção de grupo age sobre todas as contas ao mesmo tempo.
- Cada conta mantém sua própria linha, marcada “Faz parte da sanção em grupo”. É a única que ela vê em `/minhas-sanções`.

### Sanção de evasão {#evasion}

<SettingsPath to={['Moderação', 'Contas duplicadas', 'Sanção de evasão']} />

Ela se aplica a uma conta vinculada tratada no modo “**Armadilha**”: ela entra no servidor ou escreve nele durante a sanção do grupo. Clique em “**Editar**”, depois escolha a “**Sanção**” e, se necessário, a “**Duração**”:

- “**Resto da sanção**” *(padrão)*: a conta compartilha a sanção do grupo até o fim, sem sanção em seu nome.
- **Uma sanção** (Banimento, Expulsão, Mute, Jail ou Timeout): ela é aplicada em seu nome, com sua própria duração, e depois vale para todo o grupo. Um mute ou um jail volta se a conta sair do servidor e entrar de novo. Deixe a duração vazia para uma sanção definitiva (ex.: `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Um timeout sempre exige uma duração, de no máximo 28 dias. O mute e o jail exigem que seu [cargo](./sanctions.mdx#config) esteja configurado.
:::

### Uma conta por pessoa {#single-account}

<SettingsPath to={['Moderação', 'Contas duplicadas', 'Uma conta por pessoa']} />

Clique em “**Ativar**” para que só a **conta principal** de cada grupo circule no servidor. As outras contas são colocadas em **quarentena** com o [cargo de jail](./sanctions.mdx#jail) (sanção “**Quarentena**” no histórico). Elas saem sozinhas se virarem a conta principal ou forem removidas do grupo.

:::info
Essa configuração exige um [cargo Jail](./sanctions.mdx#jail). Se não houver, uma janela propõe “**Ativar e configurar o jail**”: a configuração é ativada, e as contas secundárias são colocadas em quarentena assim que o cargo existir.
:::

Para mudar a conta principal de um grupo, use `/alt` com uma das contas e depois o seletor “**Editar uma conta do grupo**”.

O RaidProtect registra se um vínculo veio da sua equipe ou do bot (o [captcha](./captcha.md#activity-alts)). Confirmar manualmente um vínculo criado pelo bot o torna um vínculo da sua equipe, e um vínculo criado pela sua equipe nunca volta a ser um vínculo do bot.

### Alertas de conta duplicada {#alerts}

<SettingsPath to={['Moderação', 'Contas duplicadas', 'Alertas de conta duplicada']} />

Sua equipe é alertada em dois casos:

- **No captcha**, quando um recém-chegado provavelmente está ligado a um membro do seu servidor. Sua equipe escolhe vincular ou não. Um vínculo feito automaticamente não alerta.
- **Em uma sanção**, quando o RaidProtect conhece prováveis contas duplicadas do membro sancionado. Elas são indicadas na confirmação da sanção ou por um alerta “**Provável conta duplicada: … (membro punido)**”.

Clique em “**Limites**” ou “**Canal e cargo**” para ajustar esses alertas. O resumo da linha descreve cada limite e cita o canal e o cargo.

**Limites:**

| Configuração | Valores | Padrão |
|---|---|---|
| “**Limite de alerta**” | “**Nunca**” (as dúvidas ficam nos logs do captcha), “**Baixo**”, “**Provável**” ou “**Forte**”: a confiança a partir da qual a equipe é alertada | Provável |
| “**Limite de vínculo automático**” | “**Provável**”, “**Forte**” ou “**Nunca automático**”: a confiança a partir da qual o captcha vincula sozinho. A equipe e os grupos já formados nunca são vinculados automaticamente | Forte |

O limite de alerta permanece estritamente inferior ao limite de vínculo automático.

**Canal e cargo:**

- “**Canal de alerta**”: opcional. Sem canal escolhido, os alertas vão para o canal das [denúncias](./reports.md), depois para os logs do captcha, sem menção.
- “**Menção**”: um cargo, `@everyone` ou `@here`. O cargo é avisado no primeiro suspeito, depois a cada 5 alertas ou a cada hora.
- “**Criar o canal**” e “**Criar o cargo**”: o RaidProtect cria um canal #alertas-contas-duplicadas, fechado para `@everyone`, e um cargo “Alertas contas duplicadas”. Uma caixa marcada prevalece sobre o canal ou o cargo selecionado.

**Tratar um alerta:** cada conta provável tem sua linha e seu menu « ... ». Escolha “**Vincular**” ou “**Manter sem vínculo**” para uma dúvida, “**Desvincular**” ou “**Manter vinculada**” para um vínculo feito automaticamente. Uma escolha substitui o menu pelo resultado e pelo nome de quem decidiu; o alerta é tratado quando todas as suas linhas são.

## Perguntas frequentes {#faq}

### Como saber se um membro tem uma conta duplicada no Discord?

Com o [captcha](./captcha.md#activity-alts) do RaidProtect, um recém-chegado provavelmente controlado pela mesma pessoa que um membro do seu servidor é sinalizado à sua equipe. Para ver as contas já vinculadas a um membro, use `/alt` com a menção ou o [ID](../guides/id.mdx) dele.

### Como impedir que um membro banido volte com outra conta?

Vincule as contas dele com `/alt`. No modo “**Imediato**”, banir uma bane também todas as outras, mesmo as que não estão no servidor. A extensão das sanções é reservada aos servidores [Premium](/premium).

### Como proibir contas duplicadas em um servidor Discord?

Ative [Uma conta por pessoa](#single-account): só a conta principal de cada grupo mantém acesso ao servidor, as outras são colocadas em quarentena com o cargo de jail. O ajuste age sobre as contas vinculadas, pela sua equipe ou pelo captcha.

### As contas duplicadas são compartilhadas entre servidores?

Não. Os grupos são próprios do seu servidor e nada é compartilhado com outros servidores.

### O RaidProtect usa o endereço IP para detectar contas duplicadas? {#ip}

Não. Nunca obtemos o endereço IP: o bot não o recebe do Discord, e a [Activity do captcha](./captcha.md#privacy) passa pelo proxy do Discord, que não o repassa. As contas duplicadas são vinculadas pela sua equipe com `/alt`, ou detectadas pela verificação do dispositivo, feita com o consentimento do membro. Um vínculo que se baseia apenas no dispositivo nunca é aplicado automaticamente: ele é proposto à sua equipe. Para saber mais, leia nosso artigo sobre [o captcha e a verificação no Discord](/learn/captcha-discord#alts).

### O que acontece quando removo o banimento de uma das contas?

Remover a sanção de uma das contas a remove para todas as contas do grupo.

### Posso vincular uma conta que não está no meu servidor?

Sim. No painel `/alt`, clique em “**Vincular um membro**” e informe o ID do Discord dela.

### Quem pode usar /alt?

Os membros que têm a permissão **Banir membros**.
