import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { hashPasswordSync, comparePassword } from '../utils/password.util.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const USERS_FILE = path.join(__dirname, '../config/users.json');

interface User {
    username: string;
    password: string;
    role: 'admin' | 'viewer';
    createdAt: string;
    updatedAt?: string;
}

interface UserData {
    users: User[];
}

async function ensureUsersFile(): Promise<void> {
    try {
        await fs.ensureFile(USERS_FILE);
        const content = await fs.readFile(USERS_FILE, 'utf-8');
        if (!content.trim()) {
            await fs.writeJson(USERS_FILE, { users: [] });
        }
    } catch (err) {
        await fs.writeJson(USERS_FILE, { users: [] });
    }
}

async function getUsers(): Promise<User[]> {
    await ensureUsersFile();
    const data: UserData = await fs.readJson(USERS_FILE);
    return data.users || [];
}

async function getUserByUsername(username: string): Promise<User | undefined> {
    const users = await getUsers();
    return users.find(u => u.username === username);
}

async function createUser(username: string, password: string, role: 'admin' | 'viewer' = 'viewer'): Promise<{ username: string; role: string; createdAt: string }> {
    if (!username || !password) {
        throw new Error('Username and password are required');
    }

    if (!['admin', 'viewer'].includes(role)) {
        throw new Error('Role must be admin or viewer');
    }

    const users = await getUsers();

    if (users.find(u => u.username === username)) {
        throw new Error('User already exists');
    }

    const newUser: User = {
        username,
        password: hashPasswordSync(password),
        role,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    await fs.writeJson(USERS_FILE, { users }, { spaces: 2 });

    return { username, role, createdAt: newUser.createdAt };
}

async function validateUser(username: string, password: string): Promise<{ username: string; role: string }> {
    const user = await getUserByUsername(username);

    if (!user) {
        throw new Error('User does not exist');
    }

    const isPasswordCorrect = await comparePassword(password, user.password);

    if (!isPasswordCorrect) {
        throw new Error('Password is incorrect');
    }

    return { username: user.username, role: user.role };
}

async function updateUserPassword(username: string, newPassword: string): Promise<boolean> {
    const users = await getUsers();
    const userIndex = users.findIndex(u => u.username === username);

    if (userIndex === -1) {
        throw new Error('User not found');
    }

    users[userIndex].password = hashPasswordSync(newPassword);
    users[userIndex].updatedAt = new Date().toISOString();

    await fs.writeJson(USERS_FILE, { users }, { spaces: 2 });
    return true;
}

async function deleteUser(username: string): Promise<boolean> {
    const users = await getUsers();
    const filteredUsers = users.filter(u => u.username !== username);

    if (filteredUsers.length === users.length) {
        throw new Error('User not found');
    }

    await fs.writeJson(USERS_FILE, { users: filteredUsers }, { spaces: 2 });
    return true;
}

async function migrateAdminUser(username: string, hashedPassword: string): Promise<void> {
    const users = await getUsers();

    if (!users.find(u => u.username === username)) {
        const adminUser: User = {
            username,
            password: hashedPassword,
            role: 'admin',
            createdAt: new Date().toISOString()
        };
        users.push(adminUser);
        await fs.writeJson(USERS_FILE, { users }, { spaces: 2 });
    }
}

export {
    getUsers,
    getUserByUsername,
    createUser,
    validateUser,
    updateUserPassword,
    deleteUser,
    migrateAdminUser
};

