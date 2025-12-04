declare module 'koa2-ratelimit' {
    import { Middleware } from 'koa';
    
    interface RateLimitOptions {
        interval: number;
        max: number;
        prefixKey?: string;
    }
    
    class RateLimit {
        static middleware(options: RateLimitOptions): Middleware;
    }
    
    export { RateLimit };
}

