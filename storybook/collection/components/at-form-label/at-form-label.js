import { h } from "@stencil/core";
/**
 * @category Form Controls
 * @description A form label component that provides accessible labeling with optional required indicators, info tooltips and hint text. Designed for use with form inputs, and for labelling a group of controls that has no input of its own.
 */
export class AtFormLabelComponent {
    /**
     * Label that appears before the info icon.
     */
    label;
    /**
     * When true, there will be a red star on the label.
     */
    required;
    /**
     * The text to be contained in the tooltip.
     */
    info_text;
    /**
     * Short helper text shown under the label.
     */
    hint_text;
    /**
     * Placed in the 'for' attribute on the label element
     */
    for;
    render() {
        return (h("div", { key: '5b8ff8fbefcca805c20a54c22c656128f855d156', class: "flex flex-col", "data-name": "form-label-container" }, h("div", { key: '84cc8d6d8ebc54bbbfad0bf8f6e5462eca23ac94', class: "flex items-center gap-8", "data-name": "form-label" }, [
            (this.label || this.required) && (h("label", { key: '72627b5b7db292d26c5a95ef5f7ac80cf3231b7f', htmlFor: this.for ?? undefined, class: "flex gap-4" }, this.label, this.required && (h("span", { key: '45a46baf39cd2eb4746ea1df891505069b9f2cb6', class: "text-error" }, "*")))),
            this.info_text && (h("at-tooltip", { key: 'f548a00d48ef83ed0ef1ad8c2000a14601d7bdf2', position: "right" }, h("at-icon", { key: '357373b1b1fd34533b1801fc1b1e7e70e20f5f0b', slot: "tooltip-trigger", class: "fill-muted focus-visible:ring-active-glow inline-flex cursor-pointer rounded-full outline-none focus-visible:ring", name: "info", size: "1rem", tabindex: "0", role: "img", "aria-label": this.info_text, "data-name": "form-label-info" }), h("span", { key: '31015b6f91b9d41b8b4f62f7ffbb2f4ca2462d6d' }, this.info_text))),
        ]), this.hint_text && (h("span", { key: '7f434bc8ff269f3a42eac68fe5bf53fceae7a9ce', class: "text-muted mb-2 inline-block text-xs leading-tight", "data-name": "form-label-hint" }, this.hint_text))));
    }
    static get is() { return "at-form-label"; }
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
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Label that appears before the info icon."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
            },
            "required": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "When true, there will be a red star on the label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "required"
            },
            "info_text": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "The text to be contained in the tooltip."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "info_text"
            },
            "hint_text": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Short helper text shown under the label."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "hint_text"
            },
            "for": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Placed in the 'for' attribute on the label element"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "for"
            }
        };
    }
}
