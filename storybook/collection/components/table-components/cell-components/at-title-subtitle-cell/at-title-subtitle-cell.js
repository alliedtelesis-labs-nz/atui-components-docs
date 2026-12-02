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
        return (h(Host, { key: '21c85e10ee40708b73ea826cdca16dfd5dc269c6', class: "flex h-full min-w-0 items-center" }, h("at-tooltip", { key: '3c1b7c056e55bbdabb680a10f687a679eab451c0', position: "top", disabled: !this.params?.generateTooltip, class: "h-fit min-w-0 self-center" }, h("div", { key: '1bdc6a3ef49a18f8d660e367c3c0ea78f2a2103e', class: "flex flex-col justify-center", slot: "tooltip-trigger" }, h("div", { key: '9ca17d076337946cf6ba4574c316d74cc5d14b44', class: "truncate text-sm leading-normal" }, this.title), h("div", { key: 'a2c7da15912e191d0f4beedb9e1b6c4ed7238abd', class: "text-secondary truncate text-xs leading-normal font-normal" }, this.subtitle)), this.params?.generateTooltip && (h("span", { key: 'f19153020d47ca05342195a4088fc6729c26fa6b', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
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
