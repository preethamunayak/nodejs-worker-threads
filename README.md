# Express Worker Threads Application

A Node.js Express application with 3-tier architecture and worker threads for heavy task processing.

## Architecture

This project follows a 3-tier architecture pattern:

### Presentation Layer (Controllers)

- Handles HTTP requests and responses
- Validates input data
- Delegates business logic to services

### Business Logic Layer (Services)

- Contains core business logic
- Orchestrates operations
- Manages worker threads for heavy tasks

### Data Access Layer (Repositories)

- Handles data persistence
- Database operations
- Data retrieval and storage

## Project Structure

```
src/
├── controllers/     # Presentation layer - Handle HTTP requests
├── services/        # Business logic layer - Core application logic
├── repositories/    # Data access layer - Database operations
├── workers/         # Worker threads for heavy processing
├── routes/          # API route definitions
├── middleware/      # Custom middleware functions
├── models/          # Data models and schemas
├── config/          # Configuration files
└── utils/           # Utility functions

uploads/            # Temporary file uploads
logs/               # Application logs
```

## Features

- ✅ RESTful API endpoints
- ✅ 3-tier architecture (Controllers → Services → Repositories)
- ✅ Worker threads for CPU-intensive tasks
- ✅ File upload and processing
- ✅ Error handling middleware
- ✅ Request logging
- ✅ CORS and security headers

## Installation

```bash
npm install
```

## Usage

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

## API Endpoints

### Users API

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### File Processing API

- `POST /api/files/upload` - Upload and process file with worker thread
- `GET /api/files/status/:jobId` - Get file processing status

## Worker Threads

Worker threads are used for CPU-intensive operations like:

- File processing (CSV, JSON parsing)
- Data transformation
- Image processing
- Complex calculations

This keeps the main thread responsive while heavy tasks run in the background.

## Environment Variables

Create a `.env` file in the root directory:

```
PORT=3000
NODE_ENV=development
```

## License

ISC
