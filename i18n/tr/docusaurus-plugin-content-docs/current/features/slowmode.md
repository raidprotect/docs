---
title: "Discord otomatik yavaş mod: kanalı yavaşlat"
heading: "Önleyici yavaş mod: kontrolden çıkan kanalı yavaşlatma"
sidebar_label: Önleyici yavaş mod
description: "Önleyici yavaş mod, Discord kanallarınızın yavaş modunu kendiliğinden ayarlar: mesajlar çok hızlı aktığında yükselir, sakinleşince düşer."
keywords: ["yavaş mod", "yavaşlatma", "slowmode", "çok fazla mesaj", "hızlı akan sohbet"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Bir duyuru, bir yayın, yeni üye akını ya da bir [baskının](/learn/discord-raid) başlangıcı: kanal okunamayacak kadar hızlı akar. RaidProtect **önleyici yavaş mod**, Discord kanallarınızın [yavaş modunu](./moderation.mdx#slowmode) otomatik ayarlar: kanal karıştığında yükselir, sakinleşince düşer. Moderatörlerinizin onu elle ayarlamasına gerek kalmaz.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Ne işe yarar:** çok mesaj geldiğinde kanalı okunabilir tutar, kimseyi cezalandırmaz.
- <BotIcon name="Filter" />**Varsayılan:** dakikada 30 mesaj, yavaş mod 0 saniye ile 2 dakika arasında.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Koruma', 'Önleyici yavaş mod']} />

</InBrief>

## <BotIcon name="Time" />Önleyici yavaş mod nasıl çalışır? {#working}

Sabit bir yavaş mod, kanal sakinken herkesi rahatsız eder ve kanal karıştığında yetmeyebilir. Bu yüzden RaidProtect onu gerçekte gönderilen mesaj sayısına uyarlar.

1. **Bir hız belirlersiniz.** Düzenlenen her kanal için dakikada kaç mesaj alabileceğini seçersiniz (varsayılan 30).
2. **Yavaş mod yükselir.** Kanal bu hızı aştığı anda, aynı üyenin iki mesajı arasındaki süreyi hemen artırırız.
3. **Yeniden düşer.** Kanal sakinleşince yavaş mod yavaş yavaş en düşük değere döner.

Yavaş mod her zaman kanal için belirlediğiniz **minimum yavaş mod** ile **maksimum yavaş mod** arasında kalır. Discord denetim kaydında her değişiklik “Otomatik yavaş mod” sebebini taşır.

## <BotIcon name="Settings" />Önleyici yavaş modu ayarlama {#config}

### Düzenlenen bir kanal ekleme {#add}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Koruma**” sekmesini açın.
3. “**Önleyici yavaş mod**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Boş bir yuvanın yanındaki “**Ekle**”ye tıklayın.
5. Kanalı seçin: metin, duyuru, ses veya sahne kanalı.

<Settings start="slowmode" />

Sunucu başına **6 kanal** düzenleyebilirsiniz. Bir ses kanalında yavaş mod, yerleşik metin kanalına uygulanır.

:::warning Gerekli izin
RaidProtect'in düzenlenen her kanalda `Kanalları Yönet` iznine sahip olması gerekir.
:::

### Bir kanalı ayarlama {#channel}

<SettingsPath to={['Koruma', 'Önleyici yavaş mod']} />

Kanalın yanındaki “**Düzenle**”ye tıklayın, ardından “**Mesaj hızı**”, “**Minimum yavaş mod**” ve “**Maksimum yavaş mod**”u seçin.

<Settings start="slowmodeChannel" />

| Ayar | Önerilen değerler | Varsayılan |
|---|---|---|
| **Mesaj hızı** | dakikada 5 ila 120 mesaj | dakikada 30 mesaj |
| **Minimum yavaş mod** | 0 ila 10 saniye | 0 saniye (minimum yok) |
| **Maksimum yavaş mod** | 5 saniye ila 10 dakika | 2 dakika |

Listede olmayan bir değer için “**Özelleştir**”e tıklayın ve kendi değerlerinizi girin (örneğin dakikada `40` mesaj, minimum `0s`, maksimum `2m 30s`). Yavaş mod, Discord'un sınırı olan 6 saati aşamaz.

<SettingsModal name="slowmodeCustom" />

Bir kanalın ekranından ayrıca şunları yapabilirsiniz:

- sağ üstteki anahtarla **düzenlemeyi durdurun veya yeniden başlatın**. Durdurmak kanalın yavaş modunu 0'a getirir;
- “**Düzenlenen tüm kanallara uygula**” ile bu ayarları tüm düzenlenen kanallarınıza **kopyalayın**;
- “**Sil**” ile **yuvayı boşaltın**.

## <BotIcon name="ChannelText" />/slowmode ile yavaş modu elle ayarlama {#manual}

Bir moderatör düzenlenen bir kanalda [`/slowmode` komutunu](./moderation.mdx#slowmode) kullanırsa değeri uygulanır ve o kanal için **otomatik düzenleme devre dışı kalır**. Bir mesaj bunu belirtir. Yeniden başlatmak için `/settings` içindeki kanal ekranından yeniden etkinleştirin.

## Sık sorulan sorular {#faq}

### Discord'da otomatik yavaş mod nasıl açılır?

[Premium](/premium) bir sunucuyla `/settings` açın, “**Koruma**” sekmesine, ardından “**Önleyici yavaş mod**”a gidin ve [bir kanal ekleyin](#add). RaidProtect sonra yavaş modu dakikadaki mesaj sayısına göre ayarlar.

### Önleyici yavaş mod ücretsiz mi?

Hayır, [Premium](/premium) sunuculara özeldir. Bir kanalın yavaş modunu elle ayarlayan [`/slowmode` komutu](./moderation.mdx#slowmode) bundan etkilenmez.

### Discord'da yavaş modun en fazla süresi nedir?

İki mesaj arasında 6 saat: Discord'un sınırı budur. Önleyici yavaş modla her kanalın maksimumunu seçersiniz, varsayılan 2 dakikadır.

### Önleyici yavaş mod ile anti-spam arasındaki fark nedir?

[Anti-spam](./anti-spam.mdx), spam yapan üyelere yaptırım uygular. Önleyici yavaş mod kimseye yaptırım uygulamaz: genel akış hızı çok yükseldiğinde okunabilir bir tartışmayı korumak için bütün bir kanalı yavaşlatır.

### Kaç kanal düzenlenebilir?

Sunucu başına en fazla 6 kanal; her birinin kendi mesaj hızı, minimumu ve maksimumu vardır.

### Yavaş modu elle ayarlarsam ne olur?

`/slowmode` komutu değerinizi uygular ve o kanalın otomatik düzenlemesini devre dışı bırakır. `/settings` içindeki “**Koruma**” sekmesinden, “**Önleyici yavaş mod**” altından yeniden etkinleştirebilirsiniz.
