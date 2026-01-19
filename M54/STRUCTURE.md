# 📁 Complete Project File Structure

```
M54/  (Your Expense Tracker Application)
│
├─ 📄 Documentation
│  ├─ README.md                    # Project overview & features
│  ├─ QUICKSTART.md                # 5-minute setup guide (START HERE!)
│  ├─ SETUP.md                     # Detailed installation instructions
│  ├─ CONFIG.md                    # Configuration & environment variables
│  ├─ INDEX.md                     # File structure & guide
│  ├─ PROJECT_SUMMARY.md           # Complete project summary
│  ├─ COMPLETE.txt                 # Project completion checklist
│  └─ STRUCTURE.md                 # This file
│
├─ 📦 Configuration Files
│  ├─ package.json                 # Root project info
│  └─ .gitignore                   # Git ignore rules
│
│
├─ 🎨 FRONTEND (React Application)
│  │
│  ├─ 📦 package.json              # Frontend dependencies
│  ├─ .env                         # Environment variables
│  ├─ .gitignore                   # Git ignore
│  │
│  ├─ 📁 public/
│  │  └─ index.html                # HTML entry point
│  │
│  └─ 📁 src/                      # React source code
│     │
│     ├─ 📄 index.js               # React app entry point
│     │
│     ├─ 🎨 components/            # Reusable components
│     │  ├─ Dashboard.js           # Main dashboard with charts
│     │  ├─ Navigation.js          # Top navigation bar
│     │  ├─ TransactionForm.js     # Form to add transactions
│     │  ├─ TransactionList.js     # Display list of transactions
│     │  └─ ReceiptUpload.js       # Receipt upload component
│     │
│     ├─ 📄 pages/                 # Page components
│     │  ├─ DashboardPage.js       # Dashboard page
│     │  ├─ TransactionPage.js     # Transactions management page
│     │  ├─ ReceiptPage.js         # Receipt management page
│     │  ├─ CategoryPage.js        # Category management page
│     │  └─ ReportPage.js          # Reports page
│     │
│     ├─ 🪝 hooks/                 # Custom React hooks
│     │  ├─ useTransactions.js     # Hook for transaction CRUD
│     │  ├─ useCategories.js       # Hook for category CRUD
│     │  └─ AppContext.js          # Global state management
│     │
│     ├─ 📚 utils/                 # Utility functions
│     │  ├─ api.js                 # API endpoint definitions
│     │  └─ translations.js        # Thai language strings
│     │
│     └─ 🎨 styles/                # CSS stylesheets
│        ├─ index.css              # Global styles
│        ├─ Navigation.css         # Navigation styles
│        ├─ Dashboard.css          # Dashboard styles
│        ├─ TransactionForm.css    # Form styles
│        ├─ TransactionList.css    # List styles
│        ├─ TransactionPage.css    # Transaction page styles
│        ├─ ReceiptUpload.css      # Upload styles
│        ├─ ReceiptPage.css        # Receipt page styles
│        ├─ CategoryPage.css       # Category page styles
│        └─ DashboardPage.css      # Dashboard page styles
│
│
├─ 🖥️ BACKEND (Node.js/Express API)
│  │
│  ├─ 📦 package.json              # Backend dependencies
│  ├─ .env                         # Environment variables
│  ├─ .gitignore                   # Git ignore
│  │
│  ├─ 📄 server.js                 # Express app entry point
│  │
│  ├─ 📁 models/                   # Database schemas
│  │  ├─ Transaction.js            # Transaction model/schema
│  │  ├─ Category.js               # Category model/schema
│  │  └─ Receipt.js                # Receipt model/schema
│  │
│  ├─ 🎮 controllers/              # Business logic
│  │  ├─ transactionController.js  # Transaction operations
│  │  ├─ categoryController.js     # Category operations
│  │  ├─ receiptController.js      # Receipt operations
│  │  └─ reportController.js       # Report generation
│  │
│  ├─ 🚦 routes/                   # API endpoint definitions
│  │  ├─ transactionRoutes.js      # Transaction endpoints
│  │  ├─ categoryRoutes.js         # Category endpoints
│  │  ├─ receiptRoutes.js          # Receipt endpoints
│  │  └─ reportRoutes.js           # Report endpoints
│  │
│  ├─ 🔧 middleware/               # Custom middleware
│  │  └─ errorHandler.js           # Global error handling
│  │
│  ├─ 🔨 utils/                    # Utility functions
│  │  └─ seedCategories.js         # Database seed script
│  │
│  └─ 📁 config/                   # Configuration (placeholder)
│     └─ (empty - ready for expansion)
│
│
└─ 📊 Database
   └─ MongoDB Collections (auto-created)
      ├─ transactions              # Stores expense/income records
      ├─ categories                # Stores category definitions
      └─ receipts                  # Stores receipt data

```

## 📋 FILE COUNT BREAKDOWN

```
TOTAL FILES: 55+

Frontend:        25 files
├─ Components:   5 files
├─ Pages:        5 files
├─ Hooks:        3 files
├─ Utilities:    2 files
├─ Styles:      10 files
└─ Config:       3 files (package.json, .env, .gitignore)

Backend:         15 files
├─ Models:       3 files
├─ Controllers:  4 files
├─ Routes:       4 files
├─ Middleware:   1 file
├─ Utils:        1 file
└─ Config:       3 files (server.js, package.json, .env, .gitignore)

Documentation:   10+ files
├─ Guides:       5 files (README, QUICKSTART, SETUP, CONFIG, INDEX)
├─ Summaries:    3 files (PROJECT_SUMMARY, COMPLETE, STRUCTURE)
└─ Root:         3 files (package.json, .gitignore, etc)
```

## 🔗 FILE RELATIONSHIPS

```
Frontend Flow:
index.html → index.js → Navigation (renders) → Routes → Pages → Components → Hooks → API

Backend Flow:
server.js → routes → controllers → models → MongoDB

Data Flow:
Frontend Components
    ↓ (API Calls via Axios)
Backend Routes
    ↓
Controllers (Business Logic)
    ↓
Models (Schemas)
    ↓
MongoDB (Persistence)
    ↑
    (Response back through same chain)
```

## 🎯 KEY COMPONENT INTERACTIONS

### Dashboard Component
```
DashboardPage.js
├─ Dashboard.js (renders)
│  ├─ Fetches from /api/reports/summary
│  ├─ Fetches from /api/reports/by-category
│  ├─ Fetches from /api/reports/monthly
│  └─ Displays 3 charts
└─ Updates on component mount
```

### Transaction Management
```
TransactionPage.js
├─ TransactionForm.js
│  ├─ useCategories hook (get categories)
│  ├─ POST /api/transactions (on submit)
│  └─ Callback: refresh list
├─ TransactionList.js
│  ├─ GET /api/transactions (fetch)
│  ├─ DELETE /api/transactions/:id (on delete)
│  └─ Display in table format
└─ Category filter dropdown
```

### Receipt Management
```
ReceiptPage.js
├─ ReceiptUpload.js
│  ├─ Drag & drop file handling
│  ├─ POST /api/receipts/upload
│  └─ Callback: refresh list
└─ Receipt List
   ├─ GET /api/receipts (fetch)
   ├─ Shows extraction status
   ├─ Shows extracted data
   └─ DELETE /api/receipts/:id (on delete)
```

### Category Management
```
CategoryPage.js
├─ Category Form
│  ├─ POST /api/categories
│  └─ Refresh list
├─ Expense Categories List
│  ├─ GET /api/categories?type=expense
│  └─ DELETE /api/categories/:id
└─ Income Categories List
   ├─ GET /api/categories?type=income
   └─ DELETE /api/categories/:id
```

## 📊 API ENDPOINT MAPPING

```
TRANSACTIONS
├─ GET    /api/transactions              ← TransactionList.js
├─ GET    /api/transactions/stats        ← Dashboard.js
├─ POST   /api/transactions              ← TransactionForm.js
├─ PUT    /api/transactions/:id          ← (Ready for future)
└─ DELETE /api/transactions/:id          ← TransactionList.js

CATEGORIES
├─ GET    /api/categories                ← useCategories hook
├─ POST   /api/categories                ← CategoryPage.js
├─ PUT    /api/categories/:id            ← (Ready for future)
└─ DELETE /api/categories/:id            ← CategoryPage.js

RECEIPTS
├─ GET    /api/receipts                  ← ReceiptPage.js
├─ POST   /api/receipts/upload           ← ReceiptUpload.js
└─ DELETE /api/receipts/:id              ← ReceiptPage.js

REPORTS
├─ GET    /api/reports/summary           ← Dashboard.js
├─ GET    /api/reports/by-category       ← Dashboard.js
└─ GET    /api/reports/monthly           ← Dashboard.js
```

## 🗄️ DATABASE SCHEMA RELATIONSHIPS

```
Transaction
├─ Linked to Category (foreign key)
├─ Linked to Receipt (optional, foreign key)
└─ Contains:
   ├─ description
   ├─ amount
   ├─ type (income/expense)
   ├─ date
   ├─ paymentMethod
   └─ notes

Category
├─ Has many Transactions
├─ Has many Receipts (through Transaction)
└─ Contains:
   ├─ name (English)
   ├─ nameTh (Thai)
   ├─ type (income/expense)
   ├─ color
   └─ icon

Receipt
├─ Linked to Transaction (optional)
└─ Contains:
   ├─ filename
   ├─ filepath
   ├─ ocrStatus
   ├─ extractedData
   │  ├─ vendor
   │  ├─ total
   │  ├─ items
   │  └─ confidence
   └─ uploadedAt
```

## 📱 Page Navigation Map

```
App Router (index.js)
├─ / (DashboardPage)
│  └─ Shows: Dashboard with summary & charts
│
├─ /transactions (TransactionPage)
│  ├─ Shows: TransactionForm + TransactionList
│  └─ Allows: Add, view, delete transactions
│
├─ /receipts (ReceiptPage)
│  ├─ Shows: ReceiptUpload + Receipt List
│  └─ Allows: Upload, view, delete receipts
│
├─ /categories (CategoryPage)
│  ├─ Shows: Category Form + Category Lists
│  └─ Allows: Add, delete categories
│
└─ /reports (ReportPage)
   └─ Shows: Report summaries (currently Dashboard)
```

## 🔐 Environment Variables Required

```
FRONTEND (.env)
├─ REACT_APP_API_URL        API server URL

BACKEND (.env)
├─ MONGODB_URI              MongoDB connection
├─ PORT                     Server port
├─ NODE_ENV                 Environment mode
└─ JWT_SECRET               Secret for JWT tokens
```

## 💾 Files NOT Included (Create as Needed)

```
Optional additions:
├─ uploads/                 # Receipt file storage (auto-created)
├─ node_modules/            # Dependencies (auto-installed via npm)
├─ .git/                    # Version control (initialize with git init)
├─ .env.local               # Local overrides (gitignored)
└─ dist/                    # Built frontend (created on build)
```

---

**Navigation Tips:**
- 👉 Start with **QUICKSTART.md** for immediate setup
- 📖 Read **README.md** for project overview
- ⚙️ Check **CONFIG.md** for technical details
- 📁 Use this file to understand directory structure
