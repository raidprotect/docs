---
title: "Ativar a comunidade em um servidor Discord"
sidebar_label: Ativar a comunidade
description: "Ative a comunidade no seu servidor Discord em quatro etapas, para liberar o Bloqueio de DMs e o bloqueio de convites do RaidProtect."
keywords: ["servidor de comunidade", "ativar comunidade", "modo comunidade", "recursos de comunidade"]
---

A comunidade é um modo do Discord que libera configurações de segurança adicionais no seu servidor. Algumas proteções do RaidProtect dependem dela. Este guia mostra como ativá-la.

A comunidade é necessária para:
- o [Bloqueio de DMs](../features/dm-lock.mdx);
- o [modo raid](../features/raid-mode.md) e o [Bloqueio de Entradas](../features/join-lock.mdx), **apenas** com a ação durante o raid “**Bloquear os convites**” (a configuração padrão).

O [captcha](../features/captcha.md) e as outras ações do modo raid (“**Expulsar quem chegar**”, “**Enviar ao captcha**”, “**Captcha congelado durante o raid**”) funcionam sem a comunidade.

## <BotIcon name="ServerOwner" />Antes de começar {#requirement}

Você precisa ser administrador do servidor Discord.

## <BotIcon name="Succeed" />Ativar a comunidade {#steps}

1. **Abra as configurações do seu servidor.** Clique no nome do servidor no canto superior esquerdo, depois em “**Configurações do servidor**”.

2. **Abra a aba “Ativar Comunidade”**, na barra lateral, depois clique em “**Começar**”. Se a aba se chama “**Visão geral da comunidade**”, ela já está ativada: você não precisa fazer nada.

   ![Captura de tela da ativação de comunidade Discord](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Siga o assistente do Discord**:
   - ative a verificação por e-mail para todos os membros;
   - ative o filtro de conteúdo explícito;
   - escolha um canal de regras e um canal de anúncios;
   - aceite as diretrizes de uso dos servidores de comunidade.

4. **Clique em “Concluir configuração”.** O selo “Comunidade” aparece então no seu servidor.

## <BotIcon name="Settings" />Ativar as proteções do RaidProtect {#use}

A comunidade está ativa? Agora ajuste as proteções que precisavam dela, com o [comando `/settings`](../setup.md#settings):

- **[Bloqueio de DMs](../features/dm-lock.mdx)**: <SettingsPath to={['Proteção', 'Bloqueio de DMs']} />, botão “**Editar**”.
- **[Modo raid](../features/raid-mode.md#config)**: <SettingsPath to={['Chegadas', 'Auto RaidMode']} />, botão “**Configurar**”.

Se um aviso pedia para você ativar a comunidade, clique em “**Atualizar**”: ele desaparece assim que a comunidade estiver ativada.

## Perguntas frequentes {#faq}

### Ativar a comunidade torna o servidor Discord público?

Não. O Discord informa isso na página de ativação: a comunidade não torna seu servidor visível nas buscas da Descoberta de servidores.

### Dá para usar o RaidProtect sem ativar a comunidade?

Sim. O [captcha](../features/captcha.md) funciona sem ela, e o [modo raid](../features/raid-mode.md#action) também, se você escolher uma ação diferente de “**Bloquear os convites**”. Já o [Bloqueio de DMs](../features/dm-lock.mdx) sempre exige a comunidade.
