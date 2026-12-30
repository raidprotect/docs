---
title: "Discord karşılama mesajı ve otomatik rol botu"
heading: "Katılımlar: yeni üyeleri karşılama ve süzme"
sidebar_label: Katılımlar ve karşılama
description: "Discord sunucunuza gelen üyeleri mesaj ve kartla karşılayın, otomatik rol verin ve yeni açılmış hesapları filtreleyin."
keywords: ["hoş geldin", "giriş mesajı", "görüşürüz mesajı", "otorol", "otomatik rol", "hesap yaşı", "yeni hesaplar", "profil fotoğrafı"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Sunucunuza yeni gelen bir üye kendini beklenmiş hissetmeli ve doğru rolü ekipten kimse uğraşmadan almalıdır. RaidProtect ona adına hazırlanmış bir kartla bir **karşılama mesajı** gönderir ve **otomatik rollerini** verir. Ayrıca eklenen **botları** denetler ve [baskınlarda](/learn/discord-raid) sık kullanılan, **o iş için açılmış hesapları** uzak tutar.

<InBrief>

- <BotIcon name="User" />**Ne işe yarar:** her yeni üyeyi karşılar, rollerini verir ve çok yeni hesapları reddeder.
- <BotIcon name="Time" />**Varsayılan:** bir kanal seçmediğiniz sürece karşılama mesajı yoktur.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Katılımlar']} />, [captcha](./captcha.md) ve [Auto RaidMode](./raid-mode.md) ile aynı yerde.

</InBrief>

## <BotIcon name="User" />Bir üye geldiğinde ne olur? {#working}

RaidProtect önce hesabı kontrol eder, sonra karşılar. Reddedilen bir hesap bu yüzden ne otomatik rol ne de karşılama mesajı alır.

1. **Katılımı denetler.** Etkinlerse [baskın modu](./raid-mode.md#action), [minimum hesap yaşı](#minage) ve ardından [captcha](./captcha.md) uygulanır.
2. **Üyeyi karşılar.** Kabul edildikten sonra üye [otomatik rollerini](#autorole) ve [karşılama mesajını](#welcome-message) alır.

## <BotIcon name="ChannelText" />Karşılama mesajı {#welcome-message}

Karşılama mesajı, bir üye sunucuya kabul edildiğinde seçtiğiniz kanala gönderilir. Yazdıysanız metninizi ve her üye için oluşturulan bir **karşılama kartı** içerir: avatarı, “Hoş geldin” ve ardından sunucunun adı, ve botlar sayılmadan üye numarası.

<Settings start="welcome" />

### Karşılama mesajını etkinleştirme {#welcome-config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Karşılama mesajı**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. “**Karşılama kanalı**” içinde mesajın gönderileceği metin kanalını seçin. Bir kanal seçmek mesajı etkinleştirir.

Karşılama kanalı; captcha, jail, HoneyPot veya DISCON kanalı olamaz. Kanal silinirse ayar boşaltılır.

Ekranın sağ üstündeki anahtar, karşılama mesajını etkinleştirir veya devre dışı bırakır. Mesajın bir önizlemesi ekranın altında görüntülenir ve her değişiklikte güncellenir.

Bir kanal seçiliyken seçicinin altında görünen “**Kanalı kaldır**” düğmesi kanalı kaldırır: mesaj artık herkese açık olarak gönderilmez, yalnızca [captcha Activity'sinin](./captcha.md#activity) karşılama kartı etkin kalır.

:::info
Botları ayırt etmek için RaidProtect'in **Sunucuyu Yönet** iznine ihtiyacı vardır. Bu izin olmadan karşılama mesajı ekranı sizi uyarır ve kartın numarası ile `{server.human_count}` botları da sayar.
:::

### Metin ve değişkenler {#welcome-text}

<SettingsPath to={['Katılımlar', 'Karşılama mesajı', 'Mesaj içeriği', 'Metin']} />

Mesajınızı “**Mesaj 1**” alanına yazın (mesaj başına en fazla 400 karakter), sonra onaylayın. Yalnızca kartı göndermek için tüm alanları boş bırakın: mesaj metinsiz gider, kart ve [düğmeler](#welcome-buttons) renk çubuğu olmadan tek başına görünür.

<SettingsModal name="welcomeText" />

**Rastgele seçilen birden fazla mesaj:** karşılamayı çeşitlendirmek için “**Mesaj 2**” alanını da doldurun. Her yeni üye, doldurulmuş mesajlardan birini rastgele alır; ekrandaki önizleme ilkini gösterir. Ücretsiz sürümde 2 mesajınız, [Premium](/premium) ile 4 mesajınız olur (“**Mesaj 3 (Premium)**” ve “**Mesaj 4 (Premium)**”).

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

<SettingsPath to={['Katılımlar', 'Karşılama mesajı', 'Mesaj içeriği', 'Görünüm']} />

“**Görünüm**” düğmesi iki ayarlı bir pencere açar:

<SettingsModal name="welcomeLook" />

| Ayar | Seçenekler |
|---|---|
| “**Mesaj biçimi**” | “**Embed**” *(varsayılan)*: klasik biçim, metin ve kart bir embed içinde. “**Bileşenler V2**”: Discord'un yeni düzeniyle metin, kart ve düğmeler tek bir blokta. |
| “**Kart arka planı**” | “**RaidProtect**” *(varsayılan)*: RaidProtect gradyanı. “**Düz açık**” veya “**Düz koyu**”: gradyansız düz bir arka plan. “**Özel renk**” (<PremiumTag />): seçtiğiniz renk, “**Arka plan rengi (premium)**” renk seçicisiyle. |

Premium olmadan özel bir renk kaydedilmez, ancak diğer seçimleriniz kaydedilir.

### Seçenekler {#welcome-mention}

<SettingsPath to={['Katılımlar', 'Karşılama mesajı', 'Seçenekler']} />

“**Seçenekler**” satırı mesajın seçeneklerini özetler. Bunları bir pencerede değiştirmek için “**Ayarla**”ya tıklayın:

<SettingsModal name="welcomeOptions" />

- “**Üyeyi etiketle**”, varsayılan olarak işaretli: etiketleme, karşılama mesajı gönderildiğinde üyeye bildirim gönderir. Yalnızca gelenleri etiketler, asla `@everyone`'ı veya rolleri etiketlemez.
- “**Üye çabuk ayrılırsa karşılamayı sil**”, varsayılan olarak işaretsiz: üye 30 dakika içinde ([Premium](/premium) ile 24 saat) sunucudan ayrılırsa karşılama mesajı silinir. Raid sonrası gibi toplu ayrılmalar birlikte işlenir.

### Düğmeler {#welcome-buttons}

<SettingsPath to={['Katılımlar', 'Karşılama mesajı', 'Düğmeleri yönet']} />

Mesajın altına sunucudaki bir kanala giden düğmeler ekleyebilirsiniz, örneğin “Kuralları oku”. “**Düğme ekle**”yi seçin, ona bir ad verin ve bağlanacak kanalı seçin.

Ona bir **emoji** de verebilirsiniz: standart bir emoji ya da bu sunucunun bir emojisi (`<:nom:id>`, `:nom:` veya kimliği). Geçersiz bir emoji kaydı engellemez: düğme emojisiz oluşturulur.

Bir düğmeyi düzenlemek veya silmek için aynı listeden seçin.

Sunucunuzda eylemleri olan bir sunucu rehberi (Server Guide) varsa “**Düğmeleri yönet**” ayrıca “**Sunucu rehberinden ekle**” (« Sunucu rehberinizin eylemlerini alır ») seçeneğini sunar. “**Sunucu rehberi düğmeleri**” penceresi rehberin eylemlerini listeler: işaretlenen her eylem, başlığı ve emojisiyle kendi kanalına giden bir düğme olur. Aynı kanal için zaten var olan bir düğmenin yerine geçer. Toplam, aşağıdaki sınırın içinde kalır: aşıldığında hiçbir şey kaydedilmez ve bir mesaj üst sınırı belirtir.

**Sınırlar:** ücretsiz sürümde 2 düğme, [premium](/premium) sürümde 4 düğme. Premium sona ererse yalnızca ilk 2 düğme görüntülenmeye devam eder.

### Renk <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Karşılama mesajına kendi renginizi verin: soldaki çubuk ve kart aynı tonu alır.

“**Mesaj içeriği**” bölümünde “**Renk**” seçeneğine tıklayın, ardından listeden bir renk alın veya “**Özel renk**” ile kendi renginizi seçin.

Seçim yapmazsanız mesaj [özelleştirilmiş botunuzun](/premium) rengini, o da yoksa varsayılan rengi alır.

</PremiumCard>

### Yoğun katılım ve baskınlar {#welcome-raid}

- **Gruplama:** çok sayıda üye aynı anda geldiğinde, kanalı doldurmamak için katılımlar gruplanır.
- **Baskın sırasında duraklatma:** RaidProtect'in [baskın modu](./raid-mode.md) veya [Join lock](./join-lock.mdx) etkin olduğu sürece hiçbir karşılama mesajı gönderilmez.

## <BotIcon name="Role" />Otomatik roller {#autorole}

Otomatik roller, her yeni üyeye katılır katılmaz ya da etkinse [captcha](./captcha.md)'nın başarıyla geçilmesinden sonra verilir. Ayarı otomatik olarak aktarılan eski captcha otomatik rolünün yerini alırlar.

<SettingsPath to={['Katılımlar', 'Otomatik roller']} />

Bir veya birkaç rol seçin. Tüm otomatik rolleri kaldırmak için “**Sıfırla**”ya tıklayın.

<Settings start="autorole" />

**Sınırlar:** ücretsiz sürümde 3 rol, [premium](/premium) sürümde 10 rol.

**İzinsiz roller seçin:** katılımda verilen bir rol hiçbir yetki vermemelidir. RaidProtect şunları reddeder:

- bir entegrasyonun yönettiği roller;
- RaidProtect'in ya da sizin rolünüzün üstündeki roller;
- moderasyon izni veren roller;
- captcha'nın doğrulanmamış rolü.

Seçilen bir rol sonradan izin kazanırsa sizi uyarır. Seçilen bir rol reddedilen izinler taşıdığında hata kutusu, onları sizin yerinize kaldıran bir “**Bu izinleri kaldır**” düğmesi (birden fazla rol varsa “**@rol rolünü düzelt**”) sunar. Koşullar [Etiket rolü](./tag-role.md) ile aynıdır: **Rolleri Yönet** izni, daha yüksekte bir rol ve sizin kendinizde olmayan bir izin olmaması.

:::warning
Sunucunuz otomatik rolü için başka bir bot kullanıyorsa rolü captcha'dan önce verebilir. Onu RaidProtect'in otomatik rolleriyle değiştirin.
:::

## <BotIcon name="Bots" />Botların katılımı {#bots}

RaidProtect'in **antibot** özelliği sunucunuza katılan botları denetler.

<SettingsPath to={['Katılımlar', 'Botlar']} />

- **Botların rolleri:** her bota gelir gelmez, [otomatik rollerin](#autorole) **yerine** verilir. Rol seçilmezse botlar otomatik rolleri alır. **Sınırlar:** ücretsiz sürümde 1 rol, [Premium](/premium) ile 15.
- **İzinsiz botları at:** eklenen her bot, daha önce [izin verilmediyse](#bypass-bot) atılır. Varsayılan olarak devre dışıdır.
- **Bot katılımının yönetimi:** atmayı kimin açıp kapatabileceği ve `/bypass bot` ile bir bota izin verebileceği.

| Bot katılımının yönetimi | Kim yapabilir |
|---|---|
| “**Yalnızca sahip**” | Sunucu sahibi. |
| “**Kimliği doğrulanmış yöneticiler**” | Yönetici iznine sahip ve sunucuda açık bir [Authentication Manager](./authentication-manager.mdx) oturumu olan üyeler. |
| “**Yöneticiler**” | Yönetici iznine sahip, oturumsuz üyeler. |

Varsayılan olarak, RaidProtect'in zaten bulunduğu sunucularda yalnızca sahip, yeni sunucularda kimliği doğrulanmış yöneticiler. Sunucu sahibi her zaman yapabilir ve bu ayarı yalnızca o değiştirir.

Botların rolleri için RaidProtect, bir entegrasyonun yönettiği rolleri, RaidProtect'in ya da sizin rolünüzün üstündekileri ve **Yönetici** izni verenleri reddeder. Moderasyon izni olan bir rol bir uyarıyla kabul edilir: onu güvenilir botlara ayırın.

### Bir bota izin verme {#bypass-bot}

<Command name="/bypass bot [bot]" />

Bu komut [bot katılımının yönetimini](#bots) izler: varsayılan olarak sunucu sahibi ya da kimliği doğrulanmış bir yönetici olmalısınız. `[bot]` yerine izin verilecek botu yazın: sunucuya sonraki 10 dakika içinde **bir kez** katılabilir ve atılmaz. Bot olmadan komut, şu anda izin verilen botları listeler. Her izin loglarınıza kaydedilir.

:::info
RaidProtect'in bir botu atabilmesi için “**Üyeleri At**” iznine ve o botun rolünün üstünde bir role ihtiyacı vardır. Aksi halde log bunu belirtir ve bot kalır.
:::

## <BotIcon name="Calendar" />Minimum hesap yaşı {#minage}

Baskınlarda çoğu zaman az önce açılmış hesaplar kullanılır. Yeni üyelerin Discord hesapları için bir minimum yaş isteyin: çok yeni hesaplar atılır ya da beklemeye alınır. Filtre yalnızca baskın sırasında değil, her katılımda uygulanır.

<SettingsPath to={['Katılımlar', 'Minimum hesap yaşı']} />

1. “**Minimum hesap yaşı**” alanında 2 saat, 12 saat, 1 gün veya 2 gün seçin ya da bir “**Özel değer**” girin (örneğin `0y 3d 1h`, en fazla 10 yıl).
2. “**Eylem**” alanında çok yeni hesaplara ne olacağını seçin.

Filtreyi devre dışı bırakmak için “**Sıfırla**”ya tıklayın. RaidProtect'in `KICK_MEMBERS` iznine ihtiyacı vardır.

<Settings start="minage" />

### Eylemler {#minage-action}

| Eylem | Çok yeni bir hesap üzerindeki etki |
|---|---|
| “**At**” (varsayılan) | Hesabı çok yeni olduğu sürece her denemede atılır. |
| “**Gerekli yaşa kadar karantina**” | Sunucudan hiçbir şey görmeden girer ([Jail rolü](./sanctions.mdx#jail) aracılığıyla) ve gerekli yaşa ulaşır ulaşmaz, belirtilen tarihte karantinadan çıkar. |
| “**Girişte tut**” | Yalnızca yaşa ulaştığında çözebileceği bir [captcha](./captcha.md)'da bloke edilir. |

Hesap, sunucuya erişim kazanacağı tarihi içeren bir özel mesaj alır. Atmalar, karantinalar ve yasaklamalar log kanalına kaydedilir.

İki eylem için başka bir ayar gerekir:

- “**Gerekli yaşa kadar karantina**”, “**Moderasyon**” > “**Yaptırımlar**” sekmesinde ayarlanan bir Jail rolü ister. Rol yoksa RaidProtect size onu ayarlamayı ya da bunun yerine “**Gerekli yaşa kadar yasakla**” seçmeyi önerir: hesap sunucudan çıkar ve yasağı doğru tarihte kendiliğinden kalkar.
- “**Girişte tut**”, etkin bir [captcha](./captcha.md) gerektirir.

### Çok yeni bir hesaba izin verme {#bypass-minage}

<Command name="/bypass minage [kullanıcı]" />

`[kullanıcı]` yerine üyenin [kimliğini](../guides/id.mdx) yazın: yaşı yüzünden engellenmeden sunucuya katılmak için 10 dakikası vardır. Kullanıcı olmadan komut, o anda izin verilen kullanıcıların listesini gösterir.

Komut, çok yeni bir hesabın karantinasını da kaldırır. `/unjail` kaldırmaz: kullanılacak komutu belirtir.

## Sık sorulan sorular {#faq}

### Discord'da karşılama mesajı nasıl eklenir?

RaidProtect ile `/settings` yazın, “**Katılımlar**” sekmesini açın ve “**Karşılama mesajı**” yanındaki “**Yapılandır**”a tıklayın. Bir kanal seçin: mesaj, varsayılan bir metin ve üyenin adına bir kartla etkinleşir. Sonra [metni](#welcome-text), [görünümü](#welcome-look) ve [düğmeleri](#welcome-buttons) değiştirebilirsiniz.

### Discord'da yeni üyelere otomatik rol nasıl verilir?

`/settings` içinde “**Katılımlar**” sekmesini açın, “**Otomatik roller**” yanındaki “**Yapılandır**”a tıklayın ve rolleri seçin. Her yeni üye bunları gelir gelmez, ya da etkinse [captcha](./captcha.md) başarıyla geçildikten sonra alır.

### Karşılama mesajı neden gönderilmiyor?

Anahtarın açık olduğunu ve bir kanalın seçildiğini kontrol edin: kanal silindiyse ayar boşaltılır. Captcha varsa mesaj yalnızca captcha geçildikten sonra gider. Baskın ya da [Join lock](./join-lock.mdx) sırasında da duraklatılır.

### Discord sunucusunda bot eklenmesi nasıl engellenir?

[Bot katılımı](#bots) ayarlarında “**İzinsiz botları at**”ı etkinleştirin: eklenen her bot atılır, siz ona önceden `/bypass bot [bot]` ile izin vermediyseniz.

### Karşılama mesajı ücretsiz mi?

Evet: kart, rastgele seçilen 2 mesaj ve 2 düğmeyle. [Premium](/premium) 4 mesaj ve 4 düğmeye çıkarır; ayrıca mesaj rengini ve kart arka planı için özel bir renk ekler.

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
