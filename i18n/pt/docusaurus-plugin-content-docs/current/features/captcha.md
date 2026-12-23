---
title: Captcha (Verificação)
description: "O captcha do RaidProtect bloqueia selfbots e raids: cada novo membro prova que é humano antes de acessar o seu servidor Discord."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

O **captcha** do RaidProtect pede a cada novo membro que resolva um pequeno quebra-cabeça antes de acessar o seu servidor Discord, o que bloqueia os [selfbots](/pt/learn/self-bot) e os [raids](/pt/learn/discord-raid) ao filtrar as contas que não são humanas.

É uma das funcionalidades mais populares do RaidProtect, e continua totalmente opcional. Você escolhe quando impô-lo: a cada chegada, somente durante um raid, ou também para as contas suspeitas.

:::tip Por que um captcha?
Um raid quase sempre se baseia em contas descartáveis, criadas em série e que entram todas em poucos segundos. Um humano resolve um pequeno quebra-cabeça sem esforço; um script não consegue, ou é detectado. Assim, o captcha barra essas contas **antes** que elas possam escrever uma única mensagem.
:::

## ❓ Como funciona o captcha {#working}

O captcha se baseia em um cargo **@Não verificado** e um canal **#verificação**. Quando um usuário entra no seu servidor:
- **Colocação em espera:** atribuímos a ele o cargo **@Não verificado**, que limita seu acesso apenas ao canal **#verificação**. Ele é mencionado ali, depois a menção é excluída: assim ele encontra o canal.
- **Desafio:** no canal, ele clica no botão “**Verificar**” da mensagem “**Sistema de verificação**” e resolve um quebra-cabeça na [Activity RaidProtect](#activity), sem sair do Discord. Se você escolheu o [teclado no Discord](#keypad), ele digita em vez disso um código exibido em uma imagem.
- **Sucesso:** o cargo **@Não verificado** é removido e o membro acessa o servidor. Seus [cargos automáticos](./onboarding.md#autorole) e a [mensagem de boas-vindas](./onboarding.md#welcome-message) são enviados nesse momento.
- **Falha:** quando esgota as tentativas, ele é expulso, colocado em jail ou bloqueado por alguns minutos antes de poder tentar de novo, conforme sua configuração. Cada ciclo de tentativas esgotado é anotado no membro, mesmo que ele saia do servidor (inclusive após uma tentativa errada): uma [segunda falha em menos de 24 h](#lock) bloqueia o captcha por 24 h.
- **Logs:** cada chegada é registrada no canal de logs com a data de criação da conta, assim como os sucessos, as falhas e os prazos expirados. O log de um sucesso indica o desafio realizado (“**Quebra-cabeça da Activity**”, “**Teclado numérico no Discord**” ou “**Código digitado**”) e o tempo gasto.
- **Diagnóstico:** o RaidProtect detecta sozinho os problemas de permissões, de visibilidade do canal no [Processo de integração](../guides/onboarding.md) do Discord e os vazamentos do cargo **@Não verificado**, e propõe corrigi-los.

A mensagem “**Sistema de verificação**” permanece no lugar para todos os recém-chegados: uma única mensagem, sempre a mesma, e ninguém pode escrever em **#verificação**. O botão “**Translate**” dela a traduz para o idioma do membro. Se a mensagem for excluída, o RaidProtect a publica de novo sozinho na próxima chegada, ao abrir a tela Captcha ou com `/display`.

:::info
**Sem expulsão por padrão.** Um captcha novo não expulsa os membros que não o resolvem: eles permanecem no servidor, sem acesso, até serem verificados. Você pode definir um [prazo antes da expulsão](#timeout).
:::
:::warning
**Gestão das permissões:** as permissões do cargo **@Não verificado** são configuradas automaticamente pelo RaidProtect. Você pode renomear o cargo e o canal, mas não os exclua. O RaidProtect precisa das permissões `KICK_MEMBERS` e `MANAGE_ROLES`, e deve estar posicionado acima do cargo **@Não verificado**.
:::

### O quebra-cabeça na Activity {#activity}

O botão “**Verificar**” abre a **Activity RaidProtect**: o membro resolve um pequeno quebra-cabeça diretamente no Discord, no computador ou no celular, com as cores do seu servidor e com os links de canal do seu [Processo de integração](../guides/onboarding.md). Em um servidor [Premium](/pt/premium) que tem um ícone, ele aparece no lugar do logo do RaidProtect. Uma vez verificado, ele descobre ali seu [cartão de boas-vindas](./onboarding.md#welcome-message).

A Activity sorteia um dos seus dois desafios, entre os marcados na [Dificuldade](#difficulty):

- **Arrastar a peça:** o membro arrasta o logo (ou o ícone do seu servidor) até o lugar dele.
- **Ligar os pontos:** o membro traça uma linha que liga os pontos na ordem (de 1 a 4, por exemplo), sem levantar o dedo.

Durante um raid, ou para um membro que acabou de falhar, a Activity pode apresentar um desafio mais exigente. Cada desafio também verifica o gesto do membro: um traçado perfeito demais, repetido ou produzido por um script é detectado, mesmo quando a peça chega ao lugar certo.

<details>
<summary>Todos os casos: quebra-cabeça errado, robô, revisão pela equipe, consentimento recusado</summary>

- **Quebra-cabeça errado:** cada falha consome uma tentativa, e a sanção prevista é aplicada quando as tentativas se esgotam. A Activity anuncia primeiro o resultado ao membro, depois a sanção é aplicada.
- **Sucesso:** o membro é verificado quando sai da tela de sucesso. Se clicar em “**Verificar**” nesse meio-tempo, a validação dele é aplicada na hora, em vez de reabrir a Activity.
- **Robô:** um captcha resolvido por um autômato é sancionado imediatamente, como ao esgotar as tentativas: expulsão, jail ou bloqueio conforme sua configuração.
- **Revisão pela sua equipe:** em caso de dúvida, o membro permanece bloqueado na entrada, sem prazo correndo, e sua equipe recebe um relatório automático do captcha. Ele chega ao canal de [denúncias](./reports.md) ou, na falta dele, aos [logs do captcha](#logs) ou, na falta destes, aos logs do servidor. Depois que o relatório é assumido, ele oferece “**Deixar entrar**”, “**Vincular a outro membro**” (com a [Identity Update](#activity-alts)) e “**Recusar**”, que aplica a sua ação de falha do captcha (expulsão, jail ou bloqueio): o menu de sanções não aparece nele.
- **Jail após tentativas esgotadas:** esse jail não tem duração e também abre um relatório de revisão. “**Deixar entrar**” tira o membro do jail e o valida; senão, sancione-o.
- **Consentimento recusado:** se a etapa de [consentimento](#consent) for exibida e o membro recusar que o dispositivo dele seja verificado, ele sofre a ação de falha como após tentativas esgotadas (expulsão, jail ou bloqueio).
- **Apagamento de dados:** um membro pode solicitar o apagamento de seus dados de verificação em [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Ele refaz então o captcha, e suas sanções permanecem.

</details>

### Se a Activity não abrir {#fallback}

Em alguns dispositivos, a Activity não inicia. Depois de alguns segundos, o membro recebe então um botão “**Verificar no navegador**”: a mesma verificação abre no navegador dele, onde ele se conecta com o Discord. O link passa pelo proxy do Discord, então o RaidProtect também não vê ali o endereço IP dele. Se a página também não abrir, um novo clique em “**Verificar**” reenvia o mesmo link.

### O teclado no Discord {#keypad}

Alguns membros hesitam em abrir uma Activity, que confundem com um golpe. Em vez disso, você pode oferecer a eles um captcha que fica inteiramente no Discord: no seletor “**Estado**”, escolha “**Teclado no Discord (não recomendado)**”.

- O botão “**Verificar**” envia ao membro, em uma mensagem efêmera, uma imagem com um código de 5 caracteres (números e letras de A a F) e um teclado de 16 teclas, embaralhadas a cada captcha. “**Apagar**” recomeça a digitação.
- O código é avaliado quando estiver completo. Um código errado custa uma tentativa, com as mesmas [tentativas e a mesma ação de falha](#difficulty) do quebra-cabeça.
- Em caso de sucesso, o membro vê em quanto tempo terá acesso ao servidor (cerca de quinze segundos) e pode clicar em “**Receber notificações de sanções**” para adicionar o RaidProtect à conta dele: ele será avisado de uma sanção mesmo depois de sair do servidor.
- A mensagem “**Sistema de verificação**” continua a mesma, e o [teste da equipe](#test-mode) usa o teclado: só o resultado é exibido, nada é aplicado.

:::warning Por que não é recomendado?
O teclado não detecta as contas duplicadas, e um robô o resolve com mais facilidade do que a Activity. A tela Captcha lembra isso abaixo do estado. Mantenha a Activity, a menos que os seus membros realmente a recusem.
:::

Passar da Activity para o teclado, ou o inverso, mantém a mensagem do captcha no lugar. O [consentimento da Activity](#consent) não se aplica ao teclado: o seletor dele desaparece da tela.

### Privacidade: nenhum endereço IP {#privacy}

O RaidProtect não obtém o endereço IP dos membros que passam pelo captcha, e a própria Activity informa isso ao membro.

- **Verificação do dispositivo:** para detectar os autômatos e as contas duplicadas, a Activity verifica o dispositivo do membro. O que coletamos serve para reconhecer um dispositivo já visto, não para saber quem o usa. A etapa que informa o membro e pede o consentimento dele é definida com o [consentimento](#consent).

<details>
<summary>O que o RaidProtect coleta, e o que ele não coleta</summary>

- **No Discord, sem site externo:** a Activity abre no Discord, e as comunicações dela passam pelo proxy do Discord, que não nos repassa o endereço IP do membro. Nunca o vemos, então não podemos nem guardá-lo nem compará-lo. Isso também vale para a [verificação no navegador](#fallback). O próprio bot também não o recebe: o Discord não o fornece a nenhum bot.
- **Sua equipe vê apenas o resultado:** sucesso, falha, revisão ou vínculo de contas duplicadas, nunca as características do dispositivo.

</details>

Um membro pode solicitar o apagamento de seus dados de verificação em [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Para entender as diferentes formas de verificar os membros, leia nosso artigo sobre [o captcha e a verificação no Discord](/pt/learn/captcha-discord).

### Contas duplicadas detectadas pelo captcha <span className="badge-experiment">Experimentação</span> {#activity-alts}

Com a [Identity Update](./alt-accounts.md), a Activity também detecta os recém-chegados provavelmente controlados pela mesma pessoa que um membro do seu servidor:

<details>
<summary>Vínculo seguro, vínculo provável, vínculo não aplicado: o que acontece em cada caso</summary>

- **Vínculo seguro:** as contas são vinculadas automaticamente em [`/alt`](./alt-accounts.md#alt). Os logs do captcha o sinalizam, com “**Desvincular**” e “**Mantida vinculada**” no menu “...” da conta. Se o grupo estiver sancionado, ou se [Uma conta por pessoa](./alt-accounts.md#single-account) retiver as contas secundárias dele, o recém-chegado recebe a sanção do grupo ou entra em quarentena.
- **Vínculo provável:** se [Uma conta por pessoa](./alt-accounts.md#single-account) estiver ativo, o membro passa por revisão. “**Vincular a outro membro**” as vincula em `/alt` e o deixa entrar; se nenhuma conta tiver sido detectada, uma janela pede que você escolha o membro (“**Conta já no servidor**”). Caso contrário, o membro entra, e sua equipe recebe um [alerta de conta duplicada](./alt-accounts.md#alerts): cada conta provável tem ali sua linha, com “**Vincular**” e “**Mantida sem vínculo**” no menu “...” dela. Uma escolha decide a linha e nomeia quem o fez; o alerta é tratado quando todas as suas linhas o são.
- **Vínculo seguro não aplicado:** nada é vinculado automaticamente se uma conta do grupo fizer parte da equipe do servidor, se o recém-chegado estiver ligado a vários grupos `/alt`, ou se as duas contas já tiverem cada uma o seu grupo (dois grupos nunca são unidos automaticamente). O vínculo é então proposto a você da mesma forma.

</details>

Somente as contas do seu servidor são mostradas a você: nada é dito sobre os outros servidores. A confiança a partir da qual a equipe é alertada, e aquela a partir da qual o captcha vincula sozinho, são definidas nos [alertas de conta duplicada](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

A detecção das contas duplicadas faz parte da **Identity Update**, em experimentação: ela ainda não está disponível em todos os servidores.

</ExperimentCard>

## 🚪 Como configurar o captcha? {#config}

A configuração do captcha é simples e rápida.

1. Execute o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Chegadas**”.
3. Clique em “**Configurar**” ao lado de “**Captcha**”.
4. Escolha o canal em que os captchas serão realizados ou use o botão “**Criar um para mim**”.
5. Clique em “**Ativar**”. O cargo **@Não verificado** é criado e suas permissões são definidas em todos os canais.

O captcha começa com acionamento **Permanente**, 3 tentativas, 30 segundos para resolver o quebra-cabeça e sem prazo antes da expulsão. Em seguida, você ajusta cada configuração na tela Captcha, cuja ordem as seções a seguir acompanham, de cima para baixo.

<Settings start="captcha" />

### Estado {#display-mode}

O seletor “**Estado**” liga ou desliga o captcha:

| Opção | Efeito |
|---|---|
| “**Ativado**” | A mensagem “**Sistema de verificação**” é publicada no canal, e os recém-chegados passam pelo captcha conforme o seu [acionamento](#trigger). |
| “**Teclado no Discord (não recomendado)**” | Como “**Ativado**”, mas o desafio é um código a digitar em um [teclado no Discord](#keypad), sem Activity. |
| “**Desativado**” | Nenhuma verificação: os recém-chegados acessam o servidor diretamente. A sua configuração é mantida. |
| “**Excluir**” | Apaga a configuração e o cargo de verificação. O RaidProtect pede uma confirmação. |

:::tip
Para que o captcha fique discreto fora dos raids, em vez de desativá-lo, defina o seu [acionamento](#trigger) como **Automático**.
:::

### Acionamento {#trigger}

O seletor “**Acionamento**” escolhe quando os recém-chegados passam pelo captcha:

| Acionamento | Quando o captcha se aplica |
|---|---|
| **Permanente**, padrão | A cada chegada, sem condição. |
| **Automático** | Somente durante um raid ou um nível DISCON elevado. Os outros recém-chegados entram diretamente. |
| **Inteligente** | Como Automático, mais as contas que parecem suspeitas. |

Com **Automático**, o captcha se impõe durante um raid somente se o [Auto RaidMode](./raid-mode.md#action) estiver definido como “**Enviar ao captcha**” ou “**Captcha congelado durante o raid**”, e durante um alerta [DISCON](./discon.md) a partir do nível 3.

O acionamento **Inteligente** avalia o perfil de cada recém-chegado. Um membro aprovado manualmente pela sua equipe nunca é considerado suspeito.

### Canal e cargo {#channel}

- **Canal de verificação:** o botão “**Editar**” muda o canal onde a mensagem “**Sistema de verificação**” é publicada. Um ícone de alerta aparece ali quando o canal tem um problema, veja os [alertas da tela](#alerts). A mesma tela escolhe também o canal dos [logs do captcha](#logs).
- **Cargo dos membros em verificação:** o cargo **@Não verificado**, criado na ativação. Ele não é alterado pela tela, mas você pode renomeá-lo nas configurações do servidor.

### Dificuldade {#difficulty}

A linha “**Dificuldade**” resume estas configurações. Clique em “**Editar**” ao lado para alterá-las em uma janela.

<SettingsModal name="captchaDifficulty" />

| Configuração | Valores | Padrão |
|---|---|---|
| “**Tentativas**” | de 1 a 10 tentativas | 3 tentativas |
| “**Tentativas esgotadas**” | “**Tentativas esgotadas: Expulsar**”, “**Tentativas esgotadas: Jail**” ou “**Tentativas esgotadas: Bloquear 10 min**” | Expulsar |
| “**Tempo de resolução**” | Desativado, 15, 30 ou 45 segundos, 1, 2, 3 ou 5 minutos: o tempo concedido para resolver o quebra-cabeça, contado desde a primeira prova | 30 segundos |
| “**Provas oferecidas**” | “**Quebra-cabeça**” (arrastar a peça até o seu lugar) e “**Ligar os pontos**”, pelo menos uma: cada nova prova é sorteada entre as marcadas. Somente com a Activity | As duas |

:::info
A escolha “**Tentativas esgotadas: Jail**” coloca o membro no [jail](./sanctions.mdx#jail) em vez de expulsá-lo. Para isso, é necessário um cargo Jail configurado na aba “**Moderação**” > “**Sanções**”. A escolha “**Tentativas esgotadas: Bloquear 10 min**” mantém o membro no servidor: ele espera 10 minutos e recomeça com tentativas renovadas.
:::

:::note
Seja qual for a ação escolhida, um segundo ciclo de tentativas esgotado em menos de 24 h bloqueia o captcha por 24 h: veja o [bloqueio de 24 h](#lock).
:::

:::tip Exemplo de configuração
Para um servidor comunitário aberto a todos, mantenha o acionamento **Permanente**, 3 tentativas e 30 segundos, com “**Tentativas esgotadas: Bloquear 10 min**”: um membro de verdade que erra tenta de novo rapidamente, enquanto um script perde o seu tempo. Para um servidor mais fechado, onde se entra sobretudo por convite, prefira o acionamento **Automático**: o captcha só se impõe durante um raid ou um alerta DISCON elevado, conforme o [Auto RaidMode](./raid-mode.md#action).
:::

### Lembrete aos não verificados <span className="badge-premium">Premium</span> {#reminder}

Um membro que não resolveu o captcha costuma esquecê-lo. Com o [Premium](/pt/premium), o RaidProtect o lembra: nos dias escolhidos, ele menciona o cargo **@Não verificado** no canal do captcha e apaga a mensagem um a dois segundos depois. Cada membro que não o resolveu recebe uma notificação que o leva de volta ao captcha, sem que o canal guarde rastro.

Clique em “**Lembrete**”, ao lado da linha “**Lembrete aos não verificados**”, para configurá-lo em uma janela:

| Configuração | Valores |
|---|---|
| “**Frequência**” | “**Todos os dias**”, ou um dia a cada 2 a 7 |
| “**Faixa, no fuso do servidor**” | um intervalo de 3 horas, de “**Entre 0 h e 3 h**” a “**Entre 21 h e 0 h**” |
| “**Exceto estes dias**” | os dias da semana em que o lembrete não é enviado, por exemplo o fim de semana |

O horário de envio muda a cada dia dentro da faixa, conforme o [fuso horário do servidor](./transparency.md#recap-schedule). Nada é enviado se nenhum membro tiver o cargo **@Não verificado**. Se o RaidProtect não puder escrever no canal do captcha, a linha “**Lembrete aos não verificados**” exibe um alerta e nomeia as permissões que faltam.

### Bloqueio de 24 h na segunda falha {#lock}

Cada ciclo de tentativas esgotado é anotado no membro, mesmo que ele saia do servidor em seguida; um membro que sai após uma tentativa errada também é contado. Uma **segunda falha em menos de 24 h** bloqueia o captcha por 24 h: o membro não pode mais tentar, nem saindo e voltando ao servidor.

- Com a ação “**Bloquear**”, o bloqueio é prolongado até o fim do travamento, e o log de falha indica isso.
- Um sucesso no captcha apaga o bloqueio.
- Nenhuma configuração a fazer: o bloqueio se aplica a cada servidor que usa o captcha, e diz respeito apenas a esse servidor.

### Prazo antes da expulsão {#timeout}

O seletor “**Tempo antes da expulsão**” oferece “**Desativado**” (padrão), 5, 15 ou 30 minutos, 1 hora, ou um “**Valor personalizado**” de 30 segundos a 1 hora, até 24 horas com o [Premium](/pt/premium). Esse prazo é contado a partir da chegada do membro: se ele não for verificado a tempo, sofre a sua ação de falha (expulsão, jail ou bloqueio). O prazo sobrevive a uma reinicialização do bot.

:::warning
Com o prazo desativado, as contas não verificadas permanecem no servidor e podem escrever por DM para os seus membros. Defina um prazo, ou feche as DMs com o [Bloqueio de DMs](./dm-lock.mdx). Depois de 15 minutos, a tela também pede que você ative o Bloqueio de DMs: durante todo esse prazo, as contas não verificadas permanecem no servidor.
:::

:::tip Qual prazo escolher?
Um prazo de 15 a 30 minutos dá a um membro de verdade o tempo de voltar ao Discord e passar pelo captcha, enquanto remove as contas que nunca vão voltar.
:::

### Consentimento da Activity {#consent}

Antes do quebra-cabeça, a Activity pode exibir uma etapa que informa o membro sobre os dados coletados e pede o consentimento dele. O seletor “**Consentimento da Activity**” escolhe para quem ela é exibida:

| Opção | Para quem a etapa é exibida |
|---|---|
| “**Membros do EEE**”, padrão | Para os membros do Espaço Econômico Europeu, e para aqueles cujo país é desconhecido, tratados como membros do EEE. |
| “**Todos**” | Para todos os membros, qualquer que seja o país. |

Um membro que recusa sofre a sua ação de falha, como após tentativas esgotadas.

### Logs {#logs}

Se o seu servidor for popular, os logs relacionados ao captcha podem sobrecarregar o seu canal de logs principal. Para enviá-los a outro canal, clique em “**Editar**” ao lado do canal de verificação e escolha um em “**Logs do Captcha**”, abaixo desse canal. Sem canal escolhido, eles vão para o canal de logs do servidor. Você também encontra essa configuração na aba “**Utilitários**” > “**Logs RaidProtect**”, na linha “**Captcha**”.

O canal do captcha não pode receber logs, pois os membros não verificados têm acesso a ele: o RaidProtect recusa escolhê-lo como canal de logs e recusa um canal que recebe logs como canal do captcha.

### Alertas da tela Captcha {#alerts}

A tela Captcha exibe quadros quando algo impede a verificação de funcionar bem:

<details>
<summary>Os quatro alertas possíveis e como resolvê-los</summary>

- **Canal invisível na chegada:** o canal de verificação não está em nenhum dos canais padrão do Processo de integração do Discord. Clique em “**Mover para** _categoria_” ou “**Criar uma nova categoria**” para que o corrijamos, ou siga o [guia do Processo de integração](../guides/onboarding.md).
- **Vazamentos do cargo @Não verificado:** cargos atribuídos pelo Processo de integração do Discord ao mesmo tempo que **@Não verificado** contornam a verificação, o cargo **@Não verificado** carrega permissões, **@everyone** tem a permissão `ADMINISTRATOR`, ou canais permanecem visíveis para os membros em verificação (ou no jail). O botão “**Corrigir**” fecha os canais envolvidos. Se for intencional, “**Marcar como OK**” mantém o alerta desligado, como as exceções da [auditoria](./audit.md#ignore).
- **Nível de verificação Alto:** esse nível do Discord faz esperar 10 minutos antes de poder escrever. O captcha já filtra a entrada: o nível recomendado com o captcha é **Médio**.
- **Permissões ausentes:** o RaidProtect precisa de `KICK_MEMBERS` e `MANAGE_ROLES`.

</details>

Depois de resolvido o problema, clique em “**Atualizar**”.

### Testar o captcha {#test-mode}

Não há nada para ativar: um membro da sua equipe já verificado (o proprietário, ou um membro com a permissão **Administrador** ou **Gerenciar servidor**) sempre pode clicar em “**Verificar**” para refazer o captcha. As tentativas e o tempo de resolução valem como para um recém-chegado. Nada é aplicado: o log do captcha (“**Teste da equipe**”) diz o que teria sido feito.

O botão “**Testar o captcha**”, no topo da tela Captcha, também abre a Activity da mesma forma (mesma permissão exigida), inclusive antes de escolher um canal de verificação.

## ✨ Funcionalidades adicionais {#additional-features}

### Cargo automático {#autorole}

O cargo automático não é mais configurado no captcha: ele passou para os [Cargos automáticos](./onboarding.md#autorole) da aba “**Chegadas**”, que aceitam vários cargos. Sua configuração anterior foi retomada ali automaticamente. Quando o captcha está ativo, esses cargos são atribuídos após o sucesso no captcha.

:::tip Dê o cargo de membro depois da verificação
Coloque nos cargos automáticos aquele que abre os seus canais: ele só é dado após o sucesso no captcha, então uma conta que não foi verificada não vê os seus canais, se eles forem reservados a esse cargo.
:::

### Reenviar um membro ao captcha {#reverify}

Uma conta lhe parece suspeita depois da chegada, ou foi verificada antes de você ativar o captcha? Reenvie-a ao captcha:

- com o comando ```/reverify (membro) [motivo]```;
- ou com um clique direito no membro: **Aplicativos** → **Enviar ao captcha**.

O membro perde seus cargos, recebe **@Não verificado** e refaz a verificação como um recém-chegado. Se passar, recupera seus cargos. Se falhar, a sua regra de falha se aplica (expulsão, jail ou bloqueio), assim como o [prazo antes da expulsão](#timeout). O reenvio fica registrado no histórico dele como uma sanção “**Reenvio ao captcha**”.

É preciso ter a permissão **Colocar membros em castigo**, e o RaidProtect precisa de **Gerenciar cargos** e **Expulsar membros**. O reenvio é recusado para o dono do servidor, para um membro cujo cargo mais alto está no nível do seu ou acima, para um membro que já está em verificação e para um membro no jail: tire primeiro o jail dele, senão passar no captcha devolveria o acesso que o jail tira.

### Bypass do captcha {#bypass}

Use o comando: ```/bypass captcha [user]```

Substitua `[user]` pelo [identificador](../guides/id.mdx) desejado; ele terá 10 minutos para entrar no servidor sem precisar resolver o captcha. Se o usuário já estiver presente, o captcha será resolvido automaticamente. Você também pode usar o comando sem especificar um usuário para ver a lista atual de usuários com bypass.

:::tip Para quem usar?
Para uma pessoa de confiança que precisa entrar sem esperar: um parceiro, um convidado, um moderador que você acabou de recrutar. Avise-a para entrar nos 10 minutos seguintes ao comando.
:::

## 🤝 Captcha e anti-raid, melhor juntos {#raid}

O captcha trabalha com as outras proteções das chegadas:
- **[Auto RaidMode](./raid-mode.md#action):** com a ação “**Enviar ao captcha**”, os recém-chegados de uma onda passam pelo captcha em vez de serem expulsos. Com “**Captcha congelado durante o raid**”, eles esperam atrás do captcha e o passam depois da onda.
- **[Idade mínima da conta](./onboarding.md#minage):** a ação “**Reter na entrada**” bloqueia uma conta muito recente em um captcha que ela só poderá resolver depois que a idade for atingida.
- **[DISCON](./discon.md#captcha):** a partir do nível 4, o captcha é ativado se estiver configurado, mesmo que você o tivesse desativado. A partir do nível 3, ele se impõe a todos os recém-chegados, qualquer que seja o seu acionamento.

## Perguntas frequentes {#faq}

### Quanto tempo o membro tem para resolver o captcha?

O membro tem 3 tentativas por padrão (1 a 10) e 30 segundos por padrão para resolver o quebra-cabeça (desativável, até 5 minutos), contados desde a primeira prova. Nenhum prazo de expulsão é aplicado por padrão, mas você pode definir um de até 1 hora (24 horas com o [Premium](/pt/premium)).

### O que acontece se um membro falhar no captcha?

Quando esgota as suas tentativas, ele é expulso do servidor, ou colocado em jail ou bloqueado por 10 minutos antes de poder tentar de novo se você escolheu isso. Cada ciclo esgotado é anotado no membro, mesmo que ele saia do servidor, após uma tentativa errada como ao esgotar as tentativas: se ele falhar uma segunda vez em menos de 24 h, o captcha é bloqueado por 24 h e ele não pode mais tentar, nem saindo e voltando. Um sucesso apaga o bloqueio. Veja o [bloqueio de 24 h](#lock).

### Os membros não verificados são expulsos automaticamente?

Não em um captcha novo: o prazo antes da expulsão é desativado por padrão. Os membros não verificados permanecem no servidor sem acesso aos canais. Defina um prazo antes da expulsão, ou feche as DMs do servidor, para evitar que escrevam em privado para os seus membros. Com o Premium, o [lembrete aos não verificados](#reminder) os lembra de se verificarem.

### E se um membro não conseguir abrir a Activity?

Ele recebe um link para fazer a mesma verificação no navegador, conectando-se com o Discord. Veja [Se a Activity não abrir](#fallback).

### Os meus membros se recusam a abrir a Activity, o que fazer?

Mude o estado do captcha para “**Teclado no Discord (não recomendado)**”: o desafio passa a ser um código a digitar em um teclado, sem sair do Discord. O teclado é menos seguro do que a Activity e não detecta as contas duplicadas. Veja [O teclado no Discord](#keypad).

### É possível ativar o captcha apenas durante um raid?

Sim. Defina o acionamento como **Automático** e a ação do Auto RaidMode como “**Enviar ao captcha**” ou “**Captcha congelado durante o raid**”. No resto do tempo, os recém-chegados entram diretamente.

### É preciso ativar a comunidade do Discord para usar o captcha?

Não, o captcha funciona sem a comunidade. Se ela estiver ativada, verifique se o canal de verificação faz parte dos canais padrão do [Processo de integração](../guides/onboarding.md).

### É possível isentar um membro do captcha?

Sim, com o comando `/bypass captcha [user]`. O membro dispõe de 10 minutos para entrar sem resolver o captcha, e se ele já estiver presente, o captcha é resolvido automaticamente.

### É possível renomear o cargo @Não verificado e o canal #verificação?

Sim, você pode renomeá-los livremente. Não os exclua, pois o RaidProtect precisa deles para fazer o captcha funcionar e configura as suas permissões automaticamente.
