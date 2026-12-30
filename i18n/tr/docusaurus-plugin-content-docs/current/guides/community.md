---
title: "Discord sunucusunda topluluğu etkinleştirme"
sidebar_label: Topluluğu etkinleştirme
description: "Discord sunucunuzda topluluğu dört adımda etkinleştirin ve RaidProtect'in DM kapatma ile davet kilidi özelliklerini açın."
keywords: ["topluluk sunucusu", "topluluk açma", "topluluk özelliği", "community sunucu"]
---

Topluluk, sunucunuzda ek güvenlik ayarlarını açan bir Discord modudur. RaidProtect'in bazı korumaları buna dayanır. Bu rehber nasıl etkinleştireceğinizi gösterir.

Topluluk şunlar için gereklidir:
- [DM Kapatma](../features/dm-lock.mdx);
- [baskın modu](../features/raid-mode.md) ve [Join lock](../features/join-lock.mdx), **yalnızca** baskın sırasındaki eylem “**Davetleri kilitle**” ise (varsayılan ayar).

[Captcha](../features/captcha.md) ve baskın modunun diğer eylemleri (“**Gelenleri at**”, “**Captcha'ya gönder**”, “**Baskın boyunca captcha dondurulur**”) topluluk olmadan çalışır.

## <BotIcon name="ServerOwner" />Başlamadan önce {#requirement}

Discord sunucusunda yönetici olmanız gerekir.

## <BotIcon name="Succeed" />Topluluğu etkinleştirme {#steps}

1. **Sunucu ayarlarınızı açın.** Sol üstteki sunucu adına, ardından “**Sunucu Ayarları**”na tıklayın.

2. Kenar çubuğunda **“Topluluğu Etkinleştir” sekmesini açın**, ardından “**Başlayın**”a tıklayın. Sekmenin adı “**Topluluğa Genel Bakış**” ise topluluk zaten etkindir: yapmanız gereken bir şey yok.

   ![Discord topluluğunu etkinleştirme ekran görüntüsü](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Discord'un sihirbazını izleyin**:
   - tüm üyeler için e-posta doğrulamasını etkinleştirin;
   - müstehcen içerik filtresini etkinleştirin;
   - bir kurallar kanalı ve bir duyurular kanalı seçin;
   - topluluk sunucuları kullanım kurallarını kabul edin.

4. **“Kurulumu Tamamla”ya tıklayın.** “Topluluk” rozeti sunucunuzda görünür.

## <BotIcon name="Settings" />RaidProtect korumalarını etkinleştirme {#use}

Topluluk etkin mi? Şimdi buna ihtiyaç duyan korumaları [`/settings` komutuyla](../setup.md#settings) ayarlayın:

- **[DM Kapatma](../features/dm-lock.mdx)**: <SettingsPath to={['Koruma', 'DM Kapatma']} />, “**Düzenle**” düğmesi.
- **[Baskın modu](../features/raid-mode.md#config)**: <SettingsPath to={['Katılımlar', 'Otomatik RaidMode']} />, “**Yapılandır**” düğmesi.

Bir bilgi kutusu sizden topluluğu etkinleştirmenizi istiyorsa “**Yenile**”ye tıklayın: topluluk etkinleştirildiğinde kutu kaybolur.

## Sık sorulan sorular {#faq}

### Topluluğu etkinleştirmek Discord sunucusunu herkese açık yapar mı?

Hayır. Discord bunu etkinleştirme sayfasında belirtir: topluluk, sunucunuzu Sunucu Keşfi aramalarında görünür kılmaz.

### Topluluğu etkinleştirmeden RaidProtect kullanılabilir mi?

Evet. [Captcha](../features/captcha.md) onsuz çalışır, [baskın modu](../features/raid-mode.md#action) da “**Davetleri kilitle**” dışında bir eylem seçerseniz çalışır. [DM Kapatma](../features/dm-lock.mdx) ise her zaman topluluk gerektirir.
