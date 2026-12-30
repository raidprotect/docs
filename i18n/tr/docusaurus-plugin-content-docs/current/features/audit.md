---
title: "Discord sunucu güvenlik denetimi: /audit ile kontrol"
heading: "Güvenlik denetimi: sunucunuzdaki açıkları bulun"
sidebar_label: Güvenlik denetimi
description: "/audit ile Discord sunucunuzun güvenliğini kontrol edin: 100 üzerinden puan, açıkların listesi ve çoğunu düzelten bir düğme."
keywords: ["güvenli sunucu", "güvenlik kontrolü", "tehlikeli yetkiler", "güvenlik açığı", "sunucu analizi"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

`@everyone` üzerindeki fazladan bir izin ya da [korunmayan bir yönetici rolü](/learn/least-privilege) bir Discord sunucusunu tehlikeye atmaya yeter ve bu açıklar kolayca gözden kaçar. RaidProtect **güvenlik denetimi** sunucunuzun yapılandırmasını inceler, açıkları listeler ve çoğunu tek tıkla düzeltmenizi sağlar.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Ne işe yarar:** sunucunuzdaki tehlikeli ayarları bulur ve düzeltir.
- <BotIcon name="TrendingUp" />**Sonuç:** 100 üzerinden bir puan ve S'den E'ye bir not.
- <BotIcon name="SupportsCommand" />**Komut:** `/audit`

</InBrief>

## <BotIcon name="Search" />Güvenlik denetimini başlatma {#working}

<Command name="/audit" />

Raporu yalnızca siz görürsünüz (geçici yanıt). RaidProtect sunucunuza **100 üzerinden genel bir puan**, bir not (**S**'den **E**'ye) ve bir değerlendirme verir:

| Puan | Değerlendirme |
|---|---|
| 90 ve üzeri | **Mükemmel** |
| 70 ve üzeri | **İyi** |
| 40 ve üzeri | **Geliştirilmeli** |
| 40'ın altı | **Kritik** |

Rapor, her biri kendi puanına sahip üç kategoriye ayrılır: **Sunucu yapılandırması**, **Roller** ve **Kanallar**.

- “**Ayrıntılar**” bir kategorideki her denetimin sonucunu gösterir.
- “**Geri**” rapora döner.
- “**Yenile**” değişikliklerinizden sonra analizi yeniden başlatır.

### Yapılan denetimler {#checks}

**Bilgilendirici** denetimler raporda görünür ama puanı etkilemez.

| Kategori | Puana sayılanlar | Bilgilendirici olanlar |
|---|---|---|
| **Sunucu yapılandırması** | Doğrulama düzeyi, müstehcen içerik filtresi, moderasyon için iki aşamalı doğrulama (2FA), varsayılan bildirimler, baskın uyarıları | DM Lock (herkese açık sunucu), bot sayısı |
| **Roller** | `@everyone` izinleri, kendiliğinden alınabilen roller, davetlerle verilen roller, yönetici rolleri | Yönetici botlar |
| **Kanallar** | `@everyone` için kanal izinleri, gereksiz kanal izinleri | Ekip rollerinin ifade izinleri, eski [webhook'lar](/learn/discord-webhook) |

Bu denetimler hakkında bazı açıklamalar:

- **DM Lock (herkese açık sunucu)**: yalnızca topluluk veya herkese açık sunucularda görünür.
- **Kendiliğinden alınabilen roller**: üyenin bir moderatör olmadan edindiği rollerdir. Rapor kaynağını belirtir: Discord karşılama ekranı, RaidProtect'in [otomatik rolü](./onboarding.md#autorole), boost, abonelik, entegrasyon veya bağlı rol.
- **Ekip rollerinin ifade izinleri**: moderasyon izni taşıyan ve bazı kanallarda başka yerde zaten karşılanan ifade izinleri (yazma, konuşma…) olan bir rol. Bunları koruruz, çünkü bir [`/lock`](./channel-lock.md) sırasında ya da [DISCON](./discon.md) 1. seviyesinde ekibin konuşmasına izin verirler. Listelenen her rolün gerçekten bir ekip rolü olduğunu kontrol edin: değilse kilitlemelerden kaçar.

### Denetim her şeyi görmediğinde {#incomplete}

- **Eksik izin:** RaidProtect'in düzgün çalışması için gereken izinler eksikse puanın yanında bir uyarı görünür. Eksik bir izin gerektiren denetim (örneğin Webhook'ları Yönet) değerlendirilmedi olarak işaretlenir.
- **Görünmeyen kanal:** RaidProtect bazı kanalları göremiyorsa rapor bir “**Eksik analiz**” kutusu gösterir. Bu kanallar analiz edilmez ve puan yalnızca geri kalanı kapsar.

## <BotIcon name="Custom" />Açıkları tek tıkla düzeltme {#fix}

Otomatik olarak düzeltilebilen denetimlerde bir “**Düzelt**” düğmesi görünür:

| Denetim | Uygulanan düzeltme |
|---|---|
| Doğrulama düzeyi | Sunucunun doğrulama düzeyini **Orta**'ya getirir (“Orta” veya üzeri geçer, “Düşük” uyarı, “Yok” başarısızlık verir) |
| Müstehcen içerik filtresi | Filtreyi **tüm üyeler** için etkinleştirir |
| Varsayılan bildirimler | Varsayılan bildirimleri **yalnızca @bahsetmeler** olarak ayarlar |
| `@everyone` izinleri | `@everyone` rolünden hassas izinleri kaldırır |
| Gereksiz kanal izinleri | Temizlenecek kanalların listesini açar, ardından “**Tümünü düzelt**” |

**Yönetici rolleri** için otomatik düzeltme yoktur: denetim, bunları Authentification Manager'a ekleyen “**Ekle**” veya “**Tümünü ekle**” düğmeleriyle korumanızı önerir ([Authentification Manager](./authentication-manager.mdx)).

:::warning
Düzeltmeleri uygulamak için RaidProtect'in `Sunucuyu Yönet` ve `Rolleri Yönet` izinlerine sahip olması gerekir.
:::

### Gereksiz kanal izinleri {#redundant}

Bir kanal izni, hiçbir şeyi değiştirmediğinde **gereksizdir**: sunucu düzeyinde zaten verilmiştir, kanalın `@everyone` izniyle zaten verilmiştir ya da etkisiz bir reddetmedir. Onu değiştirmek istediğiniz gün, gerçekten etki etmesi için birkaç yerde düzenlemeniz gerekir ve birini unutmak kolaydır.

Liste, kanal kanal her izni ve neden gereksiz olduğunu ayrıntılandırır:

- Bir kanalın “**Yok say**” düğmesi, onu listeden, puandan ve “**Tümünü düzelt**”ten çıkarır. “**Yok sayılan öğeler**” üzerinden geri yükleyebilirsiniz.
- Bir kategoriyi düzeltmek, ona senkronize kanalları da düzeltir.
- **Yönetici** rolünün izinleri ayrı olarak, “**Yönetici rolü üzerinde etkisi yok**” altında listelenir: Discord bunları yok sayar ve biz asla kaldırmayız, çünkü bu rol Yönetici iznini kaybederse uygulanacaktır.

Analiz, [`/lock`](./channel-lock.md) veya [DISCON](./discon.md) ile devam eden kilitlemeleri hesaba katar.

## <BotIcon name="Success" />Bilinçli bir uyarıyı hariç tutma {#ignore}

Bazı uyarılar bilinçli tercihlere karşılık gelir: güvenilir bir yönetici rolü, bilerek `@everyone`'a bırakılmış bir izin vb.

1. Kategorinin “**Ayrıntılar**”ını açın.
2. “**TAMAM olarak işaretle**”ye tıklayın.
3. Öğeyi seçin, ardından “**Yok say**”.

Yok sayılan bir uyarı rapordan kalkar ve puanınızı artık etkilemez. “**Yok sayılan öğeler**” düğmesi listeyi her an gösterir: “**Geri yükle**” birini analize geri alır, “**Tümünü geri yükle**” hepsini geri alır.

## Sık sorulan sorular {#faq}

### Discord sunucumun güvenli olup olmadığını nasıl anlarım?

RaidProtect'in `/audit` komutunu çalıştırın. Sunucu yapılandırmasını, rolleri ve kanalları kontrol eder, ardından 100 üzerinden bir puan verir: 90'dan itibaren mükemmel, 40'ın altında kritiktir. `Yönetici` izni gerekir.

### Discord sunucusu nasıl güvenli hale getirilir?

Denetimin kısmen kontrol ettiği [temel ayarlarla](/learn/secure-discord-server) başlayın: “**Orta**” veya daha yüksek bir doğrulama düzeyi, tüm üyeler için etkin müstehcen içerik filtresi, moderasyon için zorunlu iki aşamalı doğrulama ve `@everyone` üzerinde hassas izin olmaması. Ardından yönetici rollerinizi [Authentication Manager](./authentication-manager.mdx) ile koruyun.

### Discord'da `@everyone` rolünden hangi izinler kaldırılmalı?

Yönetmeye veya moderasyona yarayanların hepsi, çünkü sunucudaki her üye bunlardan yararlanır: Yönetici, Sunucuyu Yönet, Rolleri Yönet, Kanalları Yönet, Webhook'ları Yönet, Mesajları Yönet, Konuları Yönet, Takma Adları Yönet, İfadeleri Yönet, Etkinlikleri Yönet, Üyeleri Yasakla, Üyeleri At, Üyeleri Geçici Olarak Uzaklaştır, Denetim Kaydını Görüntüle ve `@everyone` Etiketle. Bu, [en az ayrıcalık](/learn/least-privilege) ilkesidir. Denetim bunları “**`@everyone` izinleri**” denetiminde bulur ve “**Düzelt**” düğmesi onları kaldırır. `@everyone`'a kanal kanal verilen izinleri de kontrol eder.

### Denetim neden “Eksik analiz” gösteriyor?

RaidProtect sunucunuzdaki bazı kanalları göremiyor. Bu kanallar analiz edilmez ve puan yalnızca geri kalanı kapsar. RaidProtect'e bu kanallara erişim verin, ardından “**Yenile**”ye tıklayın.

### Doğrulama düzeyi neden “Orta” yeterli?

“Orta” düzey, 5 dakikadan kısa süre önce oluşturulmuş hesapları zaten eler; bu da çoğu tek kullanımlık hesabı engeller. “**Düzelt**” düğmesinin uyguladığı düzey bu yüzden budur.

### Denetim yönetici rollerimin kanal izinlerini neden kaldırmıyor?

Discord, Yönetici iznine sahip bir rolün kanal izinlerini yok sayar. Bunları kaldırmadan ayrı olarak listeleriz: rol Yönetici iznini kaybederse yeniden etkili olurlar.

### Gereksiz izin analizinden bir kanalı hariç tutabilir miyim?

Evet: gereksiz izinler listesinde kanalın yanındaki “**Yok say**”a tıklayın. Artık puana sayılmaz ve yok sayılan öğelerden geri yükleyebilirsiniz.
