'use strict';

var index = require('./index-BJPn9LbC.js');
var relativeTimeLabel = require('./relative-time-label-Cl44YHvZ.js');

const AtRelativeDateTimeCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    relativeLabel = '';
    dateTimeLabel = '';
    init(params) {
        this.setValues(params);
    }
    refresh(params) {
        this.setValues(params);
        return true;
    }
    getGui() {
        return this.el;
    }
    setValues(params) {
        const sourceDateTime = params.getDateTime
            ? params.getDateTime(params.data)
            : params.value;
        const parsedDate = relativeTimeLabel.parseCellDateTime(sourceDateTime);
        if (!parsedDate) {
            this.relativeLabel = '';
            this.dateTimeLabel = '';
            return;
        }
        this.relativeLabel = relativeTimeLabel.getRelativeTimeLabel(parsedDate);
        this.dateTimeLabel = sourceDateTime;
    }
    render() {
        return (index.h(index.Host, { key: '20edf4514eedb3aa46ecf0b2971972bf4a8c7097', class: "flex h-full items-center" }, index.h("div", { key: 'c6872b2ad41020e83e42d4c48c4efadb62071656', class: "flex h-full flex-col justify-center" }, index.h("div", { key: 'f3159b9919596e25aa504e59c79d800f9c1a0a1e', class: "truncate text-sm leading-normal" }, this.relativeLabel), this.dateTimeLabel && (index.h("div", { key: 'e2a6e9d89521e29cb8762ddb368c7c7dfd4946e9', class: "text-med truncate text-[10px] leading-normal font-normal" }, this.dateTimeLabel)))));
    }
};

exports.at_relative_datetime_cell = AtRelativeDateTimeCell;
