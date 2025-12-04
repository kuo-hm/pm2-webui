import pm2 from 'pm2';
import { bytesToSize, timeSince } from './ux.helper.js';

interface PM2App {
    name: string;
    status: string;
    cpu: number;
    memory: string;
    uptime: string;
    pm_id: number;
}

interface PM2AppDetail extends PM2App {
    pm_out_log_path: string;
    pm_err_log_path: string;
    pm2_env_cwd: string;
    git_branch?: string | null;
    git_commit?: string | null;
    env_file?: string | null;
}

interface PM2ProcessInfo {
    name: string;
    pm2_env: {
        status: string;
        pm_uptime: number;
        pm_out_log_path: string;
        pm_err_log_path: string;
        pm_cwd: string;
    };
    monit: {
        cpu: number;
        memory: number;
    };
    pm_id: number;
}

function listApps(): Promise<PM2App[]> {
    return new Promise((resolve, reject) => {
        pm2.connect((err) => {
            if (err) {
                reject(err);
                return;
            }
            pm2.list((err, apps) => {
                pm2.disconnect();
                if (err) {
                    reject(err);
                    return;
                }
                const mappedApps: PM2App[] = (apps || []).map((app: any) => {
                    return {
                        name: app.name,
                        status: app.pm2_env.status,
                        cpu: app.monit.cpu,
                        memory: bytesToSize(app.monit.memory),
                        uptime: timeSince(app.pm2_env.pm_uptime),
                        pm_id: app.pm_id
                    };
                });
                resolve(mappedApps);
            });
        });
    });
}

function describeApp(appName: string): Promise<PM2AppDetail | null> {
    return new Promise((resolve, reject) => {
        pm2.connect((err) => {
            if (err) {
                reject(err);
                return;
            }
            pm2.describe(appName, (err, apps) => {
                pm2.disconnect();
                if (err) {
                    reject(err);
                    return;
                }
                if (Array.isArray(apps) && apps.length > 0) {
                    const appData: any = apps[0];
                    const app: PM2AppDetail = {
                        name: appData.name || '',
                        status: appData.pm2_env?.status || '',
                        cpu: appData.monit?.cpu || 0,
                        memory: bytesToSize(appData.monit?.memory || 0),
                        uptime: timeSince(appData.pm2_env?.pm_uptime || Date.now()),
                        pm_id: appData.pm_id || 0,
                        pm_out_log_path: appData.pm2_env?.pm_out_log_path || '',
                        pm_err_log_path: appData.pm2_env?.pm_err_log_path || '',
                        pm2_env_cwd: appData.pm2_env?.pm_cwd || ''
                    };
                    resolve(app);
                } else {
                    resolve(null);
                }
            });
        });
    });
}

function reloadApp(process: string): Promise<any[]> {
    return new Promise((resolve, reject) => {
        pm2.connect((err) => {
            if (err) {
                reject(err);
                return;
            }
            pm2.reload(process, (err, proc) => {
                pm2.disconnect();
                if (err) {
                    reject(err);
                    return;
                }
                resolve(Array.isArray(proc) ? proc : [proc]);
            });
        });
    });
}

function stopApp(process: string): Promise<any[]> {
    return new Promise((resolve, reject) => {
        pm2.connect((err) => {
            if (err) {
                reject(err);
                return;
            }
            pm2.stop(process, (err, proc) => {
                pm2.disconnect();
                if (err) {
                    reject(err);
                    return;
                }
                resolve(Array.isArray(proc) ? proc : [proc]);
            });
        });
    });
}

function restartApp(process: string): Promise<any[]> {
    return new Promise((resolve, reject) => {
        pm2.connect((err) => {
            if (err) {
                reject(err);
                return;
            }
            pm2.restart(process, (err, proc) => {
                pm2.disconnect();
                if (err) {
                    reject(err);
                    return;
                }
                resolve(Array.isArray(proc) ? proc : [proc]);
            });
        });
    });
}

export { listApps, describeApp, reloadApp, stopApp, restartApp };

