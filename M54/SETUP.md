# 🚀 วิธีติดตั้งและเรียกใช้ Expense Tracker

## 📋 ความต้องการ

ต้องติดตั้งสิ่งต่อไปนี้ก่อน:
- **Node.js** (v14 หรือสูงกว่า) - [ดาวน์โหลด](https://nodejs.org/)
- **MongoDB** (Local หรือ Cloud) - [MongoDB Community](https://www.mongodb.com/try/download/community)
- **npm** หรือ **yarn** (มาพร้อมกับ Node.js)

## 🔧 ขั้นตอนการติดตั้ง

### 1️⃣ ตั้งค่า Backend

```bash
# เข้าไปที่โฟลเดอร์ backend
cd backend

# ติดตั้ง packages
npm install

# ตรวจสอบไฟล์ .env (ถ้าไม่มีให้สร้างขึ้นใหม่)
# ควรมีข้อมูลต่อไปนี้:
# MONGODB_URI=mongodb://localhost:27017/expense_tracker
# PORT=5000
# NODE_ENV=development
# JWT_SECRET=your_secret_key

# เริ่มต้น Backend (Development mode)
npm run dev
```

**ผลลัพธ์ที่คาดหวัง:**
```
✅ MongoDB connected
✅ Default categories created successfully
Server is running on port 5000
```

### 2️⃣ ตั้งค่า Frontend (เปิด Terminal ใหม่)

```bash
# เข้าไปที่โฟลเดอร์ frontend
cd frontend

# ติดตั้ง packages
npm install

# เริ่มต้น Frontend
npm start
```

**ผลลัพธ์ที่คาดหวัง:**
- Browser จะเปิดอัตโนมัติไปที่ `http://localhost:3000`
- เห็นแดชบอร์ด Expense Tracker

## ⚙️ ตั้งค่า MongoDB

### ตัวเลือก 1: MongoDB Local (บนเครื่อง)

**Windows:**
```bash
# ติดตั้ง MongoDB Community
# ดาวน์โหลดจาก: https://www.mongodb.com/try/download/community

# เริ่มต้น MongoDB
mongod

# ถ้าติดตั้งเป็น Service แล้ว อาจจะเริ่มอัตโนมัติ
```

**macOS:**
```bash
# ติดตั้งด้วย Homebrew
brew tap mongodb/brew
brew install mongodb-community

# เริ่มต้น MongoDB
brew services start mongodb-community
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install -y mongodb

# เริ่มต้น MongoDB
sudo systemctl start mongodb
```

### ตัวเลือก 2: MongoDB Cloud (MongoDB Atlas)

1. ไปที่ [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. สมัครสมาชิก (ฟรี!)
3. สร้าง Cluster
4. สร้าง Database User
5. เก็บ Connection String
6. อัพเดต `.env` ใน backend:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/expense_tracker
```

## 📱 การใช้งานแอปพลิเคชัน

### หน้าหลัก - 📊 แดชบอร์ด
- ดูสรุปรายรับ-รายจ่าย
- ดูแผนภูมิรายจ่ายตามหมวดหมู่
- ดูแผนภูมิรายรับ-รายจ่ายรายเดือน

### บันทึกรายการ - 💰
1. คลิก "ประเภท" เลือกเป็น "รายจ่าย" หรือ "รายรับ"
2. กรอก "รายละเอียด" เช่น "ข้าวกับแกง"
3. กรอก "จำนวนเงิน" เช่น "150"
4. เลือก "หมวดหมู่" เช่น "อาหารและเครื่องดื่ม"
5. เลือก "วันที่" (ค่าเริ่มต้นคือวันนี้)
6. เลือก "วิธีการชำระเงิน" เช่น "เงินสด"
7. คลิก "บันทึก"

### อัปโหลดใบเสร็จ - 📷
1. ไปที่หน้า "ใบเสร็จ"
2. ลากรูปใบเสร็จมาวาง หรือคลิกเลือกไฟล์
3. ระบบจะแยกข้อมูลจากใบเสร็จอัตโนมัติ

### จัดการหมวดหมู่ - 📂
1. ไปที่หน้า "หมวดหมู่"
2. เพิ่มหมวดหมู่ใหม่หรือลบหมวดหมู่เก่า

## 🐛 การแก้ปัญหาทั่วไป

### ❌ Backend ไม่เชื่อมต่อ MongoDB

**สาเหตุ:**
- MongoDB ไม่ได้เปิดทำงาน
- Connection string ผิด

**วิธีแก้:**
```bash
# ตรวจสอบ MongoDB กำลังทำงาน
# Windows: ดูใน Services
# Mac/Linux: 
brew services list

# ตรวจสอบ .env file
cat backend/.env

# ถ้าใช้ MongoDB Local ให้เปิด mongod
mongod
```

### ❌ Frontend ไม่เชื่อมต่อ Backend

**สาเหตุ:**
- Backend ไม่ได้เปิดทำงาน
- Port 5000 ถูกใช้งาน

**วิธีแก้:**
```bash
# ตรวจสอบ Backend กำลังทำงาน
# ควรเห็น "Server is running on port 5000"

# ถ้า Port 5000 ถูกใช้ เปลี่ยน PORT ใน .env
PORT=5001
```

### ❌ npm install ล้มเหลว

**สาเหตุ:**
- Node.js เวอร์ชันเก่า
- npm cache เสีย

**วิธีแก้:**
```bash
# ลบ node_modules และ package-lock.json
rm -rf node_modules
rm package-lock.json

# ล้าง npm cache
npm cache clean --force

# ติดตั้งใหม่
npm install
```

## 📚 โครงสร้างฐานข้อมูล

### Collections ใน MongoDB

**transactions**
```
{
  _id: ObjectId,
  description: "ข้าวกับแกง",
  amount: 150,
  type: "expense",
  category: ObjectId,
  date: 2024-01-19,
  paymentMethod: "cash",
  notes: "อร่อย!",
  createdAt: 2024-01-19
}
```

**categories**
```
{
  _id: ObjectId,
  name: "food",
  nameTh: "🍔 อาหารและเครื่องดื่ม",
  type: "expense",
  color: "#f39c12",
  icon: "fork",
  description: "ร้านอาหาร ของว่าง"
}
```

**receipts**
```
{
  _id: ObjectId,
  filename: "receipt-123456.jpg",
  filepath: "uploads/receipt-123456.jpg",
  mimeType: "image/jpeg",
  filesize: 250000,
  ocrStatus: "completed",
  extractedData: {
    vendor: "Sample Store",
    total: 299.99,
    items: [...]
  },
  uploadedAt: 2024-01-19
}
```

## 🌐 API Endpoints Reference

### Transactions
```
GET    /api/transactions              # ดึงรายการทั้งหมด
POST   /api/transactions              # เพิ่มรายการใหม่
PUT    /api/transactions/:id          # แก้ไขรายการ
DELETE /api/transactions/:id          # ลบรายการ
GET    /api/transactions/stats        # ดึงสถิติ
```

### Categories
```
GET    /api/categories                # ดึงหมวดหมู่ทั้งหมด
POST   /api/categories                # เพิ่มหมวดหมู่
PUT    /api/categories/:id            # แก้ไขหมวดหมู่
DELETE /api/categories/:id            # ลบหมวดหมู่
```

### Receipts
```
GET    /api/receipts                  # ดึงใบเสร็จทั้งหมด
POST   /api/receipts/upload           # อัปโหลดใบเสร็จ
GET    /api/receipts/:id              # ดึงใบเสร็จตามรหัส
DELETE /api/receipts/:id              # ลบใบเสร็จ
```

### Reports
```
GET    /api/reports/summary           # สรุปรายรับ-รายจ่าย
GET    /api/reports/by-category       # รายงานตามหมวดหมู่
GET    /api/reports/monthly           # รายงานรายเดือน
```

## 💾 ข้อมูลตัวอย่าง

ใช้ cURL หรือ Postman เพื่อทดสอบ API:

```bash
# เพิ่มหมวดหมู่
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "groceries",
    "nameTh": "🛒 สินค้าชำ",
    "type": "expense",
    "color": "#2ecc71"
  }'

# เพิ่มรายการรายจ่าย
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "description": "ซื้อข้าว",
    "amount": 300,
    "type": "expense",
    "category": "CATEGORY_ID",
    "date": "2024-01-19",
    "paymentMethod": "cash"
  }'

# ดึงรายการทั้งหมด
curl http://localhost:5000/api/transactions

# ดึงสรุป
curl http://localhost:5000/api/reports/summary
```

## 🎯 Tips & Tricks

- ✅ ใช้ Postman หรือ Thunder Client เพื่อทดสอบ API
- ✅ ใช้ MongoDB Compass เพื่อดูฐานข้อมูล
- ✅ เปิด Developer Tools (F12) เพื่อดู Console errors
- ✅ ตรวจสอบ Network tab เพื่อดูไฟล์ต่อหรือข้อมูล

## 📖 การอ่านเพิ่มเติม

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Mongoose Documentation](https://mongoosejs.com/)

---

**ติดตั้งเรียบร้อยแล้ว! 🎉**

เริ่มใช้แอปพลิเคชั่น Expense Tracker ได้เลย!
