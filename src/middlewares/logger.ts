import { Context, Next } from 'koa';

const logger = async (ctx: Context, next: Next): Promise<void> => {
    const start = Date.now();
    const requestId = Math.random().toString(36).substring(7);

    console.log(`[${requestId}] --> ${ctx.method} ${ctx.path}`, {
        ip: ctx.ip,
        userAgent: ctx.get('user-agent'),
        timestamp: new Date().toISOString()
    });

    try {
        await next();

        const duration = Date.now() - start;
        console.log(`[${requestId}] <-- ${ctx.method} ${ctx.path} ${ctx.status} ${duration}ms`);
    } catch (err: any) {
        const duration = Date.now() - start;
        console.error(`[${requestId}] <-- ${ctx.method} ${ctx.path} ERROR ${duration}ms`, {
            error: err.message,
            stack: err.stack
        });
        throw err;
    }
};

export default logger;

