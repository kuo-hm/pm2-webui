import { Context, Next } from 'koa';

const requireRole = (requiredRole: string) => {
    return async (ctx: Context, next: Next): Promise<void> => {
        if (!ctx.session || !(ctx.session as any).user) {
            ctx.throw(401, 'Not authenticated');
        }

        const userRole = ((ctx.session as any).user as any).role;

        if (userRole === 'admin') {
            return await next();
        }

        if (requiredRole === 'admin' && userRole !== 'admin') {
            ctx.throw(403, 'Insufficient permissions. Admin role required.');
        }

        await next();
    };
};

export { requireRole };

