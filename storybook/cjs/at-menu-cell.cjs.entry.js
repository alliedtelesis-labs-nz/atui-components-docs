'use strict';

var index = require('./index-CiVhNF3R.js');
var translation = require('./translation-CzIKMmtG.js');

const AtMenuCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    params;
    translations;
    componentWillLoad() {
        this.translations = translation.getElementTranslations(this.el);
    }
    init(params) {
        this.params = params;
    }
    getGui() {
        return this.el;
    }
    /**
     * Returning `true` tells AG-Grid the cell handled the refresh itself, so the
     * component is reused rather than destroyed and recreated. That matters here
     * because the cell hosts an `at-menu` popover: on recreation the menu panel
     * briefly renders and measures before it is positioned and hidden, which
     * shows up as a flash/artifact in the column (most visible when the actions
     * column is pinned). `params` is `@State`, so reassigning it re-renders the
     * existing cell with the new data.
     */
    refresh(params) {
        this.init(params);
        return true;
    }
    render() {
        const actions = typeof this.params.actions === 'function'
            ? this.params.actions(this.params)
            : this.params.actions;
        return (index.h(index.Host, { key: 'd253af7cc0aebec4345918d35d57b4c33db5b66b', class: "flex h-full items-center gap-4" }, index.h("at-menu", { key: '6e5e9b3718d7b13700a79a76241ca64796fbcde9', width: "fit-content", position: "left" }, index.h("at-button", { key: '0a8abc56d03e86b8dcc6c1462f49a6fbebf1ea50', type: "secondaryText", slot: "menu-trigger", "aria-label": this.translations?.ATUI?.TABLE?.ROW_ACTIONS }, !this.params.icon && (index.h("at-icon", { key: 'af13e9016c774e3be6a9ca6dd0257e31fcc54a37', slot: "icon", name: "overflow_menu" }))), index.h("div", { key: '4207a82958e6dc3ebe8b1451caf5c2ec04dea9b8', class: "flex flex-col" }, actions &&
            actions.map((action) => typeof action === 'object' &&
                (action.disabled &&
                    action.disabled(this.params.data) &&
                    action.disabledTooltip ? (index.h("at-tooltip", null, index.h("div", { slot: "tooltip-trigger", class: "w-full" }, index.h("at-menu-item", { label: action.title, disabled: true, onClick: () => {
                        if (action.onTrigger !==
                            undefined) {
                            action.onTrigger(this.params);
                        }
                    } })), index.h("span", null, action.disabledTooltip))) : (index.h("at-menu-item", { label: action.title, disabled: action.disabled
                        ? action.disabled(this.params.data)
                        : false, onClick: () => {
                        if (action.onTrigger !==
                            undefined) {
                            action.onTrigger(this.params);
                        }
                    } }))))))));
    }
};

exports.at_menu_cell = AtMenuCell;
