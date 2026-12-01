import { EventEmitter } from '../../stencil-public-runtime';
export interface AtIRadioOption {
    value: string;
    label?: string;
    hint_text?: string;
    disabled?: boolean;
    readonly?: boolean;
    group?: string;
}
export type AtRadioLayout = 'column' | 'row' | 'grid';
/**
 * @category Form Controls
 * @description A radio button group component for selecting a single option from a predefined list. Provides grouped validation, labeling, and accessibility features for radio button collections.
 *
 * @slot - Use this slot to manually add <at-radio> elements. All <at-radio> elements added via the slot will be grouped together by the radio group.
 */
export declare class AtRadioGroup {
    /**
     * Label of the radio group.
     */
    label?: string;
    /**
     * Optional info icon with detailed tooltip description.
     * Displayed at right of label.
     */
    info_text?: string;
    /**
     * Direction that the radio elements are placed
     */
    layout?: AtRadioLayout;
    /**
     * Disables the radio options but keeps the text readable. Use for global readonly form state.
     */
    disabled?: boolean;
    /**
     * Disables interaction with atui-radio elements when set
     */
    readonly?: boolean;
    /**
     * Adds a required * to the label
     */
    required?: boolean;
    /**
     * Short description or validation hint if required
     */
    hint_text?: string;
    /**
     * Shown when 'invalid' prop is set
     */
    error_text?: string;
    /**
     * Shows the error text
     */
    invalid: boolean;
    /**
     * Options displayed in the radio group.
     */
    options: AtIRadioOption[];
    /**
     * A string containing the Id of the currently selected radio
     */
    value: string;
    el: HTMLAtRadioGroupElement;
    watchValue(newValue: string): void;
    private slotObserver?;
    private radioGroupId;
    private labelId;
    /**
     * Emits an event when active radio element changes. `event.detail` is the ID of the active radio
     */
    atuiChange: EventEmitter<string>;
    handleChange(optionId: string): void;
    focusAndClickRelativeRadio(relativePosition: number): boolean;
    handleKeyDown(event: KeyboardEvent): void;
    get getRadios(): JSX.Element[] | undefined;
    /**
     * Radios this group rendered from `options` are excluded: they are already
     * driven by render(), and because their value arrives as a property rather
     * than an attribute, treating them as slotted would stamp a stand-in value
     * over the caller's own. Only the rendered ones sit in an option wrapper,
     * and no attribute marker on the radio can stand in for that - at-radio
     * re-renders its own host and drops anything this group set on it.
     */
    getSlottedRadios(): HTMLAtRadioElement[];
    componentDidLoad(): void;
    disconnectedCallback(): void;
    private syncSlottedRadios;
    initializeSlottedRadios(): void;
    handleSlottedRadioChange(event: CustomEvent<string>): void;
    updateSlottedRadiosState(selectedOptionId: string): void;
    render(): JSX.Element;
}
