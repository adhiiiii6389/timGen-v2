# 🎓 TimGen Backend API

> **Complete Express.js REST API with Firebase Admin SDK for college timetable management**

[![Node.js](https://img.shields.io/badge/Node.js-22.x-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-blue.svg)](https://expressjs.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Admin_SDK-orange.svg)](https://firebase.google.com/)
[![Status](https://img.shields.io/badge/Status-Production_Ready-success.svg)]()

---

## 📋 Table of Contents
- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Firebase Setup](#-firebase-setup)
- [API Endpoints](#-api-endpoints)
- [Testing](#-testing-the-api)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)

---

## 🌟 Overview

TimGen Backend is a professional-grade Express.js server that provides RESTful APIs for managing college timetables. It integrates Firebase Admin SDK for authentication, Firestore for data storage, and implements complete CRUD operations with role-based access control.

### Key Highlights
- ✅ **7 CRUD Operations** - Complete timetable management
- ✅ **Firebase Integration** - Admin SDK with Firestore database
- ✅ **Role-Based Access** - Admin authentication for protected routes
- ✅ **Auto Day Detection** - Get today's timetable automatically
- ✅ **CORS Enabled** - Ready for React frontend integration
- ✅ **Production Ready** - Comprehensive error handling & logging
- ✅ **MVC Architecture** - Clean, maintainable codebase

---

## ✨ Features

### Core Functionality
- 📅 **Dynamic Timetable Management** - Create, read, update, delete timetables
- 🔍 **Smart Filtering** - Get timetables by section, day, or auto-detect today
- 🔐 **Secure Authentication** - Firebase token verification
- 👥 **Role Management** - Admin-only operations
- 📊 **Database Seeding** - Pre-populated sample data
- 🧪 **Built-in Testing** - Interactive test.html interface

### Technical Features
- ⚡ **Auto-restart** - Nodemon for development
- 📝 **Request Logging** - Track all API calls
- 🛡️ **Error Handling** - Comprehensive error management
- 🌐 **CORS Support** - Multiple origin support including file:// protocol
- 📦 **Environment Config** - Secure credential management

---

## 🛠 Tech Stack

### Production Dependencies
```json
{
  "express": "^5.1.0",         // Fast, unopinionated web framework
  "cors": "^2.8.5",            // Cross-Origin Resource Sharing
  "dotenv": "^17.2.3",         // Environment variable loader
  "firebase-admin": "^13.5.0"  // Firebase Admin SDK (Auth + Firestore)
}
```

### Development Dependencies
```json
{
  "nodemon": "^3.1.10"  // Auto-restart server on file changes
}
```

### System Requirements
- **Node.js**: v22.x or higher
- **npm**: v10.x or higher
- **Firebase Project**: With Firestore enabled
- **Operating System**: Windows, macOS, or Linux

---

## 📁 Project Structure

```
timgen2-backend/
│
├── config/
│   └── firebaseAdmin.js         # Firebase Admin SDK initialization
│                                 # Functions: initializeFirebase(), getFirestore(),
│                                 #           getAuth(), verifyToken()
│
├── controllers/
│   └── timetableController.js   # Business logic for all CRUD operations
│                                 # 7 functions: create, getAll, getBySection,
│                                 #             getByDay, getToday, update, delete
│
├── middleware/
│   └── auth.js                  # Authentication middleware
│                                 # Functions: authenticateUser, requireAdmin
│
├── routes/
│   └── timetable.js             # API route definitions (MVC pattern)
│                                 # 7 endpoints (4 public, 3 protected)
│
├── .env                         # Environment variables (NEVER commit!)
├── .gitignore                   # Git ignore rules
├── server.js                    # Main entry point (Express app setup)
├── seedDatabase.js              # Database seeding script
├── test.html                    # Interactive API testing interface
├── package.json                 # Dependencies and npm scripts
└── README.md                    # This file
```

### Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                  React Frontend                         │
│            (http://localhost:3001)                      │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ HTTP Requests (fetch/axios)
                     │
                     ↓
┌─────────────────────────────────────────────────────────┐
│                Express.js Backend                       │
│            (http://localhost:5000)                      │
├─────────────────────────────────────────────────────────┤
│  📍 server.js (Entry Point)                             │
│       ↓                                                  │
│  🛣️  routes/timetable.js (Routing)                     │
│       ↓                                                  │
│  🛡️  middleware/auth.js (Authentication)               │
│       ↓                                                  │
│  🎮 controllers/timetableController.js (Logic)          │
│       ↓                                                  │
│  🔧 config/firebaseAdmin.js (Database Access)           │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ Firebase Admin SDK
                     │
                     ↓
┌─────────────────────────────────────────────────────────┐
│              Firestore Database                         │
│           (Firebase Cloud Console)                      │
│                                                          │
│  Collection: timetables                                 │
│  Documents: { section, monday-friday, timestamps }      │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd timgen2-backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Firebase Configuration
FIREBASE_PROJECT_ID=timgen2
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@timgen2.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYourPrivateKeyHere\n-----END PRIVATE KEY-----\n"

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3001
```

### 3. Start the Server

**Development mode** (with auto-restart):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

### 4. Seed Sample Data (Optional)
```bash
npm run seed
```

This will populate Firestore with 3 complete timetables (90 classes total).

### 5. Test the API

**Option A**: Open `test.html` in your browser (double-click the file)

**Option B**: Visit http://localhost:5000/api/timetable in your browser

**Option C**: Use PowerShell:
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/health"
```

---

## 🔥 Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add Project"** or select existing project
3. Follow the setup wizard

### Step 2: Enable Firestore Database

1. In Firebase Console, click **Firestore Database** in sidebar
2. Click **"Create Database"**
3. Choose **"Start in test mode"** (for development)
4. Select your region
5. Click **"Enable"**

### Step 3: Get Service Account Credentials

1. Click ⚙️ (gear icon) → **Project Settings**
2. Go to **"Service Accounts"** tab
3. Click **"Generate New Private Key"**
4. Click **"Generate Key"** in the confirmation dialog
5. Save the downloaded JSON file (e.g., `timgen2-firebase-adminsdk-xxxxx.json`)

### Step 4: Extract Credentials

Open the downloaded JSON file. Copy these values to your `.env` file:

```json
{
  "type": "service_account",
  "project_id": "timgen2",                          ← FIREBASE_PROJECT_ID
  "private_key": "-----BEGIN PRIVATE KEY-----...",  ← FIREBASE_PRIVATE_KEY
  "client_email": "firebase-adminsdk-...@timgen2.iam.gserviceaccount.com"  ← FIREBASE_CLIENT_EMAIL
}
```

**Important Notes**:
- Keep the entire `private_key` on ONE line with `\n` escape characters
- Don't remove the quotes around the private key in `.env`
- Never commit `.env` file to version control (it's in `.gitignore`)

### Step 5: Verify Connection

Start the server. You should see:

```
✅ Firebase Admin initialized successfully
📁 Project ID: timgen2
🔥 Firebase: Connected
```

---

## 📝 API Endpoints

### Base URL
```
http://localhost:5000
```

### Server Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Server status & available routes |
| GET | `/api/health` | Health check |

### Timetable Routes

#### 🌐 Public Endpoints (No Authentication)

| Method | Endpoint | Description | Example |
|--------|----------|-------------|---------|
| GET | `/api/timetable` | Get all timetables | `GET /api/timetable` |
| GET | `/api/timetable/section/:section` | Get specific section | `GET /api/timetable/section/sectionA` |
| GET | `/api/timetable/section/:section/day/:day` | Get specific day schedule | `GET /api/timetable/section/sectionA/day/monday` |
| GET | `/api/timetable/today/:section` | Get today's schedule (auto-detects) | `GET /api/timetable/today/sectionA` |

#### 🔐 Protected Endpoints (Admin Only)

| Method | Endpoint | Description | Authentication |
|--------|----------|-------------|----------------|
| POST | `/api/timetable` | Create new timetable | Bearer Token + Admin |
| PUT | `/api/timetable/:id` | Update existing timetable | Bearer Token + Admin |
| DELETE | `/api/timetable/:id` | Delete timetable | Bearer Token + Admin |

---

## 🔍 API Request/Response Examples

### Example 1: Get All Timetables

**Request:**
```http
GET http://localhost:5000/api/timetable
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "wfZe3wzGjSEHsucYjj0k",
      "section": "sectionA",
      "monday": {
        "09:00 AM": {
          "subject": "Data Structures",
          "faculty": "Dr. Rajesh Kumar",
          "room": "CS-301",
          "type": "Lecture"
        },
        "10:00 AM": { ... }
      },
      "tuesday": { ... },
      "createdAt": "2025-10-02T09:28:42.075Z",
      "createdBy": "seed-script"
    },
    { ... more timetables ... }
  ]
}
```

### Example 2: Get Today's Timetable

**Request:**
```http
GET http://localhost:5000/api/timetable/today/sectionA
```

**Response:**
```json
{
  "success": true,
  "section": "sectionA",
  "day": "wednesday",
  "dayName": "Wednesday",
  "date": "2025-10-02",
  "data": {
    "09:00 AM": {
      "subject": "Database Management",
      "faculty": "Dr. Priya Verma",
      "room": "LAB-1",
      "type": "Lab"
    },
    "10:00 AM": {
      "subject": "Computer Networks",
      "faculty": "Prof. Suresh Reddy",
      "room": "CS-303",
      "type": "Lecture"
    },
    "11:00 AM": "BREAK",
    "12:00 PM": { ... },
    "01:00 PM": "LUNCH",
    "02:00 PM": { ... },
    "03:00 PM": { ... }
  }
}
```

### Example 3: Create New Timetable (Protected)

**Request:**
```http
POST http://localhost:5000/api/timetable
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "section": "sectionD",
  "monday": {
    "09:00 AM": {
      "subject": "Mathematics",
      "faculty": "Dr. John Doe",
      "room": "CS-101",
      "type": "Lecture"
    }
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Timetable created successfully",
  "data": {
    "id": "abc123xyz",
    "section": "sectionD",
    "monday": { ... },
    "createdAt": "2025-10-02T10:35:00.000Z",
    "createdBy": "user_uid_here",
    "updatedAt": "2025-10-02T10:35:00.000Z"
  }
}
```

### Example 4: Error Response

**Request:**
```http
GET http://localhost:5000/api/timetable/section/invalidSection
```

**Response:**
```json
{
  "success": false,
  "error": "Not Found",
  "message": "No timetable found for section: invalidSection"
}
```

---

## 🧪 Testing the API

### Method 1: Interactive test.html (Easiest) ⭐

1. **Start the server**: `npm run dev`
2. **Open test.html**: Double-click the file or open in browser
3. **Test endpoints**: Click buttons to test all API endpoints

**Features**:
- ✨ Beautiful UI with syntax highlighting
- 🎯 One-click testing for all endpoints
- 📊 Real-time response display
- 🚦 Live server status indicator
- 📱 Mobile-friendly design

### Method 2: PowerShell Commands ⚡

```powershell
# Get all timetables
Invoke-RestMethod -Uri "http://localhost:5000/api/timetable" | ConvertTo-Json -Depth 10

# Get specific section
Invoke-RestMethod -Uri "http://localhost:5000/api/timetable/section/sectionA" | ConvertTo-Json -Depth 5

# Get today's timetable
Invoke-RestMethod -Uri "http://localhost:5000/api/timetable/today/sectionA" | ConvertTo-Json -Depth 5

# Get specific day
Invoke-RestMethod -Uri "http://localhost:5000/api/timetable/section/sectionA/day/monday" | ConvertTo-Json -Depth 5

# Health check
Invoke-RestMethod -Uri "http://localhost:5000/api/health" | ConvertTo-Json
```

### Method 3: cURL Commands 🔧

```bash
# Get all timetables
curl http://localhost:5000/api/timetable

# Get section A
curl http://localhost:5000/api/timetable/section/sectionA

# Get today's schedule
curl http://localhost:5000/api/timetable/today/sectionA

# Health check
curl http://localhost:5000/api/health
```

### Method 4: Direct Browser 🌐

Simply open these URLs in your browser:
- http://localhost:5000/
- http://localhost:5000/api/health
- http://localhost:5000/api/timetable
- http://localhost:5000/api/timetable/section/sectionA

### Method 5: JavaScript Fetch API 📱

```javascript
// Get today's timetable
async function fetchTodayTimetable(section) {
  try {
    const response = await fetch(`http://localhost:5000/api/timetable/today/${section}`);
    const data = await response.json();
    
    if (data.success) {
      console.log("Today's timetable:", data.data);
      return data.data;
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

// Usage
fetchTodayTimetable('sectionA');
```

---

## 🔐 Authentication

### Protected Routes Setup

Protected routes require a Firebase authentication token:

```javascript
// In your React app
import { getAuth } from 'firebase/auth';

const auth = getAuth();
const user = auth.currentUser;

if (user) {
  const token = await user.getIdToken();
  
  const response = await fetch('http://localhost:5000/api/timetable', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(timetableData)
  });
}
```

### Middleware Chain

```javascript
// Public route (no authentication)
router.get('/api/timetable', getAllTimetables);

// Protected route (authenticated users only)
router.post('/api/timetable', authenticateUser, createTimetable);

// Admin route (admin users only)
router.delete('/api/timetable/:id', authenticateUser, requireAdmin, deleteTimetable);
```

---

## 🤝 Connecting React Frontend

### Update Your React App

Replace static data imports with API calls:

```javascript
import { useState, useEffect } from 'react';

function App() {
  const [currentSection, setCurrentSection] = useState('sectionA');
  const [timetable, setTimetable] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodayTimetable();
  }, [currentSection]);

  const fetchTodayTimetable = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:5000/api/timetable/today/${currentSection}`
      );
      const data = await response.json();
      
      if (data.success) {
        setTimetable(data.data);
      }
    } catch (error) {
      console.error('Error fetching timetable:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="App">
      <h1>Today's Timetable - {currentSection}</h1>
      {/* Render timetable */}
    </div>
  );
}
```

### CORS Configuration

The backend is already configured to accept requests from:
- `http://localhost:3000`
- `http://localhost:3001`
- `http://localhost:5500`
- `file://` (for test.html)

To add more origins, update `server.js`:

```javascript
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:3001',
      'https://your-production-domain.com'
    ];
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
```

---

## 📦 NPM Scripts

```json
{
  "scripts": {
    "start": "node server.js",           // Start server (production)
    "dev": "nodemon server.js",          // Start with auto-restart (development)
    "seed": "node seedDatabase.js"       // Seed database with sample data
  }
}
```

**Usage:**
```bash
npm start      # Production mode
npm run dev    # Development mode with nodemon
npm run seed   # Populate database
```

---

## 🚢 Deployment

### Environment Variables for Production

Update your `.env` for production:

```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-production-frontend.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-service-account-email
FIREBASE_PRIVATE_KEY="your-private-key"
```

### Deploy to Railway/Render/Heroku

1. **Commit your code** (without `.env`)
2. **Set environment variables** in hosting platform dashboard
3. **Deploy** using Git push or CLI

### Security Checklist
- ✅ `.env` is in `.gitignore`
- ✅ Environment variables set on hosting platform
- ✅ Firebase security rules configured
- ✅ CORS limited to production domains only
- ✅ Rate limiting added (optional)

---

## 🐛 Troubleshooting

### Issue: "Firebase initialization error"

**Cause**: Missing or incorrect Firebase credentials

**Solution**:
1. Check if `.env` file exists in root directory
2. Verify `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` are set
3. Ensure `FIREBASE_PRIVATE_KEY` includes `\n` characters and is wrapped in quotes
4. Restart the server after updating `.env`

### Issue: "CORS policy blocked"

**Cause**: Request origin not allowed

**Solution**:
1. Check `FRONTEND_URL` in `.env` matches your React app URL
2. Update `server.js` CORS configuration to include your origin
3. For local files, CORS is already configured to allow `file://`

### Issue: "Cannot connect to server"

**Cause**: Server not running

**Solution**:
```bash
cd timgen2-backend
npm run dev
```

Check terminal for any error messages.

### Issue: "Module not found"

**Cause**: Dependencies not installed

**Solution**:
```bash
npm install
```

### Issue: "Port 5000 already in use"

**Cause**: Another application using port 5000

**Solution**:

**Option A**: Stop the other application

**Option B**: Change port in `.env`:
```env
PORT=5001
```

**Option C**: Kill process using port 5000:
```powershell
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### Issue: "Authentication failed"

**Cause**: Invalid or missing Firebase token

**Solution**:
1. Ensure user is logged in
2. Get fresh ID token from Firebase Auth
3. Include token in Authorization header: `Bearer <token>`
4. Check token hasn't expired (tokens expire after 1 hour)

### Issue: "Timetable not found"

**Cause**: No data in database

**Solution**:
```bash
npm run seed
```

This will populate the database with sample data.

---

## 📚 Code Structure Explained

### server.js - Main Entry Point
- Initializes Express app
- Configures middleware (CORS, JSON parser, logger)
- Mounts routes
- Starts server on specified port

### config/firebaseAdmin.js - Firebase Configuration
- `initializeFirebase()` - Initialize Firebase Admin SDK
- `getFirestore()` - Get Firestore database instance
- `getAuth()` - Get Firebase Auth instance
- `verifyToken()` - Verify Firebase ID tokens
- `createUserWithRole()` - Create users with custom claims

### controllers/timetableController.js - Business Logic
- `createTimetable` - Create new timetable with validation
- `getAllTimetables` - Retrieve all timetables from database
- `getTimetableBySection` - Get timetable for specific section
- `getTimetableByDay` - Get specific day's schedule
- `getTodayTimetable` - Auto-detect current day and return schedule
- `updateTimetable` - Update existing timetable
- `deleteTimetable` - Delete timetable by ID

### middleware/auth.js - Authentication
- `authenticateUser` - Verify Firebase token, attach user to request
- `requireAdmin` - Check if user has admin role

### routes/timetable.js - API Endpoints
- Defines all HTTP routes
- Applies middleware (authentication)
- Calls controller functions
- Clean MVC pattern

---

## 📖 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [REST API Design](https://restfulapi.net/)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

## 🎯 Next Steps

### For Development
1. ✅ Install dependencies
2. ✅ Configure Firebase credentials
3. ✅ Start server and test endpoints
4. ✅ Seed database with sample data
5. ⏳ Connect React frontend
6. ⏳ Implement user authentication in React
7. ⏳ Build admin panel for CRUD operations

### For Production
1. ⏳ Configure production environment variables
2. ⏳ Set up Firebase security rules
3. ⏳ Add rate limiting
4. ⏳ Implement logging (Winston/Morgan)
5. ⏳ Deploy to cloud hosting
6. ⏳ Set up CI/CD pipeline
7. ⏳ Configure custom domain

---

## 👨‍💻 Development Team

**Project**: TimGen - College Timetable Management System  
**Backend**: Express.js + Firebase Admin SDK  
**Version**: 1.0.0  
**Status**: Production Ready ✅  
**Last Updated**: October 2, 2025

---

## 📄 License

This project is part of the TimGen application suite.

---

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the console logs for error messages
3. Verify Firebase credentials in `.env`
4. Ensure all dependencies are installed (`npm install`)
5. Check if server is running on correct port

---

## ✅ Checklist

### Initial Setup
- [ ] Node.js v22+ installed
- [ ] Firebase project created
- [ ] Firestore database enabled
- [ ] Service account key downloaded
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file configured
- [ ] Server starts successfully (`npm run dev`)

### Testing
- [ ] Health check returns 200 OK
- [ ] Get all timetables works
- [ ] Get by section works
- [ ] Get today's timetable works
- [ ] `test.html` displays API responses

### Production
- [ ] Environment variables set on hosting platform
- [ ] CORS configured for production domain
- [ ] Firebase security rules configured
- [ ] `.env` not committed to repository
- [ ] Server deployed and accessible

---

**🎉 Congratulations! Your TimGen Backend is ready to use!**

Start the server with `npm run dev` and visit http://localhost:5000 to see your API in action!

