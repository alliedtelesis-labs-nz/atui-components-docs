'use strict';

var index = require('./index-nAdgHa5m.js');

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
     * Placed in the 'for' attribute on the label element
     */
    for;
    render() {
        return (index.h("div", { key: 'fcd2b028c102d5a8ffb33113a71e52856002c7d5', class: "flex items-center gap-8", "data-name": "form-label" }, [
            (this.label || this.required) && (index.h("label", { key: '005d8e107b1d9ed0f3fbe60b6bb506242652324d', htmlFor: this.for ?? undefined, class: "flex gap-4" }, this.label, this.required && index.h("span", { key: '5f3ad0db018296c23295d644f4df258cac956976', class: "text-error" }, "*"))),
            this.info_text && (index.h("at-tooltip", { key: 'dae648041c6a23f75a85bf4a5f7c025d0fb3152a', position: "right" }, index.h("at-icon", { key: 'd4b7aa728a58bd3388bf3e45b4dcf9fdb1c7ecca', slot: "tooltip-trigger", class: "fill-muted focus-visible:ring-active-glow inline-flex cursor-pointer rounded-full outline-none focus-visible:ring", name: "info", size: "1rem", tabindex: "0", role: "img", "aria-label": this.info_text, "data-name": "form-label-info" }), index.h("span", { key: '11d7ac200d30618e5c761b7ed3cc6c3c190d1ad7' }, this.info_text))),
        ]));
    }
};

exports.at_form_label = AtFormLabelComponent;
