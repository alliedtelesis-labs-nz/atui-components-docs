'use strict';

var index = require('./index-CiVhNF3R.js');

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
        return (index.h(index.Host, { key: '005b98d464fec92a642d2fc8fd48e3cfa767725c', role: this.inList
                ? 'listitem'
                : this.selectable
                    ? 'button'
                    : undefined, tabIndex: this.selectable ? 0 : undefined, onKeyDown: (event) => this.handleKeyDown(event), class: `${this.sizeClasses} ${this.selectable ? 'hover:bg-surface-1 cursor-pointer' : ''} border-muted flex items-center gap-3 border-b`, "data-name": "list-item" }, index.h("div", { key: '17b461c2490f76f004e4fd94a21eccd41de15184', class: "flex max-w-[60%] min-w-0 shrink-0 flex-col", "data-name": "list-item-details" }, index.h("div", { key: '97e07c5ee184674b0643254221199e025ebc4421', class: "flex min-w-0 items-center justify-start gap-8 whitespace-nowrap" }, index.h("span", { key: 'd71c8b0319c3b9aeecdd7b65b2431de840297758' }, index.h("slot", { key: '56f1f92e3ad4aeff30312849c17a5cbb412f7a0c', name: "icon" })), this.item_prefix && (index.h("span", { key: '2545950044b89c6a5bea0f513a38c6f8c390ac16', class: "text-secondary mr-[4px] font-normal", "data-name": "prefix" }, this.item_prefix)), index.h("span", { key: '0305ba8ad9a57d8cacebab8d5d41164290b044d7', class: `flex min-w-0 flex-grow pr-8 font-medium ${this.item_prefix && this.subtitle ? 'flex flex-col' : ''}` }, index.h("span", { key: '9798bf6eaa1d3f8eee2bb886401df1467ebe9cca', class: "flex max-w-full min-w-0 shrink-0 flex-row font-normal" }, index.h("span", { key: '05c1d7d9f31d0624dabc7f8fe473d045bda52ab6', class: "mr-4 truncate", "data-name": "title", onMouseEnter: (event) => this.showTitleWhenTruncated(event) }, this.item_title), index.h("slot", { key: 'bba6b82601785e084ce9707a2c371caa88c840f2', name: "title" })), this.subtitle && (index.h("span", { key: '4440bae7d096f8c6ea7cd8020ce11b8c0db31853', class: "text-secondary inline min-w-0 truncate text-sm font-normal", "data-name": "subtitle" }, this.subtitle))))), index.h("div", { key: 'e692e968ff9672ede51df42b9fd5964bcf3fe30c', class: "flex min-w-0 flex-1 flex-wrap items-end justify-end gap-8 text-right", "data-name": "list-item-content" }, index.h("slot", { key: '42382b637a66d7c1311db63eec00412763168240' }), this.content && (index.h("span", { key: '11e002572fc982bf1696ef8cec4012d7755bcf96', "data-name": "content" }, this.content)))));
    }
};

exports.at_list_item = AtListItem;
