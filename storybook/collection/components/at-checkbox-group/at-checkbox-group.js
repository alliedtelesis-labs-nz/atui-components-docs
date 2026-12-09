import { h, Host, } from "@stencil/core";
import { classlist } from "../../utils/classlist";
const layoutVariantsConfig = {
    variants: {
        layout: {
            column: 'flex flex-col gap-4',
            row: 'flex',
            grid: 'grid grid-cols-3',
        },
    },
};
/**
 * ### ```interface CheckboxOptions```
 * ```
 *  id: string;
 *  label?: string;
 *  hint_text?: string;
 *  value?: boolean;
 * ```
 *
 * @category Form Controls
 * @description A checkbox group component for selecting multiple options from a predefined list. Provides grouped validation, labeling, and accessibility features for checkbox collections.
 * @slot - Used to place checkboxes manually when 'options' property is not set.
 */
export class AtCheckboxGroup {
    /**
     * Label of the checkbox group.
     */
    label;
    /**
     * Info icon with detailed tooltip description. Displayed at right of label.
     */
    info_text;
    /**
     * Hint to be placed below the label
     */
    hint_text;
    /**
     * Displayed when the input is invalid
     */
    error_text;
    /**
     * Disables interaction with the checkbox
     */
    disabled;
    syncSlottedDisabled() {
        if (this.options)
            return;
        this.el
            ?.querySelectorAll('at-checkbox')
            .forEach((checkboxEl) => {
            checkboxEl.disabled = this.disabled;
        });
    }
    /**
     * Shows the error text
     */
    invalid;
    /**
     * Adds a required * to the label
     */
    required;
    /**
     * Options displayed in the checkbox group.
     */
    options;
    updateSelected() {
        if (!this.options)
            return;
        const current = this.value ?? [];
        const next = this.options.reduce((selected, option) => {
            if (option.checked === true && !selected.includes(option.value)) {
                return [...selected, option.value];
            }
            if (option.checked === false && selected.includes(option.value)) {
                return selected.filter((value) => value !== option.value);
            }
            return selected;
        }, current);
        if (next !== current) {
            this.value = next;
        }
    }
    /**
     * Sets the layout of the checkbox-group
     */
    layout = 'column';
    /**
     * A list of strings, containing the Id's of the currently selected checkboxes
     */
    value = [];
    el;
    onValueChange() {
        if (!this.options) {
            this.syncSlottedChecked();
        }
    }
    /**
     * Emits an event containing the 'selected' prop when changed
     */
    atuiChange;
    hasLoaded = false;
    slottedCheckboxObserver = new MutationObserver((mutations) => {
        if (this.options)
            return;
        const addedCheckbox = mutations.some((mutation) => Array.from(mutation.addedNodes).some((node) => node instanceof HTMLElement &&
            (node.matches('at-checkbox') ||
                node.querySelector('at-checkbox') !== null)));
        if (addedCheckbox) {
            this.syncSlottedDisabled();
            this.syncSlottedChecked();
        }
    });
    connectedCallback() {
        if (this.hasLoaded)
            this.observeSlottedCheckboxes();
    }
    componentDidLoad() {
        this.hasLoaded = true;
        this.observeSlottedCheckboxes();
        if (!this.options) {
            requestAnimationFrame(() => {
                this.syncSlottedDisabled();
                this.syncSlottedChecked();
            });
        }
    }
    disconnectedCallback() {
        this.slottedCheckboxObserver.disconnect();
    }
    onSlottedCheckboxChange(event) {
        if (this.options)
            return;
        const target = event.target;
        if (target === this.el || target.tagName !== 'AT-CHECKBOX')
            return;
        this.handleChange(event, target.value);
    }
    observeSlottedCheckboxes() {
        this.slottedCheckboxObserver.observe(this.el, {
            childList: true,
            subtree: true,
        });
    }
    syncSlottedChecked() {
        this.el
            ?.querySelectorAll('at-checkbox')
            .forEach((checkboxEl) => {
            checkboxEl.checked =
                this.value?.includes(checkboxEl.value) ?? false;
        });
    }
    renderOptions() {
        const selected = this.value ?? [];
        return this.options.map((option) => (h("div", { class: "flex" }, h("at-checkbox", { value: option.value, label: option.label, hint_text: option.hint_text, checked: selected.includes(option.value), disabled: this.disabled, onAtuiChange: (event) => this.handleChange(event, option.value) }))));
    }
    handleChange(event, checkboxValue) {
        event.stopPropagation();
        const isChecked = event.detail;
        const current = this.value ?? [];
        if (isChecked && !current.includes(checkboxValue)) {
            this.value = [...current, checkboxValue];
        }
        else if (!isChecked) {
            this.value = current.filter((v) => v !== checkboxValue);
        }
        this.atuiChange.emit(this.value);
    }
    render() {
        const getLayoutClassname = classlist('gap-4 rounded-lg bg-surface-background p-4 [&_at-checkbox]:w-full', layoutVariantsConfig);
        const classname = getLayoutClassname({
            layout: this.layout,
        });
        return (h(Host, { key: '0fb59a37f3d654d5f630dffec20a422822711135', role: "group", "aria-label": this.label, "aria-description": this.info_text, class: "flex w-full flex-col" }, h("div", { key: '6b5c98c0aebc282cfcd6c1126f26759e53baeb39', class: "mb-4 flex flex-col empty:hidden" }, h("slot", { key: '4ff65f2fb34fcd4a874c6938c196ffa1ab231423', name: "label" }), (this.label || this.required || this.info_text) && (h("at-form-label", { key: '474906a2aa14fe4e73e03d21f013b28915705657', label: this.label, required: this.required, info_text: this.info_text })), this.hint_text && (h("span", { key: '877e931bbd68126950e95e8dc06ea43cbb076128', class: "text-muted inline-block text-xs leading-tight", "data-name": "checkbox-group-hint" }, this.hint_text))), h("div", { key: '4c349a3294b0892fd74e94653c510a46072625b7', class: classname, "data-name": "checkbox-group-options" }, h("slot", { key: 'ea8a003fc7e3c22d4b37d217cb81d1d47693dbc3' }), this.options && this.renderOptions()), this.error_text && this.invalid && (h("span", { key: '4e9c7efb2d1167327d4c4c856ce3f5bdfd3c9ac4', class: "text-error text-xs leading-tight", "data-name": "checkbox-group-error-text" }, this.error_text))));
    }
    static get is() { return "at-checkbox-group"; }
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
                    "text": "Label of the checkbox group."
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
                    "text": "Info icon with detailed tooltip description. Displayed at right of label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "info_text"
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
                    "text": "Hint to be placed below the label"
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
                    "text": "Displayed when the input is invalid"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "error_text"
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
                    "text": "Disables interaction with the checkbox"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "disabled"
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
                    "text": "Shows the error text"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "invalid"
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
            "options": {
                "type": "unknown",
                "mutable": false,
                "complexType": {
                    "original": "AtICheckboxOption[]",
                    "resolved": "AtICheckboxOption[]",
                    "references": {
                        "AtICheckboxOption": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-checkbox-group/at-checkbox-group.tsx",
                            "id": "src/components/at-checkbox-group/at-checkbox-group.tsx::AtICheckboxOption"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Options displayed in the checkbox group."
                },
                "getter": false,
                "setter": false
            },
            "layout": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtCheckboxLayout",
                    "resolved": "\"column\" | \"grid\" | \"row\"",
                    "references": {
                        "AtCheckboxLayout": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-checkbox-group/at-checkbox-group.tsx",
                            "id": "src/components/at-checkbox-group/at-checkbox-group.tsx::AtCheckboxLayout"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Sets the layout of the checkbox-group"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "layout",
                "defaultValue": "'column'"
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
                    "text": "A list of strings, containing the Id's of the currently selected checkboxes"
                },
                "getter": false,
                "setter": false,
                "defaultValue": "[]"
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
                    "text": "Emits an event containing the 'selected' prop when changed"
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
                "propName": "disabled",
                "methodName": "syncSlottedDisabled",
                "handlerOptions": {
                    "immediate": true
                }
            }, {
                "propName": "options",
                "methodName": "updateSelected",
                "handlerOptions": {
                    "immediate": true
                }
            }, {
                "propName": "value",
                "methodName": "onValueChange",
                "handlerOptions": {
                    "immediate": true
                }
            }];
    }
    static get listeners() {
        return [{
                "name": "atuiChange",
                "method": "onSlottedCheckboxChange",
                "target": undefined,
                "capture": false,
                "passive": false
            }];
    }
}
/**
 * @category Form Controls
 * @description A checkbox group component for selecting multiple options from a predefined list. Provides grouped validation, labeling, and accessibility features for checkbox collections.
 *
 * @slot - Used to place checkboxes manually when 'options' property is not set.
 */
