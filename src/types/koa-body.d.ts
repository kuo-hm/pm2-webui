declare module 'koa-body' {
    import { Middleware } from 'koa';
    
    interface KoaBodyOptions {
        multipart?: boolean;
        jsonLimit?: string;
        formLimit?: string;
    }
    
    function koaBody(options?: KoaBodyOptions): Middleware;
    
    export { koaBody };
}

