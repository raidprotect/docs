---
title: Cargo de Tag
description: "O Cargo de Tag do RaidProtect atribui automaticamente um cargo aos membros que exibem a tag do seu servidor Discord e recompensa o engajamento deles."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

O Cargo de Tag permite atribuir automaticamente um cargo aos membros que adicionam [a tag do seu servidor](https://support.discord.com/hc/pt-br/articles/31444248479639-Tags-do-servidor) ao seu perfil do Discord. Ao atribuir um cargo a esses membros, você valoriza o engajamento deles e os incentiva a representar ativamente o seu servidor. É uma forma simples, mas eficaz, de reforçar a identidade coletiva, ao mesmo tempo em que recompensa os embaixadores mais fiéis da sua comunidade.

## ❓ Como funciona o Cargo de Tag {#working}

O funcionamento é simples. Assim que um membro adiciona a tag do servidor ao seu perfil do Discord, o RaidProtect atribui automaticamente um cargo específico a ele.
Se o membro remover a tag, o cargo é removido.

Detectamos a mudança na próxima atualização do perfil do membro (nome de usuário, avatar, banner, cargos, tag…).

:::info
Se a tag não estiver ativada ou se o seu servidor ainda não tiver a funcionalidade, o Cargo de Tag não terá efeito.
:::

## 🎖️ Configuração do Cargo de Tag {#config}

A configuração é feita em poucos cliques:
1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Utilitários**”.
3. Clique em “**Configurar**” ao lado de “**Cargo de Tag**”.
4. Selecione um cargo existente por meio do seletor ou clique em “**Criar um para mim**”: criamos um cargo `Tag` sem nenhuma permissão.
5. Você pode desativar o Cargo de Tag a qualquer momento clicando no botão “**Redefinir**”.

Cada mudança de configuração do Cargo de Tag é registrada nos seus logs do servidor.

<Settings start="tagrole" />

:::tip
Seus membros receberão o cargo na próxima vez que atualizarem o perfil (nome de usuário, avatar, banner, cargos, tag…).
:::

### Comando /tagrole {#command}

Use o comando: ```/tagrole```

Ele abre diretamente a tela de configuração do Cargo de Tag, sem passar por `/settings`. Ele é reservado aos membros que têm a permissão “**Gerenciar cargos**”.

### Níveis <span className="badge-premium">Premium</span> {#tiers}

Os níveis estão disponíveis gratuitamente com limites reduzidos; o [Premium](/pt/premium) os amplia (veja [Limites](#tiers-limits)).

Na tela de configuração (`/tagrole` ou `/settings` › **Utilitários**), a linha “**Níveis**” permite recompensar a fidelidade: quanto mais tempo um membro usa a tag, mais cargos ele ganha.

- **Nível 1**: o cargo da tag. O tempo de uso dele é ajustável com “**Modificar os tempos de uso**”, o que evita que um membro coloque a tag por alguns segundos, pegue o cargo e vá embora.
- **Níveis seguintes**: adicione cargos no seletor “**Níveis seguintes**” e depois escolha o tempo de uso de cada um. Remova um cargo do seletor para excluir o nível dele.
- **Tempo de uso**: `0` dá o cargo assim que o membro exibe a tag. Caso contrário, escreva uma duração com as unidades `m` (minutos), `h` (horas), `d` (dias), `w` (semanas), `mo` (meses) ou `y` (ano), até 1 ano (exemplos: `1h`, `7d`, `1mo`).

Quando o membro remove a tag, todos os cargos de nível são removidos dele.

#### Tempo de carência {#tiers-grace}

O tempo de carência dá uma margem a um membro que remove a tag por engano. Se ele a recolocar **antes do fim do prazo**, mantém os cargos e a antiguidade. Caso contrário, perde todos os cargos de nível e recomeça do zero.

Opções possíveis: Nenhum, 30 segundos, 1, 5, 15 ou 30 minutos, 1 hora.

#### Limites {#tiers-limits}

| | Gratuito | Premium |
|---|---|---|
| Cargos de nível (cargo da tag incluído) | 2 | 5 |
| Tempo de carência | 1 minuto no máximo | 1 hora no máximo |

Sem Premium, além do limite, as configurações são mantidas mas não se aplicam: o nível afetado é sinalizado na tela e volta a valer com o Premium.

#### Membros que já usam a tag {#tiers-backfill}

Um membro que já tem o cargo da tag no momento em que você ativa os níveis recebe **30 dias de antiguidade emprestada**: ele é considerado como usando a tag há 30 dias.

#### Alertas {#tiers-warnings}

A tela avisa quando um cargo de nível não pode ser dado, nomeando o bloqueio:

- o cargo foi **excluído** no Discord (exclua esse nível);
- o cargo é **gerenciado por um aplicativo** ou pelo boost do servidor;
- o cargo está **acima do cargo do RaidProtect**;
- falta ao RaidProtect a permissão “**Gerenciar cargos**”.

### Cargos recusados {#refused-roles}

O Cargo de Tag é dado automaticamente a qualquer membro: por isso recusamos os cargos que poderiam causar problemas.

- **Um cargo já usado pelo RaidProtect**: cargo de jail, cargo de mute, cargo de verificação do captcha ou cargo automático.
- **Um cargo gerenciado** por um aplicativo ou pelo boost do servidor: o Discord proíbe atribuí-lo manualmente. Crie um cargo normal no lugar.
- **Um cargo posicionado acima do cargo do RaidProtect**: arraste o cargo do RaidProtect para cima dele em **Configurações do servidor > Cargos**.
- **Um cargo posicionado acima do seu cargo mais alto** (exceto para o proprietário do servidor).
- **Um cargo com permissões sensíveis**: Administrador, Banir, Expulsar, Gerenciar servidor, canais, mensagens, cargos, webhooks, expressões, eventos ou threads.

### Quadros de alerta {#warnings}

A tela de configuração avisa quando o Cargo de Tag não pode funcionar:

- **Permissão ausente**: o RaidProtect precisa da permissão “**Gerenciar cargos**”. Um alerta ⚠️ também é exibido ao lado de “**Cargo de Tag**” na aba Utilitários de `/settings`.
- **Tag de servidor não ativada**: seu servidor não ativou a funcionalidade [Tag do servidor](https://support.discord.com/hc/pt-br/articles/31444248479639-Tags-do-servidor), então o Cargo de Tag não tem efeito por enquanto.

Após a correção, clique em “**Atualizar**” para verificar novamente.

## 🪜 Níveis {#tiers}

Os níveis recompensam os membros que mantêm a tag do servidor: após um tempo de uso à sua escolha, eles recebem outros cargos.

Para configurá-los, use `/tagrole` (ou abra o Cargo de Tag em `/settings`) e abra a linha “**Níveis**”.

- **Cargo da tag**: o primeiro nível, concedido assim que o membro exibe a tag.
- **Próximos níveis**: adicione um cargo no seletor e escolha o tempo de uso (`0`, `1h`, `7d`, `1mo`…, até 1 ano). Remova um cargo do seletor para excluir o nível dele.
- **Níveis acumulados ou substituídos**: o membro mantém cada nível alcançado, ou apenas o mais alto. O cargo da tag continua sendo mantido nos dois casos.
- **Tempo de tolerância**: se o membro recolocar a tag antes do fim desse prazo, ele mantém seus cargos e sua antiguidade. Caso contrário, perde todos os cargos de nível e recomeça do zero.
- <span className="badge-premium">Premium</span> **Anúncio dos níveis**: uma mensagem no canal que você escolher, que menciona o membro quando ele alcança um nível. A mensagem pode ser personalizada com variáveis como `{user.mention}`, `{role.mention}` ou `{duration}`.

| | Gratuito | Premium |
|---|---|---|
| Níveis, além do cargo da tag | 1 | 4 |
| Tempo de tolerância | Até 1 minuto | Até 1 hora |
| Anúncio dos níveis | ❌ | ✅ |

Os níveis além do limite gratuito são mantidos se o servidor perder o Premium, mas deixam de ser aplicados até a volta dele.

### Antiguidade de um membro {#seniority}

A antiguidade conta a partir do momento em que o RaidProtect vê o membro com a tag. Um membro que sai do servidor a perde.

O botão “**Antiguidade de um membro**” define essa antiguidade manualmente: escolha o membro e há quanto tempo ele exibe a tag (`0` faz recomeçar de agora). Ele recebe os níveis que essa antiguidade alcança e perde os outros. O membro precisa exibir a tag do servidor.

:::info
Se o RaidProtect não puder mais dar o cargo da tag (permissão “**Gerenciar cargos**” removida, cargo colocado acima do dele ou que recebeu uma permissão de moderação), o Cargo de Tag é suspenso: sua configuração é mantida, a tela e seus logs explicam o motivo, e ele retoma sozinho assim que o problema é corrigido. Se o cargo foi excluído, escolha outro. Um nível excluído permanece nos membros que já o têm: remova o cargo pelo Discord se necessário.
:::

## Perguntas frequentes {#faq}

### Por que um membro com a tag ainda não tem o cargo?

Detectamos a tag na próxima atualização do perfil do membro. Enquanto ele não modificar nada (nome de usuário, avatar, cargos, tag…), o cargo não é atribuído. O suporte pode iniciar uma sincronização completa, se necessário.

### Por que meu cargo é recusado?

O Cargo de Tag não pode ser um cargo já usado pelo RaidProtect, um cargo gerenciado por um aplicativo, um cargo posicionado acima do RaidProtect ou de você, nem um cargo com permissões sensíveis. Sob o erro, o botão “**Remover essas permissões**” as remove do cargo no seu lugar: é preciso ter a permissão **Gerenciar cargos** e um cargo acima desse, e você não pode remover uma permissão que você mesmo não tem. O RaidProtect também precisa poder editar esse cargo.

### Como funcionam os níveis do Cargo de Tag?

O cargo da tag é o primeiro nível. Cada cargo seguinte é dado após um tempo de uso da tag que você escolhe, até 1 ano. Se um membro remove a tag e a recoloca antes do fim do tempo de carência, mantém os cargos e a antiguidade; caso contrário, recomeça do zero. Os servidores gratuitos têm 2 cargos de nível e 1 minuto de carência no máximo, os servidores Premium 5 cargos e 1 hora. Veja [Níveis](#tiers).

### Quem pode configurar o Cargo de Tag?

Os administradores a partir de `/settings`, e os membros que têm a permissão “Gerenciar cargos” com o comando `/tagrole`.
