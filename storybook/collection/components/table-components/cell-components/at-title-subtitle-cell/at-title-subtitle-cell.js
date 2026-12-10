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
        return (h(Host, { key: '817d54f5864e410722f9225be6cb0f55e75c5b6a', class: "flex h-full min-w-0 items-center" }, h("at-tooltip", { key: '1490aad2501eb4c54ed23b01837af70eed4bad2a', position: "top", disabled: !this.params?.generateTooltip, class: "h-fit min-w-0 self-center" }, h("div", { key: '2ff1bb6d63ff04c1f8d5bed9906e6ac157a42366', class: "flex flex-col justify-center", slot: "tooltip-trigger" }, h("div", { key: '6a7d9a748709242a6a8949815d745b1dfc424b73', class: "truncate text-sm leading-normal" }, this.title), h("div", { key: 'a5c013a16de259b03749452b0c94d6c91b9b1e83', class: "text-secondary truncate text-xs leading-normal font-normal" }, this.subtitle)), this.params?.generateTooltip && (h("span", { key: 'fbff5eb5ed97f20cbf039d287f136079eb19e830', class: "leading-normal" }, this.params.generateTooltip(this.params))))));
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
