import path from 'path';
import fs from 'fs-extra';

function validateFilePath(filePath: string, allowedBasePath: string | null = null): string {
    if (!filePath || typeof filePath !== 'string') {
        throw new Error('Invalid file path');
    }

    const resolvedPath = path.resolve(filePath);

    if (allowedBasePath) {
        const resolvedBasePath = path.resolve(allowedBasePath);
        if (!resolvedPath.startsWith(resolvedBasePath)) {
            throw new Error('File path is outside allowed directory');
        }
    }

    if (!fs.existsSync(resolvedPath)) {
        throw new Error('File does not exist');
    }

    const stats = fs.statSync(resolvedPath);
    if (!stats.isFile()) {
        throw new Error('Path is not a file');
    }

    return resolvedPath;
}

function validateDirectoryPath(dirPath: string, allowedBasePath: string | null = null): string {
    if (!dirPath || typeof dirPath !== 'string') {
        throw new Error('Invalid directory path');
    }

    const resolvedPath = path.resolve(dirPath);

    if (allowedBasePath) {
        const resolvedBasePath = path.resolve(allowedBasePath);
        if (!resolvedPath.startsWith(resolvedBasePath)) {
            throw new Error('Directory path is outside allowed directory');
        }
    }

    if (!fs.existsSync(resolvedPath)) {
        throw new Error('Directory does not exist');
    }

    const stats = fs.statSync(resolvedPath);
    if (!stats.isDirectory()) {
        throw new Error('Path is not a directory');
    }

    return resolvedPath;
}

export { validateFilePath, validateDirectoryPath };

