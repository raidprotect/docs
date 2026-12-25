---
title: "Discord のプレフィックスコマンドの使い方"
sidebar_label: メッセージコマンド
description: "?ban や ?mute のようなプレフィックスコマンドを有効にし、プレフィックスと権限を設定できます。"
keywords: ["ビックリマーク", "スラッシュなし", "旧コマンド", "プレフィックス"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

スラッシュコマンドを入力するより、`?ban` のようにチャンネルへ直接入力したいですか？RaidProtect は、設定画面で**メッセージコマンド**と呼ばれるプレフィックスコマンドにも対応しています。

<Anchor id="disabled" />既定では無効で、スラッシュコマンド（`/`）だけが使えます。プレフィックスを設定しても、スラッシュコマンドは引き続き使えます。

## <BotIcon name="Settings" />プレフィックスを選ぶ {#config}

1. [`/settings` コマンド](../setup.md#settings)を実行します。
2. 「**全般**」タブで、「**メッセージコマンド**」の横にある「**編集**」をクリックします。
3. 一覧（`?`、`!`、`>`、`$`）からプレフィックスを選ぶか、「**カスタムプレフィックス**」に好きなものを入力します（3 文字まで。一覧より優先されます）。
4. コマンドを含むメッセージを RaidProtect が読み取った時点で削除するようにしたい場合は、「**実行時に削除**」にチェックを入れます。

メッセージコマンドを無効にするには、同じ一覧で「**無効**」を選びます。

<SettingsModal name="prefix" />

:::tip
サーバーの他のボットがすでに使っているプレフィックスは避けてください。コマンドが競合します。
:::

## <BotIcon name="SupportsCommand" />プレフィックスで使えるコマンド {#activated}

表は `?` をプレフィックスとした例です。ご自身のプレフィックスに置き換えてください。[書き方のルール](../commands.mdx#prefix)（オプションの順序、期間、理由）は、コマンド一覧にあります。

| コマンド | 別名 |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />コマンドの権限を適用する {#permissions}

Discord の**サーバー設定 → 連携サービス → RaidProtect** では、ロール、メンバー、チャンネルごとに、各コマンドを許可または禁止できます。ただし、Discord がこの権限を適用するのはスラッシュコマンドだけです。

RaidProtect のオプションを使うと、メッセージコマンドと、「**ユーザーを処罰**」メニュー（メンバーを右クリック）からの処罰にも権限を適用できます。

<SettingsPath to={['全般', '権限']} />

「**編集**」をクリックし、「**連携サービスの権限を適用する**」にチェックを入れます。

<SettingsModal name="permissions" />

これで、`/ban` の使用を許可されたメンバーは「**ユーザーを処罰**」メニューから BAN できるようになり、`/ban` の使用を禁止されたメンバーは `?ban` も使えなくなります。このオプションは既定では無効です。

:::warning
Discord の**連携サービス**メニューは、PC アプリと Web 版でのみ利用でき、モバイルでは利用できません。
:::

## よくある質問 {#faq}

### Discord でプレフィックスコマンドを入力するには？

プレフィックス、コマンド名、オプションの順に、オプション名なしで入力します。例：`?warn @メンバー ルール 3 にまた違反しました`。メンバーの後ろにあるものがすべて理由になります。

### スラッシュコマンドとプレフィックスコマンドの違いは何ですか？

スラッシュコマンドでは、Discord が各オプションを画面で案内するので、何も覚える必要がありません。プレフィックスコマンドは通常のメッセージとして入力します。書き方を知っている必要がありますが、キーボードだけで素早く打てます。

### RaidProtect のすべてのコマンドをプレフィックスで使えますか？

いいえ。[上の表](#activated)のコマンドだけです。`/sanctions`、`/modview`、`/snipe`、`/audit` などは、スラッシュコマンドでしか使えません。
