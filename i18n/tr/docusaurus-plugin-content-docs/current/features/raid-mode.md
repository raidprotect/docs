---
title: "Discord anti-raid botu: sunucunuzu koruyun"
heading: "Anti-raid: toplu katılımları engelleme"
sidebar_label: Baskın modu
description: "RaidProtect'in anti-raid özelliği Discord sunucunuza gelen hesap dalgalarını algılar ve otomatik olarak engeller. Ayarlar, komutlar ve sık sorulan sorular."
keywords: ["saldırı", "raid", "toplu katılım", "sunucu baskını", "raid koruması"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Bir [Discord baskını](/learn/discord-raid), sunucunuza birkaç saniye içinde katılıp onu spamlayan ya da üyelerinizi taciz eden bir hesap dalgasıdır. RaidProtect'in **anti-raid** özelliği bu dalgayı fark eder ve hiçbir moderatör çevrimiçi olmasa bile kendiliğinden durdurur. Botun gelenlere ne yapacağını siz seçersiniz: davetleri engellemek, onları atmak ya da [captcha](./captcha.md)'ya göndermek.

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Ne işe yarar:** toplu hesap akışını durdurur, dalga geçtikten sonra sunucuyu yeniden açar.
- <BotIcon name="Time" />**Varsayılan:** 10 saniyede 10 katılımda devreye girer ve 5 dakika sürer.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Katılımlar', 'Otomatik RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Anti-raid nasıl çalışır? {#raid-mode}

<Anchor id="working" />Bir baskın sırasında hesaplar, moderatörlerinizin onları yasaklayabileceğinden daha hızlı gelir. RaidProtect bu yüzden onları tek tek işlemez: sunucuyu tüm katılımlara aynı anda etki eden **baskın moduna** alır.

1. **Dalgayı algılar.** **Otomatik RaidMode** katılımları 10 saniye boyunca sayar. Eşiğinizi aşarsa baskın modunu etkinleştirir.
2. **Gelenleri engeller.** Varsayılan olarak Discord davetleri kapatır. [Başka bir eylem](#action) seçebilirsiniz.
3. **Dalgayı işler.** İçeri girmiş hesaplar atılır, ya da bir captcha eylemi seçtiyseniz captcha'nın arkasına gönderilir.
4. **Sunucuyu yeniden açar.** Baskın modu, [seçtiğiniz süre](#duration) sonunda kapanır, en fazla 24 saat.

Log kanalınızdaki bir mesaj her etkinleştirmeyi ve her devre dışı bırakmayı bildirir. [Karşılama mesajı](./onboarding.md#welcome-message) bu sürede duraklatılır, böylece karşılama kanalı dolmaz.

## <BotIcon name="Settings" />Otomatik anti-raid'i ayarlama {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Otomatik RaidMode**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Sağ üstteki anahtarla etkinleştirin.

Aşağıdaki tüm ayarlar bu ekrandadır. RaidProtect'in **Sunucuyu Yönet** iznine ihtiyacı vardır.

<Settings start="antiraid" />

### Katılım sayısı {#threshold}

<SettingsPath to={['Katılımlar', 'Otomatik RaidMode', 'Üye sayısı / 10 saniye']} />

10 saniyede 10, 15, 20 ya da 30 üye seçin, ya da bir “**Özel değer**”. 10 ile 20 arası çoğu sunucuya uygundur. Sunucunuza sık sık çok sayıda üye aynı anda katılıyorsa bu sayıyı yükseltin: aksi halde basit bir duyuru ya da bir ortaklık, baskın olmadığı halde baskın modunu tetikleyebilir (yanlış alarm).

### Süre {#duration}

<SettingsPath to={['Katılımlar', 'Otomatik RaidMode', 'Devre dışı kalma öncesi süre']} />

1, 2, 5 ya da 10 dakika seçin, ya da 10 saniye ile 24 saat arasında bir “**Özel değer**” (örneğin `5m 30s`). Varsayılan olarak baskın modu 5 dakika sürer.

### Baskın sırasındaki eylem {#action}

<SettingsPath to={['Katılımlar', 'Otomatik RaidMode', 'Baskın sırasındaki eylem']} />

| Eylem | Yeni hesaplara ne olur | Kullanılabilirlik |
|---|---|---|
| “**Davetleri kilitle**” (varsayılan) | Discord sunucunun davetlerini kapatır, kimse giremez. | Ücretsiz, topluluk gerekli |
| “**Gelenleri at**” | Her gelen atılır, baskından sonra geri dönmeye davet eden bir özel mesaj alır. | <PremiumTag /> |
| “**Captcha'ya gönder**” | Gelenlerin girmek için captcha'yı geçmesi gerekir. | Ücretsiz, etkin captcha gerekli |
| “**Baskın boyunca captcha dondurulur**” | Gelenler captcha'yı geçmeden önce dalganın bitmesini bekler. | Ücretsiz, etkin captcha gerekli |

:::warning
“**Davetleri kilitle**” Discord'un topluluk özelliklerini gerektirir. [Sunucunuzda topluluğun etkin olduğunu kontrol edin.](../guides/community.md) Diğer eylemler bunlar olmadan çalışır.

Captcha kullanılamazken bir captcha eylemi seçerseniz RaidProtect dalgayı atar, ardından davetleri engeller.
:::

:::tip
Bir captcha eylemiyle [captcha tetiklemesini](./captcha.md#trigger) **Otomatik** olarak ayarlayın: yeni üyeleriniz captcha'yı yalnızca bir baskın sırasında geçer.
:::

#### Gelenleri at <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

“**Gelenleri at**” eylemi Discord topluluğu olmadan çalışır. Eski “**Atma modu**” anahtarının yerini alır. Premium sona ererse eylem “**Davetleri kilitle**”ye döner.

</PremiumCard>

### Baskın sırasında DM'leri kapatma {#close-dm}

<SettingsPath to={['Katılımlar', 'Otomatik RaidMode', "DM'leri kapat"]} />

Baskıncılar genellikle geçişlerinden yararlanıp üyelerinize özel mesajla [dolandırıcılık](/learn/token-grabber) ve kimlik avı gönderir. Bu seçenekle, Otomatik RaidMode etkinleştiği anda sunucu üyeleri arası DM'ler kapanır ve sona erdiğinde önceki ayarına döner.

Yalnızca “**Davetleri kilitle**” eylemiyle uygulanır. DM'leri kalıcı olarak kapatmak için [DM Kapatma](./dm-lock.mdx) özelliğini kullanın.

## <BotIcon name="Alert" />Baskın modunu elle etkinleştirme ya da durdurma {#enable}

Eşiğin altında bir baskının başladığını görüyor ya da bir saldırı bekliyor musunuz? Algılamayı beklemeyin.

<Command name="/raidmode [status] [duration]" />

- **Seçenek vermezseniz** komut, baskın modunun durumunu etkinleştirmek ya da durdurmak için bir düğmeyle gösterir.
- <Anchor id="disable" />**`[status]`**: etkinleştirmek için `True`, durdurmak için `False`.
- **`[duration]`**: örneğin `30m` ya da `2h`, en fazla 24 saat. Süre vermezseniz Otomatik RaidMode'un süresi uygulanır.

Elle açılan baskın modu, Otomatik RaidMode ile aynı [eylemi](#action) uygular. Komut [önekle de kullanılabilir](../guides/prefix.md).

Sunucuyu yeni üyelere 24 saatten uzun kapatmak için bunun yerine `/joinlock` ile [Katılım Kilidi](./join-lock.mdx) özelliğini kullanın.

## <BotIcon name="User" />Baskın sırasında bir üyenin girmesine izin verme {#bypass-raid}

Güvendiğiniz biri mi geliyor? Ona atılmadan sunucuya katılması için 10 dakika tanıyın.

<Command name="/bypass raid [kullanıcı]" />

`[kullanıcı]` yerine kişinin [kimliğini](../guides/id.mdx) yazın. Kullanıcı vermezseniz komut, izin verilen üyelerin listesini gösterir; aynı anda en fazla 7 üye olabilir.

:::warning
Bu komut yalnızca “**Gelenleri at**” eylemiyle işe yarar. Davetler engellenmişse Discord kimsenin girmesine izin vermez. Bir captcha eylemiyle [captcha bypass'ını](./captcha.md#bypass) kullanın.
:::

## <BotIcon name="Calendar" />Çok yeni hesapları reddetme {#minage}

Baskınlar çoğu zaman aynı gün oluşturulmuş hesaplar kullanır. Bunları yalnızca bir dalga sırasında değil, yıl boyunca reddedebilirsiniz.

<FeatureCard icon="Calendar" title="Minimum hesap yaşı" to="/docs/features/onboarding#minage">

Gereken yaşı ve çok genç hesaplara ne olacağını seçin: atma, gereken yaşa kadar karantina ya da captcha'nın arkasında bekletme.

</FeatureCard>

### Yeni bir hesaba izin verme {#bypass-minage}

<Command name="/bypass minage [kullanıcı]" />

Her şey [minimum yaş bypass'ında](./onboarding.md#bypass-minage) anlatılmıştır.

## Sık sorulan sorular {#faq}

### Discord sunucum baskın yiyor, ne yapmalı?

Katılımları durdurmak için hemen `/raidmode` ile baskın modunu etkinleştirin. İçeri girmiş baskıncılar spam yapıyorsa hedef kanalları [`/lock`](./channel-lock.md) ile kilitleyin ya da `@everyone` rolünün yazma hakkını kaldırmak için [DISCON](./discon.md) seviyesini 1'e alın. Sakinlik dönünce kalan hesapları yasaklayın ve etkilenen kanalları ya da rolleri [yedeklerle](./backup.md) onarın.

### Discord sunucusu baskınlara karşı nasıl korunur?

Otomatik RaidMode'u etkinleştirin, bir [minimum hesap yaşı](./onboarding.md#minage) isteyin ve girişe bir [captcha](./captcha.md) ekleyin. [Anti-spam](./anti-spam.mdx) yine de geçenlerin mesajlarıyla ilgilenir.

### RaidProtect'in anti-raid'i ücretsiz mi?

Evet. Otomatik algılama, `/raidmode` komutu, davet engelleme ve iki captcha eylemi ücretsizdir. Yalnızca “**Gelenleri at**” eylemi [Premium](/premium) sunuculara ayrılmıştır.

### Baskın modu baskın olmadan etkinleşti, nasıl önlenir?

Çok sayıda üye aynı anda katıldı, örneğin bir duyurudan sonra. `/raidmode` ile durdurun, ardından Otomatik RaidMode ayarlarında [katılım sayısını](#threshold) artırın.

### Anti-raid ile anti-spam arasındaki fark nedir?

Anti-raid **katılımları** izler: sunucuya katılan bir hesap dalgasını durdurur. [Anti-spam](./anti-spam.mdx) **mesajları** izler: çok fazla mesaj gönderen bir üyeye yaptırım uygular.

### Baskın modu otomatik olarak etkinleşir mi?

Evet. Varsayılan olarak sunucunuza 10 saniyede 10 kullanıcı katıldığında baskın modunu etkinleştiririz. Bu eşik Otomatik RaidMode ayarlarından yapılandırılabilir.

### Baskın modu yeni gelenlere ne yapar?

Seçilen eyleme bağlıdır: davetleri engellemek (varsayılan), gelenleri atmak ([Premium](/premium)), onları captcha'ya göndermek veya dalga bitene kadar dondurulmuş bir captcha'nın arkasında bekletmek.

### Baskın modu elle nasıl etkinleştirilir?

Atma iznine sahip bir kullanıcı `/raidmode` komutunu çalıştırır. Ardından etkinleştirmeyi bildirmek için log kanalında bir mesaj yayınlanır ve seçilen eylem gelenlere uygulanır.

### Baskın modu kendiliğinden devre dışı kalır mı?

Evet. `/raidmode` içinde seçilen sürenin ardından ya da yoksa Otomatik RaidMode'un süresinin ardından (varsayılan 5 dakika, en fazla 24 saat) kapanır. Aynı komutla daha erken durdurabilirsiniz.

### Discord topluluğunu etkinleştirmek gerekir mi?

Yalnızca Discord'un davet kapatmasını kullanan “**Davetleri kilitle**” eylemi için. “**Gelenleri at**”, “**Captcha'ya gönder**” ve “**Baskın boyunca captcha dondurulur**” eylemleri topluluk olmadan çalışır.

### Bir baskın sırasında meşru bir üyenin katılmasına izin verilebilir mi?

Evet, eylem “**Gelenleri at**” olduğunda `/bypass raid [kullanıcı]` komutuyla: üye atılmadan katılmak için 10 dakikaya sahip olur (aynı anda en fazla 7 bypass kullanıcısı). Captcha eylemleriyle `/bypass captcha [kullanıcı]` kullanın.
