import { describedBy } from "../../utils/described-by";
import { h, Host, } from "@stencil/core";
import { fetchTranslations } from "../../utils/translation";
import { classlist } from "../../utils/classlist";
import { READONLY_FOCUS_CLASSES, markPointerFocus, } from "../../utils/readonly-focus";
import { slottedLabelId } from "../../utils/slotted-label-id";
import { handleArrowNavigation, handleHomeEndNavigation, } from "../../utils/keyboard-navigation";
const inputVariantsConfig = {
    variants: {
        disabled: {
            false: 'focus-within:ring-active-glow bg-input-background',
            true: 'bg-surface-1 !text-disabled pointer-events-none border-none',
        },
        readonly: {
            false: 'focus-within:ring-active-glow',
            true: `!bg-[var(--token-input-readonly-background)] !text-foreground border-none ${READONLY_FOCUS_CLASSES}`,
        },
        invalid: {
            false: 'border-input focus-within:border-active-accent focus-within:ring-active-glow',
            true: 'border-error focus-within:border-error focus-within:ring-error-glow',
        },
        typeahead: {
            false: 'cursor-pointer caret-transparent',
            true: null,
        },
    },
    defaultVariants: {
        disabled: false,
        readonly: false,
        invalid: false,
        typeahead: false,
    },
};
const SLOTTED_OPTION_SELECTOR = 'at-select-option:not([data-name="multi-select-option"]):not([data-name="multi-select-custom-option"])';
/**
 * @category Form Controls
 * @description A multi-selection dropdown component for choosing multiple values from a list of options. Features search functionality, keyboard navigation, and accessibility support.
 */
export class AtMultiSelectComponent {
    /**
     * Options displayed in the dropdown menu.
     */
    options;
    /**
     * Label of the select.
     */
    label = '';
    /**
     * Short description or validation hint if required.
     */
    hint_text = '';
    /**
     * Error text for the select.
     */
    error_text = '';
    /**
     * Optional info icon with detailed tooltip description. Displayed at right of label.
     */
    info_text = '';
    /**
     * Placeholder text for the select.
     */
    placeholder = '';
    /**
     * Indicated form field is required.
     */
    required;
    /**
     * Set the select to appear invalid.
     */
    invalid;
    /**
     * Set the select to be clearable.
     */
    clearable;
    /**
     * Disable user interaction. Disabled state should be applied via form control.
     */
    disabled;
    /**
     * Set input to readonly mode, allows users to select any active values.
     */
    readonly;
    /**
     * Set the select to enable typeahead search.
     */
    typeahead;
    /**
     * Maximum CSS height for the dropdown menu (e.g., '300px', '50vh').
     * Forwarded to the inner <at-menu> via max_height prop. Defaults to 250px.
     */
    menu_max_height = '250px';
    /**
     * Accept values that are not among the options. The dropdown offers the text
     * entered in the search field as an entry, and the selection shows it
     * verbatim. Requires `typeahead`, which supplies the search field.
     */
    allow_custom = false;
    /**
     * How the trigger displays the current selection.
     *
     * `chips` renders the selected values as removable chips inside the trigger,
     * which grows with the selection - the right behaviour for a form field.
     * `count` renders the placeholder plus a badge carrying the number selected,
     * at a fixed height however much is selected. Use it in a filter bar, paired
     * with an external `at-chip-list` for the selection itself, so the bar does
     * not reflow as the user picks. In `count` the placeholder carries the field
     * name inside the trigger, so the outside label and hint text are not
     * rendered - set `label` anyway and it becomes the control's accessible name.
     * The badge says how many, never which, so `count` belongs on a surface that
     * displays the selection somewhere else - a chip row of its own, or a table's.
     */
    selection_display = 'chips';
    /**
     * The selected items
     */
    value = [];
    searchText = '';
    isOpen = false;
    translations;
    parentWidth = '';
    hasMatchingElOptions = false;
    filteredOptions = [];
    el;
    menuId = `dropdown-${Math.random().toString(36).substring(2, 11)}`;
    inputId = `${this.menuId}-input`;
    slottedLabelId;
    componentWillRender() {
        this.slottedLabelId = slottedLabelId(this.el, `${this.inputId}-slotted-label`);
    }
    menuRef;
    optionEls = [];
    searchInputEl;
    slottedOptionLabels = new Map();
    listenedOptionEls = new WeakSet();
    optionObserver;
    slottedOptionCount = 0;
    watchValue(newValue) {
        const values = newValue ?? [];
        this.optionEls?.forEach((optionEl) => {
            const shouldBeActive = values.includes(optionEl.value);
            if (optionEl.is_active !== shouldBeActive) {
                optionEl.is_active = shouldBeActive;
            }
        });
    }
    watchOptions() {
        this.filteredOptions = this.filterOptions(this.options || []);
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
    /**
     * Emits an event containing a list of the selected items when the selection changes.
     */
    atuiChange;
    componentWillLoad() {
        fetchTranslations(this.el).then((translations) => {
            this.translations = translations;
        });
    }
    componentDidLoad() {
        this.setupOptionElements();
        this.observeSlottedOptions();
        if (this.options && this.options.length > 0) {
            this.filteredOptions = this.options;
        }
        const parentRect = this.el.getBoundingClientRect();
        this.parentWidth = `${parentRect.width}px`;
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
            optionEl.is_active = (this.value ?? []).includes(optionEl.value);
            if (!this.listenedOptionEls.has(optionEl)) {
                this.listenedOptionEls.add(optionEl);
                this.addListenerToOptionElements(optionEl);
            }
            this.optionEls.push(optionEl);
        });
        this.slottedOptionCount = this.optionEls.length;
    }
    addListenerToOptionElements(optionEl) {
        optionEl.addEventListener('atuiClick', (event) => {
            this.handleChange(event.detail);
        });
    }
    findOptionByValue(value) {
        if (!value || !this.options || this.options.length === 0) {
            return undefined;
        }
        const allOptions = this.options.flatMap((opt) => opt.children ? [opt, ...opt.children] : [opt]);
        return allOptions.find((opt) => opt.value === value);
    }
    findLabelByValue(value) {
        if (!value)
            return '';
        if (this.options && this.options.length > 0) {
            const option = this.findOptionByValue(value);
            return option?.label || value;
        }
        if (this.slottedOptionLabels.has(value)) {
            return this.slottedOptionLabels.get(value);
        }
        return value;
    }
    getSelectedLabels() {
        if (!this.value || !Array.isArray(this.value)) {
            return [];
        }
        return this.value.map((val) => this.findLabelByValue(val));
    }
    updateIsOpenState(event) {
        this.isOpen = event.detail;
        // The width measured in componentDidLoad is 0 when the select first loads
        // inside a closed dialog or hidden tab, so re-measure whenever the menu opens.
        const triggerEl = this.el.querySelector('[slot="menu-trigger"]');
        const rect = triggerEl?.getBoundingClientRect();
        if (rect && rect.width > 0) {
            this.parentWidth = `${rect.width}px`;
        }
        if (this.isOpen && this.typeahead) {
            requestAnimationFrame(() => {
                if (this.searchInputEl) {
                    this.searchInputEl.focus();
                }
            });
        }
        else if (!this.isOpen) {
            this.searchText = '';
        }
    }
    handleChange(option) {
        this.value = this.value.includes(option)
            ? this.value.filter((item) => item !== option)
            : [...this.value, option];
        this.atuiChange.emit(this.value);
    }
    handleClear() {
        this.searchText = '';
        if (this.searchInputEl) {
            this.searchInputEl.value = '';
            this.searchInputEl.focus();
        }
    }
    addCustomEntry() {
        const custom = this.customEntryText;
        if (!custom)
            return;
        if (!this.value.includes(custom)) {
            this.value = [...this.value, custom];
            this.atuiChange.emit(this.value);
        }
        this.searchText = '';
    }
    /**
     * The search text when it is a value no option already carries, which is what
     * the custom entry offers. Empty whenever there is nothing to offer.
     */
    get customEntryText() {
        if (!this.allow_custom || !this.typeahead)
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
    async handleKeyDownMenu(event) {
        if (event.key === 'Enter' &&
            event.target === this.searchInputEl &&
            !this.hasAnyMatchingOptions &&
            this.customEntryText) {
            event.preventDefault();
            this.addCustomEntry();
            return;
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
        handleArrowNavigation(event, menuContainer);
        handleHomeEndNavigation(event, menuContainer);
    }
    handleSearchInput(event) {
        const inputEl = event.target;
        this.searchText = inputEl.value;
    }
    isGroup(option) {
        return !!(option.children && option.children.length > 0);
    }
    handleRemoveChip(event) {
        const removedLabels = event.detail;
        const selectedLabels = this.getSelectedLabels();
        const valuesToRemove = removedLabels
            .map((label) => {
            const idx = selectedLabels.indexOf(label);
            return idx >= 0 ? this.value[idx] : null;
        })
            .filter(Boolean);
        this.value = this.value.filter((v) => !valuesToRemove.includes(v));
        this.atuiChange.emit(this.value);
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
    get hasSearchField() {
        return !!this.typeahead && (this.hasAnyOptions || !!this.allow_custom);
    }
    get hasAnyOptions() {
        const result = (this.options && this.options.length > 0) ||
            this.optionEls.length > 0;
        return result;
    }
    render() {
        return (h(Host, { key: 'a40d388df84c8f02bc163f7aae30150c4a30115f', class: "group/select", onFocusout: async (event) => {
                const relatedTarget = event.relatedTarget;
                if (!relatedTarget || !this.el.contains(relatedTarget)) {
                    setTimeout(async () => {
                        await this.menuRef?.closeMenu();
                    }, 100);
                }
            } }, this.renderLabel(), h("at-menu", { key: '92bc06d60f51338ba868bb11be0eaaa1ee067e30', ref: (el) => (this.menuRef = el), trigger: "click", align: "start", width: this.parentWidth, max_height: this.menu_max_height, role: "presentation", autoclose: false, disabled: this.disabled || this.readonly, onAtuiMenuStateChange: (event) => this.updateIsOpenState(event) }, this.renderInput(), !this.disabled && !this.readonly
            ? this.renderOptions()
            : null), h("div", { key: '715183bb2f1ff7af7e14e9234318386af4167cb8' }, this.error_text && this.invalid && (h("span", { key: 'cb5a6ed2072dbe6f37dd3ffee7f225d222074f07', class: "text-error text-xs leading-tight", id: `${this.inputId}-error`, "data-name": "multi-select-error" }, this.error_text)))));
    }
    comboboxLabelledBy() {
        if (!this.label)
            return this.slottedLabelId;
        return this.selection_display === 'count'
            ? undefined
            : `${this.menuId}-label`;
    }
    renderLabel() {
        if (this.selection_display === 'count') {
            return null;
        }
        return (h("div", { class: "mb-4 flex flex-col empty:hidden" }, h("slot", { name: "label" }), (this.label || this.required || this.info_text) && (h("at-form-label", { id: `${this.menuId}-label`, for: this.inputId, label: this.label, required: this.required && !this.readonly, info_text: this.info_text })), this.hint_text && (h("span", { class: "text-secondary text-xs leading-tight", id: `${this.inputId}-hint`, "data-name": "multi-select-hint" }, this.hint_text))));
    }
    renderInput() {
        const getClassname = classlist(`placeholder-text-muted transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out relative flex min-h-input w-full items-center gap-4 rounded-input border border-solid py-2 pr-24 pl-input-x outline-none focus-within:ring focus-within:outline-0 focus-within:z-10`, inputVariantsConfig);
        const classname = getClassname({
            invalid: this.invalid,
            disabled: this.disabled,
            readonly: this.readonly,
            typeahead: this.typeahead,
        });
        return (h("div", { id: this.inputId, "aria-describedby": describedBy(this.hint_text && `${this.inputId}-hint`, this.error_text && this.invalid && `${this.inputId}-error`), class: classname, slot: "menu-trigger", "data-name": "multi-select-input-container", tabindex: 0, onPointerDown: this.readonly ? markPointerFocus : undefined, role: "combobox", "aria-haspopup": "listbox", "aria-expanded": this.isOpen ? 'true' : 'false', "aria-controls": this.menuId, "aria-label": this.selection_display === 'count' ? this.label : undefined, "aria-labelledby": this.comboboxLabelledBy() }, this.selection_display === 'count'
            ? this.renderCountSelection()
            : this.renderChipSelection(), !this.readonly && !this.disabled && (h("div", { class: "user-select-none pointer-events-none absolute right-4 flex items-center bg-transparent p-4", "data-name": "expand-button", role: "presentation", tabindex: -1 }, h("at-icon", { class: "fill-foreground", name: this.isOpen ? 'caret_up' : 'caret_down' })))));
    }
    renderChipSelection() {
        return (h("at-chip-list", { size: "sm", class: "w-full focus-within:ring-0", readonly: this.readonly, disabled: this.disabled, show_clear_all: this.clearable, onAtRemoveChip: (event) => this.handleRemoveChip(event), chips: this.getSelectedLabels(), "data-name": "multi-select-chips-inside" }, this.value.length === 0 && (h("div", { class: "text-body text-disabled pointer-events-none select-none" }, this.placeholder))));
    }
    renderCountSelection() {
        const count = this.value?.length ?? 0;
        return (h("div", { class: "flex w-full items-center gap-8 overflow-hidden", "data-name": "multi-select-count-inside" }, h("span", { class: count
                ? 'text-body truncate'
                : 'text-body text-disabled truncate select-none' }, this.placeholder), count > 0 && (h("at-badge", { type: "info", size: "sm", label: count.toString(), "data-name": "multi-select-count-badge" }))));
    }
    renderOptions() {
        return (h("ul", { id: this.menuId, role: "listbox", "aria-multiselectable": "true", class: "contents", onKeyDown: async (event) => {
                await this.handleKeyDownMenu(event);
            } }, this.hasSearchField && (h("div", { "data-name": "multi-select-search", class: "bg-menu sticky -top-4 z-10 -mx-4 -mt-4 p-8 pb-4" }, h("input", { "data-name": "multi-select-search-input", autocomplete: "off", type: "text", class: "bg-input-background h-input-md max-h-input-md rounded-input border-input focus:border-active-accent focus:ring-active-glow mb-4 h-[28px] w-full flex-shrink flex-grow basis-0 border border-solid p-8 pr-[28px] text-ellipsis outline-0 transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out focus:ring focus:outline-0", placeholder: this.translations?.ATUI?.SEARCH || 'Search', value: this.searchText, onInput: (event) => {
                event.stopPropagation();
                this.handleSearchInput(event);
            }, onClick: (e) => e.stopPropagation(), ref: (el) => (this.searchInputEl = el) }), this.searchText !== '' && (h("div", { class: "absolute top-8 right-8" }, h("at-button", { class: "m-2", size: "sm", type: "secondaryText", onMouseDown: (e) => e.preventDefault(), onClick: (event) => {
                event.stopPropagation();
                this.handleClear();
            }, onKeyDown: (e) => {
                if (e.key === 'Escape') {
                    return;
                }
                if (e.key === 'Enter' ||
                    e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    this.handleClear();
                    return;
                }
                e.stopPropagation();
            }, "data-name": "multi-select-search-clear" }, h("at-icon", { slot: "icon", name: "cancel" })))))), this.filteredOptions
            ?.map((option) => {
            if (this.isGroup(option)) {
                return this.renderGroupedOption(option);
            }
            return this.renderOption(option);
        })
            .filter(Boolean), h("slot", null), this.customEntryText && (h("at-select-option", { key: "multi-select-custom-entry", "data-name": "multi-select-custom-option", value: this.customEntryText, label: `${this.translations?.ATUI?.USE || 'Use'} "${this.customEntryText}"`, is_active: this.value.includes(this.customEntryText), onAtuiClick: () => this.addCustomEntry() })), this.typeahead &&
            this.searchText &&
            this.hasAnyOptions &&
            !this.hasAnyMatchingOptions &&
            !this.customEntryText && (h("div", { "data-name": "no-results-found", class: "text-body text-muted bg-input-background w-full px-16 py-8" }, this.translations?.ATUI?.NO_RESULTS_FOUND ||
            'No results found')), !this.hasAnyOptions && !this.customEntryText && (h("div", { "data-name": "no-options-available", class: "text-body text-muted bg-input-background w-full px-16 py-8" }, this.translations?.ATUI?.NO_OPTIONS_AVAILABLE ||
            'No options available'))));
    }
    renderGroupedOption(option) {
        if (!this.isGroup(option) ||
            !option.children ||
            option.children.length === 0) {
            return null;
        }
        return (h("at-select-group", { key: option.value, label: option.label || option.value }, option.children.map((child) => (h("at-select-option", { key: child.value, value: child.value, label: child.label || child.value, hint_text: child.hint_text, disabled: child.disabled, is_active: this.value.includes(child.value), "data-name": "multi-select-option", option_group: true, onAtuiClick: () => this.handleChange(child.value) })))));
    }
    renderOption(option) {
        return (h("at-select-option", { key: option.value, value: option.value, label: option.label || option.value, hint_text: option.hint_text, disabled: option.disabled, is_active: this.value.includes(option.value), "data-name": "multi-select-option", onAtuiClick: () => this.handleChange(option.value) }));
    }
    static get is() { return "at-multi-select"; }
    static get properties() {
        return {
            "options": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "AtISelectOption[]",
                    "resolved": "AtISelectOption[]",
                    "references": {
                        "AtISelectOption": {
                            "location": "import",
                            "path": "../../types/select",
                            "id": "src/types/select.ts::AtISelectOption",
                            "referenceLocation": "AtISelectOption"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Options displayed in the dropdown menu."
                },
                "getter": false,
                "setter": false
            },
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Label of the select."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label",
                "defaultValue": "''"
            },
            "hint_text": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Short description or validation hint if required."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "hint_text",
                "defaultValue": "''"
            },
            "error_text": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Error text for the select."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "error_text",
                "defaultValue": "''"
            },
            "info_text": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Optional info icon with detailed tooltip description. Displayed at right of label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "info_text",
                "defaultValue": "''"
            },
            "placeholder": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Placeholder text for the select."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "placeholder",
                "defaultValue": "''"
            },
            "required": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Indicated form field is required."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "required"
            },
            "invalid": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Set the select to appear invalid."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "invalid"
            },
            "clearable": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Set the select to be clearable."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "clearable"
            },
            "disabled": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Disable user interaction. Disabled state should be applied via form control."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "disabled"
            },
            "readonly": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Set input to readonly mode, allows users to select any active values."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "readonly"
            },
            "typeahead": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Set the select to enable typeahead search."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "typeahead"
            },
            "menu_max_height": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Maximum CSS height for the dropdown menu (e.g., '300px', '50vh').\nForwarded to the inner <at-menu> via max_height prop. Defaults to 250px."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "menu_max_height",
                "defaultValue": "'250px'"
            },
            "allow_custom": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Accept values that are not among the options. The dropdown offers the text\nentered in the search field as an entry, and the selection shows it\nverbatim. Requires `typeahead`, which supplies the search field."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "allow_custom",
                "defaultValue": "false"
            },
            "selection_display": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtMultiSelectSelectionDisplay",
                    "resolved": "\"chips\" | \"count\"",
                    "references": {
                        "AtMultiSelectSelectionDisplay": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-multi-select/at-multi-select.tsx",
                            "id": "src/components/at-multi-select/at-multi-select.tsx::AtMultiSelectSelectionDisplay"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "How the trigger displays the current selection.\n\n`chips` renders the selected values as removable chips inside the trigger,\nwhich grows with the selection - the right behaviour for a form field.\n`count` renders the placeholder plus a badge carrying the number selected,\nat a fixed height however much is selected. Use it in a filter bar, paired\nwith an external `at-chip-list` for the selection itself, so the bar does\nnot reflow as the user picks. In `count` the placeholder carries the field\nname inside the trigger, so the outside label and hint text are not\nrendered - set `label` anyway and it becomes the control's accessible name.\nThe badge says how many, never which, so `count` belongs on a surface that\ndisplays the selection somewhere else - a chip row of its own, or a table's."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "selection_display",
                "defaultValue": "'chips'"
            },
            "value": {
                "type": "unknown",
                "mutable": true,
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The selected items"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
            }
        };
    }
    static get states() {
        return {
            "searchText": {},
            "isOpen": {},
            "translations": {},
            "parentWidth": {},
            "hasMatchingElOptions": {},
            "filteredOptions": {},
            "slottedOptionCount": {}
        };
    }
    static get events() {
        return [{
                "method": "atuiChange",
                "name": "atuiChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits an event containing a list of the selected items when the selection changes."
                },
                "complexType": {
                    "original": "string[]",
                    "resolved": "string[]",
                    "references": {}
                }
            }];
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "value",
                "methodName": "watchValue",
                "handlerOptions": {
                    "immediate": true
                }
            }, {
                "propName": "options",
                "methodName": "watchOptions",
                "handlerOptions": {
                    "immediate": true
                }
            }, {
                "propName": "searchText",
                "methodName": "watchSearchText"
            }];
    }
}
