# KPICS V1.0 — รายงานทดสอบจริง
วันที่ 1 มกราคม 2570

## สรุป
ทดสอบแกนประมวลผล Canvas, สร้างไฟล์และอ่านโค้ดด้วยไลบรารีแยก, โครงสร้าง HTML / JS และการจัดเก็บแบบ LocalStorage fallback สำเร็จตามรายการด้านล่าง
ไม่อ้างว่า browser end-to-end ผ่าน: ตัวเรียก Chromium ในสภาพแวดล้อมนี้มีอยู่ แต่ binary Chromium ไม่มี ทำให้ Playwright ไม่สามารถเริ่มเบราว์เซอร์ได้ จึงยังไม่ได้ทดสอบจริงบน Safari, Chrome, iPad, มือถือ หรือ GitHub Pages ที่เผยแพร่แล้ว

| รายการ | ผล |
|---|---|
| JavaScript syntax ทุกไฟล์ runtime | ผ่าน |
| HTML asset links, manifest, service worker cache paths | ผ่านการตรวจ static |
| ฟังก์ชันสร้าง markup 10 หน้า และ 4 แท็บตัวแก้ไข | ผ่านใน DOM adapter จำลอง (ไม่ใช่ browser) |
| ข้อมูลตัวอย่าง 10 ใบ, ประเภทสัตว์ 20, ธีม 24, แม่แบบ 50, ภาษาบัตร 5 | ผ่านตรวจจำนวน |
| เรนเดอร์ 50 แม่แบบจริงเป็น 50 ภาพ hash แตกต่างกัน | ผ่าน |
| เรนเดอร์ด้านหน้าและหลังสำหรับ 19 ขนาด/รูปแบบ | ผ่าน |
| เรนเดอร์ 24 ธีม | ผ่าน |
| รูปตัวอย่างพร้อมข้อความไทย/อังกฤษ และขนาดพิกเซล | ผ่าน |
| QR privacy consent gate | ผ่าน |
| QR Code ในภาพหลังบัตรและ QR ตัวอย่าง | ผ่าน — ZBar แยกอ่าน URL ทดสอบตรงตามต้นฉบับ |
| Barcode Code 128 ในภาพหน้าบัตร | ผ่าน — ZBar แยกอ่าน PET-CAT-2570-0001 ตรงตามต้นฉบับ |
| PNG/JPG บัตร 85.6×54 มม. ที่ 300 DPI | ผ่าน — 1011×638 px, PNG ~300 DPI และ JPEG 300 DPI |
| PDF บัตร 2 หน้า | ผ่าน — media box 85.6×54 มม. ตรวจด้วย pypdf |
| ZIP รวมภาพ 2 ด้าน | ผ่าน — เปิด ZIP และตรวจ CRC ได้ |
| จัดหน้า A4 300 DPI สองด้าน 2480×3508 px | ผ่าน |
| PDF จัดหน้า A4 | ผ่าน — media box 210×297 มม. สองหน้า |
| โปสเตอร์ประกาศสูญหาย PNG / PDF | ผ่าน — PDF A4 1 หน้า |
| ตัวจัดเก็บ fallback CRUD และ settings | ผ่านด้วย LocalStorage adapter จำลอง |
| IndexedDB จริง, กล้อง, UI event click, responsive browser | ยังไม่ได้ยืนยันบนเบราว์เซอร์จริง |
| การโหลดออฟไลน์และ PWA install | ยังไม่ได้ยืนยันบน HTTPS จริง |
| การพิมพ์ด้วยเครื่องพิมพ์จริงและการกลับด้าน | ยังไม่ได้ทดสอบ ต้องทดลองก่อนผลิต |
| GitHub Pages URL | ยังไม่ได้ Deploy |

## ปัญหาที่พบและแก้ไข
1. ฟอนต์ไทยต้นฉบับไม่ครอบคลุม Latin/ตัวเลขใน native Canvas — รวมฟอนต์ Latin + Thai และเปลี่ยนชื่อฟอนต์ ตรวจภาพใหม่แล้ว
2. Barcode รุ่นแรกที่วางเส้นด้วยพิกัดเศษพิกเซลไม่ผ่านการสแกน ZBar — เปลี่ยนการวาดเป็นพิกเซลเต็ม เพิ่มพื้นที่แถบและ quiet zone แล้วทดสอบอ่านสำเร็จ
3. QR Code วาดเป็นช่องพิกเซลเต็มและย้ายลายน้ำไว้ก่อนข้อมูลเพื่อไม่รบกวน quiet zone — ตรวจอ่านจากภาพที่ส่งออกจริงแล้ว

## วิธีทดสอบซ้ำ
Runtime ไม่ต้องติดตั้ง dependency แต่สคริปต์ทดสอบต้องมี Node และ @napi-rs/canvas, Python Pillow/pypdf และ libzbar สำหรับอ่านภาพ
- node tests/test_markup.cjs
- node tests/test_engine.cjs (ตั้ง NODE_PATH หรือ install @napi-rs/canvas)
- python tests/verify_outputs.py (รันจากราก repo หลัง test_engine)
- เปิด local server: python -m http.server 8765
- ติดตั้ง Playwright Python และ Chromium ในเครื่อง แล้วรัน python tests/browser_smoke.py (กำหนด CHROMIUM_PATH หรือ KPICS_URL ได้)
- เปิดจริงบน iPad, โทรศัพท์ และ GitHub Pages แล้วตรวจการบันทึก โหลดซ้ำ ดาวน์โหลด กล้อง และ PWA

หมายเหตุ: การเรนเดอร์ภาพผ่าน native Canvas สำหรับตรวจแกนคำนวณ ไม่ใช่ screenshot ของเบราว์เซอร์จริง
