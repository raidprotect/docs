---
title: Katılımlar ve karşılama
description: "RaidProtect'in karşılaması Discord sunucunuzun yeni üyelerine hoş geldin der, onlara rollerini verir ve çok yeni hesapları filtreler."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect'in **karşılaması**, Discord sunucunuzun yeni üyeleriyle katıldıkları andan itibaren ilgilenir: adlarına hazırlanmış bir kartla bir **karşılama mesajı**, **otomatik roller** ve genellikle [baskınlar](/tr/learn/discord-raid) sırasında kullanılan, o iş için oluşturulmuş hesapları uzak tutan bir **minimum hesap yaşı**. Bu üç ayar, `/settings` komutunun “**Katılımlar**” sekmesinde, [captcha](./captcha.md) ve [Otomatik RaidMode](./raid-mode.md)'un yanında bulunur.

## ❓ Nasıl çalışır? {#working}

Bir kullanıcı sunucunuza katıldığında, kabul edilmeden önce [baskın modu](./raid-mode.md#action), [minimum hesap yaşı](#minage) ve ardından [captcha](./captcha.md) uygulanır. Kabul edildikten sonra [otomatik rollerini](#autorole) ve [karşılama mesajını](#welcome-message) alır.

## 👋 Karşılama mesajı {#welcome-message}

Karşılama mesajı, bir üye sunucuya kabul edildiğinde seçtiğiniz kanala gönderilir. Her üye için oluşturulan bir **karşılama kartı** içerir (avatarı, “Hoş geldiniz:” ve ardından sunucunun adı, ayrıca botlar hariç üye numarası); bir metin yazdıysanız kartın öncesinde o metin yer alır. Botları ayırt etmek için RaidProtect'in **Sunucuyu Yönet** iznine ihtiyacı vardır: o olmadan karşılama mesajı ekranı sizi uyarır ve kartın numarası ile `{server.human_count}` botları da sayar.

<Settings start="welcome" />

### Karşılama mesajını etkinleştirme {#welcome-config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Karşılama mesajı**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. “**Karşılama kanalı**” içinde mesajın gönderileceği metin kanalını seçin. Bir kanal seçmek mesajı etkinleştirir.

Bir kanal seçiliyken seçicinin altında görünen “**Kanalı kaldır**” düğmesi kanalı kaldırır: mesaj artık herkese açık olarak gönderilmez, yalnızca [captcha Activity'sinin](./captcha.md#activity) karşılama kartı etkin kalır.

Ekranın sağ üstündeki anahtar, karşılama mesajını etkinleştirir veya devre dışı bırakır. Mesajın bir önizlemesi ekranın altında görüntülenir ve her değişiklikte güncellenir.

:::info
Karşılama kanalı; captcha, jail, HoneyPot veya DISCON kanalı olamaz. Kanal silinirse ayar boşaltılır.
:::

### Metin ve değişkenler {#welcome-text}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Karşılama mesajı**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. “**Mesaj içeriği**” içinde “**Metin**”e tıklayın.
5. Mesajınızı “**Mesaj 1**” alanına yazın (mesaj başına en fazla 400 karakter), ardından onaylayın. Yalnızca kartı göndermek için tüm alanları boş bırakın: mesaj o zaman metinsiz gider, kart ve [düğmeler](#welcome-buttons) renk çubuğu olmadan tek başına görüntülenir.

<SettingsModal name="welcomeText" />

**Rastgele seçilen birden fazla mesaj:** karşılamayı çeşitlendirmek için “**Mesaj 2**” alanını da doldurun. Her yeni üye, doldurulmuş mesajlardan birini rastgele alır; ekrandaki önizleme ilkini gösterir. Ücretsiz sürümde 2 mesajınız, [Premium](/tr/premium) ile 4 mesajınız olur (“**Mesaj 3 (Premium)**” ve “**Mesaj 4 (Premium)**”).

Metni hiç ayarlamadığınız sürece mesaj, sunucunun dilinde varsayılan metni, “**`{server.name}`** sunucusuna hoş geldin `{user.mention}`! 🎉” mesajını kullanır. Şu değişkenleri kullanabilirsiniz:

| Değişken | Yerine geçen |
|---|---|
| `{user.mention}` | Üyenin etiketi |
| `{user.name}` | Kullanıcı adı |
| `{user.displayname}` | Görünen adı |
| `{user.id}` | [Kimliği](../guides/id.mdx) |
| `{user.created}` | Hesabının oluşturulma tarihi, göreli olarak (örneğin “3 yıl önce”) |
| `{server.name}` | Sunucunun adı |
| `{server.member_count}` | Sunucunun üye sayısı |
| `{server.human_count}` | Sunucunun üye sayısı, botlar hariç |
| `{server.id}` | Sunucunun kimliği |

:::tip
`{user.created}`, ekibinizin aynı gün oluşturulmuş bir hesabı bir bakışta fark etmesine yardımcı olur, örneğin: “Hoş geldin `{user.mention}`, hesap `{user.created}` oluşturuldu.”
:::

### Görünüm {#welcome-look}

“**Mesaj içeriği**” içindeki “**Görünüm**” düğmesi, iki ayar içeren bir pencere açar:

<SettingsModal name="welcomeLook" />

| Ayar | Seçenekler |
|---|---|
| “**Mesaj biçimi**” | “**Embed**” *(varsayılan)*: klasik biçim, metin ve kart bir embed içinde. “**Bileşenler V2**”: Discord'un yeni düzeniyle metin, kart ve düğmeler tek bir blokta. |
| “**Kart arka planı**” | “**RaidProtect**” *(varsayılan)*: RaidProtect gradyanı. “**Düz açık**” veya “**Düz koyu**”: gradyansız, düz bir arka plan. “**Özel renk**” (**Premium**): “**Arka plan rengi (premium)**” renk seçicisiyle belirlediğiniz, istediğiniz renk. |

Premium olmadan özel bir renk kaydedilmez, ancak diğer seçimleriniz kaydedilir.

### Seçenekler {#welcome-mention}

“**Seçenekler**” satırı mesajın seçeneklerini özetler. Bunları bir pencerede değiştirmek için “**Ayarla**”ya tıklayın:

<SettingsModal name="welcomeOptions" />

- “**Üyeyi etiketle**”, varsayılan olarak işaretli: etiketleme, karşılama mesajı gönderildiğinde üyeye bildirim gönderir. Yalnızca gelenleri etiketler, asla @everyone'ı veya rolleri etiketlemez.
- “**Üye çabuk ayrılırsa karşılamayı sil**”, varsayılan olarak işaretsiz: üye 30 dakika içinde (Premium ile 24 saat) sunucudan ayrılırsa karşılama mesajı silinir. Raid sonrası gibi toplu ayrılmalar birlikte işlenir.

### Düğmeler {#welcome-buttons}

Mesajın altına, sunucunun bir kanalına götüren düğmeler ekleyebilirsiniz; örneğin “Kuralları oku”.

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Karşılama mesajı**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. “**Düğmeleri yönet**” içinde “**Düğme ekle**”yi seçin.
5. Düğmeye bir ad verin, bağlanacak kanalı ve dilerseniz bir **emoji** seçin: standart bir emoji ya da bu sunucunun bir emojisi (`<:ad:id>`, `:ad:` veya kimliği). Geçersiz bir emoji kaydı engellemez: düğme emojisiz oluşturulur.

Bir düğmeyi düzenlemek veya silmek için aynı listeden seçin.

Sunucunuzda eylemleri olan bir sunucu rehberi (Server Guide) varsa “**Düğmeleri yönet**” ayrıca “**Sunucu rehberinden ekle**” (« Sunucu rehberinizin eylemlerini alır ») seçeneğini sunar. “**Sunucu rehberi düğmeleri**” penceresi rehberin eylemlerini listeler: işaretlenen her eylem, başlığı ve emojisiyle kendi kanalına giden bir düğme olur. Aynı kanal için zaten var olan bir düğmenin yerine geçer. Toplam, aşağıdaki sınırın içinde kalır: aşıldığında hiçbir şey kaydedilmez ve bir mesaj üst sınırı belirtir.

**Sınırlar:** ücretsiz sürümde 2 düğme, [premium](/tr/premium) sürümde 4 düğme. Premium sona ererse yalnızca ilk 2 düğme görüntülenmeye devam eder.

### Renk <span className="badge-premium">Premium</span> {#welcome-color}

[Premium](/tr/premium) ile mesajın solundaki çubuğun rengini seçmek için “**Mesaj içeriği**” içinde “**Renk**”e tıklayın: listeden bir RaidProtect rengi ya da “**Özel renk**” renk seçicisiyle istediğiniz herhangi bir renk. Değiştirirseniz listedeki rengin yerine geçer. Seçim yapılmazsa mesaj, [özelleştirdiyseniz](/tr/premium) botun takma ad rengini, aksi halde varsayılan rengi kullanır. Karşılama kartı aynı renkle tonlanır.

### Yoğun katılım ve baskınlar {#welcome-raid}

- **Gruplama:** çok sayıda üye aynı anda geldiğinde, kanalı doldurmamak için katılımlar gruplanır.
- **Baskın sırasında duraklatma:** RaidProtect'in [baskın modu](./raid-mode.md) veya [Join lock](./join-lock.mdx) etkin olduğu sürece hiçbir karşılama mesajı gönderilmez.

## 🏷️ Otomatik roller {#autorole}

Otomatik roller, her yeni üyeye katılır katılmaz ya da etkinse [captcha](./captcha.md)'nın başarıyla geçilmesinden sonra verilir. Ayarı otomatik olarak aktarılan eski captcha otomatik rolünün yerini alırlar.

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Otomatik roller**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Bir veya daha fazla rol seçin.

Tüm otomatik rolleri kaldırmak için “**Sıfırla**”ya tıklayın.

<Settings start="autorole" />

**Sınırlar:** ücretsiz sürümde 3 rol, [premium](/tr/premium) sürümde 10 rol.

:::warning
İzinsiz roller seçin: katılımda verilen bir rol hiçbir yetki vermemelidir. RaidProtect, bir entegrasyon tarafından yönetilen rolleri, kendi rolünün veya sizin rolünüzün üstündeki rolleri, moderasyon izni veren rolleri ve captcha'nın doğrulanmamış rolünü reddeder. Seçilen bir rol sonradan izin kazanırsa sizi uyarır. Seçilen bir rolde reddedilen izinler varsa hata kutusu, bu izinleri sizin yerinize kaldıran bir “**Bu izinleri kaldır**” düğmesi (birden fazla rol varsa “**@rolü düzelt**”) sunar; koşullar [Etiket Rolü](./tag-role.md) ile aynıdır: **Rolleri Yönet** izni, daha yukarıda bir rol ve sizin sahip olmadığınız bir izin olmaması.
:::
:::info
Sunucunuz otomatik rolü için başka bir bot kullanıyorsa rolü captcha'dan önce verebilir. Onu RaidProtect'in otomatik rolleriyle değiştirin.
:::

## 🤖 Botların gelişi {#bots}

Bu, RaidProtect'in **antibot** özelliğidir: sunucunuza katılan botları denetler.

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Botlar**” yanındaki “**Yapılandır**” düğmesine tıklayın.

- **Botların rolleri**: her bota geldiği anda [otomatik rollerin](#autorole) **yerine** verilir. Rol seçilmezse botlar otomatik rolleri alır. **Sınırlar:** ücretsiz sürümde 1 rol, [Premium](/tr/premium) ile 15 rol.
- **İzin verilmeyen botları at**: önceden [izin verilmediyse](#bypass-bot) eklenen her bot atılır. Varsayılan olarak devre dışıdır.
- **Bot girişi yönetimi**: atmayı kimin açıp kapatabileceği ve `/bypass bot` ile bir bota kimin izin verebileceği: “**Yalnızca sahip**”, “**Kimliği doğrulanmış yöneticiler**” (Yönetici izni ve sunucuda açık bir [Authentication Manager](./authentication-manager.mdx) oturumu) veya “**Yöneticiler**” (Yönetici izni yeterlidir). Sunucu sahibi bunu her zaman yapabilir ve bu ayarı yalnızca o değiştirir. Varsayılan: RaidProtect'in zaten bulunduğu sunucularda yalnızca sahip, yeni sunucularda kimliği doğrulanmış yöneticiler.

RaidProtect, bir entegrasyon tarafından yönetilen rolleri, kendi rolünün veya sizin rolünüzün üstündeki rolleri ve **Yönetici** iznini veren rolleri reddeder. Moderasyon izni olan bir rol bir uyarıyla kabul edilir: onu güvendiğiniz botlara ayırın.

### Bir bota izin verme {#bypass-bot}

Şu komutu kullanın: ```/bypass bot [bot]```

`[bot]` yerine izin verilecek botu yazın: bot, sonraki 10 dakika içinde sunucuya atılmadan **bir kez** katılabilir. Bot belirtilmezse komut, şu anda izin verilen botları listeler. Her izin loglarınıza kaydedilir.

:::info
RaidProtect'in bir botu atabilmesi için “**Üyeleri At**” iznine ve o botun rolünün üstünde bir role ihtiyacı vardır. Aksi halde log bunu belirtir ve bot kalır.
:::

## 🎂 Minimum hesap yaşı {#minage}

Güvenliği artırmak için yeni üyelerin Discord hesapları için bir minimum yaş isteyebilirsiniz. Bir baskından hemen önce oluşturulan hesaplar kapıdan geçemez. Filtre her katılımda uygulanır.

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Minimum hesap yaşı**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. “**Minimum hesap yaşı**” içinde 2 saat, 12 saat, 1 gün veya 2 günü ya da bir “**Özel değer**” seçin (örneğin `0y 3d 1h`, en fazla 10 yıl).
5. “**Eylem**” içinde çok yeni hesaplara ne olacağını seçin.

Filtreyi devre dışı bırakmak için “**Sıfırla**”ya tıklayın. RaidProtect'in `KICK_MEMBERS` iznine ihtiyacı vardır.

<Settings start="minage" />

### Eylemler {#minage-action}

| Eylem | Çok yeni bir hesap üzerindeki etki |
|---|---|
| “**At**” (varsayılan) | Hesabı çok yeni olduğu sürece her denemede atılır. |
| “**Gerekli yaşa kadar karantina**” | Sunucudan hiçbir şey görmeden girer ([Jail rolü](./sanctions.mdx#jail) aracılığıyla) ve gerekli yaşa ulaşır ulaşmaz, belirtilen tarihte karantinadan çıkar. |
| “**Girişte tut**” | Yalnızca yaşa ulaştığında çözebileceği bir [captcha](./captcha.md)'da bloke edilir. |

Hesap, sunucuya erişim kazanacağı tarihi içeren bir özel mesaj alır. Atmalar, karantinalar ve yasaklamalar log kanalına kaydedilir.

:::info
- “**Gerekli yaşa kadar karantina**”, “**Moderasyon**” > “**Cezalar**” sekmesinde yapılandırılan bir Jail rolü gerektirir. Onsuz RaidProtect, onu yapılandırmanızı ya da “**Gerekli yaşa kadar yasakla**”ya geçmenizi önerir: hesap sunucudan çıkar ve yasağı doğru tarihte otomatik olarak kaldırılır.
- “**Girişte tut**”, etkin bir [captcha](./captcha.md) gerektirir.
:::

### 🎫 Minimum yaş bypass'ı {#bypass-minage}

Şu komutu kullanın: ```/bypass minage [kullanıcı]```

`[kullanıcı]` yerine istediğiniz [kimliği](../guides/id.mdx) yazın; bu kullanıcı gerekli yaşa takılmadan sunucuya katılmak için 10 dakikaya sahip olur. Komutu kullanıcı belirtmeden de kullanarak geçerli bypass kullanıcıları listesini öğrenebilirsiniz. Komut, çok yeni bir hesabın karantinasını da kaldırır. `/unjail` onu kaldırmaz: kullanılacak komutu belirtir.

## Sık sorulan sorular {#faq}

### Karşılama mesajı ne zaman gönderilir?

Üye kabul edildiğinde: captcha uygulanmıyorsa katıldığı anda, aksi halde captcha'nın başarıyla geçilmesinden sonra. Bir baskın veya Join lock sırasında gönderilmez.

### Karşılama kartı kaldırılabilir mi?

Hayır, karşılama kartı her karşılama mesajına eklenir. Buna karşılık arka planını [Görünüm](#welcome-look) bölümünden değiştirebilirsiniz: RaidProtect gradyanı, düz açık veya koyu bir arka plan ya da Premium ile istediğiniz bir renk.

### Kaç otomatik rol verilebilir?

Ücretsiz sürümde 3, Premium ile 10 rol. Moderasyon izni taşıyan roller reddedilir.

### Otomatik roller captcha'dan önce mi verilir?

Hayır. Captcha üyeye uygulandığında otomatik rolleri, captcha'nın başarıyla geçilmesinden sonra verilir.

### Hangi minimum yaş seçilmeli?

Birkaç saatten 1 güne kadar bir değer, gerçek üyeleri rahatsız etmeden bir baskın için oluşturulmuş hesapların çoğunu elemeye yeter. [`/setup` komutu](../setup.md) varsayılan olarak 6 saat ayarlar.

### Çok yeni bir hesap yasaklanır mı?

Hayır, varsayılan olarak değil: her denemede atılır. Ayrıca gerekli yaşa kadar karantinaya alabilir veya captcha'nın arkasında tutabilirsiniz. Geçici yasaklama, yalnızca Jail rolü yapılandırılmadığında bir geri çekilme yoludur.
