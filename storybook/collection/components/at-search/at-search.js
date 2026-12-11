import { h, Host, } from "@stencil/core";
import { getElementTranslations } from "../../utils/translation";
/**
 * @category Form Controls
 * @description A search component for filtering data.
 */
export class AtSearch {
    /**
     * Label text above the search bar.
     */
    label;
    /**
     * Hint text for the input, appears below the search bar.
     */
    hint_text;
    /**
     * Tooltip description, shown as an info icon at the right of the search box.
     */
    info_text;
    /**
     * Placeholder text inside the search component.
     */
    placeholder;
    /**
     * String content of the search.
     */
    model;
    searchEl;
    el;
    inputId = `search-${Math.random().toString(36).substring(2, 11)}`;
    translations;
    componentWillLoad() {
        this.translations = getElementTranslations(this.el);
    }
    get hasValue() {
        return this.model !== '' && this.model !== undefined;
    }
    get hintId() {
        return `${this.inputId}-hint`;
    }
    /**
     * Emits an event when the input is changed. Used by atui-table.
     */
    atuiChange;
    onChangeFn() {
        this.atuiChange.emit(this.searchEl.value);
        this.model = this.searchEl.value;
    }
    clearFn() {
        this.searchEl.value = '';
        this.atuiChange.emit(this.searchEl.value);
        this.model = '';
        this.searchEl.focus();
    }
    render() {
        return (h(Host, { key: 'beef7442cdeebc91b23a847e88db96e9d7cec6f2' }, this.label && (h("at-form-label", { key: '951d6ff441d57a4701d00e365ed161429041b33c', label: this.label, for: this.inputId })), h("div", { key: 'd852ddde7f710dc85422646f195247b013391fdf', class: "border-input bg-input-background focus-within:border-active-accent focus-within:ring-active-glow rounded-input h-input min-h-input relative flex flex-row items-center justify-center border transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out focus-within:z-10 focus-within:ring" }, h("at-icon", { key: '14760ceb1d59041ae12c6d60641c99d5c51a7c79', class: "fill-foreground px-8", name: "search" }), h("input", { key: 'c1f749c179cfc30d765790ef5b9aa3dfd6cd17b2', id: this.inputId, role: "searchbox", "aria-label": this.label
                ? undefined
                : this.placeholder ||
                    this.translations?.ATUI?.SEARCH, "aria-describedby": this.hint_text ? this.hintId : undefined, tabindex: "0", class: "mr-4 h-full w-full min-w-0 bg-transparent p-0 leading-[30px] text-ellipsis focus:border-none focus:outline-none", placeholder: this.placeholder, value: this.model, autocomplete: "off", name: "search", onInput: () => this.onChangeFn(), ref: (el) => (this.searchEl = el) }), h("div", { key: '6488fcf3555b14f7fc50e5beab57ed43083e0fba', class: `mt-2 transition-[opacity] duration-150 ease-in-out ${this.hasValue
                ? 'pr-4 opacity-100'
                : 'pointer-events-none pr-0 opacity-0'}`, "aria-hidden": this.hasValue ? undefined : 'true', inert: !this.hasValue }, h("at-button", { key: '104f23cecffdf2fd7467bbfdeacac8c8533ba80a', size: "sm", type: "secondaryText", "aria-label": this.translations?.ATUI?.CLEAR_SEARCH, onAtuiClick: () => this.clearFn(), "data-name": "search-clear" }, h("at-icon", { key: 'e61be7023efc31aa9d0db89a432a43049e346ae8', slot: "icon", name: "cancel" }))), this.info_text && (h("div", { key: '54730ddb8002badea1b45ff6428f6a5a5576a585', class: "flex items-center pr-8", "data-name": "search-info" }, h("at-tooltip", { key: '5e01ccb2b673083855e29929c8765c03d7f987a3', position: "top" }, h("at-icon", { key: '905db1b01dcdf116c81fabd1fc877224b0e001e3', slot: "tooltip-trigger", class: "fill-muted cursor-pointer", name: "info", size: "1rem" }), h("span", { key: '40f141770c67fd7677cf181d6c584c6d1dded4ff' }, this.info_text))))), this.hint_text && (h("span", { key: 'cc67155a22f4856024dd53964b8a15e4dcfdfba1', id: this.hintId, class: "text-secondary mt-4 truncate text-xs !leading-normal font-normal empty:hidden", "data-name": "search-hint" }, this.hint_text))));
    }
    static get is() { return "at-search"; }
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
                    "text": "Label text above the search bar."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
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
                    "text": "Hint text for the input, appears below the search bar."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "hint_text"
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
                    "text": "Tooltip description, shown as an info icon at the right of the search box."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "info_text"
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
                    "text": "Placeholder text inside the search component."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "placeholder"
            },
            "model": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "String content of the search."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "model"
            }
        };
    }
    static get states() {
        return {
            "searchEl": {}
        };
    }
    static get events() {
        return [{
                "method": "atuiChange",
                "name": "atChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emits an event when the input is changed. Used by atui-table."
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                }
            }];
    }
    static get elementRef() { return "el"; }
}
