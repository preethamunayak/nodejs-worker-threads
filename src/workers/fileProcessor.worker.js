const { parentPort, workerData } = require('worker_threads');
const fs = require('fs');
const path = require('path');

/**
 * File Processing Worker Thread
 * Handles CPU-intensive file processing tasks
 */

function processFile(filePath, fileType) {
    try {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        let result = {
            success: true,
            fileName: path.basename(filePath),
            fileType,
            processedAt: new Date().toISOString()
        };

        switch (fileType) {
            case 'csv':
                result.data = processCSV(fileContent);
                result.recordCount = result.data.length;
                break;

            case 'json':
                result.data = processJSON(fileContent);
                result.recordCount = Array.isArray(result.data) ? result.data.length : 1;
                break;

            case 'text':
                result.data = processText(fileContent);
                result.wordCount = result.data.wordCount;
                result.lineCount = result.data.lineCount;
                break;

            default:
                throw new Error(`Unsupported file type: ${fileType}`);
        }

        return result;
    } catch (error) {
        throw new Error(`File processing failed: ${error.message}`);
    }
}

function processCSV(content) {
    const lines = content.trim().split('\n');
    if (lines.length === 0) {
        return [];
    }

    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];

    for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        const row = {};

        headers.forEach((header, index) => {
            row[header] = values[index] || '';
        });

        data.push(row);
    }

    return data;
}

function processJSON(content) {
    try {
        const data = JSON.parse(content);

        // Perform some heavy processing (example: deep clone and transform)
        const processed = JSON.parse(JSON.stringify(data));

        return processed;
    } catch (error) {
        throw new Error(`Invalid JSON: ${error.message}`);
    }
}

function processText(content) {
    // Perform text analysis
    const lines = content.split('\n');
    const words = content.split(/\s+/).filter(w => w.length > 0);

    // Count word frequency
    const wordFrequency = {};
    words.forEach(word => {
        const cleanWord = word.toLowerCase().replace(/[^\w]/g, '');
        if (cleanWord) {
            wordFrequency[cleanWord] = (wordFrequency[cleanWord] || 0) + 1;
        }
    });

    // Get top 10 most frequent words
    const topWords = Object.entries(wordFrequency)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 10)
        .map(([word, count]) => ({ word, count }));

    return {
        lineCount: lines.length,
        wordCount: words.length,
        characterCount: content.length,
        topWords,
        wordFrequency
    };
}

// Main worker execution
if (parentPort) {
    try {
        const { filePath, fileType } = workerData;

        // Send progress update
        parentPort.postMessage({ status: 'processing', progress: 0 });

        // Process the file
        const result = processFile(filePath, fileType);

        // Send progress update
        parentPort.postMessage({ status: 'processing', progress: 50 });

        // Simulate some additional heavy processing
        // In real scenarios, this could be data transformation, validation, etc.
        const processingDelay = Math.random() * 1000 + 5000;
        const startTime = Date.now();
        while (Date.now() - startTime < processingDelay) {
            // Simulate CPU-intensive work
        }

        // Send completion
        parentPort.postMessage({ status: 'completed', progress: 100, result });

    } catch (error) {
        parentPort.postMessage({
            status: 'error',
            error: error.message
        });
    }
}

module.exports = { processFile, processCSV, processJSON, processText };
