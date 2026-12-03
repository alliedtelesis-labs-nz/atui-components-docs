import { Host, h } from "@stencil/core";
import { fetchTranslations } from "../../../utils/translation";
const dotVariants = {
    pending: 'bg-disabled-foreground/40 h-8 w-8',
    // The glow marks "you are here" without relying on colour alone — the same
    // ring the design system uses for focus.
    current: 'bg-active-accent ring-active-glow h-12 w-12 ring',
    // Completed means "behind you", not "validated" — the stepper cannot know
    // whether a step's form passed, so it stays on the active accent and leaves
    // success/error semantics to the explicit host-set states.
    completed: 'bg-active-accent h-12 w-12',
    success: 'bg-feedback-success-accent h-12 w-12',
    error: 'bg-feedback-error-accent h-12 w-12',
    // Dashed and hollow is the affordance that reads as "passed over" rather
    // than "not reached", which a plain hollow dot would not distinguish.
    skipped: 'border-muted h-12 w-12 border border-dashed bg-transparent',
};
// The connector takes the state of the step behind it, so the rail itself shows
// where the flow succeeded, failed or was passed over.
const connectorVariants = {
    pending: 'border-muted',
    current: 'border-muted',
    completed: 'border-active-accent',
    success: 'border-feedback-success-accent',
    error: 'border-feedback-error-accent',
    skipped: 'border-muted',
};
const labelVariants = {
    pending: 'text-secondary',
    current: 'text-foreground font-medium',
    completed: 'text-foreground',
    success: 'text-foreground',
    error: 'text-error font-medium',
    skipped: 'text-secondary',
};
/**
 * @category Navigation
 * @description A single step within an `at-stepper`. Renders a state dot and the connector running to the next step, with a label and optional description. Its `state`, `index` and `is_last` are normally assigned by the parent `at-stepper`; set them directly only when driving the stepper entirely from markup.
 *
 * @slot - Additional content beneath the label, such as a description or inline form.
 */
export class AtStepperItem {
    el;
    translations;
    async componentWillLoad() {
        this.translations = await fetchTranslations(this.el);
    }
    /**
     * Label for the step.
     */
    label;
    /**
     * Supporting line beneath the label.
     */
    description;
    /**
     * State of the step. Assigned by the parent `at-stepper` from its `current`
     * index unless set explicitly — an explicit value always wins, which is how a
     * step reports `error` or `skipped`.
     */
    state = 'pending';
    /**
     * Zero-based position of the step, assigned by the parent.
     */
    index = 0;
    /**
     * Whether this is the final step, assigned by the parent. In a vertical
     * stepper the last step draws no connector. In a horizontal one every step
     * takes an equal share of the width, and the last step's connector runs to
     * the end of its share.
     */
    is_last = false;
    /**
     * Marks the step as optional, which allows it to be skipped in linear mode.
     */
    optional = false;
    /**
     * Layout of the parent stepper, assigned by it.
     */
    orientation = 'horizontal';
    /**
     * Whether the step can be navigated to directly. Assigned by the parent from
     * its linear/non-linear mode.
     */
    navigable = false;
    renderMarker() {
        return (h("span", { class: "flex h-24 w-24 shrink-0 items-center justify-center rounded-full", "data-name": "stepper-marker", "aria-hidden": "true" }, h("span", { class: `rounded-full ${dotVariants[this.state]}`, "data-name": "stepper-dot" })));
    }
    renderConnector() {
        if (this.is_last && this.orientation === 'vertical') {
            return null;
        }
        return (h("span", { "aria-hidden": "true", "data-name": "stepper-connector",
            // The negative margin pulls the line into the transparent
            // padding of the marker box either side of it, so the rail meets
            // the dots rather than stopping short of them.
            class: `${this.orientation === 'vertical'
                ? '-my-4 w-0 flex-1 border-l-2'
                : '-mx-4 h-0 min-w-16 flex-1 border-t-2'} ${connectorVariants[this.state]}` }));
    }
    render() {
        const isVertical = this.orientation === 'vertical';
        return (h(Host, { key: '47bc70b400267fbf61bc480d6a6a2d32f1ecfd6b', role: "listitem", "aria-current": this.state === 'current' ? 'step' : undefined, "data-state": this.state, "data-name": "stepper-item", class: `flex min-w-0 ${isVertical
                ? 'flex-row items-stretch gap-8'
                : 'flex-1 flex-col gap-4'} ${this.navigable ? 'cursor-pointer' : ''}` }, h("span", { key: 'a1e54f36a692e87789683c1b2a66a4ff4d2dcee6', class: `flex shrink-0 ${isVertical
                ? 'w-24 flex-col items-center'
                : 'items-center'}`, "data-name": "stepper-rail" }, this.renderMarker(), this.renderConnector()), h("span", { key: '6615c390be0252fb12f90488424d1fbb5f9215e1', class: `flex min-w-0 flex-col gap-2 ${isVertical ? (this.is_last ? '' : 'pb-16') : 'pr-16'}` }, h("span", { key: 'd9708d00c30b0da1ae8a38228717425db30d4996', class: `truncate text-sm font-medium ${labelVariants[this.state]} ${this.navigable
                ? 'focus-visible:ring-active-glow rounded-sm outline-0 focus-visible:ring'
                : ''}`, "data-name": "stepper-label", role: this.navigable ? 'button' : undefined, tabindex: this.navigable ? 0 : undefined }, this.label, this.optional && (h("span", { key: 'c0e9519e7dfaf59ab5cdd820f1681a353a8c7d10', class: "text-secondary ml-4 text-xs font-normal", "data-name": "stepper-optional" }, this.translations.ATUI.STEPPER.OPTIONAL)), this.state === 'skipped' && (h("at-badge", { key: '94f5f780a476b54b7b141d08d1612fe61852f608', class: "ml-4", label: this.translations.ATUI.STEPPER.SKIPPED, size: "sm", "data-name": "stepper-skipped" }))), this.description && (h("span", { key: 'd7164ecf3157394e27bb5d45eb4be9a8a6fea123', class: "text-secondary truncate text-xs", "data-name": "stepper-description" }, this.description)), h("slot", { key: 'fa6b29963156ce51c9766e36b77918815b0b073d' }))));
    }
    static get is() { return "at-stepper-item"; }
    static get properties() {
        return {
            "label": {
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
                    "text": "Label for the step."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
            },
            "description": {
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
                    "text": "Supporting line beneath the label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "description"
            },
            "state": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "AtStepperItemState",
                    "resolved": "\"completed\" | \"current\" | \"error\" | \"pending\" | \"skipped\" | \"success\"",
                    "references": {
                        "AtStepperItemState": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-stepper/at-stepper-item/at-stepper-item.tsx",
                            "id": "src/components/at-stepper/at-stepper-item/at-stepper-item.tsx::AtStepperItemState"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "State of the step. Assigned by the parent `at-stepper` from its `current`\nindex unless set explicitly \u2014 an explicit value always wins, which is how a\nstep reports `error` or `skipped`."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "state",
                "defaultValue": "'pending'"
            },
            "index": {
                "type": "number",
                "mutable": true,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Zero-based position of the step, assigned by the parent."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "index",
                "defaultValue": "0"
            },
            "is_last": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Whether this is the final step, assigned by the parent. In a vertical\nstepper the last step draws no connector. In a horizontal one every step\ntakes an equal share of the width, and the last step's connector runs to\nthe end of its share."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "is_last",
                "defaultValue": "false"
            },
            "optional": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Marks the step as optional, which allows it to be skipped in linear mode."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "optional",
                "defaultValue": "false"
            },
            "orientation": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "AtStepperOrientation",
                    "resolved": "\"horizontal\" | \"vertical\"",
                    "references": {
                        "AtStepperOrientation": {
                            "location": "local",
                            "path": "/home/runner/work/atui-components/atui-components/atui-components-stencil/src/components/at-stepper/at-stepper-item/at-stepper-item.tsx",
                            "id": "src/components/at-stepper/at-stepper-item/at-stepper-item.tsx::AtStepperOrientation"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Layout of the parent stepper, assigned by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "orientation",
                "defaultValue": "'horizontal'"
            },
            "navigable": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Whether the step can be navigated to directly. Assigned by the parent from\nits linear/non-linear mode."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "navigable",
                "defaultValue": "false"
            }
        };
    }
    static get states() {
        return {
            "translations": {}
        };
    }
    static get elementRef() { return "el"; }
}
