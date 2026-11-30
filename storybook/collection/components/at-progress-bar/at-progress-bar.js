import { h, Host } from "@stencil/core";
const progressBarVariants = {
    success: 'bg-feedback-success-accent',
    warning: 'bg-feedback-warning-accent',
    error: 'bg-feedback-error-accent',
    info: 'bg-feedback-info-accent',
};
function fillClass(type) {
    return progressBarVariants[type] ?? progressBarVariants.info;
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
     * Type of the progress bar, which determines its color.
     */
    type = 'info';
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
        return (h(Host, { role: "progressbar", "aria-label": this.aria_label, "aria-labelledby": this.labelledBy, "data-name": "progress-bar", "aria-busy": "true", "aria-valuemin": "0", "aria-valuemax": "100", class: this.statusBarClass }, h("slot", { name: "label-before" }), h("div", { class: "bg-surface-1 relative h-full w-full overflow-hidden rounded-full", "data-name": "progress-bar-track" }, h("div", { class: `${fillClass(this.type)} motion-safe:animate-progress-left absolute top-0 h-full`, style: {
                width: '30%',
                left: '-30%',
                willChange: 'left',
            }, "aria-hidden": "true" })), h("slot", { name: "label-after" })));
    }
    renderDeterminate() {
        const background = 100 - this.clamped;
        const fill = this.clamped;
        return (h(Host, { role: "progressbar", "aria-label": this.aria_label, "aria-labelledby": this.labelledBy, "data-name": "progress-bar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": this.clamped, class: this.statusBarClass }, h("slot", { name: "label-before" }), h("div", { class: "flex w-full flex-1 items-stretch justify-start overflow-hidden rounded-full", "data-name": "progress-bar-track" }, h("div", { class: `${this.segments} ${fillClass(this.type)}`, style: {
                flexBasis: fill.toString() + '%',
            }, "aria-hidden": "true" }), h("div", { class: `bg-surface-2 ${this.segments}`, style: {
                flexBasis: background.toString() + '%',
            }, "aria-hidden": "true" })), h("slot", { name: "label-after" })));
    }
    render() {
        return this.mode === 'indeterminate'
            ? this.renderIndeterminate()
            : this.renderDeterminate();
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
                    "text": "Type of the progress bar, which determines its color."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "type",
                "defaultValue": "'info'"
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
            }
        };
    }
    static get elementRef() { return "el"; }
}
