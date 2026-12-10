import { r as registerInstance, a as getElement, h, H as Host } from './index-R_CrFXvz.js';
import { L as LINK_CELL_CLASSES } from './link-cell-classes-CWHuGWOR.js';

const AtTextBadgeCell = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    get el() { return getElement(this); }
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
        return (h(Host, { key: '185d5c12d5cc6447694672308c46e1dcd5b5049a', class: "flex h-full min-w-0 items-center" }, h("at-tooltip", { key: 'd820c7507a8f06e2844a15d6e673a5cc9d3716aa', position: "top", disabled: !this.params.generateTooltip, class: "h-fit min-w-0 self-center" }, h("div", { key: 'c9237144dcd2fd53abb34ae4ac61a673fa28d412', slot: "tooltip-trigger" }, h("span", { key: 'd5b1b91394d74ef66826f256b52974fd6e4291c5', class: `${this.params.isLink ? LINK_CELL_CLASSES : ''} truncate`, "data-name": "text-badge-cell-text", onClick: () => this.params.click?.(this.params) }, this.textValue), this.badgeTextValue && (h("at-badge", { key: 'bab5cfff98056e3a7ed16386f3909f03f5d0c3e5', type: this.params.badgeType ?? 'info', class: "ml-4", label: this.badgeTextValue }))), this.params?.generateTooltip && (h("span", { key: '8e095862810117baa30c056a4e2246ff8259ca75', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
    }
};

export { AtTextBadgeCell as at_text_badge_cell };
