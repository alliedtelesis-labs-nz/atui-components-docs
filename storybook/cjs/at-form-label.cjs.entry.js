'use strict';

var index = require('./index-C-DTFreU.js');

const AtFormLabelComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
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
        return (index.h("div", { key: 'b82f688918d2bdeff4a3cb6bde5bcbaccf8f2e8f', class: "flex flex-col", "data-name": "form-label-container" }, index.h("div", { key: '15855ca6cc4f00bdd3a268ad613ecaf7096f4004', class: "flex items-center gap-8", "data-name": "form-label" }, [
            (this.label || this.required) && (index.h("label", { key: 'a2f899dfd2bff981d5fef0f750785e25f99dad03', htmlFor: this.for ?? undefined, class: "flex gap-4" }, this.label, this.required && (index.h("span", { key: 'a3307b2c807d6404ec8c2bbdf41e66ce076816f1', class: "text-error" }, "*")))),
            this.info_text && (index.h("at-tooltip", { key: '665d3350a5d5dc376470f43f8cb10fc7aba1add8', position: "right" }, index.h("at-icon", { key: '629763927d127392971f561ab4f01901f28ebb23', slot: "tooltip-trigger", class: "fill-muted focus-visible:ring-active-glow inline-flex cursor-pointer rounded-full outline-none focus-visible:ring", name: "info", size: "1rem", tabindex: "0", role: "img", "aria-label": this.info_text, "data-name": "form-label-info" }), index.h("span", { key: 'd99354f656ece4dbc229baeab751ddcdddfd44f1' }, this.info_text))),
        ]), this.hint_text && (index.h("span", { key: '9a82917fc25989c625c8609626309972defff09b', class: "text-muted mb-2 inline-block text-xs leading-tight", "data-name": "form-label-hint" }, this.hint_text))));
    }
};

exports.at_form_label = AtFormLabelComponent;
