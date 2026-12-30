---
title: "คำสั่งแบบคำนำหน้าบน Discord: ?ban และ ?mute"
sidebar_label: คำสั่งผ่านข้อความ
description: "พิมพ์ ?ban หรือ ?mute ในช่อง Discord: เปิดคำสั่งแบบคำนำหน้าของ RaidProtect เลือกคำนำหน้า และตั้งสิทธิ์"
keywords: ["เครื่องหมายตกใจ", "ไม่ใช้ slash", "คำสั่งแบบเก่า", "prefix", "คำนำหน้า"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

คุณอยากพิมพ์ `?ban` ในช่องมากกว่ากรอกคำสั่งสแลชใช่ไหม RaidProtect รองรับคำสั่งแบบคำนำหน้าบน Discord ด้วย ซึ่งเรียกว่า **คำสั่งผ่านข้อความ** ในการตั้งค่า

<Anchor id="disabled" />โดยค่าเริ่มต้นปิดอยู่ และใช้ได้เฉพาะคำสั่งสแลช (`/`) คำสั่งสแลชยังใช้ได้แม้ตั้งคำนำหน้าแล้ว

## <BotIcon name="Settings" />เลือกคำนำหน้า {#config}

1. ใช้[คำสั่ง `/settings`](../setup.md#settings)
2. ในแท็บ “**ทั่วไป**” คลิก “**แก้ไข**” ข้าง “**คำสั่งผ่านข้อความ**”
3. เลือกคำนำหน้าจากรายการ (`?`, `!`, `>` หรือ `$`) หรือกรอกเองใน “**คำนำหน้ากำหนดเอง**” (ไม่เกินสามตัวอักษร และมีผลก่อนรายการ)
4. ติ๊ก “**ลบเมื่อเรียกใช้**” ถ้าคุณต้องการให้ RaidProtect ลบข้อความที่มีคำสั่งทันทีที่อ่านแล้ว

หากต้องการปิดคำสั่งผ่านข้อความ เลือก “**ปิดใช้งาน**” ในรายการเดียวกัน

<SettingsModal name="prefix" />

:::tip
เลี่ยงคำนำหน้าที่บอทอื่นในเซิร์ฟเวอร์ใช้อยู่ มิฉะนั้นคำสั่งจะชนกัน
:::

## <BotIcon name="SupportsCommand" />คำสั่งที่ใช้กับคำนำหน้าได้ {#activated}

ตารางใช้คำนำหน้า `?` ให้แทนด้วยของคุณ [กฎการเขียน](../commands.mdx#prefix) (ลำดับตัวเลือก ระยะเวลา เหตุผล) อยู่ในรายการคำสั่ง

| คำสั่ง | ชื่ออื่น |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />ใช้สิทธิ์ของคำสั่ง {#permissions}

ใน Discord **การตั้งค่าเซิร์ฟเวอร์ → การเชื่อมต่อ → RaidProtect** ให้คุณอนุญาตหรือห้ามแต่ละคำสั่งตามบทบาท สมาชิก หรือช่อง แต่ Discord ใช้สิทธิ์เหล่านี้กับคำสั่งสแลชเท่านั้น

ตัวเลือกของ RaidProtect ขยายสิทธิ์เหล่านี้ไปยังคำสั่งผ่านข้อความและบทลงโทษในเมนู “**ลงโทษ**” (คลิกขวาที่สมาชิก):

<SettingsPath to={['ทั่วไป', 'สิทธิ์']} />

คลิก “**แก้ไข**” แล้วติ๊ก “**ใช้สิทธิ์ของการเชื่อมต่อ**”

<SettingsModal name="permissions" />

จากนั้นสมาชิกที่ได้รับอนุญาตให้ใช้ `/ban` จะแบนจากเมนู “**Sanction User**” ได้ และสมาชิกที่ถูกห้ามใช้ `/ban` จะใช้ `?ban` ไม่ได้อีก ตัวเลือกนี้ปิดอยู่โดยค่าเริ่มต้น

:::warning
เมนู **การเชื่อมต่อ** ของ Discord มีเฉพาะบนแอปพีซีและเว็บ ไม่มีบนมือถือ
:::

## คำถามที่พบบ่อย {#faq}

### เขียนคำสั่งแบบคำนำหน้าบน Discord อย่างไร

พิมพ์คำนำหน้า ชื่อคำสั่ง แล้วตามด้วยตัวเลือกตามลำดับ โดยไม่ต้องใส่ชื่อตัวเลือก เช่น `?warn @member คุณฝ่าฝืนกฎข้อ 3 ของเซิร์ฟเวอร์อีกแล้ว`: ทุกอย่างหลังสมาชิกจะกลายเป็นเหตุผล

### คำสั่งสแลชกับคำสั่งแบบคำนำหน้าต่างกันอย่างไร

คำสั่งสแลชให้ Discord เสนอแต่ละตัวเลือกในหน้าจอ คุณไม่ต้องจำอะไร ส่วนคำสั่งแบบคำนำหน้าเขียนในข้อความปกติ ต้องรู้รูปแบบ แต่พิมพ์เร็วกว่า

### คำสั่งทั้งหมดของ RaidProtect ใช้กับคำนำหน้าได้ไหม

ไม่ใช่ เฉพาะคำสั่งใน[ตารางด้านบน](#activated) คำสั่งอื่น เช่น `/sanctions`, `/modview`, `/snipe` หรือ `/audit` ใช้ได้เฉพาะแบบสแลช
