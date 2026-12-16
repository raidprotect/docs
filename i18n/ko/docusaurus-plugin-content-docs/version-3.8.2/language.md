---
title: 언어
description: "RaidProtect의 언어를 커뮤니티에 맞게 바꿔 보세요. 봇은 프랑스어부터 일본어까지 11개 언어를 지원하고, Discord 서버의 언어를 따라갈 수도 있어요."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect에서는 봇이 사용하는 언어를 골라 Discord 커뮤니티에 가장 잘 맞출 수 있어요.

**공개 메시지:** 설정한 언어는 RaidProtect가 서버에 보내는 공개 메시지(로그, 캡차, 신고 등)에 적용돼요.

**임시 메시지:** 비공개 메시지나 일시적인 메시지는 봇과 상호작용하는 사용자의 언어로 표시돼요.

## 🌐 지원 언어 목록 {#supported}

- **프랑스어**
- **영어**
- **스페인어**
- **독일어**
- **브라질 포르투갈어**
- **이탈리아어**
- **튀르키예어**
- **베트남어**
- **일본어**
- **중국어 간체**
- **중국어 번체**

완전히 번역된 언어만 선택지로 나와요. 다른 언어로 Discord를 쓰는 멤버에게 보내는 임시 응답은 영어로 표시돼요.

## ⚙️ 봇 언어 바꾸기 {#change}

1. [`/settings` 명령어](./setup.md#settings)를 실행하세요.
2. “**일반**” 탭에서 “**언어**” 옆의 “**수정**”을 클릭하세요.
3. 목록에서 원하는 언어를 고르고 확인하세요.

<SettingsModal name="lang" />

변경 사항은 바로 적용되고 서버 로그에도 남아요.

### 서버 언어 따르기 {#follow}

첫 번째 선택지인 “**서버 언어 따르기**”는 Discord 커뮤니티 설정에 지정된 주 언어를 사용해요. 기본 설정이에요. 그 언어가 지원 언어에 없으면 RaidProtect는 영어로 말해요.

:::info
RaidProtect의 언어 지원은 계속 발전하고 있어요! 봇에서 보고 싶은 언어를 [제안](https://suggestions.raidprotect.bot)하거나, 이미 제안된 언어에 [투표](https://suggestions.raidprotect.bot)해 추가될 수 있도록 도와주세요.
:::
