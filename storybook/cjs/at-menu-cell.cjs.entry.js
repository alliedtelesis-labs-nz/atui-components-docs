'use strict';

var index = require('./index-DkjrfNE9.js');
var translation = require('./translation-CzIKMmtG.js');

const AtMenuCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    params;
    translations;
    async componentWillLoad() {
        this.translations = await translation.fetchTranslations(this.el);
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
        return (index.h(index.Host, { key: '1e8c3b57df71671f15662add5b07f7150ebe0419', class: "flex h-full items-center gap-4" }, index.h("at-menu", { key: '86080680b16b136ad6eb27268e67c1c39bc3f1bb', width: "fit-content", position: "left" }, index.h("at-button", { key: '8f1ccdb7d644a335151387c56d972f5bfe2f18ae', type: "secondaryText", slot: "menu-trigger", "aria-label": this.translations?.ATUI?.TABLE?.ROW_ACTIONS }, !this.params.icon && (index.h("at-icon", { key: '9a47cf65c0af947611f8a88bc899425464d7b5dd', slot: "icon", name: "overflow_menu" }))), index.h("div", { key: 'fc5d7617268bee92f31fa1ce750036c97b52a6ee', class: "flex flex-col" }, actions &&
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
