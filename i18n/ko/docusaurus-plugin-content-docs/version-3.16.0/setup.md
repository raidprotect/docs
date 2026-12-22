---
title: 설치
description: "/setup 마법사와 /settings 대시보드로 몇 분 만에 Discord 서버에 RaidProtect를 설치하고 설정하세요."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Discord 서버에서 RaidProtect 설정하기","description":"/setup 명령어와 /settings 명령어로 보호 봇 RaidProtect를 설치하고 설정해요.","step":[{"@type":"HowToStep","position":1,"name":"/setup 실행하기","text":"봇이 활성화된 채널에서 /setup을 입력해 설치 마법사를 열어요."},{"@type":"HowToStep","position":2,"name":"모듈 선택하기","text":"“설치할 모듈 선택” 메뉴에서 설치할 기능을 고른 다음 “활성화”를 클릭해요."},{"@type":"HowToStep","position":3,"name":"요약 확인하기","text":"봇이 만들고 활성화할 항목의 요약을 보여 줘요. “활성화”를 한 번 더 클릭하면 적용돼요."},{"@type":"HowToStep","position":4,"name":"/settings로 조정하기","text":"/settings는 언제든 사용할 수 있어요. 대시보드는 설정을 일반, 입장, 보호, 관리, 유틸리티의 다섯 탭으로 나눠 보여 줘요."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect는 두 가지 명령어로 설정해요. 필수 보호 기능을 한 번에 설치하는 마법사 [`/setup`](#install)과, 나머지 모든 설정을 언제든 조정할 수 있는 대시보드 [`/settings`](#settings)예요. 이 가이드에서 사용법을 알려 드려요.

## 어디서부터 시작할까요 {#etapes}

처음부터 시작하는 서버라면 다음 순서를 추천해요.

1. **[`/setup`](#install)을 실행**하고 설치할 모듈을 고르세요. RaidProtect가 로그 채널과 필요한 채널, 역할을 만들고, 요약을 확인한 뒤 변경 사항을 적용해요.
2. **[`/settings`](#settings)의 “입장” 탭을 여세요.** [캡차](./features/captcha.md), [자동 레이드 모드](./features/raid-mode.md), [신규 멤버 환영](./features/onboarding.md)을 설정해요.
3. **“관리” 탭을 열어** 로그 채널과 [제재](./features/sanctions.mdx)(Jail 역할과 음소거 역할)를 확인하세요.
4. “보호” 탭에서 **[스팸 방지](./features/anti-spam.mdx)를 설정**하세요. 시작할 때는 프리셋 하나면 충분해요.

:::info Discord 커뮤니티
Discord의 [커뮤니티 모드](./guides/community.md)가 필요한 설정은 자동 레이드 모드의 초대 링크 차단이나 [DM 차단](./features/dm-lock.mdx) 등 몇 가지뿐이에요. 캡차는 커뮤니티 모드 없이도 작동해요.
:::

## 안내형 설치 {#install}

`/setup` 명령어는 관리자 전용이에요. 선택한 모듈을 검증된 기본값으로 한 번에 설치하고, 이후 `/settings`에서 조정할 수 있어요.

### 🔧 모듈 선택하기 {#recommended}

1. `/setup` 명령어를 실행하세요.
2. “**설치할 모듈 선택**” 메뉴에서 원하는 기능을 고르세요. 메시지 명령어, 자동 레이드 모드, 캡차, 최소 계정 나이, 스팸 방지, 신고, 태그 역할, DM 차단, 허니팟이 있어요. 이미 활성화된 모듈은 미리 체크되어 있어요.
3. “**활성화**”를 클릭하세요.
4. 봇이 새로 만들거나 다시 사용할 항목을 요약해 보여 줘요. 적용하려면 “**활성화**”를 한 번 더 클릭하고, 선택을 바꾸려면 “**뒤로**”를 클릭하세요.

<Settings start="setup" />

확인하면 RaidProtect는 다음 작업을 해요.

- `#raidprotect-logs` 채널이 없으면 만들어요. 관리자와 봇을 추가한 사람에게만 보여요.
- `@everyone`에서 위험한 권한(관리자, 멤버 차단하기, 멤버 추방하기, 서버 관리하기, 채널·역할·메시지·웹후크·스레드 관리하기, @everyone 멘션하기, 멤버 타임아웃)을 제거해요.
- 선택한 각 모듈을 기본값으로 활성화해요. 접두사 `?`, 자동 레이드 모드는 10초 안에 멤버 10명, 캡차는 `#인증` 채널과 `@미인증` 역할, 최소 계정 나이는 6시간, 스팸 방지와 신고 활성화, `@Tag` 역할, DM 차단, [허니팟](./features/honeypot.md)의 함정 채널이에요.

:::tip 모듈 비활성화하기
`/setup`에서 모듈의 체크를 해제해도 비활성화되지 않아요. 기능을 끄려면 [`/settings`](#settings)를 사용하세요.
:::

[자동 역할과 환영 메시지](./features/onboarding.md)는 마법사에 포함되어 있지 않아요. `/settings`의 “**입장**” 탭에서 설정하세요.

### 🧭 새 설치 마법사 {#wizard}

새 `/setup` 마법사는 모듈 목록 대신 안내형 순서로 진행돼요.

- **섹션별 진행**: 일반(서버 언어 포함), 입장, 보호, 관리를 한 단계씩 진행해요. **간략히 보기**는 모든 항목을 한 화면에 모아 클릭 한 번으로 끝낼 수 있어요.
- **서버에 맞는 제안**: 서버 규모, 공개 서버인지, 커뮤니티 서버인지, 태그가 있는지에 따라 권장 보호 기능을 미리 체크하고 이유도 알려 줘요.
- **더 많은 모듈**: [환영 메시지](./features/onboarding.md#welcome-message)(채널 포함), 다른 서버로 가는 초대 링크를 삭제하는 [다른 서버](./features/automod.md#servers) 필터, 원하는 채널에 적용하는 [예방 슬로우 모드](./features/slowmode.md)([프리미엄](/ko/premium))가 있어요. [DISCON](./features/discon.md)도 여기서 설명해요. DISCON은 아무것도 설치하지 않아도 항상 활성화되어 있어요.
- **시작 전 점검**: RaidProtect에 부족한 권한과 RaidProtect보다 위에 있는 역할을 알려 주고, “**다시 확인**” 버튼을 보여 줘요.
- **요약**: 만들어지거나, 변경되거나, 설정될 항목을 보여 줘요. “**설치**”를 누르기 전에는 아무것도 적용되지 않아요.
- **이미 설정된 서버는 다시 하지 않고 확인만 해요**: 이미 있는 캡차 패널과 이미 켜진 DM 차단은 그대로 유지돼요.
- **그다음**: [보안 점검](./features/audit.md) 미리 보기로 설치가 끝나며, 캡차 테스트, 환영 메시지 설정, 모든 설정 열기 바로가기가 표시돼요. 실패한 단계는 `/setup`을 다시 실행해서 이어갈 수 있어요.

## 설정 변경하기 {#settings}

`/settings` 명령어는 RaidProtect 대시보드를 열어요. 관리자 전용이며, 본인에게만 보이는 임시 비공개 메시지로 표시돼요.

### 🔍 대시보드 {#menu}

설정은 다섯 개의 탭으로 정리되어 있어요.

- **일반**: [언어](./language.md), [메시지 명령어](./guides/prefix.md), [권한](./guides/prefix.md#permissions), 서버 시간대, [역할 계층](#hierarchy).
- **입장**: [자동 레이드 모드](./features/raid-mode.md), [캡차](./features/captcha.md), [최소 계정 나이](./features/onboarding.md#minage), [자동 역할](./features/onboarding.md#autorole), [환영 메시지](./features/onboarding.md#welcome-message).
- **보호**: [DISCON](./features/discon.md), [스팸 방지](./features/anti-spam.mdx), [Automod](./features/automod.md)([이미지 필터](./features/scam-images.md), [링크](./features/automod.md#links), [다른 서버](./features/automod.md#servers), [파일 확장자](./features/automod.md#files)), [허니팟](./features/honeypot.md), [예방 슬로우 모드](./features/slowmode.md), [인증 매니저](./features/authentication-manager.mdx), [DM 차단](./features/dm-lock.mdx).
- **관리**: [제재](./features/sanctions.mdx), [부계정](./features/alt-accounts.md)\*, 로그, [신고](./features/reports.md), [투명성](./features/transparency.md).
- **유틸리티**: [태그 역할](./features/tag-role.md), [채널 잠금](./features/channel-lock.md), [근무 중 역할](./features/moderation.mdx#onduty), 메시지 캐시.

\* Identity Update에 포함된 기능으로, 실험 중이며 이미 베타에서 사용할 수 있어요.

각 줄에는 설정의 현재 값과 버튼이 표시돼요. “**설정**”은 전용 화면을 열고, “**수정**”은 입력 창을 열어요. 모든 변경은 즉시 적용돼요.

RaidProtect에 **채널 관리하기** 또는 **역할 관리하기** 권한이 없어도 `/settings`는 열려요. 이 권한이 필요한 작업(“**대신 만들어 주세요**”, 캡차 활성화나 채널 선택, 허니팟·Jail·신고 채널)은 부족한 권한을 알려 주며 거부돼요. 캡차 화면에서는 RaidProtect에 **멤버 추방하기**와 **역할 관리하기** 권한이 생길 때까지 채널 선택 메뉴와 “**만들기**”, “**활성화**” 버튼이 비활성화돼요.

업데이트 후 2주 동안은 새로 추가된 설정에 **신규** 배지가 표시돼요. 해당 탭도 열기 전까지 배지가 붙어 있어요.

아래 대시보드를 둘러보세요. 버튼을 클릭할 수 있어요.

<Settings start="home:arrivals" />

:::info 프리미엄 기능
[프리미엄](/ko/premium) 전용 화면도 볼 수 있어요.
:::

### 🕒 시간대 {#timezone}

시간대는 [투명성 요약](./features/transparency.md#recaps)처럼 RaidProtect가 정해진 시각에 게시하는 모든 항목에 사용돼요.

1. `/settings` 명령어를 실행하세요.
2. “**일반**” 탭에서 “**시간대**” 옆의 “**수정**”을 클릭하세요.
3. UTC 오프셋을 선택하거나, `Asia/Seoul`처럼 시간대 식별자를 입력하면 서머타임이 자동으로 반영돼요.

설정하지 않으면 서버는 UTC예요.

### 🪜 역할 계층 {#hierarchy}

Discord에서 봇은 자신의 최상위 역할보다 아래에 있는 역할만 관리할 수 있어요. RaidProtect보다 위에 있는 역할은 부여하거나 회수할 수 없고, 그 역할을 가진 멤버를 제재할 수도 없어요. “**역할 계층**” 화면에서 상황을 한눈에 확인할 수 있어요.

1. `/settings` 명령어를 실행하세요.
2. “**일반**” 탭에서 “**역할 계층**” 옆의 “**확인**”을 클릭하세요.

<Settings start="hierarchy" />

화면에는 RaidProtect의 최상위 역할 순위가 표시되고, 이어서 다음 항목이 나와요.

- **작동할 수 없는 설정**: RaidProtect가 부여하거나 회수해야 하는데 RaidProtect보다 위에 있는 역할이에요. Jail 역할이나 자동 역할 등이 해당하며, 그 역할을 사용하는 설정도 함께 표시돼요.
- **RaidProtect보다 위에 있는 역할**: 각 역할의 멤버 수와 함께 표시돼요. RaidProtect는 이 멤버들을 제재할 수 없어요.
- **연동이 관리하는 역할**: 봇, 부스트, 구독이 관리하는 역할이에요. 직접 부여하는 사람이 없으며, RaidProtect보다 위에 있으면 그 역할을 가진 멤버를 제재하지 못할 뿐이에요.

해결하려면 서버 설정 > 역할을 열고, RaidProtect의 역할을 관리해야 하는 역할들보다 위로 드래그한 다음 “**다시 확인**”을 클릭하세요. “**RaidProtect 역할 올리는 방법**”에서 이 단계를 다시 볼 수 있어요.

:::info
역할은 본인의 최상위 역할보다 아래로만 옮길 수 있어요. 서버 소유자는 예외예요.
:::

### 🔄 설정 초기화하기 {#reset}

1. 원하는 설정으로 이동하세요.
2. “**초기화**”를 클릭하세요.

초기화는 확인 없이 바로 적용돼요. 캡차 삭제처럼 되돌릴 수 없는 작업만 확인을 요청해요.

### 🎨 봇 커스터마이즈 <span className="badge-premium">프리미엄</span> {#customize}

대시보드 맨 아래의 “**커스터마이즈**” 버튼으로 서버에서 보이는 RaidProtect의 모습을 바꿀 수 있어요. 닉네임, 아바타, 배너, 글꼴, 효과, 닉네임 색상을 바꿔요.

<Settings start="customize" />

이미지는 PNG, JPEG, GIF, WebP 형식을 최대 10 MB까지 사용할 수 있어요. 프리미엄이 끝나면 아바타, 배너, 닉네임 스타일은 RaidProtect의 기본값으로 돌아가고, 닉네임은 그대로 유지돼요.

## 내 서버에 맞는 설정은? {#quelle-config}

`/setup` 마법사만으로도 필수 설정은 대부분 끝나요. 처음부터 시작하거나 AI와 함께 설치를 준비한다면, 내 서버에 해당하는 항목을 찾아보세요. 각 상황마다 해결해 주는 기능을 안내해요.

- **[레이드](/ko/learn/discord-raid), 계정이 한꺼번에 몰려오는 경우**: [자동 레이드 모드](./features/raid-mode.md)가 공격 동안 입장을 차단하거나 걸러 내고, [DISCON](./features/discon.md)으로 클릭 한 번에 서버 전체를 강화할 수 있어요.
- **[스팸](/ko/learn/spam-discord), 홍보, 사기 링크**: [스팸 방지](./features/anti-spam.mdx)가 자동으로 제재하고, [허니팟](./features/honeypot.md)이 스팸 계정을 함정에 빠뜨려요.
- **[봇](/ko/learn/self-bot)이 대량으로 입장하는 경우**: [캡차](./features/captcha.md)로 모든 신규 멤버가 사람임을 증명하게 하고, [최소 계정 나이](./features/onboarding.md#minage)로 전날 만든 계정을 걸러 내요.
- **이미지 사기**(가짜 경품 이벤트, 피싱): [이미지 필터](./features/scam-images.md)가 감지해서 삭제해요.
- **[누크](/ko/learn/discord-nuke) 위험이나 탈취된 운영진 계정**: [최소 권한](/ko/learn/least-privilege)을 적용하고 [인증 매니저](./features/authentication-manager.mdx)를 사용하세요.
- **모더레이션을 도와줄 수 있는 커뮤니티**: [신고](./features/reports.md)를 활성화하세요.

그다음 서버에 맞게 [제재](./features/sanctions.mdx)(추방, 타임아웃, 차단, Jail)를 조정하세요.

:::info 설정에 문제가 있나요?
문제가 생기면 [문제 해결](./guides/malfunctions.md) 섹션을 확인하거나 [지원 서버](https://raidprotect.bot/discord)에 참여해 도움을 받으세요.
:::
