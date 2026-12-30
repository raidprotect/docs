---
title: "向 Discord 举报消息或账号"
heading: "向 Discord 举报消息、账号或服务器"
sidebar_label: 向 Discord 举报违规行为
description: "向 Discord 举报消息、个人资料或服务器，一步一步来：在哪里点击、要保留哪些证据，以及之后会发生什么。"
keywords: ["向Discord举报", "联系Discord", "Trust and Safety", "骚扰", "威胁"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

有用户骚扰成员、传播违法内容或公开他人隐私？封禁他能保护你的服务器，但他的账号在别处仍然可用。请向 Discord 的**信任与安全**团队举报：违规属实的话，他可能被警告，严重时账号会被删除。

## <BotIcon name="Warning" />哪些违规行为该举报？ {#types-of-violations}

- **应向 Discord 举报：** **危害社区**的行为（垃圾信息、推广违法内容等）和**严重侵害个人**的行为（人肉搜索、骚扰）。
- **无需 Discord 介入：** 较轻的行为，直接在服务器中**封禁**该用户，或在整个 Discord 中[屏蔽他](https://support.discordapp.com/hc/zh-cn/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9)。
- **如果你不是服务器管理员：** 也请通知服务器的管理团队，他们有责任处理。

Discord 的规则写在[社区准则](https://discord.com/guidelines)中。[服务条款](https://discord.com/terms)偏法律化，读起来不太容易。

## <BotIcon name="Report" />在 Discord 中举报 {#report-to-tns}

这是最快的方式：Discord 会直接收到该消息，以及它的作者和时间。

<Figure caption="举报入口在消息的菜单里。">
  <ReportScene />
</Figure>

### 一条消息 {#report-message}

1. 在消息上**右键**，手机上则**长按**。
2. 选择“**举报消息**”。
3. 选择违规类型，在下一个界面中补充说明，然后提交。

:::warning
**先举报，再删除。** 消息一旦被删除，就无法再举报。封禁其作者并同时删除其近期消息，效果也一样。
:::

### 一个个人资料 {#report-profile}

昵称、头像或个人简介违反规则？打开该用户的资料，点击**三个点**，再点“**举报用户资料**”。勾选有问题的部分。

### 一个服务器 {#report-server}

在手机上，点按**服务器名称**，然后向下滑动到“**举报服务器**”。如果找不到这个选项，可以举报该服务器中的多条消息：它们才是违规的证据。

## <BotIcon name="Search" />保留证据 {#evidence}

<Anchor id="recover-evidences" />请保留每条消息的**链接**，尤其是重复发生的行为或需要投诉时：在消息上右键，然后选“**复制消息链接**”。同时记下该账号的[ID](./id.mdx)，即使对方改了昵称，ID 也不会变。

单独一张截图对 Discord 来说证明力不大，因为太容易伪造。不过它对你的团队仍然有用。

:::danger
如遇紧急危险，请先联系你所在国家的紧急服务。Discord 无法代替它们采取行动。
:::

## <BotIcon name="Info" />举报欧盟境内的违法内容 {#dsa}

如果你住在欧盟，也可以通过 **[discord.com/report](https://discord.com/report)** 表单举报违法内容。表单会要求提供消息链接。

## <BotIcon name="Time" />之后会怎样？ {#discord-response}

- **你的举报是匿名的。** Discord 不会告诉对方是谁举报了他。
- **处理时间取决于严重程度。** 对于欧盟表单，Discord 的目标是严重案件 24 到 48 小时内处理，其他案件大约一周。
- **不一定会收到回复。** Discord 可能会删除内容、警告或封停账号，但不会告诉你细节。
- **不要把同一个举报发送很多次：** 重复的举报会拖慢处理。

在此期间，请保护好你的服务器：[封禁](../features/moderation.mdx#ban)该账号，并通过[日志](../features/logs.md)留下记录。
