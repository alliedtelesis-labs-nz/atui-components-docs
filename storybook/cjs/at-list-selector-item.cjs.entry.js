'use strict';

var index = require('./index-BKYJP74Y.js');

const AtListSelectorItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Id of the list item
     */
    item_id;
    /**
     * Title of the list item.
     */
    item_title;
    /**
     * Optional subtitle of the list item.
     */
    subtitle;
    /**
     * Optional prefix.
     */
    item_prefix;
    /**
     * Border below the list item.
     */
    has_border = false;
    /**
     * Visual indication of the selected item.
     */
    is_selected;
    render() {
        return (index.h(index.Host, { key: 'f2ad087a19d621624e309205ec14188435ce8f25', role: "menuitem", class: `outline-active-light hover:bg-surface-overlay/10 focus:bg-surface-overlay/20 rounded-menu-item flex flex-row items-center outline-0 outline-none hover:cursor-pointer focus:outline-2 ${this.is_selected ? 'bg-active-background !text-active-foreground' : ''} ${this.has_border ? 'border-muted border-b' : ''}` }, index.h("span", { key: '6ec194a9fb71ef1844a820109151390ef1883988', class: "mr-8 ml-16" }, index.h("slot", { key: '84d844437b12e11a1cffad29643b1338abe33391', name: "icon" })), index.h("div", { key: '18e228f53768d1b396be6d28aa5be18441c55315', class: "flex min-w-0 flex-grow flex-col py-8" }, index.h("div", { key: '6a96bc7013370fd2c94a8381d7fcea5b99797758', class: "text-body flex items-center font-medium whitespace-nowrap" }, this.item_prefix && (index.h("span", { key: '98cb8e5a9941b183407c7d7b6ad9dd9157025304', class: "text-body text-muted mr-[16px] font-normal", "data-name": "item-prefix" }, this.item_prefix)), index.h("span", { key: '0a0ae845a1dd6ac8f1a915a6f605810d4e0052d8', class: `text-body flex min-w-0 flex-grow overflow-hidden pr-8 font-medium ${this.item_prefix && this.subtitle ? 'flex flex-col' : ''}` }, index.h("span", { key: 'b2f74bf4d5e9a597525e3677e8adaa5c2c593841', class: "flex min-w-0 flex-row" }, this.item_title && (index.h("span", { key: '4405e2a105407922e5a2b4b5fd9eadc471dc354d', "data-name": "item-title", class: "line-clamp-2 min-w-0 flex-1 break-words whitespace-normal" }, `${this.item_title} `)), index.h("slot", { key: '59045c32efc21303f81c95818a86b8b3cc01cdc7', name: "badge" })), this.item_prefix && this.subtitle && (index.h("span", { key: 'f9f784af53446338872f6cc2816d153f4e875ae8', class: "text-body text-secondary overflow-hidden font-normal", "data-name": "item-subtitle-when-prefix-exists" }, `${this.subtitle}`))), index.h("slot", { key: '6e2840a7d86a59866e3d379b6116273eaf48cdc2', name: "info" })), this.subtitle && !this.item_prefix && (index.h("span", { key: '14e19588d95923d0537260187067dc73737ae4a1', class: "text-secondary inline text-sm font-normal", "data-name": "item-subtitle" }, this.subtitle))), index.h("slot", { key: 'b64304fbdc5780906c474ef9c3a4bab53f263de2' })));
    }
};

exports.at_list_selector_item = AtListSelectorItem;
