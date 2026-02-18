# Sample Files for Testing

This directory contains sample files for testing the file processing API with worker threads.

## Available Sample Files

1. **sample-data.csv** - Sample CSV file with user data
2. **sample-data.json** - Sample JSON file with structured data
3. **sample-text.txt** - Sample text file for text analysis

## How to Test

Use the following curl commands or any API testing tool (Postman, Thunder Client, etc.):

### Upload CSV File

```bash
curl -X POST http://localhost:3000/api/files/upload -F "file=@./test-files/sample-data.csv"
```

### Upload JSON File

```bash
curl -X POST http://localhost:3000/api/files/upload -F "file=@./test-files/sample-data.json"
```

### Upload Text File

```bash
curl -X POST http://localhost:3000/api/files/upload -F "file=@./test-files/sample-text.txt"
```

### Check Job Status

```bash
curl http://localhost:3000/api/files/jobs/{jobId}
```
