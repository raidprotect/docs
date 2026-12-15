import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'ปฏิทินเทศกาลอดเวนต์',
    day: 'วันที่ {n}',
    newBadge: 'ช่องใหม่',
    title: 'ปฏิทินเทศกาลอดเวนต์ของ RaidProtect',
    subtitle: 'ฟีเจอร์ใหม่วันละอย่าง ตั้งแต่วันที่ 1 ถึง 24 ธันวาคม',
    close: 'ปิด',
    pick: 'เปิดช่องของวันนี้ หรือกลับไปดูช่องที่เปิดแล้ว',
    locked: 'เปิดวันที่ {n} ธันวาคม',
    soon: 'ยังเปิดช่องนี้ไม่ได้ กลับมาใหม่คืนนี้หรือพรุ่งนี้',
    christmas: 'สุขสันต์วันคริสต์มาส ขอบคุณที่ติดตามเรามาตลอดทั้งเดือน',
    christmasLocked: 'มีเซอร์ไพรส์รอคุณอยู่ในวันที่ 25 ธันวาคม',
    changelog: 'ดูบันทึกการเปลี่ยนแปลงทั้งหมด',
    notify: 'รับการแจ้งเตือน',
    embedTitle: 'เปิดช่องของปฏิทิน',
    embedText: 'ดูฟีเจอร์ใหม่ทีละวัน และเปิดช่องของวันนี้',
    embedCta: 'เปิดปฏิทิน',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'ข้อยกเว้นสำหรับตัวกรองเซิร์ฟเวอร์อื่น',
      items: [
        'ตัวกรอง[เซิร์ฟเวอร์อื่น](/docs/features/automod#servers)ข้าม**บทบาท**และ**สมาชิก**ได้แล้ว นอกเหนือจากช่อง',
        'ตั้งค่าทั้งหมดได้ในหน้าจอ[ข้อยกเว้น](/docs/features/automod#servers-ignored)ใหม่',
        'หน้าจอตั้งค่า[บทลงโทษ](/docs/features/sanctions#config)กะทัดรัดขึ้น',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha เปลี่ยนเป็นแบบโต้ตอบ',
      items: [
        'Captcha แบบกรอกโค้ดถูกแทนที่ด้วย[Captcha แบบโต้ตอบ](/blog/3.7.0-interactive-captcha)ในทุกเซิร์ฟเวอร์',
        'หาก Activity เปิดไม่ได้ สมาชิก[ยืนยันตัวตนในเบราว์เซอร์](/docs/features/captcha#fallback)ได้',
        'คุณเลือกได้ว่า Activity จะ[ขอความยินยอม](/docs/features/captcha#consent)จากใคร',
        'การเตะตาม[เวลาก่อนถูกเตะ](/docs/features/captcha#timeout)ยังคงทำงานแม้บอทรีสตาร์ต',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'รายการเซิร์ฟเวอร์ของคุณ ใหญ่ขึ้น',
      items: [
        '[รายการเซิร์ฟเวอร์](/docs/features/automod#servers-lists)มีหน้าจอของตัวเอง และเพิ่มจาก 25 เป็น 50 ช่องด้วย**พรีเมียม**',
        '[สวิตช์](/docs/features/automod#servers-switches)ใหม่: เซิร์ฟเวอร์ที่ยืนยันแล้ว เซิร์ฟเวอร์ขนาดใหญ่ เซิร์ฟเวอร์ 18+ และเซิร์ฟเวอร์ขนาดเล็ก',
        'แต่ละรายการของ [ScamLens](/docs/features/scam-images#list-sanction) มีบทลงโทษของตัวเอง (**พรีเมียม**)',
        'ปุ่ม**ทดสอบ Captcha** ที่ด้านบนของหน้าจอ Captcha',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'ข้อความต้อนรับใหม่หมด',
      items: [
        'หน้าต่าง[รูปลักษณ์](/docs/features/onboarding#welcome-look): เลือกเอ็มเบดหรือเลย์เอาต์ใหม่ และพื้นหลังของการ์ดต้อนรับ',
        '[ข้อความต้อนรับหลายแบบ](/docs/features/onboarding#welcome-text) สุ่มเลือกทุกครั้งที่มีคนเข้าร่วม',
        'การดำเนินการของคู่มือเซิร์ฟเวอร์กลายเป็น[ปุ่มคลิกเดียว](/docs/features/onboarding#welcome-buttons)',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha โดยไม่ต้องใช้ Activity',
      items: [
        '[Captcha ใน Discord](/docs/features/captcha#keypad): สมาชิกพิมพ์โค้ดจากรูปภาพบนแป้นกดที่สลับตำแหน่ง',
        'ด่านใหม่ใน [Activity](/docs/features/captcha#activity): ลากเส้นเชื่อมจุดตามลำดับ',
        'ข้อความ Captcha จะถูกโพสต์ใหม่เองหากถูกลบ',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'รู้ทุกอย่างเกี่ยวกับบทบาท ช่อง หรืออีโมจิ',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) แสดงทุกอย่างของบทบาท รวมถึงสิทธิ์อันตราย',
        '[`/channel info`](/docs/features/utilities#channel-info) บอกว่าใครเห็นช่องนี้ และเตือนสิทธิ์เสี่ยงของ @everyone',
        '[`/emojis info`](/docs/features/utilities#emojis-info) และ [`/emojis roles`](/docs/features/utilities#emojis-roles) แสดงรายละเอียดของอีโมจิและบทบาทของมัน',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'คำเชิญของคุณอยู่ในการควบคุม',
      items: [
        '[`/invites`](/docs/features/invites) แสดงว่าคุณอยู่ตรงไหนเมื่อเทียบกับขีดจำกัด 1,000 คำเชิญของ Discord',
        'คำเชิญที่ถูกใช้มากที่สุด ผู้สร้าง และ[กราฟ](/docs/features/invites#chart) 15 วัน',
        '[คำเชิญขั้นสูง](/docs/features/invites#create): ระยะเวลา จำนวนการใช้ บทบาทเมื่อเข้าร่วม รายชื่อผู้ใช้',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'เก็บกวาดหลังการลงโทษ',
      items: [
        'ตัวเลือก `delete-invites` [ลบคำเชิญของสมาชิกที่ถูกลงโทษ](/docs/features/sanctions#delete-invites) และทำอัตโนมัติด้วย**พรีเมียม**',
        '[ขีดจำกัดคำเชิญอัตโนมัติ](/docs/features/invites#auto-limit) (**พรีเมียม**) เว้นที่ว่างไว้ก่อนถึงเพดาน',
        'หน้าจอ[ลำดับชั้น](/docs/setup#hierarchy)แสดงบทบาทที่ RaidProtect จัดการไม่ได้',
        '[ป้องกันสแปม](/docs/features/anti-spam#config)กลายเป็นเมนู โดยมีหนึ่งรายการต่อสแปมแต่ละประเภท',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'การดูแลเซิร์ฟเวอร์เป็นทีม',
      items: [
        'คำตอบของ `/sanctions` และ `/modview` [แชร์ในช่อง](/docs/features/sanctions#public)ได้ด้วยปุ่ม**เผยแพร่**',
        '[`/sanctions clear`](/docs/features/sanctions#clear) ล้างประวัติของสมาชิก หรือของทั้งเซิร์ฟเวอร์สำหรับเจ้าของเซิร์ฟเวอร์',
        '[แม่กุญแจ 🔒 หน้าชื่อเล่น](/docs/features/sanctions#jail-nickname)ของสมาชิกที่อยู่ใน Jail',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'บทลงโทษในรูปตัวเลข',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): บทลงโทษของเซิร์ฟเวอร์ในช่วง 7 วันถึง 12 เดือน แสดงเป็นกราฟ',
        'ปุ่ม**เปลี่ยนเป็น Jail** [ปลดแบน](/docs/features/sanctions#ban-to-jail)และส่งสมาชิกเข้า Jail เมื่อกลับมา',
        '`/sanctions search` ค้นหาบทลงโทษจากเหตุผล และ [`/sanctions clear`](/docs/features/sanctions#clear) รองรับตัวกรอง',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'กลับมาที่ Captcha',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): ส่งสมาชิกกลับไปทำ Captcha และเขาจะได้บทบาทคืนเมื่อยืนยันแล้ว',
        '**พรีเมียม**: [การเตือนผู้ที่ยังไม่ยืนยัน](/docs/features/captcha#reminder)แจ้งผู้ที่ยังไม่ผ่าน Captcha',
        '[ข้อความต้อนรับ](/docs/features/onboarding#welcome-mention)จะถูกลบหากสมาชิกออกไปเร็ว',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: 'Logging Update',
      items: [
        '[บันทึกของเซิร์ฟเวอร์](/docs/features/logs)ใหม่มาถึงทุกเซิร์ฟเวอร์: ห้าหมวด แต่ละหมวดมีช่องของตัวเอง',
        'ทุกบันทึกบอก[ว่าใครเป็นผู้ดำเนินการ](/docs/features/logs#families)และแสดงก่อนและหลังการแก้ไข',
        '**พรีเมียม**: บันทึกช่องเสียง รูปแบบกะทัดรัด และ[ข้อความในหน่วยความจำ](/docs/features/logs#cache) 24 ชั่วโมง',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'ScamLens ตอบสนองไวขึ้น',
      items: [
        'รูปภาพหลอกลวงที่รู้จักจะ[ถูกลบและลงโทษ](/docs/features/scam-images#sanction)ทันที',
        'รูปภาพที่คล้ายกับรูปหลอกลวงที่รู้จักแต่ไม่แน่ใจ จะถูกลบโดยไม่ลงโทษ และคัดลอกไปไว้ในบันทึก',
        'การหลอกลวงที่ตรวจพบหลังจากส่งไปแล้วเกิน 15 นาที จะบอกว่าใครโพสต์ ที่ไหน และเหตุใดจึงไม่มีการดำเนินการ พร้อมปุ่ม**ลงโทษ**และ**ข้าม**',
        '[บันทึก](/docs/features/logs)ของช่องเดียวกันจะรวมอยู่ในข้อความเดียว',
      ],
    },
  },
};

export default locale;
