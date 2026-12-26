---
title: "Discord kanalını kilitleme: /lock ve /unlock"
heading: "Bir kanalı veya kategoriyi kilitleme"
sidebar_label: Kanal kilitleme
description: "/lock ile bir Discord kanalını ya da kategorisini kilitleyin: seçtiğiniz süre boyunca veya /unlock'a kadar kimse yazamaz."
keywords: ["yazmayı engelleme", "kanal kilitleme", "kanal kapatma", "lock", "unlock", "sohbet kilitleme"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : şimdilik gizli */}

Kızışan bir tartışma, spam, görünür kalması gereken bir duyuru mu? `/lock` ile bir Discord kanalını kilitlersiniz: üyeler kanalı okumaya devam eder ama yazamaz. `/unlock` ile ya da seçtiğiniz süre sonunda kendiliğinden yeniden açılır.

<InBrief>

- <BotIcon name="Locking" />**Ne işe yarar:** ortalık sakinleşene kadar üyelerin bir kanala ya da kategoriye yazmasını engeller.
- <BotIcon name="Time" />**Varsayılan:** süre vermezseniz kanal `/unlock` kullanılana kadar kilitli kalır.
- <BotIcon name="SupportsCommand" />**Komutlar:** `/lock` ve `/unlock`

</InBrief>

## <BotIcon name="Locking" />Bir kanalı kilitleme {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect, `@everyone` rolünden kanalda ve alt başlıklarında mesaj gönderme iznini kaldırır.

- **`[#channel]`**: kanalın etiketi veya [kimliği](../guides/id.mdx). Kanal vermezseniz komutu kullandığınız kanalı kilitleriz.
- **`[duration]`**: kanalın kilidi bu sürenin ardından [kendiliğinden açılır](#lock-duration).
- **`[reason]`**: kanalın neden kilitlendiği (*sohbet temizliği*, *önemli duyuru*…).
- **`--silent`**: kanalda hiçbir şey duyurulmaz, onayı yalnızca siz alırsınız.

Komut metin, duyuru, ses, forum, medya, sahne kanallarını ve kategorileri kabul eder, alt başlıkları kabul etmez. Aynı kanal 10 dakikada yalnızca bir kez kilitlenebilir.

:::warning
`/lock` yalnızca `@everyone` rolüne etki eder. Herkesin sahip olduğu bir rolün bu kanalda yazmak için açık izni varsa, o rolün üyeleri konuşmaya devam eder: bu izni kaldırın.

Ekibinizin rolleri için ise bu izin yararlıdır: ekip bir `/lock` sırasında söz hakkını korur. [Denetim](./audit.md) bunu artık gereksiz olarak bildirmez.
:::

### Geçici kilitleme {#lock-duration}

`15m`, `1h` ya da `2d` gibi bir `[duration]` ekleyin; RaidProtect **kanalın kilidini otomatik olarak açar**. Bunu düşünmenize gerek kalmaz. Süre, bir yaptırımın en uzun süresini aşamaz.

### Bir kategoriyi kilitleme {#lock-category}

Kanal yerine bir kategori verin: görünür tüm kanalları (alt başlıklar hariç) tek seferde kilitlenir ve kategoride `/unlock` hepsinin kilidini birlikte açar.

Yazmaya zaten kapalı bir kanal (kurallar, duyurular) kilitlemede de kilit açmada da olduğu gibi bırakılır. Bir kategorinin geçici kilidi sona erdiğinde tek bir log satırı kategoriyi ve kilidi açılan kanal sayısını belirtir.

## <BotIcon name="Key" />Bir kanalın kilidini açma {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect, `@everyone` için mesaj gönderme izinlerini kilitlemeden önceki haline getirir. Bir `[reason]` verebilirsiniz (*tartışma yeniden açıldı*, *duyuru tamamlandı*…). `--silent` ile kanalda hiçbir şey duyurulmaz.

`/lock` ve `/unlock` [önekle de kullanılabilir](../guides/prefix.md). Kanalın izinlerini değiştirmek için RaidProtect'in “**Kanalları Yönet**” ve “**Rolleri Yönet**” izinlerine ihtiyacı vardır.

## <BotIcon name="Settings" />Kanal adında asma kilit gösterme {#config}

Bu seçenekle `/lock` kanalı `🔒-kanal-adi` olarak yeniden adlandırır ve `/unlock` asma kilidi kaldırır. Üyeleriniz kanalın durumunu doğrudan listede görür. Seçenek **varsayılan olarak devre dışıdır**.

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Araçlar**” sekmesini açın.
3. “**Salon kilidi**” yanındaki “**Etkinleştir**” (ya da “**Devre dışı bırak**”) düğmesine tıklayın.

<Settings start="home:utilities" />

Yeniden adlandırma “**Kanalları Yönet**” iznini gerektirir.

## Sık sorulan sorular {#faq}

### Discord'da bir kanal nasıl kilitlenir?

Kapatılacak kanalda `/lock` yazın ya da başka bir kanaldan `/lock #kanal` yazın. Siz `/unlock` yapana kadar üyeler orada yazamaz. “**Mesajları Yönet**” izni gerekir.

### Bir Discord kanalı geçici olarak nasıl kilitlenir?

Komuta bir süre ekleyin, örneğin `/lock #genel 1h`. RaidProtect süre sonunda kanalın kilidini kendiliğinden açar.

### Bulunduğunuz kanaldan başka bir kanal kilitlenebilir mi?

Evet, kanalı ilk argüman olarak belirtin: `/lock #genel 30m Baskın sürüyor`.

### Aynı anda birden fazla kanal nasıl kilitlenir?

Kanalları bir kategoride toplayın ve kategoriyi `/lock` ile kilitleyin: görünür tüm kanalları tek seferde kilitlenir. Bir saldırı sırasında tüm sunucuda söz hakkını kesmek için bunun yerine [DISCON](./discon.md) seviyesini 1'e alın.

### Kilitli bir kanalda neden bazı üyeler hâlâ yazabiliyor?

Kilitleme söz hakkını yalnızca `@everyone` rolünden kaldırır. Bu kanalda yazmak için açık izni olan bir rol bunu korur.

### Kilitli kanalların adına asma kilit nasıl eklenir?

`/settings` içinde Araçlar sekmesinde “Salon kilidi” seçeneğini etkinleştirin. Seçenek varsayılan olarak devre dışıdır.
