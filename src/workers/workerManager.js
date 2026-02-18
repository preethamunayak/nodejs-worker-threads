const { Worker } = require('worker_threads');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const Logger = require('../utils/logger');

// Store job statuses
const jobs = new Map();

class WorkerManager {
    static createWorker(workerPath, workerData) {
        return new Promise((resolve, reject) => {
            const jobId = uuidv4();

            jobs.set(jobId, {
                id: jobId,
                status: 'pending',
                progress: 0,
                createdAt: new Date(),
                result: null,
                error: null
            });

            const worker = new Worker(workerPath, { workerData });

            worker.on('message', (message) => {
                const job = jobs.get(jobId);

                if (message.status === 'processing') {
                    job.status = 'processing';
                    job.progress = message.progress;
                    Logger.info(`Job ${jobId} progress: ${message.progress}%`);
                }
                else if (message.status === 'completed') {
                    job.status = 'completed';
                    job.progress = 100;
                    job.result = message.result;
                    job.completedAt = new Date();
                    Logger.info(`Job ${jobId} completed successfully`);
                    resolve({ jobId, result: message.result });
                }
                else if (message.status === 'error') {
                    job.status = 'failed';
                    job.error = message.error;
                    job.completedAt = new Date();
                    Logger.error(`Job ${jobId} failed: ${message.error}`);
                    reject(new Error(message.error));
                }
            });

            worker.on('error', (error) => {
                const job = jobs.get(jobId);
                job.status = 'failed';
                job.error = error.message;
                job.completedAt = new Date();
                Logger.error(`Worker error for job ${jobId}: ${error.message}`);
                reject(error);
            });

            worker.on('exit', (code) => {
                if (code !== 0) {
                    const job = jobs.get(jobId);
                    if (job.status !== 'completed') {
                        job.status = 'failed';
                        job.error = `Worker stopped with exit code ${code}`;
                        Logger.error(`Worker exited with code ${code} for job ${jobId}`);
                        reject(new Error(`Worker stopped with exit code ${code}`));
                    }
                }
            });

            // Return jobId immediately for tracking
            return jobId;
        });
    }

    static getJobStatus(jobId) {
        return jobs.get(jobId);
    }

    static getAllJobs() {
        return Array.from(jobs.values());
    }

    static clearCompletedJobs() {
        const completedCount = Array.from(jobs.entries())
            .filter(([, job]) => job.status === 'completed' || job.status === 'failed')
            .forEach(([jobId]) => jobs.delete(jobId));

        return completedCount;
    }
}

module.exports = WorkerManager;
