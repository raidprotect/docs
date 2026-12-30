---
title: "Discord etiket rolü: etiketinizi taşıyanları ödüllendirin"
heading: "Etiket Rolü: etiketinizi taşıyanları ödüllendirme"
sidebar_label: Etiket Rolü
description: "Discord sunucunuzun etiketini taşıyan üyelere otomatik rol verin, etiketi uzun süre koruyanlara da ek roller tanımlayın."
keywords: ["sunucu etiketi", "sunucu tagı", "tag alma", "tag rol", "ödül"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Discord profilinde [sunucunuzun etiketini](https://support.discord.com/hc/tr/articles/31444248479639-Sunucu-Etiketleri) gösteren bir üye topluluğunuzu temsil eder. RaidProtect'in **Etiket Rolü** buna karşılık ona otomatik olarak bir rol verir. Böylece en sadık üyelerinize teşekkür eder, diğerlerini de [aynısını yapmaya teşvik edersiniz](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Ne işe yarar:** sunucunun etiketini taşıyan üyelere rol verir, etiketi kaldıranlardan geri alır.
- <BotIcon name="Settings" />**Nereden ayarlanır:** `/tagrole` ya da <SettingsPath to={['Araçlar', 'Etiket Rolü']} />

</InBrief>

## <BotIcon name="TagWhite" />Etiket Rolü nasıl çalışır? {#working}

Bir üye sunucunun etiketini Discord profiline eklediğinde RaidProtect ona seçtiğiniz rolü verir. Etiketi kaldırırsa rol de geri alınır.

Değişikliği, üyenin profili bir sonraki güncellendiğinde görürüz: takma ad, avatar, banner, roller, etiket… Ayarınızdan önce de etiketi taşıyan bir üye bu nedenle rolü profilini bir sonraki değiştirişinde alır.

Sunucunuzda Discord'un Etiket özelliği henüz yoksa ya da etkin değilse Etiket Rolünün hiçbir etkisi olmaz.

## <BotIcon name="Settings" />Etiket Rolünü ayarlama {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Araçlar**” sekmesini açın.
3. “**Etiket Rolü**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Seçiciyle mevcut bir rol seçin ya da “**Benim için bir tane oluştur**”a tıklayın: hiçbir izni olmayan bir `Tag` rolü oluştururuz.

Etiket Rolünü devre dışı bırakmak için “**Sıfırla**”ya tıklayın. Her yapılandırma değişikliği sunucu loglarınıza yazılır.

<Settings start="tagrole" />

### /tagrole komutu {#command}

<Command name="/tagrole" />

Etiket Rolünün yapılandırma ekranını `/settings` üzerinden geçmeden doğrudan açar.

### Reddedilen roller {#refused-roles}

Etiket Rolü herhangi bir üyeye otomatik olarak verilir: bu nedenle sorun çıkarabilecek rolleri reddederiz.

- **RaidProtect tarafından zaten kullanılan bir rol**: jail rolü, mute rolü, captcha doğrulama rolü veya otomatik rol.
- Bir uygulama veya sunucu boost'u tarafından **yönetilen bir rol**: Discord bunun elle verilmesini yasaklar. Bunun yerine normal bir rol oluşturun.
- **RaidProtect'in rolünün üstüne yerleştirilmiş bir rol**: **Sunucu Ayarları > Roller** içinde RaidProtect'in rolünü üste sürükleyin.
- **En yüksek rolünüzün üstüne yerleştirilmiş bir rol** (sunucu sahibi hariç).
- **[Hassas izinleri](/learn/discord-permissions) olan bir rol**: Yönetici, Yasakla, At, Sunucuyu Yönet, Kanalları, Mesajları, Rolleri, Webhook'ları, İfadeleri, Etkinlikleri ya da Alt Başlıkları Yönet. Hatanın altındaki “**Bu izinleri kaldır**” düğmesi bunları sizin yerinize kaldırır.

### Uyarı kutuları {#warnings}

Yapılandırma ekranı, Etiket Rolü çalışamadığında sizi uyarır:

- **Eksik izin**: RaidProtect'in “**Rolleri Yönet**” iznine ihtiyacı vardır. `/settings` komutunun Araçlar sekmesinde “**Etiket Rolü**” yanında da bir ⚠️ uyarısı görüntülenir.
- **Sunucu etiketi etkin değil**: sunucunuz [Sunucu Etiketi](https://support.discord.com/hc/tr/articles/31444248479639-Sunucu-Etiketleri) özelliğini etkinleştirmemiş, bu nedenle Etiket Rolünün şimdilik hiçbir etkisi yok.

Düzelttikten sonra yeniden kontrol etmek için “**Yenile**”ye tıklayın.

### Etiket Rolü askıya alındığında {#suspended}

RaidProtect etiketin rolünü artık veremiyorsa (“**Rolleri Yönet**” izni kaldırılmış, rol onunkinin üstüne yerleştirilmiş ya da bir moderasyon izni almış), Etiket Rolü askıya alınır. Ayarı korunur, ekran ve loglarınız nedenini söyler, sorun düzeltilince kendiliğinden devam eder. Rol silinmişse başka bir tane seçin.

## <BotIcon name="TrendingUp" />Kademeler {#tiers}

Kademeler, sunucunun etiketini koruyan üyeleri ödüllendirir: seçtiğiniz bir takma süresinin ardından başka roller alırlar.

Ayarlamak için `/tagrole` komutunu kullanın (veya `/settings` içinden Etiket Rolünü açın), ardından “**Kademeler**” satırını açın.

- **Etiket rolü**: ilk kademe, üye etiketi gösterdiği anda verilir.
- **Sonraki kademeler**: seçiciden bir rol ekleyin, ardından “**Takma sürelerini düzenle**” ile takma süresini seçin. `0`, üye etiketi gösterir göstermez rolü verir. Aksi halde `m` (dakika), `h` (saat), `d` (gün), `w` (hafta), `mo` (ay) ya da `y` (yıl) birimleriyle bir süre yazın, en fazla 1 yıl (örnekler: `1h`, `7d`, `1mo`). Kademesini silmek için rolü seçiciden kaldırın.
- **Kademeler birikir veya yer değiştirir**: üye ulaştığı her kademeyi korur ya da yalnızca en yükseğini. Etiket rolü her iki durumda da taşınır.
- **Tolerans süresi**: üye etiketi bu süre dolmadan geri takarsa rollerini ve kıdemini korur. Aksi halde tüm kademe rollerini kaybeder ve sıfırdan başlar. Seçenekler: yok, 30 saniye, 1, 5, 15 ya da 30 dakika, 1 saat.
- **Kademe duyurusu** <PremiumTag />: bir üye bir kademeyi geçtiğinde seçtiğiniz kanalda onu etiketleyen bir mesaj. Mesaj `{user.mention}`, `{role.mention}` ya da `{duration}` gibi değişkenlerle kişiselleştirilir.

| | Ücretsiz | <PremiumTag /> |
|---|---|---|
| Kademeler, etiket rolüne ek olarak | 1 | 4 |
| Tolerans süresi | 1 dakikaya kadar | 1 saate kadar |
| Kademe duyurusu | Hayır | Evet |

Ücretsiz sınırın ötesindeki kademeler, sunucu Premium'u kaybederse saklanır ama Premium geri gelene kadar uygulanmaz: ekran ilgili kademeyi belirtir.

Silinen bir kademe, onu zaten almış üyelerde kalır: gerekirse rolü Discord'dan kaldırın.

Kademeleri etkinleştirdiğiniz anda zaten etiket rolüne sahip olan bir üye **30 gün ödünç kıdem** alır: 30 gündür etiketi taşıyor sayılır.

Ekran, bir kademe rolü verilemediğinde de sizi uyarır: Discord'da **silinmiş** rol (o kademeyi silin), bir uygulama ya da sunucu boost'u tarafından **yönetilen** rol, **RaidProtect'in rolünün üstündeki** rol ya da eksik “**Rolleri Yönet**” izni.

### Üyenin kıdemi {#seniority}

Kıdem, RaidProtect'in üyeyi etiketle gördüğü andan itibaren sayılır. Sunucudan ayrılan bir üye kıdemini kaybeder.

“**Üyenin kıdemi**” düğmesi bu kıdemi elle ayarlar: üyeyi ve etiketi ne zamandır gösterdiğini seçin (`0` onu şimdiden yeniden başlatır). Üye ulaştığı kıdemin kademelerini alır, diğerlerini kaybeder. Üyenin sunucunun etiketini göstermesi gerekir.

## Sık sorulan sorular {#faq}

### Discord sunucumun etiketini taşıyan üyelere nasıl rol verilir?

`/tagrole` komutunu kullanın, ardından mevcut bir rol seçin ya da “**Benim için bir tane oluştur**”a tıklayın. RaidProtect bu rolü sunucunun etiketini gösteren her üyeye verir, etiketi kaldıranlardan geri alır.

### Bir üye etiketi kaldırırsa ne olur?

Rolü kaybeder. Bir tolerans süresiyle, etiketi süre dolmadan geri takarsa rollerini ve kıdemini korur. Aksi halde sıfırdan başlar.

### Etiket Rolü ücretsiz mi?

Evet, etiket rolüne ek olarak 1 kademe ve en fazla 1 dakika tolerans süresiyle. [Premium](/premium) 4 kademe ve 1 saate çıkarır, ayrıca kademe duyurusunu bir kanalda ekler.

### Etiketi olan bir üye rolü neden henüz almadı?

Etiketi, üyenin profilinin bir sonraki güncellenişinde algılarız. Hiçbir şeyi değiştirmediği sürece (takma ad, avatar, roller, etiket…) rol verilmez. Gerekirse destek ekibi tam bir senkronizasyon başlatabilir.

### Rolüm neden reddedildi?

Etiket Rolü, RaidProtect'in zaten kullandığı bir rol, bir uygulama tarafından yönetilen rol, RaidProtect'in ya da sizin rolünüzün üstündeki bir rol veya hassas izinleri olan bir rol olamaz. Hatanın altındaki “**Bu izinleri kaldır**” düğmesi bunları rolden sizin yerinize kaldırır: **Rolleri Yönet** iznine ve bu rolden daha yüksek bir role sahip olmanız gerekir; sahip olmadığınız bir izni de kaldıramazsınız. RaidProtect'in de bu rolü düzenleyebilmesi gerekir.

### Etiket Rolünün kademeleri nasıl çalışır?

Etiketin rolü ilk kademedir. Sonraki her rol, sizin seçtiğiniz, en fazla 1 yıllık bir etiket taşıma süresinden sonra verilir. Bir üye etiketi kaldırıp ek süre bitmeden geri takarsa rollerini ve kıdemini korur; aksi halde sıfırdan başlar. Ücretsiz sunucularda etiket rolüne ek olarak 1 kademe ve en fazla 1 dakika ek süre, Premium sunucularda 4 kademe ve 1 saat vardır. Bkz. [Kademeler](#tiers).

### Etiket Rolünü kim yapılandırabilir?

`/settings` üzerinden yöneticiler ve `/tagrole` komutuyla “Rolleri Yönet” iznine sahip üyeler.
