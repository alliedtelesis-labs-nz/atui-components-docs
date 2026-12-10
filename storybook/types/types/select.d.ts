export interface AtISelectOption {
    value: string;
    label?: string;
    hint_text?: string;
    disabled?: boolean;
    children?: AtISelectOption[];
}
