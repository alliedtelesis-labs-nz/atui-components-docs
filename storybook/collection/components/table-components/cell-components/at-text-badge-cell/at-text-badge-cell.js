import { h, Host } from "@stencil/core";
import { LINK_CELL_CLASSES } from "../../utils/link-cell-classes";
/**
 * @category Data Tables
 * @description A cell component for displaying a text with a badge. Set `isLink` and `click` to make the text a link to the row's record; the badge stays outside the link.
 */
export class AtTextBadgeCell {
    el;
    textValue;
    badgeTextValue;
    params;
    init(params) {
        this.applyParams(params);
    }
    getGui() {
        return this.el;
    }
    refresh(params) {
        this.applyParams(params);
        return true;
    }
    applyParams(params) {
        this.params = params;
        if (this.params.text) {
            this.textValue = this.params.text(params.data);
        }
        else {
            this.textValue = params.value?.text || '';
        }
        if (this.params.badgeText) {
            this.badgeTextValue = this.params.badgeText(params.data);
        }
        else {
            this.badgeTextValue = params.value?.badgeText || '';
        }
    }
    render() {
        return (h(Host, { key: '76cf015a7b47fbd96d85b578f4ab81eb03e7d7fb', class: "flex h-full min-w-0 items-center" }, h("at-tooltip", { key: 'e8a5576c482a780e91dc36c9abf437f432b16c5f', position: "top", disabled: !this.params.generateTooltip, class: "h-fit min-w-0 self-center" }, h("div", { key: '972c2c003243ecbf70324b1fa2b28abbddaa70ea', slot: "tooltip-trigger" }, h("span", { key: 'cca28df7f7be1912a8189c572f19a738b1e62dc2', class: `${this.params.isLink ? LINK_CELL_CLASSES : ''} truncate`, "data-name": "text-badge-cell-text", onClick: () => this.params.click?.(this.params) }, this.textValue), this.badgeTextValue && (h("at-badge", { key: 'e3608d31643ce13adf01a86a37368c0beda8f4f9', type: this.params.badgeType ?? 'info', class: "ml-4", label: this.badgeTextValue }))), this.params?.generateTooltip && (h("span", { key: '29d284939dec219b91d6152d8a246c6614a2ac41', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
    }
    static get is() { return "at-text-badge-cell"; }
    static get states() {
        return {
            "textValue": {},
            "badgeTextValue": {},
            "params": {}
        };
    }
    static get elementRef() { return "el"; }
}
