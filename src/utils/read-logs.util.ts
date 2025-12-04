import fs from 'fs-extra';
import config from '../config/index.js';
import { validateFilePath } from './path-validator.util.js';

interface ReadLogsParams {
    filePath: string;
    nextKey?: string | null;
    linesPerRequest?: number;
}

interface ReadLogsResult {
    lines: string[];
    nextKey: number;
    linesPerRequest: number;
}

const readLogsReverse = async (params: ReadLogsParams): Promise<ReadLogsResult> => {
    let { filePath, nextKey: endBytes = null, linesPerRequest: lines = config.DEFAULTS.LINES_PER_REQUEST } = params;
    const parsedEndBytes = endBytes ? parseInt(endBytes, 10) : null;
    const parsedLines = parseInt(String(lines), 10);

    return new Promise((resolve) => {
        if (!filePath || parsedLines < 1 || isNaN(parsedLines)) {
            console.error('Input params error : ', { filePath, lines });
            return resolve({ lines: [], nextKey: -1, linesPerRequest: config.DEFAULTS.LINES_PER_REQUEST });
        }

        try {
            filePath = validateFilePath(filePath);
        } catch (err: any) {
            console.error('File path validation failed:', err.message);
            return resolve({ lines: [], nextKey: -1, linesPerRequest: config.DEFAULTS.LINES_PER_REQUEST });
        }

        const fileSize = fs.statSync(filePath).size;
        const end = parsedEndBytes && parsedEndBytes >= 0 ? parsedEndBytes : fileSize;
        const dataSize = parsedLines * 200;
        const start = Math.max(0, end - dataSize);
        let dataStr = '';
        const logFile = fs.createReadStream(filePath, { start, end });
        logFile.on('data', function(chunk) {
            dataStr += chunk.toString();
        });
        logFile.on('end', function() {
            let dataLines = dataStr.split('\n');
            dataLines = dataLines.slice(-(parsedLines + 1));
            const sentDataSize = Buffer.byteLength(dataLines.join('\n'), 'utf-8');
            const nextKey = end - sentDataSize;
            dataLines.pop();
            return resolve({ lines: dataLines, nextKey, linesPerRequest: parsedLines });
        });
    });
};

export { readLogsReverse };

