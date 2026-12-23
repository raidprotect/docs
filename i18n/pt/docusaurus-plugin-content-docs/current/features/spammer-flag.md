---
title: Contas sinalizadas pelo Discord
description: "O RaidProtect pune as contas que o Discord sinaliza como spammers ou com atividade incomum de DM: quarentena, expulsão ou banimento, assim que a conta chega."
---

O Discord sinaliza certas contas como spammers, mas as deixa entrar nos servidores. A funcionalidade **Contas sinalizadas pelo Discord** do RaidProtect, reservada aos servidores [Premium](/pt/premium), aplica uma sanção a essas contas: quando chegam, e assim que um membro já presente é sinalizado.

<PremiumCard only />

## ❓ Funcionamento {#working}

O RaidProtect lê os sinais que o Discord torna visíveis, sem nenhuma requisição adicional. Existem dois sinais, cada um com a sua sanção:

| Sinal | O que é | Duração |
|---|---|---|
| “**Conta sinalizada como spammer**” | O Discord oculta as mensagens da conta atrás de um aviso. | O sinal permanece até o Discord retirá-lo. |
| “**Atividade de DM incomum**” | A conta envia mensagens privadas em massa. | O Discord o retira por conta própria, em geral em algumas horas. |

:::info Somente na versão beta
O sinal “**Atividade de DM incomum**” só está disponível na versão beta do RaidProtect.
:::

## 🛠️ Configuração {#config}

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Chegadas**”.
3. Clique em “**Configurar**” ao lado de “**Contas sinalizadas pelo Discord**”.
4. Ative a funcionalidade e depois escolha a sanção de cada sinal.

Agir sobre as contas sinalizadas é reservado aos servidores Premium: sem Premium, a tela pode ser consultada, mas nenhuma sanção é aplicada.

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

O cargo do RaidProtect deve estar **acima** do cargo mais alto do membro, e o RaidProtect deve ter a permissão correspondente (“**Gerenciar cargos**”, “**Expulsar membros**” ou “**Banir membros**”). Caso contrário, a sanção não é aplicada.

## Perguntas frequentes {#faq}

### Por que um membro sinalizado não é sancionado?

Verifique se a funcionalidade está ativada, se o servidor é Premium, se a sanção não é “**Não fazer nada**” e se o membro não é um bot nem da equipe. O cargo do RaidProtect também deve estar acima do dele.

### Um membro está em quarentena, como liberá-lo?

Não com `/unjail`: a quarentena é levantada quando o Discord retira o sinal. Se você acha que é um erro, desative a funcionalidade ou mude a sanção do sinal para “**Não fazer nada**”.

### O que acontece se o meu servidor perder o Premium?

Nenhuma sanção é mais aplicada, e as quarentenas em andamento são levantadas na próxima mensagem ou na próxima atualização do membro.
