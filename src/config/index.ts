import dotenv from 'dotenv';
dotenv.config();

interface Config {
    HOST: string;
    PORT: number;
    APP_DIR: string;
    APP_SESSION_SECRET: string | null;
    APP_USERNAME: string | null;
    APP_PASSWORD: string | null;
    SHOW_GIT_INFO: boolean | string;
    SHOW_ENV_FILE: boolean | string;
    HTTPS_ENABLED: boolean;
    HTTPS_KEY_PATH: string | null;
    HTTPS_CERT_PATH: string | null;
    DEFAULTS: {
        LINES_PER_REQUEST: number;
        BCRYPT_HASH_ROUNDS: number;
    };
}

const config: Config = {
    HOST: process.env.HOST || '127.0.0.1',
    PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 4343,
    APP_DIR: process.cwd(),
    APP_SESSION_SECRET: process.env.APP_SESSION_SECRET || null,
    APP_USERNAME: process.env.APP_USERNAME || null,
    APP_PASSWORD: process.env.APP_PASSWORD || null,
    SHOW_GIT_INFO: process.env.SHOW_GIT_INFO || false,
    SHOW_ENV_FILE: process.env.SHOW_ENV_FILE || false,
    HTTPS_ENABLED: process.env.HTTPS_ENABLED === 'true',
    HTTPS_KEY_PATH: process.env.HTTPS_KEY_PATH || null,
    HTTPS_CERT_PATH: process.env.HTTPS_CERT_PATH || null,
    DEFAULTS: {
        LINES_PER_REQUEST: 50,
        BCRYPT_HASH_ROUNDS: 10,
    }
};

export default config;

