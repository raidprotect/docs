---
title: "锁定 Discord 频道：/lock 与 /unlock 命令"
heading: "锁定频道或分类"
sidebar_label: 频道锁定
description: "用 /lock 锁定 Discord 频道或整个分类，成员无法发言，可限时锁定，也可到 /unlock 为止。"
keywords: ["禁止发言", "锁定频道", "关闭频道", "lock", "unlock", "锁频道"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : masquée pour le moment */}

吵架愈演愈烈、有人刷屏，或是想让一条公告保持置顶可见？用 `/lock` 就能锁定 Discord 频道：成员仍可阅读，但无法发言。用 `/unlock` 重新开放，也可以在您设定的时长后自动解锁。

<InBrief>

- <BotIcon name="Locking" />**用途：** 在频道或分类中禁止成员发言，让气氛冷静下来。
- <BotIcon name="Time" />**默认行为：** 频道会一直锁定到 `/unlock`，除非您指定时长。
- <BotIcon name="SupportsCommand" />**命令：** `/lock` 和 `/unlock`

</InBrief>

## <BotIcon name="Locking" />锁定频道 {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect 会取消 `@everyone` 角色在该频道及其子区中发送消息的权限。

- **`[#channel]`**：频道的提及或 [ID](../guides/id.mdx)。不填时，我们会锁定您执行命令的频道。
- **`[duration]`**：超过该时长后，频道会[自动解锁](#lock-duration)。
- **`[reason]`**：锁定原因（*清理聊天*、*重要公告*……）。
- **`--silent`**：不在频道中发布通知，只有您会收到确认。

该命令支持文字频道、公告频道、语音频道、论坛、媒体频道、舞台频道和分类，但不支持子区。同一个频道每 10 分钟只能锁定一次。

:::warning
`/lock` 只对 `@everyone` 生效。如果所有人都拥有的某个角色在该频道中被明确允许发言，其成员仍然可以聊天：请取消该角色的这项权限。

对于您团队的角色，这项权限反而有用：`/lock` 期间工作人员仍可发言。[审计](./audit.md)不会再将其标记为冗余。
:::

### 临时锁定 {#lock-duration}

在命令中加上 `[duration]`，例如 `15m`、`1h` 或 `2d`，RaidProtect 就会**自动解锁频道**，您无需再操心。时长不能超过处罚的最长时长。

### 锁定分类 {#lock-category}

填写分类而不是频道：该分类中所有可见的频道（不含子区）会一次性锁定，对分类执行 `/unlock` 则会一起解锁。

已禁止发言的频道（规则、公告）在锁定和解锁时都保持原样。分类的临时锁定到期时，只会记录一行日志，写明分类名称和已解锁的频道数量。

## <BotIcon name="Key" />解锁频道 {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect 会把 `@everyone` 发送消息的权限恢复为锁定前的状态。您可以填写 `[reason]`（*讨论重新开放*、*公告结束*……）。使用 `--silent` 时，不会在频道中发布通知。

`/lock` 和 `/unlock` 也可以[用前缀使用](../guides/prefix.md)。要修改频道权限，RaidProtect 需要“**管理频道**”和“**管理身份组**”权限。

## <BotIcon name="Settings" />在频道名称中显示锁形图标 {#config}

启用此选项后，`/lock` 会把频道重命名为 `🔒-频道名称`，`/unlock` 则会移除锁形图标。成员在频道列表中就能看到频道状态。此选项**默认关闭**。

1. 使用 [`/settings` 命令](../setup.md#settings)。
2. 打开“**实用工具**”选项卡。
3. 点击“**频道锁定重命名**”旁边的“**启用**”（或“**停用**”）。

<Settings start="home:utilities" />

重命名需要“**管理频道**”权限。

## 常见问题 {#faq}

### 如何锁定 Discord 频道？

在要关闭的频道中输入 `/lock`，或在其他频道中输入 `/lock #频道`。成员将无法发言，直到您执行 `/unlock`。需要“**管理消息**”权限。

### 如何临时锁定 Discord 频道？

在命令中加上时长，例如 `/lock #general 1h`。时间一到，RaidProtect 会自动解锁频道。

### 可以锁定当前所在频道以外的频道吗？

可以，将频道作为第一个参数：`/lock #general 30m 突袭进行中`。

### 如何一次锁定多个频道？

把它们放进同一个分类，然后对分类执行 `/lock`：该分类中所有可见的频道会一次性锁定。如果想在遭受攻击时让整个服务器禁言，请改用 [DISCON](./discon.md) 1 级。

### 为什么有些成员在已锁定的频道中仍能发言？

锁定只会移除 `@everyone` 角色的发言权。在该频道中拥有明确发言权限的角色会保留这一权限。

### 如何在已锁定频道的名称中加上锁形图标？

在 `/settings` 的“实用工具”选项卡中，启用“频道锁定重命名”。此选项默认关闭。
