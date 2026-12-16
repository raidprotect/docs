---
title: Dil
description: "RaidProtect'in dilini topluluğunuza uyacak şekilde değiştirin: bot Discord'un tüm dillerini konuşur ya da sunucunuzun dilini takip eder."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect, botun kullandığı dili seçmenize olanak tanır; böylece Discord topluluğunuza en iyi şekilde uyum sağlar.

**Herkese açık mesajlar:** yapılandırılan dil, RaidProtect'in sunucunuzda gönderdiği herkese açık mesajlara (loglar, captcha, bildirimler vb.) uygulanır.

**Geçici mesajlar:** özel veya geçici mesajlar, botla etkileşime giren kullanıcının dilinde görüntülenmeye devam eder.

## 🌐 Desteklenen dillerin listesi {#supported}

- **Fransızca**
- **İngilizce**
- **İspanyolca**
- **Almanca**
- **Brezilya Portekizcesi**
- **İtalyanca**
- **Türkçe**
- **Vietnamca**
- **Endonezce**
- **Çekçe**
- **Danca**
- **Hırvatça**
- **Litvanca**
- **Macarca**
- **Felemenkçe**
- **Norveççe**
- **Lehçe**
- **Romence**
- **Fince**
- **İsveççe**
- **Japonca**
- **Basitleştirilmiş Çince**
- **Geleneksel Çince**
- **Korece**
- **Rusça**
- **Ukraynaca**
- **Bulgarca**
- **Yunanca**
- **Hintçe**
- **Tayca**

Bunlar Discord'un tüm dilleridir: İngiliz İngilizcesini veya Latin Amerika İspanyolcasını kullanan bir üye İngilizce veya İspanyolca yanıt alır.

## ⚙️ Botun dilini değiştirme {#change}

1. [`/settings` komutunu](./setup.md#settings) çalıştırın.
2. “**Genel**” sekmesinde, “**Dil**” yanındaki “**Düzenle**” düğmesine tıklayın.
3. İstediğiniz dili seçin, ardından onaylayın. Latin alfabesini kullanan diller ilk listede, diğerleri (Japonca, Çince, Korece, Rusça, Ukraynaca, Bulgarca, Yunanca, Hintçe, Tayca) ikinci listede, “**Diğer diller**” altında yer alır.

<SettingsModal name="lang" />

Değişiklik anında uygulanır ve sunucunun loglarında görünür.

### Sunucunun dilini takip etme {#follow}

İlk seçenek olan “**Sunucunun dilini takip et**”, Discord'un Topluluk ayarlarında tanımlanan ana dili kullanır. Bu, varsayılan ayardır.

:::info
RaidProtect'in dil desteği sürekli gelişiyor! Botta görmek istediğiniz dilleri [önerin](https://suggestions.raidprotect.bot) ya da önerilen dillere [oy verin](https://suggestions.raidprotect.bot); böylece eklenmelerini sağlayabilirsiniz.
:::
