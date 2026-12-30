---
title: "Discord'da moderasyon şeffaflığı"
heading: "Şeffaflık: moderasyonunuzu üyelerinize gösterme"
sidebar_label: Şeffaflık
description: "Üyelerinize Discord sunucunuzun nasıl yönetildiğini gösterin: düzenli özetler, bir kanalda yayınlanan yaptırımlar ve /transparency komutu."
keywords: ["herkese açık cezalar", "ban duyurusu", "ceza kanalı", "cezaları gösterme"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Bir Discord sunucusunda üyeleriniz moderasyon ekibinizin ne yaptığını görmez. RaidProtect'in **Şeffaflık** özelliği bunu onlara gösterir, sizin rapor yazmanız gerekmez.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Ne işe yarar:** üyelerinize kaç yaptırım uygulandığını, hangileri olduğunu ve isterseniz kimin uyguladığını göstermek.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Moderasyon', 'Şeffaflık']} />

</InBrief>

## <BotIcon name="Info" />Şeffaflık nasıl çalışır? {#working}

Üç bölümü vardır, bunları birleştirebilirsiniz:

| Bölüm | Üyelerinizin gördüğü |
|---|---|
| [Periyodik özetler](#recaps) | Moderasyonun rakamlarla özeti, bir kanalda düzenli aralıklarla yayınlanır. |
| [Herkese açık modlog](#modlog) | Her moderasyon eylemi, tek tek, bir kanalda. |
| [`/transparency` komutu](#command) | Son rapor, istek üzerine gösterilir. |

## <BotIcon name="Settings" />Şeffaflığı yapılandırma {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Moderasyon**” sekmesini açın.
3. “**Şeffaflık**” yanındaki “**Yapılandır**” düğmesine tıklayın.

Ekran size “**Periyodik özetler**”e, “**Herkese açık modlog**”a ve “**/transparency komutu**” anahtarına erişim verir.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Periyodik özetler {#recaps}

Özet, moderasyon eylemlerinin rakamlarla bir özetidir ve seçtiğiniz sıklıkta bir kanalda otomatik olarak yayınlanır. İçeriği:

- dönemdeki **toplam moderasyon eylemi sayısı**;
- yaptırım türüne göre döküm (yasaklamalar, softban'lar, atmalar, timeout'lar, mute'lar, jail'e almalar, uyarılar ve diğer eylemler);
- **[ScamLens](./scam-images.md) tarafından engellenen dolandırıcılık** sayısı;
- **otomatik** eylemler ile **ekibin** eylemleri arasındaki dağılım.

### Özet oluşturma {#create-recap}

<SettingsPath to={['Moderasyon', 'Şeffaflık', 'Periyodik özetler']} />

1. Boş bir yuvanın yanındaki “**Ekle**”ye tıklayın.
2. Yeni özetin ekranı açılır: **sıklığını**, yayınlanacağı **kanalı**, isteğe bağlı olarak **etiketlenecek** bir rolü ayarlayın, ardından başlığın sağındaki “**Etkinleştir**”e tıklayın.

Bir özete daha sonra dönmek için listede yanındaki “**Düzenle**”ye tıklayın.

<Settings start="recaps" />

Yeni bir özet devre dışı oluşturulur. Varsayılan olarak haftalıktır ve herkese açık modlog kanalında yaklaşık 08:00'de yayınlanır.

Kullanılabilir sıklıklar: **Haftalık**, **İki haftada bir**, **Aylık**, **Üç ayda bir** ve **Yıllık**. Aynı sıklıktaki iki özet aynı kanalda yayınlanamaz.

Bir özetin ekranından ayrıca şunları yapabilirsiniz:

- özeti “**Yeniden adlandır**” ile yeniden adlandırmak (sıklığın adını kullanmak için alanı boş bırakın);
- yayın “**Zaman**”ını ayarlamak (aşağıya bakın);
- [`/transparency` komutunun](#command) kaynağı yapmak için “**/transparency ile besle**”ye tıklamak;
- özeti silmek için “**Sil**” düğmesine tıklamak.

**1 özet** hakkınız var, <PremiumTag /> ile **5** (örneğin ekip için haftalık bir özet ve herkese açık aylık bir özet).

### Yayın zamanı {#recap-schedule}

1. Bir özetin ekranında “**Zaman**”a tıklayın.
2. Pencerede “**Yayınlanma saati**”ni seçin (yerel saat, `00:00` ile `23:00` arası).

<SettingsModal name="recapSchedule" />

| Sürüm | Yayın zamanı |
|---|---|
| Ücretsiz | Seçilen saatten itibaren 12 saatlik bir aralıkta |
| <PremiumTag /> | Seçilen saate yakın, 1 saat toleransla |

Seçilen saat, “**Zaman**” satırının altında hatırlatılan **sunucunun saat dilimini** izler. Tüm sunucu için yalnızca bir kez ayarlanır:

<SettingsPath to={['Genel', 'Saat dilimi']} />

“**Düzenle**”ye tıklayın, ardından “**Saat dilimi (UTC)**” içinden farkınızı seçin ya da `Europe/Paris` gibi “**Özel saat dilimi**” yazın; bu öncelikli olur ve yaz saatini otomatik olarak yönetir.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Herkese açık modlog {#modlog}

Herkese açık modlog, **her moderasyon eylemini** üyelerinizin görebildiği bir kanalda yalnızca göstermeyi seçtiğiniz bilgilerle yayınlar.

<SettingsPath to={['Moderasyon', 'Şeffaflık', 'Herkese açık modlog']} />

1. Bir kanal seçin ya da “**Benim için bir tane oluştur**”a tıklayın (RaidProtect `@everyone` için salt okunur bir `public-modlog` kanalı oluşturur).
2. “**Gösterilen bilgiler**” içinden seçin: “**Sebep**”, “**Moderatör**”, “**Süre**”, “**Yaptırım uygulanan üye**” (varsayılan: Sebep ve Süre).
3. “**Yayınlanan yaptırımlar**” içinden seçin: “**Manuel (ekip)**” ve/veya “**Otomatik (RaidProtect)**” (varsayılan: ikisi de).
4. Ekran başlığının sağındaki “**Etkinleştir**”e tıklayın.

<Settings start="modlog" />

Eylem otomatik olduğunda ve moderatör gösterimi etkinse modlog, moderatörün adı yerine “RaidProtect” yazar.

Modlog mesajları kimseye bildirim göndermez: ne yaptırım alan üye ne de moderatör bir bahsetme alır.

## <BotIcon name="Search" />`/transparency` komutu {#command}

<Command name="/transparency" />

Her üye **son şeffaflık raporunu**, yani biten son dönemin raporunu görmek için kullanabilir. Yanıtı yalnızca o görür.

- Komutun, Şeffaflık ekranındaki “**/transparency komutu**” anahtarıyla etkinleştirilmesi gerekir.
- Birden fazla özetiniz varsa bir özetteki “**/transparency ile besle**” düğmesi, onu komutun kullandığı kaynak olarak belirler. Bu özet listede ⭐ ile işaretlenir.

## Sık sorulan sorular {#faq}

### Üyelere yaptırımlar Discord'da nasıl gösterilir?

[Herkese açık modlog](#modlog)'u etkinleştirin: RaidProtect her moderasyon eylemini, işaretlediğiniz bilgilerle birlikte seçtiğiniz kanalda yayınlar. Yalnızca rakam göstermek için bunun yerine bir [periyodik özet](#recaps) programlayın.

### Şeffaflık ücretsiz mi?

Evet. Ücretsiz sürümde, 12 saatlik bir aralıkta yayınlanan 1 özet bulunur. [Premium](/premium) 5 özet programlamanızı sağlar, 1 saat toleransla yayınlanır.

### Yaptırım uygulanan üye herkese açık modlogdan bildirim alır mı?

Hayır. Modlog mesajları ne yaptırım uygulanan üyeyi ne de moderatörü etiketler.

### Kaç özet programlayabilirim?

Ücretsiz sürümde yalnızca bir, [Premium](/premium) ile en fazla beş.

### Özet saat kaçta yayınlanır?

Seçtiğiniz saatte, `/settings` komutunun “**Genel**” sekmesinde ayarlanan sunucu saat diliminde. Ücretsiz sürümde yayın bu saatten itibaren 12 saatlik bir aralıkta gerçekleşir; Premium ile bir saat yaklaşıklıkla.

### Üyelerim kimin kendilerine yaptırım uyguladığını görür mü?

Yalnızca herkese açık modlogun gösterilen bilgilerinde “**Moderatör**”ü işaretlerseniz. Otomatik bir eylemde modlog bu durumda RaidProtect'i gösterir.
