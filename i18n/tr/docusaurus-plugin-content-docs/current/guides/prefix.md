---
title: "Discord'da ön ekli komutlar"
sidebar_label: Mesaj komutları
description: "Bir Discord kanalına ?ban ya da ?mute yazın: RaidProtect'in ön ekli komutlarını etkinleştirin, ön eki seçin ve izinleri ayarlayın."
keywords: ["ünlem işareti", "slashsız komut", "eski komutlar", "prefix", "ön ek"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Slash komutunu doldurmak yerine bir kanala `?ban` yazmayı mı tercih ediyorsunuz? RaidProtect, Discord'da ön ekli komutları da kabul eder; ayarlarında bunlara **mesaj komutları** denir.

<Anchor id="disabled" />Varsayılan olarak devre dışıdır ve yalnızca slash (`/`) komutları çalışır. Bunlar bir ön ek olsa bile kullanılabilir kalır.

## <BotIcon name="Settings" />Ön eki seçme {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Genel**” sekmesinde, “**Mesaj komutları**” yanındaki “**Düzenle**” düğmesine tıklayın.
3. Listeden bir ön ek seçin (`?`, `!`, `>` veya `$`) ya da “**Özel ön ek**” alanına kendinizinkini yazın (en fazla üç karakter, listeye göre önceliklidir).
4. RaidProtect'in komutu içeren mesajı okur okumaz silmesini istiyorsanız “**Çağrıldığında silme**” kutusunu işaretleyin.

Mesaj komutlarını kapatmak için aynı listeden “**Devre dışı**”yı seçin.

<SettingsModal name="prefix" />

:::tip
Sunucunuzdaki başka bir botun kullandığı ön eki seçmeyin: komutları çakışır.
:::

## <BotIcon name="SupportsCommand" />Ön ekle kullanılabilen komutlar {#activated}

Tablo `?` ön ekini kullanır: yerine kendinizinkini yazın. [Yazım kuralları](../commands.mdx#prefix) (seçeneklerin sırası, süre, sebep) komut listesindedir.

| Komut | Diğer adlar |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Komut izinlerini uygulama {#permissions}

Discord'da **Sunucu Ayarları → Entegrasyonlar → RaidProtect**, her komuta rol, üye ya da kanal bazında izin vermenizi veya yasaklamanızı sağlar. Ancak Discord bu izinleri yalnızca slash komutlarına uygular.

RaidProtect'te bir seçenek bunları mesaj komutlarına ve “**Yaptırım uygula**” menüsündeki (bir üyeye sağ tık) yaptırımlara da yaygınlaştırır:

<SettingsPath to={['Genel', 'İzinler']} />

“**Düzenle**”ye tıklayın, ardından “**Entegrasyon izinlerini uygula**” kutusunu işaretleyin.

<SettingsModal name="permissions" />

`/ban` komutunu kullanma izni olan bir üye o zaman “**Yaptırım uygula**” menüsünden yasaklama yapabilir; `/ban` komutu kendisine yasaklanmış bir üye ise artık `?ban` komutunu kullanamaz. Seçenek varsayılan olarak devre dışıdır.

:::warning
Discord'un **Entegrasyonlar** menüsü yalnızca PC ve Web uygulamasında kullanılabilir, mobilde kullanılamaz.
:::

## Sık sorulan sorular {#faq}

### Discord'da ön ekli komut nasıl yazılır?

Ön eki, komutun adını, ardından seçenekleri adlarını yazmadan sırasıyla yazın. Örneğin `?warn @üye sunucunun 3. kuralını yine ihlal ettin`: üyeden sonra gelen her şey sebep olur.

### Slash komutu ile ön ekli komut arasındaki fark nedir?

Slash komutunda Discord her seçeneği bir arayüzde önerir: ezberlemeniz gereken bir şey yoktur. Ön ekli komut normal bir mesaja yazılır: sözdizimini bilmek gerekir, ama klavyede daha hızlıdır.

### RaidProtect'in tüm komutları ön ekle çalışır mı?

Hayır, yalnızca [yukarıdaki tablodakiler](#activated). `/sanctions`, `/modview`, `/snipe` ya da `/audit` gibi diğerleri yalnızca slash olarak kullanılır.
