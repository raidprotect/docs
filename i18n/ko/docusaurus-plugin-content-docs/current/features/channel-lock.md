---
title: "Discord 채널 잠금: /lock, /unlock"
heading: "채널이나 카테고리 잠그기"
sidebar_label: 채널 잠금
description: "/lock으로 Discord 채널이나 카테고리를 잠그세요. 정한 시간 동안, 또는 /unlock까지 아무도 글을 쓸 수 없어요."
keywords: ["채팅 금지", "채널 잠금", "채널 닫기", "lock", "unlock", "채팅 잠금"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : 당분간 숨김 */}

말다툼이 커지거나, 스팸이 오거나, 공지를 눈에 띄게 두고 싶나요? `/lock`으로 Discord 채널을 잠그면 멤버는 채널을 읽을 수는 있지만 글은 쓸 수 없어요. `/unlock`으로 다시 열거나, 정한 시간이 지나면 저절로 열려요.

<InBrief>

- <BotIcon name="Locking" />**용도:** 분위기를 가라앉힐 동안 멤버가 채널이나 카테고리에 글을 쓰지 못하게 해요.
- <BotIcon name="Time" />**기본값:** 시간을 정하지 않으면 `/unlock`을 쓸 때까지 채널이 잠겨 있어요.
- <BotIcon name="SupportsCommand" />**명령어:** `/lock`과 `/unlock`

</InBrief>

## <BotIcon name="Locking" />채널 잠그기 {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect는 `@everyone` 역할에서 이 채널과 하위 스레드의 메시지 전송 권한을 빼요.

- **`[#channel]`**: 채널 멘션이나 [ID](../guides/id.mdx)예요. 채널을 지정하지 않으면 명령어를 쓴 채널을 잠가요.
- **`[duration]`**: 이 시간이 지나면 채널이 [저절로 풀려요](#lock-duration).
- **`[reason]`**: 채널을 잠그는 이유예요(*채팅 정리*, *중요한 공지* 등).
- **`--silent`**: 채널에 아무것도 알리지 않고, 확인 메시지는 본인만 받아요.

텍스트, 공지, 음성, 포럼, 미디어, 스테이지 채널과 카테고리에 쓸 수 있지만 스레드에는 쓸 수 없어요. 같은 채널은 10분에 한 번만 잠글 수 있어요.

:::warning
`/lock`은 `@everyone`에만 작용해요. 모든 멤버가 가진 역할에 이 채널에 글을 쓸 수 있는 권한이 명시적으로 있으면 그 멤버들은 계속 대화할 수 있어요. 그 역할에서 이 권한을 빼세요.

운영진 역할은 반대로 이 권한이 유용해요. `/lock` 중에도 운영진은 발언할 수 있어요. [감사](./audit.md)는 이 권한을 더 이상 중복으로 표시하지 않아요.
:::

### 일시 잠금 {#lock-duration}

`15m`, `1h`, `2d`처럼 `[duration]`을 추가하면 RaidProtect가 **채널을 자동으로 풀어요**. 신경 쓰지 않아도 돼요. 기간은 제재의 최대 기간을 넘을 수 없어요.

### 카테고리 잠그기 {#lock-category}

채널 대신 카테고리를 지정하면 보이는 모든 채널(스레드 제외)이 한 번에 잠기고, 카테고리에 `/unlock`을 쓰면 함께 풀려요.

이미 글쓰기가 막혀 있는 채널(규칙, 공지)은 잠글 때도 풀 때도 그대로 둬요. 카테고리의 임시 잠금이 끝나면 카테고리 이름과 풀린 채널 수를 적은 로그가 한 줄 남아요.

## <BotIcon name="Key" />채널 잠금 해제하기 {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect는 `@everyone`의 메시지 전송 권한을 잠그기 전 상태로 돌려놔요. `[reason]`를 줄 수 있어요(*대화 재개*, *공지 종료* 등). `--silent`를 쓰면 채널에 아무것도 알리지 않아요.

`/lock`과 `/unlock`은 [접두사로도 사용](../guides/prefix.md)할 수 있어요. 채널 권한을 바꾸려면 RaidProtect에 “**채널 관리하기**”와 “**역할 관리하기**” 권한이 필요해요.

## <BotIcon name="Settings" />채널 이름에 자물쇠 표시하기 {#config}

이 옵션을 켜면 `/lock`이 채널 이름을 `🔒-채널이름`으로 바꾸고, `/unlock`이 자물쇠를 없애요. 멤버가 채널 목록에서 바로 채널 상태를 볼 수 있어요. **기본적으로 꺼져 있어요**.

1. [`/settings` 명령어](../setup.md#settings)를 실행하세요.
2. “**유틸리티**” 탭을 여세요.
3. “**채널 잠금**” 옆의 “**활성화**”(또는 “**비활성화**”)를 클릭하세요.

<Settings start="home:utilities" />

이름을 바꾸려면 “**채널 관리하기**” 권한이 필요해요.

## 자주 묻는 질문 {#faq}

### Discord 채널은 어떻게 잠그나요?

잠글 채널에서 `/lock`을 입력하거나, 다른 채널에서 `/lock #채널`을 입력하세요. `/unlock`을 쓸 때까지 멤버는 글을 쓸 수 없어요. “**메시지 관리하기**” 권한이 필요해요.

### Discord 채널을 임시로 잠그려면 어떻게 하나요?

명령어에 시간을 추가하세요. 예를 들어 `/lock #general 1h`예요. 시간이 끝나면 RaidProtect가 채널을 저절로 풀어요.

### 지금 있는 채널이 아닌 다른 채널도 잠글 수 있나요?

네, 첫 번째 인수로 채널을 지정하세요: `/lock #general 30m 레이드 대응 중`.

### 여러 채널을 한꺼번에 잠그려면 어떻게 하나요?

채널을 카테고리에 모으고 카테고리에 `/lock`을 쓰세요. 보이는 모든 채널이 한 번에 잠겨요. 공격 중에 서버 전체의 발언을 막으려면 [DISCON](./discon.md)을 1단계로 올리세요.

### 잠근 채널에서 왜 일부 멤버가 아직 글을 쓸 수 있나요?

잠금은 `@everyone` 역할의 발언권만 회수해요. 이 채널에서 글을 쓸 수 있는 권한이 명시적으로 부여된 역할은 그 권한을 그대로 가져요.

### 잠근 채널 이름에 자물쇠를 붙이려면 어떻게 하나요?

`/settings`의 유틸리티 탭에서 “채널 잠금”을 켜세요. 이 옵션은 기본적으로 꺼져 있어요.
