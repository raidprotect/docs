---
title: "Instalar o RaidProtect no seu servidor Discord"
sidebar_label: Instalação
description: "Instale o RaidProtect no seu servidor Discord em poucos minutos: o assistente /setup ativa as proteções recomendadas e o /settings ajusta o resto."
keywords: ["instalar", "convidar o bot", "adicionar o bot", "configurar", "começar", "primeiros passos"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Instalar o RaidProtect em um servidor Discord","description":"Instalar e configurar o bot de proteção RaidProtect com os comandos /setup e /settings.","step":[{"@type":"HowToStep","position":1,"name":"Executar /setup","text":"Digite /setup em um canal onde o bot esteja ativo para abrir o assistente de instalação."},{"@type":"HowToStep","position":2,"name":"Escolher as proteções","text":"Percorra as seções Geral, Chegadas, Proteção e Moderação. As proteções recomendadas para o seu servidor já estão marcadas: ajuste-as."},{"@type":"HowToStep","position":3,"name":"Validar o resumo","text":"O bot exibe um resumo do que vai criar, modificar e configurar. Clique em “Instalar” para aplicá-lo."},{"@type":"HowToStep","position":4,"name":"Ajustar com /settings","text":"Use /settings a qualquer momento: o painel reúne as configurações em cinco abas, Geral, Chegadas, Proteção, Moderação e Utilitários."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Acabou de adicionar o RaidProtect ao seu servidor Discord? Dois comandos bastam para configurá-lo: o [`/setup`](#install) instala de uma vez as proteções recomendadas, e o [`/settings`](#settings) permite ajustar tudo depois, quando quiser. O bot ainda não está no seu servidor? [Convide-o](https://raidprotect.bot/invite) primeiro.

## <BotIcon name="Info" />Por onde começar {#etapes}

Para um servidor que começa do zero, siga esta ordem:

1. **Verifique a posição do bot.** O RaidProtect precisa da permissão **Administrador** e de um cargo no nível dos administradores: ele não pode sancionar os membros [acima dele](#hierarchy).
2. **Execute o [`/setup`](#install)** e escolha as proteções a instalar. O RaidProtect cria o canal de logs, os canais e os cargos necessários, depois de mostrar um resumo.
3. **Configure as chegadas** na aba “**Chegadas**” do [`/settings`](#settings): o [captcha](./features/captcha.md), o [Auto RaidMode](./features/raid-mode.md) e a [recepção dos novos membros](./features/onboarding.md).
4. **Configure as sanções** na aba “**Moderação**”: os [cargos de jail e de mute](./features/sanctions.mdx). O [canal de logs](./features/moderation.mdx#logs) do RaidProtect se verifica na aba “**Utilitários**”.
5. **Configure o [anti-spam](./features/anti-spam.mdx)** na aba “**Proteção**”: uma predefinição basta para começar.

:::info Comunidade Discord
Só algumas configurações exigem o [modo Comunidade](./guides/community.md) do Discord, como o bloqueio de convites do Auto RaidMode e o [Bloqueio de DMs](./features/dm-lock.mdx). O captcha funciona sem ele.
:::

## <BotIcon name="Succeed" />Instalar as proteções com /setup {#install}

<Command name="/setup" />

O assistente guia você seção por seção. Nada é criado nem modificado antes do resumo final, exceto o idioma, que vale assim que você o escolhe.

### Seguir o assistente {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Use o comando `/setup`. Se faltarem permissões ao RaidProtect, ou se houver cargos acima do dele, o assistente avisa. Quando aparecer o botão “**Verificar novamente**”, corrija e clique nele.
2. Percorra as seções **Geral**, **Chegadas**, **Proteção** e **Moderação** com “**Próximo**”. Em cada uma, marque as proteções desejadas. Para ver tudo em uma única tela, clique em “**Visão condensada**”.
3. Clique em “**Continuar**” para exibir o resumo do que será criado, modificado ou configurado.
4. Clique em “**Instalar**” para aplicá-lo.

O assistente já marca as proteções recomendadas para o seu servidor, de acordo com o tamanho, se é público, de comunidade ou se tem uma tag, e explica o motivo. Veja o que cada seção oferece e com qual configuração inicial:

| Seção | Proteção | Configuração inicial |
|---|---|---|
| **Geral** | [Idioma](./language.md) do servidor | O do seu servidor Discord |
| | [Comandos por mensagem](./guides/prefix.md) | Prefixo `?` |
| **Chegadas** | [Auto RaidMode](./features/raid-mode.md) | 10 membros em 10 segundos |
| | [Captcha](./features/captcha.md) | Canal `#verificação` e cargo `@Não verificado` |
| | [Idade mínima da conta](./features/onboarding.md#minage) | 6 horas |
| | [Mensagem de boas-vindas](./features/onboarding.md#welcome-message) | No canal que você escolher |
| **Proteção** | [Anti-spam](./features/anti-spam.mdx) | Ativado |
| | [Outros servidores](./features/automod.md#servers) | Exclui os convites para outros servidores |
| | [HoneyPot](./features/honeypot.md) | Um canal-armadilha |
| | [Slowmode preventivo](./features/slowmode.md) <PremiumTag /> | No canal que você escolher |
| | [Bloqueio de DMs](./features/dm-lock.mdx) | Ativado |
| **Moderação** | [Denúncias](./features/reports.md) | Ativadas |
| | [Cargo de Tag](./features/tag-role.md) | Cargo `@Tag` |

O [DISCON](./features/discon.md) também é explicado no assistente: ele está sempre ativo, não há nada a instalar. Os [cargos automáticos](./features/onboarding.md#autorole), por sua vez, não estão lá: configure-os na aba “**Chegadas**” do `/settings`.

### O que o RaidProtect muda no seu servidor {#changes}

Além das proteções escolhidas, a instalação:

- **cria o canal `#raidprotect-logs`** se ele não existir, visível para os administradores e para quem adicionou o bot;
- **retira do `@everyone` as permissões perigosas**: Administrador, Banir, Expulsar, Gerenciar servidor, canais, cargos, mensagens, webhooks e tópicos, Mencionar `@everyone`, Castigar membros.

No fim, uma prévia da [auditoria de segurança](./features/audit.md) mostra o que ainda pode ser melhorado. Atalhos permitem testar o captcha, personalizar a mensagem de boas-vindas ou abrir todas as configurações.

### Executar o /setup de novo mais tarde {#rerun}

Você pode executar o `/setup` de novo em um servidor já configurado, ou para retomar uma etapa que falhou. As proteções ativas já vêm marcadas e não são refeitas: o painel do captcha existente e o Bloqueio de DMs já ativo são mantidos.

:::warning Desativar uma proteção
Desmarcar uma proteção no `/setup` não a desativa. Para desligá-la, use o [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Alterar a configuração com /settings {#settings}

<Command name="/settings" />

Este comando abre o painel do RaidProtect, em uma mensagem temporária visível só para você.

### O painel {#menu}

Explore-o abaixo, os botões são clicáveis:

<Settings start="home:arrivals" />

Cada linha exibe o valor atual da configuração e um botão: “**Configurar**” abre uma tela dedicada, “**Editar**” abre uma janela de entrada. Qualquer mudança se aplica imediatamente.

| Aba | O que você configura nela |
|---|---|
| **Geral** | [Idioma](./language.md), [comandos por mensagem](./guides/prefix.md), [permissões](./guides/prefix.md#permissions), [fuso horário](#timezone) do servidor e [hierarquia de cargos](#hierarchy) |
| **Chegadas** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [idade mínima da conta](./features/onboarding.md#minage), [cargos automáticos](./features/onboarding.md#autorole) e [mensagem de boas-vindas](./features/onboarding.md#welcome-message) |
| **Proteção** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtro de imagens](./features/scam-images.md), [links](./features/automod.md#links), [outros servidores](./features/automod.md#servers) e [extensões de arquivos](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [slowmode preventivo](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) e [Bloqueio de DMs](./features/dm-lock.mdx) |
| **Moderação** | [Sanções](./features/sanctions.mdx), [políticas de moderação](./features/sanctions.mdx#escalation), [contas duplicadas](./features/alt-accounts.md) (Identity Update, experimentação reservada aos servidores Premium), [logs do servidor](./features/logs.md), [denúncias](./features/reports.md) e [transparência](./features/transparency.md) |
| **Utilitários** | [Backups](./features/backup.md), [cargo de tag](./features/tag-role.md), [bloqueio de canal](./features/channel-lock.md), [cargo de plantão](./features/moderation.mdx#onduty), [logs do RaidProtect](./features/moderation.mdx#logs) e cache de mensagens |

As telas reservadas ao [Premium](/premium) continuam consultáveis. Depois de uma atualização, uma etiqueta **Novo** destaca por duas semanas as configurações recém-chegadas, e a aba delas enquanto você não a abrir.

<details>
<summary>Um botão está esmaecido ou uma ação foi recusada</summary>

O `/settings` abre mesmo que o RaidProtect não tenha as permissões **Gerenciar canais** ou **Gerenciar cargos**. Cada ação que precisa delas (“**Criar um para mim**”, ativar o captcha ou escolher o canal dele, canal do HoneyPot, do jail, das denúncias) é então recusada, com os nomes das permissões ausentes.

Na tela do captcha, o seletor de canal e os botões “**Criar**” e “**Ativar**” ficam esmaecidos enquanto o RaidProtect não tiver **Expulsar membros** e **Gerenciar cargos**.

</details>

### Hierarquia de cargos {#hierarchy}

O Discord só deixa um bot gerenciar os cargos abaixo do cargo mais alto dele. Se um cargo estiver acima do RaidProtect, o bot não pode dá-lo, retirá-lo nem sancionar um membro que o tenha. A tela “**Hierarquia**” mostra os cargos envolvidos:

<SettingsPath to={['Geral', 'Hierarquia']} />

Clique em “**Verificar**”.

<Settings start="hierarchy" />

A tela mostra a posição do cargo mais alto do RaidProtect e, em seguida:

- **Configurações que não podem funcionar**: os cargos acima do RaidProtect que ele precisa dar ou remover, como o cargo de jail ou um cargo automático, com a configuração que o usa.
- **Cargos acima do RaidProtect**: cada um com o seu número de membros. O RaidProtect não pode sancionar esses membros.
- **Cargos gerenciados por uma integração**: os de um bot, de boosts ou de uma assinatura. Ninguém os dá à mão; acima do RaidProtect, eles só o impedem de sancionar os membros que os têm.

**Para corrigir**, abra Configurações do servidor > Cargos e arraste o cargo do RaidProtect para cima dos cargos que ele deve gerenciar. Depois clique em “**Verificar novamente**”. “**Como subir o RaidProtect**” lembra essas etapas.

:::info
Você só pode mover um cargo para abaixo do seu próprio cargo mais alto, exceto se for o dono do servidor.
:::

### Fuso horário {#timezone}

<SettingsPath to={['Geral', 'Fuso horário']} />

Ele serve para tudo o que o RaidProtect publica em horário fixo, como os [resumos de transparência](./features/transparency.md#recaps). Clique em “**Editar**” e escolha o seu deslocamento UTC, ou digite um identificador de fuso como `Europe/Paris` para que o horário de verão seja tratado automaticamente. Sem configuração, o servidor fica em UTC.

### Redefinir uma configuração {#reset}

Abra a configuração no `/settings` e clique em “**Redefinir**”. Ela é redefinida na hora, sem confirmação. Só as ações destrutivas, como a exclusão do captcha, pedem confirmação.

### Personalizar o bot <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

O botão “**Personalizar**”, na parte de baixo do painel de controle, muda a aparência do RaidProtect no seu servidor: apelido, avatar, banner, fonte, efeito e cores do apelido.

Os formatos de imagem aceitos são PNG, JPEG, GIF ou WebP, até 10 MB. Se o Premium terminar, o avatar, o banner e o estilo do apelido voltam aos do RaidProtect; o apelido é mantido.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Qual configuração para o seu servidor? {#quelle-config}

O assistente `/setup` já cobre o essencial. Para ir além, ou para preparar a sua instalação com uma IA, parta do que preocupa você:

| O seu problema | O que configurar |
|---|---|
| [Raids](/learn/discord-raid): ondas de contas que chegam de uma vez | O [Auto RaidMode](./features/raid-mode.md) bloqueia ou filtra as chegadas durante o ataque. O [DISCON](./features/discon.md) permite reforçar o servidor inteiro em um clique. |
| [Spam](/learn/spam-discord), publicidade, links de golpe | O [anti-spam](./features/anti-spam.mdx) sanciona automaticamente. O [HoneyPot](./features/honeypot.md) captura as contas de spam. |
| [Bots](/learn/self-bot) que entram em massa | O [captcha](./features/captcha.md) faz cada novo membro provar que é humano. A [idade mínima da conta](./features/onboarding.md#minage) afasta as contas criadas na véspera. |
| Golpes em imagem (falsos giveaways, phishing) | O [filtro de imagens](./features/scam-images.md) os detecta e os apaga. |
| Risco de [nuke](/learn/discord-nuke) ou contas da equipe invadidas | Aplique o [privilégio mínimo](/learn/least-privilege) e use o [Authentication Manager](./features/authentication-manager.mdx). |
| Uma comunidade que pode ajudar a moderar | Ative as [denúncias](./features/reports.md). |

Em seguida, ajuste as [sanções](./features/sanctions.mdx) (expulsão, timeout, banimento, jail) ao seu servidor.

Algum problema de configuração? Consulte a seção [Solução de problemas](./guides/malfunctions.md) ou entre no nosso [servidor de suporte](https://raidprotect.bot/discord).

## Perguntas frequentes {#faq}

### Como adicionar o RaidProtect a um servidor Discord?

[Convide o RaidProtect](https://raidprotect.bot/invite) pelo nosso site oficial, dê a ele a permissão Administrador e use o `/setup`. Existem cópias do bot circulando com o mesmo nome: não use outro link.

### Quem pode usar o /setup e o /settings?

Os dois comandos são reservados aos administradores do servidor.

### Por que o RaidProtect precisa da permissão Administrador?

Ela permite que ele modere automaticamente todos os seus canais. Coloque também o cargo dele no nível dos administradores: o Discord não deixa o bot sancionar um membro cujo cargo está acima do dele.

### Como desativar uma funcionalidade do RaidProtect?

Abra o `/settings`, vá até a aba da funcionalidade e desative-a. Executar o `/setup` de novo e desmarcar a proteção não basta.
