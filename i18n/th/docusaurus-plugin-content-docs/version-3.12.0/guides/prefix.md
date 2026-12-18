---
title: คำสั่งผ่านข้อความ
description: "เปิดใช้คำสั่งผ่านข้อความของ RaidProtect เสริมจากคำสั่งสแลช เลือกคำนำหน้า และใช้สิทธิ์ของ Discord กับคำสั่งเหล่านั้น"
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## ปิดคำนำหน้า (ค่าเริ่มต้น) {#disabled}

โดยค่าเริ่มต้น RaidProtect ใช้เฉพาะคำสั่งสแลช (`/`) ซึ่งทำให้ใช้งานได้ง่ายและสอดคล้องกับมาตรฐานของ Discord

## คำสั่งผ่านข้อความ (ไม่บังคับ) {#activated}

ถ้าคุณอยากพิมพ์บางคำสั่งในข้อความ ให้เลือกคำนำหน้า เช่น `?` จากนั้นคำสั่งเหล่านี้จะใช้ได้พร้อมคำนำหน้านั้น

- [`?raidmode`](../features/raid-mode.md) และ [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) และ [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) และ [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) และ [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) และ [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) และ [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 เลือกคำนำหน้า {#config}

1. ใช้[คำสั่ง `/settings`](../setup.md#settings)
2. ในแท็บ “**ทั่วไป**” คลิก “**แก้ไข**” ข้าง “**คำสั่งผ่านข้อความ**”
3. เลือกคำนำหน้าจากรายการ (`?`, `!`, `>` หรือ `$`) หรือพิมพ์เองใน “**คำนำหน้ากำหนดเอง**” (ไม่เกินสามตัวอักษร และมีลำดับความสำคัญเหนือรายการ) เลือก “**ปิดใช้งาน**” เพื่อปิดคำสั่งผ่านข้อความ
4. ติ๊ก “**ลบเมื่อเรียกใช้**” ถ้าคุณต้องการให้ RaidProtect ลบข้อความที่มีคำสั่งทันทีที่อ่านแล้ว

<SettingsModal name="prefix" />

:::note
คำสั่งสแลช (`/`) ยังใช้ได้อยู่แม้ตั้งคำนำหน้าไว้
หลีกเลี่ยงคำนำหน้าที่บอทอื่นใช้อยู่แล้ว เพื่อไม่ให้คำสั่งชนกัน
:::

## 🔒 ใช้สิทธิ์ของคำสั่ง {#permissions}

สิทธิ์ของคำสั่ง RaidProtect ตั้งค่าใน Discord : **การตั้งค่าเซิร์ฟเวอร์ → การเชื่อมต่อ → RaidProtect** คุณอนุญาตหรือห้ามแต่ละคำสั่งตามบทบาท สมาชิก หรือช่องได้ที่นั่น แต่ Discord ใช้สิทธิ์เหล่านั้นกับคำสั่งสแลชเท่านั้น

เพื่อให้สิทธิ์เหล่านั้นใช้กับคำสั่งผ่านข้อความ และบทลงโทษที่เสนอโดยเมนู “**Sanction User**” (คลิกขวาที่สมาชิก) ด้วย

1. ใช้[คำสั่ง `/settings`](../setup.md#settings)
2. ในแท็บ “**ทั่วไป**” คลิก “**แก้ไข**” ข้าง “**สิทธิ์**”
3. ติ๊ก “**ใช้สิทธิ์ของการเชื่อมต่อ**”

<SettingsModal name="permissions" />

จากนั้นสมาชิกที่ได้รับอนุญาตให้ใช้ `/ban` จะแบนจากเมนู “**Sanction User**” ได้ และสมาชิกที่ถูกห้ามใช้ `/ban` จะใช้ `?ban` ไม่ได้อีก ตัวเลือกนี้ปิดอยู่โดยค่าเริ่มต้น

:::warning
เมนู **การเชื่อมต่อ** ของ Discord มีเฉพาะบนแอปพีซีและเว็บ ไม่มีบนมือถือ
:::
