---
title: "Discord 反诈骗：拦截诈骗图片"
heading: "用 ScamLens 拦截诈骗图片"
sidebar_label: 诈骗图片
description: "RaidProtect 的反诈骗功能 ScamLens 会删除服务器里的诈骗图片，并处罚被盗账号。默认启用。"
keywords: ["诈骗", "scam", "假图片", "假抽奖", "MrBeast", "加密货币", "赌场", "钓鱼链接", "图片"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

您服务器的某位成员突然发出虚假抽奖或赌场促销：这往往是一个[被盗账号](/learn/token-grabber)在传播诈骗。RaidProtect 的反诈骗功能 **ScamLens** 会分析发出的图片，删除已知的**诈骗图片**，并处罚发送者的账号。

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**作用**：在成员上当之前，清除[诈骗](/learn/discord-scams)图片（加密货币、虚假抽奖、虚假赌场促销）。
- <BotIcon name="Time" />**默认**：RaidProtect 加入服务器后即启用，无需任何设置。
- <BotIcon name="Settings" />**设置位置**：<SettingsPath to={['防护', 'Automod', '图片']} />

</InBrief>

## <BotIcon name="ScamLens" />如何运作？ {#working}

ScamLens 会把每张发出的图片与已知的诈骗比对。通过编辑消息添加的图片，与新消息中的图片一样会被分析。

后续处理取决于结果：

| 结果 | 消息 | 发送者 |
|---|---|---|
| **确定匹配** | 立即删除 | 受到处罚。处罚日志会注明涉及的频道。 |
| **不确定匹配** | 出于谨慎被删除 | 不会立即处罚：[由您的团队裁定](#incident)。 |
| **之后被确认为诈骗** | 在那时被删除 | 不会自动处罚：[由您的团队裁定](#confirmed-later)。 |

处罚原因为“检测到诈骗（加密货币图片）”。在 <PremiumTag /> 服务器上，被处罚的成员还会收到一条私信。

消息文字不用于识别诈骗，只用来找出被编辑过的诈骗消息的副本：同一位发送者在其他频道发出的相同文字，会随之一并删除。

ScamLens 只负责处理**图片**。其他类型的垃圾信息由 [Antispam](./anti-spam.mdx) 和 [HoneyPot](./honeypot.md) 负责。

### 不确定匹配 {#incident}

同一位成员出于谨慎被删除的消息会合并为一个**事件**，在一条管理日志中说明。它在第一条消息的一分钟后发出，除非这期间该成员已被处罚。之后每出现一条新消息，它都会更新：涉及的频道、被加上剧透遮罩的图片。

日志中的“**处罚**”和“**忽略**”按钮让您的团队来裁定，需要 `对成员超时` 权限。如果 ScamLens 在最后一条消息后的 15 分钟内确认了诈骗，处罚会自动执行，并记录在日志中。

### 之后被确认为诈骗 {#confirmed-later}

RaidProtect 会删除该消息，但不会自行处罚。您的管理日志中会出现一张卡片，注明预定的处罚，带有“**处罚**”和“**忽略**”按钮。裁定需要 `对成员超时` 权限。发出 24 小时后，不再发送卡片。

## <BotIcon name="Settings" />设置 ScamLens {#config}

ScamLens 是 [Automod](./automod.md) 的过滤器之一，在“**图片过滤器**”界面中设置。

1. 使用 [`/settings` 命令](../setup.md#settings)。
2. 打开“**防护**”选项卡。
3. 点击“**Automod**”旁边的“**配置**”。
4. 点击“**图片**”旁边的“**配置**”。

<Settings start="imageFilter" />

### 启用或停用 ScamLens {#toggle}

在“**图片过滤器**”界面中，点击右上角的“**停用**”（或“**启用**”）。每次更改都会记录在您的日志中。

### 选择处罚及其时长 {#sanction}

| 选择器 | 可选项 | “**默认**” |
|---|---|---|
| “**应用的处罚**” | 封禁、软封禁、监禁、踢出、超时或警告 | 如果 [HoneyPot](./honeypot.md#sanction) 已启用，则沿用其处罚，否则为超时 |
| “**处罚时长**” | 5 分钟、1 小时、1 天或“**自定义值**”（例如 `30m`、`2h`、`7d`） | 如果 HoneyPot 已启用，则沿用其时长，否则为 **1 天** |

在这里选择的时长只属于 ScamLens，与 Antispam 和 HoneyPot 无关。它也适用于之后才到来的处罚。

- 未配置角色的**监禁**会变成**超时**。
- 如果您的服务器有[禁言角色](./sanctions.mdx#mute)，超过[禁言阈值](./sanctions.mdx#mute-threshold)的超时会改由该角色执行。
- 宣布处罚的公开消息遵循 [Antispam](./anti-spam.mdx#public-message) 的“**公开处罚消息**”设置，开通 <PremiumTag /> 后可以关闭。

## <BotIcon name="Custom" />图片目录 <span className="badge-premium">Premium</span> {#catalog}

由我们维护的全局“加密货币诈骗”目录会应用于所有服务器。

<PremiumCard only compact>

除了这个目录，您还可以拦截**您自己的图片**，不论内容是什么：虚假 Nitro 截图、针对您社区的诈骗图片、服务器里禁止的图片……

**上限**：每个服务器 2 个列表，每次上传 10 张图片。

</PremiumCard>

### 创建列表 {#lists}

<SettingsPath to={['防护', 'Automod', '图片', '图片目录']} />

1. 点击“**创建列表**”，并给它起个名字。
2. 选择该列表的“**验证频道**”。
3. 点击“**添加图片**”，最多上传 10 张图片。结果会列出已添加的图片、归入的变体、被忽略的重复图片和被拒绝的图片。

列表中的图片一旦在您的服务器上再次出现，就会被删除，发送者会受到[过滤器的处罚](#sanction)，如果您为列表单独设置了处罚，则受到[列表的处罚](#list-sanction)。处罚原因会写出列表名称（“列表“_名称_”中的图片”）。没有处罚时，删除操作会记录在您的管理日志中，并注明频道和列表。

### 列表的处罚 {#list-sanction}

每个列表都有自己的界面。点击列表旁边的“**设置**”，然后选择“**此列表的处罚**”，如有需要再选择其时长。“**与过滤器相同**”（默认）沿用图片过滤器的处罚。

### 删除列表 {#delete-list}

在列表界面中，“**删除列表**”会在确认后将其清除。此操作不可撤销：其参照图片不再被检测，它自己的处罚也随之消失。已经施加的处罚会保留。在 Premium 期间创建的列表，即使订阅结束后也可以删除。

### 验证频道 {#review}

当某张图片与您列表中的图片相似但没有确定匹配时，我们会在该列表的**验证频道**中提示（“需要确认，列表……”），并附带两个按钮：

- “**确认，属于违规**”：该图片加入目录，消息被删除，发送者受到处罚。
- “**排除，属于正常内容**”：该图片不会再触发确认。

裁定需要 `管理服务器` 权限。没有验证频道，您就不会收到不确定匹配的提醒。

## <BotIcon name="Activity" />透明度 {#reports}

ScamLens 拦截的每一次诈骗：

- 会出现在您服务器的[透明度摘要](./transparency.md#recaps)中（“ScamLens 拦截了 X 起诈骗”）；
- 会计入 [HoneyPot](./honeypot.md) 的被举报账号计数；
- 会加强所有使用 RaidProtect 的**服务器**的防护。

### 我们的月度报告 {#recaps}

我们每月会发布 **[威胁天气](/blog/tags/threats)**，公开总结 ScamLens 的活动。数据自[2026 年 2 月 14 日上线](/blog/scamlens-early-activation)起累计，涵盖所有受 RaidProtect 保护的服务器：

| 报告 | 已删除的诈骗图片 | 已识别的被盗账号 |
|---|---|---|
| [1 个月总结](/blog/scamlens-1-month-recap) *(2026 年 3 月)* | 260,000 | 15,000 |
| [2026 年 4 月](/blog/threat-weather-april-2026) | 1,400,000 | 40,000 |
| [2026 年 5 月](/blog/threat-weather-may-2026) | 2,300,000 | 80,000 |
| [2026 年 6 月](/blog/threat-weather-june-2026) | 4,000,000 | 160,000 |

## 常见问题 {#faq}

### 如何在 Discord 上拦截诈骗图片？

把 RaidProtect 添加到您的服务器：ScamLens 在它加入时就已启用。它会删除已知的诈骗图片，并处罚发送者的账号，无需任何设置。

### 为什么我服务器的成员会发赌场或加密货币图片？

他的账号往往已被[盗用](/learn/token-grabber)：别人在用它传播诈骗。ScamLens 会删除这些图片，并[处罚该账号](#sanction)。

### ScamLens 免费吗？

是的。检测已知的诈骗图片、删除和处罚都是免费的，并且默认启用。只有用于拦截您自己图片的[图片目录](#catalog)，仅限 [Premium](/premium) 服务器使用。

### 如何在 Discord 服务器上拦截某张特定的图片？

开通 [Premium](/premium) 后，创建一个[图片列表](#lists)并把图片加进去。它一旦在您的服务器上再次出现就会被删除，发送者会受到您选择的处罚。

### 需要设置 ScamLens 吗？

不需要。ScamLens 在 RaidProtect 加入您的服务器后便默认启用。您会立即获得保护，无需任何配置。

### ScamLens 只拦截图片吗？

是的，ScamLens 只处理图片。默认情况下，它会拦截已知的诈骗图片。Premium 服务器还可以通过图片目录加入自己的图片。其他类型的垃圾信息由 [Antispam](./anti-spam.mdx) 和 [HoneyPot](./honeypot.md) 负责。

### 诈骗图片会受到什么处罚？

默认情况下，ScamLens 会沿用您 [HoneyPot](./honeypot.md#sanction) 的处罚和时长，如果 HoneyPot 未启用，则为 1 天的超时。您可以在 `/settings` 的“防护”选项卡、Automod 模块、“图片过滤器”界面中选择其他处罚和时长。

### 如何停用 ScamLens？

在 `/settings` 的“防护”选项卡中，点击 Automod 旁边和“图片”旁边的“**配置**”，然后使用图片过滤器界面右上角的开关。
