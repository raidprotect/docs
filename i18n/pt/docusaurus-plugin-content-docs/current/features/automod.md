---
title: Automod
description: "O Automod do RaidProtect ajusta o AutoMod do Discord (spam de menções, spam, palavras sinalizadas, suas próprias palavras, regex, regras prontas, nomes dos membros), analisa os links e remove automaticamente as imagens de golpe, os arquivos de extensões recusadas e as referências a outros servidores Discord: convites, mensagens encaminhadas, links de canal ou de evento e tags de servidor."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

O **Automod** do RaidProtect reúne os filtros que removem automaticamente um conteúdo indesejado assim que ele é postado. Cada filtro tem sua própria sanção para o autor da mensagem.

Os filtros aparecem na ordem Imagens, Arquivos, Links, Mensagens, Outros servidores, Perfis dos membros e depois Filtros do Discord.

Para abri-lo:

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Proteção**”.
3. Clique em “**Configurar**” ao lado de “**Automod**”.

<Settings start="automod" />

:::tip
Enquanto um filtro está desativado, o fim da tela dele lembra isso: “**O filtro está desativado**: as regras acima não se aplicam”, com um botão “**Ativar**”.
:::

## 🖼️ Imagens de golpe {#images}

O filtro **Imagens** exclui as imagens de golpe conhecidas (golpes de cripto, falsos giveaways, falsas promoções de cassinos) e sanciona seu autor. Ele está **ativo por padrão**, sem nada a configurar.

Todos os detalhes, a sanção e o catálogo de imagens estão na página [Imagens de golpe](./scam-images.md).

## 📎 Extensões de arquivos {#files}

O filtro **Extensões de arquivos** exclui os arquivos cuja extensão é recusada. Você pode bloquear certas extensões (lista de bloqueio) ou permitir apenas algumas (lista de permissão), em todo o servidor ou canal por canal. Sua equipe (permissões **Gerenciar servidor** ou **Gerenciar mensagens**) nunca é visada.

Os arquivos de uma mensagem encaminhada também contam, e uma thread segue as regras do seu canal.

### Configuração {#files-config}

1. No Automod, clique em “**Configurar**” ao lado de “**Arquivos**” (o filtro Extensões de arquivos).
2. Ative o filtro com o interruptor no canto superior direito.
3. Em “**Todo o servidor**”, escolha um modo: “**Desativado**”, “**Lista de bloqueio**” ou “**Lista de permissão**”.
4. Marque **grupos** (Executáveis, Imagens, Vídeos, Áudio, Arquivos compactados, Documentos) e/ou digite outras extensões separadas por vírgulas, por exemplo `exe, msi`. O ponto é opcional. Uma regra aceita no máximo 50 extensões livres, além dos grupos.

<Settings start="files" />

:::warning
Uma lista de permissão sem extensão não aceita nenhum arquivo: todo arquivo enviado é excluído.
:::

### Regras por canal e por categoria {#files-channels}

No seletor “**Adicionar, editar ou remover um canal**”, escolha “**Adicionar um canal**” para dar uma regra a um canal, uma thread ou uma categoria, ou um canal já configurado para mudar a regra dele. Para remover uma regra, escolha o modo “**Excluir**”. Uma regra de categoria vale para todos os seus canais.

As regras se somam, exceto para uma extensão citada por várias regras: a regra **mais específica** decide (canal, depois categoria, depois servidor). Por exemplo, um `.exe` permitido em um canal passa apesar da lista de bloqueio do servidor. Uma extensão que nenhuma regra cita passa por todas as regras.

| | Gratuito | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Regras por canal** | 1 (o primeiro canal configurado) | 20 canais ou categorias |
| **Regra de categoria** | Não | Sim |

Sem Premium, as regras excedentes são mantidas, mas inativas.

### Arquivos corrompidos {#files-disguised}

Um arquivo renomeado para se passar por uma imagem ou um vídeo (um `.exe` renomeado como `.png`) é reconhecido: o Discord não consegue lê-lo como uma imagem de verdade. Uma lista de permissão sempre o recusa. A opção “**Sempre recusar os arquivos corrompidos**” também o exclui em todos os canais, mesmo sem lista de permissão.

### Sanção {#files-sanction}

Cada arquivo recusado é excluído com sua mensagem. Em “**Sanção das mensagens apagadas**”, escolha também uma sanção para o autor, ou “**Apenas apagar a mensagem**”. A sanção se aplica no máximo uma vez por minuto e por membro.

Cada mensagem excluída é registrada nos seus [logs de moderação](./moderation.mdx#logs), com o arquivo, o canal e a extensão envolvidos. As sanções aparecem no [histórico de sanções](./sanctions.mdx) com o motivo “Arquivo de uma extensão recusada”.

### Exceções {#files-ignored}

No fim da tela, clique em “**Editar**” ao lado de “**Exceções**” para escolher os cargos e os membros cujos arquivos sempre passam, no máximo 25 em cada seletor. Para um canal, prefira dar a ele [sua própria regra](#files-channels).

## 🌐 Links {#links}

A tela **Links** reúne tudo sobre os links postados nas mensagens: bloqueá-los, analisá-los, filtrar os convites, e uma única lista de domínios permitidos.

Há duas formas de fazer isso:

- **[Bloquear links](#links-block)**: todos os links são recusados, exceto os que você permitir.
- **[Analisar os links](#links-scan)**: os links passam, e o RaidProtect apaga apenas os que são um problema.

Você pode ativar as duas: a análise verifica então o que o bloqueio deixa passar (cargos e canais isentos, domínios permitidos).

Para abri-la, clique em “**Configurar**” ao lado de “**Links**” no Automod.

<Settings start="links" />

### Bloquear links {#links-block}

O Discord recusa qualquer mensagem que contenha um link, antes do envio, exceto para os seus [domínios permitidos](#links-domains). É a [regra pronta](#rules-catalog) “**Links**” das Mensagens: ela tem as mesmas configurações (exceções, mensagem ao autor, sanção) e segue para o Discord quando você clica em “**Salvar**”.

Um GIF do seletor do Discord conta como um link. Adicione `tenor.com` aos domínios permitidos para deixar os GIFs passarem.

### Análise de links {#links-scan}

O RaidProtect segue cada link postado até o destino, mesmo encurtado ou escrito sem `https://`, e o compara com listas de sites maliciosos. As mensagens editadas também são verificadas. A análise vem desativada por padrão:

1. Na tela Links, clique em “**Configurar**” ao lado de “**Análise de links**”.
2. Ative-a com o interruptor no canto superior direito.
3. Em “**Links apagados**”, marque o que o RaidProtect apaga.
4. Em “**Ação**”, escolha o que acontece em seguida.

<Settings start="linkScan" />

| Tipo de link | O que ele contém | No início |
| --- | --- | --- |
| **Links perigosos** | Phishing, golpes, vírus ou IP loggers, que registram o endereço IP dos membros. | Apagados |
| **Links suspeitos** | Imitam um site conhecido ou redirecionam de forma anormal. Sem provas: o site pode ser legítimo. | Sinalizados |
| **Sites adultos** | Pornografia e erotismo. | Passam |
| **Sites chocantes (gore)** | Violência real, ferimentos. | Passam |
| **Jogos de azar** <span className="badge-premium">Premium</span> | Cassinos e apostas online. | Passam |
| **Sites de relacionamento** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic e outros sites de relacionamento. | Passam |
| **Pirataria** <span className="badge-premium">Premium</span> | Filmes, séries, jogos e programas compartilhados ilegalmente. | Passam |
| **Links encurtados e redirecionamentos** <span className="badge-premium">Premium</span> | bit.ly e similares, ou link que leva a outro site. | Passam |

Um link perigoso ou suspeito que você desmarcar continua sendo sinalizado à sua equipe. Os sites adultos e os sites chocantes continuam permitidos nos canais 18+. Um link encurtado é sempre seguido: se levar a um site perigoso, é tratado como um link perigoso, sem Premium.

### Ação {#links-action}

A ação vale para todos os links marcados:

- “**Apenas apagar a mensagem**”: a mensagem desaparece, sem sanção.
- “**Apagar e enviar um alerta**”: a mensagem desaparece, e sua equipe escolhe a sanção pelo [alerta](#links-alerts).
- **Uma sanção**: a mensagem desaparece e o autor é punido automaticamente, com a duração que você escolher. Um membro recebe no máximo uma sanção por minuto.

O autor de uma mensagem apagada é avisado no canal por uma mensagem curta, apagada após 8 segundos. Você pode desativar esse aviso em “**Alertas**”.

### Alertas {#links-alerts}

Cada alerta é uma [denúncia](./reports.md): ele mostra o link, o endereço para onde ele leva e o motivo. Sua equipe o assume, escolhe uma sanção, apaga a mensagem com “**Apagar a mensagem**” ou deixa o site passar no futuro com “**Permitir este domínio**”.

Apagar a mensagem exige a permissão **Gerenciar mensagens**; permitir um domínio exige **Gerenciar servidor**.

Os alertas chegam ao seu [canal de denúncias](./reports.md#config-channel), ou aos seus logs de moderação se você não tiver um. Clique em “**Editar**” ao lado de “**Alertas**” para escolher outro canal, o cargo a mencionar, ou não mencionar ninguém. No máximo uma menção é enviada a cada 5 minutos.

### Domínios permitidos {#links-domains}

Uma única lista vale para o bloqueio e para a análise, subdomínios incluídos. Escreva os domínios como `exemplo.com`, um por linha ou separados por vírgulas. Cada alteração se aplica na hora.

Um domínio permitido nunca é apagado pela análise. Se ele estiver em uma lista de sites maliciosos, você recebe um alerta. Se ele redirecionar para outro site, é o destino que é verificado.

**Limites:** 25 domínios, 100 com o [Premium](/pt/premium).

### Convites {#links-invites}

Os convites do Discord são configurados em [Outros servidores](#servers), e a tela Links lembra o que acontece com eles. Quando “**Bloquear links**” está ativo:

- se Outros servidores os filtra com uma lista, o bloqueio os deixa passar e as suas listas decidem;
- caso contrário, eles são bloqueados como os outros links.

A opção “**Bloquear também os convites**”, na regra Links, recusa todos eles, até os que as suas listas aceitam.

### Testar um link {#links-test}

Na parte de baixo da tela da análise, clique em “**Testar um link**” e cole o endereço: o RaidProtect o segue e diz o que faria com ele, sem apagar nada.

### Exceções {#links-ignored}

Por padrão, a análise não verifica nem a sua equipe (permissões **Gerenciar servidor** ou **Gerenciar mensagens**) nem os bots. Em “**Exceções**”, você pode incluí-los, exceto o dono do servidor, e escolher canais, cargos e membros cujos links sempre passam. Um bot nunca é punido, só a mensagem dele é apagada.

### Configurações avançadas <span className="badge-premium">Premium</span> {#links-advanced}

Com o [Premium](/pt/premium), cada tipo de link tem sua própria ação: sinalizar, apagar, apagar e alertar, ou apagar e punir. Você também escolhe os temas permitidos nos canais 18+.

## ✉️ Mensagens {#rules}

As regras de **Mensagens** bloqueiam palavras, regex ou as [regras prontas](#rules-catalog) do RaidProtect nas mensagens. Assim como os [Filtros do Discord](#discord), elas passam pelo AutoMod do Discord: a mensagem é bloqueada antes de ser enviada.

O Discord só aceita 6 regras de palavras por servidor. O RaidProtect organiza todas as suas regras nelas, até **25 regras**: “**Vagas no Discord**” mostra quantas das 6 estão em uso, incluindo as de outros administradores ou de outros bots. Com o [Premium](/pt/premium), o próprio RaidProtect [aplica](#rules-raidprotect) as regras que não cabem.

Para abri-las, clique em “**Configurar**” ao lado de “**Mensagens**” no Automod.

<Settings start="contentRules" />

### Adicionar uma regra {#rules-add}

Escolha o tipo de regra no menu “**Adicionar uma regra…**”:

| Tipo | O que a regra bloqueia |
| --- | --- |
| **Lista de palavras** | As mensagens que contêm uma das palavras. Uma palavra ou expressão por linha, no máximo 60 caracteres cada uma e no máximo 1.000 palavras. Os curingas do Discord são aceitos: `palavra*` bloqueia o que começa com “palavra”, `*palavra*` tudo o que a contém. |
| **Regex** | As mensagens nas quais uma das regex encontra um trecho. Uma regex por linha, no máximo 10, com no máximo 260 caracteres cada uma, no dialeto do Discord (Rust): sem asserções para frente ou para trás nem referências anteriores. Uma regex que o Discord recusaria é apontada antes de salvar, com o trecho em questão. Reservado a quem tem experiência: uma regex mal escrita bloqueia mensagens comuns. Teste-a antes no [regex101](https://regex101.com/?flavor=rust). |
| **Menções** | As menções de membros e de cargos escritas em uma mensagem: todas menos as escolhidas, ou só as escolhidas (no máximo 25 membros e 25 cargos). O ping de uma resposta sempre passa, e `@everyone` e `@here` não são afetados. |
| **Regra pronta** | Veja [Regras prontas](#rules-catalog). |

Uma regra de palavras também pode receber regex, e vice-versa: a tela dela tem uma linha “**Palavras bloqueadas**” e uma linha “**Regex**”, e ela bloqueia a mensagem assim que uma das duas encontra algo. Recomenda-se um **exemplo** de mensagem a bloquear: veja [Verificações](#rules-checks).

Um servidor tem no máximo 25 regras sobre as mensagens. Para adicionar uma além disso, exclua outra.

### Regras prontas {#rules-catalog}

O RaidProtect escreve e mantém estas regras para você:

| Regra | O que ela bloqueia |
| --- | --- |
| **Emojis nativos** | Os emojis Unicode (😀, 🎉…), bandeiras incluídas. Os emojis personalizados dos servidores passam, assim como os que você adicionar em “**Emojis permitidos**”. |
| **Alfabetos permitidos** | As mensagens escritas em um alfabeto diferente dos escolhidos (latino, cirílico, grego, hebraico, árabe, coreano, japonês, chinês, tailandês, indiano). Números, pontuação e emojis sempre passam. |
| **Zalgo** | O texto sobrecarregado de acentos empilhados, que invade as mensagens vizinhas. |
| **Caracteres invisíveis** | Os espaços invisíveis usados para burlar os filtros ou enviar mensagens vazias. |
| **Links** | As mensagens que contêm um link, incluindo os links mascarados e os links escritos sem `https://` para as extensões de domínio mais usadas por golpes (`.top`, `.cfd`, `.sbs`, `.xin`…). Ela também pode ser ativada na tela [Links](#links-block) e segue os seus [domínios permitidos](#links-domains). |
| **Convites** | Todos os convites do Discord, exceto o endereço personalizado do seu servidor. Ela também é ativada com o modo “**Todos recusados**” de [Outros servidores](#servers-working). |
| **Formatação** | A formatação escolhida: títulos grandes, texto pequeno, citações, listas, blocos de código, spoilers, links mascarados. |

Quando uma regra tem uma nova versão, a linha “**Versão**” dela avisa. Sem Premium, clique em “**Atualizar**”. Com o [Premium](/pt/premium), ela passa sozinha para a versão mais recente.

### Configurações de uma regra {#rules-settings}

Clique em uma regra em “**Editar uma regra…**” para ajustar:

| Configuração | Efeito |
| --- | --- |
| “**Palavras permitidas & Exceções**” | As palavras permitidas nunca acionam a regra, mesmo que contenham uma palavra bloqueada: no máximo 100, com no máximo 60 caracteres cada uma, curingas `*` aceitos. As regras Zalgo, Caracteres invisíveis e Formatação não têm palavras permitidas. As exceções são os cargos e os canais ou categorias (no máximo 25 de cada) cujas mensagens passam. Uma categoria cobre todos os seus canais. O Discord aceita 20 cargos por regra: acima disso, a regra precisa ser [aplicada pelo RaidProtect](#rules-raidprotect). Não é possível isentar um membro isolado. |
| “**Nome, mensagem e motivo**” | O nome da regra, a mensagem exibida ao autor da mensagem bloqueada no lugar da do Discord, e o motivo anexado às sanções. Uma mensagem própria da regra custa a ela uma das 6 regras do Discord, compartilhada só com as regras que têm a mesma mensagem. |
| “**Sanção**” | A sanção do RaidProtect aplicada quando a regra bloqueia uma mensagem. Uma regra nova começa com um timeout de 10 minutos. “**Nenhuma, só a mensagem bloqueada**” não sanciona. Se várias regras bloqueiam a mesma mensagem, vale a sanção mais pesada. |
| “**Exemplos**” | Mensagens que a regra deve bloquear, e outras, parecidas, que ela deve deixar passar. No máximo 10 em cada lista. Quando uma mensagem que deveria passar é bloqueada, a tela cita a palavra ou a regex responsável. |

Sob a descrição da regra, uma linha diz onde ela roda: “**Discord, regra « Mensagens »**”, “**RaidProtect**” com o Premium, ou “**Não aplicada**” com o motivo (as 6 regras do Discord estão cheias, exceções demais, um padrão que o Discord não consegue ler).

Quando as 6 regras do Discord estão cheias, as vagas vão para as regras mais antigas. Sem Premium, a lista avisa: desative uma regra que pode esperar, e a vaga dela passa para a seguinte ao salvar. Se uma regra adotada não encontra vaga, a tela avisa que a original será excluída do Discord sem ser substituída: abra espaço para ela, ou retire-a para manter a original.

### Regras aplicadas pelo RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Com o [Premium](/pt/premium), uma regra que não cabe no Discord é aplicada pelo RaidProtect, com as mesmas palavras, as mesmas exceções e a mesma sanção. É o caso quando:

- as 6 regras de palavras do Discord estão cheias;
- a regra isenta mais de 20 cargos;
- o Discord não consegue ler o padrão dela;
- uma [regra de perfil](#profile-raidprotect) tem exceções próprias, ou a regra de perfil do servidor pertence a um administrador ou a outro bot.

O Discord bloqueia uma mensagem antes do envio. Já o RaidProtect a exclui logo depois, e verifica também as mensagens editadas. Os membros que têm a permissão **Administrador** ou **Gerenciar servidor** nunca são alvo, assim como no Discord.

“**Orçamento de execução**”, no topo da lista, mostra a parte já usada por essas regras. Uma regra que o faria estourar é recusada: deixe-a mais leve, ou desative outra. Se uma regra ficar pesada demais para verificar, o RaidProtect a interrompe e a tela dela avisa: modifique o padrão dela para reativá-la.

Se o servidor perder o Premium, essas regras são mantidas, mas deixam de ser aplicadas.

### Verificações antes de salvar {#rules-checks}

Antes de salvar, o RaidProtect testa cada regra:

- os exemplos dela são verificados de novo a cada modificação: ela deve bloquear as mensagens a bloquear e deixar passar as outras;
- ela é testada em mensagens e apelidos comuns, em vários idiomas. Se ela bloquearia uma parte considerável deles, o RaidProtect avisa você com exemplos, e se recusa a salvá-la acima de um limite;
- uma regra que bloquearia todas as mensagens, ou que já existe em duplicidade, é recusada.

Uma regra a corrigir impede o salvamento: a tela diz qual e por quê.

### Salvar {#rules-save}

Suas alterações ficam pendentes até você clicar em “**Salvar**”: aí elas vão para o Discord de uma só vez. “**Descartar as alterações**” volta à última versão salva. A tela do Automod lembra as alterações não salvas, com quem as fez.

:::warning
O RaidProtect precisa da permissão **Gerenciar servidor** para criar as regras do AutoMod dele, e de **Colocar membros em castigo** para aplicar os timeouts.
:::

### Regras de outros administradores {#rules-adopt}

O RaidProtect não modifica as regras de palavras criadas por um administrador ou por outro bot. Elas aparecem em “**Regras de outros administradores**”.

Escolha uma em “**Adotar uma regra…**” para gerenciá-la a partir do RaidProtect: ela se torna uma única regra, com as palavras, regex, exceções e mensagem dela, e a original é excluída assim que as regras do RaidProtect são criadas.

## 🔗 Outros servidores {#servers}

O filtro **Outros servidores** controla o que direciona para outros servidores Discord: os **convites**, as **mensagens encaminhadas**, os **links de canal** e os **links de evento**, bem como as **tags de servidor** exibidas pelos seus membros. Ele bloqueia a divulgação não autorizada e os servidores concorrentes ou maliciosos, sem afetar seus parceiros.

### Como funciona? {#servers-working}

Três comportamentos são configurados separadamente, cada um em um destes modos:

- “**Desativado**”: nada é filtrado.
- “**Lista de bloqueio**”: os servidores da lista são recusados, os outros passam.
- “**Lista de permissão**”: somente os servidores da lista passam, todos os outros são recusados.
- “**Todos recusados**”, somente para os convites: o Discord recusa qualquer convite antes do envio, sem levar em conta as suas listas. É a [regra pronta](#rules-catalog) “**Convites**”.

| Comportamento | O que acontece se for recusado |
|---|---|
| **Convite** | A mensagem que contém o convite é excluída. Os links `ptb.` e `canary.` também contam, e os convites escondidos em um embed, um componente ou uma mensagem encaminhada são lidos, assim como as mensagens editadas depois. |
| **Mensagem encaminhada ou link de canal** | A mensagem encaminhada desse servidor, ou que contém um link para um de seus canais ou de seus eventos, é excluída. |
| **Tag de servidor exibida** | O membro é colocado em **quarentena** com o [cargo Jail](./sanctions.mdx#jail). Ela é removida assim que ele retira a tag. |

Seu próprio servidor sempre passa, por qualquer um dos seus convites, e sua equipe (permissões **Gerenciar servidor** ou **Gerenciar mensagens**) nunca é visada. Os convites e tags dos servidores do RaidProtect também sempre passam.

### Configuração {#servers-config}

1. No Automod, clique em “**Configurar**” ao lado de “**Outros servidores**”.
2. Ative o filtro com o interruptor no canto superior direito e depois escolha um modo para cada comportamento.

<Settings start="serverRefs" />

#### Convites de amizade e de grupo <span className="badge-premium">Premium</span> {#servers-private}

Um convite de amizade ou de grupo privado não leva a nenhum servidor. Na parte de baixo da tela das [listas](#servers-lists), o seletor “**Convites de amizade e de grupo**” define o destino deles à parte, assim que o modo “**Convite**” não estiver em “**Desativado**”:

- “**Seguir a lista**” *(padrão)*: eles passam com a lista de bloqueio e são excluídos com a lista de permissão.
- “**Sempre permitidos**”: aceitos, qualquer que seja a lista.
- “**Sempre removidos**”: excluídos, qualquer que seja a lista.

Sem Premium, eles sempre seguem a lista.

:::tip
Se você sair da tela de um filtro que modificou sem tê-lo ativado, o RaidProtect propõe ativá-lo antes de sair (“**Deixar desativado**” vem pré-selecionado).
:::

### Sanção {#servers-sanction}

Cada mensagem recusada é excluída. Em “**Sanção das mensagens apagadas**”, escolha também uma sanção para o autor, ou “**Apenas apagar a mensagem**”. Para um timeout, um mute, um jail ou um banimento, escolha também sua duração.

A sanção se aplica no máximo uma vez por minuto e por membro: um membro que cola vários convites em sequência é sancionado apenas uma vez.

Se o [AutoMod do Discord](./anti-spam.mdx#automod) já bloqueou a mensagem, não há nada a excluir: só aplicamos a nossa sanção se ela for mais pesada que a do Discord.

### Exceções {#servers-ignored}

A tela “**Exceções**” reúne o que o filtro sempre deixa passar, no máximo 25 em cada seletor:

- “**Canais e categorias ignorados**”: por exemplo o seu canal de parcerias. Nenhuma mensagem desses canais, dos seus tópicos nem dos canais dessas categorias é excluída ou sancionada. Os canais de anúncios e os fóruns também podem ser escolhidos.
- “**Cargos ignorados**”: nenhuma mensagem de um membro que tenha um desses cargos é excluída ou sancionada.
- “**Membros ignorados**”: nenhuma mensagem desses membros é excluída ou sancionada. Prático para um membro da sua equipe que publica os convites dos seus parceiros sem ter a permissão Gerenciar mensagens.

O controle da **tag de servidor** exibida continua ativo nos canais ignorados: ele visa o membro, não o canal onde ele escreve.

### Listas de servidores {#servers-lists}

As listas têm a sua própria tela: na tela do filtro, clique em “**Configurar**” ao lado de “**Listas**”. Ela reúne, de cima para baixo, a lista de bloqueio e os seus dois interruptores, a lista de permissão e os seus dois interruptores, e depois os [convites de amizade e de grupo](#servers-private).

Cada lista tem seu seletor, “**Lista de bloqueio**” e “**Lista de permissão**”, com o número de servidores que ela contém. Um segundo seletor mostra a continuação da lista acima de 25 servidores.

1. No seletor da lista, escolha “**Adicionar servidores**”.
2. Cole um ou mais convites ainda válidos (por ex. `discord.gg/exemplo`), separados por vírgulas, espaços ou quebras de linha: o nome e o ID de cada servidor são lidos. Um ID sozinho não é aceito. Um convite inválido ou expirado é sinalizado sem bloquear os outros.

Um servidor já presente simplesmente muda de lista. Para remover servidores, selecione-os no seletor da lista deles.

**Limites:** 25 servidores por lista, 50 por lista com o [Premium](/pt/premium). Sem Premium, o segundo seletor fica desabilitado e anuncia as 25 vagas a mais; um servidor que volta ao plano gratuito mantém suas entradas.

#### Interruptores das listas {#servers-switches}

Quatro interruptores complementam as listas sem ocupar espaço nelas. Cada um funciona como uma entrada da sua lista: “**Incluir**” o adiciona, “**Remover**” o retira. Abaixo da lista de bloqueio:

- “**Servidores 18+**”: recusa os convites para um servidor que o Discord marca como 18+.
- “**Servidores com menos de 1.000 membros**”: recusa os convites para os servidores pequenos.

Abaixo da lista de permissão:

- “**Servidores verificados**”: aceita os convites para um servidor verificado pelo Discord (marcas, editoras, criadores) e os servidores oficiais do Discord, como o Discord Town Hall e o Discord Developers.
- “**Servidores com mais de 10.000 membros**”: aceita os convites para os servidores grandes.

Os interruptores da lista de bloqueio só servem se “**Convite**” estiver em lista de bloqueio, e os da lista de permissão só se ele estiver em lista de permissão (os servidores verificados também valem para os outros comportamentos definidos em lista de permissão). Um interruptor sem efeito indica isso abaixo do nome. As mensagens encaminhadas, os links de canal e as tags só trazem o ID do servidor: os limites de membros e o 18+ não se aplicam a eles. O seu servidor e os do RaidProtect sempre passam.

Com o [Premium](/pt/premium), os dois limites de membros podem ser personalizados: o botão “**Configurar**” substitui “**Incluir**” e abre uma janela onde você marca o interruptor e digita o número de membros (até 1.000.000). Se deixado vazio, o limite volta ao valor padrão, 1.000 para os servidores pequenos e 10.000 para os grandes.

:::tip
Para permitir apenas os convites dos seus parceiros, defina “**Convite**” como “**Lista de permissão**” e adicione seus parceiros à lista de permissão. Uma lista de permissão vazia recusa todos os convites para outros servidores.
:::

### Logs {#servers-logs}

Cada sanção e cada quarentena são registradas nos seus [logs de moderação](./moderation.mdx#logs), com o servidor e o canal envolvidos. Uma mensagem excluída sem sanção (“**Apenas apagar a mensagem**”) também é registrada. As sanções aparecem no [histórico de sanções](./sanctions.mdx), com os motivos “Convite para um servidor recusado”, “Convite de amizade ou de grupo recusado” (Premium), “Mensagem encaminhada ou link de canal de um servidor recusado” ou “Tag de um servidor recusada”.

## 👤 Perfis dos membros {#profile}

As regras de **Perfis dos membros** apontam os nomes que causam problemas: símbolos para subir ao topo da lista de membros, letras estilizadas, outros alfabetos, ou palavras e regex da sua escolha. O membro é **colocado em quarentena pelo Discord**: enquanto o nome dele corresponder, ele não pode mais escrever, reagir nem entrar em um canal de voz. A quarentena é retirada assim que ele muda de nome.

O Discord só aceita **uma regra de perfil por servidor**, com no máximo 10 regex e 1.000 palavras. O RaidProtect organiza nela todas as suas regras de perfil, até **10 regras**: “**Regra de perfil do Discord**” mostra o espaço usado. Com o [Premium](/pt/premium), o próprio RaidProtect [aplica](#profile-raidprotect) as que não cabem.

Para abri-las, clique em “**Configurar**” ao lado de “**Perfis dos membros**” no Automod.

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

Duas configurações valem para todas as suas regras de perfil. Elas são escolhidas no topo da tela “**Perfis dos membros**”:

| Configuração | Efeito |
| --- | --- |
| “**Cargos isentos**” | Os membros deles nunca são colocados em quarentena por causa do nome. No máximo 20 cargos. |
| “**Cargo de renomeação**” | Dado aos membros colocados em quarentena e retirado assim que o nome é corrigido. Com a permissão **Alterar apelido**, eles podem corrigir o nome sozinhos. “**Criar um para mim**” cria um cargo que só tem essa permissão. |

:::warning
Para dar o cargo de renomeação, o RaidProtect precisa da permissão **Gerenciar cargos**, e o cargo dele deve ficar acima do cargo de renomeação. Um cargo que tem permissões de moderação, ou gerenciado por uma integração, nunca é dado. A tela avisa se houver um problema.
:::

### Configurações de uma regra {#profile-settings}

Clique em uma regra em “**Editar uma regra…**” para definir o nome, o motivo, as palavras permitidas e, em uma regra de palavras ou de regex, os exemplos dela. Uma regra de palavras ou de regex também pode aplicar uma “**Sanção adicional**” à quarentena, com o motivo como justificativa. “**Nenhuma, só a quarentena**” não sanciona. As regras prontas colocam em quarentena, sem sanção.

As regras de perfil passam pelas mesmas [verificações](#rules-checks) e pelo mesmo [salvamento](#rules-save) que as regras sobre as mensagens.

### Renomeação automática <span className="badge-premium">Premium</span> {#profile-rename}

Com o [Premium](/pt/premium), o próprio RaidProtect pode corrigir o apelido de um membro colocado em quarentena, o que retira a quarentena. O interruptor “**Renomeação automática**” fica na tela de cada uma das três regras prontas:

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

Com o [Premium](/pt/premium), uma regra de perfil pode ter seus próprios cargos isentos, além dos de todas as regras: clique em “**Editar**” ao lado de “**Palavras permitidas & Exceções**”, na tela da regra. O Discord não consegue fazer isso, então o próprio RaidProtect aplica essa regra, assim como as que não cabem na regra de perfil do Discord.

O nome dos membros é verificado quando eles chegam e a cada mudança. Um nome recusado coloca o membro em quarentena com o [cargo Jail](./sanctions.mdx#jail), e ela é retirada assim que o nome deixa de causar problemas. Sem um cargo Jail configurado, essas regras não colocam ninguém em quarentena: a tela avisa.

### Regra de perfil de um administrador {#profile-adopt}

Se um administrador ou outro bot já criou a regra de perfil do servidor, ela ocupa a única vaga: as suas regras não cabem enquanto ela existir (com o Premium, [o RaidProtect as aplica](#profile-raidprotect)). Escolha-a em “**Adotar a regra…**”: as palavras e regex dela viram suas regras, os cargos isentos dela passam a ser os de todas as suas regras de perfil, e a original é excluída ao salvar, logo antes da criação da regra do RaidProtect.

## 🛡️ Filtros do Discord {#discord}

Os **Filtros do Discord** são os três filtros do AutoMod do Discord, ajustados a partir do RaidProtect. O próprio Discord os aplica: a mensagem é bloqueada antes de ser enviada, e ninguém a vê.

- **Spam de menções**: bloqueia uma mensagem que menciona membros e cargos demais ao mesmo tempo.
- **Spam**: bloqueia as mensagens que o Discord reconhece como spam. Só o Discord decide o que é spam.
- **Palavras sinalizadas**: bloqueia as palavras das listas que o Discord mantém atualizadas.

Para abri-los, clique em “**Configurar**” ao lado de “**Filtros do Discord**” no Automod e escolha um filtro. Cada filtro é ativado com seu interruptor. Um filtro nunca ajustado começa desativado.

:::warning
O RaidProtect precisa da permissão **Gerenciar servidor** para criar e modificar as regras do AutoMod do Discord.
:::

### Spam de menções {#discord-mentions}

- “**Menções por mensagem**”: escolha 5, 10, 15, 20, 30 ou 50 menções por mensagem, no máximo (20 por padrão), ou clique em “**Personalizado**” para qualquer número de 1 a 50. Cada membro e cada cargo contam uma vez.
- “**Detecção de raids de menções**”: o Discord também detecta as menções enviadas em rajada ao longo de várias mensagens. Ela vem ativada por padrão.

### Palavras sinalizadas {#discord-words}

- “**Listas do Discord**”: marque as listas a bloquear, “**Palavrões**”, “**Conteúdo sexual**” e “**Insultos e ofensas**”. As duas últimas vêm marcadas por padrão.
- “**Palavras permitidas**”: palavras nunca bloqueadas, mesmo estando em uma lista. Uma palavra por linha ou separadas por vírgulas, no máximo 60 caracteres por palavra e 1.000 palavras. Os curingas `*` do Discord são aceitos.
- “**Palavras permitidas pelo RaidProtect**”: palavras que as listas do Discord bloqueiam por engano no idioma do servidor. Para o francês, uma lista permite “retard” (que em francês significa “atraso”) e todas as suas formas. Marque-a na janela das palavras permitidas. O RaidProtect mantém essas listas em dia: elas seguem a última versão com o [Premium](/pt/premium), ou quando você clica em “**Atualizar as regras**” sem Premium.
- “**Palavras mais bloqueadas**” <span className="badge-premium">Premium</span>: as 20 palavras das listas do Discord que mais bloquearam mensagens nos últimos 30 dias. Escolha-as em “**Permitir**” para adicioná-las às suas palavras permitidas. O RaidProtect guarda só a palavra, nunca a mensagem.

### Configurações comuns {#discord-common}

Cada filtro tem suas próprias configurações:

| Configuração | Efeito |
|---|---|
| “**Exceções**” | Os cargos (no máximo 20) e os canais ou categorias (no máximo 25) que o filtro deixa passar. Uma categoria cobre todos os seus canais. O Discord não permite isentar um membro isolado. |
| “**Mensagem ao autor**” | A mensagem que o Discord exibe ao autor da mensagem bloqueada. Deixe vazio para não exibir nenhuma. |
| “**Canal do alerta**” | O canal onde o Discord publica um alerta com a mensagem bloqueada. Sem canal, não há alerta. |
| “**Sanção**” | A sanção do RaidProtect aplicada quando o Discord bloqueia uma mensagem: aviso, timeout (10 minutos por padrão), mute, jail, expulsão, softban ou banimento. “**Nenhuma, só a mensagem bloqueada**” não sanciona. |

As alterações vão para o Discord quando você salva.

### Regras já criadas no Discord {#discord-existing}

O Discord só aceita um filtro de cada tipo por servidor. Se você já ajustou um nas configurações do servidor, o RaidProtect o retoma com seus ajustes e seu nome: ele o modifica, nunca o substitui.

## Perguntas frequentes {#faq}

### Como bloquear os links no meu servidor Discord?

Em `/settings` > Proteção > Automod > Links, ative “**Bloquear links**”, adicione os seus [domínios permitidos](#links-domains) e salve. Para deixar os links passarem e apagar só os perigosos, prefira ativar a [análise de links](#links-scan).

### Meus parceiros ainda podem compartilhar seu convite?

Sim. Adicione-os à lista de permissão do filtro Outros servidores, ou deixe-os fora da lista de bloqueio. Você também pode [ignorar o canal](#servers-ignored) onde publica as suas parcerias.

### O que acontece quando um membro retira a tag recusada?

Sua quarentena é removida automaticamente.

### Os moderadores são filtrados?

Não. Os membros que têm a permissão Gerenciar servidor ou Gerenciar mensagens nunca são visados pelo filtro Outros servidores.
