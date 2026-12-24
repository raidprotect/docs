---
title: "RaidProtect kurulumu: Discord koruma botunu ekleyin"
sidebar_label: Kurulum
description: "RaidProtect'i Discord sunucunuza dakikalar içinde kurun: /setup sihirbazı önerilen korumaları açar, /settings geri kalanını ayarlamanızı sağlar."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"RaidProtect'i bir Discord sunucusuna kurma","description":"RaidProtect koruma botunu /setup ve /settings komutlarıyla kurun ve yapılandırın.","step":[{"@type":"HowToStep","position":1,"name":"/setup komutunu çalıştırın","text":"Botun etkin olduğu bir kanalda /setup yazarak kurulum sihirbazını açın."},{"@type":"HowToStep","position":2,"name":"Korumaları seçin","text":"Genel, Katılımlar, Koruma ve Moderasyon bölümlerine göz atın. Sunucunuz için önerilen korumalar zaten işaretlidir: dilediğiniz gibi ayarlayın."},{"@type":"HowToStep","position":3,"name":"Özeti onaylayın","text":"Bot, neyi oluşturacağını, değiştireceğini ve ayarlayacağını gösteren bir özet sunar. Uygulamak için “Kur”a tıklayın."},{"@type":"HowToStep","position":4,"name":"/settings ile ayarlayın","text":"/settings komutunu istediğiniz zaman kullanın: panel ayarları beş sekmede toplar: Genel, Katılımlar, Koruma, Moderasyon ve Araçlar."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect'i Discord sunucunuza yeni mi eklediniz? Yapılandırmak için iki komut yeter: [`/setup`](#install) önerilen korumaları tek seferde kurar, [`/settings`](#settings) ise sonrasında her şeyi istediğiniz zaman ayarlamanızı sağlar. Bot henüz sunucunuzda değil mi? Önce [davet edin](https://raidprotect.bot/invite).

## <BotIcon name="Info" />Nereden başlamalı {#etapes}

Sıfırdan başlayan bir sunucu için şu sırayı izleyin:

1. **Botun yerini kontrol edin.** RaidProtect'in **Yönetici** iznine ve yöneticilerle aynı seviyede bir role ihtiyacı vardır: [kendisinin üstündeki](#hierarchy) üyelere yaptırım uygulayamaz.
2. **[`/setup`](#install) komutunu çalıştırın** ve kurulacak korumaları seçin. RaidProtect, size bir özet gösterdikten sonra log kanalını ve gerekli kanalları ve rolleri oluşturur.
3. **Katılımları ayarlayın.** [`/settings`](#settings) içindeki “**Katılımlar**” sekmesinde: [captcha](./features/captcha.md), [Otomatik RaidMode](./features/raid-mode.md) ve [yeni üyeleri karşılama](./features/onboarding.md).
4. **Yaptırımları ayarlayın.** “**Moderasyon**” sekmesinde: [jail ve mute rolleri](./features/sanctions.mdx). RaidProtect'in [log kanalı](./features/moderation.mdx#logs) “**Araçlar**” sekmesinden kontrol edilir.
5. **[Anti-spam](./features/anti-spam.mdx) ayarını yapın.** “**Koruma**” sekmesinde: başlamak için bir hazır ayar yeter.

:::info Discord Topluluğu
Yalnızca birkaç ayar Discord'un [Topluluk modunu](./guides/community.md) gerektirir: Otomatik RaidMode'un davet engellemesi ve [DM kilidi](./features/dm-lock.mdx) gibi. Captcha onsuz çalışır.
:::

## <BotIcon name="Succeed" />/setup ile korumaları kurun {#install}

<Command name="/setup" />

Sihirbaz sizi bölüm bölüm yönlendirir. Son özete kadar hiçbir şey oluşturulmaz ya da değiştirilmez; yalnızca dil, seçtiğiniz anda uygulanır.

### Sihirbazı izleyin {#recommended}

{/* <Settings start="setup" /> : obsolète depuis la 3.6.0 (montre l'ancienne liste de modules, remplacée par l'assistant) */}

1. <Anchor id="wizard" />`/setup` komutunu çalıştırın. RaidProtect'in izinleri eksikse ya da bazı roller onunkinin üstündeyse sihirbaz bunu bildirir. “**Yeniden kontrol et**” düğmesi görünürse sorunu düzeltin ve ona tıklayın.
2. “**İleri**” ile **Genel**, **Katılımlar**, **Koruma** ve **Moderasyon** bölümlerine göz atın. Her birinde istediğiniz korumaları işaretleyin. Hepsini tek ekranda görmek için “**Kısa görünüm**”e tıklayın.
3. Neyin oluşturulacağını, değiştirileceğini veya ayarlanacağını gösteren özeti görmek için “**Devam**”a tıklayın.
4. Uygulamak için “**Kur**”a tıklayın.

Sihirbaz, sunucunuzun boyutuna, herkese açık, topluluk sunucusu olup olmadığına ve bir etiketi olup olmadığına göre önerilen korumaları zaten işaretler ve nedenini söyler. Her bölümün neler önerdiği ve başlangıç ayarı şöyledir:

| Bölüm | Koruma | Başlangıç ayarı |
|---|---|---|
| **Genel** | Sunucunun [dili](./language.md) | Discord sunucunuzun dili |
| | [Mesaj komutları](./guides/prefix.md) | `?` ön eki |
| **Katılımlar** | [Otomatik RaidMode](./features/raid-mode.md) | 10 saniyede 10 üye |
| | [Captcha](./features/captcha.md) | `#doğrulama` kanalı ve `@Doğrulanmamış` rolü |
| | [Minimum hesap yaşı](./features/onboarding.md#minage) | 6 saat |
| | [Karşılama mesajı](./features/onboarding.md#welcome-message) | Seçtiğiniz kanalda |
| **Koruma** | [Anti-spam](./features/anti-spam.mdx) | Etkin |
| | [Diğer sunucular](./features/automod.md#servers) | Diğer sunuculara giden davetleri siler |
| | [HoneyPot](./features/honeypot.md) | Bir tuzak kanal |
| | [Önleyici yavaş mod](./features/slowmode.md) <PremiumTag /> | Seçtiğiniz kanalda |
| | [DM kilidi](./features/dm-lock.mdx) | Etkin |
| **Moderasyon** | [Raporlar](./features/reports.md) | Etkin |
| | [Etiket Rolü](./features/tag-role.md) | `@Tag` rolü |

[DISCON](./features/discon.md) da sihirbazda anlatılır: her zaman etkindir, kurulacak bir şey yoktur. [Otomatik roller](./features/onboarding.md#autorole) ise sihirbazda yoktur: bunları `/settings` içindeki “**Katılımlar**” sekmesinden ayarlayın.

### RaidProtect sunucunuzda neleri değiştirir {#changes}

Seçtiğiniz korumalara ek olarak kurulum:

- varsa dokunmaz, yoksa **`#raidprotect-logs` kanalını oluşturur**; kanalı yöneticiler ve botu ekleyen kişi görür;
- **`@everyone` rolünden tehlikeli izinleri kaldırır**: Yönetici, Üyeleri Yasakla, Üyeleri At, Sunucuyu Yönet, kanalları, rolleri, mesajları, webhook'ları ve alt başlıkları yönetme, `@everyone` Bahsetme, Üyelere Zaman Aşımı Uygula.

Sonunda [güvenlik denetiminin](./features/audit.md) bir önizlemesi, neyin hâlâ iyileştirilebileceğini gösterir. Kısayollarla captcha'yı deneyebilir, karşılama mesajını özelleştirebilir veya tüm ayarları açabilirsiniz.

### /setup'ı sonra yeniden çalıştırma {#rerun}

Zaten yapılandırılmış bir sunucuda ya da başarısız olan bir adımı sürdürmek için `/setup` komutunu yeniden çalıştırabilirsiniz. Etkin korumalar zaten işaretlidir ve yeniden yapılmaz: mevcut captcha paneli ile zaten etkin olan DM kilidi korunur.

:::warning Bir korumayı devre dışı bırakma
`/setup` içinde bir korumanın işaretini kaldırmak onu devre dışı bırakmaz. Kapatmak için [`/settings`](#settings) kullanın.
:::

## <BotIcon name="Settings" />/settings ile yapılandırmayı değiştirin {#settings}

<Command name="/settings" />

Bu komut, RaidProtect'in panelini yalnızca sizin görebileceğiniz geçici bir mesajda açar.

### Panel {#menu}

Aşağıda deneyin, düğmeler tıklanabilir:

<Settings start="home:arrivals" />

Her satır ayarın geçerli değerini ve bir düğme gösterir: “**Yapılandır**” özel bir ekran açar, “**Düzenle**” bir giriş penceresi açar. Her değişiklik anında uygulanır.

| Sekme | Orada ayarladıklarınız |
|---|---|
| **Genel** | Sunucunun [dili](./language.md), [mesaj komutları](./guides/prefix.md), [izinler](./guides/prefix.md#permissions), [saat dilimi](#timezone) ve [rol hiyerarşisi](#hierarchy) |
| **Katılımlar** | [Otomatik RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimum hesap yaşı](./features/onboarding.md#minage), [otomatik roller](./features/onboarding.md#autorole) ve [karşılama mesajı](./features/onboarding.md#welcome-message) |
| **Koruma** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([görsel filtresi](./features/scam-images.md), [bağlantılar](./features/automod.md#links), [diğer sunucular](./features/automod.md#servers) ve [dosya uzantıları](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [önleyici yavaş mod](./features/slowmode.md), [Kimlik Doğrulama Yöneticisi](./features/authentication-manager.mdx) ve [DM kilidi](./features/dm-lock.mdx) |
| **Moderasyon** | [Yaptırımlar](./features/sanctions.mdx), [moderasyon politikaları](./features/sanctions.mdx#escalation), [çift hesaplar](./features/alt-accounts.md) (Identity Update, yalnızca Premium sunuculara açık deneme), [sunucu logları](./features/logs.md), [raporlar](./features/reports.md) ve [şeffaflık](./features/transparency.md) |
| **Araçlar** | [Yedekler](./features/backup.md), [etiket rolü](./features/tag-role.md), [kanal kilitleme](./features/channel-lock.md), [görevdeki rol](./features/moderation.mdx#onduty), [RaidProtect logları](./features/moderation.mdx#logs) ve mesaj önbelleği |

Yalnızca [Premium](/premium) için olan ekranlar görüntülenebilir kalır. Bir güncellemeden sonra, yeni gelen ayarları iki hafta boyunca bir **Yeni** rozeti, sekmesini ise siz açana kadar aynı rozet belirtir.

<details>
<summary>Bir düğme gri ya da bir işlem reddedildi</summary>

RaidProtect'in **Kanalları Yönet** veya **Rolleri Yönet** izni olmasa bile `/settings` açılır. Bunlara ihtiyaç duyan her işlem (“**Benim için bir tane oluştur**”, captcha'yı etkinleştirmek ya da kanalını seçmek, HoneyPot, jail, raporlar kanalı) eksik izinleri belirterek reddedilir.

Captcha ekranında kanal seçici ile “**Oluştur**” ve “**Etkinleştir**” düğmeleri, RaidProtect'te **Üyeleri At** ve **Rolleri Yönet** izinleri olmadığı sürece gridir.

</details>

### Rol hiyerarşisi {#hierarchy}

Discord, bir botun yalnızca en yüksek rolünün altındaki rolleri yönetmesine izin verir. Bir rol RaidProtect'in üstündeyse bot onu veremez, alamaz ve onu taşıyan bir üyeye yaptırım uygulayamaz. “**Hiyerarşi**” ekranı ilgili rolleri gösterir:

<SettingsPath to={['Genel', 'Hiyerarşi']} />

“**Kontrol et**”e tıklayın.

<Settings start="hierarchy" />

Ekran, RaidProtect'in en yüksek rolünün sırasını, ardından şunları gösterir:

- **Çalışamayan ayarlar**: RaidProtect'in üstünde olduğu hâlde onun vermesi veya alması gereken roller (jail rolü veya bir otomatik rol gibi), bunları kullanan ayarla birlikte.
- **RaidProtect'in üstündeki roller**: her biri üye sayısıyla. RaidProtect bu üyelere yaptırım uygulayamaz.
- **Bir entegrasyonun yönettiği roller**: bir botun, boost'ların veya bir aboneliğin rolleri. Bunları kimse elle vermez; RaidProtect'in üstünde olduklarında yalnızca onların üyelerine yaptırım uygulamasını engellerler.

**Düzeltmek için** Sunucu Ayarları > Roller'i açın ve RaidProtect'in rolünü yönetmesi gereken rollerin üstüne sürükleyin. Ardından “**Yeniden kontrol et**”e tıklayın. “**RaidProtect nasıl yukarı taşınır**” bu adımları hatırlatır.

:::info
Sunucu sahibi değilseniz bir rolü yalnızca kendi en yüksek rolünüzün altına taşıyabilirsiniz.
:::

### Saat dilimi {#timezone}

<SettingsPath to={['Genel', 'Saat dilimi']} />

RaidProtect'in sabit saatte yayımladığı her şey için kullanılır, örneğin [şeffaflık özetleri](./features/transparency.md#recaps). “**Düzenle**”ye tıklayın, ardından UTC farkınızı seçin ya da yaz saati uygulamasının otomatik yönetilmesi için `Europe/Paris` gibi bir saat dilimi tanımlayıcısı yazın. Ayar yapılmazsa sunucu UTC'dedir.

### Bir ayarı sıfırlama {#reset}

`/settings` içinde ayarı açın, ardından “**Sıfırla**”ya tıklayın. Onay istenmeden hemen sıfırlanır. Yalnızca captcha'yı silmek gibi yıkıcı işlemler onay ister.

### Botu özelleştirme <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Panelin altındaki “**Özelleştir**” düğmesi, RaidProtect'in sunucunuzdaki görünümünü değiştirir: takma ad, avatar, banner, yazı tipi, efekt ve takma ad renkleri.

Kabul edilen görseller PNG, JPEG, GIF veya WebP biçimindedir ve en fazla 10 MB olabilir. Premium sona ererse avatar, banner ve takma ad stili RaidProtect'inkilere döner; takma ad korunur.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Sunucunuz için hangi yapılandırma? {#quelle-config}

`/setup` sihirbazı zaten en önemlisini kapsar. Daha ileri gitmek ya da kurulumunuzu bir yapay zekayla hazırlamak için sizi endişelendiren şeyden yola çıkın:

| Sorununuz | Ayarlamanız gereken |
|---|---|
| [Baskınlar](/learn/discord-raid): bir anda gelen hesap dalgaları | [Otomatik RaidMode](./features/raid-mode.md) saldırı süresince katılımları engeller ya da filtreler. [DISCON](./features/discon.md) tüm sunucuyu tek tıkla sertleştirmenizi sağlar. |
| [Spam](/learn/spam-discord), reklam, dolandırıcılık bağlantıları | [Anti-spam](./features/anti-spam.mdx) otomatik olarak yaptırım uygular. [HoneyPot](./features/honeypot.md) spam hesaplarını tuzağa düşürür. |
| Toplu olarak katılan [botlar](/learn/self-bot) | [Captcha](./features/captcha.md) her gelene insan olduğunu kanıtlatır. [Minimum hesap yaşı](./features/onboarding.md#minage) bir gün önce oluşturulan hesapları eler. |
| Görselle dolandırıcılık (sahte çekilişler, kimlik avı) | [Görsel filtresi](./features/scam-images.md) bunları tespit eder ve siler. |
| [Nuke](/learn/discord-nuke) riski ya da ele geçirilmiş ekip hesapları | [En az ayrıcalık](/learn/least-privilege) ilkesini uygulayın ve [Kimlik Doğrulama Yöneticisi](./features/authentication-manager.mdx)'ni kullanın. |
| Moderasyonda size yardım edebilecek bir topluluk | [Raporları](./features/reports.md) etkinleştirin. |

Ardından [yaptırımları](./features/sanctions.mdx) (atma, timeout, yasaklama, jail) sunucunuza göre ayarlayın.

Yapılandırma sorunu mu var? [Arızalara](./guides/malfunctions.md) göz atın ya da [destek sunucumuza](https://raidprotect.bot/discord) katılın.

## Sık sorulan sorular {#faq}

### RaidProtect bir Discord sunucusuna nasıl eklenir?

[RaidProtect'i davet edin](https://raidprotect.bot/invite): resmî sitemizden, Yönetici iznini verin, ardından `/setup` komutunu çalıştırın. Aynı adla dolaşan bot kopyaları vardır: başka bir bağlantıdan geçmeyin.

### /setup ve /settings komutlarını kim kullanabilir?

Her iki komut da sunucu yöneticilerine ayrılmıştır.

### RaidProtect neden Yönetici iznine ihtiyaç duyar?

Bu izin, tüm kanallarınızı otomatik olarak denetlemesini sağlar. Rolünü de yöneticilerin rolüyle aynı seviyeye koyun: Discord, rolü onunkinin üstünde olan bir üyeye yaptırım uygulamasına izin vermez.

### RaidProtect'in bir özelliği nasıl devre dışı bırakılır?

`/settings` komutunu açın, özelliğin sekmesine gidin ve devre dışı bırakın. `/setup` komutunu yeniden çalıştırıp korumanın işaretini kaldırmak yetmez.
