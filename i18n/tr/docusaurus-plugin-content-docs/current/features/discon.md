---
title: "DISCON: Discord sunucunuzun alarm seviyesi"
heading: "DISCON: sunucunuzun alarm seviyesi"
sidebar_label: DISCON
description: "Discord sunucunuzun tehlike seviyesini tek tıkla ayarlayın: DISCON'un 5 seviyesi bir baskın sırasında korumaları sıkılaştırır, sonra geri alır."
keywords: ["alarm seviyesi", "acil durum", "sunucuya saldırı", "panik modu", "tehlike"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Bir [baskın](/learn/discord-raid) sırasında ekibinizin `/settings` açıp Discord doğrulamasını değiştirmeye, captcha'yı etkinleştirmeye ve DM'leri tek tek kapatmaya vakti olmaz. **DISCON**, DEFCON örnek alınarak hazırlanmış Discord sunucunuzun tehlike seviyesidir: panelinde bir tıklama yeterlidir, RaidProtect seçilen seviyenin tüm korumalarını bir seferde uygular. İkinci bir tıklamayla seviye düşer ve etkinleştirdiği her şey geri alınır.

<InBrief>

- <BotIcon name="Alert" />**Ne işe yarar:** sunucunun tüm korumalarını tek tıkla sıkılaştırır, sonra normale döner.
- <BotIcon name="Time" />**Varsayılan:** sunucu 5. seviyededir, “Her şey yolunda”.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Koruma', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Nasıl çalışır? {#working}

- **Beş seviye**: 5. seviyeden (sakin) 1. seviyeye (felaket). Seviye ne kadar düşükse koruma o kadar sıkıdır.
- **Ekip için bir panel**: yalnızca ekibe ayrılmış bir kanalda, seviye başına bir düğme bulunan bir mesaj. Bir tıklama seviyeyi değiştirir.
- **Sunucunuz için hesaplanan etkiler**: bir seviyenin ne yaptığı yapılandırmanıza bağlıdır (captcha yapılandırılmış mı, Topluluk modu, Otomatik RaidMode'un eylemi). Yapılandırmada ve panelde görüntülenen ölçek, sizde tam olarak ne olacağını açıklar.
- **Eski duruma dönüş**: seviye düşerken yalnızca DISCON'un kendisinin etkinleştirdiği şeyleri kapatırız. Elle etkinleştirdiğiniz bir captcha, DM Kapatma ya da baskın modu yerinde kalır.
- **Her zaman elle değişen seviye**: seviye kendiliğinden hiç değişmez, kararı ekibiniz verir.

## <BotIcon name="Alert" />Beş seviye {#levels}

| Seviye | Ad | Uyguladığımız |
|---|---|---|
| 🔵 **DISCON 5** | Her şey yolunda | Orta Discord doğrulaması, başka bir şey yok. Varsayılan seviyedir. |
| 🟢 **DISCON 4** | Tetikte | [Captcha](./captcha.md) yapılandırılmışsa (kanal ve rol) etkinleştirilir. Captcha yoksa bunun yerine Discord doğrulaması yükseltilir. |
| 🟡 **DISCON 3** | Alarm | Maksimum Discord doğrulaması, yapılandırılmışsa captcha etkinleştirilir, [DM Kapatma](./dm-lock.mdx). Captcha **tüm** gelenlere uygulanır. |
| 🔴 **DISCON 2** | Kritik | 3. seviyenin tamamı, ayrıca **dondurulmuş captcha**: kimse giremez. Captcha yoksa bunun yerine [baskın modunu](./raid-mode.md) etkinleştiririz. |
| ⚪ **DISCON 1** | Felaket | 2. seviyenin tamamı, ayrıca **kilitleme**: `@everyone` artık yazamaz, tepki veremez, sesli kanalda konuşamaz ve komut kullanamaz. |

### Discord doğrulaması {#verification}

Her seviye, sunucunuzun Discord doğrulama düzeyini belirler: 5. ve 4. seviyelerde orta (captcha yapılandırılmamışsa 4. seviyede yüksek), 3. seviyeden 1. seviyeye maksimum.

### Girişte captcha ve dondurulmuş captcha {#captcha}

- **Seviye 4**: yapılandırılmışsa, devre dışı bırakmış olsanız bile, kanalına ve rolüne dokunmadan captcha'yı etkinleştiririz. Ardından [tetikleme](./captcha.md#trigger) ayarınızı izler: **Otomatik** modda bir baskın dışında hâlâ kimseye uygulanmaz.
- **Seviye 3**: captcha, tetiklemesi ne olursa olsun tüm gelenlere uygulanır ([tetikleyicilerdeki önceliğe](#priority) bakın).
- **2. ve 1. seviyeler**: captcha'yı etkinleştirir ve **dondururuz**. Gelenler doğrulama rolünü alır ve bekler: sunucu 2. veya 1. seviyede kaldığı sürece testi çözemezler. Alarm kalkınca captcha'yı normal şekilde geçerler, yeniden katılmaları gerekmez. Seviye düşerken captcha'yı önceki durumuna döndürürüz.

### DM Kapatma {#dm-lock}

3. seviyeden itibaren [DM Kapatma](./dm-lock.mdx)'yı etkinleştiririz: sunucu kapanırken dolandırıcılıklar DM'ler üzerinden geçer. RaidProtect için [Topluluk modunu](../guides/community.md) ve “**Sunucuyu Yönet**” iznini gerektirir. Bu ön koşullar olmadan seviye yine de uygulanır ve DM engellemesinin etkinleştirilemediğini belirten bir uyarı gösterilir.

### Seviye 1 kilitlemesi {#lockdown}

1. seviyede `@everyone` rolünden konuşma izinlerini kaldırırız: mesaj gönderme (alt başlıklar dahil), tepki ekleme, alt başlık oluşturma, sesli mesaj gönderme, dosya ekleme, sesli kanalda konuşma ve uygulama komutlarını kullanma. Seviye düşürülürken birebir geri yüklenirler.

## <BotIcon name="Captcha" />2. ve 1. seviyelerin ön koşulları {#requirements}

2. ve 1. seviyelerin gelenleri girişte gerçekten tutması için şu iki koşuldan biri sağlanmalıdır:

- **Yapılandırılmış bir captcha** (doğrulama kanalı ve rolü): önerilen çözümdür. Dondurulmuş captcha herkesi tutar, sakinlik dönünce meşru üyeleri içeri alır. [Captcha'yı yapılandırın](./captcha.md#config).
- **Aksi halde, Otomatik RaidMode'un eylemi “Gelenleri at”** <PremiumTag />: captcha yoksa baskın modunu etkinleştiririz ve gelenlerin akıbetini onun eylemi belirler. “**Davetleri kilitle**” eylemiyle (varsayılan ayar) DISCON'un açtığı baskın modu kimseyi atmaz. Eylemi [Otomatik RaidMode yapılandırmasından](./raid-mode.md#config) ayarlayın.

Seviye 1 kilitlemesi ayrıca RaidProtect'in `@everyone` rolünü değiştirebilmesini gerektirir (“**Rolleri Yönet**” izni). Başarılı olamazsa bir uyarı bunu size bildirir.

## <BotIcon name="Locking" />1. seviyenin kilitlemediği şeyler {#lockdown-leaks}

Kilitleme yalnızca `@everyone` rolüne dokunur. Bu nedenle bir üye, başka bir kaynak ona söz hakkı veriyorsa konuşma hakkını korur:

- Bu izinleri kendisi taşıyan, **moderatör olmadan edinilen bir rol**: Discord Karşılama Sürecinin sorularının rolleri, RaidProtect'in [otomatik rolleri](./onboarding.md#autorole).
- Bu rollerden biri için konmuş **bir kanal izni**.
- **Bir kanalda konmuş bir `@everyone` izni** (örneğin `#genel` kanalında izinli “Mesaj Gönder”).

DISCON yapılandırması bu erişimleri turuncu bir kutuda listeler. Bunları etkisiz hale getirmek için ilgili rollerden bu izinleri kaldırın ve `@everyone` için sunucu düzeyinde bırakın: sunucu izni yeter, kanaldaki izin gereksiz hale gelir.

:::tip
Ekibinizin rolleri kendi kanal izinlerini koruyabilir: kilitleme sırasında moderasyona devam etmelerini sağlayan budur.
:::

## <BotIcon name="Filter" />Otomatik tetikleyicilere öncelik {#priority}

[Captcha](./captcha.md#trigger) bir tetikleme ayarına sahiptir (Otomatik, Akıllı, Sürekli). **3. seviyeden** itibaren DISCON bu ayarın önüne geçer: captcha, vaka vaka değerlendirme yapılmadan **tüm** gelenlere uygulanır. DISCON ekibinizin kararıdır ve otomatik bir tetikleyiciye üstün gelir.

Bunun için captcha'nın kanalı ve rolüyle birlikte [yapılandırılmış](./captcha.md#config) olması gerekir. Yalnızca devre dışıysa, alarm süresince etkinleştiririz. Hiç yapılandırılmamışsa DISCON onu uygulayamaz: Discord doğrulaması güçlendirilir ve 2. ile 1. seviyelerde [baskın modu](./raid-mode.md) devralır.

## <BotIcon name="Settings" />DISCON'u ayarlama {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Koruma**” sekmesini açın.
3. “**DISCON**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Seçicide panel kanalını (metin veya ses) seçin ya da “**Panel kanalını oluştur**”a tıklayın.
5. İsteğe bağlı olarak ([Premium](/premium)) bir durum ses kanalı seçin ya da “**Durum kanalını oluştur**”a tıklayın.

Yapılandırmanın altında geçerli seviyeyi, beş seviye düğmesini ve her seviyenin sunucunuzda ne yapacağını açıklayan **seviye ölçeğini** bulursunuz.

<Settings start="discon" />

### Panel kanalı {#panel-channel}

Panelin düğmeleri hiçbir izin gerektirmez: **kontrol görevini kanala erişim üstlenir**. Bu nedenle ekibinize ayrılmış bir kanal seçin.

- Tüm sunucunun görebildiği bir kanal reddedilir: herhangi bir üye orada seviyeyi değiştirebilirdi.
- Bir ses kanalı da uygundur: panel bu durumda onun yerleşik metin kanalına gönderilir.
- “**Panel kanalını oluştur**”, `@everyone` için görünmez bir `#discon` kanalı oluşturur. Ardından onu ekibinizin rollerine açın.

### Durum ses kanalı <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

Adı geçerli seviyeyi gösteren, kanal listesinde bir bakışta görülebilen bir ses kanalı: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Kimse ona bağlanamaz. “**Durum kanalını oluştur**” onu panel kanalının yanında, aynı izinlerle oluşturur.

Discord, bir kanalın yeniden adlandırılmasını 10 dakikada yaklaşık 2 ile sınırlar. Seviyeyi daha hızlı değiştirirseniz ses kanalının adı geride kalabilir: bu durumda panele güvenin.

</PremiumCard>

## <BotIcon name="Display" />DISCON paneli {#panel}

Panel, seçilen kanalda gönderilen bir mesajdır. Geçerli seviyeyi, beş seviyenin sunucunuzdaki etkileriyle birlikte açıklamasını ve beş seviye düğmesini gösterir. Rengi geçerli seviyeyi izler.

Seviyeyi değiştirmek için ilgili düğmeye tıklayın. Seviye yalnızca kısmen uygulanabiliyorsa (captcha yapılandırılmamış, Topluluk modu yok, eksik izin), yalnızca sizin görebildiğiniz bir uyarı bunu size bildirir.

DISCON paneli aynı zamanda [`/display staff` için ayrılmış yerdir](./display.mdx#staff): oraya `/display staff` üzerinden bloklar ekleyebilirsiniz, ancak kanalı yalnızca DISCON yapılandırmasından ayarlanır.

## <BotIcon name="Logs" />DISCON logları {#logs}

Her seviye değişikliği, yapan üyeyle birlikte [sunucu loglarınıza](./moderation.mdx#logs) yazılır:

- “**Tehlike seviyesi** @Moderatör tarafından 5 seviyesinden 3 seviyesine yükseltildi.”
- “**Tehlike seviyesi** @Moderatör tarafından 3 seviyesinden 5 seviyesine düşürüldü.”

## Sık sorulan sorular {#faq}

### Bir baskın sırasında Discord sunucusunun tamamı nasıl kilitlenir?

DISCON'u panelinden ya da `/settings` içinden 1. seviyeye alın. `@everyone` artık yazamaz, tepki veremez, sesli kanalda konuşamaz ve komut kullanamaz; seviye düşerken izinler birebir geri yüklenir. Yalnızca bazı kanalları kapatmak için [`/lock`](./channel-lock.md) kullanın.

### Hangi DISCON seviyesi seçilmeli?

Her şey yolunda giderken 5. seviyede kalın, tetikte olmak için 4. seviyeye geçin. 3. seviyede tüm gelenler captcha'dan geçer ve DM'ler kapanır. 2. seviyede, captcha yapılandırılmışsa kimse giremez. 1. seviye ayrıca `@everyone` rolünün yazmasını engeller.

### DISCON ücretsiz mi?

Evet, panel ve beş seviye ücretsizdir. Durum ses kanalı [Premium](/premium) sunuculara ayrılmıştır; Otomatik RaidMode'un “**Gelenleri at**” eylemi de öyledir, captcha'nız yoksa 2. ve 1. seviyelerde işe yarar.

### DISCON seviyesini kim değiştirebilir?

Panel kanalını gören herkes. Düğmeler hiçbir izin denetlemez: filtre görevini ekibe ayrılmış kanal görür. Yöneticiler ayrıca `/settings` üzerinden de seviye değiştirebilir.

### DISCON seviyesi bir baskın sırasında otomatik olarak değişir mi?

Hayır. DISCON her zaman ekibiniz tarafından yönetilir. [Otomatik RaidMode](./raid-mode.md), katılım dalgalarına karşı otomatik koruma olarak kalır.

### 5. seviyeye düşürüldüğünde ne olur?

Orta doğrulamayı geri koyar ve DISCON'un etkinleştirdiği şeyleri geri alırız: captcha, captcha modu, DM Kapatma, baskın modu ve kilitleme. Yükselmeden önce kendinizin etkinleştirdiği şeyler yerinde kalır.

### 2. seviye captcha olmadan çalışır mı?

Evet, ancak bu durumda baskın modunu etkinleştirir; bu mod gelenleri yalnızca Otomatik RaidMode'un eylemi “Gelenleri at” ise atar. 2. seviyenin herkesi tutması için captcha'yı yapılandırın.

### Bazı üyeler neden 1. seviyede hâlâ yazabiliyor?

Kilitleme söz hakkını yalnızca `@everyone` rolünden kaldırır. Yazma iznini veren bir katılım rolü veya kanal izni, buna rağmen yazma hakkı tanır. DISCON yapılandırması, bunları kaldırabilmeniz için bu erişimleri listeler.

### Durum ses kanalı zorunlu mu?

Hayır, isteğe bağlıdır ve Premium'a ayrılmıştır. Seviyeyi yönetmek ve göstermek için panel yeterlidir.
