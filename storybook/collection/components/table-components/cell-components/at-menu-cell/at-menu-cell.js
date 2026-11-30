import { h, Host } from "@stencil/core";
import { fetchTranslations } from "../../../../utils/translation";
/**
 * @category Data Tables
 * @description A cell component for displaying a menu.
 */
export class AtMenuCell {
    el;
    params;
    translations;
    async componentWillLoad() {
        this.translations = await fetchTranslations(this.el);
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
        return (h(Host, { key: '2b237a4c4fe449be6257d2fb8ff7554456e8f209', class: "flex h-full items-center gap-4" }, h("at-menu", { key: '3ff80f5f1d9e546eafaad5c7ad34362d5136bb79', width: "fit-content", position: "left" }, h("at-button", { key: 'd45c0452203d76400badd78d4a1f1822309b02a2', type: "secondaryText", slot: "menu-trigger", "aria-label": this.translations?.ATUI?.TABLE?.ROW_ACTIONS }, !this.params.icon && (h("at-icon", { key: 'bcf6e4d6465c37a06a7495c6ad700bdf31235b12', slot: "icon", name: "overflow_menu" }))), h("div", { key: '3031daf4409ec008b2a14e067aae52e6a7569b99', class: "flex flex-col" }, actions &&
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
