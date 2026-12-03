'use strict';

var index = require('./index-COMZY49T.js');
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
        return (index.h(index.Host, { key: 'a71fbf37016ef293b2377cd770745af6a83eb247', class: "flex h-full min-w-0 items-center" }, index.h("at-tooltip", { key: 'ad8fa3cd2080b94248bcd924fb5b10a1102f3007', position: "top", disabled: !this.params.generateTooltip, class: "h-fit min-w-0 self-center" }, index.h("div", { key: '0d4cf026fb2abb6ea5368cf879add636fa82a57e', slot: "tooltip-trigger" }, index.h("span", { key: '48d40bdcab2d8ac9efce9596d282e12059e3bf9f', class: `${this.params.isLink ? linkCellClasses.LINK_CELL_CLASSES : ''} truncate`, "data-name": "text-badge-cell-text", onClick: () => this.params.click?.(this.params) }, this.textValue), this.badgeTextValue && (index.h("at-badge", { key: 'e41a9bde18ed728f1a6b77fe9268c8e44870dcaa', type: this.params.badgeType ?? 'info', class: "ml-4", label: this.badgeTextValue }))), this.params?.generateTooltip && (index.h("span", { key: '5d74564f8b9fb9b44e338b34feceeb235832f2b3', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
    }
};

exports.at_text_badge_cell = AtTextBadgeCell;
