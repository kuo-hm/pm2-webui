import bcrypt from 'bcryptjs';
import config from '../config/index.js';

export const hashPasswordSync = (password: string): string => {
    return bcrypt.hashSync(password, config.DEFAULTS.BCRYPT_HASH_ROUNDS);
};

export const hashPassword = async (password: string): Promise<string> => {
    return bcrypt.hash(password, config.DEFAULTS.BCRYPT_HASH_ROUNDS);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
    return bcrypt.compare(password, hash);
};

