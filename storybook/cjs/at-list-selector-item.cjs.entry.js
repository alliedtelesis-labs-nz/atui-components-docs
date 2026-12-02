'use strict';

var index = require('./index-Caiyyh-e.js');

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
        return (index.h(index.Host, { key: 'a1821df6669d67c12339eb28aa8dda57e40b03fd', role: "menuitem", class: `outline-active-light hover:bg-surface-overlay/10 focus:bg-surface-overlay/20 rounded-menu-item flex flex-row items-center outline-0 outline-none hover:cursor-pointer focus:outline-2 ${this.is_selected ? 'bg-active-background !text-active-foreground' : ''} ${this.has_border ? 'border-muted border-b' : ''}` }, index.h("span", { key: '1505cce74e72164463684a383d15487b8e4971c6', class: "mr-8 ml-16" }, index.h("slot", { key: 'bce105eb9931ebcd99dd736d3af986125cb34210', name: "icon" })), index.h("div", { key: '7f96972a25a62f7671496f271ddd9db582405d22', class: "flex min-w-0 flex-grow flex-col py-8" }, index.h("div", { key: '4578ff0257c43e3ac18e80c992e3ae1d773b6298', class: "text-body flex items-center font-medium whitespace-nowrap" }, this.item_prefix && (index.h("span", { key: '020d971af0e1d61478575f5261d58b41d544c256', class: "text-body text-muted mr-[16px] font-normal", "data-name": "item-prefix" }, this.item_prefix)), index.h("span", { key: '64db615ba87b012b5f33cf8612168b485dd8818d', class: `text-body flex min-w-0 flex-grow overflow-hidden pr-8 font-medium ${this.item_prefix && this.subtitle ? 'flex flex-col' : ''}` }, index.h("span", { key: 'b5635ce3e9b0ab0200ac1e45a306ea045da9eb10', class: "flex min-w-0 flex-row" }, this.item_title && (index.h("span", { key: '1440624b601bc2819920a1176ee27ce79571b495', "data-name": "item-title", class: "line-clamp-2 min-w-0 flex-1 break-words whitespace-normal" }, `${this.item_title} `)), index.h("slot", { key: '2a972941bf2e66dbab13474e8b0723f4fde0f155', name: "badge" })), this.item_prefix && this.subtitle && (index.h("span", { key: '9127073d875b716ad56c7e99cb5dd27ddbd13681', class: "text-body text-secondary overflow-hidden font-normal", "data-name": "item-subtitle-when-prefix-exists" }, `${this.subtitle}`))), index.h("slot", { key: 'e21b9fd07ec3d1f6aabe1496d96e5d17a835fb01', name: "info" })), this.subtitle && !this.item_prefix && (index.h("span", { key: '4716641881b57ad1e111f27bca664e752a19b7d1', class: "text-secondary inline text-sm font-normal", "data-name": "item-subtitle" }, this.subtitle))), index.h("slot", { key: '4db36bf58a24b65819260e293a80334429ff053f' })));
    }
};

exports.at_list_selector_item = AtListSelectorItem;
