'use strict';

var index = require('./index-C2gKiVsd.js');

// Vertical padding only: the container (e.g. `at-card`, which already applies
// 16px of content padding) owns the horizontal inset, so rows sit flush with the
// container's title and other content.
const listItemVariants = {
    xs: 'min-h-16 text-sm py-4',
    sm: 'min-h-[32px] text-sm py-4',
    md: 'min-h-[40px] text-body py-4',
    lg: 'min-h-[48px] text-body py-4',
};
const AtListItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Optional prefix.
     */
    item_prefix;
    /**
     * Title of the list item.
     */
    item_title;
    /**
     * Optional subtitle of the list item.
     */
    subtitle;
    /**
     * Content of the list item placed at the right of the item.
     */
    content;
    /**
     * Size of the list item.
     */
    size = 'sm';
    /**
     * Applied styling for hover background color and cursor. Makes the item focusable, and Enter or
     * Space activates it as a click does.
     */
    selectable = false;
    get el() { return index.getElement(this); }
    hasLoaded = false;
    componentDidLoad() {
        this.hasLoaded = true;
    }
    connectedCallback() {
        if (this.hasLoaded) {
            index.forceUpdate(this);
        }
    }
    get inList() {
        const parent = this.el.parentElement;
        return (!!parent &&
            (parent.getAttribute('role') === 'list' ||
                parent.tagName === 'UL' ||
                parent.tagName === 'OL'));
    }
    handleKeyDown(event) {
        if (!this.selectable || event.target !== this.el)
            return;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.el.click();
        }
    }
    get sizeClasses() {
        return listItemVariants[this.size];
    }
    render() {
        return (index.h(index.Host, { key: '2fceaae8ec73d07a896e548c7c1e1932a3725553', role: this.inList
                ? 'listitem'
                : this.selectable
                    ? 'button'
                    : undefined, tabIndex: this.selectable ? 0 : undefined, onKeyDown: (event) => this.handleKeyDown(event), class: `${this.sizeClasses} ${this.selectable ? 'hover:bg-surface-1 cursor-pointer' : ''} border-muted flex items-center gap-3 border-b`, "data-name": "list-item" }, index.h("div", { key: '991ec4c84d4a11253ee31d3fc4c0e025a81bc225', class: "flex flex-col", "data-name": "list-item-details" }, index.h("div", { key: '0af78bfd1d33db7373d544e92ff1b8d5adb2802b', class: "flex min-w-0 items-center justify-start gap-8" }, index.h("span", { key: 'abd10ff51d37cc6eaeabe64e76cf93b920dd3b44' }, index.h("slot", { key: 'd8181bc066909ce43f8f930697145e7cacbebcff', name: "icon" })), this.item_prefix && (index.h("span", { key: '9e4d166ab916cd096b3ca6a94bae025120de32ec', class: "text-secondary mr-[4px] font-normal", "data-name": "prefix" }, this.item_prefix)), index.h("span", { key: '8704b641a9a26ef2ac2bd577b9d1de122679ee89', class: `flex min-w-0 flex-grow pr-8 font-medium ${this.item_prefix && this.subtitle ? 'flex flex-col' : ''}` }, index.h("span", { key: '3f98cde998b27db85a9c3bc28175a61771b56155', class: "flex max-w-full min-w-0 shrink-0 flex-row font-normal" }, index.h("span", { key: '24d923436abefef07fc9f7ba80d740bacd8829c1', class: "mr-4 break-words", "data-name": "title" }, this.item_title), index.h("slot", { key: 'c73d22085c9c248e697413c2d186b0dc81636bd7', name: "title" })), this.subtitle && (index.h("span", { key: 'fc087275f2e7b24a28b568ee1c276169c9c4af6a', class: "text-secondary inline text-sm font-normal break-words", "data-name": "subtitle" }, this.subtitle))))), index.h("div", { key: 'a3a43bc4b2e707426829159ae79726c0fc2c5188', class: "flex grow flex-wrap items-end justify-end gap-8 text-right", "data-name": "list-item-content" }, index.h("slot", { key: 'e26b75b017abd4bd0ac8ed86e183963f89f3d651' }), this.content && (index.h("span", { key: '3b699b1e8b9872a38c493aed2926dab2981992d7', "data-name": "content" }, this.content)))));
    }
};

exports.at_list_item = AtListItem;
