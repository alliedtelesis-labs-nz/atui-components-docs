import { h, Host } from "@stencil/core";
import { LINK_CELL_CLASSES } from "../../utils/link-cell-classes";
/**
 * @category Data Tables
 * @description A basic text cell component for displaying simple text content in data tables. Provides consistent typography and overflow handling.
 */
export class AtTextCellComponent {
    el;
    containerStyles;
    textStyles;
    textClass;
    isLink;
    textValue;
    params;
    init(params) {
        const { size, color, textStyles, containerStyles, textClass, isLink } = params;
        this.textClass = textClass;
        this.isLink = isLink;
        this.containerStyles = containerStyles;
        if (typeof textStyles == 'function') {
            this.textStyles = textStyles(params);
        }
        else {
            this.textStyles = {
                fontSize: size || null,
                color: color || null,
                ...textStyles,
            };
        }
        this.setCellData(params);
    }
    getGui() {
        return this.el;
    }
    refresh(params) {
        this.setCellData(params);
        return true;
    }
    setCellData(params) {
        this.params = params;
        this.textValue = params.textTransform
            ? params.textTransform(params.data, params.value)
            : this.getTextValue(params);
    }
    // If you are using objects for the value, they will appear as [object Object].
    // This indicates that you may need to use a valueGetter (see ag-grid API),
    // with a different cell type - this one is designed for displaying a single string value.
    getTextValue(params) {
        const { value } = params;
        if (value === null || value === undefined) {
            return '';
        }
        if (Array.isArray(value)) {
            return value.filter(Boolean).join(',');
        }
        return String(value);
    }
    render() {
        return (h(Host, { key: 'aa29ced9aaa5a7e8dc7fe86d5a1fb49092f3886e', class: "flex h-full min-w-0 items-center" }, h("at-tooltip", { key: 'ac3a4495b5b08e5f3738dde216169ee18cab5da7', position: "right", disabled: !this.params.generateTooltip, class: "h-fit min-w-0 self-center" }, h("span", { key: '3f4662cf6396635a254fa80f064b7d0d8aa391bd', slot: "tooltip-trigger", "data-index": `column-${this.params.rowIndex}-data`, style: this.textStyles, class: `${this.isLink ? LINK_CELL_CLASSES : ''} ${this.textClass ?? ''} block truncate`, onClick: () => {
                if (this.params.click)
                    this.params.click(this.params);
            } }, this.textValue), this.params.generateTooltip && (h("span", { key: 'e9b4680df0de7b37d15434039397411fd66f005d', class: `${this.params.tooltipClass ?? ''} leading-normal` }, this.params.generateTooltip(this.params))))));
    }
    static get is() { return "at-text-cell"; }
    static get states() {
        return {
            "containerStyles": {},
            "textStyles": {},
            "textClass": {},
            "isLink": {},
            "textValue": {},
            "params": {}
        };
    }
    static get elementRef() { return "el"; }
}
