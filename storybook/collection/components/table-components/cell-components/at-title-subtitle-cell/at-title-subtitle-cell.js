import { h, Host } from "@stencil/core";
/**
 * @category Data Tables
 * @description A cell component for displaying a title and subtitle.
 */
export class AtTitleSubtitleCell {
    el;
    params;
    title = '';
    subtitle = '';
    init(params) {
        this.setParams(params);
    }
    refresh(params) {
        this.setParams(params);
        return true;
    }
    getGui() {
        return this.el;
    }
    setParams(params) {
        this.params = params;
        if (params.title) {
            this.title = params.title(params.data);
        }
        else {
            this.title = params.data?.titleSubtitleCell?.title || '';
        }
        if (params.subtitle) {
            this.subtitle = params.subtitle(params.data);
        }
        else {
            this.subtitle = params.data?.titleSubtitleCell?.subtitle || '';
        }
    }
    render() {
        return (h(Host, { key: '0fefdf9396afa2e14f39127a87c910137d1a5746', class: "flex h-full min-w-0 items-center" }, h("at-tooltip", { key: '134bb2f6defb3eee8dadd83d5234472717a367f9', position: "top", disabled: !this.params?.generateTooltip, class: "h-fit min-w-0 self-center" }, h("div", { key: 'afccbdefe4dee08ed3dd6ab3520018fb129c07a9', class: "flex flex-col justify-center", slot: "tooltip-trigger" }, h("div", { key: '95b190e0da708290dd9e6e96528034498db3809b', class: "truncate text-sm leading-normal" }, this.title), h("div", { key: 'dd366ca4f0fa5dd1a44093cbeb913ebc2a8466b0', class: "text-secondary truncate text-xs leading-normal font-normal" }, this.subtitle)), this.params?.generateTooltip && (h("span", { key: '306035354227b5789d80022c6b02de87b9a9e95b', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
    }
    static get is() { return "at-title-subtitle-cell"; }
    static get states() {
        return {
            "params": {},
            "title": {},
            "subtitle": {}
        };
    }
    static get elementRef() { return "el"; }
}
