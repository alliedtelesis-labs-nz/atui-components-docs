import { EventEmitter } from '../../stencil-public-runtime';
/**
 * @category Form Controls
 * @description A numeric input component for entering numerical values.
 * @slot label -  place before "form label" to add custom label content.
 */
export declare class AtInputNumericComponent {
    /**
     * Label above the input container
     */
    label: string;
    /**
     * Short description or validation hint if required
     */
    hint_text: string;
    /**
     * Optional info icon with detailed tooltip description
     */
    info_text: string;
    /**
     * Error text displayed when invalid is set
     */
    error_text: string;
    /**
     * Placeholder text to be shown when no input is passed
     */
    placeholder: string;
    /**
     * Adds a required * to the element
     */
    required: boolean;
    /**
     * Shows the error text
     */
    invalid: boolean;
    /**
     * Makes the input read only
     */
    readonly: boolean;
    /**
     * Disables interaction with the input
     */
    disabled: boolean;
    /**
     * Min selectable value of the input. Applied when the user changes the value (typing or stepper buttons); programmatic values are displayed as-is.
     */
    min: number;
    /**
     * Max selectable value of the input. Applied when the user changes the value (typing or stepper buttons); programmatic values are displayed as-is.
     */
    max: number;
    /**
     * Interval between selections.
     */
    step?: number;
    /**
     * Maximum number of decimal places. Applied when the user changes the value (typing or stepper buttons); programmatic values are displayed as-is. Defaults to `0` (whole numbers only). A fractional `step` raises it to the step's own decimal places, so `step="0.5"` always allows one.
     */
    decimal_places: number;
    /**
     * Show buttons inside input or outside
     */
    show_buttons: boolean;
    /**
     * The value of the input
     */
    value: number;
    /**
     * Accessible name for the input. Use when a shared column header supplies the
     * visible label and `label` is therefore left unset.
     */
    aria_label: string;
    inputEl: HTMLInputElement;
    el: HTMLAtInputElement;
    /**
     * Emits an event containing the text string or number when the input's content is changed
     */
    atuiChange: EventEmitter<string | number>;
    private inputId;
    private slottedLabelId?;
    componentWillRender(): void;
    handleChange(event: Event): void;
    handleInput(event: Event): void;
    private get allowedCharacters();
    private handleKeyDown;
    private handlePaste;
    private clampToRange;
    private get decimalPlaces();
    handleDecrease: () => void;
    handleIncrease: () => void;
    private handleStepKeyDown;
    render(): any;
}
