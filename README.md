# Krunid Pet ID Card Studio — KPICS V1.0
โปรแกรมออกแบบบัตรประจำตัวสัตว์เลี้ยง • ครูนิดสตูดิโอ • 1 มกราคม 2570

เว็บแอป HTML/CSS/JavaScript แบบ Static ไม่มี Server และไม่มี API key ใช้ IndexedDB (สำรอง LocalStorage) และ Canvas เปิดบน GitHub Pages ได้ด้วย relative path โดยไม่ต้อง build หรือ npm install

## เริ่มต้น
1. แตก ZIP และอัปโหลดไฟล์ระดับรากไปที่ Repository KPICS
2. เปิด GitHub Pages จาก branch main / root (ดู INSTALL_GUIDE.md)
3. เปิด index.html ผ่านเว็บไซต์ จากหน้า Dashboard กด “เพิ่มข้อมูลตัวอย่าง 10 รายการ” หรือสร้างบัตรใหม่

## ความสามารถ
- ทะเบียนสัตว์ ≥20 ประเภท, รหัสประจำตัว, อายุ, รายการโปรด, ค้นหา, สำเนา, ร่าง, ถังขยะ
- ตัวแก้ไขภาพและข้อมูลแบบ Live Preview หน้า/หลัง, รูปแบบ 19 ตัวเลือก (รวมขนาดกำหนดเองและงานพิมพ์), 50 แม่แบบ, 24 ธีม, ภาษาบัตร 5 ภาษา
- QR (MIT QRCode engine) / Code 128, ดาวน์โหลด PNG/JPG พร้อม DPI metadata, PDF ขนาดจริงแบบภาพ, ZIP หลายบัตร
- จัดหน้า A4/A5/4×6/5×7/ขนาดเอง, ขอบ/ช่องว่าง/ตัดตก/รอยตัด, หน้า–หลังสลับขอบยาวหรือสั้น
- บันทึกสุขภาพ, โปสเตอร์สัตว์สูญหาย, JSON backup/restore, ตัวอย่าง 10 รายการที่ใช้ภาพวาดต้นฉบับ
- PWA เมื่อเสิร์ฟผ่าน HTTPS (ต้องโหลดแคชครั้งแรกสำเร็จ), Light/Dark, layout responsive

## โครงสร้าง
index.html — หน้าเว็บ
style.css — UI / responsive
app.js — การนำทาง, form/state, event handlers และระบบข้อมูล
database.js — IndexedDB และ fallback
templates.js — 50 แม่แบบ / themes / ข้อมูลต้นแบบ
translations.js — ป้ายบนบัตร 5 ภาษา
sample-art.js — ภาพตัวอย่างฝังแบบ data URL
card-editor.js — Canvas renderer / QR / barcode / poster
export.js — PNG/JPEG metadata, PDF, ZIP และจัดพิมพ์
assets/ — ฟอนต์, ภาพหน้าปกและอินโฟกราฟิก
vendor/ — QR และตาราง Code128
icons/ — PWA icons
manifest.json, service-worker.js — PWA
tests/ — สคริปต์ทดสอบ (แยก dependency จาก runtime)
INSTALL_GUIDE.md, USER_MANUAL.md, TEST_RESULTS.md — คู่มือและผลทดสอบ

## ข้อจำกัดและความเป็นส่วนตัว
- ใช้ข้อมูลบนเครื่อง/เบราว์เซอร์แต่ละเครื่อง ไม่ซิงค์ออนไลน์ ไม่จำเป็นต้องเข้าสู่ระบบ ไม่มี public pet profile server; QR URL ต้องเป็น URL ที่ผู้ใช้จัดเตรียมเอง
- ไม่ใช่เอกสารราชการ และข้อมูลสุขภาพไม่ได้รับการรับรองสัตวแพทย์
- ภาษาที่สลับได้คือข้อความบนบัตร ส่วน UI เป็นภาษาไทย ฟอนต์ CJK แบบ subset รองรับป้ายมาตรฐาน และอาศัยฟอนต์บนเครื่องสำหรับอักขระที่อยู่นอกชุด
- ตัวอย่างพวงกุญแจ/ซอง/3D เป็นภาพจำลอง 2D/CSS ไม่ใช่แบบจำลอง 3D สำหรับผลิตจริง ต้องตรวจขนาดรูแขวนกับผู้ผลิต
- สีพื้นหลังภาพแสดงบริเวณโปร่งใสหรือบริเวณที่ภาพไม่ครอบคลุม ไม่ใช่ AI ตัดพื้นหลัง
- PDF เป็นแบบ raster ตามความละเอียดที่เลือก ไม่ใช่ไฟล์ vector หรือ CMYK; พิมพ์สองด้านจริงต้องทดลองการกลับด้านและปรับเครื่องพิมพ์
- ใช้รูปจริงที่ผู้ใช้อัปโหลด ส่วนตัวอย่างเป็นภาพวาด ไม่ใช่ภาพถ่ายจริง
- ทดสอบแกนสร้างไฟล์และการอ่าน QR/Barcode แล้ว ส่วน browser smoke test ต้องรันบนเครื่องที่มี Chromium/Playwright จริง (รายงานรายละเอียดใน TEST_RESULTS.md)
- LICENSE เลือก MIT สำหรับโค้ดต้นฉบับโดยค่าเริ่มต้น โปรดตรวจสอบและเปลี่ยนได้ก่อนเผยแพร่สาธารณะ ฟอนต์/QR engine ใช้ไลเซนส์ของตนเอง
