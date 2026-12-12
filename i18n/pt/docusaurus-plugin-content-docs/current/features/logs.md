---
title: Logs do servidor
description: "Os logs do RaidProtect acompanham tudo o que acontece no seu servidor Discord: canais, cargos, membros, mensagens, voz, emojis e reações, com o autor de cada ação."
---

Os **logs do servidor** guardam um registro do que acontece no seu servidor: quem criou um canal, alterou um cargo, excluiu uma mensagem ou desconectou um membro de um canal de voz. Cada log começa pelo seu autor (“@mod criou o canal #geral.”) e mostra o antes e o depois de uma modificação.

:::info Experimentação: Logging Update
Os logs do servidor fazem parte da **Logging Update**. Até o lançamento, eles estão em experimentação, em beta público para os servidores [Premium](/pt/premium).
:::

## ⚙️ Configurar os logs {#config}

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Moderação**”.
3. Clique em “**Configurar**” ao lado de “**Logs**”.
4. Abra “**Logs do servidor**” e escolha um canal para cada família.

Em cada família, duas listas:

- **Tipos enviados**: desmarque um tipo para não enviá-lo mais a lugar nenhum.
- **Tipos em outro canal**: dê um canal separado a um tipo. Um tipo sem canal separado segue o canal da sua família.

**Limites:** 3 canais de logs diferentes na versão gratuita, 15 com o [Premium](/pt/premium). Sem Premium, só os 3 primeiros canais recebem os logs: os outros ficam em pausa e suas configurações são mantidas.

Os canais “**Diversos**”, “**Moderação**” e “**Captcha**” dos [logs de moderação](./moderation.mdx#logs) não mudam.

## 📚 Famílias de logs {#families}

| Família | O que é registrado |
| --- | --- |
| **Canais e cargos** | Categorias, canais, canais de voz e tópicos criados, modificados, excluídos, ingressados, abandonados ou dos quais um membro é removido, permissões incluídas. Cargos (e a sua nova ordem) e webhooks. |
| **Servidor** | Bots adicionados ou removidos com o seu cargo, integrações, regras do AutoMod do Discord (com as palavras e expressões adicionadas ou removidas) e eventos programados. Servidor modificado: uma linha antes/depois por configuração alterada (nome, descrição, ícone, banner, nível de verificação, canais das mensagens do sistema, AFK e das regras, link personalizado, transferência de propriedade…). Os membros interessados em um evento são reservados ao [Premium](/pt/premium). |
| **Membros** | Chegadas (com a idade da conta) e saídas (com a data de chegada e os cargos), convites criados ou excluídos, regras aceitas, cargos adicionados ou removidos, apelidos, avatares de servidor, membros inativos removidos e boosts. |
| **Mensagens** | Mensagens excluídas, com quem as excluiu, mensagens editadas, exclusões em massa, mensagens fixadas ou desafixadas. |
| **Voz** <span className="badge-premium">Premium</span> | Chegadas, saídas com a duração da sessão, mudanças de canal, microfone, som, câmera e compartilhamento de tela. As ações da equipe (silenciar, ensurdecer, mover, desconectar) ficam à parte, com o seu autor. Palcos iniciados, modificados ou encerrados, e membros que tomam a palavra ou levantam a mão. |
| **Emojis e reações** | Emojis, figurinhas e sons da soundboard criados, modificados ou excluídos. As reações adicionadas ou removidas são reservadas ao [Premium](/pt/premium) e desmarcadas por padrão. |

Uma mensagem editada mostra o antes e o depois. Para uma mensagem longa, só as linhas alteradas são exibidas.

Quando o autor de uma ação deu um **motivo** (visível no registro de auditoria do Discord), ele aparece no log. Os logs ligados a um cargo têm um botão “**Cargo**” que abre a sua ficha [`/roleinfo`](./utilities.mdx#roleinfo), os ligados a um canal ou a um tópico, um botão “**Canal**” para [`/channel info`](./utilities.mdx#channel-info), e os ligados a um emoji, um botão “**Emoji**” para [`/emojis info`](./utilities.mdx#emojis-info).

As mensagens excluídas pelo próprio RaidProtect (anti-spam, HoneyPot, antigolpe, `/clear`) ficam nos logs do módulo correspondente, sem duplicata.

## 🎨 Formato dos logs {#format}

Escolha o formato em “**Formato dos logs**”, na mesma tela.

| Formato | Exibição |
| --- | --- |
| **Padrão** | A hora, o ícone, as menções com o seu nome e depois o detalhe. |
| **Destacado** | Um quadro colorido por log, com o seu título e o detalhe. |
| **Compacto** <span className="badge-premium">Premium</span> | Uma linha por log: a hora, o ícone e as menções. |

Um servidor que perde o Premium volta ao formato Padrão. A escolha dele é guardada para quando voltar.

## 🔘 Botões dos logs {#buttons}

Conforme o tipo de log, botões são anexados: “**Ver o canal**”, “**Ver a mensagem**”, “**Ver o evento**”, “**Ver o emoji**” (links) e “**Infos do membro**”. “**Infos do membro**” abre a ficha de moderação do membro ([`/modview`](./moderation.mdx)) em uma janela que reproduz os textos dela; a caixa “**Enviar-me a ficha completa, com as ações dela**”, na parte inferior da janela, reenvia a ficha inteira no chat, com os botões. É preciso ter acesso ao comando `/modview`.

## 💾 Mensagens na memória {#cache}

Para recuperar o conteúdo de uma mensagem excluída, o RaidProtect guarda as mensagens recentes na memória: **30 minutos** na versão gratuita, **24 horas** com o [Premium](/pt/premium). Depois disso, o log indica que o conteúdo não foi guardado. A mesma janela vale para o `/snipe` e para a parte snipe do `/modview`: com a Logging Update, eles mostram as mensagens dessa janela em vez de uma hora.

Com o Premium, os anexos das mensagens excluídas também são copiados no log (10 MB por arquivo, 100 MB por servidor, os mais antigos são substituídos primeiro).
