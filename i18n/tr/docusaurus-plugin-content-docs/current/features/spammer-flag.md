---
title: "Discord spam hesapları: katılırken engelleyin"
heading: "Discord'un işaretlediği hesapları engelleme"
sidebar_label: Discord tarafından işaretlenen hesaplar
description: "Discord'un spam yapan olarak işaretlediği hesapları sunucunuza katıldıkları anda karantinaya alın, atın veya yasaklayın."
keywords: ["şüpheli hesap", "spamcı", "spam rozeti", "işaretlenmiş hesap"]
---

Discord bazı hesapları spam yapan olarak işaretler ama sunuculara katılmalarına izin verir. **Discord tarafından işaretlenen hesaplar** özelliğiyle RaidProtect bu hesaplara yaptırım uygular: katıldıkları anda ve sunucudaki bir üye işaretlendiği anda.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Ne işe yarar:** Discord'un zaten tanıdığı spam hesaplarını üyelerinizi rahatsız etmeden önce uzaklaştırır.
- <BotIcon name="Sanctions" />**Varsayılan:** özellik etkinleştirildiğinde işaretlenen hesap karantinaya alınır.
- <BotIcon name="Settings" />**Nereden ayarlanır:** <SettingsPath to={['Katılımlar', 'Discord tarafından işaretlenen hesaplar']} />

</InBrief>

## <BotIcon name="Warning" />RaidProtect işaretlenen hesapları nasıl tespit eder? {#working}

İşareti Discord'un kendisi koyar. RaidProtect, Discord'un görünür kıldığı işaretleri ek bir istek yapmadan okur. İki işaret vardır ve her biri için bir yaptırım seçersiniz:

| İşaret | Ne olduğu | Süre |
|---|---|---|
| “**Spam yapan olarak işaretlenen hesap**” | Discord, hesabın mesajlarını bir uyarının arkasına gizler. | İşaret, Discord kaldırana kadar sürer. |
| “**Olağandışı DM etkinliği**” | Hesap toplu olarak özel mesaj gönderir. | Discord onu kendiliğinden, çoğunlukla birkaç saat içinde kaldırır. |

<ExperimentCard title="Olağandışı DM etkinliği">

Bu işaret deneysel bir özelliktir ve yalnızca RaidProtect'in beta sürümünde kullanılabilir.

</ExperimentCard>

## <BotIcon name="Settings" />Yaptırımları ayarlama {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Discord tarafından işaretlenen hesaplar**” yanındaki “**Yapılandır**”a tıklayın.
4. Özelliği etkinleştirin, ardından her işaret için yaptırımı seçin.

Premium olmadan ekran görüntülenebilir ama hiçbir yaptırım uygulanmaz.

### Yaptırımlar {#actions}

| Yaptırım | Etki |
|---|---|
| “**Hiçbir şey yapma**” | İşaret yok sayılır. |
| “**Karantina**”, varsayılan | Üye [jail rolünü](./sanctions.mdx#jail) alır. Karantina, Discord işareti kaldırdığında sona erer. |
| “**Atma**” | Üye atılır; işaretli kalıyorsa geri döndüğünde yeniden atılır. |
| “**Yasaklama**” | Spam yapan hesap işareti için kalıcıdır; DM etkinliği için işaretin sonuna kadar sürer. |

- **Karantina için bir jail rolü gerekir**; bu rol “**Moderasyon**” > “**Cezalar**” sekmesinde yapılandırılır. Rol yoksa RaidProtect özelliği etkinleştirmeyi reddeder ve bunu size söyler.
- **`/unjail` karantinayı kaldırmaz**: karantina, Discord işareti kaldırdığında ya da özelliği devre dışı bıraktığınızda sona erer.
- **Aynı anda iki işaret**: ikisinden daha ağır olan yaptırım uygulanır.

Yaptırımlar, “**Discord işareti**” moderatörüyle [`/sanctions`](./sanctions.mdx#search) içinde görünür.

### Kimlerin asla hedeflenmediği {#exempt}

- **botlar**;
- **ekip**: “**Sunucuyu Yönet**” veya “**Mesajları Yönet**” iznine sahip üyeler (yöneticiler de kapsanır).

### Gereken izinler {#permissions}

RaidProtect'in rolü, üyenin en yüksek rolünün **üstünde** olmalı ve RaidProtect'te yaptırıma karşılık gelen izin bulunmalıdır. Aksi halde yaptırım uygulanmaz.

| Yaptırım | RaidProtect'in izni |
|---|---|
| Karantina | “**Rolleri Yönet**” |
| Atma | “**Üyeleri At**” |
| Yasaklama | “**Üyeleri Yasakla**” |

## Sık sorulan sorular {#faq}

### Discord'da spam hesapları nasıl engellenir?

[Premium](/premium) bir sunucuda `/settings` içindeki “**Katılımlar**” sekmesinden “**Discord tarafından işaretlenen hesaplar**” özelliğini etkinleştirin, ardından karantina, atma veya yasaklamayı seçin. Yaptırım hesap katılır katılmaz uygulanır. Discord tarafından işaretlenmeden spam yapan üyeler için [anti-spam](./anti-spam.mdx) özelliğini kullanın.

### Discord neden bir hesabı spam yapan olarak işaretler?

Bunu RaidProtect değil, Discord belirler. Spam yapan olarak işaretlenen bir hesabın mesajları bir uyarının arkasında gizlenir. “**Olağandışı DM etkinliği**” işareti, toplu olarak özel mesaj gönderen hesapları hedefler.

### RaidProtect bir spam işaretini kaldırabilir mi?

Hayır, yalnızca Discord kaldırabilir. İşaret kalktığında RaidProtect karantinayı kaldırır.

### İşaretli bir üyeye neden yaptırım uygulanmadı?

Özelliğin etkin olduğunu, sunucunun Premium olduğunu, yaptırımın “**Hiçbir şey yapma**” olmadığını ve üyenin ne bot ne de ekipten biri olduğunu kontrol edin. RaidProtect'in rolü de onunkinin üstünde olmalıdır.

### Bir üye karantinada, nasıl serbest bırakılır?

`/unjail` ile değil: karantina, Discord işareti kaldırdığında sona erer. Bir hata olduğunu düşünüyorsanız özelliği devre dışı bırakın ya da işaretin yaptırımını “**Hiçbir şey yapma**”ya alın.

### Sunucum Premium'u kaybederse ne olur?

Artık hiçbir yaptırım uygulanmaz ve süren karantinalar, üyenin bir sonraki mesajında veya bir sonraki güncellenişinde kaldırılır.
