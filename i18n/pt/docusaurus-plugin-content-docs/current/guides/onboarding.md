---
title: "Integração do Discord e captcha: como fazer funcionar juntos"
sidebar_label: Processo de integração e captcha
description: "O canal de verificação está invisível para os novos membros? Ajuste o Processo de integração do Discord para que eles consigam passar pelo captcha."
keywords: ["integração do Discord", "perguntas de entrada", "canais padrão", "tela de boas-vindas"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

O **Processo de integração** do Discord escolhe os canais que seus novos membros veem. Se `#verificação` não está entre eles, eles não encontram o [captcha](../features/captcha.md) e ficam bloqueados na entrada. Na maioria dos casos, o RaidProtect corrige o problema para você: comece pela etapa 1.

O Processo de integração fica em **Configurações do servidor** > **Processo de integração**. Para a mensagem de boas-vindas e os cargos automáticos do RaidProtect, consulte a página [Chegadas e boas-vindas](../features/onboarding.md).

## <BotIcon name="Settings" />Etapa 1: deixar o RaidProtect corrigir {#auto-fix}

1. Execute o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Chegadas**”.
3. Clique em “**Configurar**” ao lado de “**Captcha**”.
4. Se um aviso indicar que o canal de verificação **não está visível por padrão**, clique em:
   - “**Mover para** _categoria_” para colocar o canal em uma categoria já visível para os novos membros;
   - ou “**Criar uma nova categoria**” para que criemos uma categoria “Boas-vindas” adicionada aos canais padrão.

O canal mantém suas permissões quando é movido.

<Settings start="captcha" />

A mesma tela sinaliza os **vazamentos** do cargo `@Não verificado`: um cargo dado pelo Processo de integração que contorna a verificação, ou um canal ainda visível para os membros em verificação. O botão “**Corrigir**” fecha os canais em questão. Veja os [alertas da tela Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Etapa 2: verificar as permissões do canal {#permissions}

O RaidProtect define ele mesmo as permissões do canal `#verificação` e do cargo `@Não verificado`. Se você as modificou, verifique-as:

1. Clique com o botão direito no canal `#verificação`, depois em “**Editar canal**”.
2. Abra a aba “**Permissões**” e verifique se:
   - `@everyone` **não tem** a permissão de ver o canal;
   - `@Não verificado` **tem** as permissões **ver o canal** e **ler o histórico de mensagens**;
   - `@Não verificado` **não pode** enviar mensagens. É normal: a verificação é feita com o botão “**Verificar**”.

## <BotIcon name="ChannelText" />Etapa 3: verificar os canais padrão {#default-category}

Se você prefere corrigir à mão, sem a etapa 1:

1. Abra **Configurações do servidor** > **Processo de integração**.
2. Na seção **Canais padrão**, verifique se a categoria que contém `#verificação` está marcada.
3. Se não estiver, marque-a ou mova `#verificação` para uma categoria marcada.
4. Salve as alterações.

![Captura de tela da verificação da categoria de integração](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Etapa 4: refazer a verificação no RaidProtect {#refresh-config}

<SettingsPath to={['Chegadas', 'Captcha']} />

Se um quadro ainda estiver exibido, clique em “**Atualizar**”. Quando o quadro desaparece, o captcha funciona corretamente.

## <BotIcon name="User" />Etapa 5: testar com outra conta {#test-account}

1. Entre no servidor com outra conta Discord.
2. Verifique se o canal `#verificação` está visível na chegada.
3. Clique em “**Verificar**”, depois resolva o quebra-cabeça.
4. Verifique se a conta agora tem acesso aos outros canais.

## <BotIcon name="Warning" />Problemas frequentes e soluções {#common-issues}

| Problema | Solução |
|---------|----------|
| O canal `#verificação` continua invisível | Clique em “**Mover para** _categoria_” na tela Captcha, ou coloque o canal em uma **categoria marcada** do Processo de integração. |
| O cargo `@Não verificado` não consegue escrever | É normal: o membro clica em “**Verificar**”. |
| Um membro não verificado vê outros canais | Clique em “**Corrigir**” no quadro de vazamento da tela Captcha e retire os cargos que o Processo de integração dá na chegada. |
| O captcha não funciona depois de uma modificação | Clique em “**Atualizar**” na tela Captcha. |

Para os outros problemas de captcha, consulte os [problemas de funcionamento](./malfunctions.md#captcha).
