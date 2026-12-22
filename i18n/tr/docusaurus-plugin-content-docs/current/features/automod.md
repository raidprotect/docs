---
title: Automod
description: "RaidProtect'in Automod'u Discord AutoMod'unu (mention spam'i, spam, işaretli kelimeler, kendi kelimeleriniz, regex'ler, hazır kurallar ve üye adları) ayarlar, bağlantıları tarar; dolandırıcılık görsellerini, reddedilen uzantılardaki dosyaları ve diğer Discord sunucularına yapılan göndermeleri otomatik olarak kaldırır: davetler, iletilen mesajlar, kanal veya etkinlik bağlantıları ve sunucu etiketleri."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect'in **Automod**'u, istenmeyen bir içerik gönderilir gönderilmez onu otomatik olarak kaldıran filtreleri bir araya getirir. Her filtrenin, mesajın yazarı için kendi yaptırımı vardır.

Filtreler Görseller, Dosyalar, Bağlantılar, Mesajlar, Diğer sunucular, Üye profilleri, ardından Discord filtreleri sırasıyla listelenir.

Açmak için:

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Koruma**” sekmesini açın.
3. “**Automod**” yanındaki “**Yapılandır**” düğmesine tıklayın.

<Settings start="automod" />

:::tip
Bir filtre devre dışı olduğu sürece, ekranının altı bunu hatırlatır: “**Filtre devre dışı**: yukarıdaki kurallar uygulanmıyor”, yanında da bir “**Etkinleştir**” düğmesi bulunur.
:::

## 🖼️ Dolandırıcılık görselleri {#images}

**Görseller** filtresi bilinen dolandırıcılık görsellerini (kripto dolandırıcılıkları, sahte çekilişler, sahte kumarhane promosyonları) siler ve yazarlarına yaptırım uygular. Hiçbir şey yapılandırmadan **varsayılan olarak etkindir**.

Tüm ayrıntılar, yaptırım ve görsel kataloğu [Dolandırıcılık görselleri](./scam-images.md) sayfasındadır.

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

## 🌐 Bağlantılar {#links}

**Bağlantılar** ekranı, mesajlarda paylaşılan bağlantılarla ilgili her şeyi bir araya getirir: bağlantıları engellemek, taramak, davetleri ayıklamak ve tek bir izin verilen alan adları listesi.

İki yol var:

- **[Bağlantıları engelleme](#links-block)**: izin verdikleriniz dışında tüm bağlantılar reddedilir.
- **[Bağlantıları tarama](#links-scan)**: bağlantılar geçer, RaidProtect yalnızca sorunlu olanları siler.

İkisini birden etkinleştirebilirsiniz: bu durumda tarama, engellemenin geçirdiklerini kontrol eder (muaf roller ve kanallar, izin verilen alan adları).

Açmak için Automod'da “**Bağlantılar**” yanındaki “**Yapılandır**” düğmesine tıklayın.

<Settings start="links" />

### Bağlantıları engelleme {#links-block}

Discord, [izin verilen alan adlarınıza](#links-domains) gidenler dışında, bağlantı içeren her mesajı gönderilmeden önce reddeder. Bu, Mesajlar bölümündeki “**Bağlantılar**” [hazır kuralıdır](#rules-catalog): aynı ayarlara sahiptir (istisnalar, yazara gösterilen mesaj, yaptırım) ve “**Kaydet**” düğmesine tıkladığınızda Discord'a gönderilir.

Discord'un seçicisinden gönderilen bir GIF bağlantı sayılır. GIF'lerin geçmesi için izin verilen alan adlarına `tenor.com` ekleyin.

### Bağlantı taraması {#links-scan}

RaidProtect, kısaltılmış ya da `https://` olmadan yazılmış olsa bile paylaşılan her bağlantıyı gittiği yere kadar izler ve kötü amaçlı site listeleriyle karşılaştırır. Düzenlenen mesajlar da kontrol edilir. Tarama varsayılan olarak devre dışıdır:

1. Bağlantılar ekranında “**Bağlantı taraması**” yanındaki “**Yapılandır**” düğmesine tıklayın.
2. Sağ üstteki anahtarla etkinleştirin.
3. “**Silinen bağlantılar**” bölümünde RaidProtect'in neleri sileceğini işaretleyin.
4. “**İşlem**” bölümünde ardından ne olacağını seçin.

<Settings start="linkScan" />

| Bağlantı türü | Neleri kapsar | Başlangıçta |
| --- | --- | --- |
| **Tehlikeli bağlantılar** | Kimlik avı, dolandırıcılık, virüs ya da üyelerin IP adresini kaydeden IP logger. | Silinir |
| **Şüpheli bağlantılar** | Bilinen bir siteyi taklit eder ya da olağan dışı biçimde yönlendirir. Kanıt yoktur: site dürüst olabilir. | Bildirilir |
| **Yetişkin siteleri** | Pornografi ve erotizm. | Geçer |
| **Rahatsız edici siteler (gore)** | Gerçek şiddet, yaralanmalar. | Geçer |
| **Kumar** <span className="badge-premium">Premium</span> | Çevrim içi kumarhaneler ve bahis. | Geçer |
| **Flört siteleri** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic ve diğer flört siteleri. | Geçer |
| **Korsanlık** <span className="badge-premium">Premium</span> | Yasa dışı paylaşılan filmler, diziler, oyunlar ve yazılımlar. | Geçer |
| **Kısaltılmış bağlantılar ve yönlendirmeler** <span className="badge-premium">Premium</span> | bit.ly ve benzerleri ya da başka bir siteye götüren bağlantı. | Geçer |

İşaretini kaldırdığınız tehlikeli veya şüpheli bir bağlantı ekibinize yine de bildirilir. Yetişkin siteleri ve rahatsız edici siteler 18+ kanallarda izinli kalır. Kısaltılmış bir bağlantı her zaman izlenir: tehlikeli bir siteye götürüyorsa, Premium olmadan da tehlikeli bağlantı olarak işlenir.

### İşlem {#links-action}

İşlem, işaretlenen tüm bağlantılar için geçerlidir:

- “**Yalnızca mesaj silinir**”: mesaj kaybolur, yaptırım uygulanmaz.
- “**Sil ve uyarı gönder**”: mesaj kaybolur ve ekibiniz yaptırımı [uyarıdan](#links-alerts) seçer.
- **Bir yaptırım**: mesaj kaybolur ve yazarına, seçtiğiniz süreyle otomatik olarak yaptırım uygulanır. Bir üye dakikada en fazla bir yaptırım alır.

Silinen bir mesajın yazarı, kanalda 8 saniye sonra silinen kısa bir mesajla bilgilendirilir. Bunu “**Uyarılar**” bölümünden kapatabilirsiniz.

### Uyarılar {#links-alerts}

Her uyarı bir [bildirimdir](./reports.md): bağlantıyı, götürdüğü adresi ve nedeni gösterir. Ekibiniz uyarıyı ele alır, bir yaptırım seçer, “**Mesajı sil**” ile mesajı siler ya da “**Bu alan adına izin ver**” ile sitenin bundan sonra geçmesini sağlar.

Mesajı silmek için **Mesajları Yönet** izni, bir alan adına izin vermek için **Sunucuyu Yönet** izni gerekir.

Uyarılar [bildirim kanalınıza](./reports.md#config-channel), yoksa moderasyon loglarınıza gelir. Başka bir kanal veya bahsedilecek rolü seçmek ya da kimseden bahsetmemek için “**Uyarılar**” yanındaki “**Düzenle**” düğmesine tıklayın. En fazla 5 dakikada bir bahsetme gönderilir.

### İzin verilen alan adları {#links-domains}

Alt alan adları dahil, hem engelleme hem de tarama için tek bir liste geçerlidir. Alan adlarını `ornek.com` gibi, her satıra bir tane ya da virgülle ayırarak yazın. Her değişiklik hemen uygulanır.

İzin verilen bir alan adı tarama tarafından asla silinmez. Kötü amaçlı site listelerinden birinde yer alıyorsa bir uyarı alırsınız. Başka bir siteye yönlendiriyorsa gidilen site kontrol edilir.

**Sınırlar:** 25 alan adı, [Premium](/tr/premium) ile 100.

### Davetler {#links-invites}

Discord davetleri [Diğer sunucular](#servers) bölümünde ayarlanır; Bağlantılar ekranı da onlara ne olduğunu hatırlatır. “**Bağlantıları engelle**” etkinken:

- Diğer sunucular davetleri bir listeyle ayıklıyorsa engelleme onları geçirir ve kararı listeleriniz verir;
- aksi halde diğer bağlantılar gibi engellenirler.

Bağlantılar kuralındaki “**Davetleri de engelle**” seçeneği, listelerinizin kabul ettikleri dahil tüm davetleri reddeder.

### Bağlantı test etme {#links-test}

Tarama ekranının altında “**Bağlantı test et**” düğmesine tıklayın ve adresi yapıştırın: RaidProtect bağlantıyı izler ve hiçbir şey silmeden ona ne yapacağını söyler.

### İstisnalar {#links-ignored}

Tarama varsayılan olarak ne ekibinizi (**Sunucuyu Yönet** veya **Mesajları Yönet** izinleri) ne de botları kontrol eder. “**İstisnalar**” bölümünde, sunucu sahibi hariç, onları dahil edebilir ve bağlantıları her zaman geçen kanalları, rolleri ve üyeleri seçebilirsiniz. Bir bota asla yaptırım uygulanmaz, yalnızca mesajı silinir.

### Gelişmiş ayarlar <span className="badge-premium">Premium</span> {#links-advanced}

[Premium](/tr/premium) ile her bağlantı türünün kendi işlemi olur: bildir, sil, sil ve uyar ya da sil ve yaptırım uygula. 18+ kanallarda izin verilen temaları da siz seçersiniz.

## ✉️ Mesajlar {#rules}

**Mesajlar** kuralları, mesajlardaki kelimeleri, regex'leri ya da RaidProtect'in [hazır kurallarını](#rules-catalog) engeller. [Discord filtreleri](#discord) gibi Discord'un AutoMod'undan geçerler: mesaj gönderilmeden önce engellenir.

Discord sunucu başına yalnızca 6 kelime kuralı kabul eder. RaidProtect tüm kurallarınızı bunlara yerleştirir, **25 kurala** kadar: “**Discord'daki yer**” 6 kuraldan kaçının kullanıldığını gösterir, diğer yöneticilerin ya da diğer botların kuralları dahil. [Premium](/tr/premium) ile RaidProtect, buna sığmayan kuralları [kendisi uygular](#rules-raidprotect).

Açmak için Automod'da “**Mesajlar**” yanındaki “**Yapılandır**” düğmesine tıklayın.

<Settings start="contentRules" />

### Kural ekleyin {#rules-add}

“**Kural ekle…**” menüsünden kural türünü seçin:

| Tür | Kuralın engelledikleri |
| --- | --- |
| **Kelime listesi** | Kelimelerden birini içeren mesajlar. Satır başına bir kelime ya da ifade, her biri en fazla 60 karakter ve en fazla 1.000 kelime. Discord'un joker karakterleri kabul edilir: `kelime*` “kelime” ile başlayanları, `*kelime*` onu içeren her şeyi engeller. |
| **Regex** | Regex'lerden birinin bir eşleşme bulduğu mesajlar. Satır başına bir regex, en fazla 10, her biri en fazla 260 karakter, Discord'un lehçesinde (Rust): ileriye ya da geriye bakma ifadeleri ve geri başvurular olmadan. Discord'un reddedeceği bir regex, sorunlu kısımla birlikte kaydetmeden önce bildirilir. Yalnızca deneyimliler için: kötü yazılmış bir regex sıradan mesajları engeller. Önce [regex101](https://regex101.com/?flavor=rust) üzerinde deneyin. |
| **Bahsetmeler** | Bir mesajda yazılan üye ve rol bahsetmeleri: seçilenler dışında hepsi ya da yalnızca seçilenler (en fazla 25 üye ve 25 rol). Bir yanıtın ping'i her zaman geçer; `@everyone` ve `@here` bu kuralın kapsamında değildir. |
| **Hazır kural** | Bkz. [Hazır kurallar](#rules-catalog). |

Bir kelime kuralı regex de alabilir, tersi de geçerlidir: ekranında “**Engellenen kelimeler**” ve “**Regex**” satırları bulunur ve ikisinden biri bir şey bulur bulmaz mesajı engeller. Engellenecek bir mesaj **örneği** önerilir: bkz. [Kontroller](#rules-checks).

Bir sunucuda en fazla 25 mesaj kuralı olur. Bir tane daha eklemek için bir başkasını silin.

### Hazır kurallar {#rules-catalog}

RaidProtect bu kuralları sizin için yazar ve güncel tutar:

| Kural | Engelledikleri |
| --- | --- |
| **Yerel emojiler** | Bayraklar dahil Unicode emojiler (😀, 🎉…). Sunucuların özel emojileri ve “**İzin verilen emojiler**” bölümüne eklediğiniz emojiler geçer. |
| **İzin verilen alfabeler** | Seçilenlerden başka bir alfabeyle yazılan mesajlar (Latin, Kiril, Yunan, İbrani, Arap, Korece, Japonca, Çince, Tay, Hint). Rakamlar, noktalama işaretleri ve emojiler her zaman geçer. |
| **Zalgo** | Üst üste yığılmış aksanlarla aşırı yüklenmiş ve komşu mesajlara taşan metin. |
| **Görünmez karakterler** | Filtreleri atlatmak ya da boş mesaj göndermek için kullanılan görünmez boşluklar. |
| **Bağlantılar** | Gizli bağlantılar ve dolandırıcılıkta en çok kullanılan alan adı uzantılarına `https://` olmadan yazılmış bağlantılar (`.top`, `.cfd`, `.sbs`, `.xin`…) dahil, bağlantı içeren mesajlar. [Bağlantılar](#links-block) ekranından da etkinleştirilir ve [izin verilen alan adlarınıza](#links-domains) uyar. |
| **Davetler** | Sunucunuzun özel adresi dışındaki tüm Discord davetleri. [Diğer sunucular](#servers-working) bölümündeki “**Tümü reddedilir**” moduyla da etkinleştirilir. |
| **Biçimlendirme** | Seçilen biçimlendirme: büyük başlıklar, küçük metin, alıntılar, listeler, kod blokları, spoiler'lar, gizli bağlantılar. |

Bir kuralın yeni bir sürümü olduğunda “**Sürüm**” satırı bunu belirtir. Premium olmadan “**Güncelle**” düğmesine tıklayın. [Premium](/tr/premium) ile kural son sürüme kendiliğinden geçer.

### Bir kuralın ayarları {#rules-settings}

Ayarlamak için “**Bir kuralı düzenle…**” menüsünde bir kurala tıklayın:

| Ayar | Etki |
| --- | --- |
| “**İzin verilen kelimeler ve istisnalar**” | İzin verilen kelimeler, engellenen bir kelime içerseler bile kuralı asla tetiklemez: en fazla 100, her biri en fazla 60 karakter, `*` jokerleri kabul edilir. Zalgo, Görünmez karakterler ve Biçimlendirme kurallarında izin verilen kelime bulunmaz. İstisnalar, mesajları geçen roller ile kanallar veya kategorilerdir (her birinden en fazla 25). Bir kategori tüm kanallarını kapsar. Discord kural başına 20 rol kabul eder: bunun ötesinde kuralın [RaidProtect tarafından uygulanması](#rules-raidprotect) gerekir. Tek bir üye muaf tutulamaz. |
| “**Ad, mesaj ve neden**” | Kuralın adı, engellenen mesajın yazarına Discord'unki yerine gösterilen mesaj ve yaptırımlara eklenen neden. Kurala özel bir mesaj, Discord'un 6 kuralından birini kullanır; bu kural yalnızca aynı mesaja sahip kurallarla paylaşılır. |
| “**Yaptırım**” | Kural bir mesajı engellediğinde uygulanan RaidProtect yaptırımı. Yeni bir kural 10 dakikalık bir timeout ile başlar. “**Yok, yalnızca mesaj engellenir**” yaptırım uygulamaz. Birden fazla kural aynı mesajı engellerse en ağır yaptırım uygulanır. |
| “**Örnekler**” | Kuralın engellemesi gereken mesajlar ve geçirmesi gereken, onlara yakın başka mesajlar. Her listede en fazla 10. Geçirilmesi gereken bir mesaj engellendiğinde ekran, buna neden olan kelimeyi ya da regex'i belirtir. |

Kuralın açıklamasının altında bir satır kuralın nerede çalıştığını söyler: “**Discord, “Mesajlar” kuralı**”, Premium ile “**RaidProtect**” ya da nedeniyle birlikte “**Uygulanmıyor**” (Discord'un 6 kuralı dolu, çok fazla istisna, Discord'un okuyamadığı bir desen).

Discord'un 6 kuralı dolduğunda yerler en eski kurallara gider. Premium olmadan liste bunu belirtir: bekleyebilecek bir kuralı devre dışı bırakın, kaydederken yeri sıradakine geçer. Devralınan bir kural yer bulamazsa ekran, orijinalin yerine bir şey konmadan Discord'dan silineceği konusunda uyarır: ona yer açın ya da orijinali korumak için kuralı listeden çıkarın.

### RaidProtect'in uyguladığı kurallar <span className="badge-premium">Premium</span> {#rules-raidprotect}

[Premium](/tr/premium) ile Discord'a sığmayan bir kuralı aynı kelimeler, aynı istisnalar ve aynı yaptırımla RaidProtect uygular. Bu şu durumlarda olur:

- Discord'un 6 kelime kuralı doludur;
- kural 20'den fazla rolü muaf tutar;
- Discord kuralın desenini okuyamaz;
- bir [profil kuralının](#profile-raidprotect) kendi istisnaları vardır ya da sunucunun profil kuralı bir yöneticiye veya başka bir bota aittir.

Discord bir mesajı gönderilmeden önce engeller. RaidProtect ise onu hemen ardından siler ve düzenlenen mesajları da denetler. **Yönetici** veya **Sunucuyu Yönet** iznine sahip üyeler, Discord'da olduğu gibi asla hedef alınmaz.

Listenin üstündeki “**Çalıştırma bütçesi**”, bu kuralların şimdiden kullandığı payı gösterir. Bütçeyi aşırtacak bir kural reddedilir: onu hafifletin ya da başka bir kuralı devre dışı bırakın. Bir kuralı denetlemek fazla ağır hale gelirse RaidProtect onu durdurur ve kuralın ekranı bunu belirtir: yeniden başlatmak için desenini değiştirin.

Sunucu Premium'u kaybederse bu kurallar korunur ama artık uygulanmaz.

### Kaydetmeden önceki kontroller {#rules-checks}

Kaydetmeden önce RaidProtect her kuralı test eder:

- örnekleri her değişiklikte yeniden çalıştırılır: engellenecek mesajları engellemeli, diğerlerini geçirmelidir;
- birkaç dilde sıradan mesajlar ve takma adlar üzerinde denenir. Bunların kayda değer bir kısmını engelleyecekse RaidProtect sizi örneklerle uyarır ve bir sınırın ötesinde kaydetmeyi reddeder;
- tüm mesajları engelleyecek ya da zaten bir kopyası bulunan bir kural reddedilir.

Düzeltilmesi gereken bir kural kaydetmeyi engeller: ekran hangisi olduğunu ve nedenini söyler.

### Kaydedin {#rules-save}

Değişiklikleriniz “**Kaydet**” düğmesine tıklayana kadar beklemede kalır: ardından tek seferde Discord'a gönderilir. “**Değişiklikleri at**” son kaydedilen sürüme döner. Automod ekranı kaydedilmemiş değişiklikleri, onları kimin yaptığıyla birlikte hatırlatır.

:::warning
RaidProtect'in AutoMod kurallarını oluşturmak için **Sunucuyu Yönet** iznine, timeout uygulamak için de **Üyelere Zaman Aşımı Uygula** iznine ihtiyacı vardır.
:::

### Diğer yöneticilerin kuralları {#rules-adopt}

RaidProtect bir yöneticinin ya da başka bir botun oluşturduğu kelime kurallarını değiştirmez. Bunlar “**Diğer yöneticilerin kuralları**” bölümünde listelenir.

RaidProtect'ten yönetmek için “**Bir kuralı devral…**” menüsünden birini seçin: kelimeleri, regex'leri, istisnaları ve mesajıyla tek bir kural olur, orijinali de RaidProtect'in kuralları oluşturulduktan sonra silinir.

## 🔗 Diğer sunucular {#servers}

**Diğer sunucular** filtresi, başka Discord sunucularına yönlendiren her şeyi denetler: **davetler**, **iletilen mesajlar**, **kanal bağlantıları** ve **etkinlik bağlantıları**, ayrıca üyelerinizin gösterdiği **sunucu etiketleri**. Ortaklarınıza dokunmadan başıboş reklamı ve rakip ya da kötü niyetli sunucuları engeller.

### Nasıl çalışır? {#servers-working}

Üç davranış ayrı ayrı ayarlanır ve her biri şu modlardan birinde olur:

- “**Devre dışı**”: hiçbir şey filtrelenmez.
- “**Kara liste**”: listedeki sunucular reddedilir, diğerleri geçer.
- “**Beyaz liste**”: yalnızca listedeki sunucular geçer, diğerlerinin hepsi reddedilir.
- “**Tümü reddedilir**”, yalnızca davetler için: Discord, listelerinizi dikkate almadan her daveti gönderilmeden önce reddeder. Bu, “**Davetler**” [hazır kuralıdır](#rules-catalog).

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

## 👤 Üye profilleri {#profile}

**Üye profilleri** kuralları sorunlu adları yakalar: üye listesinin en üstüne çıkmak için kullanılan semboller, süslü harfler, başka alfabeler ya da seçtiğiniz kelimeler ve regex'ler. Üye **Discord tarafından karantinaya alınır**: adı eşleştiği sürece yazamaz, tepki veremez ve sesli kanallara katılamaz. Adını değiştirdiği anda karantina kalkar.

Discord sunucu başına yalnızca **bir profil kuralı** kabul eder, en fazla 10 regex ve 1.000 kelimeyle. RaidProtect tüm profil kurallarınızı buna yerleştirir, **10 kurala** kadar: “**Discord'daki profil kuralı**” kullanılan yeri gösterir. [Premium](/tr/premium) ile RaidProtect, buna sığmayanları [kendisi uygular](#profile-raidprotect).

Açmak için Automod'da “**Üye profilleri**” yanındaki “**Yapılandır**” düğmesine tıklayın.

<Settings start="profileRules" />

### Kural ekleyin {#profile-add}

“**Kural ekle…**” menüsünden kural türünü seçin:

| Tür | Kuralın yakaladığı |
| --- | --- |
| **Kelime listesi** | Kelimelerden birini içeren adlar. [Mesajlarla](#rules-add) aynı sınırlar ve aynı jokerler. |
| **Regex** | Regex'lerden birinin bir eşleşme bulduğu adlar. En fazla 10, Discord'un lehçesinde. |
| **Hoisting** | Üye listesinin en üstüne çıkmak için bir sembolle (`!`, `.`, `(`…) başlayan adlar. |
| **Addaki özel karakterler** | Aramadan ve filtrelerden kaçan süslü harflerle yazılmış adlar (𝓐, Ⓐ, Ａ, ᴀ). |
| **Addaki izin verilen alfabeler** | Seçilenlerden başka bir alfabeyle yazılmış adlar (Latin, Kiril, Yunan, İbrani, Arap, Kore, Japon, Çin, Tay, Hint). Rakamlar, noktalama işaretleri ve emojiler her zaman geçer. |

Son üçü hazır kurallardır, RaidProtect bunları [mesajlardakiler](#rules-catalog) gibi sürdürür.

### Muaf roller ve yeniden adlandırma rolü {#profile-common}

İki ayar tüm profil kurallarınız için geçerlidir. Bunlar “**Üye profilleri**” ekranının üst kısmında seçilir:

| Ayar | Etki |
| --- | --- |
| “**Muaf roller**” | Üyeleri adları yüzünden asla karantinaya alınmaz. En fazla 20 rol. |
| “**Yeniden adlandırma rolü**” | Karantinadaki üyelere verilir, adları düzeltilir düzeltilmez geri alınır. **Takma Adı Değiştir** izniyle adlarını kendileri düzeltebilirler. “**Benim için bir tane oluştur**” yalnızca bu izne sahip bir rol oluşturur. |

:::warning
Yeniden adlandırma rolünü verebilmek için RaidProtect'in **Rolleri Yönet** iznine ihtiyacı vardır ve rolü yeniden adlandırma rolünün üzerinde olmalıdır. Moderasyon izinleri olan ya da bir entegrasyonun yönettiği bir rol asla verilmez. Bir sorun varsa ekran uyarır.
:::

### Bir profil kuralının ayarları {#profile-settings}

Adını, nedenini, izin verilen kelimelerini ve bir kelime ya da regex kuralıysa örneklerini ayarlamak için “**Bir kuralı düzenle…**” menüsünde bir kurala tıklayın. Bir kelime ya da regex kuralı, karantinanın üstüne neden gerekçe gösterilerek bir “**Ek yaptırım**” da uygulayabilir. “**Yok, yalnızca karantina**” yaptırım uygulamaz. Hazır kurallar yaptırım olmadan karantinaya alır.

Profil kuralları, mesaj kurallarıyla aynı [kontrollerden](#rules-checks) ve aynı [kayıttan](#rules-save) geçer.

### Otomatik yeniden adlandırma <span className="badge-premium">Premium</span> {#profile-rename}

[Premium](/tr/premium) ile RaidProtect, karantinaya alınan bir üyenin takma adını kendisi düzeltebilir, bu da karantinayı kaldırır. “**Otomatik yeniden adlandırma**” anahtarı üç hazır kuralın her birinin ekranında bulunur:

| Kural | RaidProtect'in yaptığı |
| --- | --- |
| **Hoisting** | Takma adın başındaki sembolleri kaldırır. |
| **Addaki özel karakterler** | Süslü harfleri sıradan harflerle değiştirir. |
| **Addaki izin verilen alfabeler** | Diğer alfabelerin harflerini kaldırır ya da üyenin başka bir adını (görünen adını veya kullanıcı adını) kullanır. |

Bir üye ancak kural tarafından karantinaya alındıktan sonra yeniden adlandırılır. Uygun bir ad bulunamazsa bunun yerine [yeniden adlandırma rolünü](#profile-common) alır.

:::warning
RaidProtect'in bir üyeyi yeniden adlandırmak için **Takma Adları Yönet** iznine ihtiyacı vardır. Bu izin yoksa yeniden adlandırma duraklatılır ve ekran bunu belirtir.
:::

### RaidProtect'in uyguladığı profil kuralları <span className="badge-premium">Premium</span> {#profile-raidprotect}

[Premium](/tr/premium) ile bir profil kuralının, tüm kurallarınkine ek olarak kendi muaf rolleri olabilir: kuralın ekranında “**İzin verilen kelimeler ve istisnalar**” yanındaki “**Düzenle**” düğmesine tıklayın. Discord bunu yapamaz, bu yüzden Discord'un profil kuralına sığmayanlar gibi bu kuralı da RaidProtect kendisi uygular.

Üyelerin adları sunucuya katıldıklarında ve her değişiklikte denetlenir. Reddedilen bir ad, üyeyi [Jail rolüyle](./sanctions.mdx#jail) karantinaya alır ve adı sorun olmaktan çıktığı anda karantina kalkar. Yapılandırılmış bir Jail rolü yoksa bu kurallar kimseyi karantinaya almaz: ekran bunu bildirir.

### Bir yöneticinin profil kuralı {#profile-adopt}

Bir yönetici ya da başka bir bot sunucunun profil kuralını zaten oluşturmuşsa tek yeri o tutar: o var olduğu sürece kurallarınız sığmaz (Premium ile [bunları RaidProtect uygular](#profile-raidprotect)). Onu “**Bir kuralı devral…**” menüsünden seçin: kelimeleri ve regex'leri sizin kurallarınız olur, muaf rolleri tüm profil kurallarınızın muaf rolleri olur, orijinali de kayıt sırasında, RaidProtect'in kuralı oluşturulmadan hemen önce silinir.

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
- “**RaidProtect'in izin verdiği kelimeler**”: Discord listelerinin sunucunun dilinde yanlışlıkla engellediği kelimeler. Fransızca için bir liste, “retard” (Fransızcada “gecikme”) kelimesine ve tüm biçimlerine izin verir. Bunu izin verilen kelimeler penceresinde işaretleyin. RaidProtect bu listeleri güncel tutar: [Premium](/tr/premium) ile ya da Premium olmadan “**Kuralları güncelle**” düğmesine tıkladığınızda son sürüme geçerler.
- “**En çok engellenen kelimeler**” <span className="badge-premium">Premium</span>: Discord listelerinde son 30 günde en çok mesajı engelleyen 20 kelime. İzin verilen kelimelerinize eklemek için bunları “**İzin ver**” menüsünden seçin. RaidProtect yalnızca kelimeyi saklar, mesajı asla.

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

## Sık sorulan sorular {#faq}

### Discord sunucumda bağlantıları nasıl engellerim?

`/settings` > Koruma > Automod > Bağlantılar bölümünde “**Bağlantıları engelle**” seçeneğini etkinleştirin, [izin verilen alan adlarınızı](#links-domains) ekleyin ve kaydedin. Bağlantıların geçmesini ve yalnızca tehlikeli olanların silinmesini istiyorsanız bunun yerine [bağlantı taramasını](#links-scan) etkinleştirin.

### Ortaklarım davetlerini hâlâ paylaşabilir mi?

Evet. Onları Diğer sunucular filtresinin beyaz listesine ekleyin ya da kara liste dışında bırakın. Ortaklıklarınızı yayımladığınız [kanalı yok sayabilirsiniz](#servers-ignored) de.

### Bir üye reddedilen etiketi kaldırırsa ne olur?

Karantinası otomatik olarak kalkar.

### Moderatörler filtrelenir mi?

Hayır. Sunucuyu Yönet veya Mesajları Yönet iznine sahip üyeler Diğer sunucular filtresinin hedefi olmaz.
