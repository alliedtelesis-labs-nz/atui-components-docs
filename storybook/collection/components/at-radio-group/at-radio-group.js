import { describedBy } from "../../utils/described-by";
import { Host, h, } from "@stencil/core";
import { classlist } from "../../utils/classlist";
const layoutVariantsConfig = {
    variants: {
        layout: {
            column: 'flex flex-col',
            row: 'flex',
            grid: 'grid grid-cols-[repeat(auto-fit,minmax(max(200px,calc((100%_-_8px)/3)),1fr))]',
        },
    },
};
const getLayoutClass = classlist('gap-4 rounded-lg bg-surface-background p-4 [&_at-radio]:w-full', layoutVariantsConfig);
/**
 * @category Form Controls
 * @description A radio button group component for selecting a single option from a predefined list. Provides grouped validation, labeling, and accessibility features for radio button collections.
 *
 * @slot - Use this slot to manually add <at-radio> elements. All <at-radio> elements added via the slot will be grouped together by the radio group.
 */
export class AtRadioGroup {
    /**
     * Label of the radio group.
     */
    label;
    /**
     * Optional info icon with detailed tooltip description.
     * Displayed at right of label.
     */
    info_text;
    /**
     * Direction that the radio elements are placed
     */
    layout = 'column';
    /**
     * Disables the radio options but keeps the text readable. Use for global readonly form state.
     */
    disabled;
    /**
     * Disables interaction with atui-radio elements when set
     */
    readonly;
    /**
     * Adds a required * to the label
     */
    required;
    /**
     * Short description or validation hint if required
     */
    hint_text;
    /**
     * Shown when 'invalid' prop is set
     */
    error_text;
    /**
     * Shows the error text
     */
    invalid;
    /**
     * Options displayed in the radio group.
     */
    options;
    /**
     * A string containing the Id of the currently selected radio
     */
    value;
    el;
    watchValue(newValue) {
        this.updateSlottedRadiosState(newValue);
    }
    slotObserver;
    radioGroupId = `radiogroup-${Math.random().toString(36).substring(2, 11)}`;
    labelId = `${this.radioGroupId}-label`;
    /**
     * Emits an event when active radio element changes. `event.detail` is the ID of the active radio
     */
    atuiChange;
    handleChange(optionId) {
        if (this.value !== optionId) {
            this.value = optionId;
            this.atuiChange.emit(optionId);
        }
    }
    focusAndClickRelativeRadio(relativePosition) {
        const radioEls = Array.from(this.el.querySelectorAll('at-radio'));
        const activeElement = this.el.ownerDocument.activeElement;
        const indexOfActiveRadio = radioEls.findIndex((radio) => radio.contains(activeElement));
        if (indexOfActiveRadio === -1)
            return false;
        for (let offset = 1; offset < radioEls.length; offset++) {
            const candidate = radioEls[(indexOfActiveRadio +
                relativePosition * offset +
                radioEls.length) %
                radioEls.length];
            if (!candidate.disabled && !candidate.readonly) {
                candidate.click();
                candidate.focus();
                break;
            }
        }
        return true;
    }
    handleKeyDown(event) {
        const relativePositionByKey = {
            ArrowRight: 1,
            ArrowDown: 1,
            ArrowUp: -1,
            ArrowLeft: -1,
        };
        const relativePosition = relativePositionByKey[event.key];
        if (!relativePosition)
            return;
        const focusWasOnRadio = this.focusAndClickRelativeRadio(relativePosition);
        if (focusWasOnRadio) {
            event.preventDefault();
        }
    }
    get getRadios() {
        if (this.options && this.options.length > 0) {
            return this.options.map((option) => (h("at-radio", { label: option.label, hint_text: option.hint_text, value: option.value, readonly: this.readonly || option.readonly, disabled: this.disabled || option.disabled, checked: this.value === option.value, onAtuiChange: (event) => {
                    event.stopPropagation();
                    if (!this.disabled && !this.readonly) {
                        this.handleChange(option.value);
                    }
                }, group: this.label || this.radioGroupId })));
        }
    }
    /**
     * Radios this group rendered from `options` are excluded: they are already
     * driven by render(), and because their value arrives as a property rather
     * than an attribute, treating them as slotted would stamp a stand-in value
     * over the caller's own. Only the rendered ones sit in an option wrapper,
     * and no attribute marker on the radio can stand in for that - at-radio
     * re-renders its own host and drops anything this group set on it.
     */
    getSlottedRadios() {
        return Array.from(this.el.querySelectorAll('at-radio')).filter((radio) => !radio.closest('[data-name="radio-group-option"]'));
    }
    componentDidLoad() {
        this.syncSlottedRadios();
        /**
         * Slotted radios can arrive after this component has loaded - a framework
         * loop or conditional renders them on its own schedule - and a radio that
         * appears later would otherwise never have `value` applied to it, leaving
         * a group with a set value showing nothing selected.
         */
        this.slotObserver = new MutationObserver(() => this.syncSlottedRadios());
        this.slotObserver.observe(this.el, {
            childList: true,
            subtree: true,
            attributeFilter: ['value'],
        });
    }
    disconnectedCallback() {
        this.slotObserver?.disconnect();
        this.slotObserver = undefined;
    }
    syncSlottedRadios() {
        this.initializeSlottedRadios();
        this.updateSlottedRadiosState(this.value);
    }
    initializeSlottedRadios() {
        const slottedRadios = this.getSlottedRadios();
        const groupName = this.label || this.radioGroupId;
        slottedRadios.forEach((radio, index) => {
            if (!radio.getAttribute('group')) {
                radio.setAttribute('group', groupName);
            }
            /**
             * A radio with no value of its own still has to be selectable, but the
             * stand-in has to be derivable by the caller: a random id could never
             * be matched by the group's `value`, so such a radio could be clicked
             * and never be selected programmatically.
             */
            if (!radio.value) {
                radio.setAttribute('value', `${groupName}-${index}`);
            }
            if (this.disabled !== undefined) {
                radio.disabled = this.disabled;
            }
            if (this.readonly !== undefined) {
                radio.readonly = this.readonly;
            }
        });
    }
    handleSlottedRadioChange(event) {
        const slottedRadios = this.getSlottedRadios();
        const target = event.target;
        const isSlottedRadio = slottedRadios.includes(target);
        if (!isSlottedRadio)
            return;
        event.stopPropagation();
        if (this.disabled || this.readonly)
            return;
        const optionId = event.detail;
        if (!optionId)
            return;
        this.handleChange(optionId);
        this.updateSlottedRadiosState(optionId);
    }
    updateSlottedRadiosState(selectedOptionId) {
        const slottedRadios = this.getSlottedRadios();
        slottedRadios.forEach((radio) => {
            /**
             * Property before attribute, matching `initializeSlottedRadios`. A
             * framework that binds `value` as a property (Angular `[value]`)
             * reflects no attribute, so reading the attribute alone yields null
             * and the radio can never match — clickable, but never selectable
             * programmatically.
             */
            const radioOptionId = radio.value ?? radio.getAttribute('value');
            radio.checked = radioOptionId === selectedOptionId;
        });
    }
    render() {
        const classname = getLayoutClass({
            layout: this.layout,
        });
        return (h(Host, { key: '42c52e88538411e7dfea9f4347dc49e9f6e24411', role: "radiogroup", "aria-describedby": describedBy(this.hint_text && `${this.radioGroupId}-hint`, this.error_text &&
                this.invalid &&
                `${this.radioGroupId}-error`), "aria-readonly": this.readonly ? 'true' : undefined, "aria-labelledby": this.label ? this.labelId : undefined, onKeyDown: (event) => this.handleKeyDown(event), class: "block w-full" }, h("div", { key: 'a2ccb22b81d32a3d3f4907cb2cf31f42bdf504cc', class: "mb-4 flex flex-col empty:hidden" }, h("slot", { key: 'd15157fc862de2f5eac9a04926872bd89822c728', name: "label" }), (this.label || this.required || this.info_text) && (h("at-form-label", { key: '3dd2bbea533338ac2f539bf224d44e39a4f6fe12', id: this.labelId, label: this.label, required: this.required, info_text: this.info_text })), this.hint_text && (h("span", { key: 'aab67c4fb943b7294873c44438e689436723f58d', class: "text-muted inline-block text-xs leading-tight", id: `${this.radioGroupId}-hint`, "data-name": "radio-group-hint" }, this.hint_text))), h("div", { key: 'cf690a555775ba948aa6fb353adfb58cdcd6a724', class: classname, "data-name": "radio-group-options" }, h("slot", { key: 'd29e256e75de1f9505203438735d086d1419d9a1' }), this.getRadios &&
            this.getRadios.map((radio) => (h("div", { class: "flex", "data-name": "radio-group-option" }, radio)))), this.error_text && this.invalid && (h("span", { key: '91e5e5dde46dd4121b26517d0b2d0212fa1b3822', class: "text-error text-xs leading-tight", id: `${this.radioGroupId}-error`, "data-name": "radio-group-error-text" }, this.error_text))));
    }
    static get is() { return "at-radio-group"; }
    static get properties() {
        return {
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
                    "text": "Label of the radio group."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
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
                    "text": "Optional info icon with detailed tooltip description.\nDisplayed at right of label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "info_text"
            },
            "layout": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtRadioLayout",
                    "resolved": "\"column\" | \"grid\" | \"row\"",
                    "references": {
                        "AtRadioLayout": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-radio-group/at-radio-group.tsx",
                            "id": "src/components/at-radio-group/at-radio-group.tsx::AtRadioLayout"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Direction that the radio elements are placed"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "layout",
                "defaultValue": "'column'"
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
                    "text": "Disables the radio options but keeps the text readable. Use for global readonly form state."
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
                    "text": "Disables interaction with atui-radio elements when set"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "readonly"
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
                    "text": "Adds a required * to the label"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "required"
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
                    "text": "Short description or validation hint if required"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "hint_text"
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
                    "text": "Shown when 'invalid' prop is set"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "error_text"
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
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Shows the error text"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "invalid"
            },
            "options": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "AtIRadioOption[]",
                    "resolved": "AtIRadioOption[]",
                    "references": {
                        "AtIRadioOption": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-radio-group/at-radio-group.tsx",
                            "id": "src/components/at-radio-group/at-radio-group.tsx::AtIRadioOption"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Options displayed in the radio group."
                },
                "getter": false,
                "setter": false
            },
            "value": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "A string containing the Id of the currently selected radio"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "value"
            }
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
                    "text": "Emits an event when active radio element changes. `event.detail` is the ID of the active radio"
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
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
            }];
    }
    static get listeners() {
        return [{
                "name": "atuiChange",
                "method": "handleSlottedRadioChange",
                "target": undefined,
                "capture": false,
                "passive": false
            }];
    }
}
