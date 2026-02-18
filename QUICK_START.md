# 🚀 Express Worker Threads - Quick Start Guide

## Project Created Successfully! ✅

Your Node.js Express application with 3-tier architecture and worker threads is ready!

---

## 📁 Project Structure

```
d:\Learn\Javascript\Worker Threads\
├── src/
│   ├── controllers/          # HTTP request handlers
│   │   ├── userController.js
│   │   └── fileController.js
│   ├── services/             # Business logic
│   │   ├── userService.js
│   │   └── fileService.js
│   ├── repositories/         # Data access
│   │   └── userRepository.js
│   ├── workers/              # Worker threads
│   │   ├── fileProcessor.worker.js
│   │   └── workerManager.js
│   ├── routes/               # API routes
│   │   ├── index.js
│   │   ├── userRoutes.js
│   │   └── fileRoutes.js
│   ├── middleware/           # Custom middleware
│   │   ├── errorHandler.js
│   │   ├── requestLogger.js
│   │   └── validators.js
│   ├── models/               # Data models
│   │   └── User.js
│   ├── config/               # Configuration
│   │   └── app.config.js
│   ├── utils/                # Utilities
│   │   ├── logger.js
│   │   └── errors.js
│   └── server.js             # Main server file
├── test-files/               # Sample test files
│   ├── sample-data.csv
│   ├── sample-data.json
│   └── sample-text.txt
├── uploads/                  # Temporary uploads
├── logs/                     # Application logs
├── package.json
├── .env
├── .gitignore
├── README.md
├── API_TESTING.md
└── ARCHITECTURE.md
```

---

## ⚡ Quick Commands

### Start Server

```bash
npm start          # Production mode
npm run dev        # Development mode with nodemon
```

### Server is Running! 🟢

**URL:** http://localhost:3000

---

## 🎯 Available API Endpoints

### Users API (CRUD)

- `GET    /api/users` - Get all users
- `GET    /api/users/:id` - Get user by ID
- `POST   /api/users` - Create user
- `PUT    /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `GET    /api/users/stats` - Get user statistics

### File Processing API (Worker Threads)

- `POST   /api/files/upload` - Upload & process file
- `GET    /api/files/jobs/:jobId` - Get job status
- `GET    /api/files/jobs` - Get all jobs
- `DELETE /api/files/jobs/completed` - Clear completed jobs

### Health Check

- `GET /api/health` - Server health status

---

## 🧪 Quick Test Examples

### Test User API (PowerShell)

```powershell
# Get all users
Invoke-RestMethod -Uri "http://localhost:3000/api/users"

# Create a user
$body = @{name="Test User"; email="test@example.com"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/api/users" -Method Post -Body $body -ContentType "application/json"
```

### Test File Processing (PowerShell)

```powershell
# Upload and process CSV file
$form = @{file = Get-Item "d:\Learn\Javascript\Worker Threads\test-files\sample-data.csv"}
Invoke-RestMethod -Uri "http://localhost:3000/api/files/upload" -Method Post -Form $form
```

### Using cURL

```bash
# Get users
curl http://localhost:3000/api/users

# Create user
curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d "{\"name\":\"John\",\"email\":\"john@test.com\"}"

# Upload file
curl -X POST http://localhost:3000/api/files/upload -F "file=@./test-files/sample-data.csv"
```

---

## 🏗️ Architecture Overview

### 3-Tier Architecture

**Tier 1: Presentation Layer (Controllers & Routes)**

- Handles HTTP requests and responses
- Input validation
- Delegates to services

**Tier 2: Business Logic Layer (Services)**

- Core business logic
- Orchestrates operations
- Manages worker threads for heavy tasks

**Tier 3: Data Access Layer (Repositories)**

- Database operations
- CRUD operations
- Data persistence

### Worker Threads

- Handle CPU-intensive file processing
- Non-blocking execution
- Support for CSV, JSON, and text files
- Progress tracking and job management

---

## 📚 Documentation

1. **README.md** - Overview and installation
2. **ARCHITECTURE.md** - Detailed architecture explanation
3. **API_TESTING.md** - Complete API testing guide
4. **test-files/README.md** - Sample files for testing

---

## 🔑 Key Features

✅ **RESTful API** - Clean REST endpoints  
✅ **3-Tier Architecture** - Separation of concerns  
✅ **Worker Threads** - Non-blocking heavy processing  
✅ **File Processing** - CSV, JSON, TXT support  
✅ **Error Handling** - Comprehensive error management  
✅ **Request Logging** - Morgan + custom logger  
✅ **Validation** - Input validation middleware  
✅ **Security** - Helmet & CORS configured  
✅ **CRUD Operations** - Complete user management  
✅ **Job Tracking** - Monitor file processing status

---

## 🛠️ Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Worker Threads:** Node.js built-in
- **File Upload:** Multer
- **Security:** Helmet, CORS
- **Logging:** Morgan, Custom Logger
- **Utilities:** UUID, dotenv

---

## 📝 Sample Test Data Provided

1. **sample-data.csv** - 10 user records with CSV format
2. **sample-data.json** - Product catalog in JSON format
3. **sample-text.txt** - Article for text analysis

---

## 🎓 Learning Points

### This project demonstrates:

1. **Clean Architecture** - Proper separation of layers
2. **Worker Threads** - CPU-intensive task handling
3. **Async Operations** - Promise-based workflows
4. **Error Handling** - Custom error classes
5. **Middleware Chain** - Express middleware pattern
6. **File Upload** - Multer configuration
7. **Logging Strategy** - Multi-level logging
8. **REST Best Practices** - Proper HTTP methods and status codes

---

## 🚀 Next Steps

### To Extend This Project:

1. **Add Database**
   - Replace in-memory storage with MongoDB/PostgreSQL
   - Update repositories to use database queries

2. **Add Authentication**
   - JWT tokens
   - User login/register endpoints
   - Protected routes

3. **Add More Worker Tasks**
   - Image processing
   - PDF generation
   - Data analytics

4. **Add Testing**
   - Unit tests (Jest)
   - Integration tests
   - API tests

5. **Add Caching**
   - Redis for caching
   - Response optimization

6. **Add Documentation**
   - Swagger/OpenAPI
   - API documentation UI

---

## 📞 Common Issues & Solutions

### Port Already in Use

```bash
# Change port in .env file
PORT=3001
```

### File Upload Fails

- Check file size (max 10MB)
- Verify file type (CSV, JSON, TXT only)
- Ensure uploads/ directory exists

### Worker Thread Errors

- Check file path is correct
- Verify file content is valid
- Check logs/ directory for error details

---

## 📊 Monitoring

### Check Logs

```bash
# View error logs
cat logs/error.log

# View info logs
cat logs/info.log
```

### Monitor Jobs

```bash
# Get all processing jobs
curl http://localhost:3000/api/files/jobs

# Check specific job
curl http://localhost:3000/api/files/jobs/{jobId}
```

---

## 🎉 Success!

Your server is running at: **http://localhost:3000**

Try the health check:

```bash
curl http://localhost:3000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-02-17T..."
}
```

---

## 📖 Documentation Files

- 📘 **README.md** - Project overview
- 🏛️ **ARCHITECTURE.md** - Architecture deep dive
- 🧪 **API_TESTING.md** - API testing guide
- ⚡ **QUICK_START.md** - This file!

---

## 💡 Tips

1. Use **nodemon** for development: `npm run dev`
2. Test with **sample files** in `test-files/` directory
3. Check **logs/** for debugging
4. Use **Postman** or **Thunder Client** for easier testing
5. Read **ARCHITECTURE.md** to understand the design

---

**Happy Coding! 🚀**

For questions or issues, refer to the documentation files or check the logs directory.
