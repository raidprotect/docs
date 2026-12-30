import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'アドベントカレンダー',
    day: '{n} 日目',
    newBadge: '新しい扉',
    title: 'RaidProtect のアドベントカレンダー',
    subtitle: '12 月 1 日から 24 日まで、毎日 1 つの新機能。',
    close: '閉じる',
    pick: '今日の扉を開くか、開いた扉をもう一度見てみましょう。',
    locked: '12 月 {n} 日に公開',
    soon: 'このマスはまだ開けられません。今夜か明日、もう一度ご覧ください。',
    christmas: 'メリークリスマス！1 か月間お付き合いいただき、ありがとうございました。',
    christmasLocked: '12 月 25 日にはサプライズが待っています。',
    changelog: '変更履歴をすべて見る',
    notify: '通知を受け取る',
    embedTitle: 'カレンダーの扉を開こう',
    embedText: '新機能を 1 日ずつ振り返り、今日の扉を開きましょう。',
    embedCta: 'カレンダーを開く',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: '「他のサーバー」フィルターに例外を設定',
      items: [
        '[「他のサーバー」](/docs/features/automod#servers)フィルターで、チャンネルに加えて**ロール**と**メンバー**も無視できるようになりました。',
        '設定はすべて、新しい[「例外」](/docs/features/automod#servers-ignored)画面で行います。',
        '[処罰](/docs/features/sanctions#config)の設定画面がよりコンパクトになりました。',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'キャプチャがインタラクティブに',
      items: [
        'すべてのサーバーで、コード入力式のキャプチャが[インタラクティブキャプチャ](/blog/3.7.0-interactive-captcha)に置き換わりました。',
        'Activity が開かない場合、メンバーは[ブラウザから認証](/docs/features/captcha#fallback)できます。',
        'Activity が[同意を求める](/docs/features/captcha#consent)対象を選べます。',
        '[キックまでの時間](/docs/features/captcha#timeout)によるキックは、ボットが再起動しても実行されます。',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'サーバーのリストがもっと大きく',
      items: [
        '[サーバーのリスト](/docs/features/automod#servers-lists)に専用の画面ができ、**Premium** では枠が 25 から 50 に増えます。',
        '新しい[スイッチ](/docs/features/automod#servers-switches)：認証済みサーバー、大規模なサーバー、18+サーバー、小規模なサーバー。',
        '[ScamLens](/docs/features/scam-images#list-sanction) の各リストに個別の処罰を設定できます（**Premium**）。',
        'キャプチャ画面の上部に**キャプチャをテスト**ボタン。',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'ようこそメッセージを一新',
      items: [
        '[「外観」](/docs/features/onboarding#welcome-look)ウィンドウ：埋め込みか新しいレイアウトか、そしてようこそカードの背景を選べます。',
        '[複数のようこそテキスト](/docs/features/onboarding#welcome-text)から、参加のたびにランダムに選ばれます。',
        'サーバーガイドのアクションが[ワンクリックのボタン](/docs/features/onboarding#welcome-buttons)になります。',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Activity を使わないキャプチャ',
      items: [
        '[Discord 内のキャプチャ](/docs/features/captcha#keypad)：メンバーはシャッフルされたパッドで画像のコードを入力します。',
        '[Activity](/docs/features/captcha#activity) に新しい課題：点を順番につなぎます。',
        'キャプチャのメッセージが削除されても、自動で投稿し直されます。',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'ロール、チャンネル、絵文字のすべてがわかる',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) はロールのすべてを表示します。危険な権限も含みます。',
        '[`/channel info`](/docs/features/utilities#channel-info) はチャンネルを見られる人を表示し、@everyone の危険な権限を知らせます。',
        '[`/emojis info`](/docs/features/utilities#emojis-info) と [`/emojis roles`](/docs/features/utilities#emojis-roles) で、絵文字の詳細とそのロールを確認できます。',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: '招待をしっかり管理',
      items: [
        '[`/invites`](/docs/features/invites) で、Discord の 1,000 件の招待上限に対する現在の状況がわかります。',
        'よく使われている招待、その作成者、15 日間の[グラフ](/docs/features/invites#chart)。',
        '[高度な招待](/docs/features/invites#create)：有効期限、使用回数、参加時のロール、特定の人だけが使える招待。',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: '処罰のあとの後始末',
      items: [
        '`delete-invites` オプションで[処罰したメンバーの招待を削除](/docs/features/sanctions#delete-invites)できます。**Premium** では自動です。',
        '[招待の自動上限](/docs/features/invites#auto-limit)（**Premium**）が、上限に達する前に空きを作ります。',
        '[「ロール階層」](/docs/setup#hierarchy)画面に、RaidProtect が管理できないロールが一覧表示されます。',
        '[スパム対策](/docs/features/anti-spam#config)がメニューになり、スパムの種類ごとに項目ができました。',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'チームでのモデレーション',
      items: [
        '`/sanctions` と `/modview` の返信は、**公開する**ボタンで[チャンネルに共有](/docs/features/sanctions#public)できます。',
        '[`/sanctions clear`](/docs/features/sanctions#clear) は、メンバーの処罰履歴を消去します。オーナーはサーバー全体も消去できます。',
        'Jail 中のメンバーの[ニックネームの前に 🔒](/docs/features/sanctions#jail-nickname)。',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "数字で見る処罰",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats)：7 日間から 12 か月までのサーバーの処罰をグラフで表示します。",
        "**Jail に変更**ボタンで [BAN を解除](/docs/features/sanctions#ban-to-jail)し、メンバーの復帰時に Jail に入れます。",
        "`/sanctions search` は理由で処罰を探せるようになり、[`/sanctions clear`](/docs/features/sanctions#clear) はフィルターに対応しました。",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "もう一度キャプチャへ",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify)：メンバーをキャプチャに戻します。認証されるとロールが戻ります。",
        "**Premium**：[未認証者へのリマインド](/docs/features/captcha#reminder)が、キャプチャを解いていないメンバーに通知します。",
        "メンバーがすぐ退出すると[歓迎メッセージ](/docs/features/onboarding#welcome-mention)が削除されます。",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "サーバーのすべてのログ",
      items: [
        "新しい[サーバーログ](/docs/features/logs)がすべてのサーバーで使えます。5つのカテゴリを、それぞれ専用のチャンネルに。",
        "各ログは[誰が行ったか](/docs/features/logs#families)を示し、変更の前と後を表示します。",
        "**Premium**：ボイスログ、コンパクト形式、24時間の[メッセージのキャッシュ](/docs/features/logs#cache)。",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "より素早い ScamLens",
      items: [
        "認識された詐欺画像はその場で[削除され、処罰されます](/docs/features/scam-images#sanction)。",
        "既知の詐欺に似ているものの確実ではない画像は、処罰なしで削除され、ログにコピーされます。",
        "送信から 15 分以上たって認識された詐欺は、誰がどこに投稿したか、なぜ何も適用されなかったかを、**処罰する** と **無視** のボタンとともに表示します。",
        "同じチャンネルの[ログ](/docs/features/logs)は 1 つのメッセージにまとめられます。",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "タグロールに段階が登場",
      items: [
        "[タグロール](/docs/features/tag-role#tiers)に**段階**が加わりました。メンバーがサーバーのタグを長く付けているほど、多くのロールを受け取れます。",
        "無料版ではタグのロールに加えて 1 段階、**Premium** では 4 段階。メンバーごとに表示期間を手動で設定することもできます。",
        "猶予時間のあいだは、タグを外してもロールが保持されます。1 分まで、**Premium** では最大 1 時間です。",
        "[ScamLens](/docs/features/scam-images)：詐欺の事案ごとにログは 1 件だけで、メッセージが削除されるたびに更新されます。",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "招待のスパム対策が登場",
      items: [
        "招待の[スパム対策](/docs/features/anti-spam)：招待を一度に作りすぎたメンバーは処罰され、その招待は削除されます。",
        "ボット（招待の追跡、パートナーシップ）は既定で除外されます。",
        "設定の変更がより多く RaidProtect のログに記録され、変更前と変更後の値も表示されます。",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect が 30 言語に対応",
      items: [
        "RaidProtect が Discord のすべての[言語](/docs/language)に対応しました。19 言語が加わり、合計 30 言語です。",
        "スレッドの[スパム対策](/docs/features/anti-spam)：スレッドやフォーラム投稿を一度に作りすぎたメンバーは処罰され、そのスレッドは削除されます。",
        "[ログ](/docs/features/logs)：同じグループの複数のログ種別を、まとめて別のチャンネルに送れます。",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "DiscordのAutoModフィルターをRaidProtectで",
      items: [
        "[Discordのフィルター](/docs/features/automod#discord)を`/settings`から設定できます：メンションスパム、スパム、フラグ付きの単語。",
        "各フィルターごとに：例外、投稿者へのメッセージ、アラートチャンネル、RaidProtectの処罰。",
        "Discordですでに設定済みのフィルターは設定ごと引き継がれ、置き換えられることはありません。",
        "[ウェルカムメッセージ](/docs/features/onboarding#welcome-color)にDiscordのカラーピッカー、`/display`と処罰の詳細に「...」メニュー。",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "/backup でサーバーをバックアップ",
      items: [
        "[`/backup`](/docs/features/backup)で、サーバーのチャンネル、ロール、権限、設定、絵文字、ステッカー、サウンドを保存できます。",
        "Premium なしで 1 件、Premium で 5 件まで、削除するまで保管されます。",
        "[復元](/docs/features/backup#restore)は、プレビューのあと、足りないものを作り直すか、サーバーを置き換えます。",
        "オーナーが[復元できる人](/docs/features/backup#access)を選べます。オーナーだけか、管理者も含めるかです。",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "メッセージに独自の AutoMod ルール",
      items: [
        "[単語、正規表現、既成ルール](/docs/features/automod#rules)をブロック：文字体系、Zalgo、リンク、絵文字など。",
        "最大 100 個のルールを Discord が送信前に適用し、ルールごとに例外、メッセージ、処罰を設定できます。",
        "それぞれのルールは、例と普通のメッセージで[保存前にテスト](/docs/features/automod#rules-checks)されます。",
        "チャンネルが並べ替えられたときの[ログ](/docs/features/logs#families)が加わり、ログでメンションされたメンバーは名前で表示されます。",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod が名前も監視します",
      items: [
        "[プロフィールのルール](/docs/features/automod#profile)が、一覧の先頭に出る名前、装飾された名前、別の文字体系の名前を隔離します。",
        "[名前変更用ロール](/docs/features/automod#profile-common)で、隔離されたメンバーが自分でニックネームを直せます。",
        "Discord のリストが[最もブロックした単語](/docs/features/automod#discord-words)を、ワンクリックで許可できます（Premium）。",
        "メッセージのルールは単語と正規表現をまとめて持てるようになり、リンクのルールは https:// のないリンクもブロックします。",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod が完成しました",
      items: [
        "[名前変更ロール](/docs/features/automod#profile-common)はプロフィールの画面で選べ、RaidProtect に作成してもらうこともできます。",
        "[RaidProtect の許可単語](/docs/features/automod#discord-words)が、Discord が誤ってブロックする単語を通します。",
        "[自動名前変更](/docs/features/automod#profile-rename)が、名前を理由に隔離されたメンバーのニックネームを直します（Premium）。",
        "Discord の枠が埋まっていても、RaidProtect が[ルールを自分で適用](/docs/features/automod#rules-raidprotect)します（Premium）。",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect がリンクを確認",
      items: [
        "[リンクスキャン](/docs/features/automod#links-scan)は、すべてのリンクを最終的なリンク先までたどり、悪質なサイトのリストと照合します。",
        "危険なリンク、不審なリンク、アダルトサイト、過激なサイト：[削除、運営チームへのアラート、処罰](/docs/features/automod#links-action)から選べます。",
        "迷ったら、[リンクをテスト](/docs/features/automod#links-test)にリンクを貼り付けてください。RaidProtect がどう扱うかがわかります。",
        "[詐欺画像](/docs/features/scam-images)は、アニメーション付きでも WebP まで検査します。",
        "[`/display`](/docs/features/display#plain) のパネルをコンテナなしで表示し、チャンネルになじませることができます。",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "サーバーを巻き戻す",
      items: [
        "[自動バックアップ](/docs/features/backup#automatic)は 2 日前のサーバーの状態を保管します（30 日分は Premium）。最初の `/backup` から始まります。",
        "[巻き戻し](/docs/features/backup#undo)なら、選んだ変更だけを元に戻せます。",
        "アカウントが乗っ取られた？ メンバーを選ぶだけで、[そのメンバーが変えたものすべて](/docs/features/backup#undo-member)にもうチェックが入っています。",
        "[期間や種類](/docs/features/backup#undo-filters)でも絞り込めます。「昨日 18:00」のような指定や、ロールだけの指定もできます。",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "処罰のエスカレーション",
      items: [
        "[処罰のエスカレーション](/docs/features/sanctions#escalation)が次の処罰を代わりに適用します。例：警告 3 回で 1 時間のタイムアウト、5 回で 1 日のタイムアウト。",
        "[段階ごと](/docs/features/sanctions#escalation-steps)に、数える処罰、達する回数、その後の処罰を設定できます。3 段階まで、Premium なら 10 段階です。",
        "ログには、達した段階と、そこに至った処罰が表示されます。",
        "リンクをブロックするルールが、Tenor、Klipy、Giphy、Imgur の [GIF を通すようになりました](/docs/features/automod#links-gifs)。",
      ],
    },
  },
};

export default locale;
