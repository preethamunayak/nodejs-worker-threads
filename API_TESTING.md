# API Testing Guide

This guide provides examples for testing all API endpoints.

## Base URL

```
http://localhost:3000
```

---

## 📋 User Management APIs

### 1. Get All Users

**GET** `/api/users`

```bash
curl http://localhost:3000/api/users
```

**Response:**

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2026-02-17T..."
    }
  ]
}
```

### 2. Get User by ID

**GET** `/api/users/:id`

```bash
curl http://localhost:3000/api/users/1
```

### 3. Create New User

**POST** `/api/users`

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com"
  }'
```

### 4. Update User

**PUT** `/api/users/:id`

```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "email": "john.updated@example.com"
  }'
```

### 5. Delete User

**DELETE** `/api/users/:id`

```bash
curl -X DELETE http://localhost:3000/api/users/1
```

### 6. Get User Statistics

**GET** `/api/users/stats`

```bash
curl http://localhost:3000/api/users/stats
```

---

## 📁 File Processing APIs (Worker Threads)

### 1. Upload and Process File

**POST** `/api/files/upload`

Supports: CSV, JSON, and TXT files (max 10MB)

**Upload CSV File:**

```bash
curl -X POST http://localhost:3000/api/files/upload \
  -F "file=@./test-files/sample-data.csv"
```

**Upload JSON File:**

```bash
curl -X POST http://localhost:3000/api/files/upload \
  -F "file=@./test-files/sample-data.json"
```

**Upload Text File:**

```bash
curl -X POST http://localhost:3000/api/files/upload \
  -F "file=@./test-files/sample-text.txt"
```

**Response:**

```json
{
  "success": true,
  "message": "File processed successfully",
  "data": {
    "jobId": "uuid-here",
    "result": {
      "success": true,
      "fileName": "sample-data.csv",
      "fileType": "csv",
      "recordCount": 10,
      "processedAt": "2026-02-17T...",
      "data": [...]
    }
  }
}
```

### 2. Get Job Status

**GET** `/api/files/jobs/:jobId`

```bash
curl http://localhost:3000/api/files/jobs/{jobId}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "status": "completed",
    "progress": 100,
    "createdAt": "2026-02-17T...",
    "completedAt": "2026-02-17T...",
    "result": {...}
  }
}
```

### 3. Get All Jobs

**GET** `/api/files/jobs`

```bash
curl http://localhost:3000/api/files/jobs
```

### 4. Clear Completed Jobs

**DELETE** `/api/files/jobs/completed`

```bash
curl -X DELETE http://localhost:3000/api/files/jobs/completed
```

---

## 🏥 Health Check

**GET** `/api/health`

```bash
curl http://localhost:3000/api/health
```

**Response:**

```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-02-17T..."
}
```

---

## 📊 Testing with PowerShell

If you're on Windows, use these PowerShell commands:

### Get All Users

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/users" -Method Get
```

### Create User

```powershell
$body = @{
    name = "Alice Johnson"
    email = "alice@example.com"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/users" -Method Post -Body $body -ContentType "application/json"
```

### Upload File

```powershell
$filePath = "d:\Learn\Javascript\Worker Threads\test-files\sample-data.csv"
$uri = "http://localhost:3000/api/files/upload"

$form = @{
    file = Get-Item -Path $filePath
}

Invoke-RestMethod -Uri $uri -Method Post -Form $form
```

---

## 🧪 VS Code REST Client

If you have the REST Client extension, create a file `api-test.http`:

```http
### Get All Users
GET http://localhost:3000/api/users

### Create User
POST http://localhost:3000/api/users
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com"
}

### Upload CSV File
POST http://localhost:3000/api/files/upload
Content-Type: multipart/form-data; boundary=----WebKitFormBoundary7MA4YWxkTrZu0gW

------WebKitFormBoundary7MA4YWxkTrZu0gW
Content-Disposition: form-data; name="file"; filename="sample-data.csv"
Content-Type: text/csv

< ./test-files/sample-data.csv
------WebKitFormBoundary7MA4YWxkTrZu0gW--
```

---

## 🔍 Common Response Codes

- **200 OK** - Success
- **201 Created** - Resource created
- **400 Bad Request** - Invalid input
- **404 Not Found** - Resource not found
- **409 Conflict** - Resource already exists
- **500 Internal Server Error** - Server error

---

## 💡 Tips

1. **File Processing**: Worker threads handle heavy file processing without blocking the main thread
2. **Job Tracking**: Save the `jobId` from upload response to check processing status
3. **Validation**: All requests are validated with proper error messages
4. **Logging**: Check `logs/` directory for detailed logs
5. **Sample Files**: Use provided sample files in `test-files/` directory
