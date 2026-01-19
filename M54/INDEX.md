# 📱 Expense Tracker - Full Application

## ✅ สร้างเสร็จแล้ว!

แอปพลิเคชั่นจัดการรายรับรายจ่ายและใบเสร็จ พร้อมใช้งาน

## 📂 โครงสร้างไฟล์ที่สร้าง

### 📄 เอกสาร
- **README.md** - คำแนะนำทั่วไป
- **QUICKSTART.md** - เริ่มต้นใช้อย่างรวดเร็ว (5 นาที)
- **SETUP.md** - วิธีติดตั้งละเอียดเต็ม
- **CONFIG.md** - ตั้งค่าและ Environment variables
- **INDEX.md** - ไฟล์นี้

### 🎨 Frontend (React)

```
frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard.js         # แดชบอร์ดหลัก
│   │   ├── TransactionForm.js   # ฟอร์มเพิ่มรายการ
│   │   ├── TransactionList.js   # รายการทั้งหมด
│   │   ├── ReceiptUpload.js     # อัปโหลดใบเสร็จ
│   │   └── Navigation.js        # เมนูนำทาง
│   │
│   ├── pages/
│   │   ├── DashboardPage.js     # หน้าแดชบอร์ด
│   │   ├── TransactionPage.js   # หน้าบันทึกรายการ
│   │   ├── ReceiptPage.js       # หน้าใบเสร็จ
│   │   ├── CategoryPage.js      # หน้าหมวดหมู่
│   │   └── ReportPage.js        # หน้ารายงาน
│   │
│   ├── hooks/
│   │   ├── useTransactions.js   # Custom hook สำหรับรายการ
│   │   ├── useCategories.js     # Custom hook สำหรับหมวดหมู่
│   │   └── AppContext.js        # Global state management
│   │
│   ├── utils/
│   │   ├── api.js               # API endpoints
│   │   └── translations.js      # ข้อความภาษาไทย
│   │
│   ├── styles/
│   │   ├── index.css            # Global styles
│   │   ├── Navigation.css
│   │   ├── Dashboard.css
│   │   ├── TransactionForm.css
│   │   ├── TransactionList.css
│   │   ├── ReceiptUpload.css
│   │   ├── ReceiptPage.css
│   │   ├── CategoryPage.css
│   │   ├── TransactionPage.css
│   │   └── DashboardPage.css
│   │
│   ├── index.js                 # Entry point
│   └── App.js                   # Root component
│
├── public/
│   └── index.html               # HTML template
│
├── package.json
└── .env
```

### 🖥️ Backend (Node.js/Express)

```
backend/
├── models/
│   ├── Transaction.js    # Database model สำหรับรายการ
│   ├── Category.js       # Database model สำหรับหมวดหมู่
│   └── Receipt.js        # Database model สำหรับใบเสร็จ
│
├── controllers/
│   ├── transactionController.js   # ตรรมการรายการ
│   ├── categoryController.js       # ตรรมการหมวดหมู่
│   ├── receiptController.js        # ตรรมการใบเสร็จ
│   └── reportController.js         # ตรรมการรายงาน
│
├── routes/
│   ├── transactionRoutes.js   # API routes สำหรับรายการ
│   ├── categoryRoutes.js       # API routes สำหรับหมวดหมู่
│   ├── receiptRoutes.js        # API routes สำหรับใบเสร็จ
│   └── reportRoutes.js         # API routes สำหรับรายงาน
│
├── middleware/
│   └── errorHandler.js    # Global error handling
│
├── utils/
│   └── seedCategories.js  # สร้างหมวดหมู่เริ่มต้น
│
├── server.js              # Entry point
├── package.json
└── .env
```

## 🚀 วิธีเริ่มต้น

### ขั้นตอนที่ 1: ติดตั้ง Backend

```bash
cd backend
npm install
npm run dev
```

✅ ควรเห็น:
```
✅ MongoDB connected
✅ Default categories created successfully
Server is running on port 5000
```

### ขั้นตอนที่ 2: ติดตั้ง Frontend (Terminal ใหม่)

```bash
cd frontend
npm install
npm start
```

✅ Browser จะเปิดที่ `http://localhost:3000` แสดงแดชบอร์ด

## 🎯 ฟีเจอร์ที่มี

### 1. 📊 แดชบอร์ด
- ดูสรุปรายรับ-รายจ่าย
- ดูแผนภูมิรายจ่ายตามหมวดหมู่
- ดูแผนภูมิรายรับ-รายจ่ายรายเดือน

### 2. 💰 บันทึกรายการ
- เพิ่มรายรับ-รายจ่ายใหม่
- เลือกหมวดหมู่
- ระบุวิธีการชำระเงิน
- ดูประวัติรายการทั้งหมด
- ลบรายการ

### 3. 📷 อัปโหลดใบเสร็จ
- ลากรูปใบเสร็จมาวาง
- อัปโหลด PDF
- ระบบแยกข้อมูลอัตโนมัติ
- ดูประวัติใบเสร็จ

### 4. 📂 จัดการหมวดหมู่
- เพิ่มหมวดหมู่ใหม่
- แก้ไขหมวดหมู่
- ลบหมวดหมู่
- เลือกสีและไอคอน

### 5. 📈 รายงาน
- สรุปรายรับ-รายจ่าย
- รายงานตามหมวดหมู่
- รายงานรายเดือน

## 🔧 เทคโนโลยี

### Frontend
- React 18
- React Router v6
- Axios (HTTP)
- Chart.js (แผนภูมิ)
- date-fns (วันที่)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- Multer (อัปโหลด)
- JWT (ความปลอดภัย)

### Database
- MongoDB (ฐานข้อมูล)
- Collections: transactions, categories, receipts

## 🗂️ ไฟล์ที่ต้องดู

| ไฟล์ | คำอธิบาย |
|------|---------|
| QUICKSTART.md | 👈 **เริ่มที่นี่** - วิธีเริ่มเร็ว 5 นาที |
| SETUP.md | วิธีติดตั้งละเอียด + แก้ปัญหา |
| README.md | คำแนะนำทั่วไป |
| CONFIG.md | ตั้งค่า Environment + Structure |
| backend/.env | ตั้งค่า Backend |
| frontend/.env | ตั้งค่า Frontend |

## 📋 Checklist การใช้งานครั้งแรก

- [ ] ติดตั้ง Node.js และ MongoDB
- [ ] เปิด Terminal 2 หน้าต่าง
- [ ] `cd backend && npm install && npm run dev`
- [ ] `cd frontend && npm install && npm start`
- [ ] เห็นแดชบอร์ดบน http://localhost:3000
- [ ] เพิ่มหมวดหมู่ตามต้องการ
- [ ] เริ่มบันทึกรายการ
- [ ] ดูรายงานในแดชบอร์ด

## 🐛 ปัญหาที่พบบ่อย

| ปัญหา | วิธีแก้ |
|------|--------|
| Backend ไม่เชื่อมต่อ MongoDB | เปิด mongod หรือ MongoDB Atlas |
| Frontend ไม่เชื่อมต่อ Backend | ตรวจสอบ Backend ทำงาน port 5000 |
| npm install ล้มเหลว | `npm cache clean --force` |
| Port ถูกใช้แล้ว | เปลี่ยน PORT ใน .env |

👉 **ดูเพิ่มเติม:** SETUP.md

## 🎓 การเรียนรู้

- **Express Guide:** ดูไฟล์ backend/server.js
- **React Guide:** ดูไฟล์ frontend/src/index.js
- **MongoDB Guide:** ดูไฟล์ backend/models/
- **API Guide:** ดูไฟล์ frontend/src/utils/api.js

## 📞 API Endpoints

### Transactions
```
GET    /api/transactions
POST   /api/transactions
PUT    /api/transactions/:id
DELETE /api/transactions/:id
```

### Categories
```
GET    /api/categories
POST   /api/categories
PUT    /api/categories/:id
DELETE /api/categories/:id
```

### Receipts
```
GET    /api/receipts
POST   /api/receipts/upload
DELETE /api/receipts/:id
```

### Reports
```
GET    /api/reports/summary
GET    /api/reports/by-category
GET    /api/reports/monthly
```

## 🎨 ธีมสี

| หมวดหมู่ | สี |
|----------|-----|
| อาหาร | 🟠 |
| ค่าเดินทาง | 🔵 |
| สาธารณูปโภค | 🟢 |
| บันเทิง | 🟣 |
| ช้อปปิ้ง | 🔴 |
| สุขภาพ | 🔷 |
| การศึกษา | ⬜ |

## 🚀 ขั้นตอนต่อไป

1. ✅ ลองใช้แอปพลิเคชัน
2. ✅ เพิ่มข้อมูลตัวอย่าง
3. ✅ ดูรายงาน
4. 🔜 Deploy ไปบน Server (Heroku, Railway, etc.)
5. 🔜 เพิ่ม User Authentication
6. 🔜 เพิ่ม Receipt OCR จริง

## 📚 ไฟล์ที่ควรอ่าน (ตามลำดับ)

1. QUICKSTART.md - เริ่มต้นอย่างรวดเร็ว
2. README.md - ทำความเข้าใจทั่วไป
3. SETUP.md - ติดตั้งละเอียด
4. CONFIG.md - ตั้งค่าลับลึก

## 💾 ข้อมูลที่เก็บ

ระบบจะเก็บข้อมูลต่อไปนี้ใน MongoDB:

```
📊 Transactions (รายการ)
├── รายละเอียด
├── จำนวนเงิน
├── ประเภท (รายรับ/รายจ่าย)
├── หมวดหมู่
├── วันที่
└── วิธีการชำระเงิน

📂 Categories (หมวดหมู่)
├── ชื่อ (Thai)
├── ประเภท
├── สี
└── ไอคอน

📷 Receipts (ใบเสร็จ)
├── ไฟล์รูป/PDF
├── ข้อมูลที่สกัด
├── สถานะ OCR
└── วันที่อัปโหลด
```

---

## ✨ Ready to Go!

**แล้วขั้นตอนต่อไปคืออะไร?**

👉 เปิด **QUICKSTART.md** เพื่อเริ่มต้นใช้งานใน 5 นาที!

---

**Created:** January 19, 2024  
**Status:** ✅ Ready for Use  
**Version:** 1.0.0
