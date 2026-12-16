---
title: Davetler
description: "RaidProtect'in /invites komutu, Discord sunucunuzun davetlerini 1.000 sınırına göre istatistikleriyle gösterir, gelişmiş davetler oluşturur ve sunucuyu sınırın altında tutar."
---

Discord sunucu başına **1.000 davetten** fazlasını kabul etmez: bu sayıya ulaşıldığında artık kimse, ne üyeleriniz ne de ortaklarınız, yeni davet oluşturamaz. `/invites` komutu sunucunuzun ne durumda olduğunu, davetleri kimin oluşturduğunu ve hangilerinin gerçekten işe yaradığını gösterir; ayrıca Discord'un arayüzünde sunmadığı ayarlarla davetler oluşturur.

Şu komutu kullanın: ```/invites```

Yanıt geçicidir: yalnızca siz görürsünüz ve içinde kimse etiketlenmez. Komut varsayılan olarak **Sunucuyu Yönet** iznini gerektirir; RaidProtect'in de davetleri okuyabilmek için bu izne ihtiyacı vardır.

## 📊 Davet istatistikleri {#stats}

“**Sunucu davetleri**” paneli, sunucunun davet sayısını 1.000 üzerinden gösterir. Sunucu sınıra yaklaştığında veya ulaştığında bir uyarı kutusu bunu belirtir ve gereksiz davetleri Sunucu Ayarları > Davetler bölümünden silmenizi hatırlatır.

Altındaki “**İstatistikler**” bölümü şunları ayrıntılandırır:

| İstatistik | Gösterdiği |
|---|---|
| “**Süre sonu**” | Süresiz davetlerin oranı (gösterge olarak), süreli ve süresiz davet sayısı ve 24 saat içinde süresi dolacak davet sayısı. |
| “**Kullanımlar**” | Daha önce kullanılmış davetlerin oranı (gösterge olarak), toplam kullanım sayısı ve hiç kullanılmamış davet sayısı. |
| “**En çok kullanılanlar**” | En çok kullanılan 3 davet, kullanım sayıları ve oluşturanlarıyla birlikte. Özel URL, en az bir kez kullanıldığı anda burada yer alır. |
| “**En çok davet oluşturanlar**” | En çok kişi getiren 3 üye. Her satır iki sayıyı da verir: sıralamanınki kalın, diğeri parantez içinde. Başlığın yanındaki düğme sıralamayı ya “**Davet edilen kişiye göre**” *(varsayılan, davetlerinin kullanım toplamı)* ya da oluşturulan “**Davet sayısına göre**” yapar. |

### 15 günlük grafik {#chart}

Bir grafik, son 15 günde her gün oluşturulan davetleri toplam, dönem ve zirve günüyle birlikte gösterir. Grafik Discord denetim kaydından okunur, bu yüzden o zamandan beri silinmiş davetler de sayılır. **Denetim Kaydını Görüntüle** izni olmadan RaidProtect yalnızca hâlâ etkin olan davetleri görür ve grafik bunu belirtir.

:::tip
Çok sayıda süresiz ve hiç kullanılmamış davet mi var? Sınırı dolduranlar onlardır. Onları Sunucu Ayarları > Davetler bölümünden silin ve bunun yerine süresi dolan davetler oluşturun. [Otomatik sınır](#auto-limit) bunu sizin yerinize yapar.
:::

## ➕ Davet oluşturma {#create}

Panelin başlığının yanındaki “**Davet oluştur**” düğmesi bir düzenleyici açar. Daveti menüleriyle ayarlayın, ardından “**Oluştur**”a tıklayın.

| Ayar | Seçenekler |
|---|---|
| “**Kanal**” | Davetlilerin geleceği kanal: metin, duyuru, ses, sahne, forum veya medya kanalı. |
| “**Süre sonu**” | 30 dakika, 1 saat, 6 saat, 12 saat, 1 gün, 7 gün *(varsayılan)* veya Asla ya da “**Özel**”: 1 dakika ile 7 gün arası bir süre, örneğin `2h30m` veya `3d`. |
| “**En fazla kullanım sayısı**” | Sınırsız *(varsayılan)*, 1, 5, 10, 25, 50 veya 100 kullanım ya da “**Özel**”: 1 ile 100 arası bir sayı. |
| “**Katılımda verilen roller**” | Bu davetle katılan bir üyenin aldığı roller. |
| “**Geçici üyelik**” | Etkinse, bu davetle gelen bir üye, bu arada bir rol almadıysa bağlantısı kesildiğinde sunucudan atılır. |
| “**Kullanıcı listesi**” | İsteğe bağlı: daveti yalnızca bu kullanıcılar kullanabilir. “**Oluştur**”a tıklandığında doldurulur. |

**Kullanıcı listesi:** oluşturma sırasında açılan pencereye virgülle ayrılmış [kimlikler](../guides/id.mdx) yapıştırın ya da satır başına bir kimlik içeren bir `.csv` veya `.txt` dosyası ekleyin; sunucuda olmayan kullanıcılar için bile. Herkesin kullanabilmesi için boş bırakın. Discord listeyi arka planda uygular: etkili olması biraz zaman alabilir.

Davet oluşturulduğunda RaidProtect ayarlarını özetler: kanal, süre sonu, kullanımlar, roller ve kullanıcı listesi.

:::warning Reddedilen roller
Bir davet, oluşturan sunucu sahibi olsa bile, hassas bir izin (yönetici, yönetim, moderasyon…) taşıyan bir rolü asla vermez: [güvenlik denetimi](./audit.md) böyle bir daveti hemen işaretlerdi. Düzenleyici rolü reddeder ve sorunlu izinleri belirtir.
:::

:::info
Bir davet oluşturmak için seçilen kanalda **Davet Oluştur** iznine sizin de, RaidProtect'in de sahip olması gerekir. Sunucu 1.000 davete ulaştığında düğme devre dışıdır.
:::

## 🔢 Otomatik sınır <span className="badge-premium">Premium</span> {#auto-limit}

1.000 davete ulaşıldığında artık kimse yeni davet oluşturamaz: ne ses kanalına bir arkadaşını çağırmak isteyen üye, ne ekibiniz, ne de ortaklarınız. Otomatik sınır, sunucuyu Discord'un 1.000 sınırının altında tutar: herkes ihtiyaç duyduğunda davet oluşturabilir ve kimsenin temizlik yapması gerekmez.

`/invites` panelinde sınırı “**Otomatik sınır**” bölümünün seçicisinden seçin: “**Kapalı**” *(varsayılan)*, en fazla 999, 990 veya 950 davet.

Sınırın üzerinde her yeni davet eski bir daveti siler; davet ister `/invites` ile, ister Discord'dan, ister başka bir bot tarafından oluşturulmuş olsun:

- **önce en eski ve en az kullanılanlar gider.** 300 günlük ve hiç kullanılmamış bir davet, aynı yaşta olup 50 kez kullanılmış bir davetten çok önce gider;
- **asla silinmeyenler**: özel URL, bir günden yeni davetler, RaidProtect'in sunucunuz için kullandığı davet ve yeni oluşturulan davet.

Her silme işlemi Discord denetim kaydına işlenir. Sunucuda bir [log](./logs.md) kanalınız varsa RaidProtect her geçişi orada özetler: silinen davetler ve yeterince eski davet olmadığı için sınırın üzerinde kaç davetin kaldığı.

:::tip
Sunucu seçilen sınırı zaten aşıyor mu? Panel bunu belirtir: bir sonraki davet oluşturulduğunda RaidProtect, sınıra geri dönmek için en eski ve en az kullanılan davetleri siler.
:::

:::warning
**Sunucuyu Yönet** izni olmadan RaidProtect hiçbir daveti silemez ve panel bunu belirtir.
:::

## 🛡️ Davet anti-spam'i {#antispam}

Kısa sürede çok fazla davet oluşturan bir üye cezalandırılır ve seri halindeki davetler silinir. Ayar `/invites` komutundan ya da `/settings` içindeki anti-spam'den açılır: [Davet anti-spam'i](./anti-spam.mdx#invites) bölümüne bakın.

## 🧹 Davet prune <span className="badge-experiment">Deneme</span> {#prune}

Prune birkaç sunucuda test ediliyor. Panelin altındaki “**Prune**” düğmesi, seçilen koşulların **tümünü** karşılayan davetleri tek seferde siler:

| Koşul | Seçtiği davetler |
|---|---|
| “**Davetin oluşturucusu**” | “**Sunucudan ayrıldı**”, “**Hiç rolü yok**” veya “**Listedeki rollerden hiçbiri yok**”: bu durumda rolleri seçin. Varsayılan olarak “**Oluşturan fark etmez**”. |
| “**Davetin kanalı**” | Yalnızca bu kanala yönelik davetler. |
| “**Hiç kullanılmamış**” | Hiç kullanılmamış davetler. |
| “**Süresiz**” | Süresi hiç dolmayan davetler. |
| “**Geçici**” | Geçici üyelik veren davetler. |
| “**Yaş ve kullanım**” | Belirli bir gün sayısından eski veya belirli bir sayıdan fazla kullanılmış davetler. |

“**Önizleme**” ilgili davetleri sayar ve birkaçını oluşturucuları, kullanımları ve kanallarıyla birlikte gösterir. “**N daveti sil**” düğmesine tıklanmadan hiçbir şey silinmez. Mesajı kapatsanız bile silme devam eder: özet mesaja ve sunucu loglarına gelir. Özel URL asla silinmez.

| | Ücretsiz | <span className="badge-premium">Premium</span> |
|---|---|---|
| Sıklık | Haftada bir prune | Günde bir prune |
| Prune başına davet | En fazla 100: önce en az kullanılanlar, sonra en eskiler | Sınırsız |

## Sık sorulan sorular {#faq}

### Bir sunucu 1.000 davete ulaştığında ne olur?

Discord her yeni daveti reddeder: siz bazılarını silene kadar ne üyeleriniz, ne ekibiniz, ne de ortaklarınız yeni davet oluşturabilir. `/invites` sınıra yaklaşıldığında sizi uyarır. Gereksiz davetleri Sunucu Ayarları > Davetler bölümünden silin ya da bu sınıra bir daha hiç ulaşmamak için [otomatik sınırı](#auto-limit) etkinleştirin.

### Grafik neden silinen davetleri göstermiyor?

RaidProtect bunları Discord denetim kaydından okur; bu da **Denetim Kaydını Görüntüle** iznini gerektirir. Bu izin olmadan yalnızca hâlâ etkin olan davetler sayılır.

### Bir davet belirli kişilere ayrılabilir mi?

Evet: oluşturma sırasında kullanıcı listesini kimlikleriyle doldurun ya da bir dosya ekleyin. Bu davetle yalnızca bu kullanıcılar katılabilir.

### Yasaklanan bir üyenin davetleri etkin kalır mı?

Evet, biri onları silmediği sürece: sunucuya insan getirmeye devam ederler. RaidProtect [cezalandırılan bir üyenin davetlerini silebilir](./sanctions.mdx#delete-invites); istek üzerine ya da Premium ile seçtiğiniz her cezadan sonra.

### Başka bir sunucunun daveti nasıl doğrulanır?

[`/inviteinfo`](./utilities.mdx#inviteinfo) komutunu kullanın: komut, siz tıklamadan önce bir daveti analiz eder.
