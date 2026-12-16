---
title: 메시지 명령어
description: "슬래시 명령어와 함께 RaidProtect의 메시지 명령어를 켜고, 접두사를 고르고, Discord의 권한을 적용하세요."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## 접두사 꺼짐 (기본값) {#disabled}

기본적으로 RaidProtect는 슬래시 명령어(`/`)만 사용해요. 직관적이고 Discord의 표준에 맞는 일관된 사용을 보장해요.

## 메시지 명령어 (선택) {#activated}

일부 명령어를 메시지로 직접 입력하고 싶다면 `?` 같은 접두사를 고르세요. 그러면 다음 명령어를 접두사와 함께 쓸 수 있어요.

- [`?raidmode`](../features/raid-mode.md)와 [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban), [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout)와 [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail), [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock)과 [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo), [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 접두사 고르기 {#config}

1. [`/settings` 명령어](../setup.md#settings)를 실행하세요.
2. “**일반**” 탭에서 “**메시지 명령어**” 옆의 “**수정**”을 클릭하세요.
3. 목록(`?`, `!`, `>`, `$`)에서 접두사를 고르거나, “**사용자 지정 접두사**”에 원하는 접두사를 입력하세요(최대 3글자, 목록보다 우선해요). 메시지 명령어를 끄려면 “**비활성화**”를 고르세요.
4. 명령어가 들어 있는 메시지를 RaidProtect가 인식하는 즉시 삭제하게 하려면 “**실행 시 삭제**”를 체크하세요.

<SettingsModal name="prefix" />

:::note
접두사를 설정해도 슬래시 명령어(`/`)는 계속 사용할 수 있어요.
명령어 충돌을 피하려면 다른 봇이 이미 쓰고 있는 접두사는 피하세요.
:::

## 🔒 명령어 권한 적용하기 {#permissions}

RaidProtect 명령어의 권한은 Discord에서 설정해요: **서버 설정 → 연동 → RaidProtect**. 여기서 역할, 멤버, 채널별로 각 명령어를 허용하거나 금지할 수 있어요. 다만 Discord는 슬래시 명령어에만 이 권한을 적용해요.

메시지 명령어와 “**제재**” 메뉴(멤버를 오른쪽 클릭)에서 제공하는 제재에도 권한을 적용하려면 다음과 같이 하세요.

1. [`/settings` 명령어](../setup.md#settings)를 실행하세요.
2. “**일반**” 탭에서 “**권한**” 옆의 “**수정**”을 클릭하세요.
3. “**연동 권한 적용**”을 체크하세요.

<SettingsModal name="permissions" />

그러면 `/ban` 사용이 허용된 멤버는 “**제재**” 메뉴에서 차단할 수 있고, `/ban` 사용이 금지된 멤버는 `?ban`도 쓸 수 없게 돼요. 이 옵션은 기본적으로 꺼져 있어요.

:::warning
Discord의 **연동** 메뉴는 PC 앱과 웹에서만 사용할 수 있고, 모바일에서는 사용할 수 없어요.
:::
