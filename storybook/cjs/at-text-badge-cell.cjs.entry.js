'use strict';

var index = require('./index-BuxbrL0b.js');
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
        return (index.h(index.Host, { key: '76cf015a7b47fbd96d85b578f4ab81eb03e7d7fb', class: "flex h-full min-w-0 items-center" }, index.h("at-tooltip", { key: 'e8a5576c482a780e91dc36c9abf437f432b16c5f', position: "top", disabled: !this.params.generateTooltip, class: "h-fit min-w-0 self-center" }, index.h("div", { key: '972c2c003243ecbf70324b1fa2b28abbddaa70ea', slot: "tooltip-trigger" }, index.h("span", { key: 'cca28df7f7be1912a8189c572f19a738b1e62dc2', class: `${this.params.isLink ? linkCellClasses.LINK_CELL_CLASSES : ''} truncate`, "data-name": "text-badge-cell-text", onClick: () => this.params.click?.(this.params) }, this.textValue), this.badgeTextValue && (index.h("at-badge", { key: 'e3608d31643ce13adf01a86a37368c0beda8f4f9', type: this.params.badgeType ?? 'info', class: "ml-4", label: this.badgeTextValue }))), this.params?.generateTooltip && (index.h("span", { key: '29d284939dec219b91d6152d8a246c6614a2ac41', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
    }
};

exports.at_text_badge_cell = AtTextBadgeCell;
