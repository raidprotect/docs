import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'एडवेंट कैलेंडर',
    day: 'दिन {n}',
    newBadge: 'नया खाना',
    title: 'RaidProtect का एडवेंट कैलेंडर',
    subtitle: '1 से 24 दिसंबर तक, हर दिन एक नया फ़ीचर।',
    close: 'बंद करें',
    pick: 'आज का खाना खोलें, या पहले खोले गए किसी खाने पर लौटें।',
    locked: '{n} दिसंबर को उपलब्ध',
    soon: 'यह खाना अभी नहीं खुल सकता। आज शाम या कल फिर आएँ।',
    christmas: 'मेरी क्रिसमस! पूरे महीने हमारे साथ बने रहने के लिए धन्यवाद।',
    christmasLocked: '25 दिसंबर को एक सरप्राइज़ आपका इंतज़ार कर रहा है।',
    changelog: 'पूरा चेंजलॉग देखें',
    notify: 'सूचना पाएँ',
    embedTitle: 'कैलेंडर के खाने खोलें',
    embedText: 'हर फ़ीचर को दिन-दर-दिन देखें और आज का खाना खोलें।',
    embedCta: 'कैलेंडर खोलें',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'अन्य सर्वर फ़िल्टर के लिए अपवाद',
      items: [
        '[अन्य सर्वर](/docs/features/automod#servers) फ़िल्टर अब चैनल के साथ-साथ **रोल** और **मेंबर** को भी अनदेखा करता है।',
        'सब कुछ नई [अपवाद](/docs/features/automod#servers-ignored) स्क्रीन पर सेट होता है।',
        '[सज़ा](/docs/features/sanctions#config) की सेटिंग स्क्रीन अब ज़्यादा कॉम्पैक्ट है।',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'कैप्चा अब इंटरैक्टिव हुआ',
      items: [
        'कोड वाले कैप्चा की जगह अब सभी सर्वर पर [इंटरैक्टिव कैप्चा](/blog/3.7.0-interactive-captcha) आ गया है।',
        'अगर Activity नहीं खुलती, तो मेंबर [अपने ब्राउज़र में वेरिफ़ाई करता है](/docs/features/captcha#fallback)।',
        'आप चुनते हैं कि Activity किससे [सहमति माँगे](/docs/features/captcha#consent)।',
        '[किक से पहले की अवधि](/docs/features/captcha#timeout) से होने वाले किक बॉट के रीस्टार्ट होने पर भी पूरे होते हैं।',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'आपकी सर्वर की सूचियाँ, अब बड़ी',
      items: [
        '[सर्वर की सूचियों](/docs/features/automod#servers-lists) की अपनी स्क्रीन है और **Premium** के साथ जगह 25 से बढ़कर 50 हो जाती है।',
        'नए [स्विच](/docs/features/automod#servers-switches): वेरिफ़ाइड सर्वर, बड़े सर्वर, 18+ सर्वर और छोटे सर्वर।',
        'हर [ScamLens](/docs/features/scam-images#list-sanction) सूची की अपनी सज़ा है (**Premium**)।',
        'कैप्चा स्क्रीन के ऊपर **कैप्चा टेस्ट करें** बटन।',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'बिल्कुल नया वेलकम मैसेज',
      items: [
        'एक [रूप](/docs/features/onboarding#welcome-look) विंडो: एम्बेड या नया लेआउट, और वेलकम कार्ड की पृष्ठभूमि।',
        '[कई वेलकम टेक्स्ट](/docs/features/onboarding#welcome-text), हर नए आगमन पर बेतरतीब ढंग से चुने जाते हैं।',
        'सर्वर गाइड की कार्रवाइयाँ [एक क्लिक वाले बटन](/docs/features/onboarding#welcome-buttons) बन गई हैं।',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Activity के बिना कैप्चा',
      items: [
        '[Discord के अंदर कैप्चा](/docs/features/captcha#keypad): मेंबर मिले-जुले कीपैड पर इमेज का कोड टाइप करता है।',
        '[Activity](/docs/features/captcha#activity) में एक नई चुनौती: बिंदुओं को क्रम से जोड़ना।',
        'कैप्चा का मैसेज हटा दिया जाए, तो वह अपने आप दोबारा पोस्ट हो जाता है।',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'किसी रोल, चैनल या इमोजी की पूरी जानकारी',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) किसी रोल की सारी जानकारी दिखाता है, खतरनाक परमिशन समेत।',
        '[`/channel info`](/docs/features/utilities#channel-info) बताता है कि चैनल कौन देख सकता है और @everyone की जोखिम भरी परमिशन पर ध्यान दिलाता है।',
        '[`/emojis info`](/docs/features/utilities#emojis-info) और [`/emojis roles`](/docs/features/utilities#emojis-roles) किसी इमोजी और उसके रोल की जानकारी देते हैं।',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'आपके इनवाइट आपके काबू में',
      items: [
        '[`/invites`](/docs/features/invites) दिखाता है कि Discord की 1 000 इनवाइट की सीमा में आप कहाँ हैं।',
        'सबसे ज़्यादा इस्तेमाल हुए इनवाइट, उनके बनाने वाले और 15 दिनों का [ग्राफ़](/docs/features/invites#chart)।',
        '[एडवांस्ड इनवाइट](/docs/features/invites#create): अवधि, इस्तेमाल की संख्या, आने पर मिलने वाले रोल, लोगों की सूची।',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'सज़ा के बाद सफ़ाई',
      items: [
        '`delete-invites` विकल्प [सज़ा पाए मेंबर के इनवाइट हटाता है](/docs/features/sanctions#delete-invites), **Premium** में अपने आप।',
        '[इनवाइट की स्वचालित सीमा](/docs/features/invites#auto-limit) (**Premium**) अधिकतम सीमा से पहले जगह खाली कर देती है।',
        'एक [हायरार्की](/docs/setup#hierarchy) स्क्रीन उन रोल की सूची देती है जिन्हें RaidProtect मैनेज नहीं कर सकता।',
        '[एंटी-स्पैम](/docs/features/anti-spam#config) अब एक मेन्यू है, हर तरह के स्पैम के लिए एक एंट्री।',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'टीम में मॉडरेशन',
      items: [
        '`/sanctions` और `/modview` के जवाब **सार्वजनिक करें** बटन से [चैनल में साझा](/docs/features/sanctions#public) किए जा सकते हैं।',
        '[`/sanctions clear`](/docs/features/sanctions#clear) किसी मेंबर का रिकॉर्ड साफ़ करता है, या ओनर के लिए पूरे सर्वर का।',
        'जेल में बंद मेंबर के [निकनेम के आगे 🔒 ताला](/docs/features/sanctions#jail-nickname)।',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'आँकड़ों में सज़ाएँ',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): सर्वर की सज़ाएँ 7 दिन से 12 महीने तक, ग्राफ़ के रूप में।',
        '**जेल में बदलें** बटन [बैन हटाता है](/docs/features/sanctions#ban-to-jail) और मेंबर के लौटने पर उसे जेल में डाल देता है।',
        '`/sanctions search` किसी सज़ा को उसके कारण से ढूँढता है, और [`/sanctions clear`](/docs/features/sanctions#clear) फ़िल्टर लेता है।',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'कैप्चा पर वापसी',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): किसी मेंबर को दोबारा कैप्चा पर भेजें, वेरिफ़ाई होने पर उसे उसके रोल वापस मिल जाते हैं।',
        '**Premium**: [अनवेरिफ़ाइड को रिमाइंडर](/docs/features/captcha#reminder) उन लोगों को सूचना भेजता है जिन्होंने कैप्चा हल नहीं किया।',
        'अगर मेंबर जल्दी चला जाए, तो [वेलकम मैसेज](/docs/features/onboarding#welcome-mention) हटा दिया जाता है।',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: 'Logging Update',
      items: [
        'नए [सर्वर लॉग](/docs/features/logs) सभी सर्वर पर आ रहे हैं: पाँच श्रेणियाँ, हर एक अपने चैनल में।',
        'हर लॉग बताता है कि [किसने कार्रवाई की](/docs/features/logs#families) और बदलाव से पहले और बाद की स्थिति दिखाता है।',
        '**Premium**: वॉइस लॉग, कॉम्पैक्ट फ़ॉर्मैट और 24 घंटे के [मैमोरी में रखे मैसेज](/docs/features/logs#cache)।',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'ज़्यादा तेज़ ScamLens',
      items: [
        'पहचानी गई ठगी वाली इमेज उसी पल [हटाई जाती है और सज़ा दी जाती है](/docs/features/scam-images#sanction)।',
        'जो इमेज किसी जानी-पहचानी ठगी जैसी दिखती है पर पक्का नहीं है, उसे बिना सज़ा के हटा दिया जाता है और लॉग में उसकी कॉपी रखी जाती है।',
        'भेजे जाने के 15 मिनट से ज़्यादा बाद पहचानी गई ठगी बताती है कि उसे किसने, कहाँ पोस्ट किया और कुछ लागू क्यों नहीं हुआ, साथ में **सज़ा दें** और **अनदेखा करें** बटन।',
        'एक ही चैनल के [लॉग](/docs/features/logs) एक ही मैसेज में इकट्ठा किए जाते हैं।',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'टैग रोल के लिए स्तर',
      items: [
        '[टैग रोल](/docs/features/tag-role#tiers) में **स्तर** हैं: मेंबर जितना ज़्यादा समय सर्वर का टैग लगाए रखता है, उसे उतने ज़्यादा रोल मिलते हैं।',
        'मुफ़्त वर्शन में टैग के रोल के अलावा 1 स्तर, **Premium** के साथ 4, और हर मेंबर की वरिष्ठता हाथ से सेट की जा सकती है।',
        'टैग हटाने पर छूट की अवधि रोल बनाए रखती है: 1 मिनट, और **Premium** के साथ 1 घंटे तक।',
        '[ScamLens](/docs/features/scam-images): ठगी की हर घटना का एक ही लॉग, जो हर हटाए गए मैसेज पर अपडेट होता है।',
      ],
    },
  },
};

export default locale;
