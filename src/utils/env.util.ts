import fs from 'fs-extra';
import { createRequire } from 'module';
import path from 'path';
import { validateDirectoryPath } from './path-validator.util.js';

const require = createRequire(import.meta.url);
const envfile = require('envfile');

const getEnvFileContent = async (wd: string): Promise<string | null> => {
    try {
        const validatedDir = validateDirectoryPath(wd);
        const envPath = path.join(validatedDir, '.env');

        return new Promise((resolve) => {
            fs.readFile(envPath, 'utf-8', function(err, data) {
                if (!err) {
                    resolve(data);
                }
                resolve(null);
            });
        });
    } catch (err: any) {
        console.error('Directory validation failed:', err.message);
        return null;
    }
};

const getEnvDataSync = (envPath: string): Record<string, string> => {
    if (!fs.existsSync(envPath)) {
        fs.closeSync(fs.openSync(envPath, 'w'));
    }
    return envfile.parse(fs.readFileSync(envPath, 'utf-8'));
};

const setEnvDataSync = (wd: string, envData: Record<string, string>): boolean => {
    try {
        const validatedDir = fs.existsSync(wd) && fs.statSync(wd).isDirectory()
            ? path.resolve(wd)
            : path.resolve(wd);

        const envPath = path.join(validatedDir, '.env');
        const parseEnvData = getEnvDataSync(envPath);
        const finalData = {
            ...parseEnvData,
            ...envData
        };
        fs.writeFileSync(envPath, envfile.stringify(finalData));
        return true;
    } catch (err: any) {
        console.error('Error writing env file:', err.message);
        throw err;
    }
};

const writeEnvFileContent = async (wd: string, content: string): Promise<boolean> => {
    try {
        const validatedDir = validateDirectoryPath(wd);
        const envPath = path.join(validatedDir, '.env');

        await fs.writeFile(envPath, content, 'utf-8');
        return true;
    } catch (err: any) {
        console.error('Error writing env file:', err.message);
        throw err;
    }
};

export { getEnvFileContent, getEnvDataSync, setEnvDataSync, writeEnvFileContent };

