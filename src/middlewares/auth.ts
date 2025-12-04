import { Context, Next } from 'koa';

const checkAuthentication = async (ctx: Context, next: Next): Promise<void> => {
    if (ctx.session && (ctx.session as any).isAuthenticated) {
        ctx.redirect('/apps');
        return;
    }
    await next();
};

const isAuthenticated = async (ctx: Context, next: Next): Promise<void> => {
    if (!ctx.session || !(ctx.session as any).isAuthenticated) {
        ctx.redirect('/login');
        return;
    }
    await next();
};

export { isAuthenticated, checkAuthentication };

