'use strict';

var index = require('./index-BJPn9LbC.js');
var classlist = require('./classlist-BPb95vgj.js');

const AtSelectGroupComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Label for the group displayed as the group title
     */
    label;
    render() {
        return (index.h(index.Host, { key: '635ee7081fa7fcf3fe2eee34c9308ba5bb4dc173', role: "group", "aria-labelledby": this.label, "data-name": "select-option-group" }, index.h("div", { key: 'f1ba866549a84501ff5cf16238b77047a4d8f189', role: "group", "aria-labelledby": this.label }, index.h("li", { key: '2846a4feb35eaa98f78125a2542510f990b95f3f', id: this.label, class: "text-muted border-muted border-b px-0 pt-8 pb-4 text-sm", "data-name": "select-option-group-title" }, this.label), index.h("slot", { key: '5d6d234d8f31c4b75822937ff74da287a93a363c' }))));
    }
};

const optionVariantsConfig = {
    variants: {
        active: {
            true: 'bg-active-background hover:bg-active-background text-active-foreground',
            false: 'hover:bg-surface-overlay/10 focus-visible:bg-surface-overlay/10',
        },
        group_option: {
            true: 'px-16 ',
            false: null,
        },
    },
};
const AtSelectOptionComponent = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.atuiClick = index.createEvent(this, "atuiClick", 7);
    }
    /**
     * Value of the select option
     */
    value;
    /**
     * Displayed text value (optional) if not provided the value will be used as a fallback
     */
    label;
    /**
     * Indicates if the option is part of an option group
     */
    option_group = false;
    /**
     * Will apply the active styling to the select option
     */
    is_active = false;
    /**
     *  Will disable interaction if set
     */
    disabled = false;
    /**
     * Emitted when the select option is clicked
     */
    atuiClick;
    handleClick() {
        this.atuiClick.emit(this.value);
    }
    render() {
        const getOptionClassname = classlist.classlist('transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out text-body focus-visible:ring-active-glow flex w-full min-w-0 items-center rounded-menu-item p-8 font-normal focus-visible:ring focus:outline-0 focus-visible:ring-inset gap-4', optionVariantsConfig);
        const disabledClass = this.disabled
            ? 'pointer-events-none opacity-50 text-disabled-foreground'
            : 'cursor-pointer';
        const classname = `${getOptionClassname({
            active: this.is_active,
            group_option: this.option_group,
        })} ${disabledClass}`;
        return (index.h("li", { key: '8cfdb7d47c4baa2539e91bf3c679d3793001e3d9', role: "option", value: this.value, "data-name": "select-option", "aria-selected": this.is_active ? 'true' : 'false', "aria-disabled": this.disabled ? 'true' : 'false', tabIndex: this.disabled ? -1 : 0, class: classname, onClick: this.disabled ? undefined : () => this.handleClick() }, index.h("slot", { key: '3936e6aff5cbd0991151570d328c8ed30c135751' }), index.h("span", { key: '31a8b5b50c3fece753cb07f915583573e63515ff', class: "min-w-0 flex-1 truncate", "data-name": "select-option-label" }, this.label || this.value), index.h("slot", { key: '696ba7296397d384209bfc2a9407ee1a5d53fe63', name: "after" })));
    }
};

exports.at_select_group = AtSelectGroupComponent;
exports.at_select_option = AtSelectOptionComponent;
