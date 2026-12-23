---
title: Captcha (Doğrulama)
description: "RaidProtect'in captcha'sı selfbotları ve baskınları engeller: her yeni üye, Discord sunucunuza erişmeden önce insan olduğunu kanıtlamak zorundadır."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

RaidProtect'in **captcha**'sı, her yeni üyeden Discord sunucunuza erişmeden önce küçük bir bulmaca çözmesini ister; böylece insan olmayan hesapları eleyerek [selfbotları](/tr/learn/self-bot) ve [baskınları](/tr/learn/discord-raid) engeller.

RaidProtect'in en popüler özelliklerinden biridir ve tamamen isteğe bağlı kalır. Ne zaman uygulanacağını siz seçersiniz: her katılımda, yalnızca bir baskın sırasında veya şüpheli hesaplar için de.

:::tip Neden bir captcha?
Bir baskın neredeyse her zaman seri olarak oluşturulan ve hepsi birkaç saniye içinde katılan tek kullanımlık hesaplara dayanır. Bir insan küçük bir bulmacayı zahmetsizce çözer; bir betik bunu başaramaz ya da fark edilir. Böylece captcha bu hesapları tek bir mesaj bile yazamadan **önce** durdurur.
:::

## ❓ Captcha nasıl çalışır {#working}

Captcha, bir **@Doğrulanmamış** rolüne ve bir **#doğrulama** kanalına dayanır. Bir kullanıcı sunucunuza katıldığında:
- **Beklemeye alma:** ona, erişimini yalnızca **#doğrulama** kanalıyla sınırlayan **@Doğrulanmamış** rolünü veririz. Kullanıcı orada etiketlenir, ardından etiket silinir: böylece kanalı bulur.
- **Sınav:** kanalda “**Doğrulama sistemi**” mesajının “**Doğrula**” düğmesine tıklar ve Discord'dan çıkmadan [RaidProtect Activity](#activity) içinde bir bulmaca çözer. [Discord içinde tuş takımını](#keypad) seçtiyseniz bunun yerine bir görselde gösterilen kodu yazar.
- **Başarı:** **@Doğrulanmamış** rolü kaldırılır ve üye sunucuya erişir. [Otomatik rolleri](./onboarding.md#autorole) ve [karşılama mesajı](./onboarding.md#welcome-message) o anda gönderilir.
- **Başarısızlık:** denemelerini tükettiğinde, ayarınıza göre atılır, jail'e alınır veya yeniden denemeden önce birkaç dakika engellenir. Tükenen her deneme döngüsü, üye sunucudan ayrılsa bile (başarısız bir denemeden sonra ayrılması dahil) üyenin üzerine not edilir: [24 saat içinde ikinci bir başarısızlık](#lock) captcha'yı 24 saatliğine kilitler.
- **Loglar:** her katılım, hesabın oluşturulma tarihiyle birlikte log kanalına kaydedilir; ayrıca başarılar, başarısızlıklar ve süresi dolan zaman aşımları da kaydedilir. Bir başarının logu, geçilen sınavı (“**Activity bulmacası**”, “**Discord içinde tuş takımı**” veya “**Girilen kod**”) ve harcanan süreyi belirtir.
- **Tanı:** RaidProtect izin sorunlarını, kanalın Discord [Karşılama Sürecindeki](../guides/onboarding.md) görünürlüğü sorunlarını ve **@Doğrulanmamış** rolünün sızıntılarını kendiliğinden tespit eder ve bunları düzeltmeyi önerir.

“**Doğrulama sistemi**” mesajı tüm gelenler için yerinde kalır: tek bir mesaj, hep aynı mesaj ve kimse **#doğrulama** kanalına yazamaz. “**Translate**” düğmesi onu üyenin diline çevirir. Mesaj silinirse RaidProtect onu bir sonraki katılımda, Captcha ekranı açıldığında veya `/display` ile kendiliğinden yeniden gönderir.

:::info
**Varsayılan olarak atma yok.** Yeni bir captcha, onu çözmeyen üyeleri atmaz: doğrulanana kadar sunucuda erişimsiz kalırlar. Bir [atmadan önceki süre](#timeout) ayarlayabilirsiniz.
:::
:::warning
**İzinlerin yönetimi:** **@Doğrulanmamış** rolünün izinleri RaidProtect tarafından otomatik olarak yapılandırılır. Rolü ve kanalı yeniden adlandırabilirsiniz ama silmeyin. RaidProtect'in `KICK_MEMBERS` ve `MANAGE_ROLES` izinlerine ihtiyacı vardır ve **@Doğrulanmamış** rolünün üstünde yer almalıdır.
:::

### Activity'deki bulmaca {#activity}

“**Doğrula**” düğmesi **RaidProtect Activity**'yi açar: üye, bilgisayarda da mobilde de, sunucunuzun renklerinde ve [Karşılama Sürecinizdeki](../guides/onboarding.md) kanal bağlantılarıyla küçük bir bulmacayı doğrudan Discord içinde çözer. Simgesi olan bir [Premium](/tr/premium) sunucuda, RaidProtect logosunun yerine bu simge gösterilir. Doğrulandıktan sonra orada [karşılama kartını](./onboarding.md#welcome-message) keşfeder.

Activity, iki sınavından birini, [Zorluk](#difficulty) bölümünde işaretlenenler arasından rastgele seçer:

- **Parçayı kaydır:** üye logoyu (veya sunucunuzun simgesini) yerine kadar kaydırır.
- **Noktaları birleştir:** üye, parmağını kaldırmadan noktaları sırayla (örneğin 1'den 4'e) birleştiren bir çizgi çizer.

Bir baskın sırasında veya az önce başarısız olan bir üye için Activity daha zorlu bir sınav sunabilir. Her sınav üyenin hareketini de doğrular: fazla kusursuz, tekrar oynatılmış veya bir betik tarafından üretilmiş bir çizim, parça doğru yere ulaşsa bile tespit edilir.

<details>
<summary>Tüm durumlar: başarısız bulmaca, robot, ekip incelemesi, reddedilen onay</summary>

- **Bulmaca başarısız:** her başarısızlık bir deneme harcar ve denemeler tükendiğinde öngörülen yaptırım uygulanır. Activity önce sonucu üyeye bildirir, ardından yaptırım uygulanır.
- **Başarı:** üye, başarı ekranından çıktığında doğrulanır. Bu arada “**Doğrula**”ya tıklarsa, doğrulaması Activity'yi yeniden başlatmak yerine hemen uygulanır.
- **Robot:** bir otomat tarafından çözülen captcha, denemelerin tükenmesinde olduğu gibi hemen cezalandırılır: ayarınıza göre atma, jail veya engelleme.
- **Ekibiniz tarafından inceleme:** şüphe durumunda üye, işleyen bir süre olmaksızın girişte bloke kalır ve ekibiniz otomatik bir captcha raporu alır. Rapor [bildirimlerin](./reports.md) kanalına, yoksa [captcha loglarına](#logs), o da yoksa sunucu loglarına gelir. Rapor ele alındığında “**İçeri al**”, “**Başka bir üyeye bağla**” ([Identity Update](#activity-alts) ile) ve “**Reddet**” seçenekleri sunulur; “Reddet”, captcha başarısızlık eyleminizi (atma, jail veya engelleme) uygular: yaptırım menüsü burada yer almaz.
- **Denemeler tükendikten sonra jail:** bu jail'in süresi yoktur ve ayrıca bir inceleme raporu açar. “**İçeri al**” jail'i kaldırır ve üyeyi doğrular; aksi halde ona yaptırım uygulayın.
- **Reddedilen onay:** [onay](#consent) adımı gösteriliyorsa ve üye cihazının doğrulanmasını reddederse, denemeleri tükenmiş gibi başarısızlık eylemine tabi olur (atma, jail veya engelleme).
- **Verilerin silinmesi:** bir üye, doğrulama verilerinin silinmesini [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot) adresinden isteyebilir. Bu durumda captcha'yı yeniden geçer; yaptırımları kalır.

</details>

### Activity açılmazsa {#fallback}

Bazı cihazlarda Activity başlamaz. Birkaç saniye sonra üye bir “**Tarayıcıda doğrula**” düğmesi alır: aynı doğrulama tarayıcısında açılır ve orada Discord ile giriş yapar. Bağlantı Discord'un proxy'si üzerinden geçer, bu yüzden RaidProtect orada da IP adresini görmez. Sayfa da açılmazsa “**Doğrula**”ya yeniden tıklamak aynı bağlantıyı yeniden gönderir.

### Discord içinde tuş takımı {#keypad}

Bazı üyeler, dolandırıcılık sandıkları bir Activity'yi açmakta tereddüt eder. Onlara bunun yerine tamamen Discord içinde kalan bir captcha sunabilirsiniz: “**Durum**” seçicisinde “**Discord içinde tuş takımı (önerilmez)**” seçeneğini seçin.

- “**Doğrula**” düğmesi üyeye, geçici bir mesaj olarak, 5 karakterlik bir kod (rakamlar ve A'dan F'ye harfler) içeren bir görsel ve her captcha'da karıştırılan 16 tuşlu bir tuş takımı gönderir. “**Sil**” girişi baştan başlatır.
- Kod tamamlandığında değerlendirilir. Yanlış bir kod, bulmacayla aynı [denemeler ve aynı başarısızlık eylemiyle](#difficulty) bir deneme harcar.
- Başarı durumunda üye, sunucuya ne kadar süre sonra erişeceğini (on beş saniye kadar) görür ve RaidProtect'i hesabına eklemek için “**Yaptırım bildirimlerini al**” düğmesine tıklayabilir: sunucudan ayrıldıktan sonra bile bir yaptırımdan haberdar edilir.
- “**Doğrulama sistemi**” mesajı aynı kalır ve [ekip testi](#test-mode) tuş takımını sunar: yalnızca sonuç gösterilir, hiçbir şey uygulanmaz.

:::warning Neden önerilmez?
Tuş takımı çift hesapları tespit etmez ve bir robot onu Activity'den daha kolay çözer. Captcha ekranı bunu durumun altında hatırlatır. Üyeleriniz gerçekten reddetmiyorsa Activity'yi kullanmaya devam edin.
:::

Activity'den tuş takımına ya da tersine geçmek, captcha mesajını yerinde tutar. [Activity onayı](#consent) tuş takımı için geçerli değildir: seçicisi ekrandan kaybolur.

### Gizlilik: IP adresi yok {#privacy}

RaidProtect, captcha'yı geçen üyelerin IP adresini almaz ve Activity bunu üyeye kendisi de gösterir.

- **Cihaz doğrulaması:** otomatları ve çift hesapları tespit etmek için Activity üyenin cihazını doğrular. Topladığımız bilgiler, daha önce görülmüş bir cihazı tanımaya yarar, onu kimin kullandığını bilmeye değil. Üyeyi bilgilendiren ve onayını isteyen adım [onay](#consent) ile ayarlanır.

<details>
<summary>RaidProtect'in topladıkları ve toplamadıkları</summary>

- **Discord içinde, harici site olmadan:** Activity Discord içinde açılır ve iletişimi, üyenin IP adresini bize iletmeyen Discord proxy'si üzerinden geçer. Bu adresi hiçbir zaman görmeyiz, dolayısıyla ne saklayabilir ne de karşılaştırabiliriz. Bu, [tarayıcıda doğrulama](#fallback) için de geçerlidir. Botun kendisi de onu almaz: Discord bunu hiçbir bota vermez.
- **Ekibiniz yalnızca sonucu görür:** başarı, başarısızlık, inceleme veya çift hesap bağlantısı; cihazın özelliklerini asla görmez.

</details>

Bir üye, doğrulama verilerinin silinmesini [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot) adresinden isteyebilir. Üyeleri doğrulamanın farklı yollarını anlamak için [Discord'da captcha ve doğrulama](/tr/learn/captcha-discord) hakkındaki makalemizi okuyun.

### Captcha tarafından tespit edilen çift hesaplar <span className="badge-experiment">Deneme</span> {#activity-alts}

[Identity Update](./alt-accounts.md) ile Activity, sunucunuzdaki bir üyeyle büyük olasılıkla aynı kişi tarafından yönetilen gelenleri de tespit eder:

<details>
<summary>Kesin bağlantı, olası bağlantı, uygulanmayan bağlantı: her durumda ne olur</summary>

- **Kesin bağlantı:** hesaplar [`/alt`](./alt-accounts.md#alt) içinde otomatik olarak bağlanır. Captcha logları bunu “**Bağlantıyı kaldır**” ve “**Bağlı bırak**” ile, hesabın “...” menüsünde bildirir. Grup bir yaptırım altındaysa veya [Kişi başına tek hesap](./alt-accounts.md#single-account) ikincil hesaplarını tutuyorsa, gelen üye grubun yaptırımını alır veya karantinaya geçer.
- **Olası bağlantı:** [Kişi başına tek hesap](./alt-accounts.md#single-account) etkinse üye incelemeye geçer. “**Başka bir üyeye bağla**” onları `/alt` içinde bağlar ve üyeyi içeri alır; hiçbir hesap tespit edilmediyse bir pencere sizden üyeyi seçmenizi ister (“**Sunucuda zaten olan hesap**”). Aksi halde üye içeri girer ve ekibiniz bir [çift hesap uyarısı](./alt-accounts.md#alerts) alır: her olası hesabın orada kendi satırı vardır, “**Bağla**” ve “**Bağlantısız bırak**” ile, “...” menüsünde. Bir seçim satırı karara bağlar ve bunu yapanı belirtir; tüm satırlar karara bağlandığında uyarı işlenmiş olur.
- **Uygulanmayan kesin bağlantı:** gruptaki bir hesap sunucu ekibindeyse, gelen üye birden fazla `/alt` grubuna bağlıysa ya da iki hesabın da zaten kendi grubu varsa (iki grup asla kendiliğinden birleştirilmez) hiçbir şey kendiliğinden bağlanmaz. Bağlantı bu durumda size aynı şekilde önerilir.

</details>

Size yalnızca sunucunuzun hesapları gösterilir: diğer sunucular hakkında hiçbir şey söylenmez. Ekibin uyarılacağı güven düzeyi ve captcha'nın tek başına bağlayacağı güven düzeyi, [çift hesap uyarılarında](./alt-accounts.md#alerts) ayarlanır.

<ExperimentCard title="Identity Update">

Çift hesapların tespiti, deneme aşamasında olan **Identity Update**'in parçasıdır: henüz tüm sunucularda kullanılamaz.

</ExperimentCard>

## 🚪 Captcha nasıl yapılandırılır? {#config}

Captcha'nın kurulumu basit ve hızlıdır.

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Captcha**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Captcha'ların yapılacağı kanalı seçin ya da “**Benim için bir tane oluştur**” düğmesini kullanın.
5. “**Etkinleştir**”e tıklayın. **@Doğrulanmamış** rolü oluşturulur ve izinleri tüm kanallara uygulanır.

Captcha **Sürekli** tetiklemeyle, 3 denemeyle, bulmacayı çözmek için 30 saniyeyle ve atmadan önce süre olmadan başlar. Ardından her ayarı Captcha ekranından düzenlersiniz; aşağıdaki bölümler bu ekranın sırasını yukarıdan aşağıya izler.

<Settings start="captcha" />

### Durum {#display-mode}

“**Durum**” seçicisi captcha'yı açar veya kapatır:

| Seçenek | Etki |
|---|---|
| “**Etkin**” | “**Doğrulama sistemi**” mesajı kanala gönderilir ve gelenler captcha'yı [tetiklemesine](#trigger) göre geçer. |
| “**Discord içinde tuş takımı (önerilmez)**” | “**Etkin**” gibi, ancak sınav Activity olmadan [Discord içinde bir tuş takımına](#keypad) yazılacak bir koddur. |
| “**Devre dışı**” | Artık hiçbir doğrulama yok: gelenler doğrudan sunucuya erişir. Yapılandırmanız korunur. |
| “**Sil**” | Yapılandırmayı ve doğrulama rolünü siler. RaidProtect sizden onay ister. |

:::tip
Captcha'nın baskınlar dışında sessiz kalması için, onu devre dışı bırakmak yerine [tetiklemesini](#trigger) **Otomatik** olarak ayarlayın.
:::

### Tetikleme {#trigger}

“**Tetikleme**” seçicisi, gelenlerin captcha'yı ne zaman geçeceğini seçer:

| Tetikleme | Captcha ne zaman uygulanır |
|---|---|
| **Sürekli**, varsayılan | Her katılımda, koşulsuz. |
| **Otomatik** | Yalnızca bir baskın sırasında veya yüksek bir DISCON seviyesinde. Diğer gelenler doğrudan girer. |
| **Akıllı** | Otomatik gibi, ayrıca şüpheli görünen hesaplar. |

**Otomatik** ile captcha, bir baskın sırasında yalnızca [Otomatik RaidMode](./raid-mode.md#action) “**Captcha'ya gönder**” veya “**Baskın boyunca captcha dondurulur**” olarak ayarlıysa uygulanır; ayrıca 3. seviyeden itibaren bir [DISCON](./discon.md) uyarısı sırasında uygulanır.

**Akıllı** tetikleme, her gelenin profilini değerlendirir. Ekibiniz tarafından elle onaylanan bir üye asla şüpheli sayılmaz.

### Kanal ve rol {#channel}

- **Doğrulama kanalı:** “**Düzenle**” düğmesi, “**Doğrulama sistemi**” mesajının gönderildiği kanalı değiştirir. Kanalda bir sorun olduğunda orada bir uyarı simgesi görünür, [ekran uyarılarına](#alerts) bakın. Aynı ekran [captcha loglarının](#logs) kanalını da seçer.
- **Doğrulamadaki üyelerin rolü:** etkinleştirmede oluşturulan **@Doğrulanmamış** rolü. Ekrandan değiştirilemez, ancak sunucu ayarlarından yeniden adlandırabilirsiniz.

### Zorluk {#difficulty}

“**Zorluk**” satırı bu ayarları özetler. Bunları bir pencerede değiştirmek için yanındaki “**Düzenle**”ye tıklayın.

<SettingsModal name="captchaDifficulty" />

| Ayar | Değerler | Varsayılan |
|---|---|---|
| “**Denemeler**” | 1 ile 10 arası deneme | 3 deneme |
| “**Haklar tükendi**” | “**Denemeler tükendi: At**”, “**Denemeler tükendi: Jail**” veya “**Denemeler tükendi: 10 dk engelle**” | At |
| “**Çözüm süresi**” | Devre dışı, 15, 30 veya 45 saniye, 1, 2, 3 veya 5 dakika: bulmacayı çözmek için tanınan süre, ilk sınavdan itibaren sayılır | 30 saniye |
| “**Sunulan sınavlar**” | “**Bulmaca**” (parçayı yerine kadar kaydırma) ve “**Noktaları birleştir**”, en az biri: her yeni sınav, işaretlenenler arasından rastgele seçilir. Yalnızca Activity ile | İkisi de |

:::info
“**Denemeler tükendi: Jail**” seçimi, üyeyi atmak yerine [jail](./sanctions.mdx#jail)'e yerleştirir. Bunun için “**Moderasyon**” > “**Cezalar**” sekmesinde yapılandırılmış bir Jail rolü gerekir. “**Denemeler tükendi: 10 dk engelle**” seçimi üyeyi sunucuda tutar: 10 dakika bekler, ardından yeni denemelerle yeniden başlar.
:::

:::note
Seçilen eylem ne olursa olsun, 24 saat içinde ikinci kez tükenen bir deneme döngüsü captcha'yı 24 saatliğine kilitler: [24 saatlik kilide](#lock) bakın.
:::

:::tip Ayar örneği
Herkese açık bir topluluk sunucusu için **Sürekli** tetiklemeyi, 3 denemeyi ve 30 saniyeyi “**Denemeler tükendi: 10 dk engelle**” ile koruyun: yanılan gerçek bir üye hızla yeniden dener, bir betik ise zaman kaybeder. Çoğunlukla davetle girilen daha kapalı bir sunucu için **Otomatik** tetiklemeyi tercih edin: captcha, [Otomatik RaidMode](./raid-mode.md#action) ayarına göre yalnızca bir baskın veya yüksek bir DISCON uyarısı sırasında uygulanır.
:::

### Doğrulanmamışlara hatırlatma <span className="badge-premium">Premium</span> {#reminder}

Captcha'yı çözmemiş bir üye bunu çoğu zaman unutur. [Premium](/tr/premium) ile RaidProtect ona hatırlatır: seçtiğiniz günlerde captcha kanalında **@Doğrulanmamış** rolünü etiketler, ardından mesajı bir ila iki saniye sonra siler. Captcha'yı çözmemiş her üye, onu captcha'ya geri çağıran bir bildirim alır; kanalda hiçbir iz kalmaz.

Bir pencerede ayarlamak için “**Doğrulanmamışlara hatırlatma**” satırının yanındaki “**Hatırlatma**”ya tıklayın:

| Ayar | Değerler |
|---|---|
| “**Sıklık**” | “**Her gün**” veya 2 ila 7 günde bir |
| “**Zaman aralığı, sunucunun saat diliminde**” | 3 saatlik bir aralık, “**0 - 3 saatleri arası**”ndan “**21 - 0 saatleri arası**”na kadar |
| “**Şu günler hariç**” | hatırlatmanın gönderilmediği haftanın günleri, örneğin hafta sonu |

Gönderim saati her gün aralığın içinde, [sunucunun saat dilimine](./transparency.md#recap-schedule) göre değişir. **@Doğrulanmamış** rolüne sahip üye yoksa hiçbir şey gönderilmez. RaidProtect captcha kanalına yazamıyorsa “**Doğrulanmamışlara hatırlatma**” satırı bir uyarı gösterir ve eksik izinleri belirtir.

### İkinci başarısızlıkta 24 saatlik kilit {#lock}

Tükenen her deneme döngüsü, üye sonradan sunucudan ayrılsa bile üyenin üzerine not edilir; başarısız bir denemeden sonra ayrılan üye de sayılır. **24 saat içinde ikinci bir başarısızlık** captcha'yı 24 saatliğine kilitler: üye, sunucudan çıkıp yeniden girse bile tekrar deneyemez.

- “**Engelle**” eyleminde engel, kilidin sonuna kadar uzatılır ve başarısızlık logu bunu belirtir.
- Captcha'yı geçmek kilidi siler.
- Yapılacak bir ayar yoktur: kilit, captcha kullanan her sunucuda uygulanır ve yalnızca o sunucuyu ilgilendirir.

### Atmadan önceki süre {#timeout}

“**Atılmadan önceki süre**” seçicisi “**Devre dışı**” (varsayılan), 5, 15 veya 30 dakika, 1 saat ya da 30 saniye ile 1 saat arasında bir “**Özel değer**” sunar; [Premium](/tr/premium) ile 24 saate kadar. Bu süre, üyenin katıldığı andan itibaren sayılır: zamanında doğrulanmazsa başarısızlık eyleminize tabi olur (atma, jail veya engelleme). Bu süre botun yeniden başlatılmasından etkilenmez.

:::warning
Süre devre dışıyken doğrulanmamış hesaplar sunucuda kalır ve üyelerinize DM ile yazabilir. Bir süre koyun ya da [DM Kapatma](./dm-lock.mdx) ile DM'leri kapatın. 15 dakikanın üzerinde ekran ayrıca DM Kapatma'yı etkinleştirmenizi ister: bu sürenin tamamında doğrulanmamış hesaplar sunucuda kalır.
:::

:::tip Hangi süreyi seçmeli?
15 ila 30 dakikalık bir süre, gerçek bir üyeye Discord'a dönüp captcha'yı geçmesi için zaman tanırken hiç geri dönmeyecek hesapları da temizler.
:::

### Activity onayı {#consent}

Bulmacadan önce Activity, üyeyi toplanan veriler hakkında bilgilendiren ve onayını isteyen bir adım gösterebilir. “**Activity onayı**” seçicisi bu adımın kime gösterileceğini seçer:

| Seçenek | Adımın gösterildiği kişiler |
|---|---|
| “**AEA üyeleri**”, varsayılan | Avrupa Ekonomik Alanı üyelerine ve AEA üyesi sayılan, ülkesi bilinmeyen üyelere. |
| “**Herkes**” | Ülkesi ne olursa olsun tüm üyelere. |

Reddeden bir üye, denemeleri tükenmiş gibi başarısızlık eyleminize tabi olur.

### Loglar {#logs}

Sunucunuz popülerse captcha ile ilgili loglar ana log kanalınızı doldurabilir. Onları başka bir kanala göndermek için doğrulama kanalının yanındaki “**Düzenle**”ye tıklayın, ardından bu kanalın altındaki “**Captcha logları**” bölümünden bir kanal seçin. Kanal seçilmezse loglar sunucunun log kanalına gider. Bu ayarı ayrıca “**Araçlar**” sekmesindeki “**RaidProtect logları**” ekranında, “**Captcha**” satırında da bulursunuz.

Captcha kanalı log alamaz, çünkü doğrulanmamış üyeler ona erişebilir: RaidProtect onu log kanalı olarak seçmeyi reddeder ve log alan bir kanalı captcha kanalı olarak seçmeyi de reddeder.

### Captcha ekranının uyarıları {#alerts}

Captcha ekranı, doğrulamanın düzgün çalışmasını engelleyen bir şey olduğunda kutular gösterir:

<details>
<summary>Olası dört uyarı ve nasıl giderilecekleri</summary>

- **Katılımda görünmeyen kanal:** doğrulama kanalı, Discord Karşılama Sürecinin hiçbir varsayılan kanalında yer almıyor. Bizim düzeltmemiz için “**Şuraya taşı:** _kategori_” veya “**Yeni kategori oluştur**”a tıklayın ya da [Karşılama Süreci rehberini](../guides/onboarding.md) izleyin.
- **@Doğrulanmamış rolünün sızıntıları:** Discord Karşılama Sürecinin **@Doğrulanmamış** ile aynı anda verdiği roller doğrulamayı atlatıyor, **@Doğrulanmamış** rolü izinler taşıyor, **@everyone** rolünde `ADMINISTRATOR` izni var ya da kanallar doğrulamadaki üyelere (veya jail'dekilere) hâlâ görünür. “**Düzelt**” düğmesi ilgili kanalları kapatır. Bu bilerek yapıldıysa “**Tamam olarak işaretle**”, uyarıyı [denetimin](./audit.md#ignore) istisnaları gibi kapalı tutar.
- **Yüksek doğrulama düzeyi:** bu Discord düzeyi, yazabilmek için 10 dakika beklettirir. Captcha girişi zaten filtreler: captcha ile önerilen düzey **Orta**'dır.
- **Eksik izinler:** RaidProtect'in `KICK_MEMBERS` ve `MANAGE_ROLES` izinlerine ihtiyacı vardır.

</details>

Sorun giderildikten sonra “**Yenile**”ye tıklayın.

### Captcha'yı test etmek {#test-mode}

Etkinleştirilecek bir şey yok: ekibinizin zaten doğrulanmış bir üyesi (sunucu sahibi veya **Yönetici** ya da **Sunucuyu Yönet** iznine sahip bir üye) captcha'yı yeniden yapmak için her zaman “**Doğrula**”ya tıklayabilir. Denemeler ve çözüm süresi bir yeni gelenle aynı şekilde uygulanır. Hiçbir şey uygulanmaz: captcha logu (“**Ekip testi**”) ne yapılacağını söyler.

Captcha ekranının üstündeki “**Captcha'yı test et**” düğmesi de Activity'yi aynı şekilde açar (aynı izin gerekir), henüz bir doğrulama kanalı seçmemiş olsanız bile.

## ✨ Ek özellikler {#additional-features}

### Otomatik rol {#autorole}

Otomatik rol artık captcha içinde ayarlanmaz: “**Katılımlar**” sekmesindeki, birden fazla rol kabul eden [Otomatik rollere](./onboarding.md#autorole) katıldı. Eski ayarınız oraya otomatik olarak aktarıldı. Captcha etkin olduğunda bu roller, captcha başarıyla geçildikten sonra verilir.

:::tip Üye rolünü doğrulamadan sonra verin
Kanallarınızı açan rolü otomatik rollere ekleyin: yalnızca captcha başarıyla geçildiğinde verilir, bu yüzden doğrulanmamış bir hesap, bu role ayrılmışlarsa kanallarınızı göremez.
:::

### Bir üyeyi captcha'ya geri göndermek {#reverify}

Bir hesap katıldıktan sonra size şüpheli mi geldi, ya da captcha'yı etkinleştirmeden önce mi doğrulandı? Onu captcha'ya geri gönderin:

- ```/reverify (üye) [sebep]``` komutuyla;
- veya üyeye sağ tıklayarak: **Uygulamalar** → **Captcha'ya gönder**.

Üye rollerini kaybeder, **@Doğrulanmamış** rolünü alır ve doğrulamayı yeni katılan biri gibi yeniden yapar. Başarırsa rolleri kendisine geri verilir. Başarısız olursa başarısızlık kuralınız (atma, jail veya engelleme) ve [atılmadan önceki süre](#timeout) uygulanır. Geri gönderme, sicilinde “**Captcha'ya geri gönderme**” yaptırımı olarak kaydedilir.

**Üyelere Zaman Aşımı Uygula** izni gerekir; RaidProtect'in de **Rolleri Yönet** ve **Üyeleri At** izinlerine ihtiyacı vardır. Geri gönderme; sunucu sahibi, en yüksek rolü sizinkine eşit veya üstünde olan bir üye, zaten doğrulamada olan bir üye ve jail'deki bir üye için reddedilir: önce jail'ini kaldırın, aksi halde captcha'yı geçmek ona jail'in elinden aldığı erişimi geri verirdi.

### Captcha bypass'ı {#bypass}

Şu komutu kullanın: ```/bypass captcha [kullanıcı]```

`[kullanıcı]` yerine istediğiniz [kimliği](../guides/id.mdx) yazın; bu kullanıcı captcha'yı çözmesine gerek kalmadan sunucuya katılmak için 10 dakikaya sahip olur. Kullanıcı zaten sunucudaysa captcha otomatik olarak çözülmüş sayılır. Komutu kullanıcı belirtmeden de kullanarak geçerli bypass kullanıcıları listesini öğrenebilirsiniz.

:::tip Kimin için kullanılır?
Beklemeden girmesi gereken güvendiğiniz biri için: bir ortak, bir misafir, yeni aldığınız bir moderatör. Komuttan sonraki 10 dakika içinde katılması gerektiğini ona bildirin.
:::

## 🤝 Captcha ve anti-raid birlikte daha iyidir {#raid}

Captcha, katılımların diğer korumalarıyla birlikte çalışır:
- **[Otomatik RaidMode](./raid-mode.md#action):** “**Captcha'ya gönder**” eylemiyle, bir dalganın gelenleri atılmak yerine captcha'yı geçer. “**Baskın boyunca captcha dondurulur**” ile captcha'nın arkasında beklerler ve dalgadan sonra onu geçerler.
- **[Minimum hesap yaşı](./onboarding.md#minage):** “**Girişte tut**” eylemi, çok yeni bir hesabı yalnızca gerekli yaşa ulaştıktan sonra çözebileceği bir captcha'da bloke eder.
- **[DISCON](./discon.md#captcha):** 4. seviyeden itibaren, devre dışı bırakmış olsanız bile, yapılandırılmışsa captcha etkinleştirilir. 3. seviyeden itibaren, tetiklemesi ne olursa olsun tüm gelenlere uygulanır.

## Sık sorulan sorular {#faq}

### Captcha'yı çözmek için ne kadar süre var?

Üyenin varsayılan olarak 3 denemesi (1 ila 10) ve bulmacayı çözmek için varsayılan olarak 30 saniyesi vardır (devre dışı bırakılabilir, en fazla 5 dakika); süre ilk testten itibaren sayılır. Varsayılan olarak atma süresi uygulanmaz ama 1 saate kadar ([Premium](/tr/premium) ile 24 saate kadar) bir süre ayarlayabilirsiniz.

### Bir üye captcha'yı geçemezse ne olur?

Denemelerini tükettiğinde sunucudan atılır ya da, seçtiyseniz, jail'e alınır veya yeniden denemeden önce 10 dakika engellenir. Tükenen her döngü, üye sunucudan ayrılsa bile, başarısız bir denemeden sonra ya da denemeler tükendiğinde olduğu gibi, üyenin üzerine not edilir: 24 saat içinde ikinci kez başarısız olursa captcha 24 saatliğine kilitlenir ve sunucudan çıkıp yeniden girse bile tekrar deneyemez. Captcha'yı geçmek kilidi siler. [24 saatlik kilide](#lock) bakın.

### Doğrulanmamış üyeler otomatik olarak atılır mı?

Yeni bir captcha'da hayır: atmadan önceki süre varsayılan olarak devre dışıdır. Doğrulanmamış üyeler kanallara erişimleri olmadan sunucuda kalır. Üyelerinize özelden yazmalarını önlemek için bir atma süresi ayarlayın veya sunucunun DM'lerini kapatın. Premium ile [doğrulanmamışlara hatırlatma](#reminder) onlara doğrulanmalarını anımsatır.

### Bir üye Activity'yi açamazsa ne olur?

Discord ile giriş yaparak aynı doğrulamayı tarayıcısında yapması için bir bağlantı alır. [Activity açılmazsa](#fallback) bölümüne bakın.

### Üyelerim Activity'yi açmayı reddediyor, ne yapmalı?

Captcha'nın durumunu “**Discord içinde tuş takımı (önerilmez)**” olarak ayarlayın: sınav, Discord'dan çıkmadan bir tuş takımına yazılacak bir koda dönüşür. Tuş takımı Activity'den daha az güvenlidir ve çift hesapları tespit etmez. [Discord içinde tuş takımı](#keypad) bölümüne bakın.

### Captcha yalnızca bir baskın sırasında etkinleştirilebilir mi?

Evet. Tetiklemesini **Otomatik**, Otomatik RaidMode'un eylemini ise “**Captcha'ya gönder**” veya “**Baskın boyunca captcha dondurulur**” olarak ayarlayın. Geri kalan zamanlarda gelenler doğrudan girer.

### Captcha'yı kullanmak için Discord topluluğunu etkinleştirmek gerekir mi?

Hayır, captcha topluluk olmadan çalışır. Etkinse doğrulama kanalının [Karşılama Sürecinin](../guides/onboarding.md) varsayılan kanalları arasında olduğunu kontrol edin.

### Bir üye captcha'dan muaf tutulabilir mi?

Evet, `/bypass captcha [kullanıcı]` komutuyla. Üyenin captcha'yı çözmeden katılmak için 10 dakikası vardır ve zaten sunucudaysa captcha otomatik olarak çözülmüş sayılır.

### @Doğrulanmamış rolü ve #doğrulama kanalı yeniden adlandırılabilir mi?

Evet, onları serbestçe yeniden adlandırabilirsiniz. Silmeyin, çünkü RaidProtect'in captcha'yı çalıştırmak için bunlara ihtiyacı vardır ve izinlerini otomatik olarak yapılandırır.
