---
title: "Discord AutoMod: bağlantı, kelime ve görsel filtresi"
heading: "AutoMod: bağlantı, kelime ve görselleri filtreleme"
sidebar_label: Automod
description: "Sunucunuzdaki dolandırıcılık bağlantılarını, yasaklı kelimeleri, davetleri ve sahte görselleri RaidProtect üzerinden ayarladığınız AutoMod ile engelleyin."
keywords: ["küfür engel", "argo", "yasaklı kelime", "hakaret", "filtre", "kelime engelleme", "link engel", "reklam engel", "davet engelleme"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Bir [dolandırıcılık](/learn/discord-scams) bağlantısı, bir hakaret ya da başka bir sunucuya davet her saatte paylaşılabilir, hiçbir moderatör yokken bile. RaidProtect'in **Automod**'u bu içerikleri kendi filtreleriyle ve **Discord AutoMod**'unun filtreleriyle, tek bir ekranda toplayarak kendiliğinden kaldırır. Her filtrenin, mesajın yazarına uygulanan kendi yaptırımı vardır.

<InBrief>

- <BotIcon name="Filter" />**Ne işe yarar:** istemediğiniz bağlantıları, dosyaları, kelimeleri, davetleri ve takma adları engeller.
- <BotIcon name="ScamLens" />**Varsayılan:** [Görseller](#images) filtresi etkindir. Diğerlerini ihtiyacınıza göre açarsınız.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Koruma', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Automod nasıl çalışır? {#working}

Neredeyse aynı adı taşıyan iki araç vardır:

- **Discord'un AutoMod'u** Discord'a yerleşiktir. Mesajı **gönderilmeden önce** engeller: kimse görmez. RaidProtect kurallarını sizin için oluşturur ve ayarlar.
- **RaidProtect'in Automod'u** tüm filtreleri bir araya getiren ekrandır. Discord'un sunmadığı filtrelerde RaidProtect mesajı okur ve **gönderildikten hemen sonra** siler.

Filtreler, ekranda göründükleri sırayla şunlardır:

| Filtre | Neyi hedefler | Kim uygular |
| --- | --- | --- |
| [Görseller](#images) | Bilinen sahte görseller | RaidProtect |
| [Dosyalar](#files) | `.exe` gibi reddedilen uzantılar | RaidProtect |
| [Bağlantılar](#links) | Tüm bağlantılar ya da yalnızca tehlikeli olanlar | Engellemeyi Discord, taramayı RaidProtect yapar |
| [Mesajlar](#rules) | Kelimeler, regex'ler ve hazır kurallar | Discord, ayrıca <PremiumTag /> ile RaidProtect |
| [Diğer sunucular](#servers) | Davetler, iletilen mesajlar ve sunucu etiketleri | RaidProtect, tüm davetler reddedilirse Discord |
| [Üye profilleri](#profile) | Sorunlu takma adlar | Discord, ayrıca <PremiumTag /> ile RaidProtect |
| [Discord filtreleri](#discord) | Spam, mention spam'i ve işaretli kelimeler | Discord |

## <BotIcon name="Settings" />Automod'u yapılandırın {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Koruma**” sekmesini açın.
3. “**Automod**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Ayarlamak istediğiniz filtrenin yanındaki “**Yapılandır**” düğmesine tıklayın.

<Settings start="automod" />

Bir filtre kapalı olduğu sürece ekranının altında bunu hatırlatan bir not görünür: “**Filtre devre dışı**: yukarıdaki kurallar uygulanmıyor”, yanında bir “**Etkinleştir**” düğmesiyle. Değiştirdiğiniz bir filtrenin ekranından onu etkinleştirmeden çıkarsanız RaidProtect, ayrılmadan önce etkinleştirmeyi önerir (“**Devre dışı bırak**” önceden seçilidir).

## <BotIcon name="ScamLens" />Sahte görseller {#images}

**Görseller** filtresi hiçbir şey ayarlamadan **varsayılan olarak etkindir**.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens, bilinen sahte görselleri (kripto dolandırıcılıkları, sahte çekilişler, sahte casino promosyonları) siler ve yazarlarına yaptırım uygular. Nasıl çalıştığını, yaptırım seçimini ve görsel kataloğunu keşfedin.

</FeatureCard>

## <BotIcon name="Rules" />Dosya uzantıları {#files}

**Dosya uzantıları** filtresi, uzantısı reddedilen dosyaları siler. Bazı uzantıları engelleyebilir (kara liste) ya da yalnızca bazılarına izin verebilirsiniz (beyaz liste), tüm sunucuda veya kanal kanal.

- Ekibiniz (**Sunucuyu Yönet** veya **Mesajları Yönet** izinleri) asla hedef alınmaz.
- İletilen bir mesajdaki dosyalar da sayılır.
- Bir alt başlık, kanalının kurallarına uyar.

### Yapılandırma {#files-config}

<SettingsPath to={['Koruma', 'Automod', 'Dosyalar']} />

1. Sağ üstteki anahtarla filtreyi etkinleştirin.
2. “**Tüm sunucu**” altında bir mod seçin: “**Kapalı**”, “**Kara liste**” ya da “**Beyaz liste**”.
3. **Gruplar** işaretleyin: Çalıştırılabilir dosyalar, Görseller, Videolar, Ses, Arşivler, Belgeler.
4. Gerekirse virgülle ayrılmış başka uzantılar yazın, örneğin `exe, msi`. Nokta isteğe bağlıdır.

Bir kural, gruplara ek olarak en fazla 50 serbest uzantı kabul eder.

<Settings start="files" />

:::warning
Uzantısız bir beyaz liste hiçbir dosyayı kabul etmez: gönderilen her dosya silinir.
:::

### Kanal ve kategori kuralları {#files-channels}

“**Kanal ekle, düzenle veya kaldır**” seçici her şey için kullanılır:

- **Kural eklemek:** “**Kanal ekle**”yi, ardından bir kanal, alt başlık ya da kategori seçin. Bir kategori kuralı tüm kanalları için geçerlidir.
- **Kuralı düzenlemek:** ayarlanmış bir kanalı seçin.
- **Kuralı kaldırmak:** “**Sil**” modunu seçin.

Kurallar birbirine eklenir: hiçbir kuralın anmadığı bir uzantı tüm kurallardan geçer. Birden fazla kural aynı uzantıyı anıyorsa **en kesin olanı** karar verir: kanal, sonra kategori, sonra sunucu. Örneğin bir kanalda izin verilen `.exe`, sunucunun kara listesine rağmen geçer.

| | Ücretsiz | <PremiumTag /> |
|---|---|---|
| **Kanal kuralları** | 1 (ayarlanan ilk kanal) | 20 kanal veya kategori |
| **Kategori kuralı** | Hayır | Evet |

Premium olmadan fazla kurallar korunur ama etkin değildir.

### Bozuk dosyalar {#files-disguised}

Yeniden adlandırılarak görsel ya da video gibi gösterilen bir dosya (`.png` olarak adlandırılmış bir `.exe`) tanınır: Discord onu gerçek bir görsel olarak okuyamaz.

Beyaz liste onu her zaman reddeder. “**Bozuk dosyaları her zaman reddet**” seçeneği ise beyaz liste olmasa bile onu tüm kanallarda siler.

### Yaptırım {#files-sanction}

Reddedilen her dosya mesajıyla birlikte silinir. “**Silinen mesajların yaptırımı**” içinde ayrıca yazarı için bir yaptırım ya da “**Yalnızca mesaj silinir**” seçin. Yaptırım, üye başına dakikada en fazla bir kez uygulanır.

Silinen her mesaj, ilgili dosya, kanal ve uzantıyla birlikte [moderasyon loglarınıza](./moderation.mdx#logs) yazılır. Yaptırımlar, [yaptırım geçmişinde](./sanctions.mdx) “Reddedilen uzantılı dosya” nedeniyle görünür.

### İstisnalar {#files-ignored}

Ekranın altında, dosyaları her zaman geçen rolleri ve üyeleri seçmek için “**İstisnalar**” yanındaki “**Düzenle**”ye tıklayın, her seçici için en fazla 25. Bir kanal için bunun yerine ona [kendi kuralını](#files-channels) verin.

## <BotIcon name="Search" />Bağlantılar {#links}

**Bağlantılar** ekranı, mesajlarda paylaşılan bağlantılarla ilgili her şeyi bir araya getirir. İki yöntem vardır:

- **[Bağlantıları engelleme](#links-block):** izin verdikleriniz dışında tüm bağlantılar reddedilir.
- **[Bağlantıları tarama](#links-scan):** bağlantılar geçer, RaidProtect yalnızca sorunlu olanları siler.

İkisini birden etkinleştirebilirsiniz: tarama, engellemenin geçirdiklerini (muaf roller ve kanallar, izin verilen alan adları) o zaman denetler. [İzin verilen alan adları](#links-domains) için tek bir liste ikisinde de geçerlidir.

<SettingsPath to={['Koruma', 'Automod', 'Bağlantılar']} />

<Settings start="links" />

### Bağlantıları engelleme {#links-block}

Discord, bağlantı içeren her mesajı gönderilmeden önce reddeder; [izin verilen alan adlarınız](#links-domains) ve [GIF siteleri](#links-gifs) hariç.

Bu, Mesajlar bölümündeki “**Bağlantılar**” [hazır kuralıdır](#rules-catalog): aynı ayarlara (istisnalar, yazara mesaj, yaptırım) sahiptir ve “**Kaydet**”e tıkladığınızda Discord'a gönderilir.

#### GIF {#links-gifs}

Discord'da seçilen bir GIF aslında bir bağlantıdır. Bu yüzden kural **Tenor**, **Klipy**, **Giphy** ve **Imgur** sitelerine izin verir. Bunlardan birini engellemek için “**İzin verilen GIF ve görsel siteleri**” içinde işaretini kaldırın, ardından kaydedin.

### Bağlantı taraması {#links-scan}

RaidProtect paylaşılan her bağlantıyı, kısaltılmış ya da `https://` olmadan yazılmış olsa bile hedefine kadar izler ve zararlı site listeleriyle karşılaştırır. Düzenlenen mesajlar da denetlenir. Tarama varsayılan olarak kapalıdır.

<SettingsPath to={['Koruma', 'Automod', 'Bağlantılar', 'Bağlantı taraması']} />

1. Sağ üstteki anahtarla taramayı etkinleştirin.
2. “**Silinen bağlantılar**” içinde RaidProtect'in sileceklerini işaretleyin.
3. “**İşlem**” içinde sonrasında ne olacağını seçin.

<Settings start="linkScan" />

| Bağlantı türü | Neleri kapsar | Başlangıçta |
| --- | --- | --- |
| **Tehlikeli bağlantılar** | Kimlik avı, dolandırıcılık, virüs ya da üyelerin IP adresini kaydeden IP logger. | Silinir |
| **Şüpheli bağlantılar** | Bilinen bir siteyi taklit eder ya da olağandışı yönlendirir. Kanıt yok: site dürüst olabilir. | Bildirilir |
| **Yetişkin siteleri** | Pornografi ve erotizm. | Geçer |
| **Rahatsız edici siteler (gore)** | Gerçek şiddet, yaralanmalar. | Geçer |
| **Kumar** <PremiumTag /> | Casinolar ve çevrimiçi bahis. | Geçer |
| **Flört siteleri** <PremiumTag /> | Tinder, Badoo, Meetic ve diğer flört siteleri. | Geçer |
| **Korsan içerik** <PremiumTag /> | Yasa dışı paylaşılan filmler, diziler, oyunlar ve yazılımlar. | Geçer |
| **Kısaltılmış bağlantılar ve yönlendirmeler** <PremiumTag /> | bit.ly ve benzerleri ya da başka bir siteye götüren bağlantı. | Geçer |

- İşaretini **kaldırdığınız** tehlikeli ya da şüpheli bir bağlantı ekibinize bildirilmeye devam eder.
- Yetişkin siteleri ve rahatsız edici siteler **18+ kanallarda** serbest kalır.
- **Kısaltılmış bağlantı** her zaman izlenir: tehlikeli bir siteye çıkıyorsa Premium olmadan da tehlikeli bağlantı gibi işlenir.

### İşlem {#links-action}

İşlem, işaretlenen tüm bağlantılar için geçerlidir:

- “**Yalnızca mesaj silinir**”: mesaj yaptırım uygulanmadan kaybolur.
- “**Sil ve uyarı gönder**”: mesaj kaybolur ve ekibiniz yaptırımı [uyarıdan](#links-alerts) seçer.
- **Bir yaptırım:** mesaj kaybolur ve yazarına, seçtiğiniz süreyle otomatik olarak yaptırım uygulanır. Bir üyeye dakikada en fazla bir yaptırım uygulanır.

Silinen bir mesajın yazarı, kanalda 8 saniye sonra silinen kısa bir mesajla bilgilendirilir. Bunu “**Uyarılar**” bölümünden kapatabilirsiniz.

### Uyarılar {#links-alerts}

Her uyarı bir [bildirimdir](./reports.md): bağlantıyı, gittiği adresi ve nedeni gösterir. Ekibiniz onu üstlenir, ardından şunları yapabilir:

- bir yaptırım seçmek;
- “**Mesajı sil**” ile mesajı silmek (**Mesajları Yönet** izni);
- “**Bu alan adına izin ver**” ile siteyi ileride geçirmek (**Sunucuyu Yönet** izni).

Uyarılar [bildirim kanalınıza](./reports.md#config-channel), yoksa moderasyon loglarınıza gelir. Başka bir kanal veya bahsedilecek rolü seçmek ya da kimseden bahsetmemek için “**Uyarılar**” yanındaki “**Düzenle**” düğmesine tıklayın. En fazla 5 dakikada bir bahsetme gönderilir.

### İzin verilen alan adları {#links-domains}

Aynı liste, alt alan adları dahil, hem engelleme hem tarama için geçerlidir. Alan adlarını `ornek.com` gibi, satır başına bir tane ya da virgülle ayırarak yazın. Her değişiklik hemen uygulanır.

Tarama izin verilen bir alan adını asla silmez, ama dikkatini yine de korur:

- zararlı site listelerinde yer alıyorsa bir uyarı alırsınız;
- başka bir siteye yönlendiriyorsa hedef denetlenir.

**Sınırlar:** 25 alan adı, <PremiumTag /> ile 100.

### Davetler {#links-invites}

Discord davetleri [Diğer sunucular](#servers) bölümünden ayarlanır, Bağlantılar ekranı ise onlara ne olduğunu hatırlatır. “**Bağlantıları engelle**” etkin olduğunda:

- Diğer sunucular onları bir listeyle ayıklıyorsa engelleme onları geçirir ve kararı listeleriniz verir;
- aksi halde diğer bağlantılar gibi engellenirler.

Bağlantılar kuralındaki “**Davetleri de engelle**” seçeneği, listelerinizin kabul ettikleri dahil tüm davetleri reddeder.

### Bağlantı test etme {#links-test}

Tarama ekranının altında “**Bağlantı test et**”e tıklayın ve adresi yapıştırın: RaidProtect onu izler ve hiçbir şeyi silmeden ne yapacağını söyler.

### İstisnalar {#links-ignored}

Varsayılan olarak tarama ne ekibinizi (**Sunucuyu Yönet** veya **Mesajları Yönet** izinleri) ne de botları denetler. “**İstisnalar**” içinde şunları yapabilirsiniz:

- onları dahil etmek, sunucu sahibi hariç;
- bağlantıları her zaman geçen kanalları, rolleri ve üyeleri seçmek.

Bir bota asla yaptırım uygulanmaz, yalnızca mesajı silinir.

### Gelişmiş ayarlar <span className="badge-premium">Premium</span> {#links-advanced}

<PremiumTag /> ile her bağlantı türünün kendi eylemi vardır: bildirmek, silmek, silip uyarmak ya da silip yaptırım uygulamak. 18+ kanallarda izin verilen temaları da siz seçersiniz.

## <BotIcon name="Custom" />Mesajlar {#rules}

**Mesajlar** kuralları kelimeleri, regex'leri (metin kalıplarını) ya da RaidProtect'in [hazır kurallarını](#rules-catalog) engeller. [Discord filtreleri](#discord) gibi, Discord'un AutoMod'u üzerinden çalışır: mesaj gönderilmeden önce engellenir.

Discord sunucu başına yalnızca **6 kelime kuralı** kabul eder. RaidProtect tüm kurallarınızı, **25 kurala** kadar, bunların içine yerleştirir. “**Discord'daki yer**”, 6'nın kaçının kullanıldığını gösterir; diğer yöneticilerin ya da botların kuralları dahil. <PremiumTag /> ile RaidProtect, buraya sığmayan kuralları [kendisi uygular](#rules-raidprotect).

<SettingsPath to={['Koruma', 'Automod', 'Mesajlar']} />

<Settings start="contentRules" />

### Kural ekleyin {#rules-add}

Kural türünü “**Kural ekle…**” menüsünden seçin:

| Tür | Kuralın engelledikleri |
| --- | --- |
| **Kelime listesi** | Kelimelerden ya da ifadelerden birini içeren mesajlar, satır başına bir tane. |
| **Regex** | Regex'lerden birinin bir bölüm bulduğu mesajlar, satır başına bir regex. Deneyimliler için: yanlış yazılmış bir regex sıradan mesajları engeller. |
| **Bahsetmeler** | Bir mesajda yazılan üye ve rol bahsetmeleri: seçilenler dışındakilerin hepsi ya da yalnızca seçilenler. |
| **Hazır kural** | Bkz. [Hazır kurallar](#rules-catalog). |

- **Joker karakterler:** `kelime*`, “kelime” ile başlayan her şeyi, `*kelime*` onu içeren her şeyi engeller.
- **Kelimeler ve regex birlikte:** bir kelime kuralına regex de eklenebilir, tersi de geçerlidir. Ekranında bir “**Engellenen kelimeler**” satırı ve bir “**Regex**” satırı bulunur; ikisinden biri bir şey bulur bulmaz mesajı engeller.
- **Bahsetmeler:** bir yanıtın ping'i her zaman geçer; `@everyone` ve `@here` kapsam dışıdır.
- **Örnek:** [kontroller](#rules-checks) için engellenecek bir mesaj önerilir.

Mesaj kurallarında 25 kuralı aştığınızda, yenisini eklemek için birini silin.

<details>
<summary>Kural sınırları ve regex sözdizimi</summary>

| Öğe | Sınır |
| --- | --- |
| **Engellenen kelimeler** | Kural başına 1.000, her biri en fazla 60 karakter |
| **Regex** | Kural başına 10, her biri en fazla 260 karakter |
| **Bahsetme kuralındaki üyeler ve roller** | 25 üye ve 25 rol |
| **İzin verilen kelimeler** | Kural başına 100, her biri en fazla 60 karakter |
| **İstisnalar** | 25 rol ve 25 kanal ya da kategori |
| **Örnekler** | Engellenecek 10 ve geçirilecek 10 mesaj |

Regex'ler Discord'un lehçesinde (Rust) yazılır: ileri veya geri bakış ve geri başvuru yoktur. Önce [regex101](https://regex101.com/?flavor=rust) üzerinde deneyin. Discord'un reddedeceği bir regex, kayıttan önce ilgili bölümle birlikte bildirilir.

</details>

### Hazır kurallar {#rules-catalog}

RaidProtect bu kuralları sizin için yazar ve güncel tutar:

| Kural | Engelledikleri |
| --- | --- |
| **Yerel emojiler** | Bayraklar dahil Unicode emojiler (😀, 🎉…). Sunucuların özel emojileri ve “**İzin verilen emojiler**” bölümüne eklediğiniz emojiler geçer. |
| **İzin verilen alfabeler** | Seçilenlerden başka bir alfabeyle yazılan mesajlar (Latin, Kiril, Yunan, İbrani, Arap, Korece, Japonca, Çince, Tay, Hint). Rakamlar, noktalama işaretleri ve emojiler her zaman geçer. |
| **Zalgo** | Üst üste yığılmış aksanlarla aşırı yüklenmiş ve komşu mesajlara taşan metin. |
| **Görünmez karakterler** | Filtreleri atlatmak ya da boş mesaj göndermek için kullanılan görünmez boşluklar. |
| **Bağlantılar** | Bağlantı içeren mesajlar; gizlenmiş bağlantılar ve dolandırıcılıkların en çok kullandığı alan adı uzantılarına (`.top`, `.cfd`, `.sbs`, `.xin`…) `https://` olmadan yazılmış bağlantılar dahil. |
| **Davetler** | Sunucunuzun özel adresi dışındaki tüm Discord davetleri. |
| **Biçimlendirme** | Seçilen biçimlendirme: büyük başlıklar, küçük metin, alıntılar, listeler, kod blokları, spoiler'lar, gizlenmiş bağlantılar. |

Bu kurallardan ikisi Automod'da başka yerlerden de etkinleştirilir:

- **Bağlantılar**, [Bağlantılar](#links-block) ekranından. [İzin verilen alan adlarınıza](#links-domains) uyar ve sitelerinin işaretini kaldırmadıkça [GIF'leri](#links-gifs) geçirir.
- **Davetler**, [Diğer sunucuların](#servers-working) “**Tümü reddedilir**” moduyla.

Bir kuralın yeni sürümü olduğunda “**Sürüm**” satırı bunu söyler. Premium olmadan “**Güncelle**”ye tıklayın. <PremiumTag /> ile kural son sürüme kendiliğinden geçer.

### Bir kuralın ayarları {#rules-settings}

“**Bir kuralı düzenle…**” içinde bir kurala tıklayarak şunları ayarlayın:

| Ayar | Etki |
| --- | --- |
| “**İzin verilen kelimeler & İstisnalar**” | Kuralın geçirdiği kelimeler, roller ve kanallar. |
| “**Ad, mesaj ve neden**” | Kuralın adı, engellenen mesajın yazarına Discord'un mesajı yerine gösterilen mesaj ve yaptırımlara eklenen neden. |
| “**Yaptırım**” | Kural bir mesajı engellediğinde uygulanan RaidProtect yaptırımı. Yeni bir kural 10 dakikalık timeout ile başlar. “**Yok, yalnızca mesaj engellenir**” yaptırım uygulamaz. |
| “**Örnekler**” | Kuralın engellemesi gereken mesajlar ve geçirmesi gereken, benzer başka mesajlar. Geçirilmesi gereken bir mesaj engellendiğinde ekran, sorumlu kelimeyi ya da regex'i belirtir. |

- **İzin verilen kelimeler:** engellenen bir kelimeyi içerseler bile kuralı asla tetiklemezler. `*` jokerleri kabul edilir. Zalgo, Görünmez karakterler ve Biçimlendirme kurallarında yoktur.
- **İstisnalar:** roller ile kanallar ya da kategoriler seçin, her birinden en fazla 25. Bir kategori tüm kanallarını kapsar. Tek bir üye muaf tutulamaz. Discord kural başına 20 rol kabul eder: fazlası için kuralın [RaidProtect tarafından uygulanması](#rules-raidprotect) gerekir.
- **Kurala özel mesaj:** Discord'un 6 kuralından birine mal olur; yalnızca aynı mesajı taşıyan kurallarla paylaşılır.
- **Aynı mesajda birden fazla kural:** en ağır yaptırım uygulanır.

### Bir kuralın nerede uygulandığını öğrenin {#rules-placement}

Kuralın açıklamasının altındaki bir satır bunu söyler:

- “**Discord, “Mesajlar” kuralı**”: Discord uygular.
- “**RaidProtect**”: RaidProtect uygular, <PremiumTag /> ile.
- “**Uygulanmıyor**”, nedenle birlikte: Discord'un 6 kuralı dolu, istisna çok fazla ya da Discord'un okuyamadığı bir kalıp var.

Discord'un 6 kuralı dolduğunda yerler en eski kurallara gider. Premium olmadan liste bunu bildirir: bekleyebilecek bir kuralı devre dışı bırakın; kaydettiğinizde yeri sıradakine geçer.

### RaidProtect'in uyguladığı kurallar <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Discord'da yer bulamayan bir kural, aynı kelimeler, aynı istisnalar ve aynı yaptırımla RaidProtect tarafından uygulanır. Şu durumlarda böyle olur:

- Discord'un 6 kelime kuralı doluysa;
- kural 20'den fazla rolü muaf tutuyorsa;
- Discord kuralın kalıbını okuyamıyorsa;
- bir [profil kuralının](#profile-raidprotect) kendi istisnaları vardır ya da sunucunun profil kuralı bir yöneticiye veya başka bir bota aittir.

Discord bir mesajı gönderilmeden önce engeller. RaidProtect ise onu hemen ardından siler ve düzenlenen mesajları da denetler. **Yönetici** veya **Sunucuyu Yönet** iznine sahip üyeler, Discord'da olduğu gibi asla hedef alınmaz.

Listenin en üstündeki “**Çalıştırma bütçesi**”, bu kurallarca kullanılan payı gösterir. Bütçeyi aşacak bir kural reddedilir: kuralı hafifletin ya da başka birini devre dışı bırakın. Bir kuralın denetimi çok ağırlaşırsa RaidProtect onu durdurur ve ekranı bunu belirtir: yeniden başlatmak için kalıbını değiştirin.

Sunucu Premium'u kaybederse bu kurallar korunur ama artık uygulanmaz.

</PremiumCard>

### Kaydetmeden önceki kontroller {#rules-checks}

Kaydetmeden önce RaidProtect her kuralı sınar:

- **Örneklerinizde**, her değişiklikte: kural engellenecek mesajları engellemeli, diğerlerini geçirmelidir.
- **Birçok dilde sıradan mesajlarda ve takma adlarda.** Önemli bir bölümünü engelleyecekse RaidProtect sizi örneklerle uyarır ve bir sınırın ötesinde kaydetmeyi reddeder.
- **Diğer kurallara karşı:** tüm mesajları engelleyecek ya da zaten kopyası bulunan bir kural reddedilir.

Düzeltilmesi gereken bir kural kaydı engeller: ekran hangisi olduğunu ve nedenini söyler.

### Kaydedin {#rules-save}

Değişiklikleriniz “**Kaydet**”e tıklayana kadar beklemede kalır: ardından hepsi birden Discord'a gönderilir. “**Değişiklikleri at**” son kaydedilen sürüme döner. Automod ekranı, kaydedilmemiş değişiklikleri ve kimin yaptığını hatırlatır.

:::warning
RaidProtect'in AutoMod kurallarını oluşturmak için **Sunucuyu Yönet** iznine, timeout uygulamak için de **Üyelere Zaman Aşımı Uygula** iznine ihtiyacı vardır.
:::

### Diğer yöneticilerin kuralları {#rules-adopt}

RaidProtect bir yöneticinin ya da başka bir botun oluşturduğu kelime kurallarını değiştirmez. Bunlar “**Diğer yöneticilerin kuralları**” bölümünde listelenir.

Bir kuralı RaidProtect'ten yönetmek için “**Bir kuralı devral…**” içinden seçin: kelimeleri, regex'leri, istisnaları ve mesajıyla tek bir kural olur; orijinali, RaidProtect kuralları oluşturulduktan sonra silinir.

Devralınan bir kural Discord'da yer bulamazsa ekran, orijinalin yerine bir şey konmadan silineceği konusunda uyarır: ona yer açın ya da orijinali korumak için kuralı geri çekin.

## <BotIcon name="Invite" />Diğer sunucular {#servers}

**Diğer sunucular** filtresi, başka Discord sunucularına yönlendiren her şeyi denetler: **davetler**, **iletilen mesajlar**, **kanal bağlantıları** ve **etkinlik bağlantıları**, ayrıca üyelerinizin gösterdiği **sunucu etiketleri**. Ortaklarınıza dokunmadan başıboş reklamı ve rakip ya da kötü niyetli sunucuları engeller.

### Nasıl çalışır? {#servers-working}

Üç davranış ayrı ayrı ayarlanır:

| Davranış | Reddedilirse ne olur |
|---|---|
| **Davet** | Daveti içeren mesaj silinir. |
| **İletilen mesaj veya kanal bağlantısı** | O sunucudan iletilen veya kanallarından ya da etkinliklerinden birine bağlantı içeren mesaj silinir. |
| **Görüntülenen sunucu etiketi** | Üye, [Jail rolüyle](./sanctions.mdx#jail) **karantinaya** alınır. Etiketi kaldırdığı anda karantina kalkar. |

Her biri şu modlardan birini izler:

| Mod | Etki |
|---|---|
| “**Kapalı**” | Hiçbir şey filtrelenmez. |
| “**Kara liste**” | Listedeki sunucular reddedilir, diğerleri geçer. |
| “**Beyaz liste**” | Yalnızca listedeki sunucular geçer, diğerlerinin hepsi reddedilir. |
| “**Tümü reddedilir**”, yalnızca davetler için | Discord, listelerinize bakmadan her daveti gönderilmeden önce reddeder. Bu, “**Davetler**” [hazır kuralıdır](#rules-catalog). |

**Neler okunur.** `ptb.` ve `canary.` davet bağlantıları da sayılır. Bir embed'in, bileşenin ya da iletilen mesajın içine gizlenmiş davetler, sonradan düzenlenen mesajlar gibi okunur.

**Neler her zaman geçer.** Kendi sunucunuz, davetlerinden hangisi olursa olsun, ayrıca RaidProtect sunucularının davetleri ve etiketleri. Ekibiniz (**Sunucuyu Yönet** veya **Mesajları Yönet** izinleri) asla hedef alınmaz.

### Yapılandırma {#servers-config}

<SettingsPath to={['Koruma', 'Automod', 'Diğer sunucular']} />

Sağ üstteki anahtarla filtreyi etkinleştirin, ardından her davranış için bir mod seçin.

<Settings start="serverRefs" />

:::tip
Yalnızca ortaklarınızın davetlerine izin vermek için “**Davet**”i “**Beyaz liste**” olarak ayarlayın ve ortaklarınızı beyaz listeye ekleyin. Boş bir beyaz liste, diğer sunuculara giden tüm davetleri reddeder.
:::

### Sunucu listeleri {#servers-lists}

<SettingsPath to={['Koruma', 'Automod', 'Diğer sunucular', 'Listeler']} />

Bu ekran yukarıdan aşağıya şunları toplar: kara liste ve iki [anahtarı](#servers-switches), beyaz liste ve iki anahtarı, ardından [arkadaş ve grup davetleri](#servers-private). Her listenin, içerdiği sunucu sayısını gösteren “**Kara liste**” ve “**Beyaz liste**” seçicisi vardır.

1. Listenin seçicisinde “**Sunucu ekle**”yi seçin.
2. Hâlâ geçerli bir ya da birkaç daveti (örn. `discord.gg/ornek`) virgülle, boşlukla veya satır sonlarıyla ayırarak yapıştırın.

RaidProtect her sunucunun adını ve kimliğini okur. Tek başına bir kimlik kabul edilmez. Geçersiz ya da süresi dolmuş bir davet, diğerlerini engellemeden bildirilir. Diğer listede zaten bulunan bir sunucu liste değiştirir.

Sunucuları kaldırmak için listelerinin seçicisinde onları seçin.

**Sınırlar:** liste başına 25 sunucu, <PremiumTag /> ile liste başına 50. İkinci bir seçici, listenin 25 sunucudan sonrasını gösterir. Premium olmadan gri görünür ve 25 ek yeri duyurur. Ücretsiz plana dönen bir sunucu girişlerini korur.

#### Listelerin anahtarları {#servers-switches}

Dört anahtar, yer kaplamadan listeleri tamamlar. Her biri kendi listesinin bir girişi gibi okunur: “**Dahil et**” ekler, “**Kaldır**” çıkarır.

| Anahtar | Liste | Davetler üzerindeki etki |
|---|---|---|
| “**18+ sunucular**” | Kara | Discord'un 18+ olarak işaretlediği bir sunucuya gidenleri reddeder. |
| “**1.000 üyeden küçük sunucular**” | Kara | Küçük sunuculara gidenleri reddeder. |
| “**Doğrulanmış sunucular**” | Beyaz | Discord'un doğruladığı bir sunucuya (markalar, yayıncılar, içerik üreticileri) ve Discord Town Hall ile Discord Developers gibi Discord'un resmî sunucularına gidenleri kabul eder. |
| “**10.000 üyeden büyük sunucular**” | Beyaz | Büyük sunuculara gidenleri kabul eder. |

Kara listenin anahtarları yalnızca “**Davet**” kara listedeyse, beyaz listenin anahtarları yalnızca beyaz listedeyse işe yarar. Etkisiz kalan bir anahtar bunu adının altında belirtir.

Aktarılan mesajlar, kanal bağlantıları ve etiketler yalnızca sunucu kimliğini taşır: üye eşikleri ve 18+ denetimi bunları kapsamaz. Doğrulanmış sunucular ise beyaz listede ayarlanan diğer davranışlar için de geçerlidir.

<PremiumTag /> ile iki üye eşiği özelleştirilebilir: “**Dahil et**” yerine “**Yapılandır**” düğmesi gelir ve bir pencere açar. Orada anahtarı işaretler, üye sayısını (en fazla 1.000.000) yazarsınız. Boş bırakılırsa eşik varsayılan değerine döner: küçük sunucular için 1.000, büyükler için 10.000.

#### Arkadaş ve grup davetleri <span className="badge-premium">Premium</span> {#servers-private}

Bir arkadaş ya da özel grup daveti hiçbir sunucuya çıkmaz. Listeler ekranının altındaki “**Arkadaş ve grup davetleri**” seçicisi, “**Davet**” modu “**Kapalı**” değilse, bunların akıbetini ayrı olarak belirler:

- “**Listeye uy**” *(varsayılan)*: kara listede geçer, beyaz listede silinir.
- “**Her zaman izinli**”: liste ne olursa olsun kabul edilir.
- “**Her zaman silinir**”: liste ne olursa olsun silinir.

Premium olmadan her zaman listeye uyarlar.

### Yaptırım {#servers-sanction}

Reddedilen her mesaj silinir. “**Silinen mesajların yaptırımı**” içinde ayrıca yazarı için bir yaptırım ya da “**Yalnızca mesaj silinir**” seçin. Timeout, jail veya yasaklama için süresini de seçin.

Yaptırım, üye başına dakikada en fazla bir kez uygulanır: art arda birkaç davet yapıştıran bir üyeye yalnızca bir kez yaptırım uygulanır.

Mesaj [Discord AutoMod](./anti-spam.mdx#automod) tarafından zaten engellendiyse silinecek bir şey kalmaz: yaptırımımızı yalnızca Discord'unkinden daha ağırsa uygularız.

### İstisnalar {#servers-ignored}

“**İstisnalar**” ekranı, filtrenin her zaman geçirdiği her şeyi toplar; her seçici için en fazla 25. İlgili mesajlar ne silinir ne de yaptırım alır:

- “**Yok sayılan kanallar ve kategoriler**”: bu kanallardaki, alt başlıklarındaki ve bu kategorilerin kanallarındaki tüm mesajlar. Örneğin ortaklık kanalınız. Duyuru kanalları ve forumlar da seçilebilir.
- “**Yok sayılan roller**”: bu rollerden birini taşıyan bir üyenin tüm mesajları.
- “**Yok sayılan üyeler**”: bu üyelerin tüm mesajları. Ortaklarınızın davetlerini paylaşan ama Mesajları Yönet iznine sahip olmayan bir ekip üyeniz için kullanışlıdır.

Görüntülenen **sunucu etiketi** denetimi yok sayılan kanallarda da etkin kalır: yazdığı kanalı değil, üyeyi hedefler.

### Loglar {#servers-logs}

Her yaptırım ve her karantina, ilgili sunucu ve kanalla birlikte [moderasyon loglarınıza](./moderation.mdx#logs) yazılır. Yaptırımsız silinen bir mesaj (“**Yalnızca mesaj silinir**”) da kaydedilir.

Yaptırımlar, şu gerekçelerden biriyle [yaptırım geçmişinde](./sanctions.mdx) görünür:

- “Reddedilen sunucuya davet”;
- “Reddedilen arkadaş veya grup daveti” <PremiumTag />;
- “Reddedilen sunucudan aktarılan mesaj veya kanal bağlantısı”;
- “Reddedilen sunucu etiketi”.

## <BotIcon name="User" />Üye profilleri {#profile}

**Üye profilleri** kuralları sorunlu adları yakalar: üye listesinin en üstüne çıkmak için kullanılan semboller, süslü harfler, başka alfabeler ya da seçtiğiniz kelimeler ve regex'ler.

Üye **Discord tarafından karantinaya alınır**: adı eşleştiği sürece yazamaz, tepki veremez ve bir ses kanalına katılamaz. Adını değiştirdiği anda karantina kalkar.

Discord sunucu başına yalnızca **bir profil kuralı** kabul eder; en fazla 10 regex ve 1.000 kelime. RaidProtect tüm profil kurallarınızı oraya yerleştirir, en fazla **10 kural**: “**Discord'un profil kuralı**” kullanılan yeri gösterir. <PremiumTag /> ile RaidProtect, buraya sığmayanları [kendisi uygular](#profile-raidprotect).

<SettingsPath to={['Koruma', 'Automod', 'Üye profilleri']} />

<Settings start="profileRules" />

### Kural ekleyin {#profile-add}

“**Kural ekle…**” menüsünden kuralın türünü seçin:

| Tür | Kuralın yakaladığı |
| --- | --- |
| **Kelime listesi** | Kelimelerden birini içeren adlar. [Mesajlarla](#rules-add) aynı sınırlar ve aynı jokerler. |
| **Regex** | Regex'lerden birinin bir eşleşme bulduğu adlar. En fazla 10, Discord'un lehçesinde. |
| **Hoisting** | Üye listesinin en üstüne çıkmak için bir sembolle (`!`, `.`, `(`…) başlayan adlar. |
| **Addaki özel karakterler** | Aramadan ve filtrelerden kaçan süslü harflerle yazılmış adlar (𝓐, Ⓐ, Ａ, ᴀ). |
| **Addaki izin verilen alfabeler** | Seçilenlerden başka bir alfabeyle yazılmış adlar (Latin, Kiril, Yunan, İbrani, Arap, Kore, Japon, Çin, Tay, Hint). Rakamlar, noktalama işaretleri ve emojiler her zaman geçer. |

Son üçü hazır kurallardır, RaidProtect bunları [mesajlardakiler](#rules-catalog) gibi sürdürür.

### Muaf roller ve yeniden adlandırma rolü {#profile-common}

Tüm profil kurallarınız için geçerli iki ayar vardır. “**Üye profilleri**” ekranının üstünden seçilirler:

| Ayar | Etki |
| --- | --- |
| “**Muaf roller**” | Üyeleri adları yüzünden asla karantinaya alınmaz. En fazla 20 rol. |
| “**Yeniden adlandırma rolü**” | Karantinadaki üyelere verilir, adları düzeltilir düzeltilmez geri alınır. **Takma Adı Değiştir** izniyle adlarını kendileri düzeltebilirler. “**Benim için bir tane oluştur**” yalnızca bu izne sahip bir rol oluşturur. |

:::warning
Yeniden adlandırma rolünü verebilmek için RaidProtect'in **Rolleri Yönet** iznine ihtiyacı vardır ve rolü yeniden adlandırma rolünün üzerinde olmalıdır. Moderasyon izinleri olan ya da bir entegrasyonun yönettiği bir rol asla verilmez. Bir sorun varsa ekran uyarır.
:::

### Bir profil kuralının ayarları {#profile-settings}

“**Bir kuralı düzenle…**” içinden bir kurala tıklayarak adını, gerekçesini, izin verilen kelimelerini ve, kelime ya da regex kuralıysa, örneklerini ayarlayın.

Kelime veya regex kuralı, karantinaya ek olarak gerekçesiyle birlikte bir “**Ek yaptırım**” da uygulayabilir. “**Yok, yalnızca karantina**” yaptırım uygulamaz. Hazır kurallar yaptırımsız karantinaya alır.

Profil kuralları, mesaj kurallarıyla aynı [kontrollerden](#rules-checks) ve aynı [kayıttan](#rules-save) geçer.

### Otomatik yeniden adlandırma <span className="badge-premium">Premium</span> {#profile-rename}

<PremiumTag /> ile RaidProtect, karantinadaki bir üyenin takma adını kendisi düzeltebilir ve karantina kalkar. “**Otomatik yeniden adlandırma**” anahtarı üç hazır kuralın her birinin ekranında bulunur:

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

<PremiumTag /> ile bir profil kuralının, tüm kuralların muaf rollerine ek olarak kendi muaf rolleri olabilir: kuralın ekranında “**İzin verilen kelimeler & İstisnalar**” yanındaki “**Düzenle**”ye tıklayın. Discord bunu yapamaz, bu yüzden RaidProtect bu kuralı kendisi uygular, tıpkı Discord'un profil kuralına sığmayanlar gibi.

Üyelerin adı katıldıklarında ve her değişiklikte kontrol edilir. Reddedilen bir ad, üyeyi [Jail rolüyle](./sanctions.mdx#jail) karantinaya alır; adı sorun olmaktan çıkar çıkmaz karantina kalkar. Jail rolü ayarlı değilse bu kurallar kimseyi karantinaya almaz: ekran bunu belirtir.

### Bir yöneticinin profil kuralı {#profile-adopt}

Bir yönetici ya da başka bir bot sunucunun profil kuralını zaten oluşturduysa tek yeri o alır: o varken sizin kurallarınız oraya giremez. <PremiumTag /> ile RaidProtect yine de [bunları uygular](#profile-raidprotect).

Devralmak için “**Kuralı devral…**” içinden seçin:

- kelimeleri ve regex'leri sizin kurallarınız olur;
- muaf rolleri tüm profil kurallarınızın muaf rolleri olur;
- orijinal kural, kayıt sırasında, RaidProtect'inki oluşturulmadan hemen önce silinir.

## <BotIcon name="Discord" />Discord filtreleri {#discord}

**Discord filtreleri**, RaidProtect'ten ayarlanan Discord AutoMod'unun üç filtresidir. Discord bunları kendisi uygular: mesaj gönderilmeden önce engellenir ve kimse onu görmez.

- **Mention spam'i**: aynı anda çok fazla üyeden ve rolden bahseden bir mesajı engeller.
- **Spam**: Discord'un spam olarak tanıdığı mesajları engeller. Neyin spam olduğuna yalnızca Discord karar verir.
- **İşaretli kelimeler**: Discord'un güncel tuttuğu listelerdeki kelimeleri engeller.

<SettingsPath to={['Koruma', 'Automod', 'Discord filtreleri']} />

Bir filtre seçin, ardından anahtarıyla etkinleştirin. Hiç ayarlanmamış bir filtre kapalı başlar. RaidProtect'in Discord AutoMod kurallarını oluşturup düzenleyebilmesi için **Sunucuyu Yönet** iznine ihtiyacı vardır.

### Mention spam'i {#discord-mentions}

- “**Mesaj başına mention**”: mesaj başına en fazla 5, 10, 15, 20, 30 veya 50 mention seçin (varsayılan 20) ya da 1 ile 50 arasında herhangi bir sayı için “**Özel**”e tıklayın. Her üye ve her rol bir kez sayılır.
- “**Mention baskını tespiti**”: Discord, birden fazla mesaja yayılan ardışık mention'ları da tespit eder. Varsayılan olarak etkindir.

### İşaretli kelimeler {#discord-words}

- “**Discord listeleri**”: engellenecek listeleri işaretleyin: “**Küfürler**”, “**Cinsel içerik**” ve “**Hakaretler**”. Son ikisi varsayılan olarak işaretlidir.
- “**İzin verilen kelimeler**”: bir listede olsalar bile asla engellenmeyen kelimeler. Satır başına bir kelime ya da virgülle ayrılmış; kelime başına en fazla 60 karakter ve en fazla 1.000 kelime. Discord'un `*` joker karakterleri kabul edilir.
- “**En çok engellenen kelimeler**” <PremiumTag />: Discord listelerinde son 30 günde en çok mesaj engelleyen 20 kelime. Bunları izin verilen kelimelerinize eklemek için “**İzin ver**” içinden seçin. RaidProtect yalnızca kelimeyi saklar, mesajı asla.

#### RaidProtect'in izin verdiği kelimeler {#discord-allowed-words}

Discord'un listeleri, sunucunun dilinde bazı kelimeleri yanlışlıkla engeller. “**RaidProtect'in izin verdiği kelimeler**” seçeneği bunları geçirir: Fransızcada bir liste “retard” kelimesine ve tüm biçimlerine izin verir. İzin verilen kelimeler penceresinde işaretleyin.

RaidProtect bu listeleri güncel tutar: <PremiumTag /> ile son sürümü izler, Premium olmadan “**Kuralları güncelle**”ye tıkladığınızda güncellenir.

### Ortak ayarlar {#discord-common}

Her filtrenin kendi ayarları vardır:

| Ayar | Etki |
|---|---|
| “**İstisnalar**” | Filtrenin geçirdiği roller (en fazla 20) ile kanallar veya kategoriler (en fazla 25). Bir kategori tüm kanallarını kapsar. Discord tek bir üyeyi muaf tutmaya izin vermez. |
| “**Yazara gösterilen mesaj**” | Discord'un engellenen mesajın yazarına gösterdiği mesaj. Hiçbir şey göstermemek için boş bırakın. |
| “**Uyarı kanalı**” | Discord'un engellenen mesajla birlikte bir uyarı yayınladığı kanal. Kanal yoksa uyarı da yoktur. |
| “**Yaptırım**” | Discord bir mesajı engellediğinde uygulanan RaidProtect yaptırımı: uyarı, timeout (varsayılan 10 dakika), jail, atma, softban veya yasaklama. “**Yok, yalnızca mesaj engellenir**” yaptırım uygulamaz. |

Değişiklikler kaydettiğinizde Discord'a gönderilir.

### Discord'da önceden oluşturulmuş kurallar {#discord-existing}

Discord, sunucu başına her türden yalnızca bir filtreye izin verir. Sunucu ayarlarında zaten bir tane ayarladıysanız RaidProtect onu ayarları ve adıyla devralır: onu düzenler, asla değiştirmez.

## Sık sorulan sorular {#faq}

### Sunucumdaki bağlantıları nasıl engellerim?

`/settings` > Koruma > Automod > Bağlantılar bölümünde “**Bağlantıları engelle**” seçeneğini etkinleştirin, [izin verilen alan adlarınızı](#links-domains) ekleyin ve kaydedin. Bağlantıların geçmesini ve yalnızca tehlikeli olanların silinmesini istiyorsanız bunun yerine [bağlantı taramasını](#links-scan) etkinleştirin.

### Discord'da kelimeler nasıl yasaklanır?

`/settings` > Koruma > Automod > Mesajlar bölümünde bir “**Kelime listesi**” kuralı ekleyin, her satıra bir kelime yazın ve kaydedin. Discord mesajı gönderilmeden önce engeller. Küfür ve cinsel içerik için Discord'un hazır listelerini [İşaretli kelimelerde](#discord-words) de etkinleştirebilirsiniz.

### Başka Discord sunucularına davetleri nasıl engellerim?

[Diğer sunucular](#servers) filtresini etkinleştirin ve “**Davet**”i “**Tümü reddedilir**” yapın: Discord her daveti gönderilmeden önce reddeder. Bazı sunucuları geçirmek için “**Beyaz liste**”yi seçin ve onları listeye ekleyin.

### Discord AutoMod ile RaidProtect Automod arasındaki fark nedir?

Discord AutoMod, Discord'a yerleşiktir ve bir mesajı gönderilmeden önce engeller. RaidProtect Automod bu filtreleri sizin yerinize ayarlar ve kendi filtrelerini ekler: dolandırıcılık görselleri, dosya uzantıları, bağlantı analizi ve davet ayıklama. RaidProtect mesajı gönderildikten hemen sonra siler.

### AutoMod neden bir mesajı engellemiyor?

Discord, Yönetici ya da Sunucuyu Yönet iznine sahip üyeleri asla hedef almaz: bu izinleri olmayan bir hesapla deneyin. Ardından “**Kaydet**”e tıkladığınızdan, rolün veya kanalın istisnalarda olmadığından ve kuralın “[**Uygulanmıyor**](#rules-placement)” olarak işaretlenmediğinden emin olun.

### RaidProtect Automod ücretsiz mü?

Evet, tüm filtreler ücretsiz kullanılır. [Premium](/premium) özellikle daha yüksek sınırlar (alan adları, sunucular, kanal başına kurallar), silinecek başka bağlantı türleri, otomatik yeniden adlandırma ve Discord'a sığmayan kuralları ekler.

### Ortaklarım davetlerini yine paylaşabilir mi?

Evet. Onları Diğer sunucular filtresinin beyaz listesine ekleyin ya da kara liste dışında bırakın. Ortaklıklarınızı yayımladığınız [kanalı yok sayabilirsiniz](#servers-ignored) de.

### Üye reddedilen etiketi kaldırınca ne olur?

Karantinası otomatik olarak kalkar.

### Moderatörler filtreleniyor mu?

Hayır. Sunucuyu Yönet veya Mesajları Yönet iznine sahip üyeler Diğer sunucular filtresinin hedefi olmaz.
