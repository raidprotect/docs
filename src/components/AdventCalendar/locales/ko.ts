import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: '어드벤트 캘린더',
    day: '{n}일차',
    newBadge: '새로운 칸',
    title: 'RaidProtect 어드벤트 캘린더',
    subtitle: '12월 1일부터 24일까지, 하루에 하나씩 새로운 기능을 만나 보세요.',
    close: '닫기',
    pick: '오늘의 칸을 열거나, 이미 연 칸을 다시 확인해 보세요.',
    locked: '12월 {n}일에 열려요',
    soon: '이 칸은 아직 열 수 없어요. 오늘 밤이나 내일 다시 와 주세요.',
    christmas: '메리 크리스마스! 한 달 동안 함께해 주셔서 감사해요.',
    christmasLocked: '12월 25일에 깜짝 선물이 기다리고 있어요.',
    changelog: '전체 변경 내역 보기',
    notify: '알림 받기',
    embedTitle: '캘린더의 칸을 열어 보세요',
    embedText: '새로운 기능을 하루씩 살펴보고, 오늘의 칸을 열어 보세요.',
    embedCta: '캘린더 열기',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: '‘다른 서버’ 필터에 예외 설정 추가',
      items: [
        '[‘다른 서버’](/docs/features/automod#servers) 필터가 채널뿐 아니라 **역할**과 **멤버**도 무시할 수 있게 되었어요.',
        '모든 설정은 새로운 [‘예외’](/docs/features/automod#servers-ignored) 화면에서 해요.',
        '[제재](/docs/features/sanctions#config) 설정 화면이 더 간결해졌어요.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: '인터랙티브 캡차로 전환',
      items: [
        '모든 서버에서 코드 입력 캡차가 [인터랙티브 캡차](/blog/3.7.0-interactive-captcha)로 바뀌었어요.',
        'Activity가 열리지 않으면 멤버가 [브라우저에서 인증](/docs/features/captcha#fallback)할 수 있어요.',
        'Activity가 [동의를 요청할](/docs/features/captcha#consent) 대상을 직접 정할 수 있어요.',
        '[추방까지의 대기 시간](/docs/features/captcha#timeout)에 따른 추방은 봇이 재시작되어도 그대로 실행돼요.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: '더 커진 서버 목록',
      items: [
        '[서버 목록](/docs/features/automod#servers-lists)에 전용 화면이 생겼고, **Premium**에서는 25개에서 50개까지 넣을 수 있어요.',
        '새로운 [스위치](/docs/features/automod#servers-switches)가 추가되었어요: 인증된 서버, 대형 서버, 18세 이상 서버, 소형 서버.',
        '[ScamLens](/docs/features/scam-images#list-sanction) 목록마다 자체 제재를 지정할 수 있어요 (**Premium**).',
        '캡차 화면 맨 위에 **캡차 테스트** 버튼이 생겼어요.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: '완전히 새로워진 환영 메시지',
      items: [
        '[외관](/docs/features/onboarding#welcome-look) 창에서 임베드나 새 레이아웃, 환영 카드의 배경을 고를 수 있어요.',
        '[환영 문구를 여러 개](/docs/features/onboarding#welcome-text) 등록하면 멤버가 들어올 때마다 무작위로 보여 줘요.',
        'Server Guide의 동작이 [원클릭 버튼](/docs/features/onboarding#welcome-buttons)으로 바뀌었어요.',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Activity 없이 쓰는 캡차',
      items: [
        '[Discord 안의 캡차](/docs/features/captcha#keypad)예요. 멤버가 섞인 키패드로 이미지 속 코드를 입력해요.',
        '[Activity](/docs/features/captcha#activity)에 새로운 과제가 생겼어요. 점을 순서대로 이어 보세요.',
        '캡차 메시지가 삭제되면 자동으로 다시 올라와요.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: '역할, 채널, 이모지를 한눈에',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo)는 위험한 권한을 포함해 역할의 모든 것을 보여 줘요.',
        '[`/channel info`](/docs/features/utilities#channel-info)는 채널을 볼 수 있는 사람을 알려 주고, @everyone에게 허용된 위험한 권한을 표시해요.',
        '[`/emojis info`](/docs/features/utilities#emojis-info)와 [`/emojis roles`](/docs/features/utilities#emojis-roles)는 이모지와 그 역할을 자세히 보여 줘요.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: '초대 링크를 한눈에 관리',
      items: [
        '[`/invites`](/docs/features/invites)는 Discord의 초대 링크 한도인 1,000개에 얼마나 가까운지 보여 줘요.',
        '가장 많이 사용된 초대 링크, 만든 사람, 15일간의 [그래프](/docs/features/invites#chart)를 확인할 수 있어요.',
        '[고급 초대 링크](/docs/features/invites#create)로 기간, 사용 횟수, 입장 시 역할, 대상 목록을 정할 수 있어요.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: '제재 후 깔끔한 정리',
      items: [
        '`delete-invites` 옵션은 [제재받은 멤버의 초대 링크를 삭제](/docs/features/sanctions#delete-invites)해요. **Premium**에서는 자동으로 실행돼요.',
        '[초대 링크 자동 제한](/docs/features/invites#auto-limit) (**Premium**)이 한도에 닿기 전에 자리를 비워 줘요.',
        '[계층](/docs/setup#hierarchy) 화면에서 RaidProtect가 관리할 수 없는 역할을 확인할 수 있어요.',
        '[스팸 방지](/docs/features/anti-spam#config)가 메뉴로 바뀌었고, 스팸 유형마다 항목이 하나씩 있어요.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: '팀으로 하는 관리',
      items: [
        '`/sanctions`와 `/modview`의 응답을 **공개하기** 버튼으로 [채널에 공유](/docs/features/sanctions#public)할 수 있어요.',
        '[`/sanctions clear`](/docs/features/sanctions#clear)는 멤버의 제재 기록을 비워 줘요. 서버 소유자는 서버 전체의 기록도 비울 수 있어요.',
        'Jail에 있는 멤버의 닉네임 앞에 [자물쇠 🔒](/docs/features/sanctions#jail-nickname)가 붙어요.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: '숫자로 보는 제재',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): 최근 7일부터 12개월까지 서버의 제재를 그래프로 보여 줘요.',
        '**Jail로 전환** 버튼은 [차단을 해제](/docs/features/sanctions#ban-to-jail)하고, 멤버가 돌아오면 Jail에 넣어요.',
        '`/sanctions search`는 사유로 제재를 찾아 주고, [`/sanctions clear`](/docs/features/sanctions#clear)는 필터를 지원해요.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: '다시 캡차로',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): 멤버를 캡차로 다시 보내요. 인증을 마치면 역할을 되찾아요.',
        '**Premium**: [미인증 멤버 알림](/docs/features/captcha#reminder)이 캡차를 풀지 않은 멤버에게 알림을 보내요.',
        '멤버가 금방 나가면 [환영 메시지](/docs/features/onboarding#welcome-mention)가 삭제돼요.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "서버의 모든 로그",
      items: [
        '새로운 [서버 로그](/docs/features/logs)가 모든 서버에 적용돼요. 다섯 가지 분류가 있고, 각각 자기 채널에 올라가요.',
        '모든 로그에 [누가 했는지](/docs/features/logs#families)와 수정 전후의 내용이 표시돼요.',
        '**Premium**: 음성 로그, 간결(Compact) 형식, 24시간 동안의 [메모리 속 메시지](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: '더 빨라진 ScamLens',
      items: [
        '사기로 확인된 이미지는 즉시 [삭제되고 제재](/docs/features/scam-images#sanction)돼요.',
        '알려진 사기와 비슷하지만 확실하지 않은 이미지는 제재 없이 삭제되고, 로그에 사본이 남아요.',
        '전송 후 15분이 지나 확인된 사기는 누가, 어디에 올렸는지, 그리고 왜 아무 조치도 하지 않았는지를 알려 주며, **제재**와 **무시** 버튼이 함께 표시돼요.',
        '같은 채널의 [로그](/docs/features/logs)는 하나의 메시지로 묶여요.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: '태그 역할의 단계',
      items: [
        '[태그 역할](/docs/features/tag-role#tiers)에 **단계**가 생겼어요. 서버 태그를 오래 달고 있을수록 더 많은 역할을 받아요.',
        '무료 버전은 태그 역할에 더해 1단계, **프리미엄**은 4단계예요. 멤버마다 착용 기간도 직접 정할 수 있어요.',
        '유예 시간 덕분에 태그를 없애도 역할이 유지돼요. 1분, **프리미엄**은 최대 1시간이에요.',
        '[ScamLens](/docs/features/scam-images): 사기 사건마다 로그는 하나만 남고, 메시지가 삭제될 때마다 갱신돼요.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: '초대 링크 스팸 방지',
      items: [
        '초대 링크 [스팸 방지](/docs/features/anti-spam): 초대 링크를 한꺼번에 너무 많이 만드는 멤버는 제재를 받고, 그 초대 링크는 삭제돼요.',
        '봇(초대 추적, 파트너십)은 기본적으로 무시돼요.',
        '더 많은 설정 변경이 RaidProtect 로그에 기록되고, 변경 전후 값도 함께 남아요.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'RaidProtect가 30개 언어를 써요',
      items: [
        'RaidProtect가 Discord의 모든 [언어](/docs/language)로 제공돼요. 19개가 늘어 모두 30개예요.',
        '스레드 [스팸 방지](/docs/features/anti-spam): 스레드나 포럼 게시물을 한꺼번에 너무 많이 만드는 멤버는 제재를 받고, 그 스레드는 삭제돼요.',
        '[로그](/docs/features/logs): 같은 그룹의 로그 유형 여러 개를 한 번에 다른 채널로 옮길 수 있어요.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "RaidProtect에서 Discord AutoMod 필터 설정",
      items: [
        "[Discord 필터](/docs/features/automod#discord)를 `/settings`에서 설정할 수 있습니다: 멘션 스팸, 스팸, 신고된 단어.",
        "필터마다: 예외, 작성자에게 보낼 메시지, 알림 채널, RaidProtect 처벌.",
        "Discord에서 이미 설정한 필터는 설정 그대로 가져오며, 절대 교체하지 않습니다.",
        "[환영 메시지](/docs/features/onboarding#welcome-color)에 Discord 색상 선택기, `/display`와 처벌 상세에 \"...\" 메뉴.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "/backup으로 서버 백업하기",
      items: [
        "[`/backup`](/docs/features/backup)은 서버의 채널, 역할, 권한, 설정, 이모지, 스티커, 사운드를 저장합니다.",
        "프리미엄이 없으면 백업 1개, 있으면 5개이며, 삭제할 때까지 보관됩니다.",
        "[복원](/docs/features/backup#restore)은 미리보기를 거쳐 없어진 것을 다시 만들거나 서버를 교체합니다.",
        "소유자가 [복원할 수 있는 사람](/docs/features/backup#access)을 정합니다. 소유자만, 또는 관리자까지입니다.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "메시지에 쓰는 나만의 AutoMod 규칙",
      items: [
        "[단어, 정규식, 기본 제공 규칙](/docs/features/automod#rules)을 차단하세요. 문자 체계, 잘고 텍스트, 링크, 이모지 등이 있습니다.",
        "최대 100개의 규칙을 Discord가 전송 전에 적용하고, 규칙마다 예외, 메시지, 제재를 정할 수 있습니다.",
        "규칙마다 예시와 평범한 메시지로 [저장 전에 테스트](/docs/features/automod#rules-checks)합니다.",
        "채널 순서가 바뀌면 남는 [로그](/docs/features/logs#families)가 생기고, 로그에서 멘션된 멤버는 이름으로 표시됩니다.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod가 이름도 살펴봐요",
      items: [
        "[프로필 규칙](/docs/features/automod#profile)이 목록 맨 위 이름, 꾸민 이름, 다른 문자 체계의 이름을 격리해요.",
        "[이름 변경 역할](/docs/features/automod#profile-common)로 격리된 멤버가 직접 별명을 고칠 수 있어요.",
        "Discord 목록이 [가장 많이 차단한 단어](/docs/features/automod#discord-words)를 클릭 한 번으로 허용해요(프리미엄).",
        "메시지 규칙 하나에 단어와 정규식을 함께 넣을 수 있고, 링크 규칙은 https:// 없는 링크도 잡아요.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod가 완성됐어요",
      items: [
        "[이름 변경 역할](/docs/features/automod#profile-common)을 프로필 화면에서 고르고, RaidProtect가 대신 만들어 줄 수도 있어요.",
        "[RaidProtect 허용 단어](/docs/features/automod#discord-words)가 Discord가 잘못 차단하는 단어를 통과시켜요.",
        "[자동 이름 변경](/docs/features/automod#profile-rename)이 이름 때문에 격리된 멤버의 별명을 고쳐요(프리미엄).",
        "Discord의 자리가 다 차면 RaidProtect가 [규칙을 직접 적용](/docs/features/automod#rules-raidprotect)해요(프리미엄).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect가 링크를 검사해요",
      items: [
        "[링크 검사](/docs/features/automod#links-scan)가 모든 링크를 최종 목적지까지 따라가서 악성 사이트 목록과 비교해요.",
        "위험한 링크, 의심스러운 링크, 성인 사이트, 충격적인 사이트: [삭제하거나, 운영진에게 알리거나, 제재하세요](/docs/features/automod#links-action).",
        "의심스러운 링크가 있나요? [링크 테스트](/docs/features/automod#links-test)에 붙여 넣으면 RaidProtect가 어떻게 처리할지 알 수 있어요.",
        "[사기 이미지](/docs/features/scam-images)도 WebP까지 검사해요. 움직이는 이미지도 마찬가지예요.",
        "[`/display`](/docs/features/display#plain) 패널을 컨테이너 없이 표시해 채널에 자연스럽게 어우러지게 할 수 있어요.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "서버를 되돌려요",
      items: [
        "[자동 백업](/docs/features/backup#automatic)이 2일 전의 서버 상태를 보관해요(30일은 프리미엄). 처음 `/backup`을 여는 순간부터 시작돼요.",
        "[되돌리기](/docs/features/backup#undo)로 고른 변경만 되돌릴 수 있어요.",
        "계정이 탈취됐나요? 멤버를 고르면 [그 멤버가 바꾼 것 전부](/docs/features/backup#undo-member)가 이미 체크돼 있어요.",
        "[기간이나 유형](/docs/features/backup#undo-filters)으로도 거를 수 있어요. “14/12 18:00”처럼 쓰거나 역할만 고를 수도 있어요.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "누적 제재",
      items: [
        "[누적 제재](/docs/features/sanctions#escalation)가 다음 제재를 대신 적용해요. 예: 경고 3회면 1시간 타임아웃, 5회면 1일 타임아웃.",
        "[단계마다](/docs/features/sanctions#escalation-steps) 집계할 제재, 도달할 횟수, 그다음에 할 일을 정하세요. 단계는 3개, 프리미엄은 10개까지예요.",
        "로그에는 도달한 단계와 거기까지 이어진 제재가 표시돼요.",
        "링크를 차단하는 규칙이 이제 Tenor, Klipy, Giphy, Imgur의 [GIF를 통과시켜요](/docs/features/automod#links-gifs).",
      ],
    },
  },
};

export default locale;
