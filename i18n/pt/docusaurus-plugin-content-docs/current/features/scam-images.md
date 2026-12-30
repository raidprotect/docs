---
title: "Anti-golpe Discord: bloqueie imagens de golpe"
heading: "Bloquear imagens de golpe com o ScamLens"
sidebar_label: Imagens de golpe
description: "O ScamLens, o anti-golpe do RaidProtect, apaga imagens de golpe do seu servidor Discord e sanciona contas invadidas. Ativo por padrão."
keywords: ["golpe", "scam", "imagem falsa", "sorteio falso", "MrBeast", "cripto", "cassino", "phishing", "print"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Um membro do seu servidor Discord posta de repente um falso giveaway ou uma promoção de cassino: costuma ser uma [conta invadida](/learn/token-grabber) espalhando um golpe. O **ScamLens**, o anti-golpe do RaidProtect, analisa as imagens postadas, apaga as **imagens de golpe** conhecidas e sanciona a conta que as enviou.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Para que serve:** retirar imagens de [golpe](/learn/discord-scams) (cripto, falsos giveaways, falsas promoções de cassinos) antes que um membro caia na armadilha.
- <BotIcon name="Time" />**Por padrão:** ativo assim que o RaidProtect chega ao seu servidor, sem configurar nada.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Proteção', 'Automod', 'Imagens']} />

</InBrief>

## <BotIcon name="ScamLens" />Como funciona? {#working}

O ScamLens compara cada imagem postada com os golpes conhecidos. As imagens adicionadas a uma mensagem ao editá-la são analisadas como as de uma mensagem nova.

O resto depende do resultado:

| Resultado | Mensagem | Autor |
|---|---|---|
| **Correspondência certa** | Apagada imediatamente | Sancionado. O log de sanção indica o canal atingido. |
| **Correspondência incerta** | Apagada por precaução | Sem sanção imediata: [a sua equipe decide](#incident). |
| **Golpe confirmado depois** | Apagada nesse momento | Sem sanção automática: [a sua equipe decide](#confirmed-later). |

O motivo da sanção é “Golpe (Imagens Cripto) detectado”. Em um servidor <PremiumTag />, o membro sancionado também recebe uma mensagem privada.

O texto das mensagens não serve para reconhecer um golpe. Ele serve só para encontrar as cópias de uma mensagem de golpe editada: o mesmo texto postado pelo mesmo autor em outros canais é apagado junto.

O ScamLens cuida apenas das **imagens**. Os outros tipos de spam são tratados pelo [Anti-spam](./anti-spam.mdx) e pelo [HoneyPot](./honeypot.md).

### Correspondência incerta {#incident}

As mensagens apagadas por precaução de um mesmo membro formam um **incidente**, descrito em um único log de moderação. Ele é enviado um minuto após a primeira mensagem, a menos que o membro tenha sido sancionado nesse meio-tempo. Depois, é atualizado a cada nova mensagem: canais atingidos, imagens ocultadas como spoiler.

Os botões “**Sancionar**” e “**Ignorar**” do log deixam a sua equipe decidir, com a permissão `Castigar membros`. Se o ScamLens confirmar o golpe nos 15 minutos seguintes à última mensagem, a sanção é aplicada sozinha e registrada no log.

### Golpe confirmado depois {#confirmed-later}

O RaidProtect apaga a mensagem, mas não sanciona por conta própria. Um cartão nos seus logs de moderação indica a sanção prevista, com os botões “**Sancionar**” e “**Ignorar**”. É preciso a permissão `Castigar membros` para decidir. Passadas 24 horas do envio, nenhum cartão é enviado.

## <BotIcon name="Settings" />Configurar o ScamLens {#config}

O ScamLens é um dos filtros do [Automod](./automod.md). Ele é configurado na tela “**Filtro de imagens**”.

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Proteção**”.
3. Clique em “**Configurar**” ao lado de “**Automod**”.
4. Clique em “**Configurar**” ao lado de “**Imagens**”.

<Settings start="imageFilter" />

### Ativar ou desativar o ScamLens {#toggle}

Na tela “**Filtro de imagens**”, clique em “**Desativar**” (ou “**Ativar**”) no canto superior direito. Cada mudança é registrada nos seus logs.

### Escolher a sanção e sua duração {#sanction}

| Seletor | Opções | “**Padrão**” |
|---|---|---|
| “**Sanção aplicada**” | Banimento, Softban, Jail, Expulsão, Timeout ou Aviso | A sanção do seu [HoneyPot](./honeypot.md#sanction) se ele estiver ativo; senão, uma exclusão temporária (Timeout) |
| “**Duração da sanção**” | 5 minutos, 1 hora, 1 dia ou “**Valor personalizado**” (por exemplo `30m`, `2h`, `7d`) | A duração do seu HoneyPot se ele estiver ativo; senão, **1 dia** |

Uma duração escolhida aqui é própria do ScamLens, independente do Anti-spam e do HoneyPot. Ela vale também para as sanções que chegam depois.

- Um **Jail** sem cargo configurado se torna um **Timeout**.
- Se o seu servidor tiver um [cargo Mute](./sanctions.mdx#mute), um timeout mais longo que o seu [limite de Mute](./sanctions.mdx#mute-threshold) passa por esse cargo.
- A mensagem pública que anuncia a sanção segue a configuração “**Mensagem pública de punição**” do [Anti-spam](./anti-spam.mdx#public-message), desativável em <PremiumTag />.

## <BotIcon name="Custom" />Catálogo de imagens <span className="badge-premium">Premium</span> {#catalog}

O catálogo global “Crypto Scam”, gerenciado por nós, é aplicado em todos os servidores.

<PremiumCard only compact>

Além desse catálogo, você pode bloquear **as suas próprias imagens**, qualquer que seja o conteúdo: capturas de falso Nitro, imagens de um golpe que mira a sua comunidade, imagens proibidas no seu servidor...

**Limites:** 2 listas por servidor, 10 imagens por envio.

</PremiumCard>

### Criar uma lista {#lists}

<SettingsPath to={['Proteção', 'Automod', 'Imagens', 'Catálogo de imagens']} />

1. Clique em “**Criar uma lista**” e dê um nome a ela.
2. Escolha o “**Canal de verificação**” da lista.
3. Clique em “**Adicionar imagens**” e envie até 10 imagens. O resultado indica as imagens adicionadas, as variantes associadas, as duplicatas ignoradas e as imagens recusadas.

As imagens de uma lista são apagadas assim que reaparecem no seu servidor, e o autor recebe a [sanção do filtro](#sanction), ou a [da lista](#list-sanction) se você definiu uma. O motivo da sanção cita a lista (“Imagem da lista “_nome_””). Sem sanção, a exclusão é registrada nos seus logs de moderação, com o canal e a lista.

### Sanção de uma lista {#list-sanction}

Cada lista tem sua própria tela. Clique em “**Configurar**” ao lado da lista, depois escolha “**Sanção desta lista**” e, se necessário, a duração dela. “**Como o filtro**” (padrão) mantém a sanção do filtro Imagens.

### Excluir uma lista {#delete-list}

Na tela da lista, “**Excluir a lista**” a apaga após confirmação. É definitivo: as imagens de referência dela deixam de ser detectadas e a sanção própria some. As sanções já aplicadas permanecem. Uma lista criada em Premium pode ser excluída mesmo depois do fim da assinatura.

### Canal de verificação {#review}

Quando uma imagem se parece com uma imagem da sua lista sem correspondência certa, nós a sinalizamos no **canal de verificação** da lista (“Verificação necessária: lista …”), com dois botões:

- “**Confirmar, é proibido**”: a imagem entra no catálogo, a mensagem é apagada e o autor sancionado.
- “**Descartar, está limpo**”: essa imagem não acionará mais uma verificação.

É preciso a permissão `Gerenciar servidor` para decidir. Sem canal de verificação, você não é avisado das correspondências incertas.

## <BotIcon name="Activity" />Transparência {#reports}

Cada golpe bloqueado pelo ScamLens:

- aparece nos [resumos de Transparência](./transparency.md#recaps) do seu servidor (“X golpes bloqueados pelo ScamLens”);
- é contado no contador de contas sinalizadas do [HoneyPot](./honeypot.md);
- reforça a proteção de **todos os servidores** que usam o RaidProtect.

### Nossos relatórios mensais {#recaps}

Todo mês, publicamos o **[Clima das ameaças](/blog/tags/threats)**, um balanço público da atividade do ScamLens. Números acumulados desde o [lançamento em 14 de fevereiro de 2026](/blog/scamlens-early-activation), em todos os servidores protegidos pelo RaidProtect:

| Relatório | Imagens de golpe removidas | Contas comprometidas identificadas |
|---|---|---|
| [Balanço de 1 mês](/blog/scamlens-1-month-recap) *(março de 2026)* | 260.000 | 15.000 |
| [Abril de 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Maio de 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Junho de 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Perguntas frequentes {#faq}

### Como bloquear imagens de golpe no Discord?

Adicione o RaidProtect ao seu servidor: o ScamLens é ativado assim que ele chega. Ele apaga as imagens de golpe conhecidas e sanciona a conta que as posta, sem nada para configurar.

### Por que um membro do meu servidor posta imagens de cassino ou de cripto?

A conta dele costuma estar [invadida](/learn/token-grabber): outra pessoa a usa para espalhar o golpe. O ScamLens apaga essas imagens e [sanciona a conta](#sanction).

### O ScamLens é gratuito?

Sim. A detecção das imagens de golpe conhecidas, a exclusão e a sanção são gratuitas e ativas por padrão. Só o [catálogo de imagens](#catalog), para bloquear as suas próprias imagens, é reservado aos servidores [Premium](/premium).

### Como bloquear uma imagem específica no meu servidor Discord?

Com o [Premium](/premium), crie uma [lista de imagens](#lists) e adicione a imagem a ela. Ela é apagada assim que reaparece no seu servidor, e o autor recebe a sanção que você escolher.

### Preciso configurar o ScamLens?

Não. O ScamLens está ativado por padrão assim que o RaidProtect chega ao seu servidor. Você está protegido imediatamente, sem configurar nada.

### O ScamLens bloqueia outra coisa além de imagens?

Não, o ScamLens cuida apenas das imagens. Por padrão, ele bloqueia as imagens de golpe conhecidas. Os servidores Premium também podem adicionar a ele suas próprias imagens graças ao catálogo de imagens. Os outros tipos de spam são tratados pelo [Anti-spam](./anti-spam.mdx) e pelo [HoneyPot](./honeypot.md).

### Que sanção é aplicada a uma imagem de golpe?

Por padrão, o ScamLens aplica a sanção e a duração do seu [HoneyPot](./honeypot.md#sanction), ou um Timeout de um dia se o HoneyPot não estiver ativado. Você pode escolher outra sanção e outra duração em `/settings`, aba Proteção, módulo Automod, tela Filtro de imagens.

### Como desativar o ScamLens?

Em `/settings`, aba Proteção, clique em “**Configurar**” ao lado do Automod, depois ao lado de Imagens, e use o interruptor no canto superior direito da tela Filtro de imagens.
