'use strict';

var index = require('./index-iv6aL7nZ.js');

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
    showTitleWhenTruncated(event) {
        const span = event.currentTarget;
        span.title =
            span.scrollWidth > span.clientWidth ? (this.item_title ?? '') : '';
    }
    get sizeClasses() {
        return listItemVariants[this.size];
    }
    render() {
        return (index.h(index.Host, { key: 'e7ae6114a7cd703066749955a0cd3c6193f29ae7', role: this.inList
                ? 'listitem'
                : this.selectable
                    ? 'button'
                    : undefined, tabIndex: this.selectable ? 0 : undefined, onKeyDown: (event) => this.handleKeyDown(event), class: `${this.sizeClasses} ${this.selectable ? 'hover:bg-surface-1 cursor-pointer' : ''} border-muted flex items-center gap-3 border-b`, "data-name": "list-item" }, index.h("div", { key: 'e1059ba6e755a08711819abf9c6f8380c946bbda', class: "flex max-w-[60%] min-w-0 shrink-0 flex-col", "data-name": "list-item-details" }, index.h("div", { key: '7cbb934a73034d482676121cfdd24adbf3b7e568', class: "flex min-w-0 items-center justify-start gap-8 whitespace-nowrap" }, index.h("span", { key: '36d47abe66614c7dc72eaf42502b8ccaed73ef21' }, index.h("slot", { key: '242858d1dc5837880ce67bd120c25f8ccf71f91b', name: "icon" })), this.item_prefix && (index.h("span", { key: '4d6f1275ce44cdb09188a2141f8c116cf8eae58d', class: "text-secondary mr-[4px] font-normal", "data-name": "prefix" }, this.item_prefix)), index.h("span", { key: '87c33f853342e9dc9c021a20234227f5708b696b', class: `flex min-w-0 flex-grow pr-8 font-medium ${this.item_prefix && this.subtitle ? 'flex flex-col' : ''}` }, index.h("span", { key: '47d5aed897abd40c3e920f753392eb603aec5e7c', class: "flex max-w-full min-w-0 shrink-0 flex-row font-normal" }, index.h("span", { key: '2c8b2188eb93728c64b16f6307a07cffa2ca47b9', class: "mr-4 truncate", "data-name": "title", onMouseEnter: (event) => this.showTitleWhenTruncated(event) }, this.item_title), index.h("slot", { key: '378e2a45454af15ed56d2d467068f89171cedaaa', name: "title" })), this.subtitle && (index.h("span", { key: 'c86567339ad9873c874d4a8c3df8ec25b2bd1cfb', class: "text-secondary inline min-w-0 truncate text-sm font-normal", "data-name": "subtitle" }, this.subtitle))))), index.h("div", { key: '944b5b39486ab68790424ae2025b043fcbbfcec8', class: "flex min-w-0 flex-1 flex-wrap items-end justify-end gap-8 text-right", "data-name": "list-item-content" }, index.h("slot", { key: 'a90a111d4d15e81bb28fe7f9207573033105cd10' }), this.content && (index.h("span", { key: 'c2354915700e067de72d67dbfb91cde13a695d36', "data-name": "content" }, this.content)))));
    }
};

exports.at_list_item = AtListItem;
