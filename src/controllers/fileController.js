const fileService = require('../services/fileService');

class FileController {
    async uploadAndProcess(req, res, next) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: 'No file uploaded'
                });
            }

            const result = await fileService.processFileWithWorker(req.file);

            res.status(200).json({
                success: true,
                message: 'File processed successfully',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    async getJobStatus(req, res, next) {
        try {
            const job = fileService.getJobStatus(req.params.jobId);

            res.status(200).json({
                success: true,
                data: job
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllJobs(req, res, next) {
        try {
            const jobs = fileService.getAllJobs();

            res.status(200).json({
                success: true,
                count: jobs.length,
                data: jobs
            });
        } catch (error) {
            next(error);
        }
    }

    async clearCompletedJobs(req, res, next) {
        try {
            const count = fileService.clearCompletedJobs();

            res.status(200).json({
                success: true,
                message: `Cleared ${count} completed jobs`
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new FileController();
