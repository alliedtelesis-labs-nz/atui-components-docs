import { r as registerInstance, a as getElement, h, H as Host } from './index-CV_ruOkk.js';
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
        return (h(Host, { key: '429fa1ca7759b00360c91ceceed245e1d680fabb', class: "flex h-full min-w-0 items-center" }, h("at-tooltip", { key: '213d32bf6736940d0d874347d76860d15fe17468', position: "top", disabled: !this.params.generateTooltip, class: "h-fit min-w-0 self-center" }, h("div", { key: 'af2a409c0b13d0c326e088544bac0ec00d351797', slot: "tooltip-trigger" }, h("span", { key: '80859380793d810c19e1c2ba9a05311207becdc5', class: `${this.params.isLink ? LINK_CELL_CLASSES : ''} truncate`, "data-name": "text-badge-cell-text", onClick: () => this.params.click?.(this.params) }, this.textValue), this.badgeTextValue && (h("at-badge", { key: '3840b18e1a87992d039efe51942199ce9854e17c', type: this.params.badgeType ?? 'info', class: "ml-4", label: this.badgeTextValue }))), this.params?.generateTooltip && (h("span", { key: '7bda6ca7e61213c74a7beb3101f4a46efa368dcd', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
    }
};

export { AtTextBadgeCell as at_text_badge_cell };
