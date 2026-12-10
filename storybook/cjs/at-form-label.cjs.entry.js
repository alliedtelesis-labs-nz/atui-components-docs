'use strict';

var index = require('./index-CiVhNF3R.js');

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
        return (index.h("div", { key: '89bb03651f82507c592265f71603fd5697f2b73e', class: "flex flex-col", "data-name": "form-label-container" }, index.h("div", { key: 'c3c06740914220f50657778574c536c21a1d75f7', class: "flex items-center gap-8", "data-name": "form-label" }, [
            (this.label || this.required) && (index.h("label", { key: '7b61e3b2f789b5e931fddb31d2f6a731b8cfc257', htmlFor: this.for ?? undefined, class: "flex gap-4" }, this.label, this.required && (index.h("span", { key: '2f8b49b688d69ce0ca0aba7ad9db83a691904519', class: "text-error" }, "*")))),
            this.info_text && (index.h("at-tooltip", { key: '485a22c821f033a4810e66329e8e19668028e4f6', position: "right" }, index.h("at-icon", { key: '06d06148dcc1082558a5436fded14b5653619b9a', slot: "tooltip-trigger", class: "fill-muted focus-visible:ring-active-glow inline-flex cursor-pointer rounded-full outline-none focus-visible:ring", name: "info", size: "1rem", tabindex: "0", role: "img", "aria-label": this.info_text, "data-name": "form-label-info" }), index.h("span", { key: '8e86163f870aa0cbe50e0c43e477b744bf976d73' }, this.info_text))),
        ]), this.hint_text && (index.h("span", { key: '58d29028d716068bc39188e4c7a04b91cae44075', class: "text-muted mb-2 inline-block text-xs leading-tight", "data-name": "form-label-hint" }, this.hint_text))));
    }
};

exports.at_form_label = AtFormLabelComponent;
