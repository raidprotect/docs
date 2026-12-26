---
title: "Discord 反突袭机器人：自动拦截突袭"
heading: "反突袭：拦截大批账号涌入"
sidebar_label: 反突袭
description: "RaidProtect 自动识别并拦截涌入服务器的大批账号。设置、命令与常见问题。"
keywords: ["攻击", "raid", "大量加入", "爆破服务器", "防炸服"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

[Discord 突袭](/learn/discord-raid)是指大批账号在几秒内涌入您的服务器，刷屏或骚扰成员。RaidProtect 的**反突袭**会发现这波涌入并自动拦截，即使没有管理员在线也一样。您可以选择机器人如何处理新成员：封锁邀请、踢出，或送去[验证码](./captcha.md)。

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**用途：** 拦截大批账号的涌入，并在这波结束后重新开放服务器。
- <BotIcon name="Time" />**默认设置：** 10 秒内有 10 名新成员加入时触发，持续 5 分钟。
- <BotIcon name="Settings" />**在哪里设置：** <SettingsPath to={['新成员', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />反突袭如何运作？ {#raid-mode}

<Anchor id="working" />突袭期间，账号涌入的速度比您的管理员封禁的速度更快。因此 RaidProtect 不会逐个处理，而是让服务器进入**突袭模式**，一次性处理所有新成员。

1. **发现这波涌入。** **Auto RaidMode** 统计 10 秒内的加入人数，超过您设定的阈值就会启用突袭模式。
2. **拦截新成员。** 默认由 Discord 关闭邀请。您也可以选择[其他处理方式](#action)。
3. **处理这波账号。** 已进入的账号会被踢出；如果您选择了验证码类处理方式，则会被送回验证码之后。
4. **重新开放服务器。** 突袭模式会在[您设定的时长](#duration)后关闭，最长 24 小时。

每次启用和停用时，日志频道都会发布一条消息。在此期间，[欢迎消息](./onboarding.md#welcome-message)会暂停发送，避免欢迎频道被刷满。

## <BotIcon name="Settings" />配置自动反突袭 {#config}

1. 使用 [`/settings` 命令](../setup.md#settings)。
2. 打开“**新成员**”选项卡。
3. 点击“**Auto RaidMode**”旁边的“**配置**”。
4. 使用右上角的开关启用它。

下面的所有设置都在这个界面中。RaidProtect 需要**管理服务器**权限。

<Settings start="antiraid" />

### 加入人数 {#threshold}

<SettingsPath to={['新成员', 'Auto RaidMode', '成员数 / 10 秒']} />

可选 10、15、20 或 30 名成员（10 秒内），也可以选择“**自定义值**”。大多数服务器设为 10 到 20 即可。如果您的服务器经常有很多成员同时加入，请调高这个数字：否则一次公告或合作活动就可能在没有突袭的情况下触发突袭模式（误报）。

### 时长 {#duration}

<SettingsPath to={['新成员', 'Auto RaidMode', '时长']} />

可选 1、2、5 或 10 分钟，也可以选择 10 秒到 24 小时之间的“**自定义值**”（例如 `5m 30s`）。默认情况下，突袭模式持续 5 分钟。

### 突袭期间的处理方式 {#action}

<SettingsPath to={['新成员', 'Auto RaidMode', '突袭期间的处理方式']} />

| 处理方式 | 新账号的遭遇 | 可用性 |
|---|---|---|
| “**封锁邀请**”（默认） | Discord 关闭服务器邀请，没有人能加入。 | 免费，需要启用社区 |
| “**踢出新加入的成员**” | 每位新成员都会被踢出，并收到一条私信，邀请其在突袭结束后回来。 | <PremiumTag /> |
| “**发送验证码**” | 新成员必须通过验证码才能加入。 | 免费，需要验证码已启用 |
| “**突袭期间冻结验证码**” | 新成员需等到这波涌入结束，才能进行验证码验证。 | 免费，需要验证码已启用 |

:::warning
“**封锁邀请**”需要 Discord 的社区功能。[请确认您的服务器已启用社区。](../guides/community.md)其他处理方式无需社区。

如果您选择了验证码类处理方式，但验证码无法使用，RaidProtect 会先踢出这波新成员，再封锁邀请。
:::

:::tip
选择验证码类处理方式时，请把[验证码的触发方式](./captcha.md#trigger)设为**自动**：这样您的新成员只会在突袭期间需要通过验证码。
:::

#### 踢出新加入的成员 <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

“**踢出新加入的成员**”无需 Discord 社区即可使用。它取代了原来的“**踢出模式**”开关。如果 Premium 到期，该处理方式会改回“**封锁邀请**”。

</PremiumCard>

### 突袭期间关闭私信 {#close-dm}

<SettingsPath to={['新成员', 'Auto RaidMode', '关闭私信']} />

突袭者常常趁机通过私信向您的成员发送[诈骗](/learn/token-grabber)和钓鱼信息。启用此选项后，Auto RaidMode 一启用，服务器成员之间的私信就会关闭，并在结束时恢复为之前的设置。

仅在处理方式为“**封锁邀请**”时才生效。若要长期关闭私信，请使用[私信锁定](./dm-lock.mdx)。

## <BotIcon name="Alert" />手动启用或停止突袭模式 {#enable}

发现突袭在低于阈值时就开始了，或者预计即将遭到攻击？不必等待自动检测。

<Command name="/raidmode [status] [duration]" />

- **不带选项**时，命令会显示突袭模式的状态，并附带启用或停止它的按钮。
- <Anchor id="disable" />**`[status]`**：`True` 启用，`False` 停止。
- **`[duration]`**：例如 `30m` 或 `2h`，最长 24 小时。不填时使用 Auto RaidMode 的时长。

手动突袭模式与 Auto RaidMode 应用相同的[处理方式](#action)。该命令也可以[通过前缀使用](../guides/prefix.md)。

如果要让服务器在 24 小时以上不接收新成员，请改用 `/joinlock` 的[加入锁定](./join-lock.mdx)。

## <BotIcon name="User" />突袭期间放行某位成员 {#bypass-raid}

在等一位可信任的人？给他 10 分钟时间加入服务器，不会被踢出。

<Command name="/bypass raid [user]" />

把 `[user]` 换成对方的 [ID](../guides/id.mdx)。不指定用户时，命令会显示已放行的成员列表，同时最多 7 位。

:::warning
此命令仅在处理方式为“**踢出新加入的成员**”时有用。如果邀请已被封锁，Discord 不会让任何人加入。使用验证码类处理方式时，请使用[验证码绕过](./captcha.md#bypass)。
:::

## <BotIcon name="Calendar" />拒绝过新的账号 {#minage}

突袭者常常使用当天创建的账号。您可以全年拒绝这类账号，而不只是在突袭期间。

<FeatureCard icon="Calendar" title="账号最短注册时长" to="/docs/features/onboarding#minage">

选择要求的账号年龄，以及对过新账号的处理：踢出、隔离到满足要求为止，或在验证码之后等待。

</FeatureCard>

### 放行新账号 {#bypass-minage}

<Command name="/bypass minage [user]" />

详见[最短注册时长的绕过](./onboarding.md#bypass-minage)。

## 常见问题 {#faq}

### 我的 Discord 服务器正在被突袭，该怎么办？

立即用 `/raidmode` 启用突袭模式，阻止新成员加入。如果已进入的突袭者在刷屏，请用 [`/lock`](./channel-lock.md) 锁定受影响的频道，或将 [DISCON](./discon.md) 调到 1 级，取消 `@everyone` 的发言权限。平静下来后，封禁剩余账号，并用[备份](./backup.md)修复受损的频道或身份组。

### 如何保护 Discord 服务器免受突袭？

启用 Auto RaidMode，要求[账号最短注册时长](./onboarding.md#minage)，并在入口添加[验证码](./captcha.md)。仍然混进来的成员发送的消息，则由[反垃圾信息](./anti-spam.mdx)处理。

### RaidProtect 的反突袭免费吗？

免费。自动检测、`/raidmode` 命令、邀请封锁和两种验证码处理方式都是免费的。只有“**踢出新加入的成员**”仅限 [Premium](/premium) 服务器使用。

### 突袭模式在没有突袭时启用了，如何避免？

很多成员同时加入，例如在一次公告之后。用 `/raidmode` 将其停止，然后在 Auto RaidMode 的设置中提高[加入人数](#threshold)。

### 反突袭和反垃圾信息有什么区别？

反突袭监控**加入**：拦截涌入服务器的一大批账号。[反垃圾信息](./anti-spam.mdx)监控**消息**：处罚发送过多消息的成员。

### 突袭模式会自动启用吗？

是的。默认情况下，10 秒内有 10 名用户加入您的服务器时，我们就会启用突袭模式。该阈值可在 Auto RaidMode 的设置中调整。

### 突袭模式会对新成员做什么？

取决于所选的处理方式：封锁邀请（默认）、踢出新成员（[Premium](/premium)）、将他们送去验证码，或让他们在冻结的验证码之后等待，直到涌入结束。

### 如何手动启用突袭模式？

拥有踢出权限的用户执行 `/raidmode` 命令。随后日志频道会发布一条消息提示已启用，并对新成员应用所选的处理方式。

### 突袭模式会自动停用吗？

是的。它会在您通过 `/raidmode` 设定的时长后关闭，未设定时则在 Auto RaidMode 的时长（默认 5 分钟，最长 24 小时）后关闭。您可以用同一条命令提前停止。

### 需要启用 Discord 社区吗？

仅“**封锁邀请**”处理方式需要，因为它使用 Discord 的邀请关闭功能。“**踢出新加入的成员**”、“**发送验证码**”和“**突袭期间冻结验证码**”无需社区即可工作。

### 突袭期间可以放行合法成员加入吗？

可以。当处理方式为“**踢出新加入的成员**”时，使用 `/bypass raid [user]` 命令：该成员有 10 分钟时间加入，不会被踢出（同时最多放行 7 位用户）。使用验证码类处理方式时，请使用 `/bypass captcha [user]`。
