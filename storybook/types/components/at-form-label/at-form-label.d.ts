/**
 * @category Form Controls
 * @description A form label component that provides accessible labeling with optional required indicators, info tooltips and hint text. Designed for use with form inputs, and for labelling a group of controls that has no input of its own.
 */
export declare class AtFormLabelComponent {
    /**
     * Label that appears before the info icon.
     */
    label: string;
    /**
     * When true, there will be a red star on the label.
     */
    required: boolean;
    /**
     * The text to be contained in the tooltip.
     */
    info_text: string;
    /**
     * Short helper text shown under the label.
     */
    hint_text: string;
    /**
     * Placed in the 'for' attribute on the label element
     */
    for: string;
    render(): any;
}
