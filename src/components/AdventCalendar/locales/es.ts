import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Calendario de Adviento',
    day: 'Día {n}',
    newBadge: 'Casilla nueva',
    title: 'El calendario de Adviento de RaidProtect',
    subtitle: 'Una novedad al día, del 1 al 24 de diciembre.',
    close: 'Cerrar',
    pick: 'Abre la casilla de hoy, o vuelve a una casilla ya abierta.',
    locked: 'Disponible el {n} de diciembre',
    soon: 'Esta casilla todavía no se puede abrir. Vuelve esta noche o mañana.',
    christmas: '¡Feliz Navidad! Gracias por seguirnos todo el mes.',
    christmasLocked: 'Te espera una sorpresa el 25 de diciembre.',
    changelog: 'Ver todo el changelog',
    notify: 'Recibir avisos',
    embedTitle: 'Abre las casillas del calendario',
    embedText: 'Encuentra cada novedad día a día, y abre la de hoy.',
    embedCta: 'Abrir el calendario',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Excepciones para el filtro Otros servidores',
      items: [
        'El filtro [Otros servidores](/docs/features/automod#servers) ahora ignora **roles** y **miembros**, además de canales.',
        'Todo se ajusta en la nueva pantalla [Excepciones](/docs/features/automod#servers-ignored).',
        'La pantalla de ajuste de las [sanciones](/docs/features/sanctions#config) es más compacta.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'El captcha pasa a ser interactivo',
      items: [
        'El captcha por código deja su lugar al [captcha interactivo](/blog/3.7.0-interactive-captcha) en todos los servidores.',
        'Si la Activity no se abre, el miembro [se verifica en su navegador](/docs/features/captcha#fallback).',
        'Tú eliges a quién [pide su conformidad](/docs/features/captcha#consent) la Activity.',
        'Las expulsiones del [plazo antes de la expulsión](/docs/features/captcha#timeout) se mantienen aunque el bot se reinicie.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Tus listas de servidores, más grandes',
      items: [
        'Las [listas de servidores](/docs/features/automod#servers-lists) tienen su pantalla y pasan de 25 a 50 plazas con **Premium**.',
        'Nuevos [interruptores](/docs/features/automod#servers-switches): servidores verificados, servidores grandes, servidores +18 y servidores pequeños.',
        'Cada lista de [ScamLens](/docs/features/scam-images#list-sanction) tiene su propia sanción (**Premium**).',
        'Un botón **Probar el captcha** en la parte superior de la pantalla Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Un mensaje de bienvenida renovado',
      items: [
        'Una ventana [Apariencia](/docs/features/onboarding#welcome-look): embed o nuevo diseño, y fondo de la tarjeta de bienvenida.',
        '[Varios textos de bienvenida](/docs/features/onboarding#welcome-text), elegidos al azar en cada llegada.',
        'Las acciones de la guía del servidor se convierten en [botones de un solo clic](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Un captcha sin la Activity',
      items: [
        'Un [captcha en Discord](/docs/features/captcha#keypad): el miembro escribe el código de una imagen en un teclado mezclado.',
        'Una nueva prueba en la [Activity](/docs/features/captcha#activity): unir los puntos en orden.',
        'El mensaje del captcha se vuelve a publicar solo si se ha eliminado.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Todo sobre un rol, un canal o un emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) muestra todo sobre un rol, permisos peligrosos incluidos.',
        '[`/channel info`](/docs/features/utilities#channel-info) indica quién ve un canal y señala los permisos de riesgo de @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) y [`/emojis roles`](/docs/features/utilities#emojis-roles) detallan un emoji y sus roles.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Tus invitaciones bajo control',
      items: [
        '[`/invites`](/docs/features/invites) muestra en qué punto estás frente al límite de 1000 invitaciones de Discord.',
        'Las invitaciones más usadas, sus creadores y un [gráfico](/docs/features/invites#chart) de 15 días.',
        '[Invitaciones avanzadas](/docs/features/invites#create): duración, usos, roles a la llegada, lista de personas.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'La limpieza tras una sanción',
      items: [
        'La opción `delete-invites` [elimina las invitaciones del miembro sancionado](/docs/features/sanctions#delete-invites), de forma automática con **Premium**.',
        'El [límite automático de invitaciones](/docs/features/invites#auto-limit) (**Premium**) hace sitio antes del tope.',
        'Una pantalla [Jerarquía](/docs/setup#hierarchy) enumera los roles que RaidProtect no puede gestionar.',
        'El [anti-spam](/docs/features/anti-spam#config) pasa a ser un menú, una entrada por tipo de spam.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'La moderación en equipo',
      items: [
        'Las respuestas de `/sanctions` y `/modview` se [comparten en el canal](/docs/features/sanctions#public) con el botón **Hacer público**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) vacía el historial de un miembro, o del servidor entero para el propietario.',
        'Un [candado 🔒 delante del apodo](/docs/features/sanctions#jail-nickname) de los miembros en jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "Las sanciones en cifras",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats): las sanciones del servidor de 7 días a 12 meses, en un gráfico.",
        "El botón **Convertir en jail** [levanta un ban](/docs/features/sanctions#ban-to-jail) y pone al miembro en jail cuando vuelve.",
        "`/sanctions search` encuentra una sanción por su razón, y [`/sanctions clear`](/docs/features/sanctions#clear) acepta filtros.",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "De vuelta al captcha",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify): envía a un miembro de vuelta al captcha, recupera sus roles una vez verificado.",
        "**Premium**: el [recordatorio a los no verificados](/docs/features/captcha#reminder) notifica a quienes no han resuelto el captcha.",
        "El [mensaje de bienvenida](/docs/features/onboarding#welcome-mention) se elimina si el miembro se va pronto.",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Todos los logs de tu servidor",
      items: [
        "Los nuevos [logs del servidor](/docs/features/logs) llegan a todos los servidores: cinco familias, cada una en su canal.",
        "Cada log dice [quién lo hizo](/docs/features/logs#families) y muestra el antes y el después de un cambio.",
        "**Premium**: logs de voz, el formato Compacto y 24 horas de [mensajes en memoria](/docs/features/logs#cache).",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "Un ScamLens más rápido",
      items: [
        "Una imagen de estafa reconocida se [elimina y sanciona](/docs/features/scam-images#sanction) al instante.",
        "Una imagen que se parece a una estafa conocida, sin certeza, se elimina sin sanción y se copia en los logs.",
        "Una estafa reconocida más de 15 minutos después del envío dice quién la publicó, dónde y por qué no se aplicó nada, con los botones **Sancionar** e **Ignorar**.",
        "Los [logs](/docs/features/logs) de un mismo canal se agrupan en un solo mensaje.",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "Niveles para el Rol de Etiqueta",
      items: [
        "El [Rol de Etiqueta](/docs/features/tag-role#tiers) tiene **niveles**: cuanto más tiempo conserva un miembro la etiqueta del servidor, más roles recibe.",
        "1 nivel en la versión gratuita además del rol de la etiqueta, 4 con el **Premium**, y una antigüedad ajustable a mano para cada miembro.",
        "Un tiempo de gracia conserva los roles cuando se quita la etiqueta: 1 minuto, hasta 1 hora con el **Premium**.",
        "[ScamLens](/docs/features/scam-images): un solo log por incidente de estafa, actualizado con cada mensaje eliminado.",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "Un antispam para las invitaciones",
      items: [
        "[Antispam](/docs/features/anti-spam) de las invitaciones: un miembro que crea demasiadas de golpe es sancionado, y sus invitaciones se eliminan.",
        "Los bots (seguimiento de invitaciones, alianzas) se ignoran por defecto.",
        "Más cambios de ajustes se escriben en los logs de RaidProtect, con el antes y el después.",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect habla 30 idiomas",
      items: [
        "RaidProtect está disponible en todos los [idiomas](/docs/language) de Discord: 19 más, 30 en total.",
        "[Antispam](/docs/features/anti-spam) de los hilos: un miembro que crea demasiados hilos o publicaciones de foro de golpe es sancionado, y sus hilos se eliminan.",
        "[Logs](/docs/features/logs): varios tipos de logs de una familia cambian de canal de una vez.",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Los filtros de AutoMod de Discord en RaidProtect",
      items: [
        "Los [filtros de Discord](/docs/features/automod#discord) se configuran desde `/settings`: spam de menciones, spam y palabras señaladas.",
        "Para cada filtro: excepciones, mensaje al autor, canal de alerta y sanción de RaidProtect.",
        "Un filtro ya configurado en Discord se retoma con sus ajustes, nunca se reemplaza.",
        "El selector de colores de Discord para el [mensaje de bienvenida](/docs/features/onboarding#welcome-color), y menús « ... » en `/display` y en el detalle de una sanción.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Las copias de seguridad del servidor con /backup",
      items: [
        "[`/backup`](/docs/features/backup) guarda los canales, roles, permisos, ajustes, emojis, stickers y sonidos del servidor.",
        "1 copia sin Premium, 5 con Premium, conservadas hasta que se eliminan.",
        "La [restauración](/docs/features/backup#restore) recrea lo que falta o reemplaza el servidor, tras una vista previa.",
        "El propietario elige [quién puede restaurar](/docs/features/backup#access): solo él, o también los administradores.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Tus propias reglas de AutoMod sobre los mensajes",
      items: [
        "Bloquea [palabras, regex o reglas ya preparadas](/docs/features/automod#rules): alfabetos, zalgo, enlaces, emojis...",
        "Hasta 100 reglas, aplicadas por Discord antes del envío, cada una con sus excepciones, su mensaje y su sanción.",
        "Cada regla se [prueba antes de guardarse](/docs/features/automod#rules-checks) con ejemplos y mensajes corrientes.",
        "Un [log](/docs/features/logs#families) cuando se reordenan los canales, y los miembros mencionados en los logs se muestran por su nombre.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "El AutoMod vigila también los nombres",
      items: [
        "Las [reglas de perfil](/docs/features/automod#profile) ponen en cuarentena los nombres al principio de la lista, estilizados o en otro alfabeto.",
        "Un [rol para renombrar](/docs/features/automod#profile-common) deja que los miembros en cuarentena corrijan su apodo.",
        "Las [palabras más bloqueadas](/docs/features/automod#discord-words) por las listas de Discord, para permitirlas con un clic (Premium).",
        "Una regla sobre los mensajes reúne palabras y regex, y la regla Enlaces atrapa los enlaces sin https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "El AutoMod está completo",
      items: [
        "El [rol de cambio de apodo](/docs/features/automod#profile-common) se elige en la pantalla de los perfiles, y RaidProtect puede crearlo por ti.",
        "Las [palabras permitidas por RaidProtect](/docs/features/automod#discord-words) dejan pasar las que Discord bloquea por error.",
        "El [cambio de apodo automático](/docs/features/automod#profile-rename) corrige el apodo de los miembros puestos en cuarentena por su nombre (Premium).",
        "Cuando los espacios de Discord están llenos, RaidProtect [aplica tus reglas él mismo](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect verifica los enlaces",
      items: [
        "El [análisis de enlaces](/docs/features/automod#links-scan) sigue cada enlace hasta su destino y lo compara con listas de sitios maliciosos.",
        "Enlaces peligrosos, sospechosos, para adultos o impactantes: [elimina, alerta a tu equipo o sanciona](/docs/features/automod#links-action).",
        "¿Una duda? Pega un enlace en [Probar un enlace](/docs/features/automod#links-test) para saber qué haría RaidProtect con él.",
        "Las [imágenes de estafa](/docs/features/scam-images) también se comprueban en WebP, incluso animadas.",
        "Un panel [`/display`](/docs/features/display#plain) puede mostrarse sin contenedor, para integrarse en tu canal.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Vuelve atrás en tu servidor",
      items: [
        "Una [copia automática](/docs/features/backup#automatic) guarda el estado del servidor de hace 2 días (30 días con Premium). Empieza con tu primer `/backup`.",
        "Con [volver atrás](/docs/features/backup#undo), deshaz solo los cambios que elijas.",
        "¿Una cuenta hackeada? Elige al miembro y [todo lo que ha cambiado](/docs/features/backup#undo-member) ya está marcado.",
        "Filtra también [por periodo o por tipo](/docs/features/backup#undo-filters), como “ayer 18:00” o solo los roles.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "La escalada de sanciones",
      items: [
        "La [escalada de sanciones](/docs/features/sanctions#escalation) aplica la siguiente por ti. Ejemplo: 3 advertencias, timeout de una hora, y después 5 advertencias, timeout de un día.",
        "Configura [cada escalón](/docs/features/sanctions#escalation-steps): la sanción que se cuenta, el número que hay que alcanzar y lo que pasa después. 3 escalones, o 10 con Premium.",
        "El log indica el escalón alcanzado y las sanciones que han llevado a él.",
        "La regla que bloquea los enlaces [ahora deja pasar los GIF](/docs/features/automod#links-gifs) de Tenor, Klipy, Giphy e Imgur.",
      ],
    },
  },
};

export default locale;
