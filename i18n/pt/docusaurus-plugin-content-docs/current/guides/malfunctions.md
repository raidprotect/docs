---
title: "RaidProtect não funciona: o que fazer?"
sidebar_label: Problemas de funcionamento
description: "Erro de comando, anti-spam que não reage, captcha contornado: as soluções para os problemas mais comuns do RaidProtect no Discord."
keywords: ["não responde", "não funciona", "parou de funcionar", "bug", "offline", "problema", "falta de permissão"]
---

O RaidProtect mostra um erro, não sanciona um spammer ou deixa membros entrarem sem captcha? Esta página reúne os problemas mais comuns em um servidor Discord e como resolvê-los.

Verifique primeiro duas coisas, úteis na maioria dos casos abaixo:
- o RaidProtect tem a permissão **Administrador**;
- o cargo dele está no nível dos administradores. A tela [“**Hierarquia**”](../setup.md#hierarchy) do `/settings` lista os cargos colocados acima dele.

Se o seu problema não está nesta página, ou se a solução não bastar, [entre em contato com nosso suporte](https://raidprotect.bot/discord).

## O bot exibe um erro quando uso um comando {#commands}

A mensagem de erro costuma indicar o que está errado, mas também pode ser mais geral. Tente nesta ordem:

1. **Siga o que está indicado.** Se o bot pede que você faça algo, faça.
2. **Verifique os parâmetros do comando.** Veja na [lista de comandos](../commands.mdx) como escrevê-lo. Os colchetes (`[]`) não devem ser digitados.
3. **Verifique as permissões do bot**: a permissão **Administrador** e um cargo no nível dos administradores.
4. **Tente o comando de novo.** O problema pode ser passageiro.

O erro persiste? [Entre em contato com nosso suporte](https://raidprotect.bot/discord).

## O canal de logs do bot não foi criado automaticamente {#logs}

O RaidProtect avisa você das ações dele em um canal de logs. Ele o cria quando entra no seu servidor pela primeira vez. Se o canal não existe:

1. **Dê a permissão Administrador ao bot.** Abra as configurações de cargos do seu servidor e conceda-a ao cargo do RaidProtect.
2. **Refaça a instalação** com o [comando `/setup`](../setup.md#install): o canal de logs é criado junto.
3. **Escolha você mesmo um canal** se nada resolver: <SettingsPath to={['Utilitários', 'Logs RaidProtect']} />, botão “**Configurar**”.

Nessa tela, você escolhe um canal geral e, se quiser, um canal para a moderação e outro para o captcha. Se ficarem vazios, esses dois usam o canal geral.

## Um usuário fez spam, mas o bot não o sancionou {#anti-spam}

Comece por uma simulação. Na tela “**Mensagens**” do [anti-spam](../features/anti-spam.mdx), clique em “**Simular**”. Para um membro, um canal e um tipo de spam dados, o RaidProtect diz se o anti-spam seria acionado e, se não, por quê (módulo desligado, canal ou cargo ignorado, membro acima do bot…). O [comando `/feedback`](../features/utilities.mdx#feedback) também oferece esse diagnóstico quando você relata um bug do anti-spam.

Estas são as causas possíveis:

- **O bot pede para parar o spam, mas não sanciona.** Provavelmente falta uma permissão: ele deve ser Administrador, com um cargo no nível dos administradores. A tela [“**Hierarquia**”](../setup.md#hierarchy) do `/settings` lista os cargos colocados acima dele.
- **O canal é ignorado.** Verifique os canais ignorados na configuração do anti-spam. Um canal cujo nome contém “spam” também é ignorado, enquanto o interruptor “**Ignorar canais “spam”**” estiver [ativado](../features/anti-spam.mdx#ignore).
- **O spammer faz parte da equipe.** Os membros que têm Administrador, Gerenciar servidor ou Gerenciar mensagens são ignorados enquanto você mesmo não tiver ignorado nenhum cargo nem membro. Se você testa o anti-spam no seu próprio servidor, ele pode portanto não detectar você.
- **O spam é curto demais.** O anti-spam reage a um volume de mensagens, não a uma mensagem isolada.
- **A sanção está desativada.** Verifique a do [gatilho](../features/anti-spam.mdx#triggers) em questão.

Se um spam ainda não for detectado, [fale conosco no nosso servidor de suporte](https://raidprotect.bot/discord) com uma **captura de tela do problema**.

## Os usuários têm acesso ao servidor sem passar pelo captcha {#captcha}

A causa costuma estar na **configuração do seu servidor**:

- **O captcha está ativado?** É uma funcionalidade opcional. Ative-o em <SettingsPath to={['Chegadas', 'Captcha']} />, seguindo a [página do captcha](../features/captcha.md#config).
- **Qual é o acionamento dele?** Em “**Automático**”, o captcha só se aplica durante um raid ou um nível [DISCON](../features/discon.md) elevado: no resto do tempo, os recém-chegados entram diretamente. Escolha “**Permanente**” para que cada recém-chegado passe pelo captcha.
- **Outro bot dá um cargo na chegada?** Esse cargo pode abrir seus canais antes do captcha. Substitua-o pelos [cargos automáticos do RaidProtect](../features/onboarding.md#autorole), dados depois que o captcha é concluído.
- **Algum cargo ou canal o contorna?** A tela do captcha sinaliza os canais ainda visíveis para o cargo de verificação e os cargos que dão acesso ao servidor sem passar por ele, com um botão para corrigir.

O canal de verificação não aparece para os novos membros? Siga o guia [Integração do Discord e captcha](./onboarding.md).

## O comando /snipe não encontra nenhuma mensagem {#snipe}

O [comando `/snipe`](../features/moderation.mdx#snipe) lê as mensagens que o RaidProtect guarda na memória, por 30 minutos (24 horas no [Premium](/premium)). Sem anti-spam nem denúncias ativos, nada é guardado por padrão.

Ative “**Cache de mensagens**” em <SettingsPath to={['Utilitários', 'Cache de mensagens']} />. Só as mensagens apagadas depois da ativação podem ser recuperadas.

## Os usuários continuam podendo falar quando bloqueio um canal {#lock}

O [comando `/lock`](../features/channel-lock.md#lock) **age somente sobre o cargo `@everyone`**. Se outro cargo tem a permissão explícita de escrever nesse canal, os membros dele ainda podem falar.

Nas permissões do canal, volte “**Enviar mensagens**” para a barra (/) para esse cargo, em vez do visto verde:

![Captura de tela da configuração de bloqueio de canal](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
