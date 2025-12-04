import config from '../config/index.js';
import { setEnvDataSync } from '../utils/env.util.js';
import { hashPasswordSync, comparePassword } from '../utils/password.util.js';
import { validateUser, migrateAdminUser } from './user.service.js';

const createAdminUser = (username: string, password: string): void => {
    const adminUser = {
        APP_USERNAME: username,
        APP_PASSWORD: hashPasswordSync(password)
    };
    setEnvDataSync(config.APP_DIR, adminUser);
};

const validateAdminUser = async (username: string, password: string): Promise<{ username: string; role: string }> => {
    try {
        const user = await validateUser(username, password);
        return user;
    } catch (err) {
        if (username !== config.APP_USERNAME) {
            throw new Error('User does not exist');
        }
        const isPasswordCorrect = await comparePassword(password, config.APP_PASSWORD as string);
        if (!isPasswordCorrect) {
            throw new Error('Password is incorrect');
        }

        try {
            await migrateAdminUser(config.APP_USERNAME as string, config.APP_PASSWORD as string);
        } catch (migrationErr) {
            console.error('Failed to migrate admin user:', migrationErr);
        }

        return { username: config.APP_USERNAME as string, role: 'admin' };
    }
};

export { createAdminUser, validateAdminUser };

