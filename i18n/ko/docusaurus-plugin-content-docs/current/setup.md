---
title: "Discord 서버에 RaidProtect 설치하기"
sidebar_label: 설치
description: "/setup 마법사로 RaidProtect를 몇 분 만에 설치하고, /settings로 나머지 설정을 조정하세요."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Discord 서버에 RaidProtect 설치하기","description":"/setup 명령어와 /settings 명령어로 보호 봇 RaidProtect를 설치하고 설정해요.","step":[{"@type":"HowToStep","position":1,"name":"/setup 실행하기","text":"봇이 활성화된 채널에서 /setup을 입력해 설치 마법사를 열어요."},{"@type":"HowToStep","position":2,"name":"보호 기능 고르기","text":"일반, 입장, 보호, 관리 섹션을 차례로 살펴보세요. 서버에 권장하는 보호 기능은 이미 선택돼 있으니 필요에 맞게 조정하세요."},{"@type":"HowToStep","position":3,"name":"요약 확인하기","text":"봇이 만들고, 바꾸고, 설정할 내용을 요약해서 보여줘요. “설치”를 클릭하면 적용돼요."},{"@type":"HowToStep","position":4,"name":"/settings로 조정하기","text":"/settings는 언제든 쓸 수 있어요. 대시보드가 설정을 일반, 입장, 보호, 관리, 유틸리티 다섯 개 탭으로 모아 보여줘요."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect를 방금 Discord 서버에 추가하셨나요? 명령어 두 개면 설정이 끝나요. [`/setup`](#install)은 권장 보호 기능을 한 번에 설치하고, [`/settings`](#settings)로는 그 뒤에 원할 때 모든 것을 조정할 수 있어요. 아직 봇이 서버에 없다면 먼저 [초대](https://raidprotect.bot/invite)하세요.

## <BotIcon name="Info" />어디서부터 시작할까요 {#etapes}

처음부터 시작하는 서버라면 이 순서로 진행하세요.

1. **봇의 위치를 확인하세요.** RaidProtect에는 **관리자** 권한과 관리자 역할 수준의 역할이 필요해요. [봇보다 위에 있는](#hierarchy) 멤버는 제재할 수 없어요.
2. **[`/setup`](#install)을 실행**해서 설치할 보호 기능을 고르세요. 요약을 보여준 뒤 RaidProtect가 로그 채널과 필요한 채널, 역할을 만들어요.
3. [`/settings`](#settings)의 “**입장**” 탭에서 **입장 설정을 조정하세요.** [캡차](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md), [신규 멤버 환영](./features/onboarding.md)이 있어요.
4. “**관리**” 탭에서 **제재를 설정하세요.** [Jail 역할과 음소거 역할](./features/sanctions.mdx)이에요. RaidProtect의 [로그 채널](./features/moderation.mdx#logs)은 “**유틸리티**” 탭에서 확인할 수 있어요.
5. “**보호**” 탭에서 **[스팸 방지](./features/anti-spam.mdx)를 설정하세요.** 시작할 때는 프리셋 하나면 충분해요.

:::info Discord 커뮤니티
[Discord 커뮤니티 모드](./guides/community.md)가 필요한 설정은 몇 가지뿐이에요. Auto RaidMode의 초대 링크 차단이나 [DM 차단](./features/dm-lock.mdx)이 그래요. 캡차는 커뮤니티 모드 없이도 작동해요.
:::

## <BotIcon name="Succeed" />/setup으로 보호 기능 설치하기 {#install}

<Command name="/setup" />

마법사가 섹션별로 안내해요. 마지막 요약 전에는 아무것도 만들거나 바꾸지 않아요. 언어만 예외로, 고르는 즉시 적용돼요.

### 마법사 따라가기 {#recommended}

{/* <Settings start="setup" /> : obsolète depuis la 3.6.0 (montre l'ancienne liste de modules, remplacée par l'assistant) */}

1. <Anchor id="wizard" />`/setup` 명령어를 실행하세요. RaidProtect에 부족한 권한이 있거나 RaidProtect보다 위에 역할이 있으면 마법사가 알려줘요. “**다시 확인**” 버튼이 보이면 문제를 고친 뒤 클릭하세요.
2. “**다음**”으로 **일반**, **입장**, **보호**, **관리** 섹션을 차례로 살펴보세요. 각 섹션에서 원하는 보호 기능을 선택하세요. 한 화면에서 모두 보려면 “**간략히 보기**”를 클릭하세요.
3. “**계속**”을 클릭하면 만들고, 바꾸고, 설정할 내용의 요약이 나와요.
4. “**설치**”를 클릭해 적용하세요.

마법사는 서버 규모, 공개 여부, 커뮤니티 여부, 태그 보유 여부에 따라 권장 보호 기능을 미리 선택하고 그 이유도 알려줘요. 각 섹션에서 제안하는 기능과 시작 설정은 다음과 같아요.

| 섹션 | 보호 기능 | 시작 설정 |
|---|---|---|
| **일반** | 서버 [언어](./language.md) | Discord 서버의 언어 |
| | [메시지 명령어](./guides/prefix.md) | 접두사 `?` |
| **입장** | [Auto RaidMode](./features/raid-mode.md) | 10초 안에 10명 |
| | [캡차](./features/captcha.md) | `#인증` 채널과 `@미인증` 역할 |
| | [계정 최소 연령](./features/onboarding.md#minage) | 6시간 |
| | [환영 메시지](./features/onboarding.md#welcome-message) | 원하는 채널에 보내요 |
| **보호** | [스팸 방지](./features/anti-spam.mdx) | 켜짐 |
| | [다른 서버](./features/automod.md#servers) | 다른 서버로 가는 초대 링크를 삭제해요 |
| | [HoneyPot](./features/honeypot.md) | 함정 채널 하나 |
| | [예방 슬로우 모드](./features/slowmode.md) <PremiumTag /> | 원하는 채널에 적용해요 |
| | [DM 차단](./features/dm-lock.mdx) | 켜짐 |
| **관리** | [신고](./features/reports.md) | 켜짐 |
| | [태그 역할](./features/tag-role.md) | `@Tag` 역할 |

[DISCON](./features/discon.md)도 마법사에서 설명해요. 항상 켜져 있어서 설치할 것이 없어요. [자동 역할](./features/onboarding.md#autorole)은 마법사에 없어요. `/settings`의 “**입장**” 탭에서 설정하세요.

### RaidProtect가 서버에서 바꾸는 것 {#changes}

선택한 보호 기능 외에도 설치하면 다음 작업을 해요.

- **`#raidprotect-logs` 채널을 만들어요.** 채널이 없을 때만 만들고, 관리자와 봇을 추가한 사람에게만 보여요.
- **`@everyone`의 위험한 권한을 제거해요.** 관리자, 멤버 차단, 멤버 추방, 서버 관리, 채널 관리, 역할 관리, 메시지 관리, 웹후크 관리, 스레드 관리, `@everyone` 멘션, 멤버 타임아웃이에요.

설치가 끝나면 [보안 점검](./features/audit.md) 미리보기에서 더 개선할 수 있는 부분을 보여줘요. 바로가기로 캡차를 시험해 보고, 환영 메시지를 꾸미고, 모든 설정을 열 수 있어요.

### 나중에 /setup 다시 실행하기 {#rerun}

이미 설정한 서버에서도 `/setup`을 다시 실행할 수 있고, 실패한 단계를 다시 이어가는 데도 쓸 수 있어요. 켜져 있는 보호 기능은 이미 선택돼 있고 다시 설치하지 않아요. 설정된 캡차 패널과 이미 켜진 DM 차단은 그대로 유지돼요.

:::warning 보호 기능 끄기
`/setup`에서 보호 기능 선택을 해제해도 꺼지지 않아요. 끄려면 [`/settings`](#settings)를 쓰세요.
:::

## <BotIcon name="Settings" />/settings로 설정 바꾸기 {#settings}

<Command name="/settings" />

이 명령어는 RaidProtect 대시보드를 나만 볼 수 있는 임시 메시지로 열어요.

### 대시보드 {#menu}

아래에서 직접 둘러보세요. 버튼을 클릭할 수 있어요.

<Settings start="home:arrivals" />

각 줄에는 설정의 현재 값과 버튼이 표시돼요. “**설정**”은 전용 화면을 열고, “**수정**”은 입력 창을 열어요. 모든 변경은 즉시 적용돼요.

| 탭 | 설정할 수 있는 것 |
|---|---|
| **일반** | 서버의 [언어](./language.md), [메시지 명령어](./guides/prefix.md), [권한](./guides/prefix.md#permissions), [시간대](#timezone), [역할 계층](#hierarchy) |
| **입장** | [Auto RaidMode](./features/raid-mode.md), [캡차](./features/captcha.md), [계정 최소 연령](./features/onboarding.md#minage), [자동 역할](./features/onboarding.md#autorole), [환영 메시지](./features/onboarding.md#welcome-message) |
| **보호** | [DISCON](./features/discon.md), [스팸 방지](./features/anti-spam.mdx), [AutoMod](./features/automod.md)([이미지 필터](./features/scam-images.md), [링크](./features/automod.md#links), [다른 서버](./features/automod.md#servers), [파일 확장자](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [예방 슬로우 모드](./features/slowmode.md), [인증 매니저](./features/authentication-manager.mdx), [DM 차단](./features/dm-lock.mdx) |
| **관리** | [제재](./features/sanctions.mdx), [관리 정책](./features/sanctions.mdx#escalation), [부계정](./features/alt-accounts.md)(Identity Update, Premium 서버 전용 실험 기능), [서버 로그](./features/logs.md), [신고](./features/reports.md), [투명성](./features/transparency.md) |
| **유틸리티** | [백업](./features/backup.md), [태그 역할](./features/tag-role.md), [채널 잠금](./features/channel-lock.md), [근무 중 역할](./features/moderation.mdx#onduty), [RaidProtect 로그](./features/moderation.mdx#logs), 메시지 캐시 |

[Premium](/premium) 전용 화면도 볼 수 있어요. 업데이트 후 2주 동안은 새로 추가된 설정에 **New** 표시가 붙고, 해당 탭은 열어 보기 전까지 표시가 남아요.

<details>
<summary>버튼이 회색이거나 작업이 거부될 때</summary>

RaidProtect에 **채널 관리하기**나 **역할 관리하기** 권한이 없어도 `/settings`는 열려요. 해당 권한이 필요한 작업(“**자동으로 만들기**”, 캡차 켜기나 채널 고르기, HoneyPot·Jail·신고 채널)은 부족한 권한을 알려주면서 거부해요.

캡차 화면에서는 RaidProtect에 **멤버 추방하기**와 **역할 관리하기** 권한이 생기기 전까지 채널 선택 메뉴와 “**만들기**”, “**활성화**” 버튼이 회색으로 표시돼요.

</details>

### 역할 계층 {#hierarchy}

Discord에서는 봇이 자신의 최상위 역할보다 아래에 있는 역할만 관리할 수 있어요. 역할이 RaidProtect보다 위에 있으면 봇은 그 역할을 부여하거나 회수할 수 없고, 그 역할을 가진 멤버도 제재할 수 없어요. “**역할 계층**” 화면에서 해당하는 역할을 확인하세요.

<SettingsPath to={['일반', '역할 계층']} />

“**확인**”을 클릭하세요.

<Settings start="hierarchy" />

화면에는 RaidProtect의 최상위 역할 순위가 표시되고, 이어서 다음 항목이 나와요.

- **작동할 수 없는 설정**: RaidProtect가 부여하거나 회수해야 하는데 RaidProtect보다 위에 있는 역할이에요. Jail 역할이나 자동 역할 등이 해당하며, 그 역할을 사용하는 설정도 함께 표시돼요.
- **RaidProtect보다 위에 있는 역할**: 각 역할의 멤버 수와 함께 표시돼요. RaidProtect는 이 멤버들을 제재할 수 없어요.
- **연동으로 관리되는 역할**: 봇, 부스트, 구독이 만든 역할이에요. 직접 부여하는 사람은 없어요. RaidProtect보다 위에 있으면 그 역할을 가진 멤버를 제재하지 못하게 할 뿐이에요.

**고치려면** 서버 설정 > 역할을 열고, RaidProtect의 역할을 관리해야 할 역할들보다 위로 끌어 올리세요. 그다음 “**다시 확인**”을 클릭하세요. “**RaidProtect 역할 올리는 방법**”에서 이 단계를 다시 볼 수 있어요.

:::info
역할은 본인의 최상위 역할보다 아래로만 옮길 수 있어요. 서버 소유자는 예외예요.
:::

### 시간대 {#timezone}

<SettingsPath to={['일반', '시간대']} />

[투명성 요약](./features/transparency.md#recaps)처럼 RaidProtect가 정해진 시간에 올리는 모든 것의 기준이에요. “**수정**”을 클릭한 뒤 UTC 오프셋을 고르거나 `Europe/Paris` 같은 시간대 ID를 입력하면 서머타임이 자동으로 적용돼요. 설정하지 않으면 서버는 UTC예요.

### 설정 초기화하기 {#reset}

`/settings`에서 설정을 열고 “**초기화**”를 클릭하세요. 확인 없이 바로 초기화돼요. 캡차 삭제처럼 되돌릴 수 없는 작업만 확인을 요청해요.

### 봇 커스터마이즈 <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

대시보드 맨 아래의 “**커스터마이즈**” 버튼으로 서버에서 보이는 RaidProtect의 모습을 바꿀 수 있어요. 닉네임, 아바타, 배너, 글꼴, 효과, 닉네임 색상을 바꿔요.

사용할 수 있는 이미지는 PNG, JPEG, GIF, WebP이고 최대 10MB예요. Premium이 끝나면 아바타, 배너, 닉네임 스타일은 RaidProtect 기본값으로 돌아가고 닉네임은 유지돼요.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />내 서버에는 어떤 설정이 좋을까요? {#quelle-config}

`/setup` 마법사가 이미 핵심은 다뤄요. 더 나아가거나 AI로 설치를 준비하고 싶다면, 걱정되는 문제에서 출발하세요.

| 문제 | 설정할 것 |
|---|---|
| [레이드](/learn/discord-raid): 계정이 한꺼번에 몰려와요 | [Auto RaidMode](./features/raid-mode.md)가 공격이 이어지는 동안 입장을 막거나 걸러내요. [DISCON](./features/discon.md)으로 클릭 한 번에 서버 전체를 강화할 수도 있어요. |
| [스팸](/learn/spam-discord), 광고, 사기 링크 | [스팸 방지](./features/anti-spam.mdx)가 자동으로 제재해요. [HoneyPot](./features/honeypot.md)은 스팸 계정을 함정에 빠뜨려요. |
| 대량으로 들어오는 [봇](/learn/self-bot) | [캡차](./features/captcha.md)로 들어오는 모두에게 사람임을 증명하게 해요. [계정 최소 연령](./features/onboarding.md#minage)은 전날 만든 계정을 걸러내요. |
| 이미지 사기(가짜 이벤트, 피싱) | [이미지 필터](./features/scam-images.md)가 탐지해서 삭제해요. |
| [누크](/learn/discord-nuke) 위험이나 해킹된 운영진 계정 | [최소 권한 원칙](/learn/least-privilege)을 적용하고 [인증 매니저](./features/authentication-manager.mdx)를 쓰세요. |
| 관리를 도와줄 수 있는 커뮤니티 | [신고](./features/reports.md)를 켜세요. |

그다음 서버에 맞게 [제재](./features/sanctions.mdx)(추방, 타임아웃, 차단, Jail)를 조정하세요.

설정에 문제가 있나요? [오작동 가이드](./guides/malfunctions.md)를 확인하거나 [지원 서버](https://raidprotect.bot/discord)에 참여하세요.

## 자주 묻는 질문 {#faq}

### Discord 서버에 RaidProtect를 추가하려면 어떻게 하나요?

공식 사이트에서 [RaidProtect를 초대](https://raidprotect.bot/invite)하고, 관리자 권한을 허용한 다음 `/setup`을 실행하세요. 같은 이름의 복제 봇이 돌아다니니 다른 링크로는 추가하지 마세요.

### /setup과 /settings는 누가 쓸 수 있나요?

두 명령어 모두 서버 관리자만 쓸 수 있어요.

### RaidProtect는 왜 관리자 권한이 필요한가요?

모든 채널을 자동으로 관리하기 위해서예요. 봇의 역할도 관리자 역할 수준에 두세요. Discord는 자기보다 위의 역할을 가진 멤버를 제재하지 못하게 해요.

### RaidProtect 기능을 끄려면 어떻게 하나요?

`/settings`를 열고, 기능이 있는 탭에서 끄세요. `/setup`을 다시 실행해 보호 기능 선택을 해제하는 것만으로는 꺼지지 않아요.
