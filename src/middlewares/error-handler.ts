import { Context, Next } from 'koa';

const errorHandler = async (ctx: Context, next: Next): Promise<void> => {
    try {
        await next();
    } catch (err: any) {
        console.error('Error occurred:', {
            message: err.message,
            stack: err.stack,
            path: ctx.path,
            method: ctx.method,
            ip: ctx.ip,
            timestamp: new Date().toISOString()
        });

        ctx.status = err.status || err.statusCode || 500;

        const isApiRequest = ctx.path.startsWith('/api/');

        if (isApiRequest) {
            ctx.body = {
                error: {
                    message: ctx.status === 500 ? 'Internal server error' : err.message,
                    status: ctx.status
                }
            };
        } else {
            if (ctx.status === 401 || ctx.status === 403) {
                ctx.redirect('/login');
            } else {
                ctx.body = `
                    <html>
                        <head><title>Error ${ctx.status}</title></head>
                        <body>
                            <h1>Error ${ctx.status}</h1>
                            <p>${ctx.status === 500 ? 'Internal server error' : err.message}</p>
                            <a href="/apps">Go to Dashboard</a>
                        </body>
                    </html>
                `;
            }
        }

        ctx.app.emit('error', err, ctx);
    }
};

export default errorHandler;

