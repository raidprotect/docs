---
title: "Discord に RaidProtect を導入する方法"
sidebar_label: インストール
description: "/setup で推奨の保護を一括で有効にし、/settings で細かく調整。数分で RaidProtect を導入できます。"
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Discord サーバーに RaidProtect を導入する","description":"/setup と /settings で、保護ボット RaidProtect を導入して設定します。","step":[{"@type":"HowToStep","position":1,"name":"/setup を実行する","text":"ボットが使えるチャンネルで /setup と入力し、セットアップウィザードを開きます。"},{"@type":"HowToStep","position":2,"name":"保護を選ぶ","text":"「全般」「参加」「保護」「モデレーション」の各セクションを順に確認します。サーバーに合う推奨の保護は最初からオンになっているので、必要に応じて調整します。"},{"@type":"HowToStep","position":3,"name":"まとめを確認する","text":"ボットが作成、変更、設定する内容のまとめを表示します。「インストール」をクリックして適用します。"},{"@type":"HowToStep","position":4,"name":"/settings で調整する","text":"/settings はいつでも使えます。ダッシュボードは「全般」「参加」「保護」「モデレーション」「ユーティリティ」の 5 つのタブに分かれています。"}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect を Discord サーバーに追加しましたか？設定に必要なコマンドは 2 つだけです。[`/setup`](#install) は推奨の保護をまとめて導入し、[`/settings`](#settings) では、あとからいつでもすべての設定を変更できます。まだサーバーにボットがない場合は、先に[招待](https://raidprotect.bot/invite)してください。

## <BotIcon name="Info" />最初にやること {#etapes}

ゼロから始めるサーバーでは、次の順番で進めてください。

1. **ボットのロール位置を確認する。** RaidProtect には**管理者**権限と、管理者と同じ高さのロールが必要です。[自分より上にいる](#hierarchy)メンバーは処罰できません。
2. **[`/setup`](#install) を実行**し、導入する保護を選びます。まとめを確認したあと、RaidProtect がログ用チャンネルと必要なチャンネル、ロールを作成します。
3. **参加の設定をする。** [`/settings`](#settings) の「**参加**」タブで、[キャプチャ](./features/captcha.md)、[Auto RaidMode](./features/raid-mode.md)、[新規メンバーの歓迎](./features/onboarding.md)を設定します。
4. **処罰を設定する。** 「**モデレーション**」タブで、[Jail ロールとミュートロール](./features/sanctions.mdx)を設定します。RaidProtect の[ログチャンネル](./features/moderation.mdx#logs)は、「**ユーティリティ**」タブで確認できます。
5. **[スパム対策](./features/anti-spam.mdx)を設定する。** 「**保護**」タブで、まずはプリセットを選べば十分です。

:::info Discord コミュニティ
一部の設定だけが Discord の[コミュニティ機能](./guides/community.md)を必要とします。Auto RaidMode の招待ブロックや [DM の遮断](./features/dm-lock.mdx)などです。キャプチャは、コミュニティ機能なしで使えます。
:::

## <BotIcon name="Succeed" />/setup で保護を導入する {#install}

<Command name="/setup" />

ウィザードがセクションごとに案内します。最後のまとめを確認するまでは何も作成・変更されません。ただし言語だけは、選んだ時点で反映されます。

### ウィザードの流れ {#recommended}

{/* <Settings start="setup" /> : obsolète depuis la 3.6.0 (montre l'ancienne liste de modules, remplacée par l'assistant) */}

1. <Anchor id="wizard" />`/setup` を実行します。RaidProtect に足りない権限があるときや、RaidProtect より上にロールがあるときは、ウィザードが知らせます。「**再チェック**」ボタンが表示されたら、問題を直してからクリックします。
2. 「**次へ**」で、**全般**、**参加**、**保護**、**モデレーション**の各セクションを順に進みます。それぞれ、導入したい保護にチェックを入れます。1 画面ですべて確認するには、「**コンパクト表示**」をクリックします。
3. 「**続行**」をクリックすると、作成・変更・設定される内容のまとめが表示されます。
4. 「**インストール**」をクリックして適用します。

ウィザードは、サーバーの規模、公開サーバーかコミュニティサーバーか、タグがあるかどうかに応じて、推奨の保護をあらかじめオンにし、その理由も表示します。各セクションで提案される内容と、初期設定は次のとおりです。

| セクション | 保護 | 初期設定 |
|---|---|---|
| **全般** | サーバーの[言語](./language.md) | Discord サーバーの言語 |
| | [メッセージコマンド](./guides/prefix.md) | プレフィックス `?` |
| **参加** | [Auto RaidMode](./features/raid-mode.md) | 10 秒間に 10 人 |
| | [キャプチャ](./features/captcha.md) | チャンネル `#認証` とロール `@未認証` |
| | [アカウントの最低年齢](./features/onboarding.md#minage) | 6 時間 |
| | [ウェルカムメッセージ](./features/onboarding.md#welcome-message) | 選んだチャンネル |
| **保護** | [スパム対策](./features/anti-spam.mdx) | 有効 |
| | [他のサーバー](./features/automod.md#servers) | 他サーバーへの招待を削除 |
| | [HoneyPot](./features/honeypot.md) | 罠チャンネル 1 つ |
| | [予防スローモード](./features/slowmode.md) <PremiumTag /> | 選んだチャンネル |
| | [DM の遮断](./features/dm-lock.mdx) | 有効 |
| **モデレーション** | [通報](./features/reports.md) | 有効 |
| | [タグロール](./features/tag-role.md) | ロール `@Tag` |

[DISCON](./features/discon.md) もウィザードで説明されます。常に有効なので、導入するものはありません。[自動ロール](./features/onboarding.md#autorole)はウィザードに含まれません。`/settings` の「**参加**」タブで設定してください。

### RaidProtect がサーバーに加える変更 {#changes}

選んだ保護に加えて、インストールでは次のことを行います。

- **`#raidprotect-logs` チャンネルを作成**します（なければ）。管理者と、ボットを追加した人だけに表示されます。
- **`@everyone` から危険な権限を外します**。管理者、メンバーのBAN、メンバーのキック、サーバーの管理、チャンネル・ロール・メッセージ・Webhook・スレッドの管理、`@everyone` へのメンション、メンバーのタイムアウトです。

最後に、[セキュリティ監査](./features/audit.md)のプレビューで、まだ改善できる点を確認できます。ショートカットから、キャプチャのテストやウェルカムメッセージのカスタマイズ、すべての設定の表示ができます。

### あとから /setup をやり直す {#rerun}

設定済みのサーバーでも `/setup` をもう一度実行できます。失敗した手順をやり直すときにも使えます。有効な保護はすでにチェックされていて、再作成されません。設置済みのキャプチャパネルと、有効な DM の遮断は、そのまま残ります。

:::warning 保護を無効にするには
`/setup` でチェックを外しても、保護は無効になりません。無効にするには、[`/settings`](#settings) を使ってください。
:::

## <BotIcon name="Settings" />/settings で設定を変更する {#settings}

<Command name="/settings" />

このコマンドは、RaidProtect のダッシュボードを、あなただけに表示される一時的なメッセージで開きます。

### ダッシュボード {#menu}

下で試してみてください。ボタンはクリックできます。

<Settings start="home:arrivals" />

各行には、設定の現在の値とボタンが表示されます。「**設定**」は専用の画面を開き、「**編集**」は入力ウィンドウを開きます。変更はすべて即座に反映されます。

| タブ | 設定できる内容 |
|---|---|
| **全般** | サーバーの[言語](./language.md)、[メッセージコマンド](./guides/prefix.md)、[権限](./guides/prefix.md#permissions)、[タイムゾーン](#timezone)、[ロール階層](#hierarchy) |
| **参加** | [Auto RaidMode](./features/raid-mode.md)、[キャプチャ](./features/captcha.md)、[アカウントの最低年齢](./features/onboarding.md#minage)、[自動ロール](./features/onboarding.md#autorole)、[ウェルカムメッセージ](./features/onboarding.md#welcome-message) |
| **保護** | [DISCON](./features/discon.md)、[スパム対策](./features/anti-spam.mdx)、[AutoMod](./features/automod.md)（[画像フィルター](./features/scam-images.md)、[リンク](./features/automod.md#links)、[他のサーバー](./features/automod.md#servers)、[ファイルの拡張子](./features/automod.md#files)）、[HoneyPot](./features/honeypot.md)、[予防スローモード](./features/slowmode.md)、[Authentification Manager](./features/authentication-manager.mdx)、[DM の遮断](./features/dm-lock.mdx) |
| **モデレーション** | [処罰](./features/sanctions.mdx)、[モデレーションポリシー](./features/sanctions.mdx#escalation)、[複数アカウント](./features/alt-accounts.md)（Identity Update。Premium サーバー限定の試験機能）、[サーバーのログ](./features/logs.md)、[通報](./features/reports.md)、[透明性](./features/transparency.md) |
| **ユーティリティ** | [バックアップ](./features/backup.md)、[タグロール](./features/tag-role.md)、[チャンネルロック](./features/channel-lock.md)、[勤務中ロール](./features/moderation.mdx#onduty)、[RaidProtect のログ](./features/moderation.mdx#logs)、メッセージのキャッシュ |

[Premium](/premium) 限定の画面も、閲覧はできます。アップデート後の 2 週間は、追加されたばかりの設定に「**新規**」バッジが表示されます。タブを開くまでは、そのタブにもバッジが付きます。

<details>
<summary>ボタンがグレーアウトしている、または操作が拒否される</summary>

RaidProtect に「**チャンネルの管理**」や「**ロールの管理**」の権限がなくても、`/settings` は開きます。これらの権限が必要な操作（「**代わりに作成する**」、キャプチャの有効化やチャンネルの選択、HoneyPot・Jail・通報のチャンネル）は、足りない権限を示して拒否されます。

キャプチャの画面では、RaidProtect に「**メンバーをキック**」と「**ロールの管理**」の権限がないあいだ、チャンネルのセレクターと「**作成**」「**有効にする**」ボタンがグレーアウトします。

</details>

### ロール階層 {#hierarchy}

Discord では、ボットが管理できるのは、自分の最上位ロールより下のロールだけです。RaidProtect より上にあるロールは、付与も削除もできず、そのロールを持つメンバーを処罰することもできません。「**ロール階層**」画面で、影響を受けるロールを確認できます。

<SettingsPath to={['全般', 'ロール階層']} />

「**確認**」をクリックします。

<Settings start="hierarchy" />

画面には RaidProtect の最上位ロールの位置が表示され、続いて次の項目が表示されます。

- **機能しない設定**：RaidProtect が付与または削除する必要があるのに RaidProtect より上にあるロール（Jail ロールや自動ロールなど）と、それを使っている設定。
- **RaidProtect より上のロール**：それぞれのメンバー数とともに表示されます。RaidProtect はこれらのメンバーを処罰できません。
- **連携サービスが管理するロール**：ボット、ブースト、サブスクリプションのロールです。手動で付与する人はいません。RaidProtect より上にあると、そのロールを持つメンバーを処罰できなくなるだけです。

**修正するには**、サーバー設定 > ロールを開き、RaidProtect のロールを、管理が必要なロールより上にドラッグします。そのあと「**再確認**」をクリックします。「**RaidProtect を上に移動する方法**」で、この手順を確認できます。

:::info
サーバーの所有者でない限り、ロールは自分の最上位ロールより下にしか移動できません。
:::

### タイムゾーン {#timezone}

<SettingsPath to={['全般', 'タイムゾーン']} />

[透明性のまとめ](./features/transparency.md#recaps)のように、RaidProtect が決まった時刻に投稿するものに使われます。「**編集**」をクリックし、UTC との差を選ぶか、`Europe/Paris` のようなタイムゾーン ID を入力すると、夏時間が自動で処理されます。未設定のサーバーは UTC です。

### 設定をリセットする {#reset}

`/settings` で設定を開き、「**リセット**」をクリックします。確認なしで、すぐにリセットされます。キャプチャの削除のような取り返しのつかない操作だけは、確認が求められます。

### ボットをカスタマイズする <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

ダッシュボード下部の「**カスタマイズ**」ボタンで、サーバー上での RaidProtect の見た目（ニックネーム、アバター、バナー、フォント、ニックネームの効果と色）を変更できます。

使える画像は PNG、JPEG、GIF、WebP で、10 MB までです。Premium が終了すると、アバター、バナー、ニックネームのスタイルは RaidProtect の標準に戻りますが、ニックネームはそのまま残ります。

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />サーバーに合う設定は？ {#quelle-config}

`/setup` ウィザードで、基本はひととおり設定できます。さらに進めたいときや、AI を使って導入を準備したいときは、困っていることから探してください。

| 困りごと | 設定すること |
|---|---|
| [レイド](/learn/discord-raid)：アカウントが一気に押し寄せる | [Auto RaidMode](./features/raid-mode.md) が、攻撃のあいだ参加をブロックまたは制限します。[DISCON](./features/discon.md) なら、サーバー全体をワンクリックで強化できます。 |
| [スパム](/learn/spam-discord)、宣伝、詐欺リンク | [スパム対策](./features/anti-spam.mdx)が自動で処罰します。[HoneyPot](./features/honeypot.md) は、スパムアカウントを罠にかけます。 |
| [ボット](/learn/self-bot)の大量参加 | [キャプチャ](./features/captcha.md)で、参加者全員に人間であることを証明させます。[アカウントの最低年齢](./features/onboarding.md#minage)で、前日に作られたアカウントを弾けます。 |
| 画像による詐欺（偽のプレゼント企画、フィッシング） | [画像フィルター](./features/scam-images.md)が検出して削除します。 |
| [ヌーク](/learn/discord-nuke)の危険や、スタッフのアカウント乗っ取り | [最小権限](/learn/least-privilege)を徹底し、[Authentification Manager](./features/authentication-manager.mdx) を使います。 |
| モデレーションを手伝ってくれるコミュニティがある | [通報](./features/reports.md)を有効にします。 |

その後、[処罰](./features/sanctions.mdx)（キック、タイムアウト、BAN、Jail）をサーバーに合わせて調整します。

設定で困ったときは、[トラブル対処](./guides/malfunctions.md)を見るか、[サポートサーバー](https://raidprotect.bot/discord)に参加してください。

## よくある質問 {#faq}

### RaidProtect を Discord サーバーに追加するには？

公式サイトから [RaidProtect を招待](https://raidprotect.bot/invite)し、管理者権限を付与して、`/setup` を実行します。同じ名前のボットのコピーが出回っているので、ほかのリンクは使わないでください。

### /setup と /settings は誰が使えますか？

どちらのコマンドも、サーバーの管理者だけが使えます。

### RaidProtect に管理者権限が必要なのはなぜですか？

すべてのチャンネルを自動でモデレートするためです。RaidProtect のロールは、管理者のロールと同じ高さに置いてください。Discord は、自分より上のロールを持つメンバーを処罰することを許しません。

### RaidProtect の機能を無効にするには？

`/settings` を開き、その機能のタブで無効にします。`/setup` をやり直してチェックを外すだけでは、無効になりません。
