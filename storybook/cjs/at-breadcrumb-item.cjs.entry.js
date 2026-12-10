'use strict';

var index = require('./index-CiVhNF3R.js');

const AtBreadcrumbItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /**
     * Applies different styling and makes the element non-clickable when set
     */
    is_active;
    /**
     * Label for the breadcrumb item. Rendered verbatim — no casing transform is applied, so identifiers such as `AT-x550-hq-01` keep their exact casing.
     */
    label;
    get el() { return index.getElement(this); }
    render() {
        return (index.h(index.Host, { key: '3f658d38c6eca7d4b8bcbc60b53bde9ad1daacf3', class: "flex w-fit items-center" }, this.is_active ? (index.h("span", { "aria-current": "page", class: "text-active cursor-default rounded-lg py-2" }, this.label)) : (index.h("a", { role: "link", tabIndex: 0, onKeyDown: (event) => {
                if (event.key === 'Enter') {
                    event.preventDefault();
                    event.target.click();
                }
            }, class: "text-muted hover:text-foreground focus-visible:ring-active-glow cursor-pointer rounded-lg py-2 transition-[color,background-color,border-color,box-shadow,fill] duration-150 ease-in-out outline-none hover:underline focus-visible:ring" }, this.label))));
    }
};

exports.at_breadcrumb_item = AtBreadcrumbItem;
