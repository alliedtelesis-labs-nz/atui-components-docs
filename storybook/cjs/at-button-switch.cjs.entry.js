'use strict';

var index = require('./index-BKYJP74Y.js');
var describedBy = require('./described-by-DvQTua3Z.js');
var classlist = require('./classlist-BPb95vgj.js');
var slottedLabelId = require('./slotted-label-id-D9J5SVli.js');
var translation = require('./translation-BGAsyBVM.js');

const variantsConfig = {
    variants: {
        active: {
            true: 'bg-active-background text-active-foreground',
            false: 'text-foreground',
        },
        disabled: {
            true: 'text-disabled hover:text-disabled pointer-events-none',
            false: null,
        },
    },
};
const getButtonClasses = classlist.classlist('focus-visible:border-active-accent focus-visible:ring-active-glow relative flex h-[30px] items-center gap-4 rounded-input border border-solid border-transparent px-12 py-8 leading-none font-normal transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out outline-none focus-visible:z-20 focus-visible:ring focus-visible:ring-offset-0', variantsConfig);
const AtButtonSwitchComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiChange = index.createEvent(this, "atuiChange", 7);
    }
    /**
     * Label displayed alongside the toggle.
     */
    label;
    /**
     * Optional info icon with detailed tooltip description.
     *
     * Displayed at right of label.
     */
    info_text;
    /**
     * Short description or validation hint if required.
     */
    hint_text;
    /**
     * Disable interaction with the toggle.
     */
    disabled;
    /**
     * Set the toggles state.
     */
    value = false;
    get el() { return index.getElement(this); }
    translations;
    toggleId = `toggle-${Math.random().toString(36).substring(2, 11)}`;
    labelId = `${this.toggleId}-label`;
    slottedLabelId;
    componentWillRender() {
        this.slottedLabelId = slottedLabelId.slottedLabelId(this.el, `${this.toggleId}-slotted-label`);
    }
    /**
     * Emits an event when toggled with `event.detail` being true if the switch is enabled
     */
    atuiChange;
    componentWillLoad() {
        translation.fetchTranslations(this.el).then((translations) => {
            this.translations = translations;
        });
    }
    onToggle(change) {
        this.value = change;
        this.atuiChange.emit(change);
    }
    render() {
        const onButtonClasses = getButtonClasses({
            active: this.value === true,
            disabled: this.disabled,
        });
        const offButtonClasses = getButtonClasses({
            active: this.value === false,
            disabled: this.disabled,
        });
        return (index.h(index.Host, { key: '956cfe240ec391fed051f68cb0a4373fa97841b9', id: `${this.toggleId}-host`, role: "radiogroup", "aria-describedby": describedBy.describedBy(this.hint_text && `${this.toggleId}-hint`), "aria-labelledby": this.label ? this.labelId : this.slottedLabelId }, index.h("div", { key: '31dbaa0c1345ab2e1225e3982a7348e29ae0bf8f', class: "mb-4 flex flex-col empty:hidden" }, index.h("slot", { key: '81f54d6ec2461f28380d16ec72f0842ac2742784', name: "label" }), (this.label || this.info_text) && (index.h("at-form-label", { key: '90abdb2ecc9cb89475c522b0dabbabb1848ef427', id: this.labelId, label: this.label, info_text: this.info_text })), this.hint_text && (index.h("span", { key: '3e11c9bc0707a9a2ce3488cec26569a19a482c68', class: "text-muted inline-block text-xs leading-tight", id: `${this.toggleId}-hint`, "data-name": "button-switch-hint" }, this.hint_text))), index.h("div", { key: 'bc3071d826a3bb0db36ca5cba918c228ab1c0b47', class: "border-input bg-input-background relative w-fit rounded-lg border inset-shadow-xs" }, index.h("div", { key: '68e0fd0b12c00b1eed0b1d19517aca4efe3619a4', class: "relative z-20 m-[2px] flex flex-row", "data-name": "switch-options" }, index.h("button", { key: 'bc351714169b2cadc77610dae4c8b49ba25757a9', class: offButtonClasses, role: "radio", tabindex: 0, "aria-checked": this.value === false, disabled: this.disabled, onClick: () => this.onToggle(false), "data-name": "switch-off-button", "data-value": "false", type: "button" }, this.translations?.ATUI?.OFF || 'Off'), index.h("button", { key: '70be34a7c3043629a26276b0a55aa784cbfaf87a', class: onButtonClasses, role: "radio", tabindex: 0, "aria-checked": this.value === true, disabled: this.disabled, onClick: () => this.onToggle(true), "data-name": "switch-on-button", "data-value": "true", type: "button" }, this.translations?.ATUI?.ON || 'On')))));
    }
};

exports.at_button_switch = AtButtonSwitchComponent;
