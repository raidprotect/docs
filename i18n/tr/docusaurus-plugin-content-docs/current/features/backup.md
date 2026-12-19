---
title: Yedekler
description: "RaidProtect yedekleri Discord sunucunuzun yapısını (kanallar, roller, izinler, ayarlar, emojiler) dondurur ve bir raidden ya da bir hatadan sonra birkaç tıkla geri yükler."
---

Bir **yedek**, sunucunuzun yapısını belli bir anda dondurur: kategoriler, kanallar, roller, kanal izinleri, sunucu ayarları, emojiler, çıkartmalar ve sesler. Bir raidden, ele geçirilmiş bir yetkili hesabından ya da yanlış bir işlemden sonra yedeği Discord'dan geri yüklersiniz: RaidProtect eksik olanı yeniden oluşturur ya da tüm sunucuyu eski haline getirir.

## ⚙️ Yedekleri açın {#open}

1. `/backup` komutunu çalıştırın ya da [`/settings` komutunu](../setup.md#settings) ve ardından “**Araçlar**” sekmesini açın.
2. `/settings` içinde “**Yedekler**” yanındaki “**Yapılandır**” düğmesine tıklayın.

Menü sunucunun yedeklerini listeler: her biri için adı, tarihi, kanal ve rol sayısı, kimliği (`b_4J3` gibi) ve onu oluşturan kişi. Sunucu o günden beri değiştiyse bir yedeğin adının ardından bir simge gelir. Menü ayrıca [kimlerin geri yükleyebileceğini](#access) ve [geri yükleme geçmişini](#history) gösterir.

Bir yedeği oluşturmak ve yeniden adlandırmak için “**Yönetici**” izni gerekir. Silmek ise onu [geri yükleyebilenlere](#access) ayrılmıştır.

## 💾 Yedek oluşturun {#create}

1. `/backup` içinde “**Oluştur**” düğmesine tıklayın.
2. Ona bir ad verin ya da “Yedek” adını almasını istiyorsanız alanı boş bırakın: tarihi her zaman yanında görünür.

Bir yedek, siz silene kadar saklanır.

**Sınırlar:** Premium olmadan 1 yedek, [Premium](/tr/premium) ile 5 yedek. Sınıra ulaşınca, başka bir yedek oluşturmak için bir yedeği silin.

| Yedekte saklananlar | Saklanmayanlar |
| --- | --- |
| Kategoriler ve kanallar, izinleriyle (overrides) birlikte | Mesajlar |
| Roller, izinleri ve sıralarıyla birlikte | Üyeler ve rolleri |
| Sunucu ayarları (ad, bildirimler, sistem kanalları…) | Sunucunun sahipliği |
| Emojiler, çıkartmalar ve sesler | Discord'un artık saklamadığı dosyalar |

RaidProtect görselleri kopyalamaz: bir emoji, çıkartma, ses ya da sunucu simgesi, Discord asıl dosyasını sakladığı sürece geri gelir. Aksi halde geri yükleme sonucu bunu belirtir.

## 🔎 Bir yedeğin ayrıntısı {#card}

Bir yedeğin tarihini, onu oluşturan kişiyi ve içeriğini (kategoriler, kanallar, roller) görmek için yanındaki “**Aç**” düğmesine tıklayın.

“**Bu yedekten beri**” bölümü, o günden beri sunucuda neyin değiştiğini sayar: oluşturulan, silinen ya da değiştirilen kanallar ve roller, değiştirilen sunucu ayarları, değişen kanal ya da rol sıralaması, değiştirilen emojiler, çıkartmalar ve sesler.

Üç düğme var:

- “**Geri yükle**” [geri yükleme önizlemesini](#restore) “**Yeniden oluştur ve eski haline getir**” modunda açar. Geri yükleyemeyen bir üye nedenini yedeğin üstünde görür ve düğme gri olur.
- “**Yeniden adlandır**” adını değiştirir.
- “**Sil**” onaydan sonra yedeği kaldırır. Silinen bir yedek geri getirilemez. Bu düğme yalnızca geri yükleyebilenlerde vardır.

## ♻️ Bir yedeği geri yükleyin {#restore}

Geri yükleme her zaman bir **önizleme** ile başlar: RaidProtect sunucuyu yedekle karşılaştırır ve hiçbir şeyi değiştirmeden yapacaklarını listeler.

### Üç mod {#modes}

Modu önizlemedeki “**Mod**” menüsünden seçin:

| Mod | RaidProtect ne yapar |
| --- | --- |
| **Eksik olanı yeniden oluştur** | Silinen kategorileri, kanalları, rolleri, emojileri, çıkartmaları ve sesleri yeniden oluşturur. Hiçbir şey silinmez ya da yeniden adlandırılmaz: yedekten sonra oluşturulanlar korunur. |
| **Yeniden oluştur ve eski haline getir** | Eksik olanı yeniden oluşturur ve var olanı yedekteki haline getirir: adlar, izinler, kanalların ve rollerin sırası, sunucu ayarları. Hiçbir şey silinmez. |
| **Sunucuyu değiştir** | Sunucuyu yedeğe eşitler: eksik olanı yeniden oluşturur, değiştirilenleri eski haline getirir, sonradan oluşturulanları siler ve kanalların ile rollerin sırasını geri getirir. Sunucunun simgesi, afişi ve görselleri de geri gelir. |

Sunucuyu değiştirmek için sunucunun adını yeniden yazın, ardından “**Onayla**” düğmesine ya da vazgeçmek için “**Sunucuyu olduğu gibi bırak**” düğmesine tıklayın.

:::danger
Bir değiştirme geri alınamaz. Silinen bir kanal mesajlarını kaybeder, silinen bir rol de üyelerinden alınır.
:::

### Yalnızca bir kısmını geri yükleyin {#partial}

Önizlemede “**Öğeler**” menüsü, geri yüklemeyi seçtiğiniz rollerle, kanallarla ve kategorilerle sınırlar. Bir kanal kategorisini de beraberinde getirir. Sunucunun geri kalanına dokunulmaz.

Emojiler, çıkartmalar, sesler ve sunucu görselleri yalnızca tam bir geri yüklemeyle geri gelir.

### Önizlemenin bildirdikleri {#blocked}

Herhangi bir şeyi başlatmadan önce önizleme, nelerin yapılamayacağını söyler:

- RaidProtect'in rolünün üstündeki bir rol yeniden oluşturulamaz, değiştirilemez ya da silinemez. RaidProtect'in rolünü yükseltin, ardından “**Yenile**” düğmesine tıklayın;
- en yüksek rolünüzün üstündeki bir rol sizin tarafınızdan yeniden oluşturulamaz, değiştirilemez ya da silinemez. Bunu sunucu sahibi ya da daha yukarıda yer alan bir üye yapabilir;
- RaidProtect'in rolleri mevcut izinlerini korur ve hiçbir zaman silinmez;
- bir botun, bir entegrasyonun ya da boostların rolü yeniden oluşturulamaz: onu yalnızca Discord oluşturur;
- bir topluluk sunucusu kurallar kanalını ve güncellemeler kanalını her zaman korur;
- RaidProtect kendisinde olmayan bir izni veremez ve kendisinde olmayan bir izni geri alamaz;
- kanallar izinlerinde (overrides) “**İzinleri Yönet**” iznini ayarlıyorsa RaidProtect'in “**Yönetici**” iznine ihtiyacı vardır: Discord bunu yalnızca bir yöneticiye izin verir. Bu izni Sunucu Ayarları > Roller bölümünden RaidProtect'in rolüne verin, ardından önizlemeyi yeniden başlatın.

Önizleme ayrıca yeniden oluşturulan ya da değiştirilen bir rol tehlikeli izinler alacaksa, özellikle de bu izinleri **sunucunun tüm üyeleri** (@everyone) alıyorsa uyarır. Yalnızca bu izinlerin nereden geldiğini biliyorsanız devam edin.

Ayrıca yeniden oluşturulan bir kanalın boş olacağını ve yeniden oluşturulanları hangi RaidProtect ayarlarının izleyeceğini de söyler.

### RaidProtect ayarları takip eder {#rewire}

RaidProtect'in kullandığı bir kanal ya da rol yeniden oluşturulduğunda, onu hedefleyen ayar yeniden oluşturulan sürüme geçer: [yaptırımların](./sanctions.mdx) jail rolü ya da mute rolü, [logların](./logs.md) kanalları, [captcha](./captcha.md) kanalı ve rolü, [anti-spam](./anti-spam.mdx) ile [automod](./automod.md) tarafından yok sayılan roller ve kanallar, ve diğerleri. Sonuç kaç ayarın takip ettiğini söyler.

Captcha kanalı silinmişse captcha kapanmıştır: `/settings` içinden yeniden açın.

### Geri yükleme sırasında {#progress}

RaidProtect saniyede yaklaşık bir değişiklik yapar, adım adım: roller, kategoriler ve kanallar, kanal izinleri, sıralama, sunucu ayarları, ardından emojiler, çıkartmalar ve sesler. Mesajı kapatsanız bile geri yükleme devam eder. Özet mesajda (en fazla 14 dakika içinde) ve [RaidProtect loglarının](./moderation.mdx#logs) kanalında, yapılanların ayrıntısıyla birlikte yer alır: yeniden oluşturulan, eski haline getirilen ya da silinen roller ve kanallar, geri getirilen sıralama…

- “**Geri yüklemeyi iptal et**” onu durdurur. Önceden yapılanlar olduğu gibi kalır.
- Sunucu başına aynı anda tek bir geri yükleme.
- Geri yüklemeler ortak bir kuyruktan geçer ve Premium sunucular öne geçer.
- Premium olmadan 10 dakikada bir geri yükleme. [Premium](/tr/premium) ile bekleme yok.

Discord art arda birkaç değişikliği reddederse (örneğin RaidProtect'ten bir izin alınmışsa), geri yükleme durur. Sonuç hataları ve nedenlerini listeler: engelleyen şeyi düzeltin, ardından kalanları bulmak için önizlemeyi yeniden başlatın.

## 🔐 Kimler geri yükleyebilir {#access}

Bir geri yükleme kanalları ve rolleri yeniden oluşturur, değiştirir ya da siler. Varsayılan olarak yalnızca **sunucu sahibi** bir geri yükleme başlatabilir.

Sahip, `/backup` içinde “**Kimler geri yükleyebilir**” bölümünden bunu yöneticilere açabilir:

| Seçenek | Kim geri yükler |
| --- | --- |
| **Yalnızca sahip** | Sahipten başka kimse. Varsayılan ayar budur. |
| **Yöneticiler** | Sahip ve sunucunun tüm yöneticileri. |

:::warning
Ele geçirilmiş bir yönetici hesabı sunucuyu bir yedekle değiştirebilir. Geri yüklemeyi yalnızca güvendiğiniz yöneticilere açın.
:::

Bir yedeği geri yükleyebilenler, onu silebilecek tek kişilerdir.

## 📜 Geri yükleme geçmişi {#history}

`/backup` içindeki “**Geçmiş**” düğmesi sunucunun son 10 geri yüklemesini en yeniden en eskiye doğru gösterir: kullanılan yedek ve mod, yapılan değişiklik ve hata sayısı, onu başlatan kişi ve ne zaman.

Her geri yüklemenin bir kimliği vardır (`r_8KQ2ZD` gibi). Bu kimlik, Discord'un denetim kaydındaki değişikliklerin nedeninde yer alır.

[Sunucu logları](./logs.md) oluşturulan ya da silinen her yedeği kaydeder. Geri yüklemeler [RaidProtect loglarının](./moderation.mdx#logs) kanalına gider.
