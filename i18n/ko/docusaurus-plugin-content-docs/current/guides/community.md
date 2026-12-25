---
title: "Discord 서버 커뮤니티 활성화 방법"
sidebar_label: 커뮤니티 활성화
description: "Discord 서버의 커뮤니티를 네 단계로 켜고 RaidProtect의 DM 차단과 초대 링크 차단을 사용하세요."
keywords: ["커뮤니티 서버", "커뮤니티 활성화", "커뮤니티 설정", "커뮤니티 기능"]
---

커뮤니티는 서버에서 추가 보안 설정을 쓸 수 있게 하는 Discord의 모드예요. RaidProtect의 일부 보호 기능이 이 모드를 필요로 해요. 이 가이드는 커뮤니티를 켜는 방법을 알려 드려요.

커뮤니티가 필요한 기능은 다음과 같아요.
- [DM 차단](../features/dm-lock.mdx)
- [레이드 모드](../features/raid-mode.md)와 [입장 잠금](../features/join-lock.mdx): 레이드 중 조치가 “**초대 링크 차단**”(기본 설정)일 때**만** 해당돼요.

[캡차](../features/captcha.md)와 레이드 모드의 다른 조치(“**신규 멤버 추방**”, “**캡차로 보내기**”, “**레이드 중 캡차 보류**”)는 커뮤니티 없이도 작동해요.

## <BotIcon name="ServerOwner" />시작하기 전에 {#requirement}

Discord 서버의 관리자여야 해요.

## <BotIcon name="Succeed" />커뮤니티 켜기 {#steps}

1. **서버 설정을 여세요.** 왼쪽 위의 서버 이름을 클릭한 다음 “**서버 설정**”을 클릭하세요.

2. 사이드바에서 **“커뮤니티 활성화하기” 탭을 열고** “**시작하기**”를 클릭하세요. 탭 이름이 “**커뮤니티 개요**”라면 이미 켜져 있으니 할 일이 없어요.

   ![Discord 커뮤니티 활성화 스크린샷](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Discord 마법사를 따라가세요.**
   - 모든 멤버에게 이메일 인증을 켜세요.
   - 선정적인 콘텐츠 필터를 켜세요.
   - 규칙 채널과 공지 채널을 고르세요.
   - 커뮤니티 서버 가이드라인에 동의하세요.

4. **“설정 완료”를 클릭하세요.** 그러면 서버에 “커뮤니티” 배지가 표시돼요.

## <BotIcon name="Settings" />RaidProtect 보호 기능 켜기 {#use}

커뮤니티를 켰나요? 이제 커뮤니티가 필요했던 보호 기능을 [`/settings` 명령어](../setup.md#settings)로 설정하세요.

- **[DM 차단](../features/dm-lock.mdx)**: <SettingsPath to={['보호', 'DM 차단']} />의 “**수정**” 버튼이에요.
- **[레이드 모드](../features/raid-mode.md#config)**: <SettingsPath to={['입장', '자동 레이드 모드']} />의 “**설정**” 버튼이에요.

커뮤니티를 활성화하라는 안내 상자가 떠 있었다면 “**새로고침**”을 클릭하세요. 커뮤니티가 활성화되면 사라져요.

## 자주 묻는 질문 {#faq}

### 커뮤니티를 켜면 Discord 서버가 공개되나요?

아니요. Discord가 활성화 페이지에서 알려 주듯이, 커뮤니티를 켠다고 서버가 서버 탐색 검색에 노출되지는 않아요.

### 커뮤니티를 켜지 않고 RaidProtect를 쓸 수 있나요?

네. [캡차](../features/captcha.md)는 커뮤니티 없이도 작동하고, [레이드 모드](../features/raid-mode.md#action)도 “**초대 링크 차단**” 말고 다른 조치를 고르면 작동해요. 다만 [DM 차단](../features/dm-lock.mdx)은 항상 커뮤니티가 필요해요.
