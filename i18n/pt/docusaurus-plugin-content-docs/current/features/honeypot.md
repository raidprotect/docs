---
title: "HoneyPot Discord: o canal-armadilha contra spammers"
heading: "HoneyPot: um canal-armadilha contra spammers"
sidebar_label: HoneyPot
description: "Crie um canal-armadilha no seu servidor Discord: contas invadidas e bots de spam que escrevem nele são sancionados e têm as mensagens apagadas."
keywords: ["canal armadilha", "armadilha para bots", "canal isca", "pote de mel", "pegar bots"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Uma [conta invadida](/learn/token-grabber) ou um bot de spam costuma postar a mesma mensagem em todos os canais de um servidor Discord. O **HoneyPot** do RaidProtect usa isso para pegá-lo: é um canal-armadilha antispam onde **[ninguém deve escrever](/learn/honeypot-warming)**. Os seus membros de verdade o evitam, e quem posta nele mesmo assim é sancionado automaticamente.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Para que serve:** pegar [contas invadidas](/learn/hacked-account) e bots que fazem spam de links ou de texto.
- <BotIcon name="Sanctions" />**Por padrão:** depois de ativado, aplica um softban imediato.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Proteção', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Como funciona o canal-armadilha? {#working}

Quando você ativa o HoneyPot, o RaidProtect cria um canal de texto **bem no topo do seu servidor**, com um nome claro escolhido aleatoriamente. Esse canal tem três características:

- **Todo mundo pode escrever nele**, inclusive os membros que ainda não validaram o captcha e os que têm o [cargo Jail](./sanctions.mdx#jail). Isso é de propósito: uma conta invadida ou um bot não deve conseguir evitar a armadilha.
- **Uma mensagem de aviso** (“NÃO ENVIE MENSAGENS AQUI”) é publicada quando o canal é criado, com um botão “**Translate**” para que cada um possa lê-la no seu idioma.
- **Um contador de contas sinalizadas** aparece na forma de um botão ao lado de “**Translate**” a partir da primeira conta capturada.

Assim que um membro publica nesse canal:

1. O RaidProtect aplica a **sanção que você escolheu** (banimento, softban, kick, timeout ou jail), sem enviar mensagem privada ao membro.
2. As **mensagens enviadas por esse membro nos últimos 10 minutos** são apagadas em todo o servidor, para conter o spam se ele já tiver se espalhado por outros canais.
3. A ação é adicionada aos logs de moderação automática (motivo: *Spam através de conta de usuário comprometida*).

Se você escolheu um [prazo antes da sanção](#grace), o membro tem primeiro a chance de dizer que foi um engano.

## <BotIcon name="Settings" />Configurar o HoneyPot {#config}

1. Execute o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Proteção**”.
3. Clique em “**Configurar**” ao lado de “**HoneyPot**”.
4. Clique em “**Ativar**” no canto superior direito: o RaidProtect cria o canal, ajusta as permissões e publica a mensagem de aviso.

<Settings start="honeypot" />

Depois que o canal for criado, você pode:

- **Regenerar canal** (botão ao lado de “**Canal HoneyPot**”): exclui o antigo e cria um novo, com um novo nome. Útil se você achar que algum membro compartilhou o nome do canal-armadilha para ajudar outras contas a evitá-lo.
- **Desativar** (interruptor no canto superior direito): exclui o canal e para a funcionalidade.

:::warning Permissões necessárias
O RaidProtect precisa das permissões `Gerenciar canais` e `Banir membros`. Sem elas, um quadro de erro é exibido e os botões ficam esmaecidos.
:::

### Abrir a tela com /honeypot {#command}

O comando `/honeypot` abre diretamente esta tela, sem passar pelo `/settings`.

<Command name="/honeypot" />

### Escolher a sanção {#sanction}

<SettingsPath to={['Proteção', 'HoneyPot', 'Sanção aplicada']} />

Por padrão, o HoneyPot aplica um **Softban**. É um bom meio-termo: ele limpa as mensagens e expulsa a conta invadida, mas o dono legítimo pode voltar depois de proteger a conta. Outras [sanções](/learn/discord-sanctions) estão disponíveis:

| Sanção | Efeito | Durações disponíveis | Disponibilidade |
|---|---|---|---|
| **Banimento** | Exclui o membro do servidor e apaga as mensagens recentes. Temporário (1 dia por padrão). | Permanente, 1 dia, 7 dias, 30 dias | Gratuito |
| **Softban** | Bane e depois desbane: apaga as mensagens, mas o membro pode voltar | Nenhuma | Gratuito |
| **Expulsão (Kick)** | Exclui o membro, que pode voltar livremente | Nenhuma | <PremiumTag /> |
| **Timeout** | Impede o membro de falar por um tempo escolhido (no máximo 28 dias sem cargo Mute) | 5 minutos, 1 hora, 1 dia, 28 dias | <PremiumTag /> |
| **Jail** | Dá o [cargo Jail](./sanctions.mdx#jail) configurado no seu servidor | Permanente, 1 hora, 1 dia, 7 dias | <PremiumTag /> |

Para as sanções com duração, escolha-a no seletor “**Duração**” (1 dia por padrão), ou “**Valor personalizado**” para digitar a sua (por exemplo `5m`, `1h`, `2d`; mínimo de 1 minuto). O seletor fica esmaecido para o Softban e a Expulsão.

Um Banimento ou um Jail **permanente** não se levanta sozinho. Se você mudar de sanção, a duração escolhida é mantida quando continua possível (um permanente não passa para um Timeout).

Apenas o **Banimento** e o **Softban** permitem que o Discord exclua nativamente as mensagens da conta invadida **em todo o servidor** de uma só vez.

<PremiumCard only>

Para as outras sanções (Kick, Timeout, Jail), o RaidProtect exclui ele mesmo as mensagens.

</PremiumCard>

:::info Quando a sanção muda
- Um **Jail** sem cargo configurado se torna um **Timeout**. O seletor indica isso abaixo da sanção.
- Se o seu servidor tiver um [cargo Mute](./sanctions.mdx#mute), um timeout mais longo que o seu [limite de Mute](./sanctions.mdx#mute-threshold) passa por esse cargo.
- Se o seu servidor perder o Premium, uma sanção Premium volta automaticamente para **Softban** no próximo acionamento.
:::

### Prazo antes da sanção {#grace}

<SettingsPath to={['Proteção', 'HoneyPot', 'Prazo antes da sanção']} />

Um membro de boa-fé pode escrever no HoneyPot por engano. O **prazo antes da sanção** dá a ele tempo de avisar antes de ser sancionado. Escolha “**Sanção imediata**” (padrão) ou “**Perguntar primeiro, sanção depois de**” 30 segundos, 1 minuto, 2 minutos ou 5 minutos.

Com um prazo:

- a mensagem é **retirada** e o membro é **mencionado** no canal-armadilha, com o botão “**Foi um engano**”;
- só esse membro pode clicar no botão. Se clicar a tempo, nenhuma sanção é aplicada;
- sem clique antes do fim do prazo, a sanção é aplicada.

:::info
Um bot de spam geralmente posta o mesmo texto em todo lugar. Uma conta que posta a **mesma mensagem** em outro lugar é sancionada **imediatamente**, sem esperar.
:::

### Membros ignorados {#ignore}

<SettingsPath to={['Proteção', 'HoneyPot', 'Membros ignorados']} />

Escolha **quem não é sancionado** em caso de mensagem no HoneyPot:

- “**Ninguém (exceto membros não moderáveis)**” *(padrão)*: todo mundo é sancionado, até a equipe. Apenas os membros que o bot não pode moderar (cargo mais alto do que o do RaidProtect) são poupados automaticamente.
- “**Staff (Admin / Gerenciar servidor / Gerenciar canais)**”: os membros com a permissão `Administrador`, `Gerenciar servidor` ou `Gerenciar canais` não são sancionados.
- “**Membros ignorados pelo Antispam**”: o RaidProtect reutiliza os cargos e membros ignorados do [Anti-spam](./anti-spam.mdx#ignore). Se essa lista estiver vazia, são ignorados os membros com a permissão `Administrador`, `Gerenciar servidor` ou `Gerenciar mensagens`.

De qualquer forma, o RaidProtect **nunca sanciona a si mesmo nem os outros bots**: os bots não acionam o HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot e ScamLens: quem faz o quê? {#scamlens-combo}

O **[ScamLens](./scam-images.md)** é o anti-golpe do RaidProtect. Ele vem ativo por padrão no seu servidor, sem nenhuma configuração: analisa as imagens, apaga as que são golpes conhecidos (cripto, falsos giveaways, falsas promoções de cassinos) e sanciona a conta comprometida, com altíssima confiabilidade.

Para golpes por imagem, o ScamLens já basta de sobra. O HoneyPot o complementa se você quer segurança máxima e bloquear os **outros tipos de spam**. Quando os dois estão ativos:

- **O ScamLens vem primeiro.** Se a imagem postada no HoneyPot já é conhecida, é o ScamLens que apaga a mensagem e sanciona a conta comprometida; a sanção do HoneyPot não se aplica além disso. Se o ScamLens apaga a mensagem sem sancionar, o HoneyPot sanciona logo em seguida, sem [prazo](#grace).
- **O HoneyPot assume** todo o resto: novas imagens ainda não conhecidas, spam de links, menções em massa, raids de texto, bots.
- **Cada nova imagem capturada por um HoneyPot enriquece o ScamLens**, que poderá depois bloqueá-la em todos os servidores protegidos.
- **O ScamLens segue o seu HoneyPot**: enquanto você não lhe der uma configuração própria, ele aplica a [sanção e a duração](./scam-images.md#config) do seu HoneyPot.

## Perguntas frequentes {#faq}

### Como bloquear bots de spam no Discord?

Ative o HoneyPot em `/settings`, aba Proteção: um bot que posta em todos os canais também escreve no canal-armadilha e é sancionado automaticamente. O [anti-spam](./anti-spam.mdx) cuida dos membros que enviam mensagens demais nos outros canais, e o [ScamLens](./scam-images.md) das imagens de golpe.

### Como criar um canal HoneyPot no Discord?

Você não precisa criar o canal. Use o comando `/honeypot` e clique em “**Ativar**”: o RaidProtect cria o canal-armadilha no topo do servidor, ajusta as permissões e posta a mensagem de aviso.

### O HoneyPot é gratuito?

Sim. O canal-armadilha é gratuito, com Softban ou Banimento como sanção. Expulsão, Timeout e Jail são reservados aos servidores [Premium](/premium).

### O HoneyPot serve se eu já tenho o ScamLens?

Para os golpes por imagem, o ScamLens já é mais que suficiente: ele está ativo por padrão e os detecta, remove e sanciona sozinho. O HoneyPot é útil sobretudo para bloquear os outros tipos de spam, como o spam de links, os raids de texto e os bots.

### Que sanção o HoneyPot aplica?

Por padrão, um Softban. Você pode escolher outra sanção: Banimento e Softban são gratuitos, enquanto Kick, Timeout e Jail são reservados aos servidores Premium. O Banimento do HoneyPot dura 1 dia por padrão, uma duração que você pode modificar.

### Um membro escreveu no HoneyPot por engano, o que fazer?

Ative o prazo antes da sanção: a mensagem é retirada, o membro é mencionado e tem de 30 segundos a 5 minutos para clicar em “**Foi um engano**”. Se clicar a tempo, não é sancionado. Já uma conta que postou a mesma mensagem em outro lugar é sancionada na hora.

### Os membros da equipe são sancionados se escreverem no HoneyPot?

Depende da opção “**Membros ignorados**”. Por padrão, todos são sancionados, até a equipe. O RaidProtect nunca sanciona a si mesmo, e os bots nunca acionam a armadilha.

### O que acontece com as mensagens de uma conta pega pelo HoneyPot?

Além da sanção, as mensagens enviadas por esse membro nos últimos 10 minutos são excluídas em todo o servidor, para conter o spam caso ele já tenha se espalhado por outros canais.
