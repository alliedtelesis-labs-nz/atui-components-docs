'use strict';

var index = require('./index-nAdgHa5m.js');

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
        return (index.h(index.Host, { key: '3fc8931ab8a5ec38f872f52dfa4d696b654831ac', role: this.inList
                ? 'listitem'
                : this.selectable
                    ? 'button'
                    : undefined, tabIndex: this.selectable ? 0 : undefined, onKeyDown: (event) => this.handleKeyDown(event), class: `${this.sizeClasses} ${this.selectable ? 'hover:bg-surface-1 cursor-pointer' : ''} border-muted flex items-center gap-3 border-b`, "data-name": "list-item" }, index.h("div", { key: '90460b6aead851dcd7dd907416bf4d09633308b8', class: "flex max-w-[60%] min-w-0 shrink-0 flex-col", "data-name": "list-item-details" }, index.h("div", { key: '0dcb4592207da59128c1a7560001911f75afc058', class: "flex min-w-0 items-center justify-start gap-8 whitespace-nowrap" }, index.h("span", { key: 'd4d339b729c441b4ff09a73bf9251f9e6408fb3c' }, index.h("slot", { key: 'f2be4848839d3f53261048529e1a067fed203879', name: "icon" })), this.item_prefix && (index.h("span", { key: '267e6c27729c14baa35098f5ceb2161f0761f5c7', class: "text-secondary mr-[4px] font-normal", "data-name": "prefix" }, this.item_prefix)), index.h("span", { key: '85bcd698ab87be98c7af2ddef2ed73159e8f114e', class: `flex min-w-0 flex-grow pr-8 font-medium ${this.item_prefix && this.subtitle ? 'flex flex-col' : ''}` }, index.h("span", { key: 'c7e06117c4f8e833a8d2327d979259d17fb06a79', class: "flex max-w-full min-w-0 shrink-0 flex-row font-normal" }, index.h("span", { key: 'e8a62cf6aa3e71ede67f1e14f9efdf6c00f7fb7c', class: "mr-4 truncate", "data-name": "title", onMouseEnter: (event) => this.showTitleWhenTruncated(event) }, this.item_title), index.h("slot", { key: 'a0a0cd57f107dcc0ec0ef47b9c7fff227d588ac7', name: "title" })), this.subtitle && (index.h("span", { key: '0bc9e91dce10108b6c9729e68be1f699ef9f284b', class: "text-secondary inline min-w-0 truncate text-sm font-normal", "data-name": "subtitle" }, this.subtitle))))), index.h("div", { key: '97d453f84e15f002a087267e9137279aff6ddd93', class: "flex min-w-0 flex-1 flex-wrap items-end justify-end gap-8 text-right", "data-name": "list-item-content" }, index.h("slot", { key: 'a4363c0ee60cd2f3421eea7888beb916ba52827b' }), this.content && (index.h("span", { key: 'aa9077bc008db722e114e0e22bfb4aede19c6eec', "data-name": "content" }, this.content)))));
    }
};

exports.at_list_item = AtListItem;
