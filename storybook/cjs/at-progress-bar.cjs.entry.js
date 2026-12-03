'use strict';

var index = require('./index-Dqio5Dbq.js');

const progressBarVariants = {
    success: 'bg-feedback-success-accent',
    warning: 'bg-feedback-warning-accent',
    error: 'bg-feedback-error-accent',
    info: 'bg-feedback-info-accent',
};
const statusVariants = {
    good: 'bg-[var(--chart-alert-1)]',
    warning: 'bg-[var(--chart-alert-2)]',
    bad: 'bg-[var(--chart-alert-3)]',
    unreachable: 'bg-[var(--chart-alert-4)]',
};
function fillClass(type, status) {
    return (statusVariants[status] ??
        progressBarVariants[type] ??
        progressBarVariants.info);
}
const AtProgressBar = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Percentage value of the progress bar.
     */
    percentage = 0;
    /**
     * Mode of the progress bar, either determinate or indeterminate (loading).
     */
    mode = 'determinate';
    /**
     * Type of the progress bar, which determines its color.
     */
    type = 'info';
    /**
     * Health state to colour the bar by, from the alert chart palette shared with
     * `at-health-dot` and the charts. Takes precedence over `type`. Use it where the
     * bar sits beside other health indicators, so they all show the same colour.
     */
    status;
    /**
     * Height of the progress bar
     */
    size = 'sm';
    /**
     * Accessible name for the progress bar, e.g. "Firmware upload". Required unless content in
     * the `label-before` slot names it, since a progressbar without a name is announced only as
     * a number. Takes precedence over the slotted label.
     */
    aria_label;
    get el() { return index.getElement(this); }
    progressBarId = `progress-bar-${Math.random().toString(36).substring(2, 11)}`;
    labelledBy;
    componentWillRender() {
        this.labelledBy = this.aria_label ? undefined : this.slottedLabelId();
    }
    slottedLabelId() {
        const slottedLabel = this.el.querySelector(':scope > [slot="label-before"]');
        if (!slottedLabel)
            return undefined;
        if (!slottedLabel.id) {
            slottedLabel.id = `${this.progressBarId}-label`;
        }
        return slottedLabel.id;
    }
    get clamped() {
        const n = Number(this.percentage);
        return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0;
    }
    get statusBarClass() {
        return `${this.size === 'lg' ? 'h-[16px]' : 'h-8'} flex items-stretch`;
    }
    get segments() {
        return `flex flex-grow items-stretch justify-center transition-[flex-grow,background-color] duration-500`;
    }
    renderIndeterminate() {
        return (index.h(index.Host, { role: "progressbar", "aria-label": this.aria_label, "aria-labelledby": this.labelledBy, "data-name": "progress-bar", "aria-busy": "true", "aria-valuemin": "0", "aria-valuemax": "100", class: this.statusBarClass }, index.h("slot", { name: "label-before" }), index.h("div", { class: "bg-surface-1 relative h-full w-full overflow-hidden rounded-full", "data-name": "progress-bar-track" }, index.h("div", { class: `${fillClass(this.type, this.status)} motion-safe:animate-progress-left absolute top-0 h-full`, style: {
                width: '30%',
                left: '-30%',
                willChange: 'left',
            }, "aria-hidden": "true" })), index.h("slot", { name: "label-after" })));
    }
    renderDeterminate() {
        const background = 100 - this.clamped;
        const fill = this.clamped;
        return (index.h(index.Host, { role: "progressbar", "aria-label": this.aria_label, "aria-labelledby": this.labelledBy, "data-name": "progress-bar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": this.clamped, class: this.statusBarClass }, index.h("slot", { name: "label-before" }), index.h("div", { class: "flex w-full flex-1 items-stretch justify-start overflow-hidden rounded-full", "data-name": "progress-bar-track" }, index.h("div", { class: `${this.segments} ${fillClass(this.type, this.status)}`, style: {
                flexBasis: fill.toString() + '%',
            }, "aria-hidden": "true" }), index.h("div", { class: `bg-surface-2 ${this.segments}`, style: {
                flexBasis: background.toString() + '%',
            }, "aria-hidden": "true" })), index.h("slot", { name: "label-after" })));
    }
    render() {
        return this.mode === 'indeterminate'
            ? this.renderIndeterminate()
            : this.renderDeterminate();
    }
};

exports.at_progress_bar = AtProgressBar;
