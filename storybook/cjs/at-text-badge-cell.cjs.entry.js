'use strict';

var index = require('./index-CiVhNF3R.js');
var linkCellClasses = require('./link-cell-classes-B8BItcUk.js');

const AtTextBadgeCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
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
        return (index.h(index.Host, { key: '22722a9abeb621a519ec26cc43b11292fb840ad2', class: "flex h-full min-w-0 items-center" }, index.h("at-tooltip", { key: '2ef28516c71ca12ef6310a66ffb6dc7580520d7a', position: "top", disabled: !this.params.generateTooltip, class: "h-fit min-w-0 self-center" }, index.h("div", { key: '5badefb9dfff68aa267959d90be90b24aa655723', slot: "tooltip-trigger" }, index.h("span", { key: 'ddc2f2dec0abf9345bb693d79560dd2a0432783c', class: `${this.params.isLink ? linkCellClasses.LINK_CELL_CLASSES : ''} truncate`, "data-name": "text-badge-cell-text", onClick: () => this.params.click?.(this.params) }, this.textValue), this.badgeTextValue && (index.h("at-badge", { key: 'd70d20df13eb0f6c7dcfe044006fa8c62a2e8f0c', type: this.params.badgeType ?? 'info', class: "ml-4", label: this.badgeTextValue }))), this.params?.generateTooltip && (index.h("span", { key: 'fd7d97a27b969765d85822802c11325d7dd3208c', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
    }
};

exports.at_text_badge_cell = AtTextBadgeCell;
