'use strict';

var index = require('./index-C-DTFreU.js');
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
        return (index.h(index.Host, { key: 'f6f599eb4552e62a455124b36ca8f5676a47689e', role: "group", "aria-labelledby": this.label, "data-name": "select-option-group" }, index.h("div", { key: '56626addda90b6480fc3e7bdf4b4a033509f25d7', role: "group", "aria-labelledby": this.label }, index.h("li", { key: '8cbc0970213fd731db44e1c0aa9f3924d9e3c044', id: this.label, class: "text-muted border-muted border-b px-0 pt-8 pb-4 text-sm", "data-name": "select-option-group-title" }, this.label), index.h("slot", { key: 'cc14045e6582e66b6e35d6906499ae74cdd48c7d' }))));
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
     * Muted second line under the label, shown in the menu only.
     */
    hint_text;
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
        return (index.h("li", { key: '0076cb294ba4f9b72c317f29f0552d7f24668c57', role: "option", value: this.value, "data-name": "select-option", "aria-selected": this.is_active ? 'true' : 'false', "aria-disabled": this.disabled ? 'true' : 'false', tabIndex: this.disabled ? -1 : 0, class: classname, onClick: this.disabled ? undefined : () => this.handleClick() }, index.h("slot", { key: '30b7ed6d4c2518f7dfc9497d39b996aed0d165e3' }), this.hint_text ? (index.h("span", { class: "flex min-w-0 flex-1 flex-col" }, index.h("span", { class: "truncate", "data-name": "select-option-label" }, this.label || this.value), index.h("span", { class: "text-muted truncate text-xs", "data-name": "select-option-hint" }, this.hint_text))) : (index.h("span", { class: "min-w-0 flex-1 truncate", "data-name": "select-option-label" }, this.label || this.value)), index.h("slot", { key: 'b2cb63f99bfbcf8f4549b40e0d28748fc483be7f', name: "after" })));
    }
};

exports.at_select_group = AtSelectGroupComponent;
exports.at_select_option = AtSelectOptionComponent;
