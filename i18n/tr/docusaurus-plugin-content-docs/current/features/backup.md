---
title: "Discord sunucu yedeği: oluşturma ve geri yükleme"
heading: "Yedekler: sorun sonrası sunucunuzu geri yükleme"
sidebar_label: Yedekler
description: "RaidProtect ile Discord sunucunuzu yedekleyin, bir raidden sonra geri yükleyin ve bir üyenin değişikliklerini birkaç tıkla geri alın."
keywords: ["yedek", "backup", "geri yükleme", "silinen kanalı geri getirme", "kanallar silindi", "nuke", "sunucu patlatma", "hain yetkili", "sunucu kopyalama"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Bir raid, [ele geçirilmiş bir ekip hesabı](/learn/hacked-account) ya da yanlış bir hamle mi? RaidProtect yedeğiyle Discord sunucunuzu her şeyi elle yeniden kurmadan eski haline getirirsiniz.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Ne işe yarar:** bir raid ya da hatadan sonra kanallarınızı, rollerinizi ve izinlerini geri getirmek.
- <BotIcon name="Time" />**Varsayılan:** otomatik bir yedek 2 güne kadar geri dönmenizi sağlar. İlk `/backup` komutunuzla başlar.
- <BotIcon name="Settings" />**Nerede bulunur:** `/backup` veya <SettingsPath to={['Araçlar', 'Yedekler']} />

</InBrief>

| Durumunuz | Yapmanız gereken |
| --- | --- |
| Bir üye [her şeyi bozdu](/learn/discord-nuke) ya da bir kanal yanlışlıkla silindi | [Geri alma](#undo): yalnızca seçtiğiniz değişiklikler geri alınır. |
| Sunucunun tamamı etkilendi | [Yedeği geri yükleme](#restore): sunucu belirli bir günün durumuna döner. |
| Büyük bir değişiklik hazırlıyorsunuz | Başlamadan önce [bir yedek oluşturun](#create). |

## <BotIcon name="Info" />Nasıl çalışır? {#working}

RaidProtect sizin için iki şeyi saklar:

- 2 gün öncesine ait **sunucunun durumu**: bu, [otomatik yedektir](#automatic). İlk `/backup` komutunuzla başlar.
- **O günden beri yapılan her değişiklik**, yapan kişi ve tarihiyle: [geri almayı](#undo) mümkün kılan budur. Etkinleştirilecek bir şey yok.

Buna kendi yedeklerinizi de ekleyebilirsiniz. RaidProtect kendi başına hiçbir şeyi geri yüklemez: bir **önizleme** nelerin değişeceğini gösterir ve siz onaylamadan hiçbir şey değişmez.

<Command name="/backup" />

Her şey bu komutta olur. Denemek için düğmelere tıklayın:

<Settings start="backup" />

## <BotIcon name="Backup" />Yedek oluşturma {#create}

1. `/backup` içinde “**Oluştur**” düğmesine tıklayın.
2. Ona bir ad verin, ardından gönderin.

Siz silene kadar saklanır. **1 yedek** hakkınız var, <PremiumTag /> ile **5**.

| Yedeklenenler | Yedeklenmeyenler |
| --- | --- |
| Kategoriler, kanallar ve izinleri | Mesajlar |
| Roller, izinleri ve sıraları | Üyeler ve rolleri |
| Sunucu ayarları | |
| Emojiler, çıkartmalar ve sesler | |

### Bir yedeğin ayrıntısı {#card}

Bir yedeğin içeriğini ve sunucuda o günden beri nelerin değiştiğini görmek için “**Aç**” düğmesine tıklayın. “**…**” menüsü yedeği yeniden adlandırmanızı ya da silmenizi sağlar.

## <BotIcon name="Time" />Otomatik yedek {#automatic}

Sunucu başına bir tane vardır. Her gün ilerler; böylece hiç yedek oluşturmamış olsanız bile elinizde hep yakın tarihli bir hal bulunur.

**Şimdi `/backup` komutunu bir kez açın**: yedeği başlatan budur.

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

## <BotIcon name="Rollback" />Geri alma {#undo}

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

O günden beri yaptığı her şey zaten işaretlidir: yalnızca önizlemeyi kontrol etmeniz kalır.

### Filtreler {#undo-filters}

Üç filtre birlikte kullanılabilir. Belirli bir dönem için “**Tarih seç…**” düğmesine tıklayın ve örneğin `14/12 18:00` ya da `2026-12-14 18:00` yazın.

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
Yeniden oluşturulan bir kanal **mesajları olmadan** döner. Yeniden oluşturulan bir [webhook'un](/learn/discord-webhook) adresi değişir: eskisini kullandığınız her yerde yenisiyle değiştirin.
:::

<details>
<summary>İşaretlediğim bir değişiklik önizlemede yok mu?</summary>

Önizleme, kaç değişikliğin dışarıda bırakıldığını ve nedenini söyler:

- sunucu zaten eskisi gibi;
- değiştirilen kanal ya da rol artık yok: geri getirmek için silinmesini de işaretleyin;
- rol RaidProtect'in rolünün üzerinde: RaidProtect'in rolünü yukarı taşıyın, ardından “**Yenile**” düğmesine tıklayın;
- geri almak için gereken bilgiler eksiktir.

</details>

<details>
<summary>Değişiklik listesi boş mu?</summary>

RaidProtect değişiklikleri Discord'un eylem günlüğünden okur: “**Denetim Günlüğünü Görüntüle**” iznine ihtiyacı vardır. [Logları](./logs.md) etkinleştirmeniz gerekmez.

</details>

## <BotIcon name="Refresh" />Yedeği geri yükleme {#restore}

1. `/backup` içinde bir yedeğin yanındaki “**Aç**” düğmesine, ardından “**Geri yükle**” düğmesine tıklayın.
2. Bir [mod](#modes) seçin.
3. Önizlemeyi okuyun, ardından onaylayın.

<Settings start="backupRestore" />

### Hangi modu seçmeli? {#modes}

| Mod | Eksik olanı yeniden oluşturur | Değişen şeyi eski haline getirir | Yeni olanı siler |
| --- | :---: | :---: | :---: |
| **Eksik olanı yeniden oluştur** | Evet | Hayır | Hayır |
| **Yeniden oluştur ve eski haline getir** | Evet | Evet | Hayır |
| **Sunucuyu değiştir** | Evet | Evet | Evet |

Emin değilseniz “**Yeniden oluştur ve eski haline getir**” seçeneğini tutun: hiçbir şey silinmez.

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
| Bir botun ya da boostların rolü | Yapılacak bir şey yok: yalnızca Discord yeniden oluşturabilir. |

RaidProtect kendi rollerini, ayrıca topluluk sunucusundaki kurallar ve güncellemeler kanalını asla silmez.

</details>

<details>
<summary>Önizleme tehlikeli izinlerden mi söz ediyor?</summary>

Bir rol hassas izinler alacak, hatta bazen **sunucunun tüm üyeleri** (`@everyone`) alacak. Bu izinlerin nereden geldiğini biliyorsanız devam edin.

</details>

<details>
<summary>Bir emoji ya da görsel geri gelmedi mi?</summary>

RaidProtect görselleri kopyalamaz. Discord özgün dosyayı sakladığı sürece görseller geri gelir. Aksi halde sonuç bunu belirtir.

</details>

## <BotIcon name="Activity" />İşlem sırasında {#progress}

RaidProtect değişiklikleri tek tek yapar. Mesajı kapatabilirsiniz: her şey devam eder ve özet [RaidProtect loglarına](./moderation.mdx#logs) gelir. İptal de edebilirsiniz, ancak yapılanlar olduğu gibi kalır.

<details>
<summary>İşlem neden hemen başlamıyor?</summary>

Sunucu başına aynı anda yalnızca bir işlem çalışır ve tüm sunucular arasında ortak bir sıra vardır. Bir saatte çok değişiklik yapmış bir sunucu da biraz bekler: ekran başlangıç saatini verir ve her şey siz olmadan başlar. [Premium](/premium) sunucular öne geçer ve daha hızlı ilerler.

</details>

<details>
<summary>Sonuçta başarısız olanlar mı var?</summary>

Sonuç, her hatanın nedenini verir. Engelleyeni düzeltin, ardından önizlemeyi yeniden başlatın: yalnızca yapılacak kalanı gösterir.

</details>

### RaidProtect ayarlarınız takip eder {#rewire}

Bir log kanalı ya da jail rolü silinip yeniden mi oluşturuldu? RaidProtect yeni sürümü kullanır, ayarlanacak bir şey yoktur. Tek istisna: [captcha](./captcha.md) kanalı kaybolmuşsa captcha'yı `/settings` içinden yeniden etkinleştirin.

## <BotIcon name="Key" />Kimler geri yükleyebilir? {#access}

Varsayılan olarak yalnızca **sunucu sahibi** bir yedeği geri yükleyebilir, geri dönüş yapabilir ya da silebilir. `/backup` > “**Kim geri yükleyebilir**” bölümünden tüm yöneticilere izin verebilir.

Yöneticiler her zaman bir yedek oluşturabilir ve değişiklik listesini görebilir.

:::warning
Ele geçirilmiş bir yönetici hesabı sunucunun tamamını değiştirebilir. Geri yüklemeyi yalnızca her yöneticiye güveniyorsanız açın.
:::

## <BotIcon name="AuditLogs" />Geçmiş {#history}

`/backup` komutundaki “**Geçmiş**” düğmesi son 10 geri yüklemeyi ve geri almayı gösterir: kim, ne zaman ve sonucu. [Sunucu logları](./logs.md) da oluşturulan ya da silinen her yedeği kaydeder.

## Sık sorulan sorular {#faq}

### Silinen bir Discord kanalı nasıl geri getirilir?

`/backup` yazın ve “**Otomatik yedek**” öğesini açın. “**Değişiklikleri gör**” düğmesine tıklayın, kanalın silinmesini işaretleyin, önizlemeyi kontrol edin, ardından “**Geri dön**” düğmesine tıklayın. Kanal izinleriyle birlikte yeniden oluşturulur, ancak mesajları olmadan. 2 güne, [Premium](/premium) ile 30 güne kadar geri dönebilirsiniz. Varsayılan olarak bunu [yalnızca sunucu sahibi](#access) yapabilir.

### Silinen bir Discord kanalının mesajları geri getirilebilir mi?

Hayır. Bir yedek kanalları, rolleri, izinleri ve sunucu ayarlarını içerir, mesajları asla. Yeniden oluşturulan kanal boş döner.

### Discord sunucusunun yedeği nasıl alınır?

`/backup` yazın, “**Oluştur**” düğmesine tıklayın, yedeğe bir ad verin ve gönderin. Siz silene kadar saklanır. Ayrıca `/backup` komutunu bir kez açtığınız andan itibaren RaidProtect otomatik bir yedeği her gün günceller.

### Bir ekip hesabı ele geçirilirse ne yapmalı?

Önce üyenin izinlerini alın ya da onu yasaklayın. Ardından `/backup` içinde “**Otomatik yedek**” öğesini açın ve değişiklikleri o üyeye göre filtreleyin: sunucunun geri kalanına dokunmadan [yaptığı her şeyi geri alabilirsiniz](#undo-member).

### Sunucu yedeği ücretsiz mi?

Evet. Otomatik yedeğe ek olarak (2 güne kadar geri gider) kendi oluşturduğunuz 1 yedek hakkınız var. [Premium](/premium) ile 5 yedeğe ve 30 güne çıkarsınız, işlemleriniz de sırada öne geçer.
