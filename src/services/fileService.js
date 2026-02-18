const path = require('path');
const fs = require('fs');
const WorkerManager = require('../workers/workerManager');
const Logger = require('../utils/logger');
const { ValidationError } = require('../utils/errors');

class FileService {
    async processFileWithWorker(file) {
        Logger.info('Starting file processing with worker thread', {
            filename: file.originalname,
            mimetype: file.mimetype,
            size: file.size
        });

        // Determine file type
        let fileType;
        if (file.mimetype === 'text/csv') {
            fileType = 'csv';
        } else if (file.mimetype === 'application/json') {
            fileType = 'json';
        } else if (file.mimetype === 'text/plain') {
            fileType = 'text';
        } else {
            throw new ValidationError('Unsupported file type. Please upload CSV, JSON, or TXT files.');
        }

        const workerPath = path.join(__dirname, '../workers/fileProcessor.worker.js');
        const workerData = {
            filePath: file.path,
            fileType: fileType
        };

        try {
            const result = await WorkerManager.createWorker(workerPath, workerData);

            // Clean up uploaded file after processing
            fs.unlinkSync(file.path);

            return result;
        } catch (error) {
            // Clean up uploaded file on error
            if (fs.existsSync(file.path)) {
                fs.unlinkSync(file.path);
            }
            throw error;
        }
    }

    getJobStatus(jobId) {
        const job = WorkerManager.getJobStatus(jobId);
        if (!job) {
            throw new ValidationError('Job not found');
        }
        return job;
    }

    getAllJobs() {
        return WorkerManager.getAllJobs();
    }

    clearCompletedJobs() {
        return WorkerManager.clearCompletedJobs();
    }
}

module.exports = new FileService();
