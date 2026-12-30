import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Advent Takvimi',
    day: '{n}. gün',
    newBadge: 'Yeni kutu',
    title: "RaidProtect'in Advent Takvimi",
    subtitle: '1-24 Aralık arasında her gün bir yenilik.',
    close: 'Kapat',
    pick: 'Günün kutusunu açın ya da daha önce açtığınız bir kutuya geri dönün.',
    locked: '{n} Aralık tarihinde açılıyor',
    soon: 'Bu kutu henüz açılamıyor. Bu akşam ya da yarın tekrar bakın.',
    christmas: 'Mutlu Noeller! Ay boyunca bizi takip ettiğiniz için teşekkürler.',
    christmasLocked: '25 Aralık’ta sizi bir sürpriz bekliyor.',
    changelog: 'Tüm değişiklik günlüğünü gör',
    notify: 'Bildirim al',
    embedTitle: 'Takvimin kutularını açın',
    embedText: 'Her yeniliği gün gün bulun ve günün kutusunu açın.',
    embedCta: 'Takvimi aç',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Diğer sunucular filtresi için istisnalar',
      items: [
        '[Diğer sunucular](/docs/features/automod#servers) filtresi artık kanalların yanı sıra **rolleri** ve **üyeleri** de yok sayıyor.',
        'Hepsi yeni [İstisnalar](/docs/features/automod#servers-ignored) ekranından ayarlanıyor.',
        '[Yaptırımların](/docs/features/sanctions#config) ayar ekranı daha derli toplu hâle geliyor.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha etkileşimli oluyor',
      items: [
        'Kod captcha’sı, tüm sunucularda yerini [etkileşimli captcha](/blog/3.7.0-interactive-captcha)’ya bırakıyor.',
        'Activity açılmazsa üye [tarayıcısında doğrulanır](/docs/features/captcha#fallback).',
        'Activity’nin kimden [onay isteyeceğini](/docs/features/captcha#consent) siz seçersiniz.',
        '[Atılmadan önceki süre](/docs/features/captcha#timeout) dolduğunda yapılan atmalar, bot yeniden başlasa bile geçerli kalır.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Daha büyük sunucu listeleri',
      items: [
        '[Sunucu listelerinin](/docs/features/automod#servers-lists) kendi ekranı var ve **Premium** ile 25’ten 50 yere çıkıyorlar.',
        'Yeni [anahtarlar](/docs/features/automod#servers-switches): doğrulanmış sunucular, büyük sunucular, 18+ sunucular ve küçük sunucular.',
        'Her [ScamLens](/docs/features/scam-images#list-sanction) listesinin kendi yaptırımı var (**Premium**).',
        'Captcha ekranının üstünde bir **Captcha’yı test et** düğmesi.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Yepyeni bir karşılama mesajı',
      items: [
        'Bir [Görünüm](/docs/features/onboarding#welcome-look) penceresi: embed ya da yeni düzen, ve karşılama kartının arka planı.',
        'Her katılımda rastgele seçilen [birden fazla karşılama metni](/docs/features/onboarding#welcome-text).',
        'Sunucu rehberinin eylemleri [tek tıklık düğmelere](/docs/features/onboarding#welcome-buttons) dönüşüyor.',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Activity’siz bir captcha',
      items: [
        'Bir [Discord içi captcha](/docs/features/captcha#keypad): üye bir görseldeki kodu karıştırılmış bir tuş takımına yazar.',
        '[Activity](/docs/features/captcha#activity) içinde yeni bir sınav: noktaları sırayla birleştirin.',
        'Captcha mesajı silinirse kendiliğinden yeniden gönderilir.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Bir rol, kanal veya emoji hakkında her şey',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo), tehlikeli izinler dahil bir rol hakkındaki her şeyi gösterir.',
        '[`/channel info`](/docs/features/utilities#channel-info), bir kanalı kimlerin gördüğünü söyler ve @everyone’ın riskli izinlerini bildirir.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) ve [`/emojis roles`](/docs/features/utilities#emojis-roles) bir emojinin ayrıntılarını ve rollerini gösterir.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Davetleriniz kontrol altında',
      items: [
        '[`/invites`](/docs/features/invites), Discord’un 1.000 davet sınırına göre ne durumda olduğunuzu gösterir.',
        'En çok kullanılan davetler, oluşturucuları ve 15 günlük bir [grafik](/docs/features/invites#chart).',
        '[Gelişmiş davetler](/docs/features/invites#create): süre, kullanım sayısı, katılımda verilen roller, kişi listesi.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Bir yaptırımdan sonra temizlik',
      items: [
        '`delete-invites` seçeneği [cezalandırılan üyenin davetlerini siler](/docs/features/sanctions#delete-invites), **Premium** ile otomatik olarak.',
        '[Otomatik davet sınırı](/docs/features/invites#auto-limit) (**Premium**), üst sınırdan önce yer açar.',
        'Bir [Hiyerarşi](/docs/setup#hierarchy) ekranı, RaidProtect’in yönetemediği rolleri listeler.',
        '[Anti-spam](/docs/features/anti-spam#config) bir menüye dönüşüyor, her spam türü için bir giriş.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Ekip hâlinde moderasyon',
      items: [
        '`/sanctions` ve `/modview` yanıtları **Herkese aç** düğmesiyle [kanalda paylaşılır](/docs/features/sanctions#public).',
        '[`/sanctions clear`](/docs/features/sanctions#clear) bir üyenin sicilini, sunucu sahibi içinse tüm sunucunun sicilini temizler.',
        'Jail’deki üyelerin [takma adının başında bir 🔒 kilit](/docs/features/sanctions#jail-nickname).',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "Rakamlarla yaptırımlar",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats): sunucunuzun 7 günden 12 aya kadar yaptırımları, bir grafikle.",
        "**Jail'e dönüştür** düğmesi [yasağı kaldırır](/docs/features/sanctions#ban-to-jail) ve üye geri döndüğünde onu jail'e alır.",
        "`/sanctions search` bir yaptırımı sebebinden bulur, [`/sanctions clear`](/docs/features/sanctions#clear) ise filtre kabul eder.",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "Captcha'ya geri dönüş",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify): bir üyeyi captcha'ya geri gönderin, doğrulandıktan sonra rollerini geri alır.",
        "**Premium**: [doğrulanmamışlara hatırlatma](/docs/features/captcha#reminder), captcha'yı çözmeyenlere bildirim gönderir.",
        "Üye çabuk ayrılırsa [karşılama mesajı](/docs/features/onboarding#welcome-mention) silinir.",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Sunucunuzun tüm logları",
      items: [
        "Yeni [sunucu logları](/docs/features/logs) tüm sunuculara geliyor: her biri kendi kanalında beş aile.",
        "Her log [işlemi kimin yaptığını](/docs/features/logs#families) söyler ve bir değişikliğin öncesini ve sonrasını gösterir.",
        "**Premium**: ses logları, Kompakt biçim ve 24 saatlik [bellekteki mesajlar](/docs/features/logs#cache).",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "Daha hızlı bir ScamLens",
      items: [
        "Tanınan bir dolandırıcılık görseli anında [silinir ve yaptırım uygulanır](/docs/features/scam-images#sanction).",
        "Bilinen bir dolandırıcılığa benzeyen ama kesin olmayan bir görsel yaptırımsız silinir ve loglara kopyalanır.",
        "Gönderildikten 15 dakikadan sonra tanınan bir dolandırıcılık, kimin nereye gönderdiğini ve neden bir şey uygulanmadığını **Yaptırım uygula** ve **Yok say** butonlarıyla birlikte gösterir.",
        "Aynı kanalın [logları](/docs/features/logs) tek bir mesajda toplanır.",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "Etiket Rolü için kademeler",
      items: [
        "[Etiket Rolü](/docs/features/tag-role#tiers) artık **kademelere** sahip: bir üye sunucu etiketini ne kadar uzun taşırsa o kadar çok rol alır.",
        "Ücretsiz sürümde etiket rolüne ek olarak 1 kademe, **Premium** ile 4 kademe ve her üye için elle ayarlanabilen kıdem.",
        "Bir tolerans süresi, etiket çıkarıldığında rolleri korur: 1 dakika, **Premium** ile 1 saate kadar.",
        "[ScamLens](/docs/features/scam-images): dolandırıcılık olayı başına tek log, silinen her mesajda güncellenir.",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "Davetler için bir anti-spam",
      items: [
        "Davetler için [anti-spam](/docs/features/anti-spam): kısa sürede çok fazla davet oluşturan üye cezalandırılır ve davetleri silinir.",
        "Botlar (davet takibi, ortaklıklar) varsayılan olarak yok sayılır.",
        "Ayar değişikliklerinin daha fazlası, öncesi ve sonrasıyla birlikte RaidProtect loglarına yazılır.",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect 30 dil konuşuyor",
      items: [
        "RaidProtect artık Discord'un tüm [dillerinde](/docs/language) kullanılabiliyor: 19 dil daha, toplam 30.",
        "Konular için [anti-spam](/docs/features/anti-spam): kısa sürede çok fazla konu veya forum gönderisi açan üye cezalandırılır ve konuları silinir.",
        "[Loglar](/docs/features/logs): bir gruptaki birden fazla log türü tek seferde başka bir kanala taşınır.",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Discord'un AutoMod filtreleri RaidProtect'te",
      items: [
        "[Discord filtreleri](/docs/features/automod#discord) `/settings` üzerinden ayarlanır: bahsetme spamı, spam ve işaretlenmiş kelimeler.",
        "Her filtre için: istisnalar, yazara mesaj, uyarı kanalı ve bir RaidProtect yaptırımı.",
        "Discord'da zaten ayarlanmış bir filtre ayarlarıyla devralınır, asla değiştirilmez.",
        "[Karşılama mesajı](/docs/features/onboarding#welcome-color) için Discord'un renk seçicisi, `/display` ve bir yaptırımın ayrıntısında \"...\" menüleri.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Sunucu yedekleri /backup ile",
      items: [
        "[`/backup`](/docs/features/backup) sunucunun kanallarını, rollerini, izinlerini, ayarlarını, emojilerini, çıkartmalarını ve seslerini dondurur.",
        "Premium olmadan 1 yedek, Premium ile 5 yedek, silinene kadar saklanır.",
        "[Geri yükleme](/docs/features/backup#restore) bir önizlemeden sonra eksik olanı yeniden oluşturur ya da sunucuyu değiştirir.",
        "Sahip [kimlerin geri yükleyebileceğini](/docs/features/backup#access) seçer: yalnızca kendisi ya da yöneticiler de.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Mesajlar için kendi AutoMod kurallarınız",
      items: [
        "[Kelimeleri, regex'leri ya da hazır kuralları](/docs/features/automod#rules) engelleyin: alfabeler, zalgo, bağlantılar, emojiler…",
        "Discord tarafından gönderimden önce uygulanan en fazla 100 kural, her birinin kendi istisnaları, mesajı ve yaptırımı var.",
        "Her kural [kaydetmeden önce](/docs/features/automod#rules-checks) örnekler ve sıradan mesajlar üzerinde test edilir.",
        "Kanallar yeniden sıralandığında bir [log](/docs/features/logs#families) ve loglarda bahsedilen üyeler adlarıyla görünür.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod adlara da bakıyor",
      items: [
        "[Profil kuralları](/docs/features/automod#profile) listenin başındaki, süslü harfli ya da başka alfabedeki adları karantinaya alır.",
        "Bir [yeniden adlandırma rolü](/docs/features/automod#profile-common) karantinadaki üyelerin takma adlarını düzeltmesini sağlar.",
        "Discord listelerinin [en çok engellenen kelimeleri](/docs/features/automod#discord-words), tek tıkla izin verilebilir (Premium).",
        "Bir mesaj kuralı kelimeleri ve regex'leri birleştirir, Bağlantılar kuralı da https:// olmayan bağlantıları yakalar.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod tamamlandı",
      items: [
        "[Yeniden adlandırma rolü](/docs/features/automod#profile-common) profiller ekranında seçilir ve RaidProtect onu sizin için oluşturabilir.",
        "[RaidProtect'in izin verdiği kelimeler](/docs/features/automod#discord-words), Discord'un yanlışlıkla engellediği kelimelerin geçmesini sağlar.",
        "[Otomatik yeniden adlandırma](/docs/features/automod#profile-rename), adları yüzünden karantinaya alınan üyelerin takma adını düzeltir (Premium).",
        "Discord'daki yerler dolduğunda RaidProtect [kurallarınızı kendisi uygular](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect bağlantıları kontrol ediyor",
      items: [
        "[Bağlantı taraması](/docs/features/automod#links-scan) her bağlantıyı gittiği yere kadar izler ve kötü amaçlı site listeleriyle karşılaştırır.",
        "Tehlikeli, şüpheli, yetişkinlere yönelik ya da rahatsız edici bağlantılar: [silin, ekibinizi uyarın ya da yaptırım uygulayın](/docs/features/automod#links-action).",
        "Emin değil misiniz? RaidProtect'in ona ne yapacağını öğrenmek için [Bağlantı test et](/docs/features/automod#links-test) bölümüne bir bağlantı yapıştırın.",
        "[Dolandırıcılık görselleri](/docs/features/scam-images) artık WebP olarak da, animasyonlu olsalar bile kontrol ediliyor.",
        "Bir [`/display`](/docs/features/display#plain) paneli, kanalınıza karışması için kapsayıcı olmadan gösterilebilir.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Sunucunuzda geri dönün",
      items: [
        "Bir [otomatik yedek](/docs/features/backup#automatic) sunucunun 2 gün önceki halini saklar (Premium ile 30 gün). Yedek, ilk `/backup` komutunuzla başlar.",
        "[Geri dönüş](/docs/features/backup#undo) ile yalnızca seçtiğiniz değişiklikleri geri alırsınız.",
        "Ele geçirilmiş bir hesap mı? Üyeyi seçin, [değiştirdiği her şey](/docs/features/backup#undo-member) zaten işaretli olsun.",
        "Ayrıca [döneme ya da türe göre](/docs/features/backup#undo-filters) filtreleyin, örneğin “14/12 18:00” ya da yalnızca roller.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Kademeli yaptırım",
      items: [
        "[Kademeli yaptırım](/docs/features/sanctions#escalation) bir sonraki yaptırımı sizin yerinize uygular. Örnek: 3 uyarıda bir saatlik timeout, 5 uyarıda bir günlük timeout.",
        "[Her kademeyi](/docs/features/sanctions#escalation-steps) ayarlayın: sayılacak yaptırım, ulaşılacak sayı ve sonrasında ne olacağı. 3 kademe, Premium ile 10.",
        "Log, ulaşılan kademeyi ve buna yol açan yaptırımları gösterir.",
        "Bağlantıları engelleyen kural [artık Tenor, Klipy, Giphy ve Imgur GIF'lerine izin veriyor](/docs/features/automod#links-gifs).",
      ],
    },
  },
};

export default locale;
