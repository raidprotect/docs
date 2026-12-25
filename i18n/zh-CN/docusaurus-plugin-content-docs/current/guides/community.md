---
title: "如何在 Discord 服务器启用社区"
sidebar_label: 启用社区
description: "四步启用服务器的社区功能，解锁 RaidProtect 的私信锁定与邀请封锁。"
keywords: ["社区服务器", "开启社区", "社区功能", "社区模式"]
---

社区是 Discord 的一种模式，会为您的服务器开放更多安全设置。RaidProtect 的部分防护功能依赖它。本指南教您如何启用。

以下功能需要启用社区：
- [私信锁定](../features/dm-lock.mdx)；
- [突袭模式](../features/raid-mode.md)和[加入锁定](../features/join-lock.mdx)，**仅限**突袭期间的处理方式为“**封锁邀请**”时（默认设置）。

[验证码](../features/captcha.md)以及突袭模式的其他处理方式（“**踢出新加入的成员**”、“**发送验证码**”、“**突袭期间冻结验证码**”）无需启用社区即可使用。

## <BotIcon name="ServerOwner" />开始之前 {#requirement}

您必须是 Discord 服务器的管理员。

## <BotIcon name="Succeed" />启用社区 {#steps}

1. **打开服务器设置。** 点击左上角的服务器名称，然后点击“**服务器设置**”。

2. **在侧边栏打开“启用社区”选项卡**，然后点击“**开始**”。如果选项卡名为“**社区概览**”，说明已经启用，无需操作。

   ![Discord 启用社区的截图](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **按照 Discord 的向导操作**：
   - 为所有成员启用电子邮件验证；
   - 启用显式内容过滤器；
   - 选择规则频道和公告频道；
   - 接受社区服务器使用准则。

4. **点击“完成设置”。** 您的服务器上随后会显示“社区”徽章。

## <BotIcon name="Settings" />启用 RaidProtect 的防护功能 {#use}

社区已启用？现在用 [`/settings` 命令](../setup.md#settings)设置之前因此无法使用的防护功能：

- **[私信锁定](../features/dm-lock.mdx)**：<SettingsPath to={['防护', '私信锁定']} />，点击“**编辑**”按钮。
- **[突袭模式](../features/raid-mode.md#config)**：<SettingsPath to={['新成员', 'Auto RaidMode']} />，点击“**配置**”按钮。

如果出现提示您启用社区的提示框，请点击“**刷新**”：社区启用后，它就会消失。

## 常见问题 {#faq}

### 启用社区后，服务器会变成公开的吗？

不会。Discord 在启用页面中说明：社区功能不会让您的服务器出现在服务器发现的搜索结果中。

### 不启用社区也能使用 RaidProtect 吗？

可以。[验证码](../features/captcha.md)无需社区即可使用；[突袭模式](../features/raid-mode.md#action)在您选择“**封锁邀请**”以外的处理方式时也不需要。但[私信锁定](../features/dm-lock.mdx)始终需要社区。
