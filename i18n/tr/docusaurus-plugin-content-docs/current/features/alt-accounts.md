---
title: "Discord çift hesap tespiti ve yaptırımı"
heading: "Çift hesaplar: tespit etme ve yaptırım uygulama"
sidebar_label: Çift hesaplar
description: "Discord sunucunuzdaki çift hesapları /alt ile bağlayın ve yasaklı bir üyenin ikinci hesapla geri dönmesini engelleyin."
keywords: ["çift hesap", "yan hesap", "ikinci hesap", "fake hesap", "ban atlatma", "banlanan geri geliyor", "banı aşma"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Bir üyeyi sunucunuzdan yasaklıyorsunuz, ertesi gün ikinci bir hesapla geri geliyor. RaidProtect'in **çift hesap** özelliği, ekibinizin birkaç hesabın aynı kişiye ait olduğunu bildirmesini sağlar. Bir hesabın [yaptırımları](./sanctions.mdx) diğerlerine de yayılır.

<ExperimentCard title="Identity Update">

**Identity Update**, <PremiumTag /> sunuculara özel bir denemedir.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Ne işe yarar:** aynı kişinin hesaplarını bağlar, böylece kişi yaptırımlarını atlatamaz.
- <BotIcon name="Alert" />**Varsayılan:** captcha sırasında olası bir çift hesap ekibinizi uyarır; bot yalnızca güveni “**Yüksek**” olan hesapları kendiliğinden bağlar.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Moderasyon', 'Çift hesaplar']} />

</InBrief>

## <BotIcon name="User" />Çift hesaplar nasıl çalışır? {#working}

Bir **grup**, ekibinizin aynı kişi saydığı hesapları bir araya getirir. Gruplar sunucunuza özeldir: diğer sunucularla hiçbir şey paylaşılmaz. Bir hesap gruba iki yoldan katılır:

- **Ekibiniz tarafından**, [`/alt` komutuyla](#alt).
- **Captcha ile**: [captcha Activity'si](./captcha.md#activity-alts), aynı kişi olduklarından emin olduğu iki hesabı kendiliğinden bağlayabilir ya da olası bir bağlantı için [ekibinizi uyarabilir](#alerts). Cihaza dayanır, [asla IP adresine değil](#ip).

Hesaplar bağlandıktan sonra:

- **Paylaşılan yaptırımlar** <PremiumTag />: yasaklama, atma, mute, jail ve timeout, her yaptırım için seçtiğiniz [moda](#modes) göre grubun diğer hesaplarına yayılır. Yaptırım hedeflenen hesabın adına kalır, diğerleri yalnızca durumunu alır. Discord AutoMod'un uyguladığı timeout ve mute'lar da yayılır.
- **Ortak kaldırma**: hesaplardan herhangi birinin yaptırımını kaldırmak, onu herkes için kaldırır.
- **Gruplu arama**: bir hesabın [yaptırımlarını aramak](./sanctions.mdx#search), grubun diğer hesaplarının yaptırımlarını da gösterir.
- **Loglar**: bağlantılar, çıkarmalar ve ana hesap değişiklikleri [moderasyon loglarına](./moderation.mdx#logs) kaydedilir. Bir yaptırımın logu bağlı hesapları kullanıcı adlarıyla belirtir ve embed biçiminde, yaptırım alan üyenin `/alt` panelini açan bir “**Bağlı hesaplar**” düğmesi taşır.

Bir yaptırım, sunucuyu yöneten hesaplara (yönetici, sunucuyu yönetme, üyeleri yasaklama, atma veya susturma yetkisi olanlar), sunucu sahibine ve botlara **asla** yayılmaz.

**Sınırlar:** grup başına hesap sayısında ve grup sayısında sınır yoktur. Bir yaptırım bir seferde **10 bağlı hesaba** yayılır: sonrakilere bir sonraki mesajlarında ya da katıldıklarında yaptırım uygulanır, yaptırımın altındaki düğme ise hemen uygular.

## <BotIcon name="Invite" />/alt ile hesap bağlama {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Seçenek olmadan**, komut sunucudaki bağlı hesap gruplarının listesini gösterir. Oradaki “**Hesap bağla**” düğmesi, sunucudaki iki üyeyi ya da sunucuda olmayan iki hesabı kimlikleriyle bağlar.
- **`[user]` ile**, o hesabın grubunu gösterir; hiçbir hesaba bağlı değilse yalnızca o hesabı gösterir. Her hesap durumuyla görünür (sunucudan yasaklı, sunucuda, sunucuda değil, karantinada); ana hesap en üsttedir.
- **`[user]` ve `[other]` ile**, iki hesabı doğrudan bağlar ve aynı kişi olarak bildirir.

`[user]` ve `[other]` yerine istediğiniz hesapların etiketini ya da [kimliğini](../guides/id.mdx) yazın. Botlar bağlanamaz. `/alt` düğmeleri komutla aynı izni ister.

Grubun hesaplarından biri zaten yasaklıysa, bağlı hesaplar ortak bir yasağı paylaşır <PremiumTag />. RaidProtect size diğer hesapları “**Onları da yasakla**”, yasaklı hesabın yasağını herkes için “**Yasağı kaldır**” ya da kararı “**Daha sonra**” vermeyi önerir.

### Bir grubu yönetme {#manage-group}

Bir grubun panelinde “**Üye bağla**” bir hesap ekler: sunucudaki bir üyeyi ya da sunucuda olmayan bir hesabın Discord kimliğini. Her hesabın ayrıca bir « ... » menüsü vardır:

- “**Ana hesap**”, [Kişi başına tek hesap](#single-account) etkinken sunucuda kalacak hesabı belirler.
- “**Hesabının /alt ekranını aç**” hesabın panelini gösterir.
- “**Gruptan çıkar**” bağlantıyı koparır. Çıkarılan hesap artık aynı kişi sayılmaz, ancak grupla birlikte yasaklandıysa yasaklı kalır.

Bir üyenin bağlı hesaplarını ayrıca [`/modview` moderasyon görünümünde](./moderation.mdx#modview), “**Yönet**” düğmesiyle de bulursunuz.

## <BotIcon name="Settings" />Çift hesap ayarları {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Moderasyon**” sekmesini açın.
3. “**Çift hesaplar**” yanındaki “**Yapılandır**” düğmesine tıklayın.

<Settings start="alts" />

Ekran önce [Kişi başına tek hesap](#single-account) ayarıyla açılır, ardından bağlı hesapların yaptırımları gelir.

### Bağlı hesapların yaptırımları <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderasyon', 'Çift hesaplar', 'Bağlı hesapların yaptırımları']} />

<PremiumCard only compact>

Her yaptırım için grubun geri kalanına nasıl yayılacağını seçin: “**Düzenle**”ye tıklayın, ardından her biri için bir mod seçin. Ekrandaki “**Hepsini şuna ayarla…**” seçicisi aynı modu tüm yaptırımlara birden uygular.

</PremiumCard>

<SettingsModal name="altsModes" />

| Mod | Etki | İlgili yaptırımlar |
|---|---|---|
| “**Hemen**” *(varsayılan)* | Yasaklama: tüm bağlı hesaplar, sunucuda olsun olmasın hemen yasaklanır. Atma: sunucudaki bağlı hesaplar da atılır. Mute, jail ve timeout: sunucudaki hesaplara hemen, diğerlerine geldiklerinde yaptırım uygulanır. | Hepsi |
| “**Olanlara hemen, diğerlerine geldiklerinde**” | Sunucudaki hesaplar hemen yasaklanır, sunucuda olmayan hesaplar yasak sürerken sunucuya katılırlarsa yasaklanır. | Yasaklama |
| “**Tuzak**” | Yalnızca hedeflenen hesaba yaptırım uygulanır. Yaptırım sürerken gelen veya yazan grubun başka bir hesabı atlatma yapıyor sayılır ve [atlatma yaptırımını](#evasion) alır. | Atma hariç hepsi |
| “**Devre dışı**” | Yaptırım yalnızca seçilen hesabı hedefler. | Hepsi |

### Grup yaptırımı {#group-sanction}

Bir yaptırım birden fazla hesaba yayıldığında, geçmiş ([`/sanctions`](./sanctions.mdx#search), `/modview`) **tek bir grup yaptırımı** gösterir, örneğin “**Grup yasaklaması**”. İlgili hesapları (“**Hesaplar**”) her birinin durumuyla listeler.

- Grup yaptırımını iptal etmek, silmek ya da değiştirmek (sebep, süre) tüm hesapları aynı anda etkiler.
- Her hesabın kendi satırı vardır ve “Grup yaptırımının parçası” diye işaretlenir. `/yaptırımlarım` komutunda görünen tek satır budur.

### Atlatma yaptırımı {#evasion}

<SettingsPath to={['Moderasyon', 'Çift hesaplar', 'Atlatma yaptırımı']} />

Bu yaptırım, “**Tuzak**” modunda ele alınan bağlı bir hesaba uygulanır: grubun yaptırımı sürerken sunucuya gelir ya da yazar. “**Düzenle**”ye tıklayın, ardından “**Yaptırım**”ı ve gerekirse “**Süre**”yi seçin:

- “**Yaptırımın kalanı**” *(varsayılan)*: hesap, kendi adına bir yaptırım uygulanmadan, grubun yaptırımını bitimine kadar paylaşır.
- **Bir yaptırım** (Yasaklama, Atma, Susturma, Hapsetme veya Timeout): hesabın adına, kendi süresiyle uygulanır ve ardından tüm grup için geçerli olur. Hesap sunucudan ayrılıp yeniden katılırsa mute veya jail geri gelir. Kalıcı bir yaptırım için süreyi boş bırakın (örn.: `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Timeout her zaman bir süre gerektirir, en fazla 28 gün. Mute ve jail, [rollerinin](./sanctions.mdx#config) yapılandırılmış olmasını gerektirir.
:::

### Kişi başına tek hesap {#single-account}

<SettingsPath to={['Moderasyon', 'Çift hesaplar', 'Kişi başına tek hesap']} />

“**Etkinleştir**”e tıklayın: her grubun yalnızca **ana hesabı** sunucuda dolaşır. Diğer hesaplar [jail rolüyle](./sanctions.mdx#jail) **karantinaya** alınır (geçmişte “**Karantina**” yaptırımı). Ana hesap olurlarsa ya da gruptan çıkarılırlarsa kendiliğinden çıkarlar.

:::info
Bu ayar bir [Jail rolü](./sanctions.mdx#jail) gerektirir. Rol yoksa bir pencere size “**Etkinleştir ve jail'i ayarla**” seçeneğini sunar: ayar etkinleştirilir ve rol oluşturulur oluşturulmaz ikincil hesaplar karantinaya alınır.
:::

Bir grubun ana hesabını değiştirmek için hesaplardan biriyle `/alt` komutunu, ardından “**Gruptaki bir hesabı düzenle**” seçicisini kullanın.

RaidProtect, bir bağlantının ekibinizden mi yoksa bottan mı (bkz. [captcha](./captcha.md#activity-alts)) geldiğini hatırlar. Bot tarafından kurulan bir bağlantıyı elle onaylamak onu ekibinizin bağlantısı yapar; ekibinizin kurduğu bir bağlantı ise bir daha asla botun bağlantısına dönmez.

### Çift hesap uyarıları {#alerts}

<SettingsPath to={['Moderasyon', 'Çift hesaplar', 'Çift hesap uyarıları']} />

Ekibiniz iki durumda uyarılır:

- **Captcha sırasında**, yeni gelen biri sunucunuzdaki bir üyeyle büyük olasılıkla bağlantılıysa. Ekibiniz bağlayıp bağlamamaya karar verir. Kendiliğinden kurulan bir bağlantı uyarı oluşturmaz.
- **Bir yaptırım sırasında**, RaidProtect yaptırım uygulanan üyenin olası çift hesaplarını biliyorsa. Bunlar yaptırım onayında ya da “**Olası çift hesap: … (yaptırım uygulanan üye)**” uyarısıyla size bildirilir.

Bu uyarıları ayarlamak için “**Eşikler**” veya “**Kanal ve rol**”e tıklayın. Satırın özeti her eşiği anlatır, kanalı ve rolü belirtir.

**Eşikler:**

| Ayar | Değerler | Varsayılan |
|---|---|---|
| “**Uyarı eşiği**” | “**Asla**” (şüpheler captcha loglarında kalır), “**Düşük**”, “**Olası**” veya “**Yüksek**”: ekibin uyarılacağı güven düzeyi | Olası |
| “**Otomatik bağlantı eşiği**” | “**Olası**”, “**Yüksek**” veya “**Kendiliğinden asla**”: captcha'nın tek başına bağlayacağı güven düzeyi. Ekip ve önceden oluşmuş gruplar asla kendiliğinden bağlanmaz | Yüksek |

Uyarı eşiği, otomatik bağlantı eşiğinin kesinlikle altında kalır.

**Kanal ve rol:**

- “**Uyarı kanalı**”: isteğe bağlı. Kanal seçilmezse uyarılar [bildirimlerin](./reports.md) kanalına, ardından etiketsiz olarak captcha loglarına gider.
- “**Etiket**”: bir rol, `@everyone` ya da `@here`. Rol ilk şüphede, sonra her 5 uyarıda bir ya da saatte bir uyarılır.
- “**Kanalı oluştur**” ve “**Rolü oluştur**”: RaidProtect `@everyone`'a kapalı bir #çift-hesap-uyarıları kanalı ve “Çift hesap uyarıları” rolü oluşturur. İşaretli bir kutu, seçilen kanalın ya da rolün önüne geçer.

**Bir uyarıyı işleme:** her olası hesabın kendi satırı ve « ... » menüsü vardır. Şüpheli durumlarda “**Bağla**” veya “**Bağlantısız bırak**”, kendiliğinden kurulmuş bir bağlantı için “**Bağlantıyı kaldır**” veya “**Bağlı bırak**” seçin. Seçim, menünün yerine sonucu ve kararı verenin adını koyar; tüm satırlar işlendiğinde uyarı da işlenmiş olur.

## Sık sorulan sorular {#faq}

### Discord'da bir üyenin çift hesabı olduğunu nasıl anlarım?

RaidProtect'in [captcha](./captcha.md#activity-alts) özelliğiyle, sunucunuzdaki bir üyeyle büyük olasılıkla aynı kişi tarafından kullanılan yeni gelen biri ekibinize bildirilir. Bir üyeye zaten bağlı hesapları görmek için `/alt` komutunu üyenin etiketi ya da [kimliğiyle](../guides/id.mdx) kullanın.

### Yasaklı bir üyenin başka bir hesapla geri dönmesini nasıl engellerim?

Hesaplarını `/alt` ile bağlayın. “**Hemen**” modunda birini yasaklamak, sunucuda olmayanlar dahil diğerlerini de yasaklar. Yaptırımların yayılması yalnızca [Premium](/premium) sunuculara özeldir.

### Discord sunucusunda çift hesabı nasıl yasaklarım?

[Kişi başına tek hesap](#single-account) ayarını etkinleştirin: her grubun yalnızca ana hesabı sunucuya erişmeye devam eder, diğerleri Jail rolüyle karantinaya alınır. Ayar, ekibinizin ya da captcha'nın bağladığı hesaplar üzerinde çalışır.

### Çift hesaplar sunucular arasında paylaşılır mı?

Hayır. Gruplar sunucunuza özeldir ve diğer sunucularla hiçbir şey paylaşılmaz.

### RaidProtect çift hesapları bulmak için IP adresini kullanır mı? {#ip}

Hayır. IP adresini hiçbir zaman almayız: bot onu Discord'dan almaz ve [captcha Activity'si](./captcha.md#privacy), onu iletmeyen Discord proxy'si üzerinden geçer. Çift hesaplar ekibiniz tarafından `/alt` ile bağlanır ya da üyenin onayıyla yapılan cihaz doğrulamasıyla tespit edilir. Yalnızca cihaza dayanan bir bağlantı asla kendiliğinden uygulanmaz: ekibinize önerilir. Daha fazla bilgi için [Discord'da captcha ve doğrulama](/learn/captcha-discord#alts) hakkındaki makalemizi okuyun.

### Hesaplardan birinin yasağını kaldırırsam ne olur?

Hesaplardan birinin yaptırımını kaldırmak, onu grubun tüm hesapları için kaldırır.

### Sunucumda olmayan bir hesabı bağlayabilir miyim?

Evet. `/alt` panelinde “**Üye bağla**”ya tıklayın ve Discord kimliğini girin.

### /alt komutunu kim kullanabilir?

**Üyeleri Yasakla** iznine sahip üyeler.
