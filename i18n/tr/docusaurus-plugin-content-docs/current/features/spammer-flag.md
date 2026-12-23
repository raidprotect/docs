---
title: Discord tarafından işaretlenen hesaplar
description: "RaidProtect, Discord'un spam yapan veya olağandışı DM etkinliği olan olarak işaretlediği hesaplara karantina, atma veya yasaklama uygular; hesap katıldığı anda devreye girer."
---

Discord bazı hesapları spam yapan olarak işaretler ama sunuculara katılmalarına izin verir. RaidProtect'in yalnızca [Premium](/tr/premium) sunuculara ayrılmış **Discord tarafından işaretlenen hesaplar** özelliği bu hesaplara bir yaptırım uygular: katıldıkları anda ve sunucudaki bir üye işaretlendiği anda.

<PremiumCard only />

## ❓ Nasıl çalışır {#working}

RaidProtect, Discord'un görünür kıldığı işaretleri ek bir istek yapmadan okur. Her birinin kendi yaptırımı olan iki işaret vardır:

| İşaret | Ne olduğu | Süre |
|---|---|---|
| “**Spam yapan olarak işaretlenen hesap**” | Discord, hesabın mesajlarını bir uyarının arkasına gizler. | İşaret, Discord kaldırana kadar sürer. |
| “**Olağandışı DM etkinliği**” | Hesap toplu olarak özel mesaj gönderir. | Discord onu kendiliğinden, çoğunlukla birkaç saat içinde kaldırır. |

:::info Yalnızca beta
“**Olağandışı DM etkinliği**” işareti yalnızca RaidProtect'in beta sürümünde mevcuttur.
:::

## 🛠️ Yapılandırma {#config}

1. [`/settings` komutunu](../setup.md#settings) çalıştırın.
2. “**Katılımlar**” sekmesini açın.
3. “**Discord tarafından işaretlenen hesaplar**” yanındaki “**Yapılandır**”a tıklayın.
4. Özelliği etkinleştirin, ardından her işaret için yaptırımı seçin.

İşaretlenen hesaplara işlem yapmak yalnızca Premium sunuculara ayrılmıştır: Premium olmadan ekran görüntülenebilir kalır ama hiçbir yaptırım uygulanmaz.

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

RaidProtect'in rolü, üyenin en yüksek rolünün **üstünde** olmalı ve RaidProtect'in ilgili izne (“**Rolleri Yönet**”, “**Üyeleri At**” veya “**Üyeleri Yasakla**”) sahip olması gerekir. Aksi halde yaptırım uygulanmaz.

## Sık sorulan sorular {#faq}

### İşaretli bir üyeye neden yaptırım uygulanmadı?

Özelliğin etkin olduğunu, sunucunun Premium olduğunu, yaptırımın “**Hiçbir şey yapma**” olmadığını ve üyenin ne bot ne de ekipten biri olduğunu kontrol edin. RaidProtect'in rolü de onunkinin üstünde olmalıdır.

### Bir üye karantinada, nasıl serbest bırakılır?

`/unjail` ile değil: karantina, Discord işareti kaldırdığında sona erer. Bir hata olduğunu düşünüyorsanız özelliği devre dışı bırakın ya da işaretin yaptırımını “**Hiçbir şey yapma**”ya alın.

### Sunucum Premium'u kaybederse ne olur?

Artık hiçbir yaptırım uygulanmaz ve süren karantinalar, üyenin bir sonraki mesajında veya bir sonraki güncellenişinde kaldırılır.
