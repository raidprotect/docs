---
title: "RaidProtect çalışmıyor: ne yapmalı?"
sidebar_label: Aksaklıklar
description: "Komut hatası, tepki vermeyen anti-spam, aşılan captcha: RaidProtect'in Discord'daki en yaygın sorunlarının çözümleri."
keywords: ["cevap vermiyor", "çalışmıyor", "artık çalışmıyor", "bot hatası", "çevrimdışı", "sorun", "eksik yetki"]
---

RaidProtect hata mı gösteriyor, bir spamcıya yaptırım uygulamıyor ya da captcha'sız üye mi alıyor? Bu sayfa, bir Discord sunucusundaki en yaygın sorunları ve nasıl çözüleceğini bir araya getirir.

Önce aşağıdaki durumların çoğunda işe yarayan iki şeyi kontrol edin:
- RaidProtect'in **Yönetici** izni var;
- rolü yöneticilerin rolüyle aynı seviyede. `/settings` içindeki [“**Hiyerarşi**”](../setup.md#hierarchy) ekranı, botun üstündeki rolleri listeler.

Sorununuz bu sayfada yoksa ya da çözüm yetmediyse [destek ekibimizle iletişime geçin](https://raidprotect.bot/discord).

## Bir komut verdiğimde bot hata gösteriyor {#commands}

Hata mesajı çoğu zaman neyin yanlış gittiğini söyler, ama daha genel de olabilir. Şu sırayla deneyin:

1. **Belirtileni yapın.** Bot sizden bir şey yapmanızı istiyorsa yapın.
2. **Komutun parametrelerini kontrol edin.** Nasıl yazılacağını [komut listesinde](../commands.mdx) görün. Köşeli parantezler (`[]`) yazılmaz.
3. **Botun izinlerini kontrol edin**: **Yönetici** izni ve yöneticilerin rolüyle aynı seviyede bir rol.
4. **Komutu yeniden deneyin.** Sorun geçici olabilir.

Hata sürüyor mu? [Destek ekibimizle iletişime geçin](https://raidprotect.bot/discord).

## Botun log kanalı kendiliğinden oluşmadı {#logs}

RaidProtect, eylemlerini bir log kanalında size bildirir. Sunucunuza ilk kez katıldığında bu kanalı oluşturur. Kanal yoksa:

1. **Bota Yönetici izni verin.** Sunucunuzun rol ayarlarını açın ve izni RaidProtect rolüne verin.
2. **Kurulumu yeniden başlatın**, [`/setup` komutuyla](../setup.md#install): log kanalı onunla birlikte oluşturulur.
3. **Hiçbir şey işe yaramazsa kanalı kendiniz seçin**: <SettingsPath to={['Araçlar', 'RaidProtect logları']} />, “**Yapılandır**” düğmesi.

Bu ekranda genel bir kanal ve isterseniz moderasyon için bir kanal, captcha için bir kanal daha seçersiniz. Boş bırakılırsa bu ikisi genel kanalı kullanır.

## Bir kullanıcı spam yaptı ama bot ona yaptırım uygulamadı {#anti-spam}

Bir simülasyonla başlayın. [Anti-spam](../features/anti-spam.mdx) “**Mesajlar**” ekranında “**Simüle et**”e tıklayın. Belirli bir üye, kanal ve spam türü için RaidProtect anti-spam'ın tetiklenip tetiklenmeyeceğini, tetiklenmezse nedenini söyler (modül kapalı, kanal ya da rol yok sayılıyor, üye botun üstünde…). Bir anti-spam hatası bildirdiğinizde [`/feedback` komutu](../features/utilities.mdx#feedback) de bu tanıyı sunar.

Olası nedenler:

- **Bot spamı durdurmanızı istiyor ama yaptırım uygulamıyor.** Muhtemelen bir izni eksik: Yönetici olmalı ve yöneticilerin rolüyle aynı seviyede bir rolü olmalı. `/settings` içindeki [“**Hiyerarşi**”](../setup.md#hierarchy) ekranı, botun üstündeki rolleri listeler.
- **Kanal yok sayılıyor.** Anti-spam yapılandırmasındaki yok sayılan kanalları kontrol edin. Adında “spam” geçen bir kanal da, “**“spam” kanallarını yok say**” anahtarı [açık](../features/anti-spam.mdx#ignore) olduğu sürece yok sayılır.
- **Spamcı ekipten biri.** Yönetici, Sunucuyu Yönet veya Mesajları Yönet izni olan üyeler, siz kendiniz hiçbir rolü ya da üyeyi yok saymadığınız sürece yok sayılır. Anti-spam'ı kendi sunucunuzda test ediyorsanız sizi algılamayabilir.
- **Spam çok kısa.** Anti-spam tek bir mesaja değil, mesaj hacmine tepki verir.
- **Yaptırım kapalı.** İlgili [tetikleyicinin](../features/anti-spam.mdx#triggers) yaptırımını kontrol edin.

Bir spam hâlâ algılanmıyorsa **sorunun ekran görüntüsüyle** [destek sunucumuzdan bize ulaşın](https://raidprotect.bot/discord).

## Kullanıcılar captcha'yı geçmeden sunucuya erişiyor {#captcha}

Neden çoğunlukla **sunucunuzun yapılandırmasındadır**:

- **Captcha açık mı?** İsteğe bağlı bir özelliktir. [Captcha sayfasını](../features/captcha.md#config) izleyerek <SettingsPath to={['Katılımlar', 'Captcha']} /> bölümünden açın.
- **Tetikleme nasıl ayarlı?** “**Otomatik**” modunda captcha yalnızca bir baskın sırasında ya da yüksek bir [DISCON](../features/discon.md) seviyesinde uygulanır: diğer zamanlarda gelenler doğrudan girer. Her gelenin captcha'yı geçmesi için “**Sürekli**”yi seçin.
- **Başka bir bot girişte rol veriyor mu?** Bu rol, captcha'dan önce kanallarınızı açabilir. Onun yerine, captcha başarıyla geçildikten sonra verilen [RaidProtect otomatik rollerini](../features/onboarding.md#autorole) kullanın.
- **Bir rol ya da kanal onu atlatıyor mu?** Captcha ekranı, doğrulama rolünün hâlâ görebildiği kanalları ve sunucuya captcha'yı geçmeden erişim veren rolleri bildirir; düzeltmek için bir düğme sunar.

Doğrulama kanalı yeni üyelerde görünmüyor mu? [Discord karşılama süreci ve captcha](./onboarding.md) rehberini izleyin.

## /snipe komutu hiçbir mesaj bulamıyor {#snipe}

[`/snipe` komutu](../features/moderation.mdx#snipe), RaidProtect'in bellekte 30 dakika boyunca tuttuğu mesajları okur ([Premium](/premium) için 24 saat). Anti-spam ya da bildirimler etkin değilse varsayılan olarak hiçbir şey saklanmaz.

<SettingsPath to={['Araçlar', 'Mesaj önbelleği']} /> bölümünde “**Mesaj önbelleği**”ni etkinleştirin. Yalnızca etkinleştirildikten sonra silinen mesajlar bulunabilir.

## Bir kanalı kilitlediğimde kullanıcılar hâlâ konuşabiliyor {#lock}

[`/lock` komutu](../features/channel-lock.md#lock) **yalnızca `@everyone` rolü üzerinde işler**. Başka bir rolün bu kanalda yazmak için açık izni varsa üyeleri yine konuşabilir.

Kanalın izinlerinde, o rol için “**Mesaj Gönder**” iznini yeşil onay yerine eğik çizgiye (/) getirin:

![Kanal kilitleme yapılandırması ekran görüntüsü](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
