---
title: "AutoMod do Discord: filtre links, palavras e imagens"
heading: "AutoMod: filtrar links, palavras e imagens"
sidebar_label: Automod
description: "Bloqueie links, palavras proibidas, convites e imagens de golpe no seu servidor Discord, com o AutoMod configurado a partir do RaidProtect."
keywords: ["xingamentos", "palavrões", "palavras proibidas", "filtro de palavras", "bloquear palavra", "bloquear links", "anti link", "convites do Discord", "divulgação"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Um link de [golpe](/learn/discord-scams), um insulto ou um convite para outro servidor pode ser postado a qualquer hora, mesmo sem nenhum moderador por perto. O **Automod** do RaidProtect retira esses conteúdos sozinho, com os filtros dele e os do **AutoMod do Discord**, reunidos em uma única tela. Cada filtro tem a sua própria sanção para o autor da mensagem.

<InBrief>

- <BotIcon name="Filter" />**Para que serve:** bloquear links, arquivos, palavras, convites e apelidos que você não quer.
- <BotIcon name="ScamLens" />**Por padrão:** o filtro [Imagens](#images) está ativo. Você ativa os outros conforme a sua necessidade.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Proteção', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Como funciona o Automod? {#working}

Duas ferramentas têm quase o mesmo nome:

- **O AutoMod do Discord** é integrado ao Discord. Ele bloqueia a mensagem **antes do envio**: ninguém a vê. O RaidProtect cria e configura as regras dele por você.
- **O Automod do RaidProtect** é a tela que reúne todos os filtros. Para os que o Discord não oferece, o RaidProtect lê a mensagem e a apaga **logo depois do envio**.

Estes são os filtros, na ordem em que a tela os exibe:

| Filtro | O que ele mira | Quem o aplica |
| --- | --- | --- |
| [Imagens](#images) | As imagens de golpe conhecidas | RaidProtect |
| [Arquivos](#files) | As extensões recusadas, como `.exe` | RaidProtect |
| [Links](#links) | Todos os links, ou só os perigosos | Discord para o bloqueio, RaidProtect para a análise |
| [Mensagens](#rules) | As palavras, as regex e as regras prontas | Discord, e RaidProtect com o <PremiumTag /> |
| [Outros servidores](#servers) | Os convites, as mensagens encaminhadas e as tags de servidor | RaidProtect, ou Discord se todos os convites forem recusados |
| [Perfis dos membros](#profile) | Os apelidos problemáticos | Discord, e RaidProtect com o <PremiumTag /> |
| [Filtros do Discord](#discord) | O spam, o spam de menções e as palavras sinalizadas | Discord |

## <BotIcon name="Settings" />Configurar o Automod {#config}

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Proteção**”.
3. Clique em “**Configurar**” ao lado de “**Automod**”.
4. Clique em “**Configurar**” ao lado do filtro a ajustar.

<Settings start="automod" />

Enquanto um filtro está desativado, a parte de baixo da tela dele avisa: “**O filtro está desativado**: as regras acima não se aplicam”, com um botão “**Ativar**”. Se você sair da tela de um filtro que modificou sem tê-lo ativado, o RaidProtect propõe ativá-lo antes de você partir (“**Manter desativado**” vem pré-selecionado).

## <BotIcon name="ScamLens" />Imagens de golpe {#images}

O filtro **Imagens** está **ativo por padrão**, sem nada para configurar.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

O ScamLens apaga as imagens de golpe conhecidas (golpes de cripto, falsos giveaways, falsas promoções de cassinos) e sanciona o autor. Descubra como ele funciona, a escolha da sanção e o catálogo de imagens.

</FeatureCard>

## <BotIcon name="Rules" />Extensões de arquivos {#files}

O filtro **Extensões de arquivos** apaga os arquivos cuja extensão é recusada. Você pode bloquear certas extensões (lista de bloqueio) ou autorizar só algumas (lista de permissão), no servidor inteiro ou canal por canal.

- A sua equipe (permissões **Gerenciar servidor** ou **Gerenciar mensagens**) nunca é alvo.
- Os arquivos de uma mensagem encaminhada também contam.
- Um tópico segue as regras do seu canal.

### Configuração {#files-config}

<SettingsPath to={['Proteção', 'Automod', 'Arquivos']} />

1. Ative o filtro com o interruptor no canto superior direito.
2. Em “**Todo o servidor**”, escolha um modo: “**Desativado**”, “**Lista de bloqueio**” ou “**Lista de permissão**”.
3. Marque **grupos**: Executáveis, Imagens, Vídeos, Áudio, Arquivos compactados, Documentos.
4. Se precisar, digite outras extensões separadas por vírgulas, por exemplo `exe, msi`. O ponto é opcional.

Uma regra aceita no máximo 50 extensões livres, além dos grupos.

<Settings start="files" />

:::warning
Uma lista de permissão sem extensão não aceita nenhum arquivo: todo arquivo enviado é excluído.
:::

### Regras por canal e por categoria {#files-channels}

O seletor “**Adicionar, editar ou remover um canal**” serve para tudo:

- **Adicionar uma regra**: escolha “**Adicionar um canal**” e depois um canal, um tópico ou uma categoria. Uma regra de categoria vale para todos os canais dela.
- **Editar uma regra**: escolha um canal já configurado.
- **Remover uma regra**: escolha o modo “**Excluir**”.

As regras se somam: uma extensão que nenhuma regra cita passa por todas as regras. Se várias regras citam a mesma extensão, **a mais específica** decide: canal, depois categoria, depois servidor. Por exemplo, um `.exe` autorizado em um canal passa apesar da lista de bloqueio do servidor.

| | Gratuito | <PremiumTag /> |
|---|---|---|
| **Regras por canal** | 1 (o primeiro canal configurado) | 20 canais ou categorias |
| **Regra de categoria** | Não | Sim |

Sem Premium, as regras excedentes são mantidas, mas inativas.

### Arquivos corrompidos {#files-disguised}

Um arquivo renomeado para se passar por imagem ou vídeo (um `.exe` renomeado para `.png`) é reconhecido: o Discord não consegue lê-lo como uma imagem de verdade.

Uma lista de permissão sempre o recusa. A opção “**Sempre recusar arquivos corrompidos**” também o apaga em todos os canais, mesmo sem lista de permissão.

### Sanção {#files-sanction}

Cada arquivo recusado é excluído com sua mensagem. Em “**Sanção das mensagens apagadas**”, escolha também uma sanção para o autor, ou “**Apenas apagar a mensagem**”. A sanção se aplica no máximo uma vez por minuto e por membro.

Cada mensagem apagada é registrada nos seus [logs de moderação](./moderation.mdx#logs), com o arquivo, o canal e a extensão em causa. As sanções aparecem no [histórico de sanções](./sanctions.mdx) com o motivo “Arquivo de extensão recusada”.

### Exceções {#files-ignored}

No fim da tela, clique em “**Editar**” ao lado de “**Exceções**” para escolher os cargos e os membros cujos arquivos sempre passam, no máximo 25 em cada seletor. Para um canal, prefira dar a ele [sua própria regra](#files-channels).

## <BotIcon name="Search" />Links {#links}

A tela **Links** reúne tudo o que diz respeito aos links postados nas mensagens. Há duas maneiras de agir:

- **[Bloquear links](#links-block)**: todos os links são recusados, exceto os que você autoriza.
- **[Analisar links](#links-scan)**: os links passam, e o RaidProtect só apaga os que causam problema.

Você pode ativar os dois: a análise verifica então o que o bloqueio deixa passar (cargos e canais isentos, domínios permitidos). Uma única lista de [domínios permitidos](#links-domains) vale para os dois.

<SettingsPath to={['Proteção', 'Automod', 'Links']} />

<Settings start="links" />

### Bloquear links {#links-block}

O Discord recusa toda mensagem que contém um link, antes do envio, exceto para os seus [domínios permitidos](#links-domains) e os [sites de GIF](#links-gifs).

É a [regra pronta](#rules-catalog) “**Links**” das Mensagens: ela tem as mesmas configurações (exceções, mensagem ao autor, sanção) e vai para o Discord quando você clica em “**Salvar**”.

#### GIF {#links-gifs}

Um GIF escolhido no Discord é, na verdade, um link. Por isso a regra deixa passar **Tenor**, **Klipy**, **Giphy** e **Imgur**. Para bloquear um desses sites, desmarque-o em “**Sites de GIF e de imagens permitidos**” e salve.

### Análise de links {#links-scan}

O RaidProtect segue cada link postado até o destino, mesmo encurtado ou escrito sem `https://`, e o compara com listas de sites maliciosos. As mensagens editadas também são verificadas. A análise vem desativada por padrão.

<SettingsPath to={['Proteção', 'Automod', 'Links', 'Análise de links']} />

1. Ative a análise com o interruptor no canto superior direito.
2. Em “**Links apagados**”, marque o que o RaidProtect apaga.
3. Em “**Ação**”, escolha o que acontece em seguida.

<Settings start="linkScan" />

| Tipo de link | O que ele contém | No início |
| --- | --- | --- |
| **Links perigosos** | Phishing, golpes, vírus ou IP loggers, que registram o endereço IP dos membros. | Apagados |
| **Links suspeitos** | Imitam um site conhecido ou redirecionam de forma anormal. Sem prova: o site pode ser honesto. | Sinalizados |
| **Sites adultos** | Pornografia e erotismo. | Passam |
| **Sites chocantes (gore)** | Violência real, ferimentos. | Passam |
| **Jogos de azar** <PremiumTag /> | Cassinos e apostas online. | Passam |
| **Sites de relacionamento** <PremiumTag /> | Tinder, Badoo, Meetic e outros sites de relacionamento. | Passam |
| **Pirataria** <PremiumTag /> | Filmes, séries, jogos e programas compartilhados ilegalmente. | Passam |
| **Links encurtados e redirecionamentos** <PremiumTag /> | bit.ly e outros, ou link que leva a outro site. | Passam |

- Um link perigoso ou suspeito que você **desmarcar** continua sendo sinalizado para a sua equipe.
- Os sites adultos e os sites chocantes continuam permitidos nos **canais 18+**.
- Um **link encurtado** é sempre seguido: se levar a um site perigoso, é tratado como link perigoso, sem Premium.

### Ação {#links-action}

A ação vale para todos os links marcados:

- “**Apenas apagar a mensagem**”: a mensagem some, sem sanção.
- “**Apagar e enviar um alerta**”: a mensagem some, e a sua equipe escolhe a sanção a partir do [alerta](#links-alerts).
- **Uma sanção**: a mensagem some e o autor é sancionado automaticamente, com a duração que você escolher. Um membro recebe no máximo uma sanção por minuto.

O autor de uma mensagem apagada é avisado no canal por uma mensagem curta, apagada após 8 segundos. Você pode desativar esse aviso em “**Alertas**”.

### Alertas {#links-alerts}

Cada alerta é uma [denúncia](./reports.md): ela mostra o link, o endereço para o qual ele leva e o motivo. A sua equipe a assume e depois pode:

- escolher uma sanção;
- apagar a mensagem com “**Apagar a mensagem**” (permissão **Gerenciar mensagens**);
- deixar o site passar no futuro com “**Permitir este domínio**” (permissão **Gerenciar servidor**).

Os alertas chegam ao seu [canal de denúncias](./reports.md#config-channel), ou aos seus logs de moderação se você não tiver um. Clique em “**Editar**” ao lado de “**Alertas**” para escolher outro canal, o cargo a mencionar, ou não mencionar ninguém. No máximo uma menção é enviada a cada 5 minutos.

### Domínios permitidos {#links-domains}

A mesma lista vale para o bloqueio e para a análise, subdomínios incluídos. Escreva os domínios como `exemplo.com`, um por linha ou separados por vírgulas. Cada alteração é aplicada na hora.

A análise nunca apaga um domínio permitido, mas continua atenta:

- se ele consta em uma lista de sites maliciosos, você recebe um alerta;
- se ele redireciona para outro site, é o destino que é verificado.

**Limites:** 25 domínios, 100 com o <PremiumTag />.

### Convites {#links-invites}

Os convites do Discord são configurados em [Outros servidores](#servers), e a tela Links lembra o que acontece com eles. Quando “**Bloquear links**” está ativo:

- se Outros servidores os separa com uma lista, o bloqueio os deixa passar e as suas listas decidem;
- caso contrário, eles são bloqueados como os outros links.

A opção “**Bloquear também os convites**”, na regra Links, recusa todos eles, até os que as suas listas aceitam.

### Testar um link {#links-test}

No fim da tela da análise, clique em “**Testar um link**” e cole o endereço: o RaidProtect o segue e diz o que faria com ele, sem apagar nada.

### Exceções {#links-ignored}

Por padrão, a análise não verifica nem a sua equipe (permissões **Gerenciar servidor** ou **Gerenciar mensagens**) nem os bots. Em “**Exceções**”, você pode:

- incluí-los, exceto o dono do servidor;
- escolher canais, cargos e membros cujos links sempre passam.

Um bot nunca é sancionado, só a mensagem dele é apagada.

### Configurações avançadas <span className="badge-premium">Premium</span> {#links-advanced}

Com o <PremiumTag />, cada tipo de link tem a sua própria ação: sinalizar, apagar, apagar e alertar, ou apagar e sancionar. Você também escolhe os temas permitidos nos canais 18+.

## <BotIcon name="Custom" />Mensagens {#rules}

As regras de **Mensagens** bloqueiam palavras, regex (padrões de texto) ou as [regras prontas](#rules-catalog) do RaidProtect. Como os [Filtros do Discord](#discord), elas passam pelo AutoMod do Discord: a mensagem é bloqueada antes de ser enviada.

O Discord só aceita **6 regras de palavras por servidor**. O RaidProtect guarda nelas todas as suas regras, até **25 regras**. “**Vagas no Discord**” mostra quantas das 6 estão usadas, incluindo as de outros administradores ou de outros bots. Com o <PremiumTag />, o RaidProtect [aplica ele mesmo](#rules-raidprotect) as regras que não cabem lá.

<SettingsPath to={['Proteção', 'Automod', 'Mensagens']} />

<Settings start="contentRules" />

### Adicionar uma regra {#rules-add}

Escolha o tipo de regra no menu “**Adicionar uma regra…**”:

| Tipo | O que a regra bloqueia |
| --- | --- |
| **Lista de palavras** | As mensagens que contêm uma das palavras ou expressões, uma por linha. |
| **Regex** | As mensagens em que uma das regex encontra um trecho, uma regex por linha. Reservado a quem já conhece: uma regex mal escrita bloqueia mensagens comuns. |
| **Menções** | As menções de membros e de cargos escritas em uma mensagem: todas, exceto as escolhidas, ou só as escolhidas. |
| **Regra pronta** | Veja [Regras prontas](#rules-catalog). |

- **Curingas:** `palavra*` bloqueia o que começa com “palavra”, `*palavra*` tudo o que a contém.
- **Palavras e regex juntas:** uma regra de palavras também pode receber regex, e vice-versa. A tela dela tem uma linha “**Palavras bloqueadas**” e uma linha “**Regex**”, e a regra bloqueia a mensagem assim que uma das duas encontra algo.
- **Menções:** o ping de uma resposta sempre passa, e `@everyone` e `@here` não são afetados.
- **Exemplo:** é recomendável informar uma mensagem a bloquear, para as [verificações](#rules-checks).

Acima de 25 regras de mensagens, exclua uma para adicionar outra.

<details>
<summary>Limites das regras e sintaxe das regex</summary>

| Elemento | Limite |
| --- | --- |
| **Palavras bloqueadas** | 1.000 por regra, 60 caracteres no máximo cada uma |
| **Regex** | 10 por regra, 260 caracteres no máximo cada uma |
| **Membros e cargos de uma regra de Menções** | 25 membros e 25 cargos |
| **Palavras permitidas** | 100 por regra, 60 caracteres no máximo cada uma |
| **Exceções** | 25 cargos e 25 canais ou categorias |
| **Exemplos** | 10 mensagens a bloquear e 10 a deixar passar |

As regex se escrevem no dialeto do Discord (Rust): sem asserções de antecipação ou retrospecção nem referências anteriores. Teste-as antes no [regex101](https://regex101.com/?flavor=rust). Uma regex que o Discord recusaria é sinalizada antes de salvar, com o trecho em causa.

</details>

### Regras prontas {#rules-catalog}

O RaidProtect escreve e mantém estas regras para você:

| Regra | O que ela bloqueia |
| --- | --- |
| **Emojis nativos** | Os emojis Unicode (😀, 🎉…), bandeiras incluídas. Os emojis personalizados dos servidores passam, assim como os que você adicionar em “**Emojis permitidos**”. |
| **Alfabetos permitidos** | As mensagens escritas em um alfabeto diferente dos escolhidos (latino, cirílico, grego, hebraico, árabe, coreano, japonês, chinês, tailandês, indiano). Números, pontuação e emojis sempre passam. |
| **Zalgo** | O texto sobrecarregado de acentos empilhados, que invade as mensagens vizinhas. |
| **Caracteres invisíveis** | Os espaços invisíveis usados para burlar os filtros ou enviar mensagens vazias. |
| **Links** | As mensagens que contêm um link, incluindo links mascarados e links escritos sem `https://` com as extensões de domínio mais usadas por golpes (`.top`, `.cfd`, `.sbs`, `.xin`...). |
| **Convites** | Todos os convites do Discord, exceto o endereço personalizado do seu servidor. |
| **Formatação** | A formatação escolhida: títulos grandes, texto pequeno, citações, listas, blocos de código, spoilers, links mascarados. |

Duas dessas regras também podem ser ativadas em outro lugar do Automod:

- **Links**, a partir da tela [Links](#links-block). Ela segue os seus [domínios permitidos](#links-domains) e deixa passar os [GIFs](#links-gifs), a menos que você desmarque o site deles.
- **Convites**, com o modo “**Todos recusados**” de [Outros servidores](#servers-working).

Quando uma regra tem uma nova versão, a linha “**Versão**” dela avisa. Sem Premium, clique em “**Atualizar**”. Com o <PremiumTag />, ela passa sozinha para a última versão.

### Configurações de uma regra {#rules-settings}

Clique em uma regra em “**Editar uma regra…**” para configurar:

| Configuração | Efeito |
| --- | --- |
| “**Palavras permitidas & Exceções**” | As palavras, os cargos e os canais que a regra deixa passar. |
| “**Nome, mensagem e motivo**” | O nome da regra, a mensagem exibida ao autor da mensagem bloqueada no lugar da do Discord, e o motivo anexado às sanções. |
| “**Sanção**” | A sanção do RaidProtect aplicada quando a regra bloqueia uma mensagem. Uma nova regra começa com um timeout de 10 minutos. “**Nenhuma, só a mensagem bloqueada**” não sanciona. |
| “**Exemplos**” | Mensagens que a regra deve bloquear e outras, parecidas, que ela deve deixar passar. Quando uma mensagem a deixar passar é bloqueada, a tela cita a palavra ou a regex em causa. |

- **Palavras permitidas:** elas nunca acionam a regra, mesmo contendo uma palavra bloqueada. Os curingas `*` são aceitos. As regras Zalgo, Caracteres invisíveis e Formatação não têm isso.
- **Exceções:** escolha cargos e canais ou categorias, no máximo 25 de cada. Uma categoria cobre todos os canais dela. Um membro isolado não pode ser isento. O Discord aceita 20 cargos por regra: acima disso, a regra deve ser [aplicada pelo RaidProtect](#rules-raidprotect).
- **Mensagem própria de uma regra:** ela consome uma das 6 regras do Discord, compartilhada apenas com as regras que têm a mesma mensagem.
- **Várias regras sobre a mesma mensagem:** a sanção mais pesada se aplica.

### Saber onde uma regra é aplicada {#rules-placement}

Sob a descrição da regra, uma linha informa:

- “**Discord, regra ‘Mensagens’**”: o Discord a aplica.
- “**RaidProtect**”: o RaidProtect a aplica, com o <PremiumTag />.
- “**Não aplicada**”, com o motivo: as 6 regras do Discord estão cheias, há exceções demais, ou um padrão que o Discord não sabe ler.

Quando as 6 regras do Discord estão cheias, as vagas vão para as regras mais antigas. Sem Premium, a lista avisa: desative uma regra que pode esperar, e a vaga dela passa para a seguinte ao salvar.

### Regras aplicadas pelo RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Uma regra que não cabe no Discord é aplicada pelo RaidProtect, com as mesmas palavras, as mesmas exceções e a mesma sanção. É o caso quando:

- as 6 regras de palavras do Discord estão cheias;
- a regra isenta mais de 20 cargos;
- o Discord não sabe ler o padrão dela;
- uma [regra de perfil](#profile-raidprotect) tem exceções próprias, ou a regra de perfil do servidor pertence a um administrador ou a outro bot.

O Discord bloqueia uma mensagem antes do envio. Já o RaidProtect a exclui logo depois, e verifica também as mensagens editadas. Os membros que têm a permissão **Administrador** ou **Gerenciar servidor** nunca são alvo, assim como no Discord.

“**Orçamento de execução**”, no alto da lista, mostra a parte já usada por essas regras. Uma regra que o fizesse estourar é recusada: alivie-a ou desative outra. Se uma regra ficar pesada demais para verificar, o RaidProtect a desliga e a tela dela avisa: modifique o padrão para reativá-la.

Se o servidor perder o Premium, essas regras são mantidas, mas deixam de ser aplicadas.

</PremiumCard>

### Verificações antes de salvar {#rules-checks}

Antes de salvar, o RaidProtect testa cada regra:

- **Nos seus exemplos**, a cada modificação: ela deve bloquear as mensagens a bloquear e deixar passar as outras.
- **Em mensagens e apelidos comuns**, em vários idiomas. Se ela bloqueasse uma parte notável deles, o RaidProtect avisa com exemplos e recusa salvá-la acima de um limite.
- **Diante das outras regras**: uma regra que bloquearia todas as mensagens, ou que já existe em duplicata, é recusada.

Uma regra a corrigir impede o salvamento: a tela diz qual e por quê.

### Salvar {#rules-save}

As suas alterações ficam pendentes até você clicar em “**Salvar**”: elas seguem então para o Discord de uma vez. “**Descartar as alterações**” volta à última versão salva. A tela do Automod lembra as alterações não salvas, com quem as fez.

:::warning
O RaidProtect precisa da permissão **Gerenciar servidor** para criar as regras do AutoMod dele, e de **Colocar membros em castigo** para aplicar os timeouts.
:::

### Regras de outros administradores {#rules-adopt}

O RaidProtect não modifica as regras de palavras criadas por um administrador ou por outro bot. Elas aparecem em “**Regras de outros administradores**”.

Escolha uma em “**Adotar uma regra…**” para gerenciá-la a partir do RaidProtect: ela vira uma única regra, com as palavras, regex, exceções e mensagem dela, e a original é excluída depois que as regras do RaidProtect são criadas.

Se uma regra adotada não encontra vaga no Discord, a tela avisa que a original será excluída sem ser substituída: abra espaço para ela, ou retire-a para manter a original.

## <BotIcon name="Invite" />Outros servidores {#servers}

O filtro **Outros servidores** controla o que direciona para outros servidores Discord: os **convites**, as **mensagens encaminhadas**, os **links de canal** e os **links de evento**, bem como as **tags de servidor** exibidas pelos seus membros. Ele bloqueia a divulgação não autorizada e os servidores concorrentes ou maliciosos, sem afetar seus parceiros.

### Como funciona? {#servers-working}

Três comportamentos são configurados separadamente:

| Comportamento | O que acontece se for recusado |
|---|---|
| **Convite** | A mensagem que contém o convite é apagada. |
| **Mensagem encaminhada ou link de canal** | A mensagem encaminhada desse servidor, ou que contém um link para um de seus canais ou de seus eventos, é excluída. |
| **Tag de servidor exibida** | O membro é colocado em **quarentena** com o [cargo Jail](./sanctions.mdx#jail). Ela é removida assim que ele retira a tag. |

Cada um segue um destes modos:

| Modo | Efeito |
|---|---|
| “**Desativado**” | Nada é filtrado. |
| “**Lista de bloqueio**” | Os servidores da lista são recusados, os outros passam. |
| “**Lista de permissão**” | Só os servidores da lista passam, todos os outros são recusados. |
| “**Todos recusados**”, só para convites | O Discord recusa todo convite antes do envio, sem considerar as suas listas. É a [regra pronta](#rules-catalog) “**Convites**”. |

**O que é lido.** Os links de convite `ptb.` e `canary.` também contam. Os convites escondidos em um embed, um componente ou uma mensagem encaminhada são lidos, assim como as mensagens editadas depois.

**O que sempre passa.** O seu próprio servidor, por qualquer um dos convites dele, e os convites e tags dos servidores do RaidProtect. A sua equipe (permissões **Gerenciar servidor** ou **Gerenciar mensagens**) nunca é alvo.

### Configuração {#servers-config}

<SettingsPath to={['Proteção', 'Automod', 'Outros servidores']} />

Ative o filtro com o interruptor no canto superior direito e depois escolha um modo para cada comportamento.

<Settings start="serverRefs" />

:::tip
Para permitir apenas os convites dos seus parceiros, defina “**Convite**” como “**Lista de permissão**” e adicione seus parceiros à lista de permissão. Uma lista de permissão vazia recusa todos os convites para outros servidores.
:::

### Listas de servidores {#servers-lists}

<SettingsPath to={['Proteção', 'Automod', 'Outros servidores', 'Listas']} />

Esta tela reúne, de cima para baixo, a lista de bloqueio e os dois [interruptores](#servers-switches) dela, a lista de permissão e os dois interruptores dela, e depois os [convites de amizade e de grupo](#servers-private). Cada lista tem o seu seletor, “**Lista de bloqueio**” e “**Lista de permissão**”, com o número de servidores que ela contém.

1. No seletor da lista, escolha “**Adicionar servidores**”.
2. Cole um ou mais convites ainda válidos (por ex. `discord.gg/exemplo`), separados por vírgulas, espaços ou quebras de linha.

O RaidProtect lê neles o nome e o ID de cada servidor. Um ID sozinho não é aceito. Um convite inválido ou expirado é sinalizado sem bloquear os outros. Um servidor já presente na outra lista muda de lista.

Para remover servidores, selecione-os no seletor da lista deles.

**Limites:** 25 servidores por lista, 50 por lista com o <PremiumTag />. Um segundo seletor mostra o restante da lista além de 25 servidores. Sem Premium, ele fica esmaecido e anuncia as 25 vagas a mais. Um servidor que volta ao plano gratuito mantém as entradas.

#### Interruptores das listas {#servers-switches}

Quatro interruptores complementam as listas sem ocupar vaga. Cada um se lê como uma entrada da sua lista: “**Incluir**” a adiciona, “**Remover**” a tira.

| Interruptor | Lista | Efeito sobre os convites |
|---|---|---|
| “**Servidores 18+**” | Bloqueio | Recusa os que levam a um servidor que o Discord marca como 18+. |
| “**Servidores com menos de 1.000 membros**” | Bloqueio | Recusa os que levam a servidores pequenos. |
| “**Servidores verificados**” | Permissão | Aceita os que levam a um servidor verificado pelo Discord (marcas, editoras, criadores) e aos servidores oficiais do Discord, como o Discord Town Hall e o Discord Developers. |
| “**Servidores com mais de 10.000 membros**” | Permissão | Aceita os que levam a servidores grandes. |

Os interruptores da lista de bloqueio só servem se “**Convite**” estiver em lista de bloqueio, e os da lista de permissão só se estiver em lista de permissão. Um interruptor sem efeito avisa isso sob o nome dele.

As mensagens encaminhadas, links de canal e tags só carregam o ID do servidor: os limites de membros e o 18+ não os afetam. Os servidores verificados, por sua vez, valem também para os outros comportamentos configurados em lista de permissão.

Com o <PremiumTag />, os dois limites de membros são personalizáveis: o botão “**Configurar**” substitui “**Incluir**” e abre uma janela onde você marca o interruptor e digita o número de membros (até 1.000.000). Se ficar vazio, o limite volta ao valor padrão, 1.000 para os servidores pequenos e 10.000 para os grandes.

#### Convites de amizade e de grupo <span className="badge-premium">Premium</span> {#servers-private}

Um convite de amizade ou de grupo privado não leva a nenhum servidor. No fim da tela das listas, o seletor “**Convites de amizade e de grupo**” define o destino deles à parte, desde que o modo “**Convite**” não esteja em “**Desativado**”:

- “**Seguir a lista**” *(padrão)*: eles passam com a lista de bloqueio e são excluídos com a lista de permissão.
- “**Sempre permitidos**”: aceitos, qualquer que seja a lista.
- “**Sempre removidos**”: excluídos, qualquer que seja a lista.

Sem Premium, eles sempre seguem a lista.

### Sanção {#servers-sanction}

Cada mensagem recusada é excluída. Em “**Sanção das mensagens apagadas**”, escolha também uma sanção para o autor, ou “**Apenas apagar a mensagem**”. Para um timeout, um jail ou um banimento, escolha também sua duração.

A sanção se aplica no máximo uma vez por minuto e por membro: um membro que cola vários convites em sequência é sancionado apenas uma vez.

Se o [AutoMod do Discord](./anti-spam.mdx#automod) já bloqueou a mensagem, não há nada a excluir: só aplicamos a nossa sanção se ela for mais pesada que a do Discord.

### Exceções {#servers-ignored}

A tela “**Exceções**” reúne o que o filtro sempre deixa passar, no máximo 25 em cada seletor. As mensagens envolvidas não são apagadas nem sancionadas:

- “**Canais e categorias ignorados**”: todas as mensagens desses canais, dos tópicos deles e dos canais dessas categorias. Por exemplo, o seu canal de parcerias. Canais de anúncios e fóruns também podem ser escolhidos.
- “**Cargos ignorados**”: todas as mensagens de um membro que tem um desses cargos.
- “**Membros ignorados**”: todas as mensagens desses membros. Útil para um membro da sua equipe que posta os convites dos seus parceiros sem ter a permissão Gerenciar mensagens.

O controle da **tag de servidor** exibida continua ativo nos canais ignorados: ele visa o membro, não o canal onde ele escreve.

### Logs {#servers-logs}

Cada sanção e cada quarentena são registradas nos seus [logs de moderação](./moderation.mdx#logs), com o servidor e o canal envolvidos. Uma mensagem apagada sem sanção (“**Apenas apagar a mensagem**”) também é registrada.

As sanções aparecem no [histórico de sanções](./sanctions.mdx), com um destes motivos:

- “Convite para um servidor recusado”;
- “Convite de amizade ou de grupo recusado” <PremiumTag />;
- “Mensagem encaminhada ou link de canal de um servidor recusado”;
- “Tag de um servidor recusado”.

## <BotIcon name="User" />Perfis dos membros {#profile}

As regras de **Perfis dos membros** identificam os nomes problemáticos: símbolos para subir ao topo da lista de membros, letras estilizadas, outros alfabetos, ou palavras e regex à sua escolha.

O membro é **colocado em quarentena pelo Discord**: enquanto o nome dele corresponder, ele não pode mais escrever, reagir nem entrar em um canal de voz. A quarentena é levantada assim que ele muda de nome.

O Discord só aceita **uma regra de perfil por servidor**, com no máximo 10 regex e 1.000 palavras. O RaidProtect guarda nela todas as suas regras de perfil, até **10 regras**: “**Regra de perfil do Discord**” mostra a vaga usada. Com o <PremiumTag />, o RaidProtect [aplica ele mesmo](#profile-raidprotect) as que não cabem lá.

<SettingsPath to={['Proteção', 'Automod', 'Perfis dos membros']} />

<Settings start="profileRules" />

### Adicionar uma regra {#profile-add}

Escolha o tipo de regra no menu “**Adicionar uma regra…**”:

| Tipo | O que a regra aponta |
| --- | --- |
| **Lista de palavras** | Os nomes que contêm uma das palavras. Mesmos limites e mesmos curingas que para as [mensagens](#rules-add). |
| **Regex** | Os nomes nos quais uma das regex encontra um trecho. No máximo 10, no dialeto do Discord. |
| **Hoisting** | Os nomes que começam com um símbolo (`!`, `.`, `(`…) para subir ao topo da lista de membros. |
| **Caracteres especiais no nome** | Os nomes em letras estilizadas (𝓐, Ⓐ, Ａ, ᴀ), que escapam da busca e dos filtros. |
| **Alfabetos permitidos no nome** | Os nomes escritos em um alfabeto diferente dos escolhidos (latino, cirílico, grego, hebraico, árabe, coreano, japonês, chinês, tailandês, indiano). Números, pontuação e emojis sempre passam. |

As três últimas são regras prontas, mantidas pelo RaidProtect como as das [mensagens](#rules-catalog).

### Cargos isentos e cargo de renomeação {#profile-common}

Duas configurações valem para todas as suas regras de perfil. Elas se escolhem no alto da tela “**Perfis dos membros**”:

| Configuração | Efeito |
| --- | --- |
| “**Cargos isentos**” | Os membros deles nunca são colocados em quarentena por causa do nome. No máximo 20 cargos. |
| “**Cargo de renomeação**” | Dado aos membros colocados em quarentena e retirado assim que o nome é corrigido. Com a permissão **Alterar apelido**, eles podem corrigir o nome sozinhos. “**Criar um para mim**” cria um cargo que só tem essa permissão. |

:::warning
Para dar o cargo de renomeação, o RaidProtect precisa da permissão **Gerenciar cargos**, e o cargo dele deve ficar acima do cargo de renomeação. Um cargo que tem permissões de moderação, ou gerenciado por uma integração, nunca é dado. A tela avisa se houver um problema.
:::

### Configurações de uma regra {#profile-settings}

Clique em uma regra em “**Editar uma regra…**” para configurar o nome, o motivo, as palavras permitidas e, para uma regra de palavras ou de regex, os exemplos.

Uma regra de palavras ou de regex também pode aplicar uma “**Sanção adicional**” além da quarentena, com o motivo como justificativa. “**Nenhuma, só a quarentena**” não sanciona. As regras prontas colocam em quarentena, sem sanção.

As regras de perfil passam pelas mesmas [verificações](#rules-checks) e pelo mesmo [salvamento](#rules-save) que as regras sobre as mensagens.

### Renomeação automática <span className="badge-premium">Premium</span> {#profile-rename}

Com o <PremiumTag />, o RaidProtect pode corrigir ele mesmo o apelido de um membro em quarentena, o que levanta a quarentena. O interruptor “**Renomeação automática**” fica na tela de cada uma das três regras prontas:

| Regra | O que o RaidProtect faz |
| --- | --- |
| **Hoisting** | Remove os símbolos do início do apelido. |
| **Caracteres especiais no nome** | Troca as letras estilizadas por letras comuns. |
| **Alfabetos permitidos no nome** | Remove as letras dos outros alfabetos, ou adota outro nome do membro (o nome de exibição ou o nome de usuário). |

Um membro só é renomeado depois de colocado em quarentena pela regra. Se nenhum nome correto for encontrado, ele recebe o [cargo de renomeação](#profile-common) no lugar.

:::warning
O RaidProtect precisa da permissão **Gerenciar apelidos** para renomear um membro. Sem ela, a renomeação fica em pausa e a tela avisa.
:::

### Regras de perfil aplicadas pelo RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Com o <PremiumTag />, uma regra de perfil pode ter cargos isentos próprios, além dos de todas as regras: clique em “**Editar**” ao lado de “**Palavras permitidas & Exceções**”, na tela da regra. O Discord não sabe fazer isso, então o RaidProtect aplica essa regra ele mesmo, como as que não cabem na regra de perfil do Discord.

O nome dos membros é verificado quando eles chegam e a cada mudança. Um nome recusado coloca o membro em quarentena com o [cargo Jail](./sanctions.mdx#jail), que é levantada assim que o nome deixa de causar problema. Sem cargo Jail configurado, essas regras não colocam ninguém em quarentena: a tela avisa.

### Regra de perfil de um administrador {#profile-adopt}

Se um administrador ou outro bot já criou a regra de perfil do servidor, ela ocupa a única vaga: as suas regras não entram enquanto ela existir. Com o <PremiumTag />, [o RaidProtect as aplica](#profile-raidprotect) mesmo assim.

Para assumi-la, escolha-a em “**Adotar a regra…**”:

- as palavras e regex dela viram as suas regras;
- os cargos isentos dela viram os de todas as suas regras de perfil;
- a original é excluída ao salvar, logo antes da criação da regra do RaidProtect.

## <BotIcon name="Discord" />Filtros do Discord {#discord}

Os **Filtros do Discord** são os três filtros do AutoMod do Discord, ajustados a partir do RaidProtect. O próprio Discord os aplica: a mensagem é bloqueada antes de ser enviada, e ninguém a vê.

- **Spam de menções**: bloqueia uma mensagem que menciona membros e cargos demais ao mesmo tempo.
- **Spam**: bloqueia as mensagens que o Discord reconhece como spam. Só o Discord decide o que é spam.
- **Palavras sinalizadas**: bloqueia as palavras das listas que o Discord mantém atualizadas.

<SettingsPath to={['Proteção', 'Automod', 'Filtros do Discord']} />

Escolha um filtro e ative-o com o interruptor dele. Um filtro nunca configurado começa desativado. O RaidProtect precisa da permissão **Gerenciar servidor** para criar e modificar as regras do AutoMod do Discord.

### Spam de menções {#discord-mentions}

- “**Menções por mensagem**”: escolha 5, 10, 15, 20, 30 ou 50 menções por mensagem, no máximo (20 por padrão), ou clique em “**Personalizado**” para qualquer número de 1 a 50. Cada membro e cada cargo contam uma vez.
- “**Detecção de raids de menções**”: o Discord também detecta as menções enviadas em rajada ao longo de várias mensagens. Ela vem ativada por padrão.

### Palavras sinalizadas {#discord-words}

- “**Listas do Discord**”: marque as listas a bloquear, “**Palavrões**”, “**Conteúdo sexual**” e “**Insultos e ofensas**”. As duas últimas vêm marcadas por padrão.
- “**Palavras permitidas**”: palavras nunca bloqueadas, mesmo estando em uma lista. Uma palavra por linha ou separadas por vírgulas, no máximo 60 caracteres por palavra e 1.000 palavras. Os curingas `*` do Discord são aceitos.
- “**Palavras mais bloqueadas**” <PremiumTag />: as 20 palavras das listas do Discord que mais bloquearam mensagens nos últimos 30 dias. Escolha-as em “**Permitir**” para adicioná-las às suas palavras permitidas. O RaidProtect guarda só a palavra, nunca a mensagem.

#### Palavras permitidas pelo RaidProtect {#discord-allowed-words}

As listas do Discord bloqueiam certas palavras por engano no idioma do servidor. A opção “**Palavras permitidas pelo RaidProtect**” as deixa passar: em francês, uma lista autoriza “retard” e todas as formas dela. Marque-a na janela das palavras permitidas.

O RaidProtect mantém essas listas atualizadas: elas seguem a última versão com o <PremiumTag />, ou quando você clica em “**Atualizar as regras**” sem Premium.

### Configurações comuns {#discord-common}

Cada filtro tem suas próprias configurações:

| Configuração | Efeito |
|---|---|
| “**Exceções**” | Os cargos (no máximo 20) e os canais ou categorias (no máximo 25) que o filtro deixa passar. Uma categoria cobre todos os seus canais. O Discord não permite isentar um membro isolado. |
| “**Mensagem ao autor**” | A mensagem que o Discord exibe ao autor da mensagem bloqueada. Deixe vazio para não exibir nenhuma. |
| “**Canal do alerta**” | O canal onde o Discord publica um alerta com a mensagem bloqueada. Sem canal, não há alerta. |
| “**Sanção**” | A sanção do RaidProtect aplicada quando o Discord bloqueia uma mensagem: aviso, timeout (10 minutos por padrão), jail, expulsão, softban ou banimento. “**Nenhuma, só a mensagem bloqueada**” não sanciona. |

As alterações vão para o Discord quando você salva.

### Regras já criadas no Discord {#discord-existing}

O Discord só aceita um filtro de cada tipo por servidor. Se você já ajustou um nas configurações do servidor, o RaidProtect o retoma com seus ajustes e seu nome: ele o modifica, nunca o substitui.

## Perguntas frequentes {#faq}

### Como bloquear links no meu servidor Discord?

Em `/settings` > Proteção > Automod > Links, ative “**Bloquear links**”, adicione os seus [domínios permitidos](#links-domains) e salve. Para deixar os links passarem e apagar só os perigosos, prefira ativar a [análise de links](#links-scan).

### Como proibir palavras no Discord?

Em `/settings` > Proteção > Automod > Mensagens, adicione uma regra “**Lista de palavras**”, escreva uma palavra por linha e salve. O Discord bloqueia então a mensagem antes do envio. Para insultos e conteúdo sexual, você também pode ativar as listas prontas do Discord nas [Palavras sinalizadas](#discord-words).

### Como bloquear convites para outros servidores Discord?

Ative o filtro [Outros servidores](#servers) e defina “**Convite**” como “**Todos recusados**”: o Discord recusa então todo convite antes do envio. Para deixar certos servidores passarem, escolha “**Lista de permissão**” e adicione-os à lista.

### Qual a diferença entre o AutoMod do Discord e o Automod do RaidProtect?

O AutoMod do Discord é integrado ao Discord e bloqueia uma mensagem antes do envio. O Automod do RaidProtect configura esses filtros por você e acrescenta os seus: imagens de golpe, extensões de arquivos, análise de links e triagem de convites. O RaidProtect apaga então a mensagem logo depois do envio.

### Por que o AutoMod não bloqueia uma mensagem?

O Discord nunca mira os membros que têm a permissão Administrador ou Gerenciar servidor: teste com uma conta sem essas permissões. Verifique depois se você clicou em “**Salvar**”, se o cargo ou o canal não está nas exceções, e se a regra não está marcada como “[**Não aplicada**](#rules-placement)”.

### O Automod do RaidProtect é gratuito?

Sim, todos os filtros são usados gratuitamente. O [Premium](/premium) acrescenta sobretudo limites mais altos (domínios, servidores, regras por canal), outros tipos de links a apagar, a renomeação automática e as regras que não cabem no Discord.

### Os meus parceiros ainda podem compartilhar o convite deles?

Sim. Adicione-os à lista de permissão do filtro Outros servidores, ou deixe-os fora da lista de bloqueio. Você também pode [ignorar o canal](#servers-ignored) onde publica as suas parcerias.

### O que acontece quando um membro retira a tag recusada?

Sua quarentena é removida automaticamente.

### Os moderadores são filtrados?

Não. Os membros que têm a permissão Gerenciar servidor ou Gerenciar mensagens nunca são visados pelo filtro Outros servidores.
