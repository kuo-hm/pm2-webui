import { execa } from 'execa';

export const getCurrentGitBranch = async (cwd: string): Promise<string | null> => {
    try {
        const { stdout } = await execa('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { cwd });
        return stdout.trim();
    } catch (err) {
        return null;
    }
};

export const getCurrentGitCommit = async (cwd: string): Promise<string | null> => {
    try {
        const { stdout } = await execa('git', ['rev-parse', '--short', 'HEAD'], { cwd });
        return stdout.trim();
    } catch (err) {
        return null;
    }
};

