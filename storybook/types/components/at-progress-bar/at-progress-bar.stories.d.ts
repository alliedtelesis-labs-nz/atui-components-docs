declare const _default: {
    title: string;
    component: string;
    argTypes: {
        size: {
            options: string[];
            control: string;
        };
        mode: {
            options: string[];
            control: string;
        };
        type: {
            options: string[];
            control: string;
        };
        status: {
            options: string[];
            control: string;
        };
        percentage: {
            control: {
                type: string;
                min: number;
                max: number;
            };
        };
        steps: {
            control: {
                type: string;
                min: number;
                max: number;
            };
        };
        current_step: {
            control: {
                type: string;
                min: number;
                max: number;
            };
        };
    };
};
export default _default;
export declare const Default: any;
export declare const Steps: any;
export declare const StepFailed: any;
export declare const StepsComplete: any;
export declare const HealthStatus: () => string;
