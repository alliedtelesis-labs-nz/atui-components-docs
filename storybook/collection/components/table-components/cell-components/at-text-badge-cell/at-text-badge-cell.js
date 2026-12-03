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
        return (h(Host, { key: 'a71fbf37016ef293b2377cd770745af6a83eb247', class: "flex h-full min-w-0 items-center" }, h("at-tooltip", { key: 'ad8fa3cd2080b94248bcd924fb5b10a1102f3007', position: "top", disabled: !this.params.generateTooltip, class: "h-fit min-w-0 self-center" }, h("div", { key: '0d4cf026fb2abb6ea5368cf879add636fa82a57e', slot: "tooltip-trigger" }, h("span", { key: '48d40bdcab2d8ac9efce9596d282e12059e3bf9f', class: `${this.params.isLink ? LINK_CELL_CLASSES : ''} truncate`, "data-name": "text-badge-cell-text", onClick: () => this.params.click?.(this.params) }, this.textValue), this.badgeTextValue && (h("at-badge", { key: 'e41a9bde18ed728f1a6b77fe9268c8e44870dcaa', type: this.params.badgeType ?? 'info', class: "ml-4", label: this.badgeTextValue }))), this.params?.generateTooltip && (h("span", { key: '5d74564f8b9fb9b44e338b34feceeb235832f2b3', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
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
