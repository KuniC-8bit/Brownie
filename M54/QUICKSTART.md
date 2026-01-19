# 🎯 Quick Start Guide - Expense Tracker

## ⚡ เริ่มต้นใช้งานอย่างรวดเร็ว (5 นาที)

### 1. เตรียมอุปกรณ์ (ครั้งแรกเท่านั้น)

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# รอจนเห็น: "✅ Server is running on port 5000"
```

```bash
# Terminal 2 - Frontend (เปิด Terminal ใหม่)
cd frontend
npm install
npm start

# Browser จะเปิดอัตโนมัติที่ http://localhost:3000
```

### 2. ครั้งต่อไป (ถ้าปิดแล้ว)

```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm start
```

## 📊 ฟีเจอร์หลัก 5 อันดับแรก

| ฟีเจอร์ | วิธีใช้ |
|--------|--------|
| 📊 **แดชบอร์ด** | หน้าแรก - ดูสรุปรายรับ/รายจ่าย |
| 💰 **บันทึกรายการ** | หน้า "บันทึกรายการ" - ใส่ข้อมูลแล้วบันทึก |
| 📷 **อัปโหลดใบเสร็จ** | หน้า "ใบเสร็จ" - ลากรูปมาวาง |
| 📂 **จัดการหมวดหมู่** | หน้า "หมวดหมู่" - เพิ่ม/ลบหมวดหมู่ |
| 📈 **รายงาน** | หน้า "แดชบอร์ด" - ดูแผนภูมิ |

## 🆘 ปัญหาทั่วไป

| ปัญหา | วิธีแก้ |
|------|--------|
| Backend ใช้ไม่ได้ | เปิด MongoDB ก่อน: `mongod` |
| Frontend ไม่เชื่อมต่อ | ตรวจสอบ Backend ทำงาน (port 5000) |
| MongoDB ไม่ได้เปิด | Windows: เปิด MongoDB จาก Services |
| npm install ล้มเหลว | `npm cache clean --force` แล้วลองใหม่ |

## 📁 โฟลเดอร์สำคัญ

```
M54/
├── backend/          ← API Server (Node.js/Express)
│   └── models/       ← Database schemas
├── frontend/         ← Web UI (React)
│   ├── src/
│   └── public/
├── README.md         ← คำแนะนำ
└── SETUP.md          ← วิธีติดตั้งละเอียด
```

## 🔌 พอร์ต

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **MongoDB**: localhost:27017

## ✅ เครื่องหมายความสำเร็จ

- ✅ Frontend ขึ้น → เห็นแดชบอร์ด
- ✅ Backend ขึ้น → เห็น "✅ MongoDB connected"
- ✅ สามารถเพิ่มรายการได้
- ✅ สามารถดูแดชบอร์ดได้

## 🚀 ขั้นตอนถัดไป

1. เพิ่มหมวดหมู่ที่ต้องการ
2. เริ่มบันทึกรายการรายจ่าย
3. ดูรายงานในแดชบอร์ด
4. อัปโหลดใบเสร็จ (ถ้าต้องการ)

---

**Need help?** ดูไฟล์ SETUP.md เพื่อคำอธิบายละเอียด
