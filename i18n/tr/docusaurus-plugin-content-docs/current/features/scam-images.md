---
title: "Discord anti-scam: dolandırıcılık görsellerini engelleyin"
heading: "ScamLens ile dolandırıcılık görsellerini engelleme"
sidebar_label: Dolandırıcılık görselleri
description: "RaidProtect'in anti-scam'i ScamLens, Discord sunucunuzdaki dolandırıcılık görsellerini siler ve ele geçirilmiş hesapları cezalandırır. Varsayılan olarak açık."
keywords: ["dolandırıcılık", "scam", "sahte görsel", "sahte çekiliş", "MrBeast", "kripto", "casino", "phishing", "fotoğraf"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discord sunucunuzdaki bir üye aniden sahte bir çekiliş ya da bir kumarhane promosyonu paylaşır: çoğu zaman dolandırıcılık yayan [ele geçirilmiş bir hesaptır](/learn/token-grabber). RaidProtect'in anti-scam'i **ScamLens**, paylaşılan görselleri analiz eder, bilinen **dolandırıcılık görsellerini** siler ve onları gönderen hesabı cezalandırır.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Ne işe yarar:** [dolandırıcılık](/learn/discord-scams) görsellerini (kripto, sahte çekilişler, sahte kumarhane promosyonları) bir üye tuzağa düşmeden kaldırır.
- <BotIcon name="Time" />**Varsayılan:** RaidProtect sunucunuza geldiği anda etkindir, hiçbir şey ayarlamanız gerekmez.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Koruma', 'Automod', 'Görseller']} />

</InBrief>

## <BotIcon name="ScamLens" />Nasıl çalışır? {#working}

ScamLens paylaşılan her görseli bilinen dolandırıcılıklarla karşılaştırır. Bir mesaj düzenlenerek eklenen görseller, yeni bir mesajınki gibi analiz edilir.

Sonrası sonuca bağlıdır:

| Sonuç | Mesaj | Yazar |
|---|---|---|
| **Kesin eşleşme** | Hemen silinir | Cezalandırılır. Yaptırım logu etkilenen kanalı belirtir. |
| **Belirsiz eşleşme** | Önlem olarak silinir | Hemen yaptırım yok: [ekibiniz karar verir](#incident). |
| **Sonradan doğrulanan dolandırıcılık** | O anda silinir | Otomatik yaptırım yok: [ekibiniz karar verir](#confirmed-later). |

Yaptırım gerekçesi “Dolandırıcılık (Kripto Görselleri) tespit edildi”dir. <PremiumTag /> bir sunucuda, cezalandırılan üye ayrıca bir özel mesaj alır.

Mesajların metni bir dolandırıcılığı tanımak için kullanılmaz. Yalnızca düzenlenmiş bir dolandırıcılık mesajının kopyalarını bulmaya yarar: aynı yazarın başka kanallarda paylaştığı aynı metin onunla birlikte silinir.

ScamLens yalnızca **görsellerle** ilgilenir. Diğer spam türleri [Anti-spam](./anti-spam.mdx) ve [HoneyPot](./honeypot.md) tarafından yönetilir.

### Belirsiz eşleşme {#incident}

Aynı üyenin önlem olarak silinen mesajları, tek bir moderasyon logunda anlatılan bir **olay** oluşturur. İlk mesajdan bir dakika sonra gönderilir, üye bu arada cezalandırılmadıysa. Ardından her yeni mesajla tamamlanır: etkilenen kanallar, spoiler ile gizlenen görseller.

Logdaki “**Yaptırım uygula**” ve “**Yok say**” düğmeleri kararı ekibinize bırakır; `Üyeleri Geçici Olarak Sustur` izni gerekir. ScamLens son mesajdan sonraki 15 dakika içinde dolandırıcılığı doğrularsa yaptırım kendiliğinden uygulanır ve logda belirtilir.

### Sonradan doğrulanan dolandırıcılık {#confirmed-later}

RaidProtect mesajı siler ama kendiliğinden yaptırım uygulamaz. Moderasyon loglarınızdaki bir kart, “**Yaptırım uygula**” ve “**Yok say**” düğmeleriyle öngörülen yaptırımı gösterir. Karar vermek için `Üyeleri Geçici Olarak Sustur` izni gerekir. Gönderimden 24 saat sonra hiçbir kart gönderilmez.

## <BotIcon name="Settings" />ScamLens'i ayarlama {#config}

ScamLens, [Automod](./automod.md) filtrelerinden biridir. “**Görsel filtresi**” ekranından ayarlanır.

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Koruma**” sekmesini açın.
3. “**Automod**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. “**Görseller**” yanındaki “**Yapılandır**” düğmesine tıklayın.

<Settings start="imageFilter" />

### ScamLens'i etkinleştirme veya devre dışı bırakma {#toggle}

“**Görsel filtresi**” ekranında sağ üstteki “**Devre dışı bırak**”a (veya “**Etkinleştir**”e) tıklayın. Her değişiklik loglarınıza kaydedilir.

### Yaptırımı ve süresini seçme {#sanction}

| Seçici | Olası seçenekler | “**Varsayılan**” |
|---|---|---|
| “**Uygulanan yaptırım**” | Yasaklama, Softban, Jail, Atma, Timeout ya da Uyarı | Etkinse [HoneyPot](./honeypot.md#sanction) yaptırımınız, değilse geçici dışlama (Timeout) |
| “**Yaptırımın süresi**” | 5 dakika, 1 saat, 1 gün ya da “**Özel değer**” (örneğin `30m`, `2h`, `7d`) | Etkinse HoneyPot sürenizi, değilse **1 gün** |

Burada seçilen süre ScamLens'e özgüdür, Anti-spam ve HoneyPot'tan bağımsızdır. Daha sonra gelen yaptırımlara da uygulanır.

- Rolü yapılandırılmamış bir **Jail** bir **Timeout** olur.
- Sunucunuzda bir [Mute rolü](./sanctions.mdx#mute) varsa, [mute eşiğinizden](./sanctions.mdx#mute-threshold) uzun bir timeout bu rol üzerinden uygulanır.
- Yaptırımı duyuran herkese açık mesaj, [Anti-spam](./anti-spam.mdx#public-message) içindeki “**Herkese açık yaptırım mesajı**” ayarını izler; <PremiumTag /> ile devre dışı bırakılabilir.

## <BotIcon name="Custom" />Görsel kataloğu <span className="badge-premium">Premium</span> {#catalog}

Bizim yönettiğimiz genel “Crypto Scam” kataloğu tüm sunucularda uygulanır.

<PremiumCard only compact>

Bu kataloğa ek olarak, içeriği ne olursa olsun **kendi görsellerinizi** de engelleyebilirsiniz: sahte Nitro ekran görüntüleri, topluluğunuzu hedefleyen bir dolandırıcılığın görselleri, sunucunuzda yasak görseller…

**Sınırlar:** sunucu başına 2 liste, gönderim başına 10 görsel.

</PremiumCard>

### Bir liste oluşturma {#lists}

<SettingsPath to={['Koruma', 'Automod', 'Görseller', 'Görsel kataloğu']} />

1. “**Bir liste oluştur**”a tıklayın ve ona bir ad verin.
2. Listenin “**Doğrulama kanalı**”nı seçin.
3. “**Görsel ekle**”ye tıklayın ve en fazla 10 görsel gönderin. Sonuç eklenen görselleri, bağlanan varyantları, yok sayılan yinelenenleri ve reddedilen görselleri belirtir.

Bir listedeki görseller sunucunuzda yeniden göründüğü anda silinir ve yazarı [filtrenin yaptırımını](#sanction) alır, ya da ona bir yaptırım verdiyseniz [listenin yaptırımını](#list-sanction). Yaptırımın gerekçesi listeyi belirtir (“_ad_ listesindeki görsel”). Yaptırım yoksa silme, kanal ve liste ile birlikte moderasyon loglarınıza yazılır.

### Bir listenin yaptırımı {#list-sanction}

Her listenin kendi ekranı vardır. Listenin yanındaki “**Ayarla**”ya tıklayın, ardından “**Bu listenin yaptırımı**”nı ve gerekirse süresini seçin. “**Filtre gibi**” (varsayılan) Görseller filtresinin yaptırımını korur.

### Bir listeyi silme {#delete-list}

Listenin ekranında “**Listeyi sil**” onaydan sonra listeyi siler. Bu kalıcıdır: referans görselleri artık algılanmaz ve listeye özel yaptırımı kalkar. Uygulanmış yaptırımlar kalır. Premium ile oluşturulmuş bir liste, abonelik bittikten sonra bile silinebilir.

### Doğrulama kanalı {#review}

Bir görsel, kesin eşleşme olmadan listenizdeki bir görsele benzediğinde, onu listenin **doğrulama kanalında** (“Doğrulama gerekli: … listesi”) iki düğmeyle bildiririz:

- “**Onayla, yasak**”: görsel kataloğa eklenir, mesaj silinir ve yazarı cezalandırılır.
- “**Reddet, temiz**”: bu görsel artık bir doğrulamayı tetiklemez.

`Sunucuyu Yönet` izni karar vermek için gereklidir. Doğrulama kanalı yoksa belirsiz eşleşmelerden haberdar olmazsınız.

## <BotIcon name="Activity" />Şeffaflık {#reports}

ScamLens tarafından engellenen her dolandırıcılık:

- sunucunuzun [Şeffaflık özetlerinde](./transparency.md#recaps) görünür (“ScamLens tarafından engellenen X dolandırıcılık”);
- [HoneyPot](./honeypot.md)'un bildirilen hesap sayacına dahil edilir;
- RaidProtect kullanan **tüm sunucuların** korumasını güçlendirir.

### Aylık raporlarımız {#recaps}

Her ay, ScamLens etkinliğinin herkese açık bir değerlendirmesi olan **[Tehdit Hava Durumu](/blog/tags/threats)** yayımlarız. Rakamlar, RaidProtect'in koruduğu tüm sunucularda [14 Şubat 2026'daki lansmandan](/blog/scamlens-early-activation) bu yana birikimlidir:

| Rapor | Silinen dolandırıcılık görselleri | Tespit edilen ele geçirilmiş hesaplar |
|---|---|---|
| [1 aylık özet](/blog/scamlens-1-month-recap) *(Mart 2026)* | 260.000 | 15.000 |
| [Nisan 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Mayıs 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Haziran 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Sık sorulan sorular {#faq}

### Discord'da dolandırıcılık görselleri nasıl engellenir?

RaidProtect'i sunucunuza ekleyin: ScamLens geldiği anda etkinleşir. Bilinen dolandırıcılık görsellerini siler ve onları paylaşan hesabı, hiçbir şey ayarlamadan cezalandırır.

### Sunucumdaki bir üye neden kumarhane ya da kripto görselleri paylaşıyor?

Hesabı çoğu zaman [ele geçirilmiştir](/learn/token-grabber): başka biri dolandırıcılığı yaymak için onu kullanıyordur. ScamLens bu görselleri siler ve [hesabı cezalandırır](#sanction).

### ScamLens ücretsiz mi?

Evet. Bilinen dolandırıcılık görsellerinin algılanması, silinmesi ve cezalandırılması ücretsizdir ve varsayılan olarak etkindir. Yalnızca kendi görsellerinizi engellemeye yarayan [görsel kataloğu](#catalog) [Premium](/premium) sunuculara ayrılmıştır.

### Sunucumdaki belirli bir görsel nasıl engellenir?

[Premium](/premium) ile bir [görsel listesi](#lists) oluşturup görseli ekleyin. Görsel sunucunuzda yeniden göründüğü anda silinir ve yazarı sizin seçtiğiniz yaptırımı alır.

### ScamLens'i ayarlamak gerekir mi?

Hayır. ScamLens, RaidProtect sunucunuza geldiği anda varsayılan olarak etkinleşir. Hiçbir şey yapılandırmadan hemen korunursunuz.

### ScamLens görseller dışında bir şeyi engeller mi?

Hayır, ScamLens yalnızca görsellerle ilgilenir. Varsayılan olarak bilinen dolandırıcılık görsellerini engeller. Premium sunucular görsel kataloğu sayesinde kendi görsellerini de ekleyebilir. Diğer spam türleri [Anti-spam](./anti-spam.mdx) ve [HoneyPot](./honeypot.md) tarafından yönetilir.

### Bir dolandırıcılık görseline hangi yaptırım uygulanır?

Varsayılan olarak ScamLens, [HoneyPot](./honeypot.md#sanction)'unuzun yaptırımını ve süresini uygular; HoneyPot etkin değilse bir günlük Timeout uygular. `/settings` içinde Koruma sekmesi, Automod modülü, Görsel filtresi ekranından başka bir yaptırım ve süre seçebilirsiniz.

### ScamLens nasıl devre dışı bırakılır?

`/settings` içinde Koruma sekmesinde Automod'un yanındaki “**Yapılandır**”a, ardından Görseller'in yanındakine tıklayın ve Görsel filtresi ekranının sağ üstündeki anahtarı kullanın.
