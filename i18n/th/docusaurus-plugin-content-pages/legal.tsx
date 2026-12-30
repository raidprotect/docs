import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/16+Esp.+du+Champ+de+Mars,+35000+Rennes/@48.1044838,-1.675702,17z/data=!3m1!4b1!4m6!3m5!1s0x480edfca43c9b53b:0xdea9cc38f95f9839!8m2!3d48.1044838!4d-1.675702!16s%2Fg%2F11csm9r096?sa=X&ved=2ahUKEwiZ0ICZyYSEAxWpUqQEHTq1BdcQ8gF6BAgdEAA&entry=tts';

export default function Legal(): ReactNode {
  return (
    <LegalLayout
      title="ข้อมูลทางกฎหมาย"
      lastUpdated="อัปเดตล่าสุด: 1 กุมภาพันธ์ 2025"
      description="ข้อมูลทางกฎหมายของบอท Discord RaidProtect (RP) ผู้จัดทำเว็บไซต์ raidprotect.bot ประกอบด้วยข้อมูลทั่วไปและกรอบกฎหมายในการใช้งาน">
      <section>
        <p>
          เว็บไซต์ <strong>RaidProtect</strong> ที่เข้าถึงได้ที่ “raidprotect.bot” และ
          “docs.raidprotect.bot” (ต่อไปนี้เรียกว่า “เว็บไซต์”) และแอปพลิเคชัน RaidProtect
          ที่เข้าถึงได้จาก Discord “466578580449525760” (ต่อไปนี้เรียกว่า “แอปพลิเคชัน”)
          จัดทำและเผยแพร่โดย <strong>SAS French Community Agency</strong>{' '}
          ข้อมูลที่เผยแพร่บนเว็บไซต์มีไว้เพื่อเป็นข้อมูลทั่วไปและเป็นแนวทางเท่านั้น
          และไม่ได้อ้างว่าครบถ้วนสมบูรณ์แต่อย่างใด
          แม้เราจะใส่ใจและพิถีพิถันในการจัดทำและปรับปรุงเว็บไซต์อย่างสม่ำเสมอ
          แต่ข้อมูลที่นำเสนออาจมีข้อผิดพลาดแฝงอยู่
          ผู้ใช้เว็บไซต์จึงต้องตรวจสอบข้อมูลตามความจำเป็นด้วยตนเอง
          และเป็นผู้รับผิดชอบแต่เพียงผู้เดียวต่อการใช้ข้อมูลที่เข้าถึงได้
        </p>
        <p>ผู้รับผิดชอบการเผยแพร่: Arthur Battais</p>
      </section>
      <hr />
      <section>
        <h2>ข้อมูลบริษัท</h2>
        <p>
          <strong>SAS French Community Agency</strong>
          <br />
          <strong>ชื่อย่อ: FCA</strong>
          <br />
          <strong>ทุนจดทะเบียน 10,000 ยูโร</strong>
          <br />
          <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
            16 Esplanade du Champ de Mars, 35000 Rennes
          </a>
        </p>
        <p>
          +33 (0)9 72 14 95 51
          <br />
          <a href="mailto:hello@fca.gg">hello@fca.gg</a>
        </p>
        <p>
          SIRET:{' '}
          <a
            href="https://annuaire-entreprises.data.gouv.fr/etablissement/98385625300023" target="_blank" rel="noopener noreferrer">
            983 856 253 00023
          </a>
          <br />
          เลขประจำตัวผู้เสียภาษีมูลค่าเพิ่ม (VAT):{' '}
          <a
            href="https://ec.europa.eu/taxation_customs/vies/#/vat-validation" target="_blank" rel="noopener noreferrer">
            FR03983856253
          </a>
        </p>
        <p>
          เครื่องหมายการค้า: <strong>RaidProtect</strong>
          <br />
          <a href="mailto:contact@raidprotect.bot">contact@raidprotect.bot</a>
        </p>
      </section>
      <hr />
      <section>
        <h2>การโฮสต์</h2>
        <p>
          ผู้ให้บริการโฮสต์เว็บไซต์คือบริษัท Hetzner (Hetzner Online GmbH) สำนักงานใหญ่ตั้งอยู่ที่
          Industriestr. 25 - 91710 Gunzenhausen - Germany อีเมล: info@hetzner.com และโทร: +49 (0)9831
          505-0
        </p>
      </section>
    </LegalLayout>
  );
}
