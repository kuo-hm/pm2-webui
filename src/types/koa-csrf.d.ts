declare module 'koa-csrf' {
    import { Middleware } from 'koa';
    
    interface CSRFOptions {
        invalidTokenMessage?: string;
        invalidTokenStatusCode?: number;
        excludedMethods?: string[];
        disableQuery?: boolean;
    }
    
    class CSRF {
        constructor(options?: CSRFOptions);
        middleware(): Middleware;
    }
    
    export = CSRF;
}

