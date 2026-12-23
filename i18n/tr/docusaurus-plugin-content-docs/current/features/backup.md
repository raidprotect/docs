---
title: Yedekler
description: "RaidProtect ile Discord sunucunuzu yedekleyin (kanallar, roller, izinler, ayarlar, emojiler), bir raidden sonra geri yükleyin ve bir üyenin yaptığı değişiklikleri birkaç tıkla geri alın."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Bir raid, ele geçirilmiş bir yetkili hesabı ya da yanlış bir işlem mi? `/backup` ile sunucunuzu her şeyi elle yeniden yapmadan eski haline getirirsiniz.

| Durumunuz | Yapmanız gereken |
| --- | --- |
| Bir üye her şeyi bozdu ya da bir kanal yanlışlıkla silindi | [Geri dönün](#undo): yalnızca seçtiğiniz değişiklikler geri alınır. |
| Sunucunun tamamı etkilendi | [Bir yedeği geri yükleyin](#restore): sunucu belirli bir günün haline döner. |
| Büyük bir değişiklik hazırlıyorsunuz | Başlamadan önce [bir yedek oluşturun](#create). |

## ❓ Nasıl çalışır? {#working}

RaidProtect sizin için iki şeyi saklar:

- **Sunucunun 2 gün önceki hali**: bu, [otomatik yedektir](#automatic). Yedek, ilk `/backup` komutunuzla başlar.
- **O günden beri yapılan her değişiklik**, yapanın adı ve tarihiyle: [geri dönmeyi](#undo) mümkün kılan budur. Hiçbir şeyi etkinleştirmenize gerek yoktur.

Buna kendi yedeklerinizi ekleyebilirsiniz. RaidProtect hiçbir şeyi kendiliğinden geri yüklemez: bir **önizleme** nelerin değişeceğini gösterir ve siz onaylamadan hiçbir şey değişmez.

Her şey `/backup` içinde ya da `/settings` > Araçlar > Yedekler bölümünde yapılır. Denemek için düğmelere tıklayın:

<Settings start="backup" />

## 💾 Yedek oluşturun {#create}

1. `/backup` içinde “**Oluştur**” düğmesine tıklayın.
2. Ona bir ad verin, ardından gönderin.

Yedek, siz silene kadar saklanır. **1 yedek** hakkınız var, <PremiumTag /> ile **5**.

| Yedeklenenler | Yedeklenmeyenler |
| --- | --- |
| Kategoriler, kanallar ve izinleri | Mesajlar |
| Roller, izinleri ve sıraları | Üyeler ve rolleri |
| Sunucu ayarları | |
| Emojiler, çıkartmalar ve sesler | |

### Bir yedeğin ayrıntısı {#card}

Bir yedeğin içeriğini ve sunucuda o günden beri nelerin değiştiğini görmek için “**Aç**” düğmesine tıklayın. “**…**” menüsü yedeği yeniden adlandırmanızı ya da silmenizi sağlar.

## 🕒 Otomatik yedek {#automatic}

Sunucu başına bir tane vardır. Her gün ilerler; böylece hiç yedek oluşturmamış olsanız bile elinizde hep yakın tarihli bir hal bulunur.

**`/backup` komutunu şimdiden bir kez açın**: yedeği başlatan budur.

| | Premium olmadan | <PremiumTag /> |
| --- | --- | --- |
| Geri gidebileceğiniz süre | 2 gün | 30 gün |

- Yedek sınırınıza sayılmaz.
- RaidProtect bir raid sırasında sunucudan atılırsa, onu yeniden davet ettiğinizde yedeği bulursunuz. Bu yalnızca `/backup` daha önce bir kez açıldıysa geçerlidir.
- İlk kez bir raidden sonra açılsa bile, sunucunun son 2 gündeki (Premium ile 30 gün) değişikliklerden önceki halini gösterir.

<details>
<summary>Menü neden “Hazırlanıyor” yazıyor?</summary>

`/backup` ilk kez açıldıktan hemen sonra RaidProtect sunucunuzu okur. Birkaç saniye bekleyin, ardından menüyü yeniden açın.

</details>

## ⏪ Geri dönün {#undo}

Geri dönüş **yalnızca seçtiğiniz değişiklikleri** geri alır. Sunucunun geri kalanına dokunulmaz.

1. `/backup` içinde “**Otomatik yedek**” seçeneğini açın.
2. Gerekirse üyeye, döneme ya da türe göre filtreleyin, ardından “**Değişiklikleri gör**” düğmesine tıklayın.
3. Geri alınacak değişiklikleri işaretleyin. Bir filtre kullandıysanız bunlar zaten işaretlidir.
4. Nelerin değişeceğini kontrol etmek için “**Önizlemeyi gör**” düğmesine tıklayın.
5. “**Geri dön**” düğmesine tıklayın.

<Settings start="backupAuto" />

### Ele geçirilmiş bir hesaptan sonra {#undo-member}

1. **Üyenin izinlerini kaldırın ya da onu yasaklayın.** Aksi halde RaidProtect onarırken yeniden başlayabilir.
2. “**Üyeye göre filtrele**” menüsünde üyenin hesabını seçin.
3. “**Döneme göre filtrele**” menüsünde her şeyin ne zaman başladığını belirtin.

Üyenin o günden beri yaptığı her şey zaten işaretlidir: yalnızca önizlemeyi kontrol etmeniz kalır.

### Filtreler {#undo-filters}

Üç filtre birlikte kullanılabilir. Kesin bir dönem için “**Tarih seç…**” seçeneğine tıklayın ve `14/12 18:00` ya da `2026-12-14 18:00` yazın.

Bir geri dönüş **en fazla 500 değişikliği** geri alır. Fazlası için ikinci bir geri dönüş başlatın ya da [bir yedeği geri yükleyin](#restore).

### Nelerin geri alınabildiği {#undo-kinds}

| Geri alınır | Geri alınmaz |
| --- | --- |
| Oluşturulan, silinen ya da değiştirilen kanallar, kategoriler ve roller | Silinen mesajlar |
| Sunucu ayarları | Atılan ya da yasaklanan üyeler |
| Emojiler, çıkartmalar, sesler, webhook'lar ve etkinlikler | Çıkarılan botlar ve entegrasyonlar |
| Bir üyeye verilen ya da üyeden alınan roller, takma adlar | Silinen davetler, alt başlıklar ve AutoMod kuralları |
| Eklenen botlar, davetler, alt başlıklar ve AutoMod kuralları | |

:::warning
Yeniden oluşturulan bir kanal **mesajları olmadan** geri gelir. Yeniden oluşturulan bir webhook'un adresi değişir: eski adresi kullandığınız her yerde yenisiyle değiştirin.
:::

<details>
<summary>İşaretlediğim bir değişiklik önizlemede yok mu?</summary>

Önizleme, kaç değişikliğin dışarıda bırakıldığını ve nedenini belirtir:

- sunucu zaten eski halindedir;
- değiştirilen kanal ya da rol artık yoktur: onu geri getirmek için silinmesini de işaretleyin;
- rol, RaidProtect'in rolünün üzerindedir: RaidProtect'in rolünü yukarı taşıyın, ardından “**Yenile**” düğmesine tıklayın;
- geri almak için gereken bilgiler eksiktir.

</details>

<details>
<summary>Değişiklik listesi boş mu?</summary>

RaidProtect değişiklikleri Discord'un denetim kaydından okur: “**Denetim Kaydını Görüntüle**” iznine ihtiyacı vardır. [Logları](./logs.md) etkinleştirmeniz gerekmez.

</details>

## ♻️ Bir yedeği geri yükleyin {#restore}

1. `/backup` içinde bir yedeğin yanındaki “**Aç**” düğmesine, ardından “**Geri yükle**” düğmesine tıklayın.
2. Bir [mod](#modes) seçin.
3. Önizlemeyi okuyun, ardından onaylayın.

<Settings start="backupRestore" />

### Hangi modu seçmeli? {#modes}

| Mod | Eksik olanı yeniden oluşturur | Değişen şeyi eski haline getirir | Yeni olanı siler |
| --- | :---: | :---: | :---: |
| **Eksikleri yeniden oluştur** | ✅ | ❌ | ❌ |
| **Yeniden oluştur ve eski haline getir** | ✅ | ✅ | ❌ |
| **Sunucuyu değiştir** | ✅ | ✅ | ✅ |

Emin değilseniz “**Yeniden oluştur ve eski haline getir**” modunu tutun: hiçbir şey silinmez.

:::danger
“**Sunucuyu değiştir**” geri alınamaz. Silinen bir kanal mesajlarını kaybeder, silinen bir rol de üyelerinden alınır. Bu yüzden RaidProtect başlamadan önce sunucunun adını yeniden yazmanızı ister.
:::

### Yalnızca bir kısmını geri yükleyin {#partial}

Önizlemede “**Öğeler**” menüsü yalnızca belirli rolleri, kanalları ya da kategorileri seçmenizi sağlar. Sunucunun emojileri, çıkartmaları, sesleri ve görselleri yalnızca tam bir geri yüklemeyle geri gelir.

<details>
<summary>Önizleme bir öğenin geri yüklenemeyeceğini mi söylüyor?</summary>

| Engelleyen | Yapılacak |
| --- | --- |
| Rol, RaidProtect'in rolünün üzerinde | RaidProtect'in rolünü yukarı taşıyın, ardından “**Yenile**” düğmesine tıklayın. |
| Rol sizin rolünüzün üzerinde | Sunucu sahibinden ya da daha yukarıdaki bir üyeden isteyin. |
| RaidProtect'in geri verilecek izni yok | Bu izni RaidProtect'in rolüne verin. |
| Bir kanal “**İzinleri Yönet**” iznini ayarlıyor | RaidProtect'e “**Yönetici**” iznini verin: Discord bunu gerektirir. |
| Bir botun ya da boost'ların rolü | Yapılacak bir şey yok: yalnızca Discord yeniden oluşturabilir. |

RaidProtect kendi rollerini, ayrıca topluluk sunucusundaki kurallar ve güncellemeler kanalını asla silmez.

</details>

<details>
<summary>Önizleme tehlikeli izinlerden mi söz ediyor?</summary>

Bir rol hassas izinler alacak, hatta bazen **sunucunun tüm üyeleri** (@everyone) alacak. Bu izinlerin nereden geldiğini biliyorsanız devam edin.

</details>

<details>
<summary>Bir emoji ya da görsel geri gelmedi mi?</summary>

RaidProtect görselleri kopyalamaz. Discord özgün dosyayı sakladığı sürece görseller geri gelir. Aksi halde sonuç bunu belirtir.

</details>

## ⏳ İşlem sırasında {#progress}

RaidProtect değişiklikleri tek tek yapar. Mesajı kapatabilirsiniz: her şey sürer ve özet [RaidProtect loglarına](./moderation.mdx#logs) gelir. İşlemi iptal de edebilirsiniz, ancak yapılanlar yapılmış kalır.

<details>
<summary>İşlem neden hemen başlamıyor?</summary>

Sunucu başına aynı anda yalnızca bir işlem çalışır ve tüm sunucular ortak bir kuyruğu paylaşır. Bir saat içinde çok fazla değişiklik yapmış bir sunucu da biraz bekler: ekran başlama saatini verir ve her şey sizsiz başlar. [Premium](/tr/premium) sunucular öne geçer ve daha hızlı ilerler.

</details>

<details>
<summary>Sonuçta başarısız olanlar mı var?</summary>

Sonuç, her başarısızlığın nedenini verir. Engelleyen şeyi düzeltin, ardından önizlemeyi yeniden başlatın: yalnızca yapılacak kalanları gösterir.

</details>

### RaidProtect ayarlarınız takip eder {#rewire}

Silinip yeniden oluşturulan bir log kanalı ya da jail rolü mü var? RaidProtect, hiçbir ayar yapmanız gerekmeden yenisini kullanır. Tek istisna: [captcha](./captcha.md) kanalı kaybolmuşsa `/settings` içinde captcha'yı yeniden etkinleştirin.

## 🔐 Kimler geri yükleyebilir? {#access}

Varsayılan olarak yalnızca **sunucu sahibi** bir yedeği geri yükleyebilir, geri dönüş yapabilir ya da silebilir. `/backup` > “**Kim geri yükleyebilir**” bölümünden tüm yöneticilere izin verebilir.

Yöneticiler her zaman bir yedek oluşturabilir ve değişiklik listesini görebilir.

:::warning
Ele geçirilmiş bir yönetici hesabı sunucunun tamamını değiştirebilir. Geri yüklemeyi yalnızca her yöneticiye güveniyorsanız açın.
:::

## 📜 Geçmiş {#history}

`/backup` içindeki “**Geçmiş**” düğmesi son 10 geri yüklemeyi ve geri dönüşü gösterir: kim yaptı, ne zaman ve sonuç. [Sunucu logları](./logs.md) ayrıca oluşturulan ya da silinen her yedeği not eder.
