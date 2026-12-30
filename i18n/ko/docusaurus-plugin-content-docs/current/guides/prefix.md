---
title: "Discord 접두사 명령어(?ban, ?mute) 사용법"
sidebar_label: 메시지 명령어
description: "Discord 채널에서 ?ban이나 ?mute처럼 입력하세요. RaidProtect의 접두사 명령어를 켜고, 접두사와 권한을 설정하는 방법이에요."
keywords: ["느낌표", "슬래시 없이", "예전 명령어", "접두사", "프리픽스"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

슬래시 명령어 대신 채널에서 `?ban`처럼 바로 입력하고 싶으신가요? RaidProtect는 Discord에서 접두사 명령어도 지원해요. 설정에서는 **메시지 명령어**라고 불러요.

<Anchor id="disabled" />기본값은 꺼져 있고 슬래시(`/`) 명령어만 작동해요. 접두사를 설정해도 슬래시 명령어는 계속 쓸 수 있어요.

## <BotIcon name="Settings" />접두사 고르기 {#config}

1. [`/settings` 명령어](../setup.md#settings)를 실행하세요.
2. “**일반**” 탭에서 “**메시지 명령어**” 옆의 “**수정**”을 클릭하세요.
3. 목록에서 접두사(`?`, `!`, `>`, `$`)를 고르거나, “**사용자 지정 접두사**”에 직접 입력하세요(최대 3글자, 목록보다 우선해요).
4. 명령어가 들어 있는 메시지를 RaidProtect가 인식하는 즉시 삭제하게 하려면 “**실행 시 삭제**”를 체크하세요.

메시지 명령어를 끄려면 같은 목록에서 “**비활성화**”를 고르세요.

<SettingsModal name="prefix" />

:::tip
서버의 다른 봇이 이미 쓰는 접두사는 피하세요. 명령어가 서로 충돌해요.
:::

## <BotIcon name="SupportsCommand" />접두사로 쓸 수 있는 명령어 {#activated}

표는 `?` 접두사를 기준으로 해요. 직접 정한 접두사로 바꿔서 쓰세요. [입력 규칙](../commands.mdx#prefix)(옵션 순서, 기간, 사유)은 명령어 목록에 있어요.

| 명령어 | 다른 이름 |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />명령어 권한 적용하기 {#permissions}

Discord의 **서버 설정 → 연동 → RaidProtect**에서는 역할, 멤버, 채널별로 명령어 사용을 허용하거나 막을 수 있어요. 하지만 Discord는 이 권한을 슬래시 명령어에만 적용해요.

RaidProtect의 옵션을 켜면 이 권한이 메시지 명령어와 “**제재**” 메뉴(멤버를 마우스 오른쪽 버튼으로 클릭)의 제재에도 적용돼요.

<SettingsPath to={['일반', '권한']} />

“**수정**”을 클릭하고 “**연동 권한 적용**”을 체크하세요.

<SettingsModal name="permissions" />

그러면 `/ban` 사용이 허용된 멤버는 “**제재**” 메뉴에서 차단할 수 있고, `/ban` 사용이 금지된 멤버는 `?ban`도 쓸 수 없게 돼요. 이 옵션은 기본적으로 꺼져 있어요.

:::warning
Discord의 **연동** 메뉴는 PC 앱과 웹에서만 사용할 수 있고, 모바일에서는 사용할 수 없어요.
:::

## 자주 묻는 질문 {#faq}

### Discord에서 접두사 명령어는 어떻게 입력하나요?

접두사, 명령어 이름, 옵션 순서대로 옵션 이름 없이 입력하세요. 예를 들어 `?warn @멤버 서버 규칙 3번을 또 어겼어요`처럼 쓰면 멤버 뒤의 내용이 모두 사유가 돼요.

### 슬래시 명령어와 접두사 명령어는 뭐가 다른가요?

슬래시 명령어는 Discord가 옵션마다 입력 화면을 보여 주니 외울 필요가 없어요. 접두사 명령어는 일반 메시지로 입력해서 문법을 알아야 하지만, 키보드로 더 빠르게 쓸 수 있어요.

### RaidProtect의 모든 명령어를 접두사로 쓸 수 있나요?

아니요. [위 표](#activated)의 명령어만 쓸 수 있어요. `/sanctions`, `/modview`, `/snipe`, `/audit` 같은 나머지는 슬래시로만 써요.
