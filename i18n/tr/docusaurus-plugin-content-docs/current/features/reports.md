---
title: "Discord şikayet sistemi: üyeleriniz uyarsın"
heading: "Bildirimler: üyeleriniz sizi uyarabilsin"
sidebar_label: Bildirimler
description: "Üyeleriniz Discord sunucunuzda bir mesajı ya da profili bildirsin. Moderatörleriniz uyarı alır ve hepsini tek bir kanaldan işler."
keywords: ["şikayet", "üye ihbar etme", "mesaj bildirme", "yetkiliye haber verme", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Moderatörleriniz Discord sunucunuzun tüm kanallarını sürekli okuyamaz, ancak üyeleriniz sorunları görür. RaidProtect'in **bildirim** özelliğiyle şüpheli bir mesajı ya da üyeyi sağ tıklayarak, bir düğmeyle ya da `/report` komutuyla ekibinize bildirirler. Her uyarı, moderatörlerinizin işleyip yaptırım uygulayabileceği bir kanala düşer.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Ne işe yarar:** üyelerinizin şüpheli bulduğu her şeyi tek yerde toplamak.
- <BotIcon name="ChannelText" />**Varsayılan:** uyarılar genel log kanalınıza düşer ve `@here` etiketler.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Moderasyon', 'Bildirimler']} />

</InBrief>

## <BotIcon name="Report" />Bir mesaj ya da üye nasıl bildirilir? {#working}

Bildirimler [etkinleştirildiğinde](#config) üyelerinizin 4 yöntemi olur. Sağ tıklamadan ya da komuttan sonra, sebebi belirtmek için bir pencere açılır.

1. **Bir mesaja sağ tıklama:** “**Uygulamalar**”ı, ardından “**Bu mesajı bildir**”i seçmek.
2. **Bir profile sağ tıklama:** “**Uygulamalar**”ı, ardından “**Kullanıcıyı bildir**”i seçmek.
3. **Bir bilgi panelinin düğmesi:** [`/display public` panelinde](./display.mdx) “Şikayet” özelliği etkinse panelin hemen altında bir “**Üye şikayet et**” düğmesi görünür.
4. **`/report` komutu:** sunucunun herhangi bir kanalında kullanılır.

<Command name="/report (üye)" />

`(üye)` yerine istediğiniz kullanıcıyı yazın.

### Üyenin bildirebilecekleri {#content}

Bir üye profiline sağ tıklanarak ya da `/report` ile bildirildiğinde pencere, neyin sorun olduğunu da sorar: profil fotoğrafı, kullanıcı adı, biyografi, sesli kanaldaki etkinlik ya da özel mesajlardaki etkinlik.

Ayrıca “**Sunucudaki mesajlar**” seçeneğini sunar. Bu durumda bildirim başlığı kanalın son mesajlarını, **silinmiş mesajlar dahil** içerir: silinmiş olarak işaretlenir ve bildirilen üye kalın yazılır. RaidProtect, [bellekteki mesajlar](./logs.md#cache) kadar geriye gider: 30 dakika ya da <PremiumTag /> bir sunucuda 24 saat.

:::info
Bildirimleri etkinleştirmek [mesaj önbelleğini](./moderation.mdx#snipe) de etkinleştirir: bildirilen içeriği uyarıya eklemeyi sağlayan odur.
:::

## <BotIcon name="Settings" />Bildirimlerin yapılandırılması {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Moderasyon**” sekmesini açın.
3. “**Bildirimler**” yanındaki “**Yapılandır**” düğmesine tıklayın.
4. Bildirim sistemini açmak için ekran başlığının sağındaki “**Etkinleştir**”e tıklayın.

Aşağıdaki tüm ayarlar bu ekrandadır.

<Settings start="reports" />

### Kanalı yapılandırma {#config-channel}

<SettingsPath to={['Moderasyon', 'Bildirimler', 'Bildirimlerin alınması']} />

“**Düzenle**”ye tıklayın, ardından istediğiniz kanalı seçin (_örn: #bildirimler veya #reports_). RaidProtect'in `bildirimler` adlı özel bir kanal oluşturması için “**Benim için bir kanal oluştur**”u da işaretleyebilirsiniz.

Hiçbir kanal seçmezseniz veya log kanalını seçerseniz bildirimler genel log kanalınızı izler.

<SettingsModal name="reportChannel" />

:::warning
Bildirimlerin doğru yönetilmesi için kanal moderatörlere ve yöneticilere ayrılmalıdır.
:::

### Bildirim rolünü yapılandırma {#config-role}

<SettingsPath to={['Moderasyon', 'Bildirimler', 'Bildirim rolü']} />

“**Düzenle**”ye tıklayın, ardından etiketlenecek rolü seçin (_örn: @Moderatör veya @Notifs reports_) ya da bir “**Diğer bahsetme**”yi işaretleyin: `@everyone`, `@here` veya “**Benim için bir rol oluştur**” (RaidProtect `Yeni bildirim` rolünü oluşturur).

Hiçbir rol yapılandırılmazsa `@here` etiketlenir.

<SettingsModal name="reportRole" />

### Bildirimlerin gruplanması {#group}

<SettingsPath to={['Moderasyon', 'Bildirimler', 'Gruplama']} />

Aynı üyeyi birden fazla bildirim hedeflediğinde bunları birlikte ya da ayrı ayrı alabilirsiniz. “**Etkinleştir**” veya “**Devre dışı bırak**”a tıklayın:

- **Etkin** *(varsayılan)*: tek bir uyarıda gruplanırlar. Sonraki bildirimler ona eklenir, örneğin “**2 kullanıcı tarafından bildirilen 3 mesaj ve 1 profil**”.
- **Devre dışı**: her bildirim kendi uyarısını oluşturur.

<a id="config-notify"></a>

### Bildirenin bilgilendirilmesi {#notify}

<SettingsPath to={['Moderasyon', 'Bildirimler', 'Bildirenin bilgilendirilmesi']} />

“**Düzenle**”ye tıklayarak, bildirimi işlendikten sonra bildirimi yapan üyenin DM olarak neyi alacağını seçin:

| Seviye | Etki |
|---|---|
| **Devre dışı** | Bildirenler hiçbir bildirim almaz. |
| **Yalnızca işlem** *(varsayılan)* | Bildirene bildiriminin işlendiği söylenir. |
| **Sonuçla birlikte** | Bildirimin kabul edilip edilmediği belirtilir. |
| **Moderatörle birlikte** | Bildirimi hangi moderatörün işlediği de belirtilir. |

Bildiren, başka bildirimlerle gruplanmış olsa bile bildirim başına yalnızca tek bir mesaj alır.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Güven rolü <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderasyon', 'Bildirimler', 'Güven rolü']} />

<PremiumCard only compact>

“**Güven rolü**”, en güvenilir üyelerinizin acil durumda hemen harekete geçmesini sağlar. Bu role sahip bir üye bildirim yaptığında “**Önleyici işlem**”i işaretleyebilir: bildirilen kullanıcı, bir moderatör bildirimi işleyene kadar **24 saatlik önleyici bir timeout** alır.

“**Düzenle**”ye tıklayın, ardından rolü seçin ya da “**Benim için bir rol oluştur**”u işaretleyin (RaidProtect `Güvenilir bildirici` rolünü oluşturur). Güven rolünü devre dışı bırakmak için alanı boş bırakın.

Önleyici timeout'un işleyişi:

- **Sessizdir**: bir moderatör yaptırımı onaylayana kadar bildirilen kullanıcı DM almaz.
- Sebebi, bildirimin sebebinin ardından gelen “**Önleyici yaptırım:**”dır.
- Bildirim bir mesajla ilgiliyse o mesaj silinir.
- Uyarı acil olarak işaretlenir: etiketin öncesinde “**🛑 Acil bildirim**” yer alır.
- Yaptırım bildirime bağlıdır: onu işleyen moderatör onaylayabilir veya iptal edebilir.

</PremiumCard>

### Bildirenlerin itibarı {#bad-reporters}

<SettingsPath to={['Moderasyon', 'Bildirimler', 'Sahte bildiriciler']} />

Bazı üyeler tekrar tekrar haksız yere bildirim yapar. “**Düzenle**”ye tıklayarak “**Bildiricilerin itibarı**” penceresini açın ve bildirimlerinin çoğu reddedildiğinde ne yapılacağına karar verin:

| Ayar | Rol | Değerler | Varsayılan |
|---|---|---|---|
| **Eşik** | Eylemden önce reddedilen bildirim sayısı | 3, 5, 6, 10 veya 15 | “**Devre dışı**” |
| **Pencere** | Hesaplama dönemi | 7, 14, 30, 60 veya 90 gün | 30 gün |
| **Eylem** | Eşiğe ulaşıldığında olanlar | Aşağıya bakın | “**Moderatörleri bilgilendir**” |
| **Yaptırım** | Sahte bildirene uygulanan yaptırım | Uyarı, Timeout, At veya Yasakla | Uyarı |

Olası eylemler:

- “**Moderatörleri bilgilendir**”: “**Bildirimleri engelle**” düğmesi ve bir yaptırım düğmesiyle (örn. “**Bildireni uyar**”) bir uyarı gönderilir.
- “**Otomatik engelle**”: üye artık bildirim gönderemez.
- “**Otomatik cezalandır**”: yapılandırılan yaptırım uygulanır.
- “**Engelle ve cezalandır**”: önceki iki eylemi birleştirir.

<SettingsModal name="reportBad" />

Bir üyeyi istediğiniz zaman [`/block` komutuyla](./utilities.mdx#block) kendiniz de bildirim göndermekten engelleyebilirsiniz.

:::info
Sunucunuzda bir [Mute rolü](./sanctions.mdx#mute) varsa, [mute eşiğinizden](./sanctions.mdx#mute-threshold) uzun bir timeout bu rol üzerinden uygulanır.
:::

## <BotIcon name="Sanctions" />Bildirimleri yönetme {#manage}

Her bildirim, yapılandırılan kanala birkaç eylemi olan bir uyarı olarak gelir:

- “**Üstlen**”, diğer moderatörlere bu bildirimle sizin ilgilendiğinizi gösterir. Düğme ardından “**Üstlenildi**” olur.
- “**Bu üyeye yaptırım uygula…**”, bildirim üstlenildikten sonra kullanılabilen bir menüdür. Bildirimler kanalından çıkmadan bildirilen kullanıcıya doğrudan bir yaptırım uygular.
- “**Çözüldü**”, bildirilen kullanıcıya yaptırım uygulamadan bildirimi kabul edilmiş olarak işaretler. Bildirim geçerliyse ama durum zaten çözülmüşse (uyarı yapıldı, mesaj yazarı tarafından silindi…) kullanın.
- “**Reddet**”, meşru olmayan bir bildirimi eler. Reddedilenler [bildirenlerin itibarı](#bad-reporters) için sayılır.

:::note
Moderatörlerinizin bu eylemleri kullanmayı bildiğinden emin olun ve aktif üyelerinizi sorumlu bildirimde bulunmaya teşvik edin.
:::

## Sık sorulan sorular {#faq}

### Bir üye ya da mesaj nasıl bildirilir?

Bir üye bir mesaja ya da profile sağ tıklayıp “**Uygulamalar**”ı, ardından “**Bu mesajı bildir**” ya da “**Kullanıcıyı bildir**”i seçebilir. Bir bilgi panelinin düğmesini ya da herhangi bir kanalda `/report (üye)` komutunu da kullanabilir: sebep ardından bir pencerede yazılır.

### Discord sunucusuna bildirim düğmesi nasıl eklenir?

`/display public` ile bir [bilgi paneli](./display.mdx) oluşturun ve “Şikayet” özelliğini etkinleştirin. Seçtiğiniz kanalda panelin altında bir “**Üye şikayet et**” düğmesi görünür.

### Bildirimler nereye gelir?

Yapılandırdığınız bildirim kanalına, yoksa genel log kanalınıza gönderilir. Bu kanal, bildirimlerin doğru işlenmesi için moderatörlere ve yöneticilere ayrılmalıdır.

### Her bildirimde hangi rol etiketlenir?

Yapılandırdığınız bildirim rolü veya `@everyone`. Ayar yoksa RaidProtect `@here` etiketler.

### Bildirimi yapan üye sonuçtan haberdar edilir mi?

Evet, varsayılan olarak: bildirimi işlendiğinde bir özel mesaj alır. [Bildirenin bilgilendirilmesi](#notify) ayarıyla ona sonucu ve moderatörün adını da bildirebilir ya da hiçbir şey göndermeyebilirsiniz.

### Bildirilen bir üyenin silinen mesajları görülebilir mi?

Evet, bildirim “**Sunucudaki mesajlar**” ile ilgiliyse: başlık kanalın son mesajlarını, silinenler dahil, 30 dakika sınırı içinde (bir [Premium](/premium) sunucuda 24 saat) içerir.

### Sahte bildirimler nasıl sınırlanır?

“**Sahte bildiriciler**” ayarı, bildirimleri düzenli olarak reddedilen üyeler üzerinde işler. Bir eşik ve bir hesaplama penceresi, ardından bir eylem belirlersiniz: moderatörleri bilgilendirmek, bildirimleri engellemek, yaptırım uygulamak ya da ikisi birden. Bir üyeyi [`/block` komutuyla](./utilities.mdx#block) elle de engelleyebilirsiniz.

### RaidProtect bildirimleri ücretsiz mi?

Evet. Yalnızca [güven rolü](#trusted-role) ve 24 saate çıkarılan mesaj belleği [Premium](/premium) sunucularına ayrılmıştır.
