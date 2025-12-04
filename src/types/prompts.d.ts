declare module 'prompts' {
    interface PromptObject {
        type: string;
        name: string;
        message: string;
        validate?: (value: any) => boolean | string;
    }
    
    interface PromptOptions {
        onCancel?: (prompt: any) => void;
    }
    
    function prompts(questions: PromptObject[], options?: PromptOptions): Promise<any>;
    
    export = prompts;
}

