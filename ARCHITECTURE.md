# 3-Tier Architecture Documentation

## Overview

This project implements a **3-tier architecture** pattern, separating concerns into three distinct layers. This architecture promotes maintainability, scalability, and testability.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT (HTTP Requests)                   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  PRESENTATION LAYER                          │
│  ┌────────────────────────────────────────────────────┐     │
│  │              Routes (API Endpoints)                 │     │
│  │  - userRoutes.js                                    │     │
│  │  - fileRoutes.js                                    │     │
│  └────────────────────────────────────────────────────┘     │
│                              │                               │
│                              ▼                               │
│  ┌────────────────────────────────────────────────────┐     │
│  │           Controllers (Request Handlers)            │     │
│  │  - userController.js                                │     │
│  │  - fileController.js                                │     │
│  │  • Validate requests                                │     │
│  │  • Handle HTTP response                             │     │
│  │  • Delegate to services                             │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   BUSINESS LOGIC LAYER                       │
│  ┌────────────────────────────────────────────────────┐     │
│  │           Services (Business Logic)                 │     │
│  │  - userService.js                                   │     │
│  │  - fileService.js                                   │     │
│  │  • Core business logic                              │     │
│  │  • Data transformation                              │     │
│  │  • Orchestrate operations                           │     │
│  │  • Manage worker threads                            │     │
│  └────────────────────────────────────────────────────┘     │
│                              │                               │
│                              ▼                               │
│  ┌────────────────────────────────────────────────────┐     │
│  │          Worker Threads (Heavy Tasks)               │     │
│  │  - fileProcessor.worker.js                          │     │
│  │  - workerManager.js                                 │     │
│  │  • CPU-intensive operations                         │     │
│  │  • File processing (CSV/JSON/TXT)                   │     │
│  │  • Async background jobs                            │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATA ACCESS LAYER                         │
│  ┌────────────────────────────────────────────────────┐     │
│  │        Repositories (Data Operations)               │     │
│  │  - userRepository.js                                │     │
│  │  • CRUD operations                                  │     │
│  │  • Data persistence                                 │     │
│  │  • Database queries                                 │     │
│  └────────────────────────────────────────────────────┘     │
│                              │                               │
│                              ▼                               │
│  ┌────────────────────────────────────────────────────┐     │
│  │              Models (Data Structure)                │     │
│  │  - User.js                                          │     │
│  │  • Data schemas                                     │     │
│  │  • Entity definitions                               │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              DATABASE / DATA STORE                           │
│  (Currently: In-Memory - Can be replaced with DB)           │
└─────────────────────────────────────────────────────────────┘
```

---

## Request Flow

### Example: GET /api/users

```
1. Client sends HTTP GET request
   ↓
2. Express Router receives request
   ↓
3. Middleware chain executes:
   - requestLogger (logs request)
   - CORS, helmet, body-parser
   ↓
4. Route matches → /api/users
   ↓
5. Controller.getAllUsers() called
   - Receives req, res, next
   - Minimal logic
   ↓
6. Service.getAllUsers() called
   - Contains business logic
   - May apply filters, transformations
   ↓
7. Repository.findAll() called
   - Executes database query
   - Returns raw data
   ↓
8. Data flows back up:
   Repository → Service → Controller
   ↓
9. Controller sends HTTP response
   {success: true, data: [...]}
   ↓
10. Response middleware:
    - requestLogger (logs response)
    ↓
11. Client receives response
```

### Example: POST /api/files/upload (with Worker Thread)

```
1. Client uploads file
   ↓
2. Multer middleware intercepts
   - Saves file to uploads/
   - Validates file type
   ↓
3. fileController.uploadAndProcess()
   ↓
4. fileService.processFileWithWorker()
   - Creates worker thread
   - Passes file path to worker
   ↓
5. Worker Thread (fileProcessor.worker.js)
   - Runs in separate thread
   - Processes file (CPU-intensive)
   - Sends progress updates
   ↓
6. WorkerManager tracks job
   - Stores job status
   - Monitors progress
   ↓
7. Worker completes
   - Sends result back
   - Job status updated
   ↓
8. Controller sends response
   - Returns jobId
   - Client can poll status
```

---

## Layer Responsibilities

### 1️⃣ Presentation Layer (Controllers & Routes)

**Purpose:** Handle HTTP communication

**Responsibilities:**

- Receive HTTP requests
- Validate input data
- Extract request parameters
- Call appropriate service methods
- Format HTTP responses
- Handle errors gracefully

**What it DOESN'T do:**

- ❌ Business logic
- ❌ Direct database access
- ❌ Complex data transformations

**Files:**

- `src/controllers/` - Request handlers
- `src/routes/` - API route definitions
- `src/middleware/` - Request/response middleware

---

### 2️⃣ Business Logic Layer (Services)

**Purpose:** Implement core application logic

**Responsibilities:**

- Execute business rules
- Orchestrate operations
- Transform and process data
- Manage worker threads
- Coordinate between repositories
- Handle complex workflows

**What it DOESN'T do:**

- ❌ HTTP request handling
- ❌ Direct database queries (delegates to repositories)
- ❌ Response formatting

**Files:**

- `src/services/` - Business logic
- `src/workers/` - Background processing

---

### 3️⃣ Data Access Layer (Repositories & Models)

**Purpose:** Manage data persistence

**Responsibilities:**

- CRUD operations
- Database queries
- Data validation at storage level
- Entity creation
- Data retrieval optimization

**What it DOESN'T do:**

- ❌ Business logic
- ❌ HTTP handling
- ❌ Complex transformations

**Files:**

- `src/repositories/` - Data access
- `src/models/` - Data structures

---

## Worker Threads Architecture

### Why Worker Threads?

Node.js is single-threaded. CPU-intensive operations block the event loop, making the server unresponsive. Worker threads solve this by:

- Running heavy tasks in parallel
- Keeping main thread responsive
- Processing large files efficiently
- Handling multiple jobs simultaneously

### Worker Thread Flow

```
Main Thread                    Worker Thread
    │                              │
    ├─── Create Worker ────────────►
    │                              │
    │                         [Processing]
    │                              │
    │◄─── Progress Update ─────────┤
    │    (status: 'processing')    │
    │                              │
    │                         [More Work]
    │                              │
    │◄─── Progress Update ─────────┤
    │    (progress: 50%)           │
    │                              │
    │                         [Complete]
    │                              │
    │◄─── Result ──────────────────┤
    │    (status: 'completed')     │
    │                              │
    └─── Response to Client        │
```

### Worker Manager Features

1. **Job Tracking**: Assigns unique ID to each job
2. **Status Monitoring**: Tracks job progress (pending → processing → completed)
3. **Error Handling**: Catches and reports worker errors
4. **Job History**: Maintains completed job records
5. **Cleanup**: Can clear old completed jobs

---

## Middleware Stack

```
Request
   │
   ├─ helmet           (Security headers)
   ├─ cors             (Cross-origin requests)
   ├─ express.json     (Parse JSON body)
   ├─ morgan           (HTTP logger)
   ├─ requestLogger    (Custom logging)
   │
   ├─ Routes           (Match endpoint)
   │   │
   │   ├─ Validators   (Input validation)
   │   └─ Controller   (Handle request)
   │
   └─ errorHandler     (Catch errors)
       │
       └─ Response
```

---

## Benefits of This Architecture

### 🎯 Separation of Concerns

Each layer has a clear, single responsibility

### 🔧 Maintainability

Easy to locate and modify code

### 🧪 Testability

Each layer can be tested independently

### 📈 Scalability

Layers can be scaled independently

### 🔄 Reusability

Services and repositories can be used by multiple controllers

### 🛡️ Security

Validation at multiple levels

### ⚡ Performance

Worker threads handle heavy tasks without blocking

---

## File Processing with Workers

### Supported File Types

1. **CSV Files**
   - Parses into structured objects
   - Returns record count and data

2. **JSON Files**
   - Validates JSON structure
   - Deep clones and processes

3. **Text Files**
   - Word frequency analysis
   - Character/word/line counts
   - Top 10 most frequent words

### Processing Flow

```javascript
// 1. Upload file via API
POST /api/files/upload

// 2. Server saves file temporarily
uploads/file-1234567890.csv

// 3. Worker thread created
Worker processes file in background

// 4. Main thread remains responsive
Server can handle other requests

// 5. Worker sends progress
Status updates via postMessage()

// 6. Processing complete
Worker sends result

// 7. File cleanup
Temporary file deleted

// 8. Response to client
Returns jobId and result
```

---

## Extension Points

### Adding New Entities

1. Create model in `src/models/`
2. Create repository in `src/repositories/`
3. Create service in `src/services/`
4. Create controller in `src/controllers/`
5. Create routes in `src/routes/`
6. Register routes in `src/routes/index.js`

### Adding New Worker Tasks

1. Create worker file in `src/workers/`
2. Implement processing logic
3. Use WorkerManager to execute
4. Track job status

### Adding Database

Replace in-memory storage in repositories with:

- MongoDB (Mongoose)
- PostgreSQL (Sequelize/TypeORM)
- MySQL (Sequelize)
- Any other database

---

## Error Handling

### Custom Error Classes

```javascript
- ApiError          (Base error)
- ValidationError   (400 - Bad input)
- NotFoundError     (404 - Resource not found)
- ConflictError     (409 - Duplicate)
- UnauthorizedError (401 - Auth failed)
- ForbiddenError    (403 - No permission)
```

### Error Flow

```
Error occurs anywhere
    ↓
throw new ValidationError()
    ↓
Express catches error
    ↓
errorHandler middleware
    ↓
Log error
    ↓
Format response
    ↓
Send to client
```

---

## Logging

### Logger Features

- Logs to console (development)
- Logs to files (all environments)
- Structured JSON logs
- Multiple log levels (info, error, warn, debug)

### Log Files

```
logs/
  ├─ info.log    (General information)
  ├─ error.log   (Errors and exceptions)
  ├─ warn.log    (Warnings)
  └─ debug.log   (Debug information)
```

---

## Summary

This 3-tier architecture with worker threads provides:

✅ Clean separation of concerns  
✅ Easy to maintain and extend  
✅ Testable components  
✅ Scalable design  
✅ Non-blocking file processing  
✅ Comprehensive error handling  
✅ Production-ready logging  
✅ Security best practices

Perfect foundation for building robust APIs! 🚀
