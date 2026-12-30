---
title: "Discord log botu: sunucuda olan her şeyi izleyin"
heading: "Loglar: sunucunuzda kimin ne yaptığını görün"
sidebar_label: Sunucu logları
description: "Discord sunucunuzda bir mesajı kimin sildiğini, kanal oluşturduğunu ya da rol değiştirdiğini öğrenin: RaidProtect logları her eylemi ve sahibini kaydeder."
keywords: ["mesaj geçmişi", "silinen mesaj", "düzenlenen mesaj", "log", "kim sildi", "mod log", "ses kanalı"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Bir mesaj kayboldu, bir kanalın adı değişti, bir üye rolünü kaybetti: bunu kim yaptı? RaidProtect **sunucu logları**, Discord sunucunuzda olanların izini tutar: kimin kanal oluşturduğu, rol değiştirdiği, mesaj sildiği ya da bir üyenin sesli kanaldan bağlantısını kestiği. Her log eylemi yapanla başlar (“@modo #genel kanalını oluşturdu.”) ve bir değişikliğin öncesini ve sonrasını gösterir.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Ne işe yarar:** sunucunuzda kimin neyi, ne zaman yaptığını bilmek.
- <BotIcon name="ChannelText" />**Nasıl düzenlenir:** loglar 5 aileye ayrılır ve her biri için bir kanal seçersiniz.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Moderasyon', 'Sunucu logları']} />

</InBrief>

## <BotIcon name="Settings" />Logları ayarlama {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Moderasyon**” sekmesini açın.
3. “**Sunucu logları**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Her aile için bir kanal seçin. [Log biçimi](#format) aynı ekranın üstünden ayarlanır.

Her aile birkaç log türü içerir. Türleri tek tek ayarlamak için bir aileyi açın; iki liste vardır:

- **Gönderilen türler**: bir türün işaretini kaldırarak onu hiçbir yere göndermeyin.
- **Başka kanaldaki türler**: bir türe ayrı bir kanal verin. Ayrı kanalı olmayan bir tür, ailesinin kanalını izler.

**3 farklı log kanalı** kullanabilirsiniz, <PremiumTag /> ile **15**. Premium olmadan yalnızca ilk 3 kanal log alır: diğerleri duraklatılır ve ayarları saklanır.

RaidProtect'in kendi logları (“**Genel**”, “**Moderasyon**” ve “**Captcha**” kanalları) ayrıca, <SettingsPath to={['Araçlar', 'RaidProtect logları']} /> altında ayarlanır. [Moderasyon logları](./moderation.mdx#logs) ile birlikte anlatılırlar.

## <BotIcon name="Filter" />Log aileleri {#families}

| Aile | Kaydedilenler |
| --- | --- |
| **Teknik (sunucu, kanallar ve roller)** | **Sunucu:** değişiklikleri.<br />**Kanallar:** oluşturulan, değiştirilen veya silinen kategoriler, kanallar, sesli kanallar ve alt başlıklar, izinler dahil. Katılınan, ayrılınan veya bir üyenin çıkarıldığı alt başlıklar. Kanalların yeni sırası, taşınan kanallarla birlikte (en fazla 15).<br />**Roller ve webhook'lar:** değişiklikleri ve rollerin yeni sırası.<br />**Botlar ve entegrasyonlar:** rolleriyle birlikte eklenen veya kaldırılan botlar, entegrasyonlar.<br />**Discord AutoMod:** kuralları, eklenen veya kaldırılan kelimeler ve ifadelerle birlikte.<br />**Planlanmış etkinlikler:** değişiklikleri ve ilgilenen üyeler <PremiumTag />. |
| **Üyeler** | Katılımlar (hesap yaşıyla) ve ayrılmalar (katılma tarihi ve rollerle), oluşturulan veya silinen davetler, kabul edilen kurallar, eklenen veya kaldırılan roller, takma adlar, avatarlar, çıkarılan etkin olmayan üyeler ve takviyeler. |
| **Mesajlar** | Kimin sildiğiyle birlikte silinen mesajlar, düzenlenen mesajlar, toplu silmeler, sabitlenen veya sabitlemesi kaldırılan mesajlar. |
| **Ses** <PremiumTag /> | Katılımlar, oturum süresiyle birlikte ayrılmalar, kanal, mikrofon, ses, kamera ve ekran paylaşımı değişiklikleri. Ekibin eylemleri (susturma, sağırlaştırma, taşıma, bağlantıyı kesme) ayrı ve sahibiyle birlikte kaydedilir. Başlatılan, değiştirilen veya sona eren sahne etkinlikleri ile söz alan veya el kaldıran üyeler. |
| **Emojiler ve tepkiler** | Oluşturulan, değiştirilen veya silinen emojiler, çıkartmalar ve soundboard sesleri. Emoji oluşturulduğunda veya değiştirildiğinde görseli logun yanında görünür. Eklenen veya kaldırılan tepkiler <PremiumTag /> varsayılan olarak işaretsizdir. |

### Bir logda görünenler {#content}

Düzenlenen bir mesaj öncesini ve sonrasını gösterir. Uzun bir mesajda yalnızca değişen satırlar görüntülenir.

Bir logda bahsedilen üyeler, log kanalını göremeseler ya da sunucudan yeni ayrılmış olsalar bile adlarıyla görünür. Asla bildirim almazlar. Davetler tıklanabilir bir bağlantı olarak değil, kod olarak görünür.

Eylemi yapan kişi bir **sebep** verdiğinde (Discord denetim kaydında görünür), sebep logda yer alır.

### RaidProtect'in sildiği mesajlar {#raidprotect-deletions}

RaidProtect'in kendi sildiği mesajlar (anti-spam, HoneyPot, dolandırıcılık önleme, `/clear`) ilgili modülün loglarında kalır, tekrarlanmaz. RaidProtect bir mesajı yaptırım uygulamadan sildiğinde, örneğin [HoneyPot'un yaptırımdan önceki bekleme süresi](./honeypot.md#grace) sırasında, silinen mesajın logu nedenle biter: `Honeypot (yaptırımdan önceki bekleme süresi)`.

## <BotIcon name="Custom" />Log biçimi {#format}

Biçimi sunucu loglarının ekranının üstündeki “**Log biçimi**” bölümünden seçin.

| Biçim | Görünüm |
| --- | --- |
| **Varsayılan** | Saat, simge, adlarıyla birlikte etiketler, ardından ayrıntı. |
| **Çerçeveli** | Log başına başlığı ve ayrıntısıyla renkli bir kutu. |
| **Kompakt** <PremiumTag /> | Log başına tek satır: saat, simge ve etiketler. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Premium'u kaybeden bir sunucu Varsayılan biçime döner. Seçimi, geri dönüşü için saklanır.

## <BotIcon name="Search" />Log düğmeleri {#buttons}

Log türüne göre altında düğmeler görünür:

| Düğme | Ne yapar |
| --- | --- |
| “**Kanalı gör**”, “**Mesajı gör**”, “**Etkinliği gör**”, “**Emojiyi gör**” | İlgili öğeye bir bağlantı. |
| “**Rol**” | Rolün [`/roleinfo`](./utilities.mdx#roleinfo) kartını açar. |
| “**Kanal**” | Kanalın veya alt başlığın [`/channel info`](./utilities.mdx#channel-info) kartını açar. |
| “**Emoji**” | Emojinin [`/emojis info`](./utilities.mdx#emojis-info) kartını açar. |
| “**Üye bilgileri**” | Üyenin moderasyon kartını ([`/modview`](./moderation.mdx)) bir pencerede açar. `/modview` komutuna erişiminiz olmalıdır. |

“**Üye bilgileri**” penceresi kartın metinlerini içerir. Kartın tamamını düğmeleriyle birlikte sohbette almak için pencerenin altındaki “**Tam kartı bana, eylemleriyle birlikte gönder**” kutusunu işaretleyin.

## <BotIcon name="Time" />Bellekteki mesajlar {#cache}

Silinen bir mesajın içeriğini bulabilmek için RaidProtect son mesajları bellekte tutar: ücretsiz sürümde **30 dakika**, [Premium](/premium) ile **24 saat**. Bunun için “**Araçlar**” sekmesinde [mesaj önbelleğini](./utilities.mdx#message-cache) etkinleştirin. [Anti-spam](./anti-spam.mdx) veya [bildirimler](./reports.md) etkinse zaten etkindir. Bu süreden sonra log, içeriğin saklanmadığını belirtir. Aynı süre [`/snipe`](./moderation.mdx#snipe), `/modview` komutunun snipe kısmı ve [bildirimlerdeki](./reports.md) “**Sunucudaki mesajlar**” kutusu için de geçerlidir.

<PremiumTag /> ile silinen mesajların ekleri de loga kopyalanır: dosya başına 10 MB, sunucu başına 100 MB. En eskiler önce değiştirilir.

## Sık sorulan sorular {#faq}

### Discord'da bir mesajı kimin sildiğini nasıl anlarım?

[Sunucu loglarında](#config) “**Mesajlar**” ailesi için bir kanal seçin. Silinen her mesaj, silen kişiyle birlikte orada kaydedilir. [Mesaj önbelleği](#cache) etkinse ve mesaj 30 dakikadan, [Premium](/premium) ile 24 saatten yeniyse içeriği de gösterilir.

### Discord sunucusunda loglar nasıl etkinleştirilir?

`/settings` yazın, “**Moderasyon**” sekmesini açın, ardından “**Sunucu logları**” yanındaki “**Yapılandır**”a tıklayın. Sonra her log ailesi için bir kanal seçin.

### Silinen bir mesajın içeriği neden loglarda görünmüyor?

Ya [mesaj önbelleği](#cache) kapalıydı ya da mesaj çok eskiydi: RaidProtect mesajları 30 dakika, [Premium](/premium) ile 24 saat saklar. Bu durumda log, içeriğin saklanmadığını belirtir.

### Bir üyenin sesli kanaldan kim tarafından çıkarıldığını nasıl anlarım?

[Premium](/premium) sunuculara özel “**Ses**” ailesi, ekibin eylemlerini sahibiyle birlikte kaydeder: susturma, sağırlaştırma, taşıma veya bağlantıyı kesme.

### RaidProtect'in Discord logları ücretsiz mi?

Evet: 3 farklı log kanalı ve 30 dakikalık bellekteki mesajlarla. [Premium](/premium) 15 kanala ve 24 saate çıkarır; ayrıca ses loglarını, tepkileri, Kompakt biçimi ve silinen eklerin kopyasını ekler.
