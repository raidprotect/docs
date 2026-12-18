---
title: Automod
description: "RaidProtect'in Automod'u Discord AutoMod filtrelerini (mention spam'i, spam, işaretli kelimeler) ayarlar; dolandırıcılık görsellerini, reddedilen uzantılardaki dosyaları ve diğer Discord sunucularına yapılan göndermeleri otomatik olarak kaldırır: davetler, iletilen mesajlar, kanal veya etkinlik bağlantıları ve sunucu etiketleri."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect'in **Automod**'u, istenmeyen bir içerik gönderilir gönderilmez onu otomatik olarak kaldıran filtreleri bir araya getirir. Her filtrenin, mesajın yazarı için kendi yaptırımı vardır.

Filtreler Dosyalar, Görseller, ardından Diğer sunucular sırasıyla listelenir.

Açmak için:

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Koruma**” sekmesini açın.
3. “**Automod**” yanındaki “**Yapılandır**” düğmesine tıklayın.

<Settings start="automod" />

:::tip
Bir filtre devre dışı olduğu sürece, ekranının altı bunu hatırlatır: “**Filtre devre dışı**: yukarıdaki kurallar uygulanmıyor”, yanında da bir “**Etkinleştir**” düğmesi bulunur.
:::

## 🛡️ Discord filtreleri {#discord}

**Discord filtreleri**, RaidProtect'ten ayarlanan Discord AutoMod'unun üç filtresidir. Discord bunları kendisi uygular: mesaj gönderilmeden önce engellenir ve kimse onu görmez.

- **Mention spam'i**: aynı anda çok fazla üyeden ve rolden bahseden bir mesajı engeller.
- **Spam**: Discord'un spam olarak tanıdığı mesajları engeller. Neyin spam olduğuna yalnızca Discord karar verir.
- **İşaretli kelimeler**: Discord'un güncel tuttuğu listelerdeki kelimeleri engeller.

Bunları açmak için Automod'da “**Discord filtreleri**” yanındaki “**Yapılandır**” düğmesine tıklayın, ardından bir filtre seçin. Her filtre kendi anahtarıyla etkinleştirilir. Hiç ayarlanmamış bir filtre devre dışı başlar.

:::warning
RaidProtect'in Discord'un AutoMod kurallarını oluşturmak ve düzenlemek için **Sunucuyu Yönet** iznine ihtiyacı vardır.
:::

### Mention spam'i {#discord-mentions}

- “**Mesaj başına mention**”: mesaj başına en fazla 5, 10, 15, 20, 30 veya 50 mention seçin (varsayılan 20) ya da 1 ile 50 arasında herhangi bir sayı için “**Özel**”e tıklayın. Her üye ve her rol bir kez sayılır.
- “**Mention baskını tespiti**”: Discord, birden fazla mesaja yayılan ardışık mention'ları da tespit eder. Varsayılan olarak etkindir.

### İşaretli kelimeler {#discord-words}

- “**Discord listeleri**”: engellenecek listeleri işaretleyin: “**Küfürler**”, “**Cinsel içerik**” ve “**Hakaretler**”. Son ikisi varsayılan olarak işaretlidir.
- “**İzin verilen kelimeler**”: bir listede olsalar bile asla engellenmeyen kelimeler. Satır başına bir kelime ya da virgülle ayrılmış; kelime başına en fazla 60 karakter ve en fazla 1.000 kelime. Discord'un `*` joker karakterleri kabul edilir.

### Ortak ayarlar {#discord-common}

Her filtrenin kendi ayarları vardır:

| Ayar | Etki |
|---|---|
| “**İstisnalar**” | Filtrenin geçirdiği roller (en fazla 20) ile kanallar veya kategoriler (en fazla 25). Bir kategori tüm kanallarını kapsar. Discord tek bir üyeyi muaf tutmaya izin vermez. |
| “**Yazara gösterilen mesaj**” | Discord'un engellenen mesajın yazarına gösterdiği mesaj. Hiçbir şey göstermemek için boş bırakın. |
| “**Uyarı kanalı**” | Discord'un engellenen mesajla birlikte bir uyarı yayınladığı kanal. Kanal yoksa uyarı da yoktur. |
| “**Yaptırım**” | Discord bir mesajı engellediğinde uygulanan RaidProtect yaptırımı: uyarı, timeout (varsayılan 10 dakika), mute, jail, atma, softban veya yasaklama. “**Yok, yalnızca mesaj engellenir**” yaptırım uygulamaz. |

Değişiklikler kaydettiğinizde Discord'a gönderilir.

### Discord'da önceden oluşturulmuş kurallar {#discord-existing}

Discord, sunucu başına her türden yalnızca bir filtreye izin verir. Sunucu ayarlarında zaten bir tane ayarladıysanız RaidProtect onu ayarları ve adıyla devralır: onu düzenler, asla değiştirmez.

## 🖼️ Dolandırıcılık görselleri {#images}

**Görseller** filtresi bilinen dolandırıcılık görsellerini (kripto dolandırıcılıkları, sahte çekilişler, sahte kumarhane promosyonları) siler ve yazarlarına yaptırım uygular. Hiçbir şey yapılandırmadan **varsayılan olarak etkindir**.

Tüm ayrıntılar, yaptırım ve görsel kataloğu [Dolandırıcılık görselleri](./scam-images.md) sayfasındadır.

## 🔗 Diğer sunucular {#servers}

**Diğer sunucular** filtresi, başka Discord sunucularına yönlendiren her şeyi denetler: **davetler**, **iletilen mesajlar**, **kanal bağlantıları** ve **etkinlik bağlantıları**, ayrıca üyelerinizin gösterdiği **sunucu etiketleri**. Ortaklarınıza dokunmadan başıboş reklamı ve rakip ya da kötü niyetli sunucuları engeller.

### Nasıl çalışır? {#servers-working}

Üç davranış ayrı ayrı ayarlanır ve her biri şu modlardan birinde olur:

- “**Devre dışı**”: hiçbir şey filtrelenmez.
- “**Kara liste**”: listedeki sunucular reddedilir, diğerleri geçer.
- “**Beyaz liste**”: yalnızca listedeki sunucular geçer, diğerlerinin hepsi reddedilir.

| Davranış | Reddedilirse ne olur |
|---|---|
| **Davet** | Daveti içeren mesaj silinir. `ptb.` ve `canary.` bağlantıları da sayılır; bir embed, bileşen veya iletilen mesaj içine gizlenmiş davetler ile sonradan düzenlenen mesajlar da okunur. |
| **İletilen mesaj veya kanal bağlantısı** | O sunucudan iletilen veya kanallarından ya da etkinliklerinden birine bağlantı içeren mesaj silinir. |
| **Görüntülenen sunucu etiketi** | Üye, [Jail rolüyle](./sanctions.mdx#jail) **karantinaya** alınır. Etiketi kaldırdığı anda karantina kalkar. |

Kendi sunucunuz, davetlerinden herhangi biriyle her zaman geçer ve ekibiniz (**Sunucuyu Yönet** veya **Mesajları Yönet** izinleri) asla hedef alınmaz. RaidProtect sunucularının davetleri ve etiketleri de her zaman geçer.

### Yapılandırma {#servers-config}

1. Automod içinde “**Diğer sunucular**” yanındaki “**Yapılandır**”a tıklayın.
2. Filtreyi sağ üstteki anahtarla etkinleştirin, ardından her davranış için bir mod seçin.

<Settings start="serverRefs" />

#### Arkadaş ve grup davetleri <span className="badge-premium">Premium</span> {#servers-private}

Bir arkadaş veya özel grup daveti hiçbir sunucuya çıkmaz. [Listeler](#servers-lists) ekranının altındaki “**Arkadaş ve grup davetleri**” seçicisi, “**Davet**” modu “**Devre dışı**” olmadığı anda bunların akıbetini ayrıca belirler:

- “**Listeye uy**” *(varsayılan)*: kara listede geçer, beyaz listede silinir.
- “**Her zaman izinli**”: liste ne olursa olsun kabul edilir.
- “**Her zaman silinir**”: liste ne olursa olsun silinir.

Premium olmadan her zaman listeye uyarlar.

:::tip
Değiştirdiğiniz ama etkinleştirmediğiniz bir filtrenin ekranından çıkarsanız RaidProtect, ayrılmadan önce onu etkinleştirmeyi önerir (“**Devre dışı kalsın**” önceden seçilidir).
:::

### Yaptırım {#servers-sanction}

Reddedilen her mesaj silinir. “**Silinen mesajların yaptırımı**” içinde ayrıca yazarı için bir yaptırım ya da “**Yalnızca mesaj silinir**” seçin. Timeout, mute, jail veya yasaklama için süresini de seçin.

Yaptırım, üye başına dakikada en fazla bir kez uygulanır: art arda birkaç davet yapıştıran bir üyeye yalnızca bir kez yaptırım uygulanır.

Mesaj [Discord AutoMod](./anti-spam.mdx#automod) tarafından zaten engellendiyse silinecek bir şey kalmaz: yaptırımımızı yalnızca Discord'unkinden daha ağırsa uygularız.

### İstisnalar {#servers-ignored}

“**İstisnalar**” ekranı, filtrenin her zaman geçmesine izin verdiği şeyleri bir araya getirir, her seçici için en fazla 25:

- “**Yok sayılan kanallar ve kategoriler**”: örneğin ortaklık kanalınız. Bu kanallardan, alt başlıklarından veya bu kategorilerin kanallarından gelen hiçbir mesaj silinmez veya cezalandırılmaz. Duyuru kanalları ve forumlar da seçilebilir.
- “**Yok sayılan roller**”: bu rollerden birine sahip bir üyenin hiçbir mesajı silinmez veya cezalandırılmaz.
- “**Yok sayılan üyeler**”: bu üyelerin hiçbir mesajı silinmez veya cezalandırılmaz. Mesajları Yönet iznine sahip olmadan ortaklarınızın davetlerini paylaşan bir ekip üyeniz için kullanışlıdır.

Görüntülenen **sunucu etiketi** denetimi yok sayılan kanallarda da etkin kalır: yazdığı kanalı değil, üyeyi hedefler.

### Sunucu listeleri {#servers-lists}

Listelerin kendi ekranı vardır: filtrenin ekranında “**Listeler**” yanındaki “**Yapılandır**” düğmesine tıklayın. Bu ekran yukarıdan aşağıya kara listeyi ve iki anahtarını, beyaz listeyi ve iki anahtarını, ardından [arkadaş ve grup davetlerini](#servers-private) bir araya getirir.

Her listenin kendi seçicisi vardır, “**Kara liste**” ve “**Beyaz liste**”; içerdiği sunucu sayısı da gösterilir. İkinci bir seçici, 25 sunucudan sonra listenin devamını gösterir.

1. Listenin seçicisinde “**Sunucu ekle**”yi seçin.
2. Hâlâ geçerli bir veya birkaç davet yapıştırın (örn. `discord.gg/ornek`); virgül, boşluk veya satır sonuyla ayırın: her sunucunun adı ve kimliği davetten okunur. Yalnızca kimlik kabul edilmez. Geçersiz veya süresi dolmuş bir davet, diğerlerini engellemeden bildirilir.

Zaten listede olan bir sunucu yalnızca liste değiştirir. Sunucuları kaldırmak için onları kendi listelerinin seçicisinde seçin.

**Sınırlar:** liste başına 25 sunucu, [Premium](/tr/premium) ile liste başına 50. Premium olmadan ikinci seçici devre dışıdır ve 25 ek yeri duyurur; ücretsiz sürüme dönen bir sunucu girdilerini korur.

#### Listelerin anahtarları {#servers-switches}

Dört anahtar, listelerde yer kaplamadan onları tamamlar. Her biri kendi listesinin bir girdisi gibi okunur: “**Dahil et**” onu ekler, “**Kaldır**” onu çıkarır. Kara listenin altında:

- “**18+ sunucular**”: Discord'un 18+ olarak işaretlediği bir sunucuya giden davetleri reddeder.
- “**1.000 üyeden küçük sunucular**”: küçük sunuculara giden davetleri reddeder.

Beyaz listenin altında:

- “**Doğrulanmış sunucular**”: Discord tarafından doğrulanmış bir sunucuya (markalar, yayıncılar, içerik üreticileri) ve Discord Town Hall ile Discord Developers gibi Discord'un resmî sunucularına giden davetleri kabul eder.
- “**10.000 üyeden büyük sunucular**”: büyük sunuculara giden davetleri kabul eder.

Kara listenin anahtarları yalnızca “**Davet**” kara listedeyse, beyaz listeninkiler de yalnızca beyaz listedeyse işe yarar (doğrulanmış sunucular, beyaz listeye ayarlı diğer davranışlar için de geçerlidir). Etkisi olmayan bir anahtar bunu adının altında belirtir. İletilen mesajlar, kanal bağlantıları ve etiketler yalnızca sunucu kimliğini taşır: üye eşikleri ve 18+ bunları kapsamaz. Sunucunuz ve RaidProtect'in sunucuları her zaman geçer.

[Premium](/tr/premium) ile iki üye eşiği özelleştirilebilir: “**Dahil et**”in yerini “**Yapılandır**” düğmesi alır ve anahtarı işaretleyip üye sayısını (en fazla 1.000.000) girdiğiniz bir pencere açar. Boş bırakılırsa eşik varsayılan değerine döner: küçük sunucular için 1.000, büyük sunucular için 10.000.

:::tip
Yalnızca ortaklarınızın davetlerine izin vermek için “**Davet**”i “**Beyaz liste**” olarak ayarlayın ve ortaklarınızı beyaz listeye ekleyin. Boş bir beyaz liste, diğer sunuculara giden tüm davetleri reddeder.
:::

### Loglar {#servers-logs}

Her yaptırım ve her karantina, ilgili sunucu ve kanalla birlikte [moderasyon loglarınıza](./moderation.mdx#logs) yazılır. Yaptırımsız silinen bir mesaj (“**Yalnızca mesaj silinir**”) da kaydedilir. Yaptırımlar, “Reddedilen sunucuya davet”, “Reddedilen arkadaş veya grup daveti” (Premium), “Reddedilen sunucudan iletilen mesaj veya kanal bağlantısı” veya “Reddedilen sunucunun etiketi” gerekçeleriyle [yaptırım geçmişinde](./sanctions.mdx) görünür.

## 📎 Dosya uzantıları {#files}

**Dosya uzantıları** filtresi, uzantısı reddedilen dosyaları siler. Bazı uzantıları engelleyebilir (kara liste) veya yalnızca bazılarına izin verebilirsiniz (beyaz liste); tüm sunucuda ya da kanal kanal. Ekibiniz (**Sunucuyu Yönet** veya **Mesajları Yönet** izinleri) asla hedef alınmaz.

İletilen bir mesajın dosyaları da sayılır ve bir alt başlık kendi kanalının kurallarına uyar.

### Yapılandırma {#files-config}

1. Automod içinde “**Dosyalar**” (Dosya uzantıları filtresi) yanındaki “**Yapılandır**”a tıklayın.
2. Filtreyi sağ üstteki anahtarla etkinleştirin.
3. “**Tüm sunucu**” altında bir mod seçin: “**Devre dışı**”, “**Kara liste**” veya “**Beyaz liste**”.
4. **Grupları** (Yürütülebilir dosyalar, Görseller, Videolar, Ses, Arşivler, Belgeler) işaretleyin ve/veya virgülle ayrılmış başka uzantılar girin, örneğin `exe, msi`. Nokta isteğe bağlıdır. Bir kural, gruplara ek olarak en fazla 50 serbest uzantı kabul eder.

<Settings start="files" />

:::warning
Uzantısız bir beyaz liste hiçbir dosyayı kabul etmez: gönderilen her dosya silinir.
:::

### Kanal ve kategori kuralları {#files-channels}

“**Kanal ekle, düzenle veya kaldır**” seçicisinde bir kanala, alt başlığa veya kategoriye kural vermek için “**Kanal ekle**”yi, kuralını değiştirmek için ise zaten ayarlanmış bir kanalı seçin. Bir kuralı kaldırmak için “**Sil**” modunu seçin. Bir kategori kuralı tüm kanalları için geçerlidir.

Kurallar toplanır; birden fazla kuralın adını verdiği bir uzantı hariç: bu durumda **en belirgin** kural karar verir (kanal, sonra kategori, sonra sunucu). Örneğin bir kanalda izin verilen bir `.exe`, sunucunun kara listesine rağmen geçer. Hiçbir kuralın adını vermediği bir uzantı tüm kurallardan geçer.

| | Ücretsiz | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Kanal kuralları** | 1 (ayarlanan ilk kanal) | 20 kanal veya kategori |
| **Kategori kuralı** | Hayır | Evet |

Premium olmadan fazla kurallar korunur ama etkin değildir.

### Bozuk dosyalar {#files-disguised}

Görsel veya video gibi görünmek için yeniden adlandırılmış bir dosya (`.png` olarak yeniden adlandırılmış bir `.exe`) tanınır: Discord onu gerçek bir görsel olarak okuyamaz. Bir beyaz liste onu her zaman reddeder. “**Bozuk dosyaları her zaman reddet**” seçeneği, beyaz liste olmasa bile onu tüm kanallarda siler.

### Yaptırım {#files-sanction}

Reddedilen her dosya mesajıyla birlikte silinir. “**Silinen mesajların yaptırımı**” içinde ayrıca yazarı için bir yaptırım ya da “**Yalnızca mesaj silinir**” seçin. Yaptırım, üye başına dakikada en fazla bir kez uygulanır.

Silinen her mesaj; ilgili dosya, kanal ve uzantıyla birlikte [moderasyon loglarınıza](./moderation.mdx#logs) yazılır. Yaptırımlar “Reddedilen uzantıda dosya” gerekçesiyle [yaptırım geçmişinde](./sanctions.mdx) görünür.

### İstisnalar {#files-ignored}

Ekranın altında, dosyaları her zaman geçen rolleri ve üyeleri seçmek için “**İstisnalar**” yanındaki “**Düzenle**”ye tıklayın, her seçici için en fazla 25. Bir kanal için bunun yerine ona [kendi kuralını](#files-channels) verin.

## Sık sorulan sorular {#faq}

### Ortaklarım davetlerini hâlâ paylaşabilir mi?

Evet. Onları Diğer sunucular filtresinin beyaz listesine ekleyin ya da kara liste dışında bırakın. Ortaklıklarınızı yayımladığınız [kanalı yok sayabilirsiniz](#servers-ignored) de.

### Bir üye reddedilen etiketi kaldırırsa ne olur?

Karantinası otomatik olarak kalkar.

### Moderatörler filtrelenir mi?

Hayır. Sunucuyu Yönet veya Mesajları Yönet iznine sahip üyeler Diğer sunucular filtresinin hedefi olmaz.
