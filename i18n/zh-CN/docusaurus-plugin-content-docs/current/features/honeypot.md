---
title: "Discord HoneyPot：专抓垃圾信息机器人的陷阱频道"
heading: "HoneyPot：对付垃圾信息的陷阱频道"
sidebar_label: HoneyPot
description: "在 Discord 服务器中设一个陷阱频道：在里面发言的被盗账号和垃圾信息机器人会被处罚，消息也会被删除。"
keywords: ["陷阱频道", "抓机器人", "诱饵", "蜜罐"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[被盗账号](/learn/token-grabber)或垃圾信息机器人往往会在 Discord 服务器的所有频道里发布同一条消息。RaidProtect 的 **HoneyPot** 正是利用这一点来抓住它们：这是一个 Antispam 陷阱频道，**[任何人都不应在其中发言](/learn/honeypot-warming)**。真正的成员会绕开它，而仍然在里面发言的账号会被自动处罚。

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**用途：** 抓住发布链接或文字刷屏的[被盗账号](/learn/hacked-account)和机器人。
- <BotIcon name="Sanctions" />**默认设置：** 启用后会立即执行软封禁。
- <BotIcon name="Settings" />**设置位置：** <SettingsPath to={['防护', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />陷阱频道是如何运作的？ {#working}

启用 HoneyPot 后，RaidProtect 会在服务器的**最顶部**创建一个文字频道，并随机取一个清晰易懂的名称。该频道有三个特点：

- **所有人都可以在其中发言**，包括尚未通过验证码的成员和拥有[监禁角色](./sanctions.mdx#jail)的成员。这是有意为之：被盗账号或机器人不应该能够避开陷阱。
- 频道创建时会发布一条**警告消息**（“请勿在此发送任何消息”），并附带“**Translate**”按钮，让每个人都能用自己的语言阅读。
- 抓到第一个账号后，“**Translate**”旁边会出现一个**被举报账号计数**按钮。

只要有成员在该频道中发言：

1. RaidProtect 会执行**您选择的处罚**（封禁、软封禁、踢出、超时或监禁），且不会向其发送私信。
2. 该成员**在过去 10 分钟内发送的消息**会在整个服务器范围内被删除，以便在垃圾信息已扩散到其他频道时将其制止。
3. 该操作会记入自动管理日志（原因：*通过被盗用户账户发送垃圾信息*）。

如果您选择了[处罚前的延迟](#grace)，该成员会先有机会说明这是个误会。

## <BotIcon name="Settings" />设置 HoneyPot {#config}

1. 使用 [`/settings` 命令](../setup.md#settings)。
2. 打开“**防护**”选项卡。
3. 点击“**HoneyPot**”旁边的“**配置**”。
4. 点击右上角的“**启用**”：RaidProtect 会创建频道、设置权限并发布警告消息。

<Settings start="honeypot" />

频道创建后，您可以：

- **重新生成频道**（“**HoneyPot 频道**”旁边的按钮）：删除旧频道并创建一个新名称的新频道。如果您怀疑有成员为了帮助其他账号避开陷阱而泄露了陷阱频道的名称，这会很有用。
- **停用**（右上角的开关）：删除频道并停止该功能。

:::warning 所需权限
RaidProtect 需要 `管理频道` 和 `封禁成员` 权限。缺少这些权限时，会显示错误提示框，按钮也会呈灰色。
:::

### 用 /honeypot 打开设置界面 {#command}

`/honeypot` 命令可直接打开该界面，无需经过 `/settings`。

<Command name="/honeypot" />

### 选择处罚 {#sanction}

<SettingsPath to={['防护', 'HoneyPot', '应用的处罚']} />

默认情况下，HoneyPot 会执行**软封禁**。这是个不错的折中：它会清理消息并踢出被盗账号，而账号的真正主人在账号安全后仍可回来。您也可以选择其他[处罚](/learn/discord-sanctions)：

| 处罚 | 效果 | 可选时长 | 可用性 |
|---|---|---|---|
| **封禁** | 将成员逐出服务器并删除其近期消息。为临时封禁（默认 1 天）。 | 永久、1 天、7 天、30 天 | 免费 |
| **软封禁** | 先封禁再解封：删除消息，但成员可以回来 | 无 | 免费 |
| **踢出（Kick）** | 将成员逐出服务器，他可以自由回来 | 无 | <PremiumTag /> |
| **超时** | 在所选时间内禁止成员发言（没有禁言角色时最长 28 天） | 5 分钟、1 小时、1 天、28 天 | <PremiumTag /> |
| **监禁** | 授予服务器中已设置的[监禁角色](./sanctions.mdx#jail) | 永久、1 小时、1 天、7 天 | <PremiumTag /> |

对于有时长的处罚，可在“**时长**”选择器中选择（默认 1 天），或选择“**自定义值**”输入自己的时长（例如 `5m`、`1h`、`2d`；最短 1 分钟）。软封禁和踢出时，选择器呈灰色。

**永久**封禁或监禁不会自行解除。更换处罚时，只要仍然可行，所选时长会保留（永久不会变成超时）。

只有**封禁**和**软封禁**能让 Discord 一次性在**整个服务器范围内**原生删除被盗账号的消息。

<PremiumCard only>

对于其他处罚（踢出、超时、监禁），消息由 RaidProtect 自行删除。

</PremiumCard>

:::info 处罚更改时
- 未配置角色的**监禁**会变成**超时**。选择器会在该处罚下方注明。
- 如果您的服务器有[禁言角色](./sanctions.mdx#mute)，超过[禁言阈值](./sanctions.mdx#mute-threshold)的超时会改由该角色执行。
- 如果您的服务器失去 Premium，下次触发时，Premium 处罚会自动改回**软封禁**。
:::

### 处罚前的延迟 {#grace}

<SettingsPath to={['防护', 'HoneyPot', '处罚前的延迟']} />

善意的成员可能会误在 HoneyPot 中发言。**处罚前的延迟**让他在被处罚之前有时间说明情况。可选择“**立即处罚**”（默认），或“**先询问，处罚在 30 秒、1 分钟、2 分钟或 5 分钟后**”。

设置延迟后：

- 消息会被**删除**，该成员会在陷阱频道中被**提及**，并附带“**这是误操作**”按钮；
- 只有该成员可以点击按钮。如果他及时点击，就不会受到处罚；
- 如果在延迟结束前没有点击，处罚就会生效。

:::info
垃圾信息机器人通常到处发布相同的文本。如果某个账号在别处发布了**相同的消息**，会被**立即**处罚，无需等待。
:::

### 忽略的成员 {#ignore}

<SettingsPath to={['防护', 'HoneyPot', '忽略的成员']} />

选择在 HoneyPot 中发言时**不受处罚的人**：

- “**无人（无法处罚的成员除外）**”*（默认）*：所有人都会被处罚，包括工作人员。只有机器人无法管理的成员（角色高于 RaidProtect）会被自动豁免。
- “**工作人员（管理员 / 管理服务器 / 管理频道）**”：拥有 `管理员`、`管理服务器` 或 `管理频道` 权限的成员不会被处罚。
- “**Antispam 忽略的成员**”：RaidProtect 沿用 [Antispam](./anti-spam.mdx#ignore) 中被忽略的角色和成员。如果该名单为空，则忽略拥有 `管理员`、`管理服务器` 或 `管理消息` 权限的成员。

无论如何，RaidProtect **绝不会处罚自己或其他机器人**：机器人不会触发 HoneyPot。

## <BotIcon name="ScamLens" />HoneyPot 与 ScamLens：各司何职？ {#scamlens-combo}

**[ScamLens](./scam-images.md)** 是 RaidProtect 的防诈骗功能。它在您的服务器上默认启用，无需任何设置：它会分析图片，删除已知的诈骗图片（加密货币、虚假赠品、虚假赌场优惠），并处罚被盗账号，可靠性极高。

因此，对于图片诈骗，ScamLens 已经完全足够。如果您想要最高的安全性，并拦截**其他类型的垃圾信息**，HoneyPot 是很好的补充。两者同时启用时：

- **ScamLens 优先。** 如果在 HoneyPot 中发布的图片已被收录，就由 ScamLens 删除消息并处罚被盗账号，HoneyPot 的处罚不会再重复执行。如果 ScamLens 只删除消息而不处罚，HoneyPot 会立即处罚，不经过[延迟](#grace)。
- **HoneyPot 接手**其余所有情况：尚未被收录的新图片、链接刷屏、大量提及、文字突袭、机器人。
- **HoneyPot 抓到的每一张新图片都会充实 ScamLens**，使其之后能在所有受保护的服务器上拦截该图片。
- **ScamLens 跟随您的 HoneyPot**：只要您没有为它单独设置，它就会采用您 HoneyPot 的[处罚和时长](./scam-images.md#config)。

## 常见问题 {#faq}

### 如何拦截 Discord 上的垃圾信息机器人？

在 `/settings` 的“防护”选项卡中启用 HoneyPot：在所有频道发消息的机器人也会写进陷阱频道，并被自动处罚。[Antispam](./anti-spam.mdx) 负责处理在其他频道发送过多消息的成员，[ScamLens](./scam-images.md) 则负责诈骗图片。

### 如何在 Discord 上创建 HoneyPot 频道？

您不需要自己创建频道。使用 `/honeypot` 命令，然后点击“**启用**”：RaidProtect 会在服务器顶部创建陷阱频道，设置好权限，并在其中发布警告消息。

### HoneyPot 是免费的吗？

是的。陷阱频道免费，处罚可选软封禁或封禁。踢出、超时和监禁仅限 [Premium](/premium) 服务器。

### 如果我已经有 ScamLens，HoneyPot 还有用吗？

对于图片诈骗，ScamLens 已经完全足够：它默认启用，能自动检测、删除并处罚。HoneyPot 主要用于拦截其他类型的垃圾信息，例如链接刷屏、文字突袭和机器人。

### HoneyPot 会执行什么处罚？

默认是软封禁。您可以选择其他处罚：封禁和软封禁免费，而踢出、超时和监禁仅限 Premium 服务器。HoneyPot 的封禁默认持续 1 天，您可以修改该时长。

### 有成员误在 HoneyPot 中发言了，怎么办？

启用处罚前的延迟：消息会被删除，该成员会被提及，并有 30 秒到 5 分钟的时间点击“**这是误操作**”。如果及时点击，就不会受罚。不过，在别处发布了相同消息的账号会被立即处罚。

### 工作人员在 HoneyPot 中发言会被处罚吗？

这取决于“**忽略的成员**”选项。默认情况下，所有人都会被处罚，包括工作人员。RaidProtect 绝不会处罚自己，机器人也绝不会触发陷阱。

### HoneyPot 抓到的账号发的消息会怎样？

除了处罚之外，该成员在过去 10 分钟内发送的消息会在整个服务器范围内被删除，以便在垃圾信息已扩散到其他频道时将其制止。
