---
title: "Anti-raid Discord: proteja o seu servidor contra raids"
heading: "Anti-raid: bloquear chegadas em massa"
sidebar_label: Anti-raid
description: "O anti-raid do RaidProtect detecta ondas de contas no seu servidor Discord e as bloqueia automaticamente. Configurações, comandos e dúvidas frequentes."
keywords: ["ataque", "raid", "entradas em massa", "raid de bots", "servidor atacado", "proteção contra raids", "anti raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Um [raid no Discord](/learn/discord-raid) é uma onda de contas que entram no seu servidor em poucos segundos para fazer spam ou assediar os seus membros. O **anti-raid** do RaidProtect percebe essa onda e a detém sozinho, mesmo sem nenhum moderador online. Você escolhe o que o bot faz com quem chega: bloquear os convites, expulsar ou enviar ao [captcha](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Para que serve:** deter uma chegada em massa de contas e depois reabrir o servidor quando a onda passar.
- <BotIcon name="Time" />**Por padrão:** é acionado com 10 entradas em 10 segundos e dura 5 minutos.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Chegadas', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Como funciona o anti-raid? {#raid-mode}

<Anchor id="working" />Durante um raid, as contas chegam mais rápido do que os seus moderadores conseguem banir. O RaidProtect não as trata uma a uma: ele coloca o servidor em **modo raid**, que age sobre todas as entradas de uma vez.

1. **Ele detecta a onda.** O **Auto RaidMode** conta as entradas em 10 segundos. Acima do seu limite, ele ativa o modo raid.
2. **Ele bloqueia quem chega.** Por padrão, o Discord fecha os convites. Você pode escolher [outra ação](#action).
3. **Ele trata a onda.** As contas que já entraram são expulsas, ou enviadas de volta ao captcha se você escolheu uma ação de captcha.
4. **Ele reabre o servidor.** O modo raid se desliga após a [duração escolhida](#duration), no máximo 24 horas.

Uma mensagem no seu canal de logs anuncia cada ativação e cada desativação. A [mensagem de boas-vindas](./onboarding.md#welcome-message) fica em pausa nesse período, para não encher o canal de entrada.

## <BotIcon name="Settings" />Configurar o anti-raid automático {#config}

1. Execute o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Chegadas**”.
3. Clique em “**Configurar**” ao lado de “**Auto RaidMode**”.
4. Ative-o com o interruptor no canto superior direito.

Todas as configurações abaixo estão nesta tela. O RaidProtect precisa da permissão **Gerenciar servidor**.

<Settings start="antiraid" />

### Número de entradas {#threshold}

<SettingsPath to={['Chegadas', 'Auto RaidMode', 'Número de membros / 10 segundos']} />

Escolha 10, 15, 20 ou 30 membros em 10 segundos, ou um “**Valor personalizado**”. Entre 10 e 20 serve para a maioria dos servidores. Se muitos membros costumam chegar ao mesmo tempo no seu, aumente esse número: caso contrário, um simples anúncio ou uma parceria pode acionar o modo raid sem que haja raid (um falso positivo).

### Duração {#duration}

<SettingsPath to={['Chegadas', 'Auto RaidMode', 'Duração']} />

Escolha 1, 2, 5 ou 10 minutos, ou um “**Valor personalizado**” de 10 segundos a 24 horas (por exemplo `5m 30s`). Por padrão, o modo raid dura 5 minutos.

### Ação durante o raid {#action}

<SettingsPath to={['Chegadas', 'Auto RaidMode', 'Ação durante o raid']} />

| Ação | O que acontece com as contas novas | Disponibilidade |
|---|---|---|
| “**Bloquear os convites**” (padrão) | O Discord fecha os convites do servidor, ninguém entra. | Gratuito, comunidade necessária |
| “**Expulsar quem chegar**” | Cada recém-chegado é expulso, com uma mensagem privada que o convida a voltar depois do raid. | <PremiumTag /> |
| “**Enviar ao captcha**” | Quem chega precisa passar no captcha para entrar. | Gratuito, captcha ativo necessário |
| “**Captcha congelado durante o raid**” | Quem chega espera o fim da onda antes de passar no captcha. | Gratuito, captcha ativo necessário |

:::warning
“**Bloquear os convites**” exige os recursos de comunidade do Discord. [Verifique se a comunidade está ativada no seu servidor.](../guides/community.md) As outras ações funcionam sem ela.

Se você escolher uma ação de captcha quando o captcha não pode ser usado, o RaidProtect expulsa a onda e depois bloqueia os convites.
:::

:::tip
Com uma ação de captcha, defina o [acionamento do captcha](./captcha.md#trigger) como **Automático**: os seus novos membros só o passam durante um raid.
:::

#### Expulsar quem chegar <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

A ação “**Expulsar quem chegar**” funciona sem a comunidade do Discord. Ela substitui o antigo interruptor “**Modo expulsão**”. Se o Premium expirar, a ação volta para “**Bloquear os convites**”.

</PremiumCard>

### Fechar as DMs durante um raid {#close-dm}

<SettingsPath to={['Chegadas', 'Auto RaidMode', 'Fechar as DM']} />

Os raiders costumam aproveitar a passagem para enviar [golpes](/learn/token-grabber) e phishing aos seus membros por mensagem privada. Com esta opção, as DMs entre membros do servidor se fecham assim que o Auto RaidMode é ativado e voltam à configuração anterior no fim.

Ela só se aplica com a ação “**Bloquear os convites**”. Para fechar as DMs de forma permanente, use o [Bloqueio de DMs](./dm-lock.mdx).

## <BotIcon name="Alert" />Ativar ou parar o modo raid manualmente {#enable}

Está vendo um raid começar abaixo do limite, ou espera um ataque? Não espere pela detecção.

<Command name="/raidmode [status] [duration]" />

- **Sem opção**, o comando mostra o estado do modo raid, com um botão para ativá-lo ou pará-lo.
- <Anchor id="disable" />**`[status]`**: `True` para ativá-lo, `False` para pará-lo.
- **`[duration]`**: por exemplo `30m` ou `2h`, no máximo 24 horas. Sem duração, vale a do Auto RaidMode.

O modo raid manual aplica a mesma [ação](#action) do Auto RaidMode. O comando também pode ser [usado por prefixo](../guides/prefix.md).

Para fechar o servidor a novos membros por mais de 24 horas, use o [Bloqueio de Entradas](./join-lock.mdx) com `/joinlock`.

## <BotIcon name="User" />Deixar um membro entrar durante um raid {#bypass-raid}

Espera alguém de confiança? Dê a essa pessoa 10 minutos para entrar no servidor sem ser expulsa.

<Command name="/bypass raid [user]" />

Substitua `[user]` pelo [ID](../guides/id.mdx) dele. Sem usuário, o comando mostra a lista dos membros autorizados, no máximo 7 ao mesmo tempo.

:::warning
Este comando só serve com a ação “**Expulsar quem chegar**”. Se os convites estão bloqueados, o Discord não deixa ninguém entrar. Com uma ação de captcha, use o [bypass do captcha](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Recusar contas muito recentes {#minage}

Os raids costumam usar contas criadas no mesmo dia. Você pode recusá-las o ano todo, não só durante uma onda.

<FeatureCard icon="Calendar" title="Idade mínima da conta" to="/docs/features/onboarding#minage">

Escolha a idade exigida e o que acontece com as contas muito novas: expulsão, quarentena até a idade exigida, ou espera atrás do captcha.

</FeatureCard>

### Permitir uma conta recente {#bypass-minage}

<Command name="/bypass minage [user]" />

Tudo está explicado no [bypass da idade mínima](./onboarding.md#bypass-minage).

## Perguntas frequentes {#faq}

### Meu servidor Discord está sofrendo um raid, o que fazer?

Ative já o modo raid com `/raidmode` para parar as entradas. Se os raiders que já entraram estão fazendo spam, bloqueie os canais atingidos com [`/lock`](./channel-lock.md), ou coloque o [DISCON](./discon.md) no nível 1 para tirar do `@everyone` o direito de escrever. Quando a calma voltar, bana as contas restantes e repare os canais ou cargos afetados com os [backups](./backup.md).

### Como proteger o servidor Discord contra raids?

Ative o Auto RaidMode, exija uma [idade mínima da conta](./onboarding.md#minage) e adicione um [captcha](./captcha.md) na entrada. O [anti-spam](./anti-spam.mdx) cuida das mensagens de quem passar mesmo assim.

### O anti-raid do RaidProtect é gratuito?

Sim. A detecção automática, o comando `/raidmode`, o bloqueio de convites e as duas ações de captcha são gratuitos. Só a ação “**Expulsar quem chegar**” é reservada aos servidores [Premium](/premium).

### O modo raid foi ativado sem raid, como evitar?

Muitos membros chegaram ao mesmo tempo, por exemplo depois de um anúncio. Pare-o com `/raidmode` e depois aumente o [número de entradas](#threshold) nas configurações do Auto RaidMode.

### Qual a diferença entre anti-raid e anti-spam?

O anti-raid vigia as **entradas**: ele detém uma onda de contas que entram no servidor. O [anti-spam](./anti-spam.mdx) vigia as **mensagens**: ele sanciona um membro que envia mensagens demais.

### O modo raid é ativado automaticamente?

Sim. Por padrão, ativamos o modo raid assim que 10 usuários entram no seu servidor em 10 segundos. Esse limite é configurável nas configurações do Auto RaidMode.

### O que o modo raid faz com os recém-chegados?

Depende da ação escolhida: bloquear os convites (padrão), expulsar os recém-chegados ([Premium](/premium)), enviá-los ao captcha, ou fazê-los esperar atrás de um captcha congelado até o fim da onda.

### Como ativar o modo raid manualmente?

Um usuário com a permissão de expulsão executa o comando `/raidmode`. Uma mensagem é então publicada no canal de logs para sinalizar a ativação, e a ação escolhida se aplica aos recém-chegados.

### O modo raid se desativa sozinho?

Sim. Ele se desliga após a duração escolhida em `/raidmode` ou, na falta dela, após a duração do Auto RaidMode (5 minutos por padrão, no máximo 24 horas). Você pode pará-lo antes com o mesmo comando.

### É preciso ativar a comunidade do Discord?

Somente para a ação “**Bloquear os convites**”, que usa o fechamento dos convites do Discord. As ações “**Expulsar quem chegar**”, “**Enviar ao captcha**” e “**Captcha congelado durante o raid**” funcionam sem ela.

### É possível deixar um membro legítimo entrar durante um raid?

Sim, com o comando `/bypass raid [usuário]` quando a ação é “**Expulsar quem chegar**”: o membro tem então 10 minutos para entrar sem ser expulso (no máximo 7 usuários em bypass ao mesmo tempo). Com as ações de captcha, use `/bypass captcha [usuário]`.
