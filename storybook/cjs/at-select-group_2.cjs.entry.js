'use strict';

var index = require('./index-COMZY49T.js');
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
        return (index.h(index.Host, { key: '235d93f83aabea9acd8683adabec805a926ea949', role: "group", "aria-labelledby": this.label, "data-name": "select-option-group" }, index.h("div", { key: '2aab8a15b2ce40183445c4cf8bcb25922703c2f5', role: "group", "aria-labelledby": this.label }, index.h("li", { key: 'cebe37ae7724015a0d88820fae956eebfe47b3ec', id: this.label, class: "text-muted border-muted border-b px-0 pt-8 pb-4 text-sm", "data-name": "select-option-group-title" }, this.label), index.h("slot", { key: '6ef55a1728b6a06f7d7322bb11b19709e48427c7' }))));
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
        return (index.h("li", { key: 'ef671e70b2a075835983259bdf981a6c2ebe413a', role: "option", value: this.value, "data-name": "select-option", "aria-selected": this.is_active ? 'true' : 'false', "aria-disabled": this.disabled ? 'true' : 'false', tabIndex: this.disabled ? -1 : 0, class: classname, onClick: this.disabled ? undefined : () => this.handleClick() }, index.h("slot", { key: '860df5231987a5c8cf076390e0cd5d74c622e521' }), index.h("span", { key: '8375d662492f79994b22c04ad00fa620497c82d4', class: "min-w-0 flex-1 truncate", "data-name": "select-option-label" }, this.label || this.value), index.h("slot", { key: '3103b900b6b3188dc822142cfeaafd825256fe25', name: "after" })));
    }
};

exports.at_select_group = AtSelectGroupComponent;
exports.at_select_option = AtSelectOptionComponent;
