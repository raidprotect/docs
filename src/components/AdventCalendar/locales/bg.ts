import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Адвент календар',
    day: 'Ден {n}',
    newBadge: 'Ново прозорче',
    title: 'Адвент календарът на RaidProtect',
    subtitle: 'По една новост на ден, от 1 до 24 декември.',
    close: 'Затвори',
    pick: 'Отвори прозорчето за деня или се върни към вече отворено.',
    locked: 'Достъпно на {n} декември',
    soon: 'Това прозорче още не може да се отвори. Върни се довечера или утре.',
    christmas: 'Весела Коледа! Благодарим, че беше с нас през целия месец.',
    christmasLocked: 'На 25 декември те чака изненада.',
    changelog: 'Виж целия списък с промените',
    notify: 'Получавай известия',
    embedTitle: 'Отваряй прозорчетата на календара',
    embedText: 'Открий всяка новост ден по ден и отвори тази на деня.',
    embedCta: 'Отвори календара',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Изключения за филтъра „Други сървъри“',
      items: [
        'Филтърът [„Други сървъри“](/docs/features/automod#servers) вече игнорира и **роли**, и **членове**, освен каналите.',
        'Всичко се настройва на новия екран [„Изключения“](/docs/features/automod#servers-ignored).',
        'Екранът за настройка на [санкциите](/docs/features/sanctions#config) става по-компактен.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha става интерактивна',
      items: [
        'Captcha с код отстъпва мястото си на [интерактивната captcha](/blog/3.7.0-interactive-captcha) на всички сървъри.',
        'Ако Activity не се отваря, членът [се потвърждава в браузъра си](/docs/features/captcha#fallback).',
        'Ти избираш пред кого Activity [иска съгласие](/docs/features/captcha#consent).',
        'Изгонванията по [„Срок преди изгонване“](/docs/features/captcha#timeout) се изпълняват и когато ботът се рестартира.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Списъците ти със сървъри, по-големи',
      items: [
        '[Списъците със сървъри](/docs/features/automod#servers-lists) имат свой екран и с **Premium** местата стават 50 вместо 25.',
        'Нови [превключватели](/docs/features/automod#servers-switches): потвърдени сървъри, големи сървъри, сървъри 18+ и малки сървъри.',
        'Всеки списък на [ScamLens](/docs/features/scam-images#list-sanction) има собствена санкция (**Premium**).',
        'Бутон **Тествай captcha** в горната част на екрана Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Изцяло ново съобщение за добре дошли',
      items: [
        'Прозорец [„Външен вид“](/docs/features/onboarding#welcome-look): embed или нов изглед и фон на картата за добре дошли.',
        '[Няколко текста за добре дошли](/docs/features/onboarding#welcome-text), избирани на случаен принцип при всяко пристигане.',
        'Действията от наръчника на сървъра стават [бутони с едно щракване](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha без Activity',
      items: [
        '[Captcha в Discord](/docs/features/captcha#keypad): членът въвежда кода от изображение на разбъркана клавиатура.',
        'Ново изпитание в [Activity](/docs/features/captcha#activity): свързване на точките по ред.',
        'Съобщението на captcha се публикува отново само, ако е било изтрито.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Всичко за една роля, един канал или едно емоджи',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) показва всичко за дадена роля, включително опасните разрешения.',
        '[`/channel info`](/docs/features/utilities#channel-info) показва кой вижда канала и сигнализира за рисковите разрешения на @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) и [`/emojis roles`](/docs/features/utilities#emojis-roles) подробно описват едно емоджи и ролите му.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Поканите ти под контрол',
      items: [
        '[`/invites`](/docs/features/invites) показва докъде си спрямо лимита на Discord от 1 000 покани.',
        'Най-използваните покани, създателите им и [графика](/docs/features/invites#chart) за 15 дни.',
        '[Разширени покани](/docs/features/invites#create): срок, използвания, роли при пристигане, списък с хора.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Почистване след санкция',
      items: [
        'Опцията `delete-invites` [изтрива поканите на санкционирания член](/docs/features/sanctions#delete-invites), автоматично с **Premium**.',
        '[Автоматичният лимит на поканите](/docs/features/invites#auto-limit) (**Premium**) освобождава място преди тавана.',
        'Екран [„Йерархия“](/docs/setup#hierarchy) изброява ролите, които RaidProtect не може да управлява.',
        '[Анти-спамът](/docs/features/anti-spam#config) става меню с по един вход за всеки вид спам.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Модерация в екип',
      items: [
        'Отговорите на `/sanctions` и `/modview` се [споделят в канала](/docs/features/sanctions#public) с бутона **Направи публично**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) изчиства досието на член или на целия сървър за собственика.',
        '[Катинар 🔒 пред прякора](/docs/features/sanctions#jail-nickname) на членовете в затвора.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Санкциите в числа',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): санкциите на сървъра от 7 дни до 12 месеца, в графика.',
        'Бутонът **Превърни в затвор** [вдига бан](/docs/features/sanctions#ban-to-jail) и праща члена в затвора при завръщането му.',
        '`/sanctions search` намира санкция по причината ѝ, а [`/sanctions clear`](/docs/features/sanctions#clear) приема филтри.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Обратно към captcha',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): върни член към captcha и той си получава ролите обратно, след като се потвърди.',
        '**Premium**: [напомнянето за непотвърдените](/docs/features/captcha#reminder) известява тези, които не са решили captcha.',
        '[Съобщението за добре дошли](/docs/features/onboarding#welcome-mention) се изтрива, ако членът си тръгне бързо.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: 'Logging Update',
      items: [
        'Новите [логове на сървъра](/docs/features/logs) идват на всички сървъри: пет семейства, всяко в собствен канал.',
        'Всеки лог казва [кой е действал](/docs/features/logs#families) и показва състоянието преди и след промяната.',
        '**Premium**: гласови логове, формат „Компактен“ и 24 часа [съобщения в паметта](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'ScamLens реагира по-бързо',
      items: [
        'Разпознато изображение с измама се [изтрива и санкционира](/docs/features/scam-images#sanction) веднага.',
        'Изображение, което прилича на позната измама, но без сигурност, се изтрива без санкция и се копира в логовете.',
        'Измама, разпозната повече от 15 минути след изпращането, казва кой я е публикувал, къде и защо не е приложено нищо, с бутоните **Санкционирай** и **Игнорирай**.',
        '[Логовете](/docs/features/logs) от един и същ канал се събират в едно съобщение.',
      ],
    },
  },
};

export default locale;
