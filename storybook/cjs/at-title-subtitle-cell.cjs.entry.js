'use strict';

var index = require('./index-COMZY49T.js');

const AtTitleSubtitleCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    params;
    title = '';
    subtitle = '';
    init(params) {
        this.setParams(params);
    }
    refresh(params) {
        this.setParams(params);
        return true;
    }
    getGui() {
        return this.el;
    }
    setParams(params) {
        this.params = params;
        if (params.title) {
            this.title = params.title(params.data);
        }
        else {
            this.title = params.data?.titleSubtitleCell?.title || '';
        }
        if (params.subtitle) {
            this.subtitle = params.subtitle(params.data);
        }
        else {
            this.subtitle = params.data?.titleSubtitleCell?.subtitle || '';
        }
    }
    render() {
        return (index.h(index.Host, { key: 'efd1f601fc846eb884cbe8c9872fd7c683170513', class: "flex h-full min-w-0 items-center" }, index.h("at-tooltip", { key: '3eac305dd958768375b5034893eb039cc4348893', position: "top", disabled: !this.params?.generateTooltip, class: "h-fit min-w-0 self-center" }, index.h("div", { key: 'e05df902e679a48c5aa88ff0075d2380b4cc2250', class: "flex flex-col justify-center", slot: "tooltip-trigger" }, index.h("div", { key: 'c649fd0a7d4206833b2253e052c5e049ddad95f9', class: "truncate text-sm leading-normal" }, this.title), index.h("div", { key: '9f36117e3137adadb80213093276045fdaa92ba0', class: "text-secondary truncate text-xs leading-normal font-normal" }, this.subtitle)), this.params?.generateTooltip && (index.h("span", { key: '07362ca887fadc58d0de5948e5a1d699b8333532', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
    }
};

exports.at_title_subtitle_cell = AtTitleSubtitleCell;
