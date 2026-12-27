---
title: "安装 RaidProtect 到 Discord 服务器"
sidebar_label: 安装
description: "几分钟内在 Discord 服务器上安装 RaidProtect：/setup 向导启用推荐防护，/settings 调整其余设置。"
keywords: ["安装机器人", "邀请机器人", "添加机器人", "配置", "入门", "第一次使用"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"在 Discord 服务器上安装 RaidProtect","description":"使用 /setup 和 /settings 命令安装并配置防护机器人 RaidProtect。","step":[{"@type":"HowToStep","position":1,"name":"运行 /setup","text":"在机器人可用的频道中输入 /setup，打开安装向导。"},{"@type":"HowToStep","position":2,"name":"选择防护","text":"依次浏览“常规”、“成员加入”、“防护”和“管理”部分。适合您服务器的推荐防护已经勾选好，您可以按需调整。"},{"@type":"HowToStep","position":3,"name":"确认摘要","text":"机器人会列出它将要创建、修改和设置的内容。点击“安装”即可应用。"},{"@type":"HowToStep","position":4,"name":"用 /settings 调整","text":"随时使用 /settings：控制面板把设置分成五个选项卡：常规、新成员、防护、管理和实用工具。"}]}).replace(/</g, '\\u003c')}</script>
</Head>

刚把 RaidProtect 添加到您的 Discord 服务器？只需两个命令就能完成配置：[`/setup`](#install) 一次性安装推荐的防护，[`/settings`](#settings) 让您之后随时调整所有设置。

<InviteCard />

## <BotIcon name="Info" />从哪里开始 {#etapes}

对于从零开始的服务器，请按以下顺序操作：

1. **检查机器人的位置**。RaidProtect 需要**管理员**权限，以及与管理员同级的身份组：它无法处罚[位于它之上](#hierarchy)的成员。
2. **运行 [`/setup`](#install)**，选择要安装的防护。在给您看过摘要后，RaidProtect 会创建日志频道以及所需的频道和身份组。
3. **设置新成员加入**：在 [`/settings`](#settings) 的“**新成员**”选项卡中设置[验证码](./features/captcha.md)、[Auto RaidMode](./features/raid-mode.md) 和[新成员欢迎](./features/onboarding.md)。
4. **设置处罚**：在“**管理**”选项卡中设置[监禁和禁言身份组](./features/sanctions.mdx)。RaidProtect 的[日志频道](./features/moderation.mdx#logs)可在“**实用工具**”选项卡中检查。
5. **设置 [Antispam](./features/anti-spam.mdx)**：在“**防护**”选项卡中，选一个预设就足以开始。

:::info Discord 社区
只有少数设置需要 Discord 的[社区模式](./guides/community.md)，例如 Auto RaidMode 的邀请封锁和[私信锁定](./features/dm-lock.mdx)。验证码不需要它。
:::

## <BotIcon name="Succeed" />用 /setup 安装防护 {#install}

<Command name="/setup" />

向导会逐个部分引导您。在最后的摘要之前，不会创建或修改任何内容，语言除外，它在您选择后立即生效。

### 按向导操作 {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />输入 `/setup` 命令。如果 RaidProtect 缺少权限，或有身份组位于它之上，向导会提示您。出现“**重新检查**”按钮时，请先修正，再点击它。
2. 用“**下一步**”依次浏览**常规**、**成员加入**、**防护**和**管理**部分。在每个部分中，勾选您想要的防护。要在一个界面中查看全部，请点击“**精简视图**”。
3. 点击“**继续**”，查看将要创建、修改或设置的内容摘要。
4. 点击“**安装**”即可应用。

向导会根据服务器的规模、是否公开、是否为社区服务器或是否有标签，勾选适合您服务器的推荐防护，并说明原因。以下是每个部分提供的内容及其初始设置：

| 部分 | 防护 | 初始设置 |
|---|---|---|
| **常规** | 服务器[语言](./language.md) | 您 Discord 服务器的语言 |
| | [消息命令](./guides/prefix.md) | 前缀 `?` |
| **成员加入** | [Auto RaidMode](./features/raid-mode.md) | 10 秒内 10 名成员 |
| | [验证码](./features/captcha.md) | `#验证` 频道和 `@未验证` 身份组 |
| | [账号最短注册时长](./features/onboarding.md#minage) | 6 小时 |
| | [欢迎消息](./features/onboarding.md#welcome-message) | 在您选择的频道中 |
| **防护** | [Antispam](./features/anti-spam.mdx) | 已启用 |
| | [其他服务器](./features/automod.md#servers) | 删除指向其他服务器的邀请 |
| | [HoneyPot](./features/honeypot.md) | 一个陷阱频道 |
| | [预防性慢速模式](./features/slowmode.md) <PremiumTag /> | 在您选择的频道上 |
| | [私信锁定](./features/dm-lock.mdx) | 已启用 |
| **管理** | [举报](./features/reports.md) | 已启用 |
| | [标签身份组](./features/tag-role.md) | `@Tag` 身份组 |

向导中也会介绍 [DISCON](./features/discon.md)：它始终处于启用状态，无需安装。[自动身份组](./features/onboarding.md#autorole)则不在其中：请在 `/settings` 的“**新成员**”选项卡中设置。

### RaidProtect 在您的服务器上会改动什么 {#changes}

除了您选择的防护，安装还会：

- **创建 `#raidprotect-logs` 频道**（如果不存在），仅管理员和添加机器人的人可见；
- **移除 `@everyone` 的[危险权限](/learn/discord-permissions)**：管理员、封禁成员、踢出成员、管理服务器、管理频道、管理身份组、管理消息、管理 Webhook、管理子区、提及 `@everyone`、对成员超时。

最后，[安全审计](./features/audit.md)的预览会告诉您还有哪些地方可以改进。快捷入口让您可以测试验证码、自定义欢迎消息，或打开全部设置。

### 以后再次运行 /setup {#rerun}

您可以在已配置的服务器上再次运行 `/setup`，或用它来重做失败的步骤。已启用的防护会被预先勾选，不会重做：已有的验证码面板和已启用的私信锁定都会保留。

:::warning 停用防护
在 `/setup` 中取消勾选某项防护不会将其停用。要关闭它，请通过 [`/settings`](#settings) 操作。
:::

## <BotIcon name="Settings" />用 /settings 修改配置 {#settings}

<Command name="/settings" />

此命令会打开 RaidProtect 的控制面板，显示在只有您能看到的临时消息中。

### 控制面板 {#menu}

请在下方体验，按钮都可以点击：

<Settings start="home:arrivals" />

每一行都会显示该设置的当前值和一个按钮：“**配置**”会打开专属界面，“**编辑**”会打开输入窗口。所有更改都会立即生效。

| 选项卡 | 您在其中设置的内容 |
|---|---|
| **常规** | 服务器的[语言](./language.md)、[消息命令](./guides/prefix.md)、[权限](./guides/prefix.md#permissions)、[时区](#timezone)和[身份组层级](#hierarchy) |
| **新成员** | [Auto RaidMode](./features/raid-mode.md)、[验证码](./features/captcha.md)、[账号最短注册时长](./features/onboarding.md#minage)、[自动身份组](./features/onboarding.md#autorole)和[欢迎消息](./features/onboarding.md#welcome-message) |
| **防护** | [DISCON](./features/discon.md)、[Antispam](./features/anti-spam.mdx)、[Automod](./features/automod.md)（[图片过滤器](./features/scam-images.md)、[链接](./features/automod.md#links)、[其他服务器](./features/automod.md#servers)和[文件扩展名](./features/automod.md#files)）、[HoneyPot](./features/honeypot.md)、[预防性慢速模式](./features/slowmode.md)、[Authentication Manager](./features/authentication-manager.mdx)和[私信锁定](./features/dm-lock.mdx) |
| **管理** | [处罚](./features/sanctions.mdx)、[管理策略](./features/sanctions.mdx#escalation)、[多账号](./features/alt-accounts.md)（Identity Update，仅限 Premium 服务器的实验功能）、[服务器日志](./features/logs.md)、[举报](./features/reports.md)和[透明度](./features/transparency.md) |
| **实用工具** | [备份](./features/backup.md)、[标签身份组](./features/tag-role.md)、[频道锁定](./features/channel-lock.md)、[值班身份组](./features/moderation.mdx#onduty)、[RaidProtect 日志](./features/moderation.mdx#logs)和消息缓存 |

仅限 [Premium](/premium) 的界面仍然可以查看。更新后，新上线的设置会带有两周的**新**标记，其所在选项卡在您打开之前也会带有该标记。

<details>
<summary>按钮是灰色的，或操作被拒绝</summary>

即使 RaidProtect 没有**管理频道**或**管理身份组**权限，`/settings` 也能打开。此时，每个需要这些权限的操作（“**帮我创建一个**”、启用验证码或选择其频道、HoneyPot 频道、监禁频道、举报频道）都会拒绝，并指出缺少的权限。

在验证码界面中，只要 RaidProtect 没有**踢出成员**和**管理身份组**权限，频道选择器以及“**创建**”和“**启用**”按钮就都是灰色的。

</details>

### 身份组层级 {#hierarchy}

Discord 只允许机器人管理位于其最高身份组之下的身份组。如果某个身份组位于 RaidProtect 之上，机器人既不能授予或移除它，也不能处罚拥有它的成员。“**层级**”界面会显示涉及的身份组：

<SettingsPath to={['常规', '层级']} />

点击“**检查**”。

<Settings start="hierarchy" />

该界面会显示 RaidProtect 最高角色所在的位置，然后列出：

- **无法生效的设置**：位于 RaidProtect 之上、但它需要授予或移除的角色，例如监禁角色或自动角色，并注明使用该角色的设置。
- **位于 RaidProtect 之上的角色**：每个角色都附有其成员数。RaidProtect 无法处罚这些成员。
- **由集成管理的身份组**：属于某个机器人、服务器助力或订阅的身份组。没有人手动授予它们；位于 RaidProtect 之上时，只会使它无法处罚拥有这些身份组的成员。

**修正方法**：打开服务器设置 > 身份组，把 RaidProtect 的身份组拖到它需要管理的身份组之上，然后点击“**重新检查**”。“**如何提升 RaidProtect 的位置**”会重述这些步骤。

:::info
除非您是服务器所有者，否则您只能将角色移动到您自己的最高角色之下。
:::

### 时区 {#timezone}

<SettingsPath to={['常规', '时区']} />

它用于 RaidProtect 定时发布的所有内容，例如[透明度摘要](./features/transparency.md#recaps)。点击“**编辑**”，然后选择您的 UTC 偏移，或输入时区标识符，例如 `Europe/Paris`，夏令时会自动处理。未设置时，服务器使用 UTC。

### 重置设置 {#reset}

在 `/settings` 中打开该设置，然后点击“**重置**”。它会立即重置，无需确认。只有破坏性操作（例如删除验证码）才会要求您确认。

### 自定义机器人 <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

控制面板底部的“**自定义**”按钮可更改 RaidProtect 在您服务器上的外观：昵称、头像、横幅、字体、昵称特效和颜色。

支持 PNG、JPEG、GIF 或 WebP 图片，最大 10 MB。如果 Premium 结束，头像、横幅和昵称样式会恢复为 RaidProtect 的默认设置；昵称会保留。

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />您的服务器该怎么设置？ {#quelle-config}

`/setup` 向导已经涵盖了最重要的部分。想更进一步，或想借助 AI 准备安装，请从您担心的问题入手：

| 您的问题 | 需要设置的内容 |
|---|---|
| [突袭](/learn/discord-raid)：成群的账号一下子涌入 | [Auto RaidMode](./features/raid-mode.md) 会在攻击期间拦截或过滤新成员。[DISCON](./features/discon.md) 让您一键收紧整个服务器。 |
| [垃圾信息](/learn/spam-discord)、广告、诈骗链接 | [Antispam](./features/anti-spam.mdx) 自动处罚。[HoneyPot](./features/honeypot.md) 用陷阱抓出垃圾信息账号。 |
| 成批加入的[机器人](/learn/self-bot) | [验证码](./features/captcha.md)要求每位新成员证明自己是真人。[账号最短注册时长](./features/onboarding.md#minage)会挡掉前一天才注册的账号。 |
| 图片形式的诈骗（[虚假抽奖、网络钓鱼](/learn/discord-scams)） | [图片过滤器](./features/scam-images.md)会检测并删除它们。 |
| 存在[毁服](/learn/discord-nuke)风险，或团队账号被盗 | 采用[最小权限](/learn/least-privilege)，并使用 [Authentication Manager](./features/authentication-manager.mdx)。 |
| 有社区成员可以帮您管理 | 启用[举报](./features/reports.md)。 |

然后根据您的服务器调整[处罚](./features/sanctions.mdx)（踢出、超时、封禁、监禁）。

遇到配置问题？请查看[故障排查](./guides/malfunctions.md)，或加入我们的[支持服务器](https://raidprotect.bot/discord)。

## 常见问题 {#faq}

### 如何把 RaidProtect 添加到 Discord 服务器？

从我们的官方网站[邀请 RaidProtect](https://raidprotect.bot/invite)，授予它管理员权限，然后运行 `/setup`。网上有同名的机器人副本：请不要通过其他链接添加。

### 谁可以使用 /setup 和 /settings？

这两个命令仅限服务器管理员使用。

### 为什么 RaidProtect 需要管理员权限？

它让机器人可以自动管理您的所有频道。同时请把它的身份组放到与管理员同级的位置：Discord 不允许机器人处罚身份组位于其之上的成员。

### 如何停用 RaidProtect 的某项功能？

打开 `/settings`，进入该功能所在的选项卡并停用它。重新运行 `/setup` 并取消勾选该防护是不够的。
