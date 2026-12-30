---
title: "Logs do Discord: acompanhe tudo o que acontece"
heading: "Logs: saber quem fez o quê no seu servidor"
sidebar_label: Logs do servidor
description: "Saiba quem apagou uma mensagem, criou um canal ou mudou um cargo no seu servidor Discord: os logs do RaidProtect registram cada ação e seu autor."
keywords: ["histórico de mensagens", "mensagem apagada", "mensagem editada", "registro", "quem apagou", "monitorar", "canal de voz"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Uma mensagem sumiu, um canal mudou de nome, um membro perdeu o cargo: quem fez isso? Os **logs do servidor** do RaidProtect guardam o registro do que acontece no seu servidor Discord: quem criou um canal, mudou um cargo, apagou uma mensagem ou desconectou um membro de um canal de voz. Cada log começa pelo autor (“@mod criou o canal #geral.”) e mostra o antes e o depois de uma modificação.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Para que serve:** saber quem fez o quê, e quando, no seu servidor.
- <BotIcon name="ChannelText" />**Como é organizado:** os logs são classificados em 5 famílias, e você escolhe um canal para cada uma.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Moderação', 'Logs do servidor']} />

</InBrief>

## <BotIcon name="Settings" />Configurar os logs {#config}

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Moderação**”.
3. Clique em “**Configurar**” ao lado de “**Logs do servidor**”.
4. Escolha um canal para cada família. O [formato dos logs](#format) é definido no topo da mesma tela.

Cada família reúne vários tipos de logs. Abra uma família para ajustá-los um a um, com duas listas:

- **Tipos enviados**: desmarque um tipo para não enviá-lo mais a lugar nenhum.
- **Tipos em outro canal**: dê um canal separado a um tipo. Um tipo sem canal separado segue o canal da sua família.

Você pode usar **3 canais de logs diferentes**, ou **15** com <PremiumTag />. Sem Premium, só os 3 primeiros canais recebem os logs: os outros ficam em pausa e suas configurações são mantidas.

Os logs do próprio RaidProtect (canais “**Diversos**”, “**Moderação**” e “**Captcha**”) são configurados à parte, em <SettingsPath to={['Utilitários', 'Logs RaidProtect']} />. Eles são explicados junto com os [logs de moderação](./moderation.mdx#logs).

## <BotIcon name="Filter" />Famílias de logs {#families}

| Família | O que é registrado |
| --- | --- |
| **Técnico (servidor, canais e cargos)** | **Servidor:** suas modificações.<br />**Canais:** categorias, canais, canais de voz e threads criados, modificados ou excluídos, permissões incluídas. Threads em que se entrou, que se deixou ou de onde um membro foi removido. Nova ordem dos canais, com os canais movidos (15 no máximo).<br />**Cargos e webhooks:** suas mudanças, e a nova ordem dos cargos.<br />**Bots e integrações:** bots adicionados ou removidos com seu cargo, integrações.<br />**AutoMod do Discord:** suas regras, com as palavras e expressões adicionadas ou removidas.<br />**Eventos programados:** suas mudanças, e os membros interessados <PremiumTag />. |
| **Membros** | Chegadas (com a idade da conta) e saídas (com a data de chegada e os cargos), convites criados ou excluídos, regras aceitas, cargos adicionados ou removidos, apelidos, avatares, membros inativos removidos e boosts. |
| **Mensagens** | Mensagens excluídas, com quem as excluiu, mensagens editadas, exclusões em massa, mensagens fixadas ou desafixadas. |
| **Voz** <PremiumTag /> | Chegadas, saídas com a duração da sessão, mudanças de canal, microfone, som, câmera e compartilhamento de tela. As ações da equipe (silenciar, ensurdecer, mover, desconectar) ficam à parte, com seu autor. Palcos iniciados, modificados ou encerrados, e membros que pedem a palavra ou levantam a mão. |
| **Emojis e reações** | Emojis, figurinhas e sons da soundboard criados, modificados ou excluídos. A imagem do emoji aparece ao lado do log quando ele é criado ou modificado. As reações adicionadas ou removidas <PremiumTag /> vêm desmarcadas por padrão. |

### O que um log mostra {#content}

Uma mensagem editada mostra o antes e o depois. Para uma mensagem longa, só as linhas alteradas são exibidas.

Os membros mencionados em um log aparecem com o nome, mesmo que não vejam o canal dos logs ou tenham acabado de sair do servidor. Eles nunca são notificados. Os convites aparecem em código, não como link clicável.

Quando o autor de uma ação deu um **motivo** (visível no registro de auditoria do Discord), ele aparece no log.

### Mensagens apagadas pelo RaidProtect {#raidprotect-deletions}

As mensagens apagadas pelo próprio RaidProtect (anti-spam, HoneyPot, antigolpe, `/clear`) ficam nos logs do módulo envolvido, sem duplicata. Quando o RaidProtect apaga uma mensagem sem sanção, durante o [prazo do HoneyPot antes da sanção](./honeypot.md#grace) por exemplo, o log da mensagem apagada termina com a causa: `Honeypot (prazo de tolerância antes da sanção)`.

## <BotIcon name="Custom" />Formato dos logs {#format}

Escolha o formato em “**Formato dos logs**”, no topo da tela dos logs do servidor.

| Formato | Exibição |
| --- | --- |
| **Padrão** | A hora, o ícone, as menções com o seu nome e depois o detalhe. |
| **Destacado** | Um quadro colorido por log, com o seu título e o detalhe. |
| **Compacto** <PremiumTag /> | Uma linha por log: a hora, o ícone e as menções. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Um servidor que perde o Premium volta ao formato Padrão. A escolha dele é guardada para quando voltar.

## <BotIcon name="Search" />Botões dos logs {#buttons}

Conforme o tipo de log, botões aparecem abaixo:

| Botão | O que ele faz |
| --- | --- |
| “**Ver o canal**”, “**Ver a mensagem**”, “**Ver o evento**”, “**Ver o emoji**” | Um link para o item em questão. |
| “**Cargo**” | Abre a ficha [`/roleinfo`](./utilities.mdx#roleinfo) do cargo. |
| “**Canal**” | Abre a ficha [`/channel info`](./utilities.mdx#channel-info) do canal ou da thread. |
| “**Emoji**” | Abre a ficha [`/emojis info`](./utilities.mdx#emojis-info) do emoji. |
| “**Infos do membro**” | Abre a ficha de moderação do membro ([`/modview`](./moderation.mdx)) em uma janela. É preciso ter acesso ao comando `/modview`. |

A janela “**Infos do membro**” reproduz os textos da ficha. Para receber a ficha inteira no chat, com seus botões, marque “**Enviar-me a ficha completa, com suas ações**” na parte de baixo da janela.

## <BotIcon name="Time" />Mensagens na memória {#cache}

Para recuperar o conteúdo de uma mensagem apagada, o RaidProtect guarda as mensagens recentes na memória: **30 minutos** na versão gratuita, **24 horas** com o [Premium](/premium). Para isso, ative o [cache de mensagens](./utilities.mdx#message-cache) na aba “**Utilitários**”. Ele já fica ativo se o [anti-spam](./anti-spam.mdx) ou as [denúncias](./reports.md) estiverem ativos. Depois desse prazo, o log indica que o conteúdo não foi guardado. A mesma duração vale para o [`/snipe`](./moderation.mdx#snipe), a parte snipe do `/modview` e a caixa “**Mensagens no servidor**” das [denúncias](./reports.md).

Com <PremiumTag />, os anexos das mensagens apagadas também são copiados no log: 10 MB por arquivo, 100 MB por servidor. Os mais antigos são substituídos primeiro.

## Perguntas frequentes {#faq}

### Como saber quem apagou uma mensagem no Discord?

Nos [logs do servidor](#config), escolha um canal para a família “**Mensagens**”. Cada mensagem apagada é registrada ali, com a pessoa que a apagou. O conteúdo aparece se o [cache de mensagens](#cache) estiver ativo e se a mensagem tiver menos de 30 minutos, ou menos de 24 horas com o [Premium](/premium).

### Como ativar os logs em um servidor Discord?

Use `/settings`, abra a aba “**Moderação**” e clique em “**Configurar**” ao lado de “**Logs do servidor**”. Depois escolha um canal para cada família de logs.

### Por que o conteúdo de uma mensagem apagada não aparece nos logs?

Ou o [cache de mensagens](#cache) estava desativado, ou a mensagem era antiga demais: o RaidProtect as guarda por 30 minutos, ou 24 horas com o [Premium](/premium). O log indica então que o conteúdo não foi guardado.

### Como saber quem desconectou um membro de um canal de voz?

A família “**Voz**”, reservada ao [Premium](/premium), registra as ações da equipe com seu autor: silenciar, ensurdecer, mover ou desconectar um membro.

### Os logs do Discord do RaidProtect são gratuitos?

Sim, com 3 canais de logs diferentes e 30 minutos de mensagens na memória. O [Premium](/premium) passa para 15 canais e 24 horas, e adiciona os logs de voz, as reações, o formato Compacto e a cópia dos anexos apagados.
