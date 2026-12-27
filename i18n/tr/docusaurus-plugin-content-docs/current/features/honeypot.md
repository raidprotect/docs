---
title: "Discord HoneyPot: spamcılara karşı tuzak kanal"
heading: "HoneyPot: spamcılara karşı tuzak kanal"
sidebar_label: HoneyPot
description: "Discord sunucunuzda bir tuzak kanal oluşturun: orada yazan ele geçirilmiş hesaplar ve spam botları cezalandırılır, mesajları silinir."
keywords: ["tuzak kanal", "bot tuzağı", "spam tuzağı", "honeypot", "yem"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Ele geçirilmiş bir [hesap](/learn/token-grabber) ya da bir spam botu çoğu zaman bir Discord sunucusunun tüm kanallarına aynı mesajı gönderir. RaidProtect'in **HoneyPot**'u bunu yakalamak için kullanır: **[kimsenin yazmaması gereken](/learn/honeypot-warming)** bir antispam tuzak kanalıdır. Gerçek üyeleriniz oradan uzak durur, yine de yazanlar otomatik olarak cezalandırılır.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Ne işe yarar:** bağlantı ya da metin spam'i yapan [ele geçirilmiş hesapları](/learn/hacked-account) ve botları yakalar.
- <BotIcon name="Sanctions" />**Varsayılan:** etkinleştirildiğinde anında softban uygular.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Koruma', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Tuzak kanal nasıl çalışır? {#working}

HoneyPot'u etkinleştirdiğinizde RaidProtect, sunucunuzun **en üstünde** rastgele seçilmiş net bir adla bir metin kanalı oluşturur. Bu kanalın üç özelliği vardır:

- **Herkes buraya yazabilir**, captcha'yı henüz doğrulamamış üyeler ve [Jail rolüne](./sanctions.mdx#jail) sahip olanlar dahil. Bu bilerek yapılmıştır: ele geçirilmiş bir hesap veya bir bot tuzaktan kaçamamalıdır.
- Kanal oluşturulduğunda herkesin kendi dilinde okuyabilmesi için bir “**Translate**” düğmesiyle birlikte **bir uyarı mesajı** (“BURAYA HİÇBİR MESAJ GÖNDERMEYİN”) gönderilir.
- İlk hesap yakalanır yakalanmaz “**Translate**”in yanında bir düğme olarak **bildirilen hesapların sayacı** görünür.

Bir üye bu kanala mesaj gönderdiği anda:

1. RaidProtect, **seçtiğiniz yaptırımı** (yasaklama, softban, kick, timeout ya da jail) üyeye özel mesaj göndermeden uygular.
2. Bu üyenin **son 10 dakikada gönderdiği mesajlar**, spam başka kanallara zaten yayılmışsa durdurmak için tüm sunucuda silinir.
3. Eylem otomatik moderasyon loglarına eklenir (gerekçe: *Ele geçirilmiş kullanıcı hesabı üzerinden spam*).

Bir [cezadan önceki gecikme](#grace) seçtiyseniz, üyenin önce bunun bir hata olduğunu söyleme şansı olur.

## <BotIcon name="Settings" />HoneyPot'u kurma {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Koruma**” sekmesini açın.
3. “**HoneyPot**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Sağ üstteki “**Etkinleştir**”e tıklayın: RaidProtect kanalı oluşturur, izinleri ayarlar ve uyarı mesajını gönderir.

<Settings start="honeypot" />

Kanal oluşturulduktan sonra şunları yapabilirsiniz:

- **Kanalı yeniden oluştur** (“**HoneyPot kanalı**” yanındaki düğme): eski kanalı siler ve yeni bir adla yenisini oluşturur. Bir üyenin, diğer hesapların kaçınmasına yardımcı olmak için tuzak kanalın adını paylaştığını düşünüyorsanız yararlıdır.
- **Devre dışı bırak** (sağ üstteki anahtar): kanalı siler ve özelliği durdurur.

:::warning Gerekli izinler
RaidProtect'in `Kanalları Yönet` ve `Üyeleri Yasakla` izinlerine ihtiyacı vardır. Onlar olmadan bir hata kutusu görüntülenir ve düğmeler gri kalır.
:::

### Ekranı /honeypot ile açma {#command}

`/honeypot` komutu bu ekranı `/settings` üzerinden geçmeden doğrudan açar.

<Command name="/honeypot" />

### Yaptırımı seçme {#sanction}

<SettingsPath to={['Koruma', 'HoneyPot', 'Uygulanan yaptırım']} />

Varsayılan olarak HoneyPot bir **Softban** uygular. İyi bir dengedir: mesajları temizler ve ele geçirilmiş hesabı sunucudan çıkarır, ama meşru sahibi hesabını güvene aldıktan sonra geri dönebilir. Diğer [yaptırımlar](/learn/discord-sanctions) da vardır:

| Yaptırım | Etki | Sunulan süreler | Kullanılabilirlik |
|---|---|---|---|
| **Yasaklama** | Üyeyi sunucudan çıkarır ve son mesajlarını siler. Geçicidir (varsayılan 1 gün). | Kalıcı, 1 gün, 7 gün, 30 gün | Ücretsiz |
| **Softban** | Yasaklar, sonra yasağı kaldırır: mesajları siler ama üye geri dönebilir | Yok | Ücretsiz |
| **Atma (Kick)** | Üyeyi çıkarır, üye serbestçe geri dönebilir | Yok | <PremiumTag /> |
| **Timeout** | Üyenin seçilen süre boyunca konuşmasını engeller (Mute rolü yoksa en fazla 28 gün) | 5 dakika, 1 saat, 1 gün, 28 gün | <PremiumTag /> |
| **Jail** | Sunucunuzda yapılandırılmış [Jail rolünü](./sanctions.mdx#jail) verir | Kalıcı, 1 saat, 1 gün, 7 gün | <PremiumTag /> |

Süreli yaptırımlarda süreyi “**Süre**” seçicisinden seçin (varsayılan 1 gün) ya da kendi süreniz için “**Özel değer**”i seçin (örneğin `5m`, `1h`, `2d`; en az 1 dakika). Seçici Softban ve Atma için soluktur.

**Kalıcı** bir Yasaklama ya da Jail kendiliğinden kalkmaz. Yaptırımı değiştirirseniz seçilen süre, mümkün olduğu sürece korunur (kalıcı bir yaptırım Timeout'a dönüşmez).

Yalnızca **Yasaklama** ve **Softban**, Discord'un ele geçirilmiş hesabın mesajlarını **sunucunun her yerinde** tek seferde yerel olarak silmesine olanak tanır.

<PremiumCard only>

Diğer yaptırımlarda (Kick, Timeout, Jail) mesajları RaidProtect kendisi siler.

</PremiumCard>

:::info Yaptırım değiştiğinde
- Rolü yapılandırılmamış bir **Jail** bir **Timeout** olur. Seçici bunu yaptırımın altında belirtir.
- Sunucunuzda bir [Mute rolü](./sanctions.mdx#mute) varsa, [mute eşiğinizden](./sanctions.mdx#mute-threshold) uzun bir timeout bu rol üzerinden uygulanır.
- Sunucunuz Premium'u kaybederse bir Premium yaptırım, bir sonraki tetiklenmede otomatik olarak **Softban**'a döner.
:::

### Yaptırımdan önceki gecikme {#grace}

<SettingsPath to={['Koruma', 'HoneyPot', 'Yaptırımdan önceki gecikme']} />

İyi niyetli bir üye HoneyPot'a yanlışlıkla yazabilir. **Yaptırımdan önceki gecikme**, cezalandırılmadan önce bunu bildirmesi için ona zaman tanır. “**Anında yaptırım**” (varsayılan) ya da 30 saniye, 1 dakika, 2 dakika veya 5 dakika için “**Önce sor, … sonra cezalandır**” seçeneğini seçin.

Bir gecikmeyle:

- mesaj **silinir** ve üye tuzak kanalda “**Bu bir hataydı**” düğmesiyle birlikte **etiketlenir**;
- düğmeye yalnızca bu üye tıklayabilir. Zamanında tıklarsa hiçbir yaptırım uygulanmaz;
- gecikme bitmeden tıklanmazsa yaptırım uygulanır.

:::info
Bir spam botu genellikle her yere aynı metni gönderir. Başka bir yerde **aynı mesajı** gönderen bir hesap, beklemeden **hemen** cezalandırılır.
:::

### Yok sayılan üyeler {#ignore}

<SettingsPath to={['Koruma', 'HoneyPot', 'Yok sayılan üyeler']} />

HoneyPot'a mesaj gönderildiğinde **kimin cezalandırılmayacağını** seçin:

- “**Hiç kimse (modere edilemeyen üyeler hariç)**” *(varsayılan)*: ekip dahil herkes cezalandırılır. Yalnızca botun modere edemediği üyeler (RaidProtect'inkinden daha yüksek rol) otomatik olarak korunur.
- “**Ekip (Admin / Sunucuyu Yönet / Kanalları Yönet)**”: `Yönetici`, `Sunucuyu Yönet` veya `Kanalları Yönet` iznine sahip üyeler cezalandırılmaz.
- “**Antispam tarafından yok sayılan üyeler**”: RaidProtect, [Anti-spam](./anti-spam.mdx#ignore)'in yok saydığı rolleri ve üyeleri yeniden kullanır. Bu liste boşsa `Yönetici`, `Sunucuyu Yönet` veya `Mesajları Yönet` iznine sahip üyeler yok sayılır.

Her durumda RaidProtect **kendisini ve diğer botları asla cezalandırmaz**: botlar HoneyPot'u tetiklemez.

## <BotIcon name="ScamLens" />HoneyPot ve ScamLens: kim ne yapar? {#scamlens-combo}

**[ScamLens](./scam-images.md)**, RaidProtect'in dolandırıcılık engelleyicisidir. Sunucunuzda varsayılan olarak, hiçbir ayar gerektirmeden etkindir: görselleri analiz eder, bilinen dolandırıcılıkları (kripto, sahte çekilişler, sahte kumarhane promosyonları) siler ve ele geçirilmiş hesabı çok yüksek güvenilirlikle cezalandırır.

Görsel dolandırıcılıklar için ScamLens bu yüzden fazlasıyla yeterlidir. Azami güvenlik ve **diğer spam türlerini** engellemek istiyorsanız HoneyPot onu tamamlar. İkisi de etkin olduğunda:

- **ScamLens önce davranır.** HoneyPot'a gönderilen görsel zaten biliniyorsa mesajı ScamLens siler ve ele geçirilmiş hesabı cezalandırır; HoneyPot yaptırımı ek olarak uygulanmaz. ScamLens mesajı cezalandırmadan silerse HoneyPot [gecikme](#grace) olmadan hemen cezalandırır.
- **HoneyPot geri kalan her şeyde devralır**: henüz bilinmeyen yeni görseller, bağlantı spam'i, toplu etiketlemeler, metin baskınları, botlar.
- **Bir HoneyPot'un yakaladığı her yeni görsel ScamLens'i zenginleştirir**; ScamLens sonra onu korunan tüm sunucularda engelleyebilir.
- **ScamLens HoneyPot'unuzu izler**: ona kendi ayarını vermediğiniz sürece HoneyPot'unuzun [yaptırımını ve süresini](./scam-images.md#config) uygular.

## Sık sorulan sorular {#faq}

### Discord'da spam botları nasıl engellenir?

`/settings` içinde Koruma sekmesinden HoneyPot'u etkinleştirin: tüm kanallara gönderen bir bot tuzak kanala da yazar ve otomatik olarak cezalandırılır. [Anti-spam](./anti-spam.mdx) diğer kanallarda çok fazla mesaj gönderen üyelerle, [ScamLens](./scam-images.md) ise dolandırıcılık görselleriyle ilgilenir.

### Discord'da bir HoneyPot kanalı nasıl oluşturulur?

Kanalı kendiniz oluşturmanız gerekmez. `/honeypot` komutunu kullanın, ardından “**Etkinleştir**”e tıklayın: RaidProtect tuzak kanalı sunucunun en üstünde oluşturur, izinlerini ayarlar ve uyarı mesajını gönderir.

### HoneyPot ücretsiz mi?

Evet. Tuzak kanal, yaptırım olarak Softban ya da Yasaklama ile ücretsizdir. Atma, Timeout ve Jail [Premium](/premium) sunuculara ayrılmıştır.

### ScamLens'im varsa HoneyPot işe yarar mı?

Görsel dolandırıcılıkları için ScamLens fazlasıyla yeterlidir: varsayılan olarak etkindir ve bunları kendi başına algılar, siler ve cezalandırır. HoneyPot en çok bağlantı spam'i, metin baskınları ve botlar gibi diğer spam türlerini engellemek için yararlıdır.

### HoneyPot hangi yaptırımı uygular?

Varsayılan olarak bir Softban. Başka bir yaptırım seçebilirsiniz: Yasaklama ve Softban ücretsizdir, Kick, Timeout ve Jail ise Premium sunuculara ayrılmıştır. HoneyPot'un Yasaklaması varsayılan olarak 1 gün sürer; bu süreyi değiştirebilirsiniz.

### Bir üye HoneyPot'a yanlışlıkla yazdı, ne yapmalı?

Yaptırımdan önceki gecikmeyi etkinleştirin: mesaj silinir, üye etiketlenir ve “**Bu bir hataydı**” düğmesine tıklamak için 30 saniye ile 5 dakika arasında süresi olur. Zamanında tıklarsa cezalandırılmaz. Aynı mesajı başka yerde göndermiş bir hesap ise hemen cezalandırılır.

### Ekip üyeleri HoneyPot'a yazarsa cezalandırılır mı?

Bu, “**Yok sayılan üyeler**” seçeneğine bağlıdır. Varsayılan olarak ekip dahil herkes cezalandırılır. RaidProtect kendisini asla cezalandırmaz, botlar da tuzağı asla tetiklemez.

### HoneyPot'un yakaladığı hesabın mesajlarına ne olur?

Yaptırıma ek olarak, bu üyenin son 10 dakikada gönderdiği mesajlar, spam başka kanallara zaten yayılmışsa durdurmak için tüm sunucuda silinir.
