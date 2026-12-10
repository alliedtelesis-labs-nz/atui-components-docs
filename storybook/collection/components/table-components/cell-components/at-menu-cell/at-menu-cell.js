import { h, Host } from "@stencil/core";
import { getElementTranslations } from "../../../../utils/translation";
/**
 * @category Data Tables
 * @description A cell component for displaying a menu.
 */
export class AtMenuCell {
    el;
    params;
    translations;
    componentWillLoad() {
        this.translations = getElementTranslations(this.el);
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
        return (h(Host, { key: 'd253af7cc0aebec4345918d35d57b4c33db5b66b', class: "flex h-full items-center gap-4" }, h("at-menu", { key: '6e5e9b3718d7b13700a79a76241ca64796fbcde9', width: "fit-content", position: "left" }, h("at-button", { key: '0a8abc56d03e86b8dcc6c1462f49a6fbebf1ea50', type: "secondaryText", slot: "menu-trigger", "aria-label": this.translations?.ATUI?.TABLE?.ROW_ACTIONS }, !this.params.icon && (h("at-icon", { key: 'af13e9016c774e3be6a9ca6dd0257e31fcc54a37', slot: "icon", name: "overflow_menu" }))), h("div", { key: '4207a82958e6dc3ebe8b1451caf5c2ec04dea9b8', class: "flex flex-col" }, actions &&
            actions.map((action) => typeof action === 'object' &&
                (action.disabled &&
                    action.disabled(this.params.data) &&
                    action.disabledTooltip ? (h("at-tooltip", null, h("div", { slot: "tooltip-trigger", class: "w-full" }, h("at-menu-item", { label: action.title, disabled: true, onClick: () => {
                        if (action.onTrigger !==
                            undefined) {
                            action.onTrigger(this.params);
                        }
                    } })), h("span", null, action.disabledTooltip))) : (h("at-menu-item", { label: action.title, disabled: action.disabled
                        ? action.disabled(this.params.data)
                        : false, onClick: () => {
                        if (action.onTrigger !==
                            undefined) {
                            action.onTrigger(this.params);
                        }
                    } }))))))));
    }
    static get is() { return "at-menu-cell"; }
    static get states() {
        return {
            "params": {},
            "translations": {}
        };
    }
    static get elementRef() { return "el"; }
}
