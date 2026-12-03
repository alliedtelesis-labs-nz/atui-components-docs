import { h, Host } from "@stencil/core";
const progressBarVariants = {
    success: 'bg-success-muted',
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
/**
 * @category Data Visualization
 * @description A progress bar component for displaying percentage values or progress loading, with customizable colors and sizes.
 * @slot label-before - Placed before the progress bar to add custom label content.
 * @slot label-after - Placed after the progress bar to add custom label content.
 */
export class AtProgressBar {
    /**
     * Percentage value of the progress bar.
     */
    percentage = 0;
    /**
     * Mode of the progress bar, either determinate or indeterminate (loading).
     */
    mode = 'determinate';
    /**
     * Type of the progress bar, which determines its color. `success`, and every completed step,
     * fills in the muted success green, lighter than the success accent, so
     * finished work recedes behind warnings and errors. That green is low contrast against the
     * track, so pair the bar with a label that states the outcome.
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
    /**
     * Splits the bar into this many equal steps, for work that moves through named stages
     * (for example Stage, Reboot, Verify). Leave unset, or below 2, for a continuous bar driven
     * by `percentage`. Ignored in indeterminate mode.
     */
    steps;
    /**
     * The step in progress, or the step the work ended on, counted from 1. Earlier steps fill
     * in the success colour, this step fills in the `status` colour when set and the `type`
     * colour otherwise, and later steps stay empty.
     * 0 leaves every step empty. Only read when `steps` is set.
     */
    current_step = 0;
    el;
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
        return (h(Host, { role: "progressbar", "aria-label": this.aria_label, "aria-labelledby": this.labelledBy, "data-name": "progress-bar", "aria-busy": "true", "aria-valuemin": "0", "aria-valuemax": "100", class: this.statusBarClass }, h("slot", { name: "label-before" }), h("div", { class: "bg-surface-1 relative h-full w-full overflow-hidden rounded-full", "data-name": "progress-bar-track" }, h("div", { class: `${fillClass(this.type, this.status)} motion-safe:animate-progress-left absolute top-0 h-full`, style: {
                width: '30%',
                left: '-30%',
                willChange: 'left',
            }, "aria-hidden": "true" })), h("slot", { name: "label-after" })));
    }
    renderDeterminate() {
        const background = 100 - this.clamped;
        const fill = this.clamped;
        return (h(Host, { role: "progressbar", "aria-label": this.aria_label, "aria-labelledby": this.labelledBy, "data-name": "progress-bar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": this.clamped, class: this.statusBarClass }, h("slot", { name: "label-before" }), h("div", { class: "flex w-full flex-1 items-stretch justify-start overflow-hidden rounded-full", "data-name": "progress-bar-track" }, h("div", { class: `${this.segments} ${fillClass(this.type, this.status)}`, style: {
                flexBasis: fill.toString() + '%',
            }, "aria-hidden": "true" }), h("div", { class: `bg-surface-2 ${this.segments}`, style: {
                flexBasis: background.toString() + '%',
            }, "aria-hidden": "true" })), h("slot", { name: "label-after" })));
    }
    get stepCount() {
        const n = Math.floor(Number(this.steps));
        return Number.isFinite(n) && n > 1 ? n : 0;
    }
    get clampedStep() {
        const n = Math.floor(Number(this.current_step));
        return Number.isFinite(n)
            ? Math.min(this.stepCount, Math.max(0, n))
            : 0;
    }
    stepState(step) {
        if (step < this.clampedStep)
            return 'complete';
        return step === this.clampedStep ? 'current' : 'pending';
    }
    stepFill(state) {
        if (state === 'complete')
            return fillClass('success');
        return state === 'current'
            ? fillClass(this.type, this.status)
            : 'bg-surface-0';
    }
    renderSteps() {
        const steps = Array.from({ length: this.stepCount }, (_, i) => i + 1);
        return (h(Host, { role: "progressbar", "aria-label": this.aria_label, "aria-labelledby": this.labelledBy, "data-name": "progress-bar", "aria-valuemin": "0", "aria-valuemax": this.stepCount, "aria-valuenow": this.clampedStep, class: this.statusBarClass }, h("slot", { name: "label-before" }), h("div", { class: "flex w-full flex-1 items-stretch gap-2", "data-name": "progress-bar-track" }, steps.map((step) => {
            const state = this.stepState(step);
            return (h("div", { class: `flex-1 rounded-full transition-[background-color] duration-500 ${this.stepFill(state)}`, "data-name": "progress-bar-step", "data-state": state, "aria-hidden": "true" }));
        })), h("slot", { name: "label-after" })));
    }
    render() {
        if (this.mode === 'indeterminate')
            return this.renderIndeterminate();
        return this.stepCount ? this.renderSteps() : this.renderDeterminate();
    }
    static get is() { return "at-progress-bar"; }
    static get properties() {
        return {
            "percentage": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Percentage value of the progress bar."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "percentage",
                "defaultValue": "0"
            },
            "mode": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'determinate' | 'indeterminate'",
                    "resolved": "\"determinate\" | \"indeterminate\"",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Mode of the progress bar, either determinate or indeterminate (loading)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "mode",
                "defaultValue": "'determinate'"
            },
            "type": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtProgressBarType",
                    "resolved": "\"error\" | \"info\" | \"success\" | \"warning\"",
                    "references": {
                        "AtProgressBarType": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-progress-bar/at-progress-bar.tsx",
                            "id": "src/components/at-progress-bar/at-progress-bar.tsx::AtProgressBarType"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Type of the progress bar, which determines its color. `success`, and every completed step,\nfills in the muted success green, lighter than the success accent, so\nfinished work recedes behind warnings and errors. That green is low contrast against the\ntrack, so pair the bar with a label that states the outcome."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "type",
                "defaultValue": "'info'"
            },
            "status": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtProgressBarStatus",
                    "resolved": "\"bad\" | \"good\" | \"unreachable\" | \"warning\"",
                    "references": {
                        "AtProgressBarStatus": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-progress-bar/at-progress-bar.tsx",
                            "id": "src/components/at-progress-bar/at-progress-bar.tsx::AtProgressBarStatus"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Health state to colour the bar by, from the alert chart palette shared with\n`at-health-dot` and the charts. Takes precedence over `type`. Use it where the\nbar sits beside other health indicators, so they all show the same colour."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "status"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "AtProgressBarSize",
                    "resolved": "\"lg\" | \"sm\"",
                    "references": {
                        "AtProgressBarSize": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-progress-bar/at-progress-bar.tsx",
                            "id": "src/components/at-progress-bar/at-progress-bar.tsx::AtProgressBarSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Height of the progress bar"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size",
                "defaultValue": "'sm'"
            },
            "aria_label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Accessible name for the progress bar, e.g. \"Firmware upload\". Required unless content in\nthe `label-before` slot names it, since a progressbar without a name is announced only as\na number. Takes precedence over the slotted label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria_label"
            },
            "steps": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Splits the bar into this many equal steps, for work that moves through named stages\n(for example Stage, Reboot, Verify). Leave unset, or below 2, for a continuous bar driven\nby `percentage`. Ignored in indeterminate mode."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "steps"
            },
            "current_step": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The step in progress, or the step the work ended on, counted from 1. Earlier steps fill\nin the success colour, this step fills in the `status` colour when set and the `type`\ncolour otherwise, and later steps stay empty.\n0 leaves every step empty. Only read when `steps` is set."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "current_step",
                "defaultValue": "0"
            }
        };
    }
    static get elementRef() { return "el"; }
}
