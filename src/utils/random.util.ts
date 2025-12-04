import crypto from 'crypto';

export const generateRandomString = (len: number = 20): string => {
    return crypto.randomBytes(len).toString('hex');
};

