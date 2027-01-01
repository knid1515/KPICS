# KPICS V1.0 — คู่มือติดตั้ง GitHub Pages

## A. ทดลองก่อน
- เปิด KPICS_Demo.html ไฟล์เดียวในเบราว์เซอร์บนคอมพิวเตอร์ (มีโค้ด/ฟอนต์/ข้อมูลตัวอย่างฝังไว้)
- บางแอปเปิดไฟล์เป็น preview ที่ไม่รัน JavaScript ให้ดาวน์โหลดแล้วเปิดในเบราว์เซอร์เต็มรูปแบบ
- ความสามารถ PWA และการจัดเก็บข้อมูลผ่าน file:// แตกต่างกันในแต่ละเบราว์เซอร์ แนะนำ GitHub Pages หรือ local HTTP สำหรับใช้งานจริง

## B. สร้าง Repository
1. เข้าสู่ระบบ GitHub ด้วยบัญชีของคุณ
2. สร้าง Repository ชื่อ KPICS
3. เลือก Public หากใช้ GitHub Pages แบบบัญชีทั่วไป ตรวจสอบข้อกำหนดของบัญชีก่อนเผยแพร่
4. แตก KPICS_GitHub_Pages_V1.0.zip
5. อัปโหลด **เนื้อหาภายใน ZIP** โดยให้ index.html อยู่ที่ระดับราก (รวม assets, icons, vendor, .nojekyll)
6. Commit ไฟล์ทั้งหมดลง branch main

## C. เปิด GitHub Pages
1. ไปที่ Repository → Settings → Pages
2. Build and deployment: Deploy from a branch
3. เลือก main และ / (root) → Save
4. รอ GitHub แสดงสถานะเผยแพร่สำเร็จแล้วเปิด https://knid1515.github.io/KPICS/ (เปลี่ยน knid1515 เป็นบัญชีของคุณถ้าไม่ตรง)
5. ตรวจหน้า Dashboard, สร้างบัตร, ดาวน์โหลด, ทดลองโหลดใหม่ และสำรองข้อมูล

หมายเหตุ: URL ด้านบนเป็น URL เป้าหมาย ยังไม่ได้ Deploy หรือยืนยันว่าเปิดได้จริง

## D. ทดลองแบบ Local HTTP
เปิด Terminal ในโฟลเดอร์ที่มี index.html:
    python -m http.server 8765
แล้วเปิด http://localhost:8765/ ใน Chrome หรือ Safari

## E. ติดตั้งหน้าจอหลัก
- Chrome/Edge ที่รองรับจะแสดงปุ่มติดตั้งเมื่อผ่านเงื่อนไข PWA
- iPhone/iPad: เปิดเว็บไซต์ด้วย Safari → แชร์ → เพิ่มไปยังหน้าจอโฮม (หากระบบแสดงตัวเลือก)
- รอให้โหลดไฟล์ครบก่อนทดลองปิดอินเทอร์เน็ต

## F. อัปเดต
สำรอง JSON ก่อนอัปเดต จากนั้นแทนที่ไฟล์ใน Repository commit และปรับชื่อ CACHE ใน service-worker.js ทุกครั้งที่มีเวอร์ชันใหม่ เพื่อให้ cache รุ่นเก่าถูกล้างเมื่อ service worker รุ่นใหม่ทำงาน
