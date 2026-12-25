---
title: "Discord karşılama süreci ve captcha birlikte çalışsın"
sidebar_label: Karşılama süreci ve Captcha
description: "Doğrulama kanalı yeni üyelerinize görünmüyor mu? Discord karşılama sürecini ayarlayın, captcha'yı geçebilsinler."
keywords: ["karşılama ekranı", "karşılama soruları", "varsayılan kanallar", "onboarding"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discord'un **Karşılama Süreci**, yeni üyelerinizin hangi kanalları göreceğini belirler. `#doğrulama` bunların arasında değilse [captcha](../features/captcha.md)'yı bulamaz ve girişte takılı kalırlar. Çoğu durumda RaidProtect sorunu sizin yerinize düzeltir: 1. adımla başlayın.

Karşılama Süreci **Sunucu Ayarları** > **Karşılama Süreci** altındadır. RaidProtect'in karşılama mesajı ve otomatik rolleri için [Katılımlar ve karşılama](../features/onboarding.md) sayfasına bakın.

## <BotIcon name="Settings" />1. adım: RaidProtect'in düzeltmesine izin verin {#auto-fix}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Captcha**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Bir kutu doğrulama kanalının **varsayılan olarak görünür olmadığını** bildiriyorsa şuna tıklayın:
   - kanalı yeni üyelerin zaten görebildiği bir kategoriye taşımak için “**Şuraya taşı:** _kategori_”;
   - ya da varsayılan kanallara eklenen bir “Hoş geldiniz” kategorisini bizim oluşturmamız için “**Yeni kategori oluştur**”.

Kanal taşındığında izinlerini korur.

<Settings start="captcha" />

Aynı ekran, `@Doğrulanmamış` rolünün **sızıntılarını** da bildirir: Karşılama Süreci'nin verdiği ve doğrulamayı atlatan bir rol ya da doğrulama aşamasındaki üyelerin hâlâ görebildiği bir kanal. “**Düzelt**” düğmesi ilgili kanalları kapatır. [Captcha ekranının uyarılarına](../features/captcha.md#alerts) bakın.

## <BotIcon name="Key" />2. adım: kanal izinlerini kontrol edin {#permissions}

RaidProtect, `#doğrulama` kanalının ve `@Doğrulanmamış` rolünün izinlerini kendisi ayarlar. Bunları değiştirdiyseniz kontrol edin:

1. `#doğrulama` kanalına sağ tıklayın, ardından “**Kanalı Düzenle**”ye tıklayın.
2. “**İzinler**” sekmesini açın ve şunları kontrol edin:
   - `@everyone` kanalı görme iznine **sahip değil**;
   - `@Doğrulanmamış` **kanalı görüntüle** ve **mesaj geçmişini oku** izinlerine **sahip**;
   - `@Doğrulanmamış` mesaj **gönderemez**. Bu normaldir: doğrulama “**Doğrula**” düğmesiyle yapılır.

## <BotIcon name="ChannelText" />3. adım: varsayılan kanalları kontrol edin {#default-category}

1. adım olmadan elle düzeltmeyi tercih ediyorsanız:

1. **Sunucu Ayarları** > **Karşılama Süreci**'ni açın.
2. **Varsayılan Kanallar** bölümünde `#doğrulama` kanalını içeren kategorinin işaretli olduğunu kontrol edin.
3. İşaretli değilse işaretleyin ya da `#doğrulama` kanalını işaretli bir kategoriye taşıyın.
4. Değişiklikleri kaydedin.

![Karşılama kategorisi doğrulaması ekran görüntüsü](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />4. adım: RaidProtect'te doğrulamayı yeniden başlatın {#refresh-config}

<SettingsPath to={['Katılımlar', 'Captcha']} />

Bir bilgi kutusu hâlâ görünüyorsa “**Yenile**”ye tıklayın. Kutu kaybolduğunda captcha doğru çalışıyordur.

## <BotIcon name="User" />5. adım: başka bir hesapla test edin {#test-account}

1. Başka bir Discord hesabıyla sunucuya katılın.
2. `#doğrulama` kanalının katılırken görünür olduğunu kontrol edin.
3. “**Doğrula**”ya tıklayın, ardından bulmacayı çözün.
4. Hesabın artık diğer kanallara erişimi olduğunu kontrol edin.

## <BotIcon name="Warning" />Sık karşılaşılan sorunlar ve çözümler {#common-issues}

| Sorun | Çözüm |
|---------|----------|
| `#doğrulama` kanalı görünmez kalıyor | Captcha ekranında “**Şuraya taşı:** _kategori_”ye tıklayın ya da kanalı Karşılama Süreci'nde **işaretli bir kategoriye** koyun. |
| `@Doğrulanmamış` rolü yazamıyor | Bu normaldir: üye “**Doğrula**”ya tıklar. |
| Doğrulanmamış bir üye başka kanalları görüyor | Captcha ekranındaki sızıntı kutusunda “**Düzelt**”e tıklayın ve Karşılama Süreci'nin katılırken verdiği rolleri kaldırın. |
| Captcha bir değişiklikten sonra çalışmıyor | Captcha ekranında “**Yenile**”ye tıklayın. |

Diğer captcha sorunları için [aksaklıklara](./malfunctions.md#captcha) bakın.
