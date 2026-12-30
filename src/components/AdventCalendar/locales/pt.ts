import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Calendário do Advento',
    day: 'Dia {n}',
    newBadge: 'Nova casa',
    title: 'O calendário do Advento do RaidProtect',
    subtitle: 'Uma novidade por dia, de 1º a 24 de dezembro.',
    close: 'Fechar',
    pick: 'Abra a casa do dia, ou volte a uma casa já aberta.',
    locked: 'Disponível em {n} de dezembro',
    soon: 'Esta casa ainda não pode ser aberta. Volte hoje à noite ou amanhã.',
    christmas: 'Feliz Natal! Obrigado por nos acompanhar o mês inteiro.',
    christmasLocked: 'Uma surpresa espera por você em 25 de dezembro.',
    changelog: 'Ver o registro de alterações completo',
    notify: 'Receber avisos',
    embedTitle: 'Abra as casas do calendário',
    embedText: 'Encontre cada novidade dia a dia, e abra a de hoje.',
    embedCta: 'Abrir o calendário',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Exceções para o filtro Outros servidores',
      items: [
        'O filtro [Outros servidores](/docs/features/automod#servers) agora ignora **cargos** e **membros**, além de canais.',
        'Tudo se configura na nova tela [Exceções](/docs/features/automod#servers-ignored).',
        'A tela de configuração das [sanções](/docs/features/sanctions#config) ficou mais compacta.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'O captcha fica interativo',
      items: [
        'O captcha por código dá lugar ao [captcha interativo](/blog/3.7.0-interactive-captcha) em todos os servidores.',
        'Se a Activity não abrir, o membro [se verifica no navegador](/docs/features/captcha#fallback).',
        'Você escolhe para quem a Activity [pede o consentimento](/docs/features/captcha#consent).',
        'As expulsões do [prazo antes da expulsão](/docs/features/captcha#timeout) se mantêm mesmo quando o bot reinicia.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Suas listas de servidores, maiores',
      items: [
        'As [listas de servidores](/docs/features/automod#servers-lists) ganham a sua tela e passam de 25 para 50 vagas com o **Premium**.',
        'Novos [interruptores](/docs/features/automod#servers-switches): servidores verificados, servidores grandes, servidores 18+ e servidores pequenos.',
        'Cada lista do [ScamLens](/docs/features/scam-images#list-sanction) tem a sua própria sanção (**Premium**).',
        'Um botão **Testar o captcha** no topo da tela Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Uma mensagem de boas-vindas totalmente nova',
      items: [
        'Uma janela [Aparência](/docs/features/onboarding#welcome-look): embed ou novo layout, e fundo do cartão de boas-vindas.',
        '[Vários textos de boas-vindas](/docs/features/onboarding#welcome-text), sorteados a cada chegada.',
        'As ações do guia do servidor viram [botões de um clique](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Um captcha sem a Activity',
      items: [
        'Um [captcha no Discord](/docs/features/captcha#keypad): o membro digita o código de uma imagem em um teclado embaralhado.',
        'Um novo desafio na [Activity](/docs/features/captcha#activity): ligar os pontos na ordem.',
        'A mensagem do captcha é publicada de novo sozinha se tiver sido excluída.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Tudo sobre um cargo, um canal ou um emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) mostra tudo sobre um cargo, inclusive as permissões perigosas.',
        '[`/channel info`](/docs/features/utilities#channel-info) diz quem vê um canal e sinaliza as permissões arriscadas do @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) e [`/emojis roles`](/docs/features/utilities#emojis-roles) detalham um emoji e os cargos dele.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Seus convites sob controle',
      items: [
        '[`/invites`](/docs/features/invites) mostra em que ponto você está em relação ao limite de 1.000 convites do Discord.',
        'Os convites mais usados, os criadores e um [gráfico](/docs/features/invites#chart) de 15 dias.',
        '[Convites avançados](/docs/features/invites#create): duração, usos, cargos na chegada, lista de pessoas.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'A limpeza depois de uma sanção',
      items: [
        'A opção `delete-invites` [exclui os convites do membro sancionado](/docs/features/sanctions#delete-invites), automaticamente com o **Premium**.',
        'O [limite automático de convites](/docs/features/invites#auto-limit) (**Premium**) abre espaço antes do teto.',
        'Uma tela [Hierarquia](/docs/setup#hierarchy) lista os cargos que o RaidProtect não consegue gerenciar.',
        'O [anti-spam](/docs/features/anti-spam#config) vira um menu, uma entrada por tipo de spam.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'A moderação em equipe',
      items: [
        'As respostas de `/sanctions` e `/modview` podem ser [compartilhadas no canal](/docs/features/sanctions#public) com o botão **Tornar público**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) limpa a ficha de um membro, ou a do servidor inteiro para o dono.',
        'Um [cadeado 🔒 antes do apelido](/docs/features/sanctions#jail-nickname) dos membros no jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "As sanções em números",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats): as sanções do servidor de 7 dias a 12 meses, em um gráfico.",
        "O botão **Transformar em jail** [remove um ban](/docs/features/sanctions#ban-to-jail) e coloca o membro no jail quando ele voltar.",
        "`/sanctions search` encontra uma sanção pelo motivo, e [`/sanctions clear`](/docs/features/sanctions#clear) aceita filtros.",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "De volta ao captcha",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify): envie um membro de volta ao captcha, ele recupera os cargos depois de verificado.",
        "**Premium**: o [lembrete aos não verificados](/docs/features/captcha#reminder) notifica quem não resolveu o captcha.",
        "A [mensagem de boas-vindas](/docs/features/onboarding#welcome-mention) é excluída se o membro sair logo.",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Todos os logs do seu servidor",
      items: [
        "Os novos [logs do servidor](/docs/features/logs) chegam a todos os servidores: cinco famílias, cada uma no seu canal.",
        "Cada log diz [quem agiu](/docs/features/logs#families) e mostra o antes e o depois de uma alteração.",
        "**Premium**: logs de voz, o formato Compacto e 24 horas de [mensagens em memória](/docs/features/logs#cache).",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "Um ScamLens mais rápido",
      items: [
        "Uma imagem de golpe reconhecida é [apagada e punida](/docs/features/scam-images#sanction) na hora.",
        "Uma imagem parecida com um golpe conhecido, sem certeza, é apagada sem punição e copiada para os logs.",
        "Um golpe reconhecido mais de 15 minutos após o envio diz quem o postou, onde e por que nada foi aplicado, com os botões **Punir** e **Ignorar**.",
        "Os [logs](/docs/features/logs) de um mesmo canal são agrupados numa única mensagem.",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "Níveis para o Cargo de Tag",
      items: [
        "O [Cargo de Tag](/docs/features/tag-role#tiers) tem **níveis**: quanto mais tempo um membro mantém a tag do servidor, mais cargos ele recebe.",
        "1 nível na versão gratuita além do cargo da tag, 4 com o **Premium**, e uma antiguidade ajustável manualmente para cada membro.",
        "Um tempo de tolerância mantém os cargos quando a tag é removida: 1 minuto, até 1 hora com o **Premium**.",
        "[ScamLens](/docs/features/scam-images): um único log por incidente de golpe, atualizado a cada mensagem apagada.",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "Um antispam para os convites",
      items: [
        "[Antispam](/docs/features/anti-spam) dos convites: um membro que cria convites demais de uma vez é sancionado, e seus convites são excluídos.",
        "Os bots (rastreamento de convites, parcerias) são ignorados por padrão.",
        "Mais mudanças de configurações são escritas nos logs do RaidProtect, com o antes e o depois.",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "O RaidProtect fala 30 idiomas",
      items: [
        "O RaidProtect está disponível em todos os [idiomas](/docs/language) do Discord: 19 a mais, 30 no total.",
        "[Antispam](/docs/features/anti-spam) das threads: um membro que cria threads ou posts de fórum demais de uma vez é sancionado, e suas threads são apagadas.",
        "[Logs](/docs/features/logs): vários tipos de logs de uma família mudam de canal de uma vez.",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Os filtros de AutoMod do Discord no RaidProtect",
      items: [
        "Os [filtros do Discord](/docs/features/automod#discord) são configurados em `/settings`: spam de menções, spam e palavras sinalizadas.",
        "Para cada filtro: exceções, mensagem ao autor, canal de alerta e sanção do RaidProtect.",
        "Um filtro já configurado no Discord é retomado com as suas configurações, nunca substituído.",
        "O seletor de cores do Discord para a [mensagem de boas-vindas](/docs/features/onboarding#welcome-color), e menus \"...\" no `/display` e no detalhe de uma sanção.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Os backups do servidor com /backup",
      items: [
        "[`/backup`](/docs/features/backup) guarda os canais, cargos, permissões, configurações, emojis, stickers e sons do servidor.",
        "1 backup sem Premium, 5 com Premium, mantidos até serem excluídos.",
        "A [restauração](/docs/features/backup#restore) recria o que falta ou substitui o servidor, após uma prévia.",
        "O dono escolhe [quem pode restaurar](/docs/features/backup#access): só ele, ou também os administradores.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Suas próprias regras do AutoMod para as mensagens",
      items: [
        "Bloqueie [palavras, regex ou regras prontas](/docs/features/automod#rules): alfabetos, zalgo, links, emojis…",
        "Até 100 regras, aplicadas pelo Discord antes do envio, cada uma com suas exceções, sua mensagem e sua sanção.",
        "Cada regra é [testada antes de salvar](/docs/features/automod#rules-checks) em exemplos e em mensagens comuns.",
        "Um [log](/docs/features/logs#families) quando os canais são reordenados, e os membros mencionados nos logs aparecem pelo nome.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "O AutoMod também vigia os nomes",
      items: [
        "As [regras de perfil](/docs/features/automod#profile) colocam em quarentena os nomes no topo da lista, estilizados ou em outro alfabeto.",
        "Um [cargo de renomeação](/docs/features/automod#profile-common) deixa os membros em quarentena corrigirem o apelido.",
        "As [palavras mais bloqueadas](/docs/features/automod#discord-words) pelas listas do Discord, para permitir com um clique (Premium).",
        "Uma regra sobre as mensagens reúne palavras e regex, e a regra Links pega os links sem https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "O AutoMod está completo",
      items: [
        "O [cargo de renomeação](/docs/features/automod#profile-common) é escolhido na tela dos perfis, e o RaidProtect pode criá-lo para você.",
        "As [palavras permitidas pelo RaidProtect](/docs/features/automod#discord-words) deixam passar as que o Discord bloqueia por engano.",
        "A [renomeação automática](/docs/features/automod#profile-rename) corrige o apelido dos membros colocados em quarentena por causa do nome (Premium).",
        "Quando as vagas do Discord estão cheias, o próprio RaidProtect [aplica suas regras](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "O RaidProtect verifica os links",
      items: [
        "A [análise de links](/docs/features/automod#links-scan) segue cada link até o destino e o compara com listas de sites maliciosos.",
        "Links perigosos, suspeitos, adultos ou chocantes: [apague, alerte sua equipe ou aplique uma sanção](/docs/features/automod#links-action).",
        "Ficou em dúvida? Cole um link em [Testar um link](/docs/features/automod#links-test) para saber o que o RaidProtect faria com ele.",
        "As [imagens de golpe](/docs/features/scam-images) também são verificadas em WebP, mesmo animadas.",
        "Um painel [`/display`](/docs/features/display#plain) pode ser mostrado sem contêiner, para se integrar ao seu canal.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Volte atrás no seu servidor",
      items: [
        "Um [backup automático](/docs/features/backup#automatic) guarda o estado do servidor de 2 dias atrás (30 dias com o Premium). Ele começa no seu primeiro `/backup`.",
        "Com o [voltar atrás](/docs/features/backup#undo), desfaça só as alterações que você escolher.",
        "Uma conta hackeada? Escolha o membro, e [tudo o que ele alterou](/docs/features/backup#undo-member) já está marcado.",
        "Filtre também [por período ou por tipo](/docs/features/backup#undo-filters), como “ontem 18:00” ou só os cargos.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "O escalonamento de sanções",
      items: [
        "O [escalonamento de sanções](/docs/features/sanctions#escalation) aplica a seguinte por você. Exemplo: 3 avisos, timeout de uma hora, depois 5 avisos, timeout de um dia.",
        "Configure [cada nível](/docs/features/sanctions#escalation-steps): a sanção a contar, o número a atingir e o que acontece em seguida. 3 níveis, ou 10 com o Premium.",
        "O log indica o nível atingido e as sanções que levaram até ele.",
        "A regra que bloqueia links [agora deixa passar os GIFs](/docs/features/automod#links-gifs) do Tenor, Klipy, Giphy e Imgur.",
      ],
    },
  },
};

export default locale;
