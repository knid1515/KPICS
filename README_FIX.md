# KPICS V1.0.1 — ALL-IN-ONE FIX
แก้ปัญหา 404 ของ QR, Barcode, ฟอนต์ และไอคอน บน GitHub Pages

## อัปเดตจาก V1.0
1. แตก ZIP แล้วเปิด Repository KPICS บน GitHub
2. อัปโหลดไฟล์ใน ZIP ไปยัง root (ระดับเดียวกับ index.html เดิม) ให้แทนที่ไฟล์ชื่อเดิม
3. ต้องมีไฟล์ทำงาน 5 ไฟล์: index.html, manifest.json, service-worker.js, icon-192.png, icon-512.png ทั้งหมดอยู่ใน root ไม่ต้องสร้างโฟลเดอร์ vendor/assets/icons
4. Commit changes ไปที่ branch ที่ Pages ใช้ รอ Deploy สำเร็จ
5. เปิด https://knid1515.github.io/KPICS/?v=1.0.1 และรีเฟรชจนแสดง KPICS 1.0.1
   ตรวจ Dashboard, แม่แบบ, บัตรและ QR

## ถ้ายังเปิดหน้าเก่า
- เปิด DevTools > Application > Service Workers > กด Update หรือ Unregister เฉพาะ KPICS แล้วรีเฟรช
- ใช้ Clear cache / hard reload เฉพาะไฟล์แคช หากจำเป็น
- อย่ากด Clear site data หรือ Clear storage และอย่าลบ IndexedDB/Local Storage เพราะมีทะเบียนสัตว์เลี้ยงอยู่
- หากเว็บโหลดได้ ให้สำรอง JSON ไว้ก่อน
- บนมือถือ ลองเปิด URL ในแท็บใหม่ก่อน อย่าล้างข้อมูลเว็บไซต์โดยไม่สำรอง
- ไฟล์เก่าใน Repository คงไว้ได้ ไม่จำเป็นต้องลบ

## สิ่งที่แก้
- ฝัง QR engine, ตาราง Code128, JavaScript, CSS, รูปตัวอย่าง และฟอนต์ทั้ง 6 ไฟล์ไว้ใน index.html
- ไอคอน PWA ใช้ไฟล์ root; favicon ฝังอยู่ในหน้าแล้ว
- Service Worker ใช้ cache ใหม่ และล้างเฉพาะ cache เก่าของ KPICS ไม่แตะ IndexedDB หรือ LocalStorage
- การโหลดหน้าใช้ network-first และ fallback ออฟไลน์
- ป้องกันกรณีไม่พบชุด Barcode และจับข้อผิดพลาด async ของ Preview
- ชื่อฐานข้อมูล KrunidKPICS, เวอร์ชันฐานข้อมูล 1, key kpics-fallback-v1 คงเดิม
- ไม่เปลี่ยนฟีเจอร์หลักของ V1.0 หรือบังคับเริ่มฐานข้อมูลใหม่

ยังไม่ได้ Deploy รุ่นนี้ไปยัง GitHub ของคุณ ต้องอัปโหลดและตรวจสอบบนเบราว์เซอร์จริง

## ผลตรวจรุ่นแก้ไข
- 9 สคริปต์ที่ฝังใน HTML ตรวจ syntax และเทียบกับ source สำเร็จ
- ฟอนต์ฝังครบ 6 ไฟล์ ตรวจชนิดข้อมูลและ decode Base64 ผ่าน
- ตรวจ HTTP ที่ path /KPICS/ แบบจำลอง: index, manifest, service worker และไอคอนทั้งสองตอบ 200
- ทดสอบ renderer, 50 แม่แบบ, QR/Code128, PNG/JPG/PDF/ZIP ซ้ำด้วยชุดทดสอบเดิม
- ทดสอบอ่าน QR และ Barcode จากภาพที่ส่งออกสำเร็จ
- ไม่ได้ทดสอบบนเบราว์เซอร์จริงหรือ GitHub ดูขั้นตอนติดตั้งด้านบน
