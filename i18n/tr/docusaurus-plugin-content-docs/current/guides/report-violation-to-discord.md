---
title: "Discord'a mesaj veya hesap bildirme"
heading: "Discord'a mesaj, hesap veya sunucu bildirme"
sidebar_label: Discord'a ihlal bildirme
description: "Bir mesajı, profili ya da sunucuyu Discord'a adım adım bildirin: nereye tıklanır, hangi kanıtlar saklanır ve ardından ne olur."
keywords: ["Discord'a şikayet", "Discord destek", "Trust and Safety", "taciz", "tehdit"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

Bir kullanıcı üyelerinize taciz mi ediyor, yasa dışı içerik mi yayıyor ya da özel bilgi mi paylaşıyor? Onu yasaklamak sunucunuzu korur, ancak hesabı başka yerlerde aktif kalır. Discord'un **Güven ve Güvenlik** ekibine bildirin: ihlal doğrulanırsa uyarı alabilir, hesabı silinene kadar gidebilir.

## <BotIcon name="Warning" />Hangi ihlaller bildirilmeli? {#types-of-violations}

- **Discord'a bildirilecekler:** **topluluğa zararlı** davranışlar (spam, yasa dışı içerik tanıtımı…) ve **bir kişiye yönelik ağır saldırılar** (doxxing, taciz).
- **Discord olmadan çözülecekler:** daha hafif davranışlarda kullanıcıyı sunucunuzdan **yasaklayın** ya da tüm Discord'da [engelleyin](https://support.discordapp.com/hc/tr/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9).
- **Sunucunun moderatörü değilseniz:** moderasyon ekibini de bilgilendirin, harekete geçmesi gerekir.

Discord'un kuralları [Topluluk Kuralları](https://discord.com/guidelines)'nda anlatılır. [Kullanım Koşulları](https://discord.com/terms) daha hukuki ve okuması daha zordur.

## <BotIcon name="Report" />Discord üzerinden bildirme {#report-to-tns}

En hızlı yöntem budur: Discord mesajı yazarı ve tarihiyle birlikte doğrudan alır.

<Figure caption="Bildirim, mesajın menüsünden yapılır.">
  <ReportScene />
</Figure>

### Bir mesaj {#report-message}

1. Mesaja **sağ tıklayın**, mobilde ise **uzun basın**.
2. “**Mesajı Bildir**” seçeneğini seçin.
3. İhlali seçin, sonraki ekranda ayrıntı verin, ardından gönderin.

:::warning
**Silmeden önce bildirin.** Mesaj silindikten sonra onu bildiremezsiniz. Yazarını son mesajlarıyla birlikte yasaklamak da aynı sonucu doğurur.
:::

### Bir profil {#report-profile}

Kullanıcı adı, avatar ya da biyografi kuralları mı ihlal ediyor? Profili açın, **üç noktaya** tıklayın, ardından “**Profili Bildir**” seçeneğini seçin. Sorun olan öğeleri işaretleyin.

### Bir sunucu {#report-server}

Mobilde **sunucunun adına** dokunun, ardından “**Sunucuyu Bildir**” seçeneğine kadar kaydırın. Seçeneği bulamazsanız sunucudan birkaç mesajı bildirin: ihlali gösteren onlardır.

## <BotIcon name="Search" />Kanıt saklama {#evidence}

<Anchor id="recover-evidences" />Her mesajın **bağlantısını** saklayın, özellikle tekrarlanan olaylarda ya da şikâyet durumunda: mesaja sağ tıklayın, ardından “**Mesaj bağlantısını kopyala**” seçeneğini seçin. Hesabın [kimliğini](./id.mdx) de not edin: kullanıcı adı değişse bile aynı kalır.

Tek başına bir ekran görüntüsü Discord için pek bir şey kanıtlamaz, çünkü sahtesini yapmak kolaydır. Yine de ekibiniz için işe yarar.

:::danger
Acil bir tehlike varsa önce ülkenizin acil durum servislerine başvurun. Discord onların yerine müdahale edemez.
:::

## <BotIcon name="Info" />Avrupa Birliği'nde yasa dışı içerik bildirme {#dsa}

Avrupa Birliği'nde yaşıyorsanız yasa dışı bir içeriği **[discord.com/report](https://discord.com/report)** formuyla da bildirebilirsiniz. Form mesajın bağlantısını ister.

## <BotIcon name="Time" />Peki sonra? {#discord-response}

- **Bildiriminiz anonimdir.** Discord, bildirimi yapanın kim olduğunu kullanıcıya söylemez.
- **Süre, ihlalin ciddiyetine bağlıdır.** Avrupa formunda Discord, ciddi vakalar için 24 ila 48 saat, diğerleri için yaklaşık bir hafta hedefler.
- **Her zaman yanıt almazsınız.** Discord içeriği silebilir, hesabı uyarabilir ya da askıya alabilir, ancak size ayrıntı vermeyebilir.
- **Aynı bildirimi on kez göndermeyin:** tekrarlar işlemi yavaşlatır.

Bu arada sunucunuzu koruyun: hesabı [yasaklayın](../features/moderation.mdx#ban) ve [loglar](../features/logs.md) ile bir kayıt tutun.
