---
title: "Discord davet takibi, sınır ve temizlik: /invites"
heading: "Davetler: takip etme, oluşturma ve temizleme"
sidebar_label: Davetler
description: "Sunucunuza kimin davet ettiğini görün, özel davetler oluşturun ve /invites komutuyla 1.000 davet sınırının altında kalın."
keywords: ["kim davet etti", "davet linki", "davet sahibi", "davet sayacı", "davet takip"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Bir Discord sunucusu **1.000'den fazla davete** sahip olamaz: bu sayıya ulaşıldığında ne üyeleriniz ne de ortaklarınız yeni davet oluşturabilir. RaidProtect'in `/invites` komutu sunucunuzun durumunu, davetleri kimin oluşturduğunu ve hangilerinin gerçekten kullanıldığını gösterir. Ayrıca Discord'un arayüzünde bulunmayan ayarlarla davet oluşturur.

<InBrief>

- <BotIcon name="Invite" />**Ne işe yarar:** sunucunun davetlerini izler, özel davet oluşturur ve artık işe yaramayanları siler.
- <BotIcon name="Settings" />**Komut:** `/invites`

</InBrief>

<Command name="/invites" />

Yanıtı yalnızca siz görürsünüz ve kimse etiketlenmez. RaidProtect'in de davetleri okumak için **Sunucuyu Yönet** iznine ihtiyacı vardır.

## <BotIcon name="Activity" />Davet istatistikleri {#stats}

“**Sunucu davetleri**” paneli, sunucunun davet sayısını 1.000 üzerinden gösterir. Sunucu sınıra yaklaştığında veya ulaştığında bir uyarı kutusu bunu belirtir ve gereksiz davetleri Sunucu Ayarları > Davetler bölümünden silmenizi hatırlatır.

<Settings start="invites" />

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
Süresiz ve hiç kullanılmamış çok sayıda davet mi var? Sınırı dolduran onlardır. Bunları Sunucu Ayarları > Davetler bölümünden silin ve bunun yerine süresi dolan davetler oluşturun. [Otomatik sınır](#auto-limit) <PremiumTag /> bunu sizin için yapar.
:::

## <BotIcon name="Invite" />Davet oluşturma {#create}

Panel başlığının yanındaki “**Davet oluştur**” düğmesi bir düzenleyici açar. Daveti menülerle ayarlayın, ardından “**Oluştur**”a tıklayın. Sunucu 1.000 davete ulaştığında düğme devre dışı kalır.

Seçilen kanalda **Davet Oluştur** iznine sahip olmanız gerekir, RaidProtect'in de buna ihtiyacı vardır.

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
Bir davet, oluşturan sunucu sahibi olsa bile, [hassas bir izin](/learn/discord-permissions) (yönetici, yönetim, moderasyon…) taşıyan bir rolü asla vermez: [güvenlik denetimi](./audit.md) böyle bir daveti hemen işaretlerdi. Düzenleyici rolü reddeder ve sorunlu izinleri belirtir.
:::

## <BotIcon name="Filter" />Otomatik sınır <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Otomatik sınır, sunucuyu Discord'un 1.000 davet sınırının altında tutar. Bir arkadaşını sesli kanalına getirmek isteyen üye, ekibiniz ya da ortaklarınız, kimsenin temizlik yapmasına gerek kalmadan her zaman davet oluşturabilir.

`/invites` panelinde sınırı “**Otomatik sınır**” bölümünün seçicisinden seçin: “**Kapalı**” *(varsayılan)*, en fazla 999, 990 veya 950 davet.

Sınırın üzerinde her yeni davet eski bir daveti siler; davet ister `/invites` ile, ister Discord'dan, ister başka bir bot tarafından oluşturulmuş olsun:

- **En eskiler ve en az kullanılanlar önce gider.** 300 günlük ve hiç kullanılmamış bir davet, aynı yaşta ama 50 kez kullanılmış bir davetten çok önce silinir.
- **Asla silinmeyenler:** özel URL, bir günden yeni davetler, RaidProtect'in sunucunuz için daveti ve az önce oluşturulan davet.

Her silme işlemi Discord denetim kaydına işlenir. Sunucuda bir [log](./logs.md) kanalınız varsa RaidProtect her geçişi orada özetler: silinen davetler ve yeterince eski davet olmadığı için sınırın üzerinde kaç davetin kaldığı.

Sunucu seçtiğiniz sınırı zaten aşıyor mu? Panel bunu belirtir: bir sonraki oluşturmada RaidProtect, sınıra dönmek için en eski ve en az kullanılanları siler. **Sunucuyu Yönet** izni olmadan hiçbir daveti silemez ve panel bunu bildirir.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Davet anti-spam'i {#antispam}

Bir üye kısa sürede çok fazla davet mi oluşturuyor? Anti-spam bununla ilgilenebilir. Ayar `/invites` komutundan ya da `/settings` içindeki anti-spam'den açılır.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Kısa sürede çok fazla davet oluşturan üye cezalandırılır ve art arda oluşturduğu davetler silinir.

</FeatureCard>

## <BotIcon name="Trash" />Davet prune'u <span className="badge-experiment">Deneysel</span> {#prune}

Prune, davetler için büyük bir temizliktir. Birkaç sunucuda test aşamasındadır. Panelin altındaki “**Prune**” düğmesi, seçilen koşulların **hepsini** karşılayan davetleri tek seferde siler:

| Koşul | Seçtiği davetler |
|---|---|
| “**Davetin oluşturucusu**” | “**Sunucudan ayrıldı**”, “**Hiç rolü yok**” veya “**Listedeki rollerden hiçbiri yok**”: bu durumda rolleri seçin. Varsayılan olarak “**Oluşturan fark etmez**”. |
| “**Davetin kanalı**” | Yalnızca bu kanala yönelik davetler. |
| “**Hiç kullanılmamış**” | Hiç kullanılmamış davetler. |
| “**Süresiz**” | Süresi hiç dolmayan davetler. |
| “**Geçici**” | Geçici üyelik veren davetler. |
| “**Yaş ve kullanım**” | Belirli bir gün sayısından eski veya belirli bir sayıdan fazla kullanılmış davetler. |

“**Önizleme**” ilgili davetleri sayar ve birkaçını oluşturucuları, kullanımları ve kanallarıyla birlikte gösterir. “**N daveti sil**” düğmesine tıklanmadan hiçbir şey silinmez. Mesajı kapatsanız bile silme devam eder: özet mesaja ve sunucu loglarına gelir. Özel URL asla silinmez.

| | Ücretsiz | <PremiumTag /> |
|---|---|---|
| Sıklık | Haftada bir prune | Günde bir prune |
| Prune başına davet | En fazla 100: önce en az kullanılanlar, sonra en eskiler | Sınırsız |

## Sık sorulan sorular {#faq}

### Bir Discord sunucusunda en fazla kaç davet olabilir?

En fazla 1.000. Sunucunuzda kaç davet olduğunu ve kaçının hiç kullanılmadığını görmek için `/invites` yazın.

### Bir sunucuda en çok kimin davet ettiğini nasıl görürüm?

`/invites` yazın ve “**En çok davet oluşturanlar**” bölümüne bakın: en çok kişi getiren 3 üyeyi gösterir. Onları oluşturdukları davet sayısına göre de sıralayabilirsiniz.

### Rol veren bir Discord daveti nasıl oluşturulur?

`/invites` içinde “**Davet oluştur**”a tıklayın, “**Katılımda verilen roller**” bölümünden rolleri seçin, ardından “**Oluştur**”a tıklayın. Hassas izin taşıyan roller reddedilir.

### Gereksiz Discord davetleri nasıl silinir?

Elle, Sunucu Ayarları > Davetler bölümünden. [Premium](/premium) ile, sunucu seçtiğiniz sayıyı aştığında [otomatik sınır](#auto-limit) en eski ve en az kullanılanları siler.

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
