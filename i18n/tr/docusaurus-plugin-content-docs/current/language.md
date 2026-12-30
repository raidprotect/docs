---
title: "RaidProtect'in dilini değiştirme"
sidebar_label: Dil
description: "RaidProtect'in dilini Discord sunucunuzda değiştirin: Türkçe dahil 30 dil ya da sunucunuzun dilini otomatik takip etme."
keywords: ["çeviri", "ingilizce", "fransızca", "dil değiştirme", "Türkçe yapma"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect, Discord'un desteklediği tüm dilleri konuşur. Üyelerinizin herkese açık mesajlarında hangi dili göreceğini siz seçersiniz ya da botun sunucunuzun dilini takip etmesine izin verirsiniz.

- **Herkese açık mesajlar** (loglar, captcha, bildirimler…): sunucu için seçilen dilde görünür.
- **Özel veya geçici mesajlar**: botu kullanan kişinin dilinde görünür; kişi bu dili [kendisi seçebilir](#me).

## <BotIcon name="Settings" />Botun dilini değiştirme {#change}

1. [`/settings` komutunu](./setup.md#settings) çalıştırın.
2. “**Genel**” sekmesinde, “**Dil**” yanındaki “**Düzenle**” düğmesine tıklayın.
3. İstediğiniz dili seçin, ardından onaylayın. Latin alfabesini kullanan diller ilk listede, diğerleri “**Diğer diller**” adlı ikinci listededir.

<SettingsModal name="lang" />

Değişiklik anında uygulanır ve sunucunun loglarında görünür.

### Sunucunun dilini takip etme {#follow}

İlk seçenek olan “**Sunucunun dilini takip et**”, Discord'un Topluluk ayarlarında tanımlanan ana dili kullanır. Bu, varsayılan ayardır.

## <BotIcon name="User" />Yanıtlarınızın dilini seçme {#me}

<Command name="/me" />

Varsayılan olarak RaidProtect size Discord uygulamanızın dilinde yanıt verir. Değiştirmek için `/me` yazın ve listeden bir dil seçin. Seçtiğiniz dil tüm sunuculardaki yanıtlarınız için geçerlidir ve diğer üyeleri etkilemez.

Başlangıç ayarına dönmek için “**Discord'un dilini kullan**” seçeneğini seçin.

## <BotIcon name="Language" />Desteklenen diller {#supported}

| Liste | Diller |
|---|---|
| **Latin alfabesi** | Fransızca, İngilizce, İspanyolca, Almanca, Brezilya Portekizcesi, İtalyanca, Türkçe, Vietnamca, Endonezce, Çekçe, Danca, Hırvatça, Litvanca, Macarca, Felemenkçe, Norveççe, Lehçe, Rumence, Fince, İsveççe |
| “**Diğer diller**” | Japonca, Basitleştirilmiş Çince, Geleneksel Çince, Korece, Rusça, Ukraynaca, Bulgarca, Yunanca, Hintçe, Tayca |

İngiliz İngilizcesi ya da Latin Amerika İspanyolcası kullanan bir üye İngilizce ya da İspanyolca alır.

Bir dil mi eksik? [Önerin veya oy verin](https://suggestions.raidprotect.bot), zaten önerilmiş olanlar için.

## Sık sorulan sorular {#faq}

### RaidProtect'i Türkçe nasıl yaparım?

`/settings` içinde “**Genel**” sekmesinde “**Dil**” yanındaki “**Düzenle**”ye tıklayın, ardından Türkçeyi seçin. Dili kurulum sırasında `/setup` ile de seçebilirsiniz.

### Bot neden bana sunucunun dilinden farklı bir dilde yanıt veriyor?

Özel veya geçici yanıtlar sunucunun değil, botu kullanan kişinin dilinde görünür. Yalnızca herkese açık mesajlar `/settings` içinde seçilen dili takip eder. Kendi dilinizi seçmek için [`/me`](#me) yazın.
