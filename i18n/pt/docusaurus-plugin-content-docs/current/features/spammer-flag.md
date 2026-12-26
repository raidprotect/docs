---
title: "Contas spammer do Discord: bloqueie-as na entrada"
heading: "Bloquear as contas sinalizadas pelo Discord"
sidebar_label: Contas sinalizadas pelo Discord
description: "Coloque em quarentena, expulse ou bana as contas que o Discord sinaliza como spammers, assim que entrarem no seu servidor Discord."
keywords: ["conta suspeita", "spammer", "selo de spammer", "conta sinalizada", "conta de spam"]
---

O Discord sinaliza algumas contas como spammers, mas deixa que elas entrem nos servidores. Com a funcionalidade **Contas sinalizadas pelo Discord**, o RaidProtect aplica uma sanção a essas contas: quando entram e assim que um membro já presente é sinalizado.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Para que serve:** afastar as contas spammer já conhecidas pelo Discord antes que atrapalhem os seus membros.
- <BotIcon name="Sanctions" />**Por padrão:** com a funcionalidade ativada, uma conta sinalizada é colocada em quarentena.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Chegadas', 'Contas sinalizadas pelo Discord']} />

</InBrief>

## <BotIcon name="Warning" />Como o RaidProtect identifica as contas sinalizadas? {#working}

O próprio Discord coloca um sinal nessas contas. O RaidProtect lê os sinais que o Discord torna visíveis, sem nenhuma requisição adicional. Existem dois, e você escolhe uma sanção para cada um:

| Sinal | O que é | Duração |
|---|---|---|
| “**Conta sinalizada como spammer**” | O Discord oculta as mensagens da conta atrás de um aviso. | O sinal permanece até o Discord retirá-lo. |
| “**Atividade de DM incomum**” | A conta envia mensagens privadas em massa. | O Discord o retira por conta própria, em geral em algumas horas. |

<ExperimentCard title="Atividade de DM incomum">

Este sinal está em experimentação, disponível apenas na versão beta do RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Configurar as sanções {#config}

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Chegadas**”.
3. Clique em “**Configurar**” ao lado de “**Contas sinalizadas pelo Discord**”.
4. Ative a funcionalidade e depois escolha a sanção de cada sinal.

Sem Premium, a tela continua consultável, mas nenhuma sanção é aplicada.

### As sanções {#actions}

| Sanção | Efeito |
|---|---|
| “**Não fazer nada**” | O sinal é ignorado. |
| “**Quarentena**”, padrão | O membro recebe o [cargo de jail](./sanctions.mdx#jail). A quarentena é levantada quando o Discord retira o sinal. |
| “**Expulsão**” | O membro é expulso, e de novo quando voltar, se ainda estiver sinalizado. |
| “**Banimento**” | Definitivo para o sinal de conta spammer; para a atividade de DM, até o fim do sinal. |

- **A quarentena exige um cargo de jail** configurado na aba “**Moderação**” > “**Sanções**”. Sem ele, o RaidProtect se recusa a ativá-la e avisa você.
- **`/unjail` não levanta a quarentena**: ela termina quando o Discord retira o sinal, ou quando você desativa a funcionalidade.
- **Dois sinais ao mesmo tempo**: a sanção mais pesada das duas se aplica.

As sanções aparecem em [`/sanctions`](./sanctions.mdx#search) com o moderador “**Sinal do Discord**”.

### Quem nunca é alvo {#exempt}

- os **bots**;
- a **equipe**: os membros que têm a permissão “**Gerenciar servidor**” ou “**Gerenciar mensagens**” (os administradores também estão cobertos).

### Permissões necessárias {#permissions}

O cargo do RaidProtect deve estar **acima** do cargo mais alto do membro, e o RaidProtect precisa ter a permissão correspondente à sanção. Caso contrário, a sanção não é aplicada.

| Sanção | Permissão do RaidProtect |
|---|---|
| Quarentena | “**Gerenciar cargos**” |
| Expulsão | “**Expulsar membros**” |
| Banimento | “**Banir membros**” |

## Perguntas frequentes {#faq}

### Como bloquear contas spammer no Discord?

Com um servidor [Premium](/premium), ative “**Contas sinalizadas pelo Discord**” na aba “**Chegadas**” do `/settings` e escolha quarentena, expulsão ou banimento. A sanção é aplicada assim que a conta entra. Para membros que fazem spam sem serem sinalizados pelo Discord, use o [anti-spam](./anti-spam.mdx).

### Por que o Discord sinaliza uma conta como spammer?

Quem decide é o Discord, não o RaidProtect. Uma conta sinalizada como spammer tem as mensagens ocultas atrás de um aviso. O sinal “**Atividade de DM incomum**” visa as contas que enviam mensagens privadas em massa.

### O RaidProtect pode remover um sinal de spam?

Não, só o Discord pode removê-lo. O RaidProtect levanta a quarentena quando o sinal desaparece.

### Por que um membro sinalizado não é sancionado?

Verifique se a funcionalidade está ativada, se o servidor é Premium, se a sanção não é “**Não fazer nada**” e se o membro não é um bot nem da equipe. O cargo do RaidProtect também deve estar acima do dele.

### Um membro está em quarentena, como liberá-lo?

Não com `/unjail`: a quarentena é levantada quando o Discord retira o sinal. Se você acha que é um erro, desative a funcionalidade ou mude a sanção do sinal para “**Não fazer nada**”.

### O que acontece se o meu servidor perder o Premium?

Nenhuma sanção é mais aplicada, e as quarentenas em andamento são levantadas na próxima mensagem ou na próxima atualização do membro.
