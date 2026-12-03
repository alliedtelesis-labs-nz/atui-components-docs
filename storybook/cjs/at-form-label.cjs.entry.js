'use strict';

var index = require('./index-BaUGEiq0.js');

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
        return (index.h("div", { key: '52bf6e699938cc53f7527c36ec2273ae9653c149', class: "flex items-center gap-8", "data-name": "form-label" }, [
            (this.label || this.required) && (index.h("label", { key: '696fc61fdb45ea355b277b63a14d4a8fdd04458b', htmlFor: this.for ?? undefined, class: "flex gap-4" }, this.label, this.required && index.h("span", { key: '7bf63ec4af9552c26abb9093edc1d191fbf8e178', class: "text-error" }, "*"))),
            this.info_text && (index.h("at-tooltip", { key: '8f5ebedbb2b965806d47ed0c20bdfe1fd0273c0f', position: "right" }, index.h("at-icon", { key: '346f54ace66bf2ac92564589d48f12058d0ca385', slot: "tooltip-trigger", class: "fill-muted focus-visible:ring-active-glow inline-flex cursor-pointer rounded-full outline-none focus-visible:ring", name: "info", size: "1rem", tabindex: "0", role: "img", "aria-label": this.info_text, "data-name": "form-label-info" }), index.h("span", { key: 'a884dcf16abe274673f3d56b67833274ba5d43f6' }, this.info_text))),
        ]));
    }
};

exports.at_form_label = AtFormLabelComponent;
