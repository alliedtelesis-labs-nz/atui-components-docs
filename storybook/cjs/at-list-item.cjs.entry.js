'use strict';

var index = require('./index-DkjrfNE9.js');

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
        return (index.h(index.Host, { key: '4a8ee784ea795446a7075bee885d95382a3e08b3', role: this.inList
                ? 'listitem'
                : this.selectable
                    ? 'button'
                    : undefined, tabIndex: this.selectable ? 0 : undefined, onKeyDown: (event) => this.handleKeyDown(event), class: `${this.sizeClasses} ${this.selectable ? 'hover:bg-surface-1 cursor-pointer' : ''} border-muted flex items-center gap-3 border-b`, "data-name": "list-item" }, index.h("div", { key: '0fed24cc624e47696b9a7ff1f5713a3c71b189a8', class: "flex max-w-[60%] min-w-0 shrink-0 flex-col", "data-name": "list-item-details" }, index.h("div", { key: 'b16786de0125c75a5292c9a6570d99d31ff2b058', class: "flex min-w-0 items-center justify-start gap-8 whitespace-nowrap" }, index.h("span", { key: 'd2860612cf1137ce819dd59f8872b4e68a127a2a' }, index.h("slot", { key: '1c10515a5247194c2ce2560f606c7cd3fc971d89', name: "icon" })), this.item_prefix && (index.h("span", { key: '6f38d98a7194a1a00511c0039b71dae054844d2b', class: "text-secondary mr-[4px] font-normal", "data-name": "prefix" }, this.item_prefix)), index.h("span", { key: 'd79a4714955a4506f13ee1df63ec2b5c072faf63', class: `flex min-w-0 flex-grow pr-8 font-medium ${this.item_prefix && this.subtitle ? 'flex flex-col' : ''}` }, index.h("span", { key: '92a855b582cd0331b6053349ed80ddc6abdad963', class: "flex max-w-full min-w-0 shrink-0 flex-row font-normal" }, index.h("span", { key: '5fa9868c43b66e69dde87821d7e479630aeda220', class: "mr-4 truncate", "data-name": "title", onMouseEnter: (event) => this.showTitleWhenTruncated(event) }, this.item_title), index.h("slot", { key: 'bd859ad1b634a3fcde874aa2f4441b82e767e9e5', name: "title" })), this.subtitle && (index.h("span", { key: 'c6097ec5446ca8d477d94bed6f2a481f01c89f90', class: "text-secondary inline min-w-0 truncate text-sm font-normal", "data-name": "subtitle" }, this.subtitle))))), index.h("div", { key: '95f824fcf1be5c60500a15db6ed080fcc718bcd8', class: "flex min-w-0 flex-1 flex-wrap items-end justify-end gap-8 text-right", "data-name": "list-item-content" }, index.h("slot", { key: '6ce23c8c086d59d36deb85078a8ef4689a2004f7' }), this.content && (index.h("span", { key: 'e7cc4e92624d9ac8f1d1e0c5652a0eb0ce1fc8bb', "data-name": "content" }, this.content)))));
    }
};

exports.at_list_item = AtListItem;
