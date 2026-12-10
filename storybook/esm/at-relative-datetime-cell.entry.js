import { r as registerInstance, a as getElement, h, H as Host } from './index-R_CrFXvz.js';
import { p as parseCellDateTime, g as getRelativeTimeLabel } from './relative-time-label-CLVJlEqK.js';

const AtRelativeDateTimeCell = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    get el() { return getElement(this); }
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
        const parsedDate = parseCellDateTime(sourceDateTime);
        if (!parsedDate) {
            this.relativeLabel = '';
            this.dateTimeLabel = '';
            return;
        }
        this.relativeLabel = getRelativeTimeLabel(parsedDate);
        this.dateTimeLabel = sourceDateTime;
    }
    render() {
        return (h(Host, { key: 'b77d6cf50eb77178f431b586d4630aa4be052d8d', class: "flex h-full items-center" }, h("div", { key: 'ff08b8577ea48c79b0675fecdc9570a11fb2611a', class: "flex h-full flex-col justify-center" }, h("div", { key: 'e2f4f599ff9df8e6511cd52c27ce0743ce2b369e', class: "truncate text-sm leading-normal" }, this.relativeLabel), this.dateTimeLabel && (h("div", { key: 'eb2f5ecca2547ad23bb097b26d5657c204b4669b', class: "text-med truncate text-[10px] leading-normal font-normal" }, this.dateTimeLabel)))));
    }
};

export { AtRelativeDateTimeCell as at_relative_datetime_cell };
