# Expense Tracker Application

บันทึกรายรับรายจ่ยและจัดการใบเสร็จอย่างมีประสิทธิภาพ

## 🎯 ฟีเจอร์หลัก

- 📊 **แดชบอร์ด** - ดูสรุปรายรับ-รายจ่ายและแผนภูมิ
- 💰 **บันทึกรายการ** - เพิ่มรายรับ-รายจ่ายหลากหลายวิธี
- 📷 **อัปโหลดใบเสร็จ** - ถ่ายรูปหรืออัปโหลด PDF และระบบจะแยกข้อมูลอัตโนมัติ
- 📂 **จำแนกหมวดหมู่** - จัดสรรรายการตามหมวดหมู่ต่างๆ
- 📈 **รายงาน** - ดูรายงานรายไตรมาส รายเดือน
- 🎨 **ระบบเต็มไทย** - อินเตอร์เฟสและปุ่มทั้งหมดเป็นภาษาไทย

## 🏗️ โครงสร้างโปรเจ็ก

```
M54/
├── backend/
│   ├── models/          # Database schemas
│   ├── controllers/      # Business logic
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── config/          # Configuration
│   ├── utils/           # Utility functions
│   ├── server.js        # Main server file
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/   # React components
    │   ├── pages/        # Page components
    │   ├── hooks/        # Custom hooks
    │   ├── utils/        # Utilities & API
    │   ├── styles/       # CSS files
    │   └── index.js      # Entry point
    ├── public/
    ├── package.json
    └── .env
```

## 🚀 วิธีใช้

### ติดตั้ง Backend

```bash
cd backend
npm install
npm run dev
```

### ติดตั้ง Frontend

```bash
cd frontend
npm install
npm start
```

## 📋 API Endpoints

### Transactions
- `GET /api/transactions` - ดึงรายการทั้งหมด
- `POST /api/transactions` - เพิ่มรายการใหม่
- `PUT /api/transactions/:id` - แก้ไขรายการ
- `DELETE /api/transactions/:id` - ลบรายการ

### Categories
- `GET /api/categories` - ดึงหมวดหมู่ทั้งหมด
- `POST /api/categories` - เพิ่มหมวดหมู่
- `PUT /api/categories/:id` - แก้ไขหมวดหมู่
- `DELETE /api/categories/:id` - ลบหมวดหมู่

### Receipts
- `GET /api/receipts` - ดึงใบเสร็จทั้งหมด
- `POST /api/receipts/upload` - อัปโหลดใบเสร็จ
- `DELETE /api/receipts/:id` - ลบใบเสร็จ

### Reports
- `GET /api/reports/summary` - สรุปรายรับ-รายจ่าย
- `GET /api/reports/by-category` - รายงานตามหมวดหมู่
- `GET /api/reports/monthly` - รายงานรายเดือน

## 🛠️ เทคโนโลยี

### Backend
- Node.js + Express
- MongoDB + Mongoose
- Multer (File Upload)
- JWT (Authentication)
- CORS

### Frontend
- React 18
- React Router v6
- Chart.js + react-chartjs-2
- Axios (HTTP Client)
- date-fns (Date Formatting)

## 📝 ตัวอย่างการใช้

### เพิ่มรายการรายจ่าย
```
1. ไปที่หน้า "บันทึกรายการ"
2. กรอกรายละเอียด: รายการ จำนวนเงิน หมวดหมู่
3. คลิก "บันทึก"
```

### อัปโหลดใบเสร็จ
```
1. ไปที่หน้า "ใบเสร็จ"
2. ลากรูปหรือ PDF มาวาง หรือคลิกเลือกไฟล์
3. ระบบจะประมวลผลและแยกข้อมูล
```

### ดูรายงาน
```
1. ไปที่หน้า "แดชบอร์ด"
2. ดูแผนภูมิและสรุปรายรับ-รายจ่าย
```

## 🔐 ความปลอดภัย

- `.env` ใช้สำหรับเก็บ secrets (ไม่ push ไปที่ git)
- JWT tokens สำหรับ authentication
- CORS enabled สำหรับ cross-origin requests
- Input validation ทั้ง frontend และ backend

## 🐛 แก้ปัญหา

### Backend ไม่เชื่อมต่อ MongoDB
- ตรวจสอบให้ MongoDB running
- ตรวจสอบ connection string ใน .env

### Frontend ไม่เชื่อมต่อ Backend
- ตรวจสอบให้ Backend running บน port 5000
- ตรวจสอบ CORS configuration

## 📞 ติดต่อและสนับสนุน

สำหรับคำถามหรือปัญหา โปรดติดต่อที่...

---

Made with 💚 for Thai Expense Tracking
