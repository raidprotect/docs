---
title: "Cargo de tag do Discord: recompense quem usa a sua tag"
heading: "Cargo de tag: recompensar quem usa a sua tag"
sidebar_label: Cargo de Tag
description: "Dê automaticamente um cargo aos membros que usam a tag do seu servidor Discord, e outros cargos para quem a mantém por muito tempo."
keywords: ["tag do servidor", "tag de clã", "cargo de tag", "usar a tag", "recompensa"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Um membro que exibe [a tag do seu servidor](https://support.discord.com/hc/pt-br/articles/31444248479639-Tags-do-servidor) no perfil do Discord representa a sua comunidade. O **Cargo de Tag** do RaidProtect dá a ele um cargo automaticamente em troca. Assim você agradece aos seus membros mais fiéis e [incentiva os outros a fazer o mesmo](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Para que serve:** dar um cargo aos membros que usam a tag do servidor e retirá-lo de quem a remove.
- <BotIcon name="Settings" />**Onde configurar:** `/tagrole`, ou <SettingsPath to={['Utilitários', 'Cargo de Tag']} />

</InBrief>

## <BotIcon name="TagWhite" />Como funciona o Cargo de Tag? {#working}

Quando um membro adiciona a tag do servidor ao perfil do Discord, o RaidProtect dá a ele o cargo que você escolheu. Se ele retira a tag, o cargo é retirado.

Vemos a mudança na próxima atualização do perfil do membro: apelido, avatar, banner, cargos, tag... Um membro que já usava a tag antes da sua configuração recebe, portanto, o cargo na próxima vez que modificar o perfil.

O Cargo de Tag não tem nenhum efeito se o seu servidor ainda não tem a funcionalidade de Tag do Discord, ou se ela não está ativada.

## <BotIcon name="Settings" />Configurar o Cargo de Tag {#config}

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Utilitários**”.
3. Clique em “**Configurar**” ao lado de “**Cargo de Tag**”.
4. Selecione um cargo existente por meio do seletor ou clique em “**Criar um para mim**”: criamos um cargo `Tag` sem nenhuma permissão.

Para desativar o Cargo de Tag, clique em “**Redefinir**”. Cada mudança de configuração é registrada nos logs do seu servidor.

<Settings start="tagrole" />

### Comando /tagrole {#command}

<Command name="/tagrole" />

Ele abre diretamente a tela de configuração do Cargo de Tag, sem passar pelo `/settings`.

### Cargos recusados {#refused-roles}

O Cargo de Tag é dado automaticamente a qualquer membro: por isso recusamos os cargos que poderiam causar problemas.

- **Um cargo já usado pelo RaidProtect**: cargo de jail, cargo de mute, cargo de verificação do captcha ou cargo automático.
- **Um cargo gerenciado** por um aplicativo ou pelo boost do servidor: o Discord proíbe atribuí-lo manualmente. Crie um cargo normal no lugar.
- **Um cargo posicionado acima do cargo do RaidProtect**: arraste o cargo do RaidProtect para cima dele em **Configurações do servidor > Cargos**.
- **Um cargo posicionado acima do seu cargo mais alto** (exceto para o proprietário do servidor).
- **Um cargo com [permissões sensíveis](/learn/discord-permissions)**: Administrador, Banir, Expulsar, Gerenciar servidor, canais, mensagens, cargos, webhooks, expressões, eventos ou tópicos. O botão “**Remover essas permissões**”, abaixo do erro, as retira por você.

### Quadros de alerta {#warnings}

A tela de configuração avisa quando o Cargo de Tag não pode funcionar:

- **Permissão ausente**: o RaidProtect precisa da permissão “**Gerenciar cargos**”. Um alerta ⚠️ também é exibido ao lado de “**Cargo de Tag**” na aba Utilitários de `/settings`.
- **Tag de servidor não ativada**: seu servidor não ativou a funcionalidade [Tag do servidor](https://support.discord.com/hc/pt-br/articles/31444248479639-Tags-do-servidor), então o Cargo de Tag não tem efeito por enquanto.

Após a correção, clique em “**Atualizar**” para verificar novamente.

### Quando o Cargo de Tag é suspenso {#suspended}

Se o RaidProtect não consegue mais dar o cargo da tag (permissão “**Gerenciar cargos**” retirada, cargo colocado acima do dele ou que recebeu uma permissão de moderação), o Cargo de Tag é suspenso. A configuração é mantida, a tela e os seus logs dizem o motivo, e ele volta sozinho assim que o problema é corrigido. Se o cargo foi excluído, escolha outro.

## <BotIcon name="TrendingUp" />Níveis {#tiers}

Os níveis recompensam os membros que mantêm a tag do servidor: depois de um tempo de uso que você escolhe, eles recebem outros cargos.

Para configurá-los, use `/tagrole` (ou abra o Cargo de Tag em `/settings`) e abra a linha “**Níveis**”.

- **Cargo da tag**: o primeiro nível, dado assim que o membro exibe a tag.
- **Níveis seguintes**: adicione um cargo no seletor e escolha o tempo de uso dele com “**Editar tempos de uso**”. `0` dá o cargo assim que o membro exibe a tag. Caso contrário, escreva uma duração com as unidades `m` (minutos), `h` (horas), `d` (dias), `w` (semanas), `mo` (meses) ou `y` (ano), até 1 ano (exemplos: `1h`, `7d`, `1mo`). Retire um cargo do seletor para excluir o nível dele.
- **Níveis acumulados ou substituídos**: o membro mantém cada nível alcançado, ou só o mais alto. O cargo da tag continua com ele nos dois casos.
- **Tempo de tolerância**: se o membro recoloca a tag antes do fim desse prazo, ele mantém os cargos e a antiguidade. Caso contrário, perde todos os cargos de nível e recomeça do zero. Opções: nenhum, 30 segundos, 1, 5, 15 ou 30 minutos, 1 hora.
- **Anúncio dos níveis** <PremiumTag />: uma mensagem no canal que você escolher, que menciona o membro quando ele passa de nível. A mensagem é personalizável com variáveis como `{user.mention}`, `{role.mention}` ou `{duration}`.

| | Gratuito | <PremiumTag /> |
|---|---|---|
| Níveis, além do cargo da tag | 1 | 4 |
| Tempo de tolerância | Até 1 minuto | Até 1 hora |
| Anúncio dos níveis | Não | Sim |

Os níveis além do limite gratuito são mantidos se o servidor perder o Premium, mas deixam de se aplicar até a volta dele: a tela indica o nível afetado.

Um nível excluído continua nos membros que já o têm: retire o cargo pelo Discord, se necessário.

Um membro que já tem o cargo da tag quando você ativa os níveis recebe **30 dias de antiguidade emprestada**: ele é considerado como usando a tag há 30 dias.

A tela também avisa quando o cargo de um nível não pode ser dado: cargo **excluído** no Discord (exclua esse nível), cargo **gerenciado por um aplicativo** ou pelo boost do servidor, cargo **acima do cargo do RaidProtect**, ou permissão “**Gerenciar cargos**” ausente.

### Antiguidade de um membro {#seniority}

A antiguidade conta a partir do momento em que o RaidProtect vê o membro com a tag. Um membro que sai do servidor a perde.

O botão “**Antiguidade de um membro**” ajusta essa antiguidade à mão: escolha o membro e há quanto tempo ele exibe a tag (`0` faz recomeçar a partir de agora). Ele recebe os níveis que essa antiguidade alcança e perde os outros. O membro deve exibir a tag do servidor.

## Perguntas frequentes {#faq}

### Como dar um cargo aos membros que usam a tag do meu servidor Discord?

Use `/tagrole` e escolha um cargo existente ou clique em “**Criar um para mim**”. O RaidProtect passa então a dar esse cargo a cada membro que exibe a tag do servidor e o retira de quem a remove.

### O que acontece se um membro retira a tag?

Ele perde o cargo. Com um tempo de tolerância, ele mantém os cargos e a antiguidade se recolocar a tag antes do fim do prazo. Caso contrário, recomeça do zero.

### O Cargo de Tag é gratuito?

Sim, com 1 nível além do cargo da tag e até 1 minuto de tolerância. O [Premium](/premium) passa para 4 níveis e 1 hora, e acrescenta o anúncio dos níveis em um canal.

### Por que um membro com a tag ainda não tem o cargo?

Detectamos a tag na próxima atualização do perfil do membro. Enquanto ele não modificar nada (nome de usuário, avatar, cargos, tag…), o cargo não é atribuído. O suporte pode iniciar uma sincronização completa, se necessário.

### Por que meu cargo é recusado?

O Cargo de Tag não pode ser um cargo já usado pelo RaidProtect, um cargo gerenciado por um aplicativo, um cargo acima do RaidProtect ou de você, nem um cargo com permissões sensíveis. Abaixo do erro, o botão “**Remover essas permissões**” as retira do cargo por você: é preciso ter a permissão **Gerenciar cargos** e um cargo mais alto que esse, e você não pode retirar uma permissão que você mesmo não tem. O RaidProtect também deve poder modificar esse cargo.

### Como funcionam os níveis do Cargo de Tag?

O cargo da tag é o primeiro nível. Cada cargo seguinte é dado após um tempo de uso da tag que você escolhe, até 1 ano. Se um membro remove a tag e a recoloca antes do fim do tempo de carência, mantém os cargos e a antiguidade; caso contrário, recomeça do zero. Os servidores gratuitos têm 1 nível além do cargo da tag e 1 minuto de carência no máximo, os servidores Premium 4 níveis e 1 hora. Veja [Níveis](#tiers).

### Quem pode configurar o Cargo de Tag?

Os administradores a partir de `/settings`, e os membros que têm a permissão “Gerenciar cargos” com o comando `/tagrole`.
