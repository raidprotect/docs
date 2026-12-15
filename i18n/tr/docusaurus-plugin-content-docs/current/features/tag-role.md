---
title: Etiket Rolü
description: "RaidProtect'in Etiket Rolü, Discord sunucunuzun etiketini taşıyan üyelere otomatik olarak bir rol verir ve katılımlarını ödüllendirir."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Etiket Rolü, [sunucunuzun etiketini](https://support.discord.com/hc/tr/articles/31444248479639-Sunucu-Etiketleri) Discord profillerine ekleyen üyelere otomatik olarak bir rol vermeyi sağlar. Bu üyelere bir rol vererek katılımlarını değerli kılar ve sunucunuzu aktif olarak temsil etmeye teşvik edersiniz. Topluluğunuzun en sadık elçilerini ödüllendirirken ortak kimliği güçlendirmenin basit ama etkili bir yoludur.

## ❓ Etiket Rolü nasıl çalışır {#working}

İşleyiş basittir. Bir üye sunucu etiketini Discord profiline eklediği anda RaidProtect ona otomatik olarak belirli bir rol verir.
Üye etiketi kaldırırsa rol de ondan alınır.

Değişikliği, üyenin profilinin bir sonraki güncellenişinde (takma ad, avatar, banner, roller, etiket…) algılarız.

:::info
Etiket etkin değilse veya sunucunuzda henüz bu özellik yoksa Etiket Rolünün hiçbir etkisi olmaz.
:::

## 🎖️ Etiket Rolünün yapılandırması {#config}

Yapılandırma birkaç tıkta yapılır:
1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Araçlar**” sekmesini açın.
3. “**Etiket Rolü**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Seçiciyle mevcut bir rol seçin ya da “**Benim için bir tane oluştur**”a tıklayın: hiçbir izni olmayan bir `Tag` rolü oluştururuz.
5. “**Sıfırla**” düğmesine tıklayarak Etiket Rolünü istediğiniz zaman devre dışı bırakabilirsiniz.

Etiket Rolünün yapılandırmasındaki her değişiklik sunucu loglarınıza yazılır.

<Settings start="tagrole" />

:::tip
Üyeleriniz rolü bir sonraki profil değişikliklerinde (Takma ad, Avatar, Banner, Roller, Etiket…) alır.
:::

### /tagrole komutu {#command}

Şu komutu kullanın: ```/tagrole```

`/settings` üzerinden geçmeden doğrudan Etiket Rolünün yapılandırma ekranını açar. “**Rolleri Yönet**” iznine sahip üyelere ayrılmıştır.

### Kademeler <span className="badge-premium">Premium</span> {#tiers}

Kademeler ücretsiz olarak azaltılmış sınırlarla sunulur; [Premium](/tr/premium) bunları genişletir ([Sınırlar](#tiers-limits) bölümüne bakın).

Yapılandırma ekranında (`/tagrole` veya `/settings` › **Araçlar**), “**Kademeler**” satırı sadakati ödüllendirmenizi sağlar: bir üye etiketi ne kadar uzun süre taşırsa o kadar çok rol kazanır.

- **Kademe 1**: etiketin rolü. Taşıma süresi “**Taşıma sürelerini düzenle**” ile ayarlanır; böylece bir üyenin etiketi birkaç saniyeliğine takıp rolü alıp ayrılması önlenir.
- **Sonraki kademeler**: “**Sonraki kademeler**” seçicisine roller ekleyin, ardından her birinin taşıma süresini seçin. Bir kademeyi silmek için rolü seçiciden kaldırın.
- **Taşıma süresi**: `0`, üye etiketi gösterdiği anda rolü verir. Aksi halde `m` (dakika), `h` (saat), `d` (gün), `w` (hafta), `mo` (ay) veya `y` (yıl) birimleriyle bir süre yazın, en fazla 1 yıl (örnekler: `1h`, `7d`, `1mo`).

Üye etiketi kaldırdığında tüm kademe rolleri ondan alınır.

#### Ek süre {#tiers-grace}

Ek süre, etiketi yanlışlıkla kaldıran bir üyeye pay bırakır. Etiketi **sürenin sonundan önce** geri takarsa rollerini ve kıdemini korur. Aksi halde tüm kademe rollerini kaybeder ve sıfırdan başlar.

Olası seçenekler: Yok, 30 saniye, 1, 5, 15 veya 30 dakika, 1 saat.

#### Sınırlar {#tiers-limits}

| | Ücretsiz | Premium |
|---|---|---|
| Kademe rolleri (etiketin rolü dahil) | 2 | 5 |
| Ek süre | En fazla 1 dakika | En fazla 1 saat |

Premium olmadan, sınırın ötesinde ayarlar korunur ama uygulanmaz: ilgili kademe ekranda belirtilir ve Premium ile yeniden etkinleşir.

#### Etiketi zaten taşıyan üyeler {#tiers-backfill}

Kademeleri etkinleştirdiğiniz anda etiketin rolüne zaten sahip olan bir üye **30 gün ödünç kıdem** alır: etiketi 30 gündür taşıyor sayılır.

#### Uyarılar {#tiers-warnings}

Ekran, bir kademe rolü verilemediğinde sizi engeli belirterek uyarır:

- rol Discord'da **silinmiş** (bu kademeyi silin);
- rol bir uygulama veya sunucu boost'u tarafından **yönetiliyor**;
- rol **RaidProtect'in rolünün üstünde**;
- RaidProtect'te “**Rolleri Yönet**” izni eksik.

### Reddedilen roller {#refused-roles}

Etiket Rolü herhangi bir üyeye otomatik olarak verilir: bu nedenle sorun çıkarabilecek rolleri reddederiz.

- **RaidProtect tarafından zaten kullanılan bir rol**: jail rolü, mute rolü, captcha doğrulama rolü veya otomatik rol.
- Bir uygulama veya sunucu boost'u tarafından **yönetilen bir rol**: Discord bunun elle verilmesini yasaklar. Bunun yerine normal bir rol oluşturun.
- **RaidProtect'in rolünün üstüne yerleştirilmiş bir rol**: **Sunucu Ayarları > Roller** içinde RaidProtect'in rolünü üste sürükleyin.
- **En yüksek rolünüzün üstüne yerleştirilmiş bir rol** (sunucu sahibi hariç).
- **Hassas izinleri olan bir rol**: Yönetici, Yasakla, At, Sunucuyu Yönet, kanalları, mesajları, rolleri, webhook'ları, ifadeleri, etkinlikleri veya alt başlıkları yönetme.

### Uyarı kutuları {#warnings}

Yapılandırma ekranı, Etiket Rolü çalışamadığında sizi uyarır:

- **Eksik izin**: RaidProtect'in “**Rolleri Yönet**” iznine ihtiyacı vardır. `/settings` komutunun Araçlar sekmesinde “**Etiket Rolü**” yanında da bir ⚠️ uyarısı görüntülenir.
- **Sunucu etiketi etkin değil**: sunucunuz [Sunucu Etiketi](https://support.discord.com/hc/tr/articles/31444248479639-Sunucu-Etiketleri) özelliğini etkinleştirmemiş, bu nedenle Etiket Rolünün şimdilik hiçbir etkisi yok.

Düzelttikten sonra yeniden kontrol etmek için “**Yenile**”ye tıklayın.

## 🪜 Kademeler {#tiers}

Kademeler, sunucu etiketini taşımaya devam eden üyeleri ödüllendirir: sizin seçtiğiniz bir taşıma süresinden sonra başka roller alırlar.

Ayarlamak için `/tagrole` komutunu kullanın (veya `/settings` içinden Etiket Rolünü açın), ardından “**Kademeler**” satırını açın.

- **Etiket rolü**: ilk kademe, üye etiketi gösterir göstermez verilir.
- **Sonraki kademeler**: seçiciye bir rol ekleyin, ardından taşıma süresini seçin (`0`, `1h`, `7d`, `1mo`…, 1 yıla kadar). Kademesini silmek için rolü seçiciden kaldırın.
- **Biriken veya yer değiştiren kademeler**: üye ulaştığı her kademeyi korur, ya da yalnızca en yükseğini. Etiket rolü her iki durumda da korunur.
- **Tolerans süresi**: üye etiketi bu süre dolmadan geri takarsa rollerini ve kıdemini korur. Aksi halde tüm kademe rollerini kaybeder ve sıfırdan başlar.
- <span className="badge-premium">Premium</span> **Kademe duyurusu**: seçtiğiniz kanalda, üye bir kademeye ulaştığında onu etiketleyen bir mesaj. Mesaj `{user.mention}`, `{role.mention}` veya `{duration}` gibi değişkenlerle kişiselleştirilir.

| | Ücretsiz | Premium |
|---|---|---|
| Kademeler, etiket rolüne ek olarak | 1 | 4 |
| Tolerans süresi | 1 dakikaya kadar | 1 saate kadar |
| Kademe duyurusu | ❌ | ✅ |

Ücretsiz sınırı aşan kademeler, sunucu Premium'u kaybederse korunur, ancak Premium geri gelene kadar uygulanmaz.

### Üyenin kıdemi {#seniority}

Kıdem, RaidProtect'in üyeyi etiketle gördüğü andan itibaren sayılır. Sunucudan ayrılan bir üye kıdemini kaybeder.

“**Üyenin kıdemi**” butonu bu kıdemi elle ayarlar: üyeyi ve etiketi ne kadar süredir gösterdiğini seçin (`0` kıdemi şimdiden yeniden başlatır). Üye, bu kıdemin ulaştığı kademeleri alır ve diğerlerini kaybeder. Üyenin sunucu etiketini göstermesi gerekir.

:::info
RaidProtect etiket rolünü artık veremezse (“**Rolleri Yönet**” izni kaldırılmış, rol kendisininkinin üstüne yerleştirilmiş veya bir moderasyon izni almış), Etiket Rolü askıya alınır: ayarı korunur, ekran ve loglarınız nedenini söyler ve sorun giderildiğinde kendiliğinden devam eder. Rol silindiyse başka bir rol seçin. Silinen bir kademe, onu zaten almış üyelerde kalır: gerekirse rolü Discord'dan kaldırın.
:::

## Sık sorulan sorular {#faq}

### Etiketi olan bir üye rolü neden henüz almadı?

Etiketi, üyenin profilinin bir sonraki güncellenişinde algılarız. Hiçbir şeyi değiştirmediği sürece (takma ad, avatar, roller, etiket…) rol verilmez. Gerekirse destek ekibi tam bir senkronizasyon başlatabilir.

### Rolüm neden reddedildi?

Etiket Rolü, RaidProtect tarafından zaten kullanılan bir rol, bir uygulama tarafından yönetilen bir rol, RaidProtect'in veya sizin üstünüzde yer alan bir rol ya da hassas izinleri olan bir rol olamaz. Hatanın altındaki “**Bu izinleri kaldır**” düğmesi, bu izinleri rolden sizin yerinize kaldırır: **Rolleri Yönet** izni ve bu rolden daha yüksek bir rol gerekir, ayrıca kendinizde olmayan bir izni kaldıramazsınız. RaidProtect'in da bu rolü düzenleyebilmesi gerekir.

### Etiket Rolünün kademeleri nasıl çalışır?

Etiketin rolü ilk kademedir. Sonraki her rol, sizin seçtiğiniz, en fazla 1 yıllık bir etiket taşıma süresinden sonra verilir. Bir üye etiketi kaldırıp ek süre bitmeden geri takarsa rollerini ve kıdemini korur; aksi halde sıfırdan başlar. Ücretsiz sunucularda en fazla 2 kademe rolü ve 1 dakika ek süre, Premium sunucularda 5 rol ve 1 saat vardır. Bkz. [Kademeler](#tiers).

### Etiket Rolünü kim yapılandırabilir?

`/settings` üzerinden yöneticiler ve `/tagrole` komutuyla “Rolleri Yönet” iznine sahip üyeler.
