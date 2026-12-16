'use strict';

var index = require('./index-Cy1TQDcq.js');
var describedBy = require('./described-by-DvQTua3Z.js');
var slottedLabelId = require('./slotted-label-id-D9J5SVli.js');
var classlist = require('./classlist-BPb95vgj.js');
var readonlyFocus = require('./readonly-focus-CbZ5X51l.js');
var translation = require('./translation-BK2ckr2f.js');
var keyboardNavigation = require('./keyboard-navigation-DKLJuNMB.js');

const AtButtonGroup = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiIndexChange = index.createEvent(this, "atuiIndexChange", 7);
        this.atuiChange = index.createEvent(this, "atuiChange", 7);
        this.atuiValuesChange = index.createEvent(this, "atuiValuesChange", 7);
    }
    /**
     * Label for button group.
     */
    label;
    /**
     * Optional info icon with detailed tooltip description.
     *
     * Displayed at right of label.
     */
    info_text;
    /**
     * Hint for options.
     */
    hint_text;
    /**
     * Error text for invalid choices.
     */
    error_text;
    /**
     * List of options to be displayed on the button group.
     */
    options = [];
    /**
     * Sets the current active button
     */
    value;
    /**
     * Disables the button group and prevents interaction
     */
    disabled;
    /**
     * Lets each option toggle on and off independently. The selection is held in `values` and
     * reported by `atuiValuesChange`, and the group is announced as a group of checkboxes.
     */
    multiple = false;
    /**
     * The selected option values when `multiple` is set.
     */
    values = [];
    get el() { return index.getElement(this); }
    buttonGroupId = `buttonGroup-${Math.random().toString(36).substring(2, 11)}`;
    labelId = `${this.buttonGroupId}-label`;
    slottedLabelId;
    componentWillRender() {
        this.slottedLabelId = slottedLabelId.slottedLabelId(this.el, `${this.buttonGroupId}-slotted-label`);
    }
    /**
     * When the active button is changed, this will emit the 0-based index of the active button
     */
    atuiIndexChange;
    /**
     * When the active button is changed, this will emit the text value of the active button
     */
    atuiChange;
    /**
     * When `multiple` is set and an option is toggled, this will emit the selected values in option order
     */
    atuiValuesChange;
    buttonEls = [];
    /**
     * What each slotted option asked for on its own, so the group's `disabled`
     * can be lifted again without re-enabling an option that was never meant to
     * be interactive.
     */
    optionOwnDisabled = new WeakMap();
    handleDisabledChange() {
        this.applyDisabledToButtons();
    }
    handleValueChange(newValue) {
        if (this.multiple)
            return;
        if (!this.options || this.options.length === 0) {
            this.buttonEls.forEach((child) => {
                child.is_active = child.value === newValue;
            });
        }
    }
    handleValuesChange() {
        if (!this.multiple)
            return;
        if (!this.options || this.options.length === 0) {
            this.syncMultipleSelection();
        }
    }
    handleMultipleChange() {
        this.buttonEls?.forEach((child) => index.forceUpdate(child));
        if (this.multiple)
            this.syncMultipleSelection();
    }
    isSelected(optionValue) {
        return (this.values ?? []).includes(optionValue);
    }
    syncMultipleSelection() {
        this.buttonEls?.forEach((child) => {
            child.is_active = this.isSelected(child.value);
        });
    }
    componentDidLoad() {
        if (!this.options || this.options.length === 0) {
            this.buttonEls = this.getButtonElements();
            this.initializeButtons();
            this.attachEventListenersToButtons();
            setTimeout(() => this.activateOptionButton());
        }
    }
    getButtonElements() {
        return Array.from(this.el.querySelectorAll('at-button-group-option:not([data-ignore-selection])'));
    }
    initializeButtons() {
        this.buttonEls.forEach((buttonEl) => {
            const hasIcon = !!buttonEl.querySelector('[slot="icon"]');
            buttonEl.label = buttonEl.label
                ? buttonEl.label
                : hasIcon
                    ? ''
                    : typeof buttonEl.value === 'string'
                        ? buttonEl.value
                        : undefined;
            if (this.multiple) {
                buttonEl.is_active = this.isSelected(buttonEl.value);
            }
            else if (this.value !== undefined && this.value !== null) {
                buttonEl.is_active = this.value === buttonEl.value;
            }
            if (!this.optionOwnDisabled.has(buttonEl)) {
                this.optionOwnDisabled.set(buttonEl, !!buttonEl.disabled);
            }
        });
        this.applyDisabledToButtons();
    }
    applyDisabledToButtons() {
        this.buttonEls.forEach((buttonEl) => {
            buttonEl.disabled =
                this.disabled || this.optionOwnDisabled.get(buttonEl) === true;
        });
    }
    attachEventListenersToButtons() {
        this.buttonEls.forEach((buttonEl, index) => {
            buttonEl.addEventListener('atuiClick', (event) => this.handleChange(event, buttonEl.value, index));
        });
    }
    activateOptionButton() {
        if (this.multiple)
            return;
        const enabledButtons = this.buttonEls.filter((child) => !child.disabled);
        const initialButton = enabledButtons.find((child) => this.isBoundValue(child.value)) ||
            enabledButtons.find((child) => child.is_active) ||
            enabledButtons[0];
        if (initialButton) {
            this.value = initialButton.value;
            this.handleValueChange(this.value);
        }
    }
    isBoundValue(optionValue) {
        return (this.value !== undefined &&
            this.value !== null &&
            optionValue === this.value);
    }
    get getButtonGroupOptions() {
        if (this.options) {
            return this.options.map((option, index$1) => (index.h("at-button-group-option", { value: option.value, label: option.label
                    ? option.label
                    : option.icon
                        ? ''
                        : option.value, is_active: this.multiple
                    ? this.isSelected(option.value)
                    : this.value === option.value, disabled: option.disabled || this.disabled, onAtuiClick: (event) => this.handleChange(event, option.value, index$1) }, option.icon && (index.h("at-icon", { slot: "icon", name: option.icon })))));
        }
        return null;
    }
    handleChange(event, optionValue, index) {
        event.stopPropagation();
        if (this.multiple) {
            this.toggleValue(optionValue, index);
            return;
        }
        this.value = optionValue;
        this.atuiChange.emit(this.value);
        this.atuiIndexChange.emit(index);
        this.buttonEls.forEach((child) => {
            child.is_active = child.value === optionValue;
        });
    }
    optionOrder() {
        return this.options && this.options.length > 0
            ? this.options.map((option) => option.value)
            : this.buttonEls.map((child) => child.value);
    }
    toggleValue(optionValue, index) {
        const next = this.isSelected(optionValue)
            ? this.values.filter((value) => value !== optionValue)
            : [...(this.values ?? []), optionValue];
        this.values = this.optionOrder().filter((value) => next.includes(value));
        this.syncMultipleSelection();
        this.atuiValuesChange.emit(this.values);
        this.atuiIndexChange.emit(index);
    }
    render() {
        return (index.h(index.Host, { key: 'aa1ff0b4afc5b042cfbcb04375a4b9374229e1c3', role: this.multiple ? 'group' : 'radiogroup', "aria-describedby": describedBy.describedBy(this.hint_text && `${this.buttonGroupId}-hint`, this.error_text && `${this.buttonGroupId}-error`), "aria-labelledby": this.label ? this.labelId : this.slottedLabelId }, index.h("div", { key: '05c95c5ae3a97af1d5734d4c66ed4cf130839d82', class: "mb-4 flex flex-col empty:hidden" }, index.h("slot", { key: '155800d36dcbc362629c9e41de9abd419b26f219', name: "label" }), (this.label || this.info_text) && (index.h("at-form-label", { key: '1fde1746d5a65b9eb8e1d0d30f86dac0246422d4', id: this.labelId, label: this.label, info_text: this.info_text })), this.hint_text && (index.h("span", { key: '17364e03c9ef0ca72b3778696dbd28e7e862aaf3', class: "text-muted inline-block text-xs leading-tight", id: `${this.buttonGroupId}-hint`, "data-name": "button-group-hint" }, this.hint_text))), index.h("div", { key: 'f48d7672ff1f2ed68621fcd9f91f0c0ebd2530cb', "data-name": "button-group-container", class: "border-input h-input bg-surface-background rounded-input relative box-border w-fit border p-[2px] inset-shadow-xs" }, index.h("ul", { key: '918d5251d2e22a72ddf33a48c7fac3416c82db7e', class: "relative z-20 flex h-full flex-row gap-[1px]", "data-name": "button-group-options" }, index.h("slot", { key: '63bba83c47b3367fcfac031a72d6f7d999d258ea' }), this.getButtonGroupOptions &&
            this.getButtonGroupOptions.map((button) => (index.h("li", { class: "relative z-10 flex" }, button))))), this.error_text && (index.h("span", { key: '874743c810e0a8ad2e27d225df97f8af7b96ff17', class: "text-error text-xs leading-tight", id: `${this.buttonGroupId}-error`, "data-name": "button-group-error-text" }, this.error_text))));
    }
    static get watchers() { return {
        "disabled": [{
                "handleDisabledChange": 1
            }],
        "value": [{
                "handleValueChange": 1
            }],
        "values": [{
                "handleValuesChange": 1
            }],
        "multiple": [{
                "handleMultipleChange": 1
            }]
    }; }
};

const variantsConfig = {
    variants: {
        active: {
            true: 'bg-active-background text-active-foreground',
            false: 'text-foreground hover:bg-surface-overlay/10 focus-within:bg-surface-overlay/10',
        },
        disabled: {
            true: '!text-disabled pointer-events-none',
            false: null,
        },
        hostDisabled: {
            true: '!text-disabled pointer-events-none',
            false: null,
        },
        iconOnly: {
            true: 'aspect-square justify-center px-0',
            false: 'px-12',
        },
    },
};
const getButtonClasses = classlist.classlist('focus-visible:border-active-accent focus-visible:ring-active-glow cursor-pointer relative flex items-center gap-4 whitespace-nowrap rounded-input border border-solid border-transparent py-[4px] leading-none font-normal transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out outline-none focus-visible:z-20 focus-visible:ring focus-visible:ring-offset-0', variantsConfig);
const AtButtonGroupOption = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiClick = index.createEvent(this, "atuiClick", 7);
    }
    /**
     * Value of the select option
     */
    value;
    /**
     * Displayed text value (optional) if not provided the value will be used as a fallback
     */
    label;
    /**
     * Will disable interaction if set
     */
    disabled;
    /**
     * Will apply active styling to the button
     */
    is_active;
    get el() { return index.getElement(this); }
    /**
     * Emits when the button is clicked
     */
    atuiClick;
    host_disabled;
    provider;
    async componentDidLoad() {
        this.provider = this.el.closest('at-button-group');
        this.host_disabled = this.provider?.disabled;
    }
    get inMultipleGroup() {
        return !!this.el.closest('at-button-group')?.multiple;
    }
    handleClick(event) {
        if (this.disabled || this.host_disabled)
            return;
        if (!this.el.hasAttribute('data-ignore-selection') &&
            !this.inMultipleGroup) {
            this.is_active = true;
        }
        this.atuiClick.emit({
            originalEvent: event,
            componentType: 'at-button-group-option',
            element: this.el,
        });
    }
    handleKeydown(event) {
        if (this.disabled || this.host_disabled)
            return;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.handleClick(event);
        }
    }
    hasIcon() {
        const iconEl = this.el.querySelector('[slot="icon"]');
        return !!iconEl;
    }
    render() {
        const hasIcon = this.hasIcon();
        const classname = getButtonClasses({
            active: this.is_active,
            disabled: this.disabled,
            hostDisabled: this.host_disabled,
            iconOnly: hasIcon && !this.label,
        });
        return (index.h(index.Host, { key: '71c8de26fcdbda7993d54f1448993df5fad5a3aa', class: classname, role: this.inMultipleGroup ? 'checkbox' : 'radio', tabindex: 0, "aria-checked": this.is_active ? 'true' : 'false', "aria-disabled": this.disabled || this.host_disabled ? 'true' : undefined, onClick: (event) => this.handleClick(event), onKeyDown: (event) => this.handleKeydown(event), "data-name": "button-group-option" }, index.h("slot", { key: '52f5de55eda0ff8b1e86ad5baf1c09d88104c5c1', name: "icon", "data-name": "button-group-option-icon" }), index.h("slot", { key: 'd78607ac0a0f6cc5624a608e694a29ce7a84ac56' }), this.label ? this.label : hasIcon ? '' : this.value, index.h("slot", { key: '11c9006c65295b17f5c2d53596e41d7fbcfa1f7e', name: "after" })));
    }
};

const inputVariantsConfig$1 = {
    variants: {
        disabled: {
            false: 'focus-within:ring-active-glow bg-input-background',
            true: 'bg-surface-1 !text-disabled pointer-events-none border-none',
        },
        readonly: {
            false: 'focus-within:ring-active-glow',
            true: `!bg-[var(--token-input-readonly-background)] !text-foreground border-none ${readonlyFocus.READONLY_FOCUS_CLASSES}`,
        },
        invalid: {
            false: 'border-input focus-within:border-active-accent focus-within:ring-active-glow',
            true: 'border-error focus-within:border-error focus-within:ring-error-glow',
        },
    },
    defaultVariants: {
        disabled: false,
        readonly: false,
        invalid: false,
    },
};
const AtInputComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiChange = index.createEvent(this, "atuiChange", 7);
    }
    /**
     * Label above the input container
     */
    label;
    /**
     * Type of the input
     */
    type = 'text';
    /**
     * Short description or validation hint if required
     */
    hint_text;
    /**
     * Optional info icon with detailed tooltip description
     */
    info_text;
    /**
     * Error text displayed when invalid is set
     */
    error_text;
    /**
     * Placeholder text to be shown when no input is passed
     */
    placeholder = '';
    /**
     * Adds a required * to the element
     */
    required;
    /**
     * Shows the error text
     */
    invalid;
    /**
     * Sets the 'autocomplete' attribute on the input element
     */
    autocomplete = 'on';
    /**
     * Makes the input read only
     */
    readonly;
    /**
     * Disables interaction with the input
     */
    disabled = false;
    /**
     * Allows the input to be cleared with a 'x' at the end of the input element
     */
    clearable;
    /**
     * Accessible name for the input. Use when a shared column header supplies the
     * visible label and `label` is therefore left unset.
     */
    aria_label;
    /**
     * The value of the input
     */
    value;
    /**
     * Maximum number of decimal places for `type="number"`; Defaults to `0` (whole numbers only). Only digits, a minus sign and a decimal point are accepted; other characters and non-numeric values are rejected. Rounded when the user commits the value.
     */
    decimal_places = 0;
    inputEl;
    get el() { return index.getElement(this); }
    /**
     * Emits an event containing the text string or number when the input's content is changed
     */
    atuiChange;
    inputId = `input-${Math.random().toString(36).substring(2, 11)}`;
    slottedLabelId;
    componentWillRender() {
        this.slottedLabelId = slottedLabelId.slottedLabelId(this.el, `${this.inputId}-slotted-label`);
    }
    handleChange(event) {
        event.stopPropagation();
        const input = event.target;
        if (event.type === 'change') {
            input.value = this.roundNumberText(input.value);
        }
        if (this.type === 'number' && !this.isNumericText(input.value)) {
            input.value = '';
        }
        if (event.type === 'change' && input.value === this.value) {
            return;
        }
        this.value = input.value;
        this.atuiChange.emit(this.value);
    }
    get hasDecimalLimit() {
        return (this.type === 'number' &&
            this.decimal_places !== undefined &&
            this.decimal_places !== null);
    }
    isNumericText(text) {
        if (text === undefined || text === null || text === '') {
            return true;
        }
        const asText = String(text);
        return asText.trim() !== '' && isFinite(Number(asText));
    }
    roundNumberText(text) {
        const parsed = Number(text);
        if (!this.hasDecimalLimit || text === '' || isNaN(parsed)) {
            return text;
        }
        return String(Number(parsed.toFixed(Math.max(0, this.decimal_places))));
    }
    handleKeyDown(event) {
        if (this.type !== 'number' || event.ctrlKey || event.metaKey) {
            return;
        }
        if (event.key.length !== 1) {
            return;
        }
        const allowsDecimal = !this.hasDecimalLimit || this.decimal_places > 0;
        const allowed = allowsDecimal ? /[0-9.,-]/ : /[0-9-]/;
        if (!allowed.test(event.key)) {
            event.preventDefault();
        }
    }
    handleClear() {
        this.inputEl.value = '';
        this.value = '';
        this.atuiChange.emit('');
    }
    render() {
        const getClassname = classlist.classlist(`placeholder-text-muted relative flex h-input min-h-input w-full flex-shrink flex-grow basis-0 gap-4 overflow-hidden rounded-input border border-solid transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out outline-none focus-within:ring focus-within:outline-0 focus-within:z-10`, inputVariantsConfig$1);
        const classname = getClassname({
            invalid: this.invalid,
            disabled: this.disabled,
            readonly: this.readonly,
        });
        return (index.h(index.Host, { key: 'a1439cde764da41dccffc533e3388e0ab9e8da3a' }, index.h("div", { key: '04a3b06fd95d5479d4b8467cd55eda2b154d6aca', class: "mb-4 flex flex-col empty:hidden" }, index.h("slot", { key: '38a1b2472ecf307cca81aa1140f7131072e3387a', name: "label" }), (this.label || this.required || this.info_text) && (index.h("at-form-label", { key: '8d0f0803a2646392403ae8da73d22c4b838edb9e', label: this.label, for: this.inputId, required: this.required && !this.readonly, info_text: this.info_text })), this.hint_text && (index.h("span", { key: 'b06adb4d028ff66ca0908597c04f1ee27d484821', class: "text-muted mb-2 inline-block text-xs leading-tight", id: `${this.inputId}-hint`, "data-name": "input-hint" }, this.hint_text))), index.h("div", { key: '6b4033d985afd67f40b0551a7ddc14d2bfe9bb6b', class: classname }, index.h("input", { key: 'fe14d2926485ff81620ca818e0a8477eb3a596f7', class: "py-input-y pl-input-x flex w-full min-w-0 text-ellipsis outline-0", id: this.inputId, "aria-describedby": describedBy.describedBy(this.hint_text && `${this.inputId}-hint`, this.error_text &&
                this.invalid &&
                `${this.inputId}-error`), "aria-label": this.aria_label ?? undefined, "aria-labelledby": this.aria_label || this.label
                ? undefined
                : this.slottedLabelId, readonly: this.readonly ? true : undefined, onPointerDown: this.readonly ? readonlyFocus.markPointerFocus : undefined, disabled: this.disabled ? true : undefined, required: this.required, type: this.type, placeholder: `${this.placeholder}`, autocomplete: this.autocomplete, autocapitalize: "none", step: this.hasDecimalLimit
                ? String(10 ** -Math.max(0, this.decimal_places))
                : undefined, onKeyDown: (event) => this.handleKeyDown(event), onInput: (event) => this.handleChange(event), onChange: (event) => this.handleChange(event), value: this.type === 'number' &&
                !this.isNumericText(this.value)
                ? ''
                : this.value, ref: (el) => (this.inputEl = el), "data-name": "input" }), index.h("div", { key: '9ec56effe97409cf22e525d11e40660d6d29601c', class: "flex items-center py-4 pr-4" }, index.h("slot", { key: '307334de6bac5bf330fbfc551b56cfd5e44a4620', name: "input-actions" }), this.clearable &&
            !this.readonly &&
            !this.disabled &&
            this.value && (index.h("at-button", { key: '9e7f0f360d64e442e57f1867ecfc50f4d604870d', class: `transition-[opacity,transform] duration-150 ease-in-out ${this.clearable &&
                !this.readonly &&
                !this.disabled &&
                this.value
                ? 'pointer-events-auto scale-100 opacity-100'
                : 'pointer-events-none scale-90 opacity-0'}`, size: "sm", type: "secondaryText", onClick: (event) => {
                event.stopPropagation();
                this.handleClear();
            }, "data-name": "input-clear" }, index.h("at-icon", { key: '4ace385667dd9e8bfcd1de9d94dae00a43920acf', slot: "icon", name: "cancel" }))))), this.error_text && this.invalid && (index.h("span", { key: '380ceeb36228c5cdf2674a5c0ea924b819b4b6f0', class: "text-error text-xs leading-tight", id: `${this.inputId}-error`, "data-name": "input-error" }, this.error_text))));
    }
};

const inputVariantsConfig = {
    variants: {
        focused: {
            false: 'ring-active',
            true: 'pointer-events-none',
        },
        disabled: {
            false: 'focus-within:ring-active-glow cursor-pointer bg-input-background',
            true: 'bg-surface-1 !text-disabled pointer-events-none border-none',
        },
        readonly: {
            false: 'focus-within:ring-active-glow',
            true: `!bg-[var(--token-input-readonly-background)] !text-foreground border-none ${readonlyFocus.READONLY_FOCUS_CLASSES}`,
        },
        invalid: {
            false: 'border-input focus-within:border-active-accent focus-within:ring-active-glow',
            true: 'border-error focus-within:border-error focus-within:ring-error-glow',
        },
    },
    defaultVariants: {
        disabled: false,
        readonly: false,
        invalid: false,
    },
};
const SLOTTED_OPTION_SELECTOR = 'at-select-option:not([data-name="select-menu-option"]):not([data-name="select-custom-option"])';
const AtSelectComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiChange = index.createEvent(this, "atuiChange", 7);
        this.atuiSearchChange = index.createEvent(this, "atuiSearchChange", 7);
    }
    /**
     * Value of the currently selected option
     */
    value;
    /**
     * Sets the options in the dropdown
     */
    options;
    /**
     * Label of the input.
     */
    label;
    /**
     * Short description or validation hint if required.
     */
    hint_text;
    /**
     * Optional info icon with detailed tooltip description. Displayed at right of label.
     */
    info_text;
    /**
     * Placeholder for the select.
     */
    placeholder;
    /**
     * Error message visible when input is valid.
     */
    error_text;
    /**
     * Indicated form field is required.
     */
    required;
    /**
     * Set the input to appear valid.
     */
    invalid;
    /**
     * Disable user interaction. Disabled state should be applied via form control.
     */
    disabled;
    /**
     * Set input to readonly mode, allows users to select any active values.
     */
    readonly;
    /**
     * Set the select to appear as a typeahead input.
     */
    typeahead = false;
    /**
     * Set the select to allow clearing the selected value.
     */
    clearable = false;
    /**
     * Close the menu when the user clicks within the menu panel. Default for single selection menus.
     */
    autoclose = true;
    /**
     * Maximum CSS height for the dropdown menu (e.g., '300px', '50vh').
     * Forwarded to the inner <at-menu> via max_height prop. Defaults to 250px.
     */
    menu_max_height = '250px';
    /**
     * Accessible name for the input. Use when a shared column header supplies the
     * visible label and `label` is therefore left unset.
     */
    aria_label;
    /**
     * Accept a value that is not one of the options. The dropdown offers the text
     * entered in the search field as an entry, and the input shows it verbatim.
     */
    allow_custom = false;
    /**
     * Maximum number of matching entries rendered at once. Any remainder is
     * summarised in a trailing row. Leave unset to render every match.
     *
     * This is a render cap over the options already supplied, not lazy loading:
     * the full list still lives in `options` and the capped entries are reachable
     * only by narrowing the search. The component never fetches; lazy loading is
     * the consumer's responsibility. `atuiSearchChange` is provided as the hook to
     * build it on.
     */
    max_rendered_options;
    /**
     * Delay in milliseconds before text entered in the search field is applied.
     * Defaults to 0, which applies each keystroke immediately.
     *
     * Set this when `atuiSearchChange` drives a consumer-side fetch, so a request
     * is issued once the operator pauses rather than on every keystroke.
     */
    search_debounce_ms = 0;
    inputEl;
    searchText = '';
    searchDraft = '';
    isSearching = false;
    isOpen = false;
    translations;
    hasMatchingElOptions = false;
    parentWidth;
    filteredOptions = [];
    selectedLabel = '';
    get el() { return index.getElement(this); }
    menuId = `dropdown-${Math.random().toString(36).substring(2, 11)}`;
    inputId = `${this.menuId}-input`;
    slottedLabelId;
    componentWillRender() {
        this.slottedLabelId = slottedLabelId.slottedLabelId(this.el, `${this.inputId}-slotted-label`);
    }
    menuRef;
    optionEls = [];
    searchInputEl;
    slottedOptionLabels = new Map();
    listenedOptionEls = new WeakSet();
    optionObserver;
    slottedOptionCount = 0;
    searchDebounceHandle;
    watchValue(newValue) {
        this.selectedLabel = this.findLabelByValue(newValue);
        this.optionEls.forEach((optionEl) => {
            optionEl.is_active = newValue === optionEl.value;
        });
    }
    watchSearchText(newSearch) {
        const trimmedSearch = newSearch.trim().toLowerCase();
        if (this.options && this.options.length > 0) {
            this.filteredOptions = this.filterOptions(this.options);
            this.hasMatchingElOptions = this.filteredOptions.length > 0;
            return;
        }
        this.filterSlottedContent(trimmedSearch);
        this.hasMatchingElOptions = Array.from(this.optionEls).some((el) => el.style.display !== 'none');
    }
    watchFilterInputs() {
        this.filteredOptions = this.filterOptions(this.options || []);
        if (this.value) {
            this.selectedLabel = this.findLabelByValue(this.value);
        }
    }
    /**
     * Emits an event containing the selected value when changed.
     */
    atuiChange;
    /**
     * Emits the text entered in the search field.
     */
    atuiSearchChange;
    componentWillLoad() {
        this.selectedLabel = this.findLabelByValue(this.value);
        translation.fetchTranslations(this.el).then((translations) => {
            this.translations = translations;
        });
    }
    componentDidLoad() {
        this.setupOptionElements();
        this.observeSlottedOptions();
        if (this.options && this.options.length > 0) {
            this.filteredOptions = this.options;
        }
        if (this.value) {
            this.selectedLabel = this.findLabelByValue(this.value);
        }
        const parentRect = this.el.getBoundingClientRect();
        this.parentWidth = `${parentRect.width}px`;
    }
    connectedCallback() {
        this.optionObserver?.observe(this.el, {
            childList: true,
            subtree: true,
        });
    }
    disconnectedCallback() {
        this.optionObserver?.disconnect();
    }
    observeSlottedOptions() {
        this.optionObserver = new MutationObserver((records) => {
            const optionsChanged = records.some((record) => Array.from(record.addedNodes)
                .concat(Array.from(record.removedNodes))
                .some((node) => node instanceof HTMLElement &&
                (node.matches(SLOTTED_OPTION_SELECTOR) ||
                    !!node.querySelector(SLOTTED_OPTION_SELECTOR))));
            if (optionsChanged)
                this.setupOptionElements();
        });
        this.optionObserver.observe(this.el, {
            childList: true,
            subtree: true,
        });
    }
    setupOptionElements() {
        this.slottedOptionLabels.clear();
        this.optionEls = [];
        const slottedOptions = this.el.querySelectorAll(SLOTTED_OPTION_SELECTOR);
        slottedOptions.forEach((option) => {
            const optionEl = option;
            const label = optionEl.label;
            if (label) {
                this.slottedOptionLabels.set(optionEl.value, label);
            }
            optionEl.is_active = this.value === optionEl.value;
            if (!this.listenedOptionEls.has(optionEl)) {
                this.listenedOptionEls.add(optionEl);
                this.addListenerToOptionElements(optionEl);
            }
            this.optionEls.push(optionEl);
        });
        this.slottedOptionCount = this.optionEls.length;
        this.selectedLabel = this.findLabelByValue(this.value);
    }
    addListenerToOptionElements(optionEl) {
        optionEl.addEventListener('atuiClick', (event) => {
            this.handleChange(event.detail);
        });
        optionEl.addEventListener('mousedown', () => {
            if (!optionEl.disabled) {
                this.handleChange(optionEl.value);
            }
        });
    }
    findLabelByValue(value) {
        if (!value)
            return '';
        if (this.options && this.options.length > 0) {
            const option = this.findOptionByValue(value);
            if (option) {
                return option.label || option.value;
            }
        }
        if (this.slottedOptionLabels.has(value)) {
            return this.slottedOptionLabels.get(value);
        }
        return '';
    }
    filterOptions(options) {
        const trimmedSearch = this.searchText.trim().toLowerCase();
        if (!trimmedSearch)
            return options;
        return options
            .map((option) => {
            if (this.isGroup(option)) {
                const filteredChildren = option.children.filter((child) => {
                    const searchableText = (child.label || child.value).toLowerCase();
                    return searchableText.includes(trimmedSearch);
                });
                if (filteredChildren.length > 0) {
                    return { ...option, children: filteredChildren };
                }
                return null;
            }
            const searchableText = (option.label || option.value).toLowerCase();
            return searchableText.includes(trimmedSearch) ? option : null;
        })
            .filter(Boolean);
    }
    filterSlottedContent(trimmedSearch) {
        this.optionEls.forEach((optionEl) => {
            const label = optionEl.label || optionEl.value;
            const matches = !trimmedSearch || label.toLowerCase().includes(trimmedSearch);
            optionEl.style.display = matches ? '' : 'none';
        });
        this.el.querySelectorAll('at-select-group').forEach((groupEl) => {
            const hasVisibleChild = Array.from(groupEl.querySelectorAll('at-select-option')).some((optionEl) => optionEl.style.display !== 'none');
            groupEl.style.display = hasVisibleChild ? '' : 'none';
        });
    }
    updateIsOpenState(event) {
        const wasOpen = this.isOpen;
        this.isOpen = event.detail;
        const triggerEl = this.el.querySelector('[slot="menu-trigger"]');
        const rect = triggerEl?.getBoundingClientRect();
        if (rect && rect.width > 0) {
            this.parentWidth = `${rect.width}px`;
        }
        // Opening emits twice (the popover's own toggle event, then openMenu's
        // explicit emit). Resetting on the second one races the operator: under
        // load it lands after the first keystrokes, blanking the field while
        // searchText stays applied to the filter.
        if (this.isOpen && !wasOpen && this.typeahead) {
            this.isSearching = false;
            requestAnimationFrame(() => {
                this.searchInputEl?.focus();
                this.searchInputEl?.select();
            });
        }
        else if (!this.isOpen) {
            this.cancelPendingSearch();
            this.searchText = '';
            this.searchDraft = '';
            this.isSearching = false;
        }
    }
    async handleChange(option) {
        if (this.autoclose) {
            await this.menuRef?.closeMenu();
        }
        this.value = option;
        this.selectedLabel = this.findLabelByValue(option);
        this.cancelPendingSearch();
        this.searchText = '';
        this.searchDraft = '';
        this.isSearching = false;
        this.inputEl.focus();
        this.atuiChange.emit(this.value);
    }
    handleClear() {
        this.cancelPendingSearch();
        this.searchDraft = '';
        this.applySearchText('');
        this.searchInputEl?.focus();
    }
    /**
     * The trigger sits outside the menu's key handler, and at-menu treats Enter and
     * Space as toggles, which an editable trigger needs for typing instead.
     */
    async handleKeyDownInput(event) {
        if (!this.isEditable || event.key === 'Escape') {
            return;
        }
        if (event.key === ' ') {
            event.stopPropagation();
            return;
        }
        if (event.key === 'Enter') {
            event.stopPropagation();
            await this.handleKeyDownMenu(event);
            return;
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            if (!this.isOpen) {
                event.preventDefault();
                await this.menuRef?.openMenu();
                return;
            }
            await this.handleKeyDownMenu(event);
        }
    }
    async handleKeyDownMenu(event) {
        if (event.key === 'Enter' && event.target === this.searchInputEl) {
            this.flushPendingSearch();
            const custom = this.hasAnyMatchingOptions
                ? ''
                : this.customEntryText;
            if (custom) {
                event.preventDefault();
                await this.handleChange(custom);
                return;
            }
        }
        if (event.key === 'Enter' || event.key === ' ') {
            if (event.target instanceof HTMLLIElement) {
                event.preventDefault();
                event.target.click();
            }
            return;
        }
        const menuContainer = this.el.querySelector(`ul[id="${this.menuId}"]`);
        if (!menuContainer)
            return;
        keyboardNavigation.handleArrowNavigation(event, menuContainer);
        if (event.target !== this.inputEl) {
            keyboardNavigation.handleHomeEndNavigation(event, menuContainer);
        }
    }
    handleSearchInput(event) {
        const text = event.target.value;
        this.cancelPendingSearch();
        this.searchDraft = text;
        this.isSearching = true;
        if (!this.isOpen) {
            this.menuRef?.openMenu();
        }
        if (!this.search_debounce_ms) {
            this.applySearchText(text);
            return;
        }
        this.searchDebounceHandle = window.setTimeout(() => {
            this.searchDebounceHandle = undefined;
            this.applySearchText(text);
        }, this.search_debounce_ms);
    }
    applySearchText(text) {
        this.searchText = text;
        this.atuiSearchChange.emit(text);
    }
    cancelPendingSearch() {
        if (this.searchDebounceHandle === undefined)
            return;
        window.clearTimeout(this.searchDebounceHandle);
        this.searchDebounceHandle = undefined;
    }
    /** Applies a debounced keystroke early, so Enter acts on what is on screen. */
    flushPendingSearch() {
        if (this.searchDebounceHandle === undefined)
            return;
        this.cancelPendingSearch();
        this.applySearchText(this.searchDraft);
    }
    isGroup(option) {
        return !!(option.children && option.children.length > 0);
    }
    findOptionByValue(value) {
        if (!value || !this.options || this.options.length === 0) {
            return undefined;
        }
        const allOptions = this.options.flatMap((opt) => opt.children ? [opt, ...opt.children] : [opt]);
        return allOptions.find((opt) => opt.value === value);
    }
    get hasMatchingOptions() {
        return this.filteredOptions.length > 0;
    }
    get hasAnyMatchingOptions() {
        if (this.options && this.options.length > 0) {
            return this.hasMatchingOptions;
        }
        return this.hasMatchingElOptions;
    }
    get hasAnyOptions() {
        return ((this.options && this.options.length > 0) ||
            this.optionEls.length > 0);
    }
    /** The trigger doubles as the search field whenever searching is offered. */
    get isEditable() {
        return this.typeahead && !this.readonly && !this.disabled;
    }
    get inputValue() {
        return this.isSearching ? this.searchDraft : this.displayValue;
    }
    get displayValue() {
        if (!this.value) {
            return '';
        }
        const computed = this.selectedLabel || this.findLabelByValue(this.value);
        if (computed) {
            return computed;
        }
        return this.allow_custom ? this.value : '';
    }
    /**
     * The search text when it is a value no option already carries, which is what
     * the custom entry offers. Empty whenever there is nothing to offer.
     */
    get customEntryText() {
        if (!this.allow_custom)
            return '';
        const trimmed = this.searchText.trim();
        if (!trimmed)
            return '';
        const lowered = trimmed.toLowerCase();
        const covers = (value, label) => value.toLowerCase() === lowered || label.toLowerCase() === lowered;
        const inOptions = (this.filteredOptions ?? []).some((option) => {
            const entries = this.isGroup(option) ? option.children : [option];
            return entries.some((entry) => covers(entry.value, entry.label || ''));
        });
        if (inOptions)
            return '';
        const inSlotted = this.optionEls.some((optionEl) => covers(optionEl.value, optionEl.label || ''));
        if (inSlotted)
            return '';
        return trimmed;
    }
    get visibleOptions() {
        const options = this.filteredOptions ?? [];
        if (!this.max_rendered_options || this.max_rendered_options < 0) {
            return options;
        }
        return options.slice(0, this.max_rendered_options);
    }
    get hiddenOptionCount() {
        return (this.filteredOptions?.length ?? 0) - this.visibleOptions.length;
    }
    get rendersListbox() {
        return !this.disabled && !this.readonly;
    }
    render() {
        return (index.h(index.Host, { key: '8499e6c65526d9061c73bcd614f072ec4b1eed37', class: "group/select", onFocusout: async (event) => {
                const relatedTarget = event.relatedTarget;
                if (!relatedTarget || !this.el.contains(relatedTarget)) {
                    setTimeout(async () => {
                        await this.menuRef?.closeMenu();
                    }, 100);
                }
            } }, this.renderLabel(), index.h("at-menu", { key: '781876a1d10fd47fa30cfb8c72a305805fa0e03a', ref: (el) => (this.menuRef = el), trigger: "click", align: "start", width: this.parentWidth, max_height: this.menu_max_height, role: "presentation", disabled: this.disabled || this.readonly, onAtuiMenuStateChange: (event) => this.updateIsOpenState(event) }, this.renderInput(), this.rendersListbox ? this.renderOptions() : null), index.h("div", { key: '06dae0759e17f166fab3f915675d20be5ba536d0' }, this.error_text && this.invalid && (index.h("span", { key: '319456567ebcd86110e685332da6003176403dfc', class: "text-error text-xs leading-tight", id: `${this.inputId}-error`, "data-name": "select-error" }, this.error_text)))));
    }
    renderLabel() {
        return (index.h("div", { class: "mb-4 flex flex-col empty:hidden" }, index.h("slot", { name: "label" }), (this.label || this.required || this.info_text) && (index.h("at-form-label", { for: this.inputId, label: this.label, required: this.required && !this.readonly, info_text: this.info_text })), this.hint_text && (index.h("span", { class: "text-muted inline-block text-xs leading-tight", id: `${this.inputId}-hint`, "data-name": "select-hint" }, this.hint_text))));
    }
    renderInput() {
        const getClassname = classlist.classlist(`transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out placeholder-text-muted group/select:focus-within:ring w-full cursor-pointer rounded-input border border-solid h-input min-h-input py-input-y px-input-x text-ellipsis outline-0 select-none focus:ring focus:z-10`, inputVariantsConfig);
        const hasClearButton = this.clearable && !!this.value && !this.readonly && !this.disabled;
        const hasCaret = !this.readonly && !this.disabled;
        const trailingPaddingClass = hasClearButton
            ? 'pr-48'
            : hasCaret
                ? 'pr-32'
                : '';
        const classname = `${getClassname({
            invalid: this.invalid,
            disabled: this.disabled,
            readonly: this.readonly,
        })} ${trailingPaddingClass}`;
        return (index.h("div", { class: "h-input min-h-input relative flex items-center gap-4", slot: "menu-trigger", "data-name": "select-input-container" }, index.h("input", { id: this.inputId, "aria-describedby": describedBy.describedBy(this.hint_text && `${this.inputId}-hint`, this.error_text &&
                this.invalid &&
                `${this.inputId}-error`), class: classname, role: "combobox", "aria-label": this.aria_label ?? undefined, "aria-labelledby": this.aria_label || this.label
                ? undefined
                : this.slottedLabelId, "aria-haspopup": "listbox", "aria-expanded": this.isOpen ? 'true' : 'false', "aria-controls": this.rendersListbox ? this.menuId : undefined, "aria-autocomplete": this.isEditable ? 'list' : undefined, autoComplete: "off", type: "text", readonly: !this.isEditable, onPointerDown: this.readonly ? readonlyFocus.markPointerFocus : undefined, "aria-disabled": this.disabled ? 'true' : undefined, disabled: this.disabled, placeholder: this.placeholder, value: this.inputValue, "data-name": "select-input", onInput: (event) => this.handleSearchInput(event), onClick: (event) => {
                if (this.isEditable && this.isOpen) {
                    event.stopPropagation();
                }
            }, onKeyDown: (event) => this.handleKeyDownInput(event), ref: (el) => {
                this.inputEl = el;
                this.searchInputEl = el;
            } }), this.clearable &&
            this.value &&
            !this.readonly &&
            !this.disabled && (index.h("div", { class: "absolute top-2 right-24 z-20" }, index.h("at-button", { class: "m-2", size: "sm", type: "secondaryText", "aria-label": "Clear selection", onClick: async (event) => {
                event.stopPropagation();
                this.value = '';
                this.handleClear();
                this.atuiChange.emit(this.value);
                if (this.inputEl) {
                    this.inputEl.focus();
                }
            }, "data-name": "select-clear-main" }, index.h("at-icon", { slot: "icon", name: "cancel" })))), !this.readonly && !this.disabled && (index.h("div", { class: "bg-surface1 rounded-input absolute right-4 z-20 flex h-full cursor-pointer items-center p-4 select-none", role: "presentation", tabindex: -1 }, index.h("at-icon", { class: "fill-foreground", name: this.isOpen ? 'caret_up' : 'caret_down', "data-name": "button-icon-right" }), index.h("slot", { name: "input-actions" })))));
    }
    renderOptions() {
        return (index.h("div", { class: "contents", onKeyDown: async (event) => {
                await this.handleKeyDownMenu(event);
            } }, index.h("ul", { class: "contents", id: this.menuId, role: "listbox" }, this.visibleOptions
            ?.map((option) => {
            if (this.isGroup(option)) {
                return this.renderGroupedOption(option);
            }
            return this.renderOption(option);
        })
            .filter(Boolean), index.h("slot", null), this.customEntryText && (index.h("at-select-option", { key: "select-custom-entry", "data-name": "select-custom-option", value: this.customEntryText, label: `${this.translations?.ATUI?.USE || 'Use'} "${this.customEntryText}"`, is_active: this.value === this.customEntryText, onAtuiClick: () => this.handleChange(this.customEntryText), onMouseDown: () => this.handleChange(this.customEntryText) }))), this.hiddenOptionCount > 0 && (index.h("div", { "data-name": "select-more-matches", class: "text-body text-muted bg-input-background w-full px-16 py-8" }, `${this.hiddenOptionCount} ${this.translations?.ATUI
            ?.MORE_MATCHES_REFINE_SEARCH ||
            'more matches. Refine your search.'}`)), this.typeahead &&
            this.searchText &&
            this.hasAnyOptions &&
            !this.hasAnyMatchingOptions && (index.h("div", { "data-name": "no-results-found", class: "text-body text-muted bg-input-background w-full px-16 py-8" }, this.translations?.ATUI?.NO_RESULTS_FOUND ||
            'No results found')), !this.hasAnyOptions && (index.h("div", { "data-name": "no-options-available", class: "text-body text-muted bg-input-background w-full px-16 py-8" }, this.translations?.ATUI?.NO_OPTIONS_AVAILABLE ||
            'No options available'))));
    }
    renderOption(option) {
        return (index.h("at-select-option", { key: option.value, value: option.value, label: option.label || option.value, hint_text: option.hint_text, is_active: this.value === option.value, disabled: option.disabled, "data-name": "select-menu-option", onAtuiClick: () => this.handleChange(option.value), onMouseDown: () => {
                if (!option.disabled)
                    this.handleChange(option.value);
            } }));
    }
    renderGroupedOption(option) {
        if (!this.isGroup(option) ||
            !option.children ||
            option.children.length === 0) {
            return null;
        }
        return (index.h("at-select-group", { key: option.value, label: option.label || option.value }, option.children.map((child) => (index.h("at-select-option", { value: child.value, label: child.label || child.value, hint_text: child.hint_text, is_active: this.value === child.value, disabled: child.disabled, "data-name": "select-menu-option", option_group: true, onAtuiClick: () => this.handleChange(child.value) })))));
    }
    static get watchers() { return {
        "value": [{
                "watchValue": 1
            }],
        "searchText": [{
                "watchSearchText": 0
            }],
        "options": [{
                "watchFilterInputs": 1
            }]
    }; }
};

exports.at_button_group = AtButtonGroup;
exports.at_button_group_option = AtButtonGroupOption;
exports.at_input = AtInputComponent;
exports.at_select = AtSelectComponent;
