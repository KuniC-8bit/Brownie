# 📋 Configuration & Environment Guide

## 🔐 Environment Variables

### Backend (.env)

```bash
# Database
MONGODB_URI=mongodb://localhost:27017/expense_tracker

# Server
PORT=5000
NODE_ENV=development

# Security
JWT_SECRET=your_secret_key_change_in_production
```

**สำหรับ Production เปลี่ยนให้:**
```bash
NODE_ENV=production
JWT_SECRET=<generate-strong-random-key>
MONGODB_URI=<production-mongodb-uri>
```

### Frontend (.env)

```bash
# API Server
REACT_APP_API_URL=http://localhost:5000/api
```

**สำหรับ Production:**
```bash
REACT_APP_API_URL=https://your-api-domain.com/api
```

## 🎨 ค่าสีและไอคอนเริ่มต้น

### Category Colors

```javascript
const colors = {
  food: '#f39c12',        // ส้ม
  transport: '#3498db',   // ฟ้า
  utilities: '#2ecc71',   // เขียว
  entertainment: '#9b59b6', // ม่วง
  shopping: '#e74c3c',    // แดง
  health: '#1abc9c',      // ฟ้าอ่อน
  education: '#34495e',   // เทา
  salary: '#27ae60',      // เขียวเข้ม
  freelance: '#16a085',   // เขียวทะเล
  investment: '#2980b9',  // ฟ้าเข้ม
  bonus: '#f1c40f',       // เหลือง
};
```

## 🗂️ Project Structure

```
M54/
│
├── 📁 backend/
│   ├── 📁 models/
│   │   ├── Transaction.js    # บันทึกรายการ
│   │   ├── Category.js       # หมวดหมู่
│   │   └── Receipt.js        # ใบเสร็จ
│   │
│   ├── 📁 controllers/
│   │   ├── transactionController.js
│   │   ├── categoryController.js
│   │   ├── receiptController.js
│   │   └── reportController.js
│   │
│   ├── 📁 routes/
│   │   ├── transactionRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── receiptRoutes.js
│   │   └── reportRoutes.js
│   │
│   ├── 📁 middleware/
│   │   └── errorHandler.js
│   │
│   ├── 📁 utils/
│   │   └── seedCategories.js
│   │
│   ├── server.js             # Entry point
│   ├── package.json
│   └── .env
│
├── 📁 frontend/
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── Dashboard.js
│   │   │   ├── TransactionForm.js
│   │   │   ├── TransactionList.js
│   │   │   ├── ReceiptUpload.js
│   │   │   └── Navigation.js
│   │   │
│   │   ├── 📁 pages/
│   │   │   ├── DashboardPage.js
│   │   │   ├── TransactionPage.js
│   │   │   ├── ReceiptPage.js
│   │   │   ├── CategoryPage.js
│   │   │   └── ReportPage.js
│   │   │
│   │   ├── 📁 hooks/
│   │   │   ├── useTransactions.js
│   │   │   ├── useCategories.js
│   │   │   └── AppContext.js
│   │   │
│   │   ├── 📁 utils/
│   │   │   ├── api.js          # API calls
│   │   │   └── translations.js # Thai text
│   │   │
│   │   ├── 📁 styles/
│   │   │   ├── index.css
│   │   │   ├── Navigation.css
│   │   │   ├── Dashboard.css
│   │   │   ├── TransactionForm.css
│   │   │   ├── TransactionList.css
│   │   │   ├── ReceiptUpload.css
│   │   │   ├── CategoryPage.css
│   │   │   ├── ReceiptPage.css
│   │   │   ├── TransactionPage.css
│   │   │   └── DashboardPage.css
│   │   │
│   │   ├── index.js            # Entry point
│   │   └── App.js
│   │
│   ├── 📁 public/
│   │   └── index.html
│   │
│   ├── package.json
│   └── .env
│
├── README.md
├── SETUP.md
├── QUICKSTART.md
├── package.json
└── .gitignore
```

## 📦 Dependencies

### Backend

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^4.18.2 | Web framework |
| mongoose | ^7.0.0 | MongoDB ODM |
| dotenv | ^16.0.3 | Environment variables |
| cors | ^2.8.5 | Cross-origin requests |
| multer | ^1.4.5 | File upload |
| axios | ^1.3.5 | HTTP client |
| jsonwebtoken | ^9.0.0 | JWT authentication |
| bcryptjs | ^2.4.3 | Password hashing |

### Frontend

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI library |
| react-dom | ^18.2.0 | React DOM |
| react-router-dom | ^6.8.0 | Routing |
| axios | ^1.3.5 | HTTP client |
| react-icons | ^4.7.1 | Icons |
| chart.js | ^3.9.1 | Charts |
| react-chartjs-2 | ^4.1.0 | React charts |
| date-fns | ^2.29.3 | Date formatting |

## 🔄 API Response Format

### Success Response

```json
{
  "success": true,
  "data": {...},
  "message": "Success message"
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Error 1", "Error 2"]
}
```

## 📊 Data Models

### Transaction Schema

```javascript
{
  _id: ObjectId,
  description: String,
  amount: Number,
  type: 'income' | 'expense',
  category: ObjectId,
  date: Date,
  receipt: ObjectId (optional),
  notes: String,
  paymentMethod: 'cash' | 'credit_card' | 'debit_card' | 'bank_transfer' | 'other',
  createdAt: Date,
  updatedAt: Date
}
```

### Category Schema

```javascript
{
  _id: ObjectId,
  name: String,
  nameTh: String,
  description: String,
  color: String (hex),
  icon: String,
  type: 'income' | 'expense',
  isDefault: Boolean,
  createdAt: Date
}
```

### Receipt Schema

```javascript
{
  _id: ObjectId,
  filename: String,
  filepath: String,
  mimeType: String,
  filesize: Number,
  transaction: ObjectId,
  extractedData: {
    vendor: String,
    total: Number,
    date: Date,
    items: Array,
    confidence: Number
  },
  uploadedAt: Date,
  processedAt: Date,
  ocrStatus: 'pending' | 'processing' | 'completed' | 'failed'
}
```

## 🎯 Feature Roadmap

### Phase 1 ✅ (Complete)
- [x] Basic transaction management
- [x] Category management
- [x] Receipt upload
- [x] Dashboard with charts

### Phase 2 (Future)
- [ ] User authentication & profiles
- [ ] Receipt OCR with Tesseract
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Data export (CSV, PDF)

### Phase 3 (Future)
- [ ] Recurring transactions
- [ ] Budget planning
- [ ] Machine learning categorization
- [ ] Multi-language support
- [ ] Dark mode

## 🔒 Security Best Practices

- [ ] Use strong JWT_SECRET in production
- [ ] Enable HTTPS/TLS in production
- [ ] Validate all input data
- [ ] Use environment variables for secrets
- [ ] Implement rate limiting
- [ ] Add authentication middleware
- [ ] Sanitize file uploads
- [ ] Use CORS carefully

## 📈 Performance Tips

1. **Backend**
   - Add indexes to MongoDB (category, date fields)
   - Implement pagination for large datasets
   - Use caching for reports
   - Compress large responses

2. **Frontend**
   - Lazy load pages with React.lazy()
   - Optimize images
   - Use React.memo for components
   - Implement virtual scrolling for large lists

## 🐛 Debugging

### Browser Console
```javascript
// Check API connection
fetch('http://localhost:5000/health').then(r => r.json()).then(console.log)
```

### Backend Logs
```bash
# Check for errors
tail -f backend/error.log
```

### MongoDB
```bash
# Check collections
mongosh
> use expense_tracker
> db.transactions.find()
> db.categories.find()
```

---

**Last Updated:** January 19, 2024
