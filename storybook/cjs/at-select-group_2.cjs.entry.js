'use strict';

var index = require('./index-iv6aL7nZ.js');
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
        return (index.h(index.Host, { key: '1868debfc034319ee92e1a001c2bae0796e4e75e', role: "group", "aria-labelledby": this.label, "data-name": "select-option-group" }, index.h("div", { key: '4744c85c6ae330b0d70052a7a070956b91c4fb05', role: "group", "aria-labelledby": this.label }, index.h("li", { key: '8cf8ab31a01fcd66f9f1f00f17d58919adf45c50', id: this.label, class: "text-muted border-muted border-b px-0 pt-8 pb-4 text-sm", "data-name": "select-option-group-title" }, this.label), index.h("slot", { key: 'cc8e744f682427320b7becfcef4c73fcf119e81a' }))));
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
        return (index.h("li", { key: '133074be1bbd9220d9e24f581df85a89e6741553', role: "option", value: this.value, "data-name": "select-option", "aria-selected": this.is_active ? 'true' : 'false', "aria-disabled": this.disabled ? 'true' : 'false', tabIndex: this.disabled ? -1 : 0, class: classname, onClick: this.disabled ? undefined : () => this.handleClick() }, index.h("slot", { key: 'a5c8221248ced861f29d8ea0d4b2672ee7cc657b' }), index.h("span", { key: '09a40b36ea01d7bc6f5e6d9733b7e2ae74841f0b', class: "min-w-0 flex-1 truncate", "data-name": "select-option-label" }, this.label || this.value), index.h("slot", { key: 'c866148dad67a6f8111c9bf7bc2910a606d7fbb6', name: "after" })));
    }
};

exports.at_select_group = AtSelectGroupComponent;
exports.at_select_option = AtSelectOptionComponent;
