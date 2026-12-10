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
        return (h(Host, { key: 'd10a93eccdd428bf5c5124cef9d3c5ca68f174ae', class: "flex h-full items-center gap-4" }, h("at-menu", { key: '7a460e9c7a98514d76d29cad6f5ba1104142b51c', width: "fit-content", position: "left" }, h("at-button", { key: '1795a66dee36c33cdf9ffecd2efb1d46d6f19fa4', type: "secondaryText", slot: "menu-trigger", "aria-label": this.translations?.ATUI?.TABLE?.ROW_ACTIONS }, !this.params.icon && (h("at-icon", { key: '5b85e721d911afdbc26b9c42ce551c6351d12440', slot: "icon", name: "overflow_menu" }))), h("div", { key: '3ba0a22adb21016af41acbe22c6c303aa761b849', class: "flex flex-col" }, actions &&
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
